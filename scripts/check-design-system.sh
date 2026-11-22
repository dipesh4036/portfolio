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

# 6. Check for raw #hex color in components outside allowed illustration files
HEX_MATCHES=$(grep -rnE "#[0-9a-fA-F]{3,8}" components app/page.tsx | grep -v "components/Leaf.tsx" || true)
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
