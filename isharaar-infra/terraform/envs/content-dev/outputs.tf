output "bucket_names" {
  description = "R2 bucket names keyed by role."
  value       = module.content_storage.bucket_names
}

output "packs_base_url" {
  description = "Public HTTPS base URL for packs and the catalog."
  value       = module.content_storage.packs_base_url
}

output "packs_lock_mode" {
  description = "Bucket-lock condition type on packs/."
  value       = module.content_storage.packs_lock_mode
}

output "content_db_project_ref" {
  description = "Supabase project ref of the content database."
  value       = module.content_db.project_ref
}

output "content_db_api_url" {
  description = "API URL of the content database project."
  value       = module.content_db.api_url
}
