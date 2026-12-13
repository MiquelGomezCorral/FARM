#!/usr/bin/env bash
# Builds every figure in figures/src (one standalone PDF each, copied to figures/) and then the deck
# (slides.tex -> slides.pdf). Runs from any folder; exits non-zero on the first failure.
# Aux files go to build/, which holds nothing but build output (a stale source copy there would shadow the real one).
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
build="$here/build"
mkdir -p "$build"

run_latex() {  # run_latex <file.tex>: latexmk into build/, full log to build/<name>.out.txt, last lines on failure
    local src="$1" name
    name="$(basename "$src" .tex)"
    if ! latexmk -cd -pdf -interaction=nonstopmode -halt-on-error -outdir="$build" "$src" >"$build/$name.out.txt" 2>&1; then
        echo "FAILED: $src (full log: $build/$name.out.txt)" >&2
        grep -n -m5 -A3 '^!' "$build/$name.log" >&2 || tail -n 20 "$build/$name.out.txt" >&2
        exit 1
    fi
}

for src in "$here"/figures/src/*.tex; do
    name="$(basename "$src" .tex)"
    [ "$name" = figstyle ] && continue  # shared preamble, not a document
    run_latex "$src"
    cp "$build/$name.pdf" "$here/figures/$name.pdf"
    echo "figure: $name"
done

run_latex "$here/slides.tex"
cp "$build/slides.pdf" "$here/slides.pdf"
echo "deck: $here/slides.pdf"
