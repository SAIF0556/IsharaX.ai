# Learner-plane credentials and identifiers. Supply every value through
# TF_VAR_<name> environment variables from the India-hosted secret manager.
# Never put literals in this repo.

variable "supabase_learner_access_token" {
  description = "Supabase access token of the learner-plane machine user. That user must be a member of the learner organisation only."
  type        = string
  sensitive   = true
}

variable "supabase_learner_organization_id" {
  description = "Slug of the learner-plane Supabase organisation."
  type        = string
}

variable "learner_db_password" {
  description = "Postgres password for the learner database."
  type        = string
  sensitive   = true
}

variable "learner_db_instance_size" {
  description = "Supabase compute size for the learner database."
  type        = string
  default     = "small"
}

variable "be_op1_approved" {
  description = "Phase 2 gate. Set to true only after BE-OP.1 and ADR-0001 are signed off. While false, plan and apply fail."
  type        = bool
  default     = false
}
