#!/usr/bin/env bash
# Gate "touch-cases" (work order 034): the task's worktree, in the current directory, builds, changes only what the order
# lets it change, and passes every case that order 033 was refused for (checks/touch-cases.mjs).
#
#   checks/touch-cases.sh BASE      BASE: the commit the lane started from
# `harness gate docs/tasks/034-....md --worktree DIR` runs it with the worktree as the working directory. The gate, its
# cases and the browser script it uses are the ones beside this file, never the worktree's: a lane cannot edit its judge.
# Exit codes and result line follow the harness gate contract (unghost docs/harness/CONTRACTS.md section 2): 0 PASS,
# 1 FAIL, 3 ERROR (not judged); the last line is the result. It writes only to a scratch folder. About a minute and a half.
set -u
NAME=touch-cases
err()  { echo "ERROR $NAME: $*" >&2; exit 3; }
fail() { echo "FAIL $NAME: $*" >&2; exit 1; }
here="$(cd "$(dirname "$0")" && pwd -P)" || err "cannot find the gate's own folder"
tree="$(git -C "$PWD" rev-parse --show-toplevel 2>/dev/null)" || err "$PWD is not inside a git checkout"
base="${1:-}"; [ -n "$base" ] || err "no base commit given"
git -C "$tree" rev-parse -q --verify "$base^{commit}" >/dev/null || err "the base commit $base is not in this checkout"
git -C "$tree" merge-base --is-ancestor "$base" HEAD || fail "HEAD does not come from the base commit $base"
[ -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ] || err "Google Chrome is not installed here"

# the commit is judged, not loose files (a lane's own .harness/ apart)
dirty="$(git -C "$tree" status --porcelain --untracked-files=all | grep -v '^...\.harness/' | head -5)"
[ -z "$dirty" ] || { echo "$dirty" | sed 's/^/  /'; fail "uncommitted changes: commit the work by path, then run the gate"; }
head="$(git -C "$tree" rev-parse --short HEAD)"
[ "$(git -C "$tree" rev-parse HEAD)" != "$(git -C "$tree" rev-parse "$base^{commit}")" ] || echo "  note: HEAD is the base commit: nothing has been done yet"

# only what the order owns (the harness gives the list; run by hand without it, this step says so)
# (a function, not one long command substitution: macOS's bash 3.2 cannot read a `case` inside one)
strangers() {
  git -C "$tree" diff --name-only --no-renames "$base" HEAD | while IFS= read -r file; do
    mine=0
    while IFS= read -r own; do
      [ -n "$own" ] || continue
      if [ "$file" = "$own" ]; then mine=1; fi
      if [ "${own%/}" != "$own" ] && [ "${file#"$own"}" != "$file" ]; then mine=1; fi
    done <<LIST
$HARNESS_OWNED
.harness/
LIST
    [ $mine = 1 ] || echo "$file"
  done
}
if [ -n "${HARNESS_OWNED:-}" ]; then
  out="$(strangers)"
  [ -z "$out" ] || { echo "$out" | sed 's/^/  /'; fail "files changed that the order does not own: $(echo "$out" | head -3 | tr '\n' ' ')"; }
else echo "  note: run without the harness: the files changed were not held against the order"; fi

b="$(cd "$tree" && "$here/build.sh" 2>&1)"; c=$?; echo "$b" | tail -1 | sed 's/^/  /'
[ $c = 0 ] || { [ $c = 3 ] && err "the build could not be judged: $(echo "$b" | tail -1)"; fail "the build gate fails: $(echo "$b" | tail -1)"; }

tmp="$(mktemp -d)" || err "mktemp failed"; trap 'rm -rf "$tmp"' EXIT
mkdir "$tmp/source" && cp -R "$tree/source/src" "$tree/source/build.mjs" "$tree/source/template.html" "$tree/source/package.json" "$tmp/source/" && ln -s "$tree/source/node_modules" "$tmp/source/node_modules" || err "could not copy source/ to a scratch folder"
(cd "$tmp/source" && node build.mjs --dev >"$tmp/dev.log" 2>&1) && [ -f "$tmp/dev.html" ] || { tail -5 "$tmp/dev.log" | sed 's/^/  /'; fail "the development page does not build"; }
node "$here/touch-cases.mjs" --page "$tmp/dev.html" >"$tmp/cases.txt" 2>&1; c=$?
grep -A1 -E '^BAD|no result' "$tmp/cases.txt" | cut -c1-500 | head -34; last="$(tail -1 "$tmp/cases.txt")"
case $c in 0) echo "PASS $NAME: commit $head: ${last#PASS touch-cases: }";; 1) fail "commit $head: ${last#FAIL touch-cases: }";; *) err "${last#ERROR touch-cases: }";; esac
