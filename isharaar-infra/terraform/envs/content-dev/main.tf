# Root: content plane, environment "dev" (synthetic data only).
# Wires only content-plane modules and content-plane credentials (ADR-0001).

locals {
  env = "dev"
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

  # Dev packs stay locked for 1 day, so test uploads still cannot be
  # overwritten but can be cleaned up.
  packs_lock_retention_days = 1
}

module "content_db" {
  source = "../../modules/content-db"

  env               = local.env
  organization_id   = var.supabase_content_organization_id
  database_password = var.content_db_password
  region            = var.content_db_region
  instance_size     = var.content_db_instance_size
}
