# Root: content plane, environment "prod-content" (public content, global CDN).
# Wires only content-plane modules and content-plane credentials (ADR-0001).
# Apply only through CI, via the protected "content-prod" GitHub Environment.

locals {
  env = "prod"
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

provider "supabase" {
  access_token = var.supabase_content_access_token
}

module "content_storage" {
  source = "../../modules/content-storage"

  env               = local.env
  account_id        = var.cloudflare_account_id
  use_custom_domain = var.use_custom_domain
  packs_zone_id     = var.packs_zone_id
  packs_domain      = var.packs_domain

  # Published prod pack versions are locked indefinitely (BE-2.7: never
  # overwrite a published version path). Pruning old versions later means
  # changing this rule first, which needs a reviewed change.
  packs_lock_retention_days = null
}

module "content_db" {
  source = "../../modules/content-db"

  env               = local.env
  organization_id   = var.supabase_content_organization_id
  database_password = var.content_db_password
  region            = var.content_db_region
  instance_size     = var.content_db_instance_size
}
