# Content-plane credentials and identifiers. Supply every value through
# TF_VAR_<name> environment variables (secret manager locally, GitHub
# Environment secrets/vars in CI). Never put literals in this repo.

variable "cloudflare_api_token" {
  description = "Scoped API token for the content-plane Cloudflare account (R2 write, R2 custom domain, zone cache rules)."
  type        = string
  sensitive   = true
}

variable "cloudflare_account_id" {
  description = "Content-plane Cloudflare account ID."
  type        = string
}

variable "use_custom_domain" {
  description = "Serve packs from packs_domain. false uses r2.dev and needs no domain or zone (free, dev only)."
  type        = bool
  default     = true
}

variable "packs_zone_id" {
  description = "Cloudflare zone ID that contains packs_domain (must be in the same account as the buckets). Required when use_custom_domain is true."
  type        = string
  default     = null
}

variable "packs_domain" {
  description = "Public hostname for packs and the catalog in this environment. Required when use_custom_domain is true."
  type        = string
  default     = null
}

variable "supabase_content_access_token" {
  description = "Supabase access token of the content-plane machine user. That user must not be a member of any other plane's organisation."
  type        = string
  sensitive   = true
}

variable "supabase_content_organization_id" {
  description = "Slug of the content-plane Supabase organisation."
  type        = string
}

variable "content_db_password" {
  description = "Postgres password for the content database."
  type        = string
  sensitive   = true
}

variable "content_db_region" {
  description = "Supabase region for the content database."
  type        = string
  default     = "ap-south-1"
}

variable "content_db_instance_size" {
  description = "Supabase compute size for the content database."
  type        = string
  default     = "micro"
}
