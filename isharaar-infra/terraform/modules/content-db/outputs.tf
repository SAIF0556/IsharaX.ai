output "project_ref" {
  description = "Supabase project reference (ID) of the content database."
  value       = supabase_project.this.id
}

output "project_name" {
  description = "Supabase project name."
  value       = supabase_project.this.name
}

output "region" {
  description = "Region the content database was created in."
  value       = supabase_project.this.region
}

output "api_url" {
  description = "Project API URL, derived from the project ref using Supabase's default <ref>.supabase.co hostname."
  value       = "https://${supabase_project.this.id}.supabase.co"
}
