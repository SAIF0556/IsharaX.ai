# TFLint config for every root and module (run with --recursive from terraform/).
# The terraform ruleset is bundled with TFLint, so no plugin download is needed.

config {
  call_module_type = "local"
}

plugin "terraform" {
  enabled = true
  preset  = "recommended"
}

# Stricter than "recommended": snake_case names, documented variables/outputs,
# and the main.tf / variables.tf / outputs.tf layout.
rule "terraform_naming_convention" {
  enabled = true
}

rule "terraform_documented_variables" {
  enabled = true
}

rule "terraform_documented_outputs" {
  enabled = true
}

rule "terraform_standard_module_structure" {
  enabled = true
}
