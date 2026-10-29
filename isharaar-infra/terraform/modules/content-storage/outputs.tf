output "bucket_names" {
  description = "R2 bucket names keyed by role: packs, media_masters, media_derived."
  value       = { for role, bucket in cloudflare_r2_bucket.this : role => bucket.name }
}

output "packs_base_url" {
  description = "Public HTTPS base URL for packs and the catalog. Nothing learner-specific may ever be appended to it."
  value       = var.use_custom_domain ? "https://${cloudflare_r2_custom_domain.packs[0].domain}" : "https://${cloudflare_r2_managed_domain.this["packs"].domain}"
}

output "packs_lock_mode" {
  description = "Effective bucket-lock condition type on packs/ (Indefinite or Age)."
  value       = var.packs_lock_retention_days == null ? "Indefinite" : "Age"
}
