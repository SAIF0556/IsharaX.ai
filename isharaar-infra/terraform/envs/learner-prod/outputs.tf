output "learner_db_project_ref" {
  description = "Supabase project ref of the learner database."
  value       = module.learner_db.project_ref
}

output "learner_db_region" {
  description = "Region of the learner database (always ap-south-1)."
  value       = module.learner_db.region
}

output "learner_db_api_url" {
  description = "API URL of the learner database project."
  value       = module.learner_db.api_url
}
