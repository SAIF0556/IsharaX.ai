# Content plane database (BE-1.1, BE-2.1): words, lemma_map, signers,
# reviewers, versions, licences. It holds no learner data (ADR-0001).
# Schema and migrations live in isharaar-backend, not here.

resource "supabase_project" "this" {
  organization_id   = var.organization_id
  name              = "isharaar-content-${var.env}"
  database_password = var.database_password
  region            = var.region
  instance_size     = var.instance_size

  # legacy_api_keys_enabled is deprecated in provider 1.11.x and left unset.
  # TODO(verify): API key strategy (publishable/secret keys) with BE-2.11.

  lifecycle {
    prevent_destroy = true
  }
}

resource "supabase_settings" "this" {
  project_ref     = supabase_project.this.id
  ssl_enforcement = true

  # TODO(verify): network restrictions. The attribute takes serialised JSON
  # whose keys are not schema-validated by the provider; confirm the shape
  # against the Management API before restricting DB access to the pipeline's
  # egress IPs.
}
