variable "env" {
  description = "Learner-plane environment suffix: staging (synthetic data only) or prod."
  type        = string

  validation {
    condition     = contains(["staging", "prod"], var.env)
    error_message = "env must be staging or prod. There is no learner-plane dev environment."
  }
}

variable "organization_id" {
  description = "Slug of the learner-plane Supabase organisation. It must be a different organisation, with different members and tokens, from any other plane."
  type        = string
}

variable "database_password" {
  description = "Postgres password for the project. Supply via TF_VAR_* from the India-hosted secret manager; never commit it."
  type        = string
  sensitive   = true

  validation {
    condition     = length(var.database_password) >= 24
    error_message = "database_password must be at least 24 characters."
  }
}

variable "region" {
  description = "Supabase region code. Learner data must stay in India, so only ap-south-1 (Mumbai) is accepted (BE-OP.1, DPDP, CERT-In)."
  type        = string
  default     = "ap-south-1"

  validation {
    condition     = var.region == "ap-south-1"
    error_message = "The learner plane must be provisioned in ap-south-1 (Mumbai) only. No other region is permitted for learner data."
  }
}

variable "instance_size" {
  description = "Supabase compute size (for example small, medium). The provider validates the allowed values."
  type        = string
  default     = "small"
}

variable "be_op1_approved" {
  description = "Phase 2 gate. Leave false until BE-OP.1 (learner plane provisioning in India) and ADR-0001 are signed off; while false, any plan or apply fails."
  type        = bool
  default     = false
}
