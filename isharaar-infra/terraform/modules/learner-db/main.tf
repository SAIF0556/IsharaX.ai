# Learner-data plane database (BE-OP.1). PHASE 2: do not apply until BE-OP.1
# is approved. The be_op1_approved precondition below makes plan/apply fail
# until then; `validate` still works because variables are unknown there.
#
# India only: the region variable rejects anything but ap-south-1. Region
# cannot be changed in place by the provider, so this check is the control.
#
# Still to be added in Phase 2 (each needs provider support confirmed first):
#   TODO(verify): PITR 7-14 days (BE-OPS.2). The provider manages compute
#                 size, but no PITR add-on attribute was found in 1.11.x.
#   TODO(verify): network restrictions JSON shape for supabase_settings.network.
#   TODO(verify): auth settings for BE-OP.2/OP.3 via supabase_settings.auth.
#   TODO(verify): log drain to India-hosted storage, 180-day retention (BE-OPS.1).

resource "supabase_project" "this" {
  organization_id   = var.organization_id
  name              = "isharaar-learner-${var.env}"
  database_password = var.database_password
  region            = var.region
  instance_size     = var.instance_size

  lifecycle {
    prevent_destroy = true

    precondition {
      condition     = var.be_op1_approved
      error_message = "Learner plane is Phase 2. Do not plan or apply until BE-OP.1 and ADR-0001 are signed off by the Tech Lead and Privacy Lead, then set be_op1_approved = true."
    }
  }
}

resource "supabase_settings" "this" {
  project_ref     = supabase_project.this.id
  ssl_enforcement = true
}
