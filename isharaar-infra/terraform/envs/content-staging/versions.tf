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

  # Remote state on Cloudflare R2 (S3-compatible). The state bucket is created
  # by hand once (see runbooks/state-backend.md) and is separate from the
  # content buckets this root manages. Bucket and endpoint are passed at init:
  #   tofu init -backend-config=bucket=<state bucket> \
  #             -backend-config=endpoints={s3="https://<account_id>.r2.cloudflarestorage.com"}
  # Credentials come from AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY (an R2 API token).
  backend "s3" {
    key    = "content-staging/terraform.tfstate"
    region = "auto"

    use_lockfile                = true
    skip_credentials_validation = true
    skip_region_validation      = true
    skip_requesting_account_id  = true
    skip_metadata_api_check     = true
    skip_s3_checksum            = true
    use_path_style              = true
  }
}
