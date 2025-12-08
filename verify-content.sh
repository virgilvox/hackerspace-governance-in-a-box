#!/bin/bash

# Script to verify content parity between Vue and Markdown versions

echo "Content Parity Verification Report"
echo "=================================="
echo ""

# Function to extract text content from Vue files
extract_vue_content() {
    local file=$1
    # Extract text between template tags, remove HTML tags, and normalize whitespace
    sed -n '/<template>/,/<\/template>/p' "$file" | \
    sed 's/<[^>]*>//g' | \
    sed 's/{{[^}]*}}//g' | \
    sed 's/:.*="[^"]*"//g' | \
    grep -v '^\s*$' | \
    sed 's/^[[:space:]]*//;s/[[:space:]]*$//' | \
    tr -s ' ' | \
    sort | uniq
}

# Function to extract text content from Markdown files
extract_md_content() {
    local file=$1
    # Extract content, remove frontmatter, JSX tags, and normalize
    sed '1,/^---$/d' "$file" | \
    sed '1,/^---$/d' | \
    sed 's/<[^>]*>//g' | \
    sed 's/{[^}]*}//g' | \
    grep -v '^\s*import' | \
    grep -v '^```' | \
    grep -v '^\s*$' | \
    sed 's/^[#*-]* //' | \
    sed 's/^[[:space:]]*//;s/[[:space:]]*$//' | \
    sed 's/\*\*//g' | \
    tr -s ' ' | \
    sort | uniq
}

# Pages to check
declare -a pages=(
    "HomePage:index"
    "DoOcracyPage:do-ocracy"
    "BylawsPage:bylaws"
    "BoardPage:board"
    "CommunityStandardsPage:community-standards"
    "DecisionMakingPage:decision-making"
    "MembershipPage:membership"
    "ResourcesPage:resources"
    "AdaptThisPage:adapt-this"
)

# Check each page
for page_pair in "${pages[@]}"; do
    IFS=':' read -r vue_name md_name <<< "$page_pair"

    vue_file="backup/src/pages/${vue_name}.vue"
    md_file="src/pages/${md_name}.md"

    echo "Checking: $vue_name vs $md_name"
    echo "----------------------------------------"

    if [[ ! -f "$vue_file" ]]; then
        echo "❌ Vue file not found: $vue_file"
        continue
    fi

    if [[ ! -f "$md_file" ]]; then
        echo "❌ Markdown file not found: $md_file"
        continue
    fi

    # Extract content
    vue_content=$(extract_vue_content "$vue_file")
    md_content=$(extract_md_content "$md_file")

    # Count unique content lines
    vue_lines=$(echo "$vue_content" | wc -l | tr -d ' ')
    md_lines=$(echo "$md_content" | wc -l | tr -d ' ')

    echo "Vue file unique content lines: $vue_lines"
    echo "Markdown file unique content lines: $md_lines"

    # Find missing content
    echo "Content in Vue but not in Markdown:"
    comm -23 <(echo "$vue_content") <(echo "$md_content") | head -5

    echo ""
    echo "Content in Markdown but not in Vue:"
    comm -13 <(echo "$vue_content") <(echo "$md_content") | head -5

    echo ""
    echo "✅ Page checked"
    echo ""
done

echo "=================================="
echo "Verification Complete"