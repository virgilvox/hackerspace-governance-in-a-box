#!/bin/bash

# Verify all markdown content is properly formatted and contains expected elements

echo "Verifying markdown content..."
echo "=============================="

# Check each markdown file for expected elements
check_file() {
    local file=$1
    local name=$(basename "$file" .md)
    echo -n "Checking $name... "

    # Check for frontmatter
    if ! grep -q "^---$" "$file"; then
        echo "❌ Missing frontmatter"
        return 1
    fi

    # Check for title in frontmatter
    if ! grep -q "^title:" "$file"; then
        echo "❌ Missing title in frontmatter"
        return 1
    fi

    echo "✓"
    return 0
}

# Check special components in specific files
echo ""
echo "Checking special components:"
echo "---------------------------"

# Check membership cards
echo -n "Membership cards... "
if grep -q ":::membership-card" src/content/pages/membership.md; then
    echo "✓"
else
    echo "❌ Missing"
fi

# Check decision cards in do-ocracy
echo -n "Do-ocracy decision cards... "
if grep -q ":::decision-card" src/content/pages/do-ocracy.md; then
    echo "✓"
else
    echo "❌ Missing"
fi

# Check callout boxes
echo -n "Callout boxes... "
count=$(cat src/content/pages/*.md | grep -c ":::callout")
if [ "$count" -gt 0 ]; then
    echo "✓ ($count found)"
else
    echo "❌ None found"
fi

# Check step components
echo -n "Step components... "
count=$(cat src/content/pages/*.md | grep -c ":::step")
if [ "$count" -gt 0 ]; then
    echo "✓ ($count found)"
else
    echo "❌ None found"
fi

# Check tables
echo -n "Tables... "
count=$(cat src/content/pages/*.md | grep -c "^|.*|.*|$")
if [ "$count" -gt 0 ]; then
    echo "✓ ($count found)"
else
    echo "❌ None found"
fi

echo ""
echo "Checking all markdown files:"
echo "----------------------------"

# Check all markdown files
failed=0
for file in src/content/pages/*.md; do
    if ! check_file "$file"; then
        failed=$((failed + 1))
    fi
done

echo ""
if [ "$failed" -eq 0 ]; then
    echo "✅ All checks passed!"
else
    echo "⚠️  $failed file(s) failed checks"
    exit 1
fi