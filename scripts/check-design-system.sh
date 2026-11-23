#!/usr/bin/env bash
set -e

FAILED=0

echo "Running Design System Linter..."

# 1. Check for border-t-2
if grep -rn "border-t-2" app components; then
  echo "❌ Error: Found 'border-t-2'. All rules must be 1px."
  FAILED=1
fi

# 2. Check for 800px
if grep -rn "800px" app components; then
  echo "❌ Error: Found '800px'. Content column must use var(--col-w)."
  FAILED=1
fi

# 3. Check for non-scaling-stroke
if grep -rn "non-scaling-stroke" app components; then
  echo "❌ Error: Found 'non-scaling-stroke'. Do not use non-scaling-stroke."
  FAILED=1
fi

# 4. Check for repeat: Infinity
if grep -rn "repeat: Infinity" app components; then
  echo "❌ Error: Found 'repeat: Infinity'. No infinite animations permitted."
  FAILED=1
fi

# 5. Check for outline-none without replacement
if grep -rn "outline-none" app components; then
  echo "❌ Error: Found 'outline-none'."
  FAILED=1
fi

# 6. Check for whitespace-nowrap in components/Note.tsx
if grep -rn "whitespace-nowrap" components/Note.tsx; then
  echo "❌ Error: Found 'whitespace-nowrap' in components/Note.tsx."
  FAILED=1
fi

# 7. Check for overflow-x-hidden on page wrapper in app/
if grep -rn "overflow-x-hidden" app; then
  echo "❌ Error: Found 'overflow-x-hidden' in app/."
  FAILED=1
fi

# 8. Check for preserveAspectRatio="none" outside Underline.tsx
PAR_MATCHES=$(grep -rn 'preserveAspectRatio="none"' app components | grep -v "components/Underline.tsx" || true)
if [ -n "$PAR_MATCHES" ]; then
  echo "❌ Error: Found preserveAspectRatio=\"none\" outside Underline.tsx:"
  echo "$PAR_MATCHES"
  FAILED=1
fi

# 9. Check for hard-coded 640px outside globals.css
COL_MATCHES=$(grep -rn "640px" app components | grep -v "app/globals.css" || true)
if [ -n "$COL_MATCHES" ]; then
  echo "❌ Error: Found hard-coded 640px outside globals.css:"
  echo "$COL_MATCHES"
  FAILED=1
fi

# 10. Check for ad-hoc radius classes in components and app/(site)/page.tsx
RAD_MATCHES=$(grep -rnE "rounded-(md|lg|xl|2xl)" components app/\(site\)/page.tsx || true)
if [ -n "$RAD_MATCHES" ]; then
  echo "❌ Error: Found ad-hoc radius classes (use radius tokens):"
  echo "$RAD_MATCHES"
  FAILED=1
fi

# 11. Check for aside used as a note element
if grep -rn "<aside" components/Note.tsx; then
  echo "❌ Error: Found <aside> in Note.tsx (must be div aria-hidden='true')."
  FAILED=1
fi

# 12. Check for h2 in app/(site)/page.tsx
H2_COUNT=$(grep -c "SectionLabel" app/\(site\)/page.tsx || true)
if [ -z "$H2_COUNT" ] || [ "$H2_COUNT" -eq 0 ]; then
  echo "❌ Error: No SectionLabel (h2) found in app/(site)/page.tsx."
  FAILED=1
fi

# 13. Check for raw #hex color in components/page outside allowed illustration files
# Allowed files: Leaf.tsx, Banner.tsx, Mascot.tsx, ProjectPreview.tsx, GithubGraph.tsx, Vinyl.tsx
HEX_MATCHES=$(grep -rnE "#[0-9a-fA-F]{3,8}" components app/\(site\)/page.tsx \
  | grep -v "components/Leaf.tsx" \
  | grep -v "components/Banner.tsx" \
  | grep -v "components/Mascot.tsx" \
  | grep -v "components/ProjectPreview.tsx" \
  | grep -v "components/GithubGraph.tsx" \
  | grep -v "components/Vinyl.tsx" || true)
if [ -n "$HEX_MATCHES" ]; then
  echo "❌ Error: Found raw hex colors in components/page outside allowed illustration files:"
  echo "$HEX_MATCHES"
  FAILED=1
fi

if [ $FAILED -ne 0 ]; then
  echo "❌ Design system lint failed."
  exit 1
fi

echo "✅ Design system lint passed!"
exit 0
