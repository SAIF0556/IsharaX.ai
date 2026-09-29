#!/usr/bin/env bash
# check-plane-isolation.sh: enforce the two-plane rule of ADR-0001 in the IaC.
#
# Fails (exit 1) when:
#   1. a terraform/envs/content-* root refers to the learner-db module,
#      learner variables or learner resources;
#   2. a terraform/envs/learner-* root refers to content modules, R2 or
#      Cloudflare (provider, resources, tokens or env vars);
#   3. a content-* module refers to learner-plane things, or a learner-*
#      module refers to content modules, R2 or Cloudflare;
#   4. any root reads another root's state (terraform_remote_state);
#   5. a directory under terraform/envs or terraform/modules is not named
#      content-* or learner-*, so its plane cannot be classified.
# Exits 2 on usage or environment errors.
#
# Every line is matched, comments included, so a root cannot even carry a
# commented-out cross-plane reference. .terraform/ caches are skipped.
#
# Portable: bash 3.2+ (macOS default) with GNU or BSD grep. No other tools.
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "${script_dir}/.." && pwd)"
envs_dir="${repo_root}/terraform/envs"
modules_dir="${repo_root}/terraform/modules"

# POSIX ERE, matched case-insensitively.
learner_refs='learner[-_]db|modules/learner|isharaar-learner|var\.[a-z0-9_]*learner|variable[[:space:]]+"[a-z0-9_]*learner|TF_VAR_[a-z0-9_]*learner'
content_refs='modules/content|content[-_](storage|db)|isharaar-(content|packs|media)|var\.[a-z0-9_]*content|variable[[:space:]]+"[a-z0-9_]*content|TF_VAR_[a-z0-9_]*content'
cloudflare_refs='cloudflare|(^|[^a-z0-9])r2([^a-z0-9]|$)'
remote_state_refs='terraform_remote_state'

failures=0
content_roots=0
learner_roots=0
modules_checked=0

# scan <label> <dir> <ere>: report matching lines as a failure.
scan() {
  local label="$1" dir="$2" pattern="$3" matches rc=0
  matches="$(grep -rniIE --exclude-dir=.terraform -e "${pattern}" "${dir}")" || rc=$?
  case "${rc}" in
    0)
      printf 'FAIL  %s\n' "${label}" >&2
      printf '%s\n' "${matches}" | sed "s#^${repo_root}/#      #" >&2
      failures=$((failures + 1))
      ;;
    1)
      printf 'ok    %s\n' "${label}"
      ;;
    *)
      printf 'ERROR grep exited %s while scanning %s\n' "${rc}" "${dir}" >&2
      exit 2
      ;;
  esac
}

unclassified() {
  printf 'FAIL  %s is neither content-* nor learner-*; rename it so its plane is explicit\n' "${1#"${repo_root}"/}" >&2
  failures=$((failures + 1))
}

for required in "${envs_dir}" "${modules_dir}"; do
  if [ ! -d "${required}" ]; then
    printf 'ERROR %s not found (repo root: %s)\n' "${required}" "${repo_root}" >&2
    exit 2
  fi
done

printf 'Checking plane isolation under %s\n\n' "${repo_root}"

for dir in "${envs_dir}"/*/; do
  [ -d "${dir}" ] || continue
  dir="${dir%/}"
  name="$(basename "${dir}")"
  rel="terraform/envs/${name}"
  case "${name}" in
    content-*)
      content_roots=$((content_roots + 1))
      scan "${rel}: no learner-db module, learner variables or learner resources" "${dir}" "${learner_refs}"
      scan "${rel}: no terraform_remote_state" "${dir}" "${remote_state_refs}"
      ;;
    learner-*)
      learner_roots=$((learner_roots + 1))
      scan "${rel}: no content modules or content variables" "${dir}" "${content_refs}"
      scan "${rel}: no Cloudflare or R2" "${dir}" "${cloudflare_refs}"
      scan "${rel}: no terraform_remote_state" "${dir}" "${remote_state_refs}"
      ;;
    *)
      unclassified "${dir}"
      ;;
  esac
done

for dir in "${modules_dir}"/*/; do
  [ -d "${dir}" ] || continue
  dir="${dir%/}"
  name="$(basename "${dir}")"
  rel="terraform/modules/${name}"
  modules_checked=$((modules_checked + 1))
  case "${name}" in
    content-*)
      scan "${rel}: no learner-plane references" "${dir}" "${learner_refs}"
      ;;
    learner-*)
      scan "${rel}: no content modules or content variables" "${dir}" "${content_refs}"
      scan "${rel}: no Cloudflare or R2" "${dir}" "${cloudflare_refs}"
      ;;
    *)
      unclassified "${dir}"
      ;;
  esac
done

# An empty tree must not pass by accident.
if [ "${content_roots}" -eq 0 ] || [ "${learner_roots}" -eq 0 ]; then
  printf 'FAIL  expected at least one content-* and one learner-* root (found %s and %s)\n' \
    "${content_roots}" "${learner_roots}" >&2
  failures=$((failures + 1))
fi

printf '\n'
if [ "${failures}" -gt 0 ]; then
  printf 'Plane isolation check FAILED: %s problem(s).\n' "${failures}" >&2
  exit 1
fi
printf 'Plane isolation check passed: %s content root(s), %s learner root(s), %s module(s).\n' \
  "${content_roots}" "${learner_roots}" "${modules_checked}"
