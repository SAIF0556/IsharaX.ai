# Content plane object storage (BE-1.1, BE-2.2, BE-2.7, BE-2.8).
#
# This module holds public content only. It never stores or serves anything
# that identifies a person (ADR-0001).
#
# Object layout contract (the pack builder and transcoder must follow it):
#   isharaar-packs-<env>          packs/<pack_id>/<version>/...   immutable, bucket-locked
#                                 catalog/index.json, catalog/index.sig   mutable, short TTL
#   isharaar-media-masters-<env>  masters/<uuid>.<ext>            private recording masters
#   isharaar-media-derived-<env>  derived/<sha256>.<ext>          private transcoded renditions

locals {
  buckets = {
    packs         = "isharaar-packs-${var.env}"
    media_masters = "isharaar-media-masters-${var.env}"
    media_derived = "isharaar-media-derived-${var.env}"
  }

  # Seconds per day, for the bucket-lock Age condition.
  day_seconds = 86400
}

resource "cloudflare_r2_bucket" "this" {
  for_each = local.buckets

  account_id    = var.account_id
  name          = each.value
  location      = var.bucket_location
  storage_class = "Standard"

  lifecycle {
    prevent_destroy = true
  }
}

# Public r2.dev access stays off for every bucket. Masters and derived media
# are private; packs are served only through the custom domain below, which is
# where the cache rules, TLS policy and (later) edge rate limiting apply.
# Cloudflare documents r2.dev as rate-limited and for non-production use.
#
# Free mode (use_custom_domain = false): no domain or zone is needed, so the
# packs bucket alone is served through r2.dev. Cloudflare rate-limits r2.dev
# and has no cache rules there, so use this for dev only.
resource "cloudflare_r2_managed_domain" "this" {
  for_each = local.buckets

  account_id  = var.account_id
  bucket_name = cloudflare_r2_bucket.this[each.key].name
  enabled     = !var.use_custom_domain && each.key == "packs"
}

resource "cloudflare_r2_custom_domain" "packs" {
  count = var.use_custom_domain ? 1 : 0

  account_id  = var.account_id
  bucket_name = cloudflare_r2_bucket.this["packs"].name
  domain      = var.packs_domain
  zone_id     = var.packs_zone_id
  enabled     = true
  min_tls     = "1.2"
}

# BE-2.7 "Do NOT overwrite a published version path", enforced by storage.
# R2 bucket locks prevent deletion and overwriting of matching objects. The
# rule is scoped to packs/ so catalog/ stays writable.
# Consequences for the pack builder:
#   - never re-upload an existing key; HEAD first and treat an existing object
#     with the expected SHA-256 as success;
#   - a new version always gets a new packs/<pack_id>/<version>/ prefix.
# Cloudflare: "A bucket cannot be emptied while any bucket lock rules are configured."
resource "cloudflare_r2_bucket_lock" "packs" {
  account_id  = var.account_id
  bucket_name = cloudflare_r2_bucket.this["packs"].name

  rules = [
    {
      id      = "immutable-published-pack-versions"
      enabled = true
      prefix  = "packs/"
      condition = {
        type            = var.packs_lock_retention_days == null ? "Indefinite" : "Age"
        max_age_seconds = var.packs_lock_retention_days == null ? null : var.packs_lock_retention_days * local.day_seconds
      }
    },
  ]
}

# BE-2.8 cache policy for the pack domain: long, immutable caching for
# /packs/*, short TTL for /catalog/*. Error responses are never cached, so a
# request made before a version is published cannot pin a 404 at the edge.
#
# A zone has at most one entry-point ruleset per phase. This resource owns the
# whole http_request_cache_settings phase of packs_zone_id; see manage_cache_rules.
#
# The pack builder should also upload with
#   Cache-Control: public, max-age=31536000, immutable   (packs/)
# and purge catalog/index.json and catalog/index.sig together after each
# catalog publish, because the two files are cached independently.
#
# TODO(verify): ignoring query strings in the cache key. The v5 schema has
# cache_key.custom_key.query_string.exclude.all, but Cloudflare's cache-key
# docs list query-string include/exclude as Enterprise-only and "ignore query
# string" as all-plans. Confirm which API field maps to the all-plans option
# before adding it. The app must not send query strings to this host (BE-2.8).
resource "cloudflare_ruleset" "packs_cache" {
  count = var.use_custom_domain && var.manage_cache_rules ? 1 : 0

  zone_id     = var.packs_zone_id
  name        = "isharaar-packs-${var.env}-cache"
  description = "Cache rules for ${var.packs_domain} (managed by isharaar-infra)."
  kind        = "zone"
  phase       = "http_request_cache_settings"

  rules = [
    {
      ref         = "packs_immutable"
      description = "Immutable, versioned pack objects: cache for a long time."
      expression  = "(http.host eq \"${var.packs_domain}\" and starts_with(http.request.uri.path, \"/packs/\"))"
      action      = "set_cache_settings"
      enabled     = true
      action_parameters = {
        cache = true
        edge_ttl = {
          mode    = "override_origin"
          default = var.packs_ttl_seconds
          status_code_ttl = [
            {
              status_code_range = {
                from = 400
                to   = 599
              }
              value = -1
            },
          ]
        }
        browser_ttl = {
          mode    = "override_origin"
          default = var.packs_ttl_seconds
        }
      }
    },
    {
      ref         = "catalog_short_ttl"
      description = "Signed catalog (index.json + index.sig): short TTL."
      expression  = "(http.host eq \"${var.packs_domain}\" and starts_with(http.request.uri.path, \"/catalog/\"))"
      action      = "set_cache_settings"
      enabled     = true
      action_parameters = {
        cache = true
        edge_ttl = {
          mode    = "override_origin"
          default = var.catalog_edge_ttl_seconds
          status_code_ttl = [
            {
              status_code_range = {
                from = 400
                to   = 599
              }
              value = -1
            },
          ]
        }
        browser_ttl = {
          mode    = "override_origin"
          default = var.catalog_browser_ttl_seconds
        }
      }
    },
  ]
}
