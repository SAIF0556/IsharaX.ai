terraform {
  required_version = ">= 1.8.0"

  required_providers {
    supabase = {
      source  = "supabase/supabase"
      version = "~> 1.11.0"
    }
  }

  # TODO(state): configure the remote backend before the first plan.
  # Requirements (ADR-0001, BE-OP.1):
  #   - one state per root, stored in India, in a learner-plane account that
  #     no other plane's credentials can reach;
  #   - encrypted at rest (OpenTofu state encryption with an India-region KMS
  #     key is preferred), versioned, with locking. The state holds the
  #     learner DB password;
  #   - backend credentials come from the environment, never from this file.
  # CI refuses to plan or apply while no backend block is configured here.
  #
  # backend "<type>" {
  #   # TODO(state): bucket/container, key = "learner-staging/terraform.tfstate", locking
  # }
}
