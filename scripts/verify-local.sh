#!/usr/bin/env bash

set -o pipefail

OUTPUT_DIR="${VERIFY_OUTPUT_DIR:-.verification}"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
OUTPUT_FILE="${VERIFY_OUTPUT_FILE:-${OUTPUT_DIR}/verification-${TIMESTAMP}.md}"
LATEST_FILE="${OUTPUT_DIR}/latest.md"

RUN_LINT=true
RUN_BUILD=true
EXPECTED_FILES=()
OVERALL_STATUS=0
LINT_STATUS="SKIPPED"
BUILD_STATUS="SKIPPED"
WHITESPACE_STATUS="NOT_RUN"
SCOPE_STATUS="SKIPPED"

usage() {
  cat <<'USAGE'
Usage:
  ./scripts/verify-local.sh [options]

Options:
  --expected <file...>   Expected changed files for the current step.
                         Example: --expected src/App.tsx src/App.css
  --no-lint              Skip npm run lint.
  --no-build             Skip npm run build.
  --help                 Show this help.

Examples:
  ./scripts/verify-local.sh

  ./scripts/verify-local.sh --expected src/App.tsx src/App.css

  npm run verify:local -- --expected src/App.tsx src/App.css
USAGE
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --expected)
      shift
      while [[ $# -gt 0 && "$1" != --* ]]; do
        EXPECTED_FILES+=("$1")
        shift
      done
      ;;
    --no-lint)
      RUN_LINT=false
      shift
      ;;
    --no-build)
      RUN_BUILD=false
      shift
      ;;
    --help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1"
      usage
      exit 2
      ;;
  esac
done

mkdir -p "$OUTPUT_DIR"

exec > >(tee "$OUTPUT_FILE") 2>&1

run_section() {
  local title="$1"
  shift

  echo
  echo "## ${title}"
  echo '```text'
  "$@"
  local exit_code=$?
  echo '```'
  echo "Exit code: ${exit_code}"

  return "${exit_code}"
}

run_quality_check() {
  local title="$1"
  shift

  run_section "$title" "$@"
  local exit_code=$?

  if [[ "$exit_code" -ne 0 ]]; then
    OVERALL_STATUS=1
  fi

  return "$exit_code"
}

collect_changed_files() {
  {
    git diff --name-only
    git diff --cached --name-only
    git ls-files --others --exclude-standard
  } | sort -u
}

print_expected_files() {
  if [[ "${#EXPECTED_FILES[@]}" -eq 0 ]]; then
    echo "No expected file list provided."
    return 0
  fi

  printf '%s\n' "${EXPECTED_FILES[@]}"
}

is_expected_file() {
  local file="$1"

  for expected in "${EXPECTED_FILES[@]}"; do
    if [[ "$file" == "$expected" ]]; then
      return 0
    fi
  done

  return 1
}

run_scope_check() {
  echo
  echo "## Scope Check"
  echo '```text'

  if [[ "${#EXPECTED_FILES[@]}" -eq 0 ]]; then
    echo "Scope check skipped because no expected file list was provided."
    SCOPE_STATUS="SKIPPED"
    echo '```'
    return 0
  fi

  local unexpected_found=false
  local changed_files
  changed_files="$(collect_changed_files)"

  if [[ -z "$changed_files" ]]; then
    echo "No changed files found."
  else
    echo "Changed files:"
    echo "$changed_files"
    echo
  fi

  echo "Expected files:"
  print_expected_files
  echo

  while IFS= read -r file; do
    [[ -z "$file" ]] && continue

    if ! is_expected_file "$file"; then
      echo "Unexpected changed file: $file"
      unexpected_found=true
    fi
  done <<< "$changed_files"

  if [[ "$unexpected_found" == true ]]; then
    echo
    echo "Scope check: REVIEW NEEDED"
    SCOPE_STATUS="REVIEW_NEEDED"
  else
    echo "Scope check: PASS"
    SCOPE_STATUS="PASS"
  fi

  echo '```'
}

echo "# Local Verification Report"
echo
echo "Generated at: $(date --iso-8601=seconds)"
echo "Project path: $(pwd)"
echo "Report file: ${OUTPUT_FILE}"
echo

echo "## Environment"
echo '```text'
echo "User: $(whoami)"
echo "OS: $(uname -a)"
echo "Node: $(node -v 2>/dev/null || echo 'node not found')"
echo "npm: $(npm -v 2>/dev/null || echo 'npm not found')"
echo "Git: $(git --version 2>/dev/null || echo 'git not found')"
echo '```'

run_section "Git Branch" git branch --show-current
run_section "Git Remote" git remote -v
run_section "Git Branch Tracking" git branch -vv
run_section "Git Status Short" git status --short

echo
echo "## Changed Files"
echo '```text'
collect_changed_files
echo '```'

run_section "Git Diff Name Only" git diff --name-only
run_section "Git Diff Stat" git diff --stat

if run_quality_check "Git Diff Check" git diff --check; then
  WHITESPACE_STATUS="PASS"
else
  WHITESPACE_STATUS="FAIL"
fi

echo
echo "## Expected Files"
echo '```text'
print_expected_files
echo '```'

run_scope_check

run_section "package.json Scripts" npm pkg get scripts

if [[ "$RUN_LINT" == true ]]; then
  if run_quality_check "npm run lint" env CI=1 NO_COLOR=1 FORCE_COLOR=0 npm run lint; then
    LINT_STATUS="PASS"
  else
    LINT_STATUS="FAIL"
  fi
fi

if [[ "$RUN_BUILD" == true ]]; then
  if run_quality_check "npm run build" env CI=1 NO_COLOR=1 FORCE_COLOR=0 npm run build; then
    BUILD_STATUS="PASS"
  else
    BUILD_STATUS="FAIL"
  fi
fi

run_section "Last 5 Commits" git log --oneline -5

echo
echo "## Verification Summary"
echo '```text'
changed_files="$(collect_changed_files | tr '\n' ' ')"
echo "Changed files: ${changed_files:-none}"
echo "Whitespace check: ${WHITESPACE_STATUS}"
echo "Scope check: ${SCOPE_STATUS}"
echo "Lint: ${LINT_STATUS}"
echo "Build: ${BUILD_STATUS}"
echo "Overall status: $([[ "$OVERALL_STATUS" -eq 0 ]] && echo PASS || echo FAIL)"
echo '```'

cp "$OUTPUT_FILE" "$LATEST_FILE"

echo
echo "Saved report:"
echo "- ${OUTPUT_FILE}"
echo "- ${LATEST_FILE}"

exit "$OVERALL_STATUS"
