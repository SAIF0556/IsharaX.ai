variable "env" {
  description = "Content-plane environment suffix used in bucket names: dev, staging or prod."
  type        = string

  validation {
    condition     = contains(["dev", "staging", "prod"], var.env)
    error_message = "env must be one of: dev, staging, prod."
  }
}

variable "account_id" {
  description = "Cloudflare account ID of the content-plane account. The packs zone must live in this same account (R2 custom-domain requirement)."
  type        = string
}

variable "use_custom_domain" {
  description = "Serve packs from packs_domain (needs a Cloudflare zone; production setup). false serves the packs bucket from r2.dev instead, which needs no domain and no payment for one (dev only)."
  type        = bool
  default     = true

  validation {
    condition     = var.use_custom_domain || var.env == "dev"
    error_message = "r2.dev serving (use_custom_domain = false) is for dev only."
  }
}

variable "packs_zone_id" {
  description = "Cloudflare zone ID that contains packs_domain. Required when use_custom_domain is true."
  type        = string
  default     = null
}

variable "packs_domain" {
  description = "Public hostname that serves the packs bucket, for example packs.<your-domain>. The app downloads packs and the catalog from here. Required when use_custom_domain is true."
  type        = string
  default     = null

  validation {
    condition     = var.packs_domain == null || can(regex("^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)+[a-z]{2,}$", var.packs_domain))
    error_message = "packs_domain must be a lowercase hostname without scheme or path."
  }

  validation {
    condition     = !var.use_custom_domain || (var.packs_domain != null && var.packs_zone_id != null)
    error_message = "packs_domain and packs_zone_id are required when use_custom_domain is true."
  }
}

variable "bucket_location" {
  description = "R2 location hint for new buckets. Best-effort only and honoured only on first creation of a bucket name."
  type        = string
  default     = "apac"

  validation {
    condition     = contains(["apac", "eeur", "enam", "weur", "wnam", "oc"], var.bucket_location)
    error_message = "bucket_location must be one of: apac, eeur, enam, weur, wnam, oc."
  }
}

variable "packs_lock_retention_days" {
  description = "Bucket-lock retention for objects under packs/. null locks published versions indefinitely (use in prod). A number locks each object for that many days after upload (use in dev/staging so test packs can age out)."
  type        = number
  default     = null

  validation {
    condition     = coalesce(var.packs_lock_retention_days, 1) >= 1
    error_message = "packs_lock_retention_days must be null (indefinite) or >= 1."
  }
}

variable "manage_cache_rules" {
  description = "Whether this module owns the zone's http_request_cache_settings entry-point ruleset. A zone has at most one entry-point ruleset per phase, so if several environments share one zone, set this to true in exactly one root."
  type        = bool
  default     = true
}

variable "packs_ttl_seconds" {
  description = "Edge and browser TTL for immutable objects under /packs/."
  type        = number
  default     = 31536000
}

variable "catalog_edge_ttl_seconds" {
  description = "Edge TTL for /catalog/index.json and /catalog/index.sig. Keep short: the catalog is the only mutable public path."
  type        = number
  default     = 300
}

variable "catalog_browser_ttl_seconds" {
  description = "Browser/client TTL for /catalog/*."
  type        = number
  default     = 60
}
