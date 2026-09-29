terraform {
  required_version = ">= 1.8.0"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.26.0"
    }
    supabase = {
      source  = "supabase/supabase"
      version = "~> 1.11.0"
    }
  }

  # TODO(state): configure the remote backend before the first plan.
  # Requirements (ADR-0001):
  #   - one state per root; content-plane state never shares a bucket, account
  #     or credential with any other plane's state;
  #   - encrypted at rest, versioned, with locking (the state holds the
  #     content DB password);
  #   - backend credentials come from the environment, never from this file.
  # CI refuses to plan or apply while no backend block is configured here.
  #
  # backend "<type>" {
  #   # TODO(state): bucket/container, key = "content-staging/terraform.tfstate", locking
  # }
}
