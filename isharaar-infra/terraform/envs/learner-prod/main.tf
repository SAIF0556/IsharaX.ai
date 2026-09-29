# Root: learner-data plane, environment "prod-learner" (real learner data,
# India only). PHASE 2: do not apply until BE-OP.1 is approved. See README.md.
# Wires only learner-plane modules and learner-plane credentials (ADR-0001).

locals {
  env = "prod"
}

provider "supabase" {
  access_token = var.supabase_learner_access_token
}

module "learner_db" {
  source = "../../modules/learner-db"

  env               = local.env
  organization_id   = var.supabase_learner_organization_id
  database_password = var.learner_db_password
  region            = "ap-south-1"
  instance_size     = var.learner_db_instance_size
  be_op1_approved   = var.be_op1_approved
}
