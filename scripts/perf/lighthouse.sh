#!/usr/bin/env bash
# Requires Chrome. Example: scripts/perf/lighthouse.sh http://localhost:3000 /tmp/lh / /products/listingiq/
# usage: lh.sh <base> <outdir> route...   — runs mobile + desktop Lighthouse (performance only)
base=$1; out=$2; shift 2
mkdir -p "$out"

for r in "$@"; do
  name=$(echo "$r" | sed 's#^/##; s#/$##; s#/#_#g'); name=${name:-home}
  for form in mobile desktop; do
    extra=""; [ $form = desktop ] && extra="--preset=desktop"
    CHROME_PATH=${CHROME_PATH:-/usr/bin/google-chrome} npx -y lighthouse@13 "$base$r" $extra --only-categories=performance \
      --chrome-flags="--headless=new --no-sandbox" --blocked-url-patterns='*googletagmanager*' --blocked-url-patterns='*clarity.ms*' --blocked-url-patterns='*tawk.to*' \
      --output=json --output-path="$out/$name.$form.json" --quiet || echo "LH failed $r $form"
    node -e '
      const j=require(process.argv[1]);const a=j.audits;
      const f=(k)=>a[k]?.displayValue??"-";
      console.log([process.argv[2].padEnd(8),process.argv[3].padEnd(40),"score="+Math.round(j.categories.performance.score*100),"FCP="+f("first-contentful-paint"),"LCP="+f("largest-contentful-paint"),"TBT="+f("total-blocking-time"),"CLS="+f("cumulative-layout-shift"),"SI="+f("speed-index"),"bytes="+Math.round(a["total-byte-weight"].numericValue/1024)+"KB"].join(" "))' "$out/$name.$form.json" $form "$r"
  done
done
