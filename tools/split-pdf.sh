#!/usr/bin/env bash
# split-pdf.sh — split a big PDF into valid, readable PDFs of at most N MB each (default 10).
#
# Splits on PAGE boundaries (a plain byte split would produce files nothing can open).
# Each part is as large as possible without going over the limit.
#
# Usage:   ./split-pdf.sh book.pdf [max_mb] [output_dir]
# Example: ./split-pdf.sh Lehninger.pdf 10 parts
# Needs:   qpdf   (Debian/Ubuntu: sudo apt install qpdf   Fedora: sudo dnf install qpdf   Arch: sudo pacman -S qpdf)

set -euo pipefail

in="${1:-}"; max_mb="${2:-10}"; out="${3:-}"
if [[ -z "$in" || ! -f "$in" ]]; then echo "Usage: $0 book.pdf [max_mb=10] [output_dir]" >&2; exit 1; fi
command -v qpdf >/dev/null || { echo "qpdf is not installed. Debian/Ubuntu: sudo apt install qpdf" >&2; exit 1; }
[[ "$max_mb" =~ ^[0-9]+$ && "$max_mb" -gt 0 ]] || { echo "max_mb must be a whole number" >&2; exit 1; }

limit=$(( max_mb * 1000 * 1000 ))                      # decimal MB, so "10MB" is safely under Drive's/uploader's idea of 10 MB
base="$(basename "${in%.*}")"
out="${out:-${base}_parts}"
mkdir -p "$out"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT

# qpdf exits 0 = ok, 3 = ok with warnings; anything else is a failure
run_qpdf() { local rc=0; qpdf --no-warn "$@" 2>/dev/null || rc=$?; [[ $rc -eq 0 || $rc -eq 3 ]]; }

total=$(qpdf --show-npages "$in" 2>/dev/null)
echo "Input: $in — $total pages, $(du -h "$in" | cut -f1). Splitting into parts of at most ${max_mb} MB."

# size in bytes of pages $1..$2 written as a PDF to file $3
size_of() { run_qpdf --empty --pages "$in" "$1-$2" -- "$3"; stat -c %s "$3"; }

start=1; part=1
while (( start <= total )); do
  probe="$tmp/probe.pdf"; best="$tmp/best.pdf"
  best_end=$start
  s=$(size_of "$start" "$start" "$best")
  if (( s > limit )); then
    echo "  warning: page $start alone is $(( s / 1000000 )) MB, over the limit; it gets its own part." >&2
  else
    # grow the range by doubling until it no longer fits (or the book ends)...
    good=$start; bad=0; step=1
    while (( good < total )); do
      cand=$(( good + step )); (( cand > total )) && cand=$total
      s=$(size_of "$start" "$cand" "$probe")
      if (( s <= limit )); then good=$cand; cp "$probe" "$best"; step=$(( step * 2 )); else bad=$cand; break; fi
    done
    # ...then binary-search between the last page that fit and the first that did not
    if (( bad )); then
      lo=$good; hi=$bad
      while (( hi - lo > 1 )); do
        mid=$(( (lo + hi) / 2 ))
        s=$(size_of "$start" "$mid" "$probe")
        if (( s <= limit )); then lo=$mid; cp "$probe" "$best"; else hi=$mid; fi
      done
      good=$lo
    fi
    best_end=$good
  fi
  name="$(printf '%s/%s_part%02d_p%04d-%04d.pdf' "$out" "$base" "$part" "$start" "$best_end")"
  # make sure $best holds exactly pages start..best_end (single-page case, or no growth)
  if (( best_end == start )); then size_of "$start" "$start" "$best" >/dev/null; fi
  mv "$best" "$name"
  printf '  part %02d: pages %d-%d  (%s)\n' "$part" "$start" "$best_end" "$(du -h "$name" | cut -f1)"
  start=$(( best_end + 1 )); part=$(( part + 1 ))
done

echo "Done. $(( part - 1 )) files in: $out/"
echo "Upload that folder to Google Drive. Page numbers in the file names are the original book's PDF page numbers."
