variable "env" {
  description = "Content-plane environment suffix: dev, staging or prod."
  type        = string

  validation {
    condition     = contains(["dev", "staging", "prod"], var.env)
    error_message = "env must be one of: dev, staging, prod."
  }
}

variable "organization_id" {
  description = "Slug of the content-plane Supabase organisation. Must not be the organisation that holds learner data."
  type        = string
}

variable "database_password" {
  description = "Postgres password for the project. Supply via TF_VAR_* from the secret manager; never commit it."
  type        = string
  sensitive   = true

  validation {
    condition     = length(var.database_password) >= 24
    error_message = "database_password must be at least 24 characters."
  }
}

variable "region" {
  description = "Supabase region code. The content plane holds no learner data, so any region is allowed; ap-south-1 (Mumbai) is the default to keep staging and prod close to users."
  type        = string
  default     = "ap-south-1"

  validation {
    condition     = can(regex("^[a-z]{2}-[a-z]+-[0-9]$", var.region))
    error_message = "region must be a Supabase region code such as ap-south-1."
  }
}

variable "instance_size" {
  description = "Supabase compute size (for example micro, small, medium). The provider validates the allowed values."
  type        = string
  default     = "micro"
}
