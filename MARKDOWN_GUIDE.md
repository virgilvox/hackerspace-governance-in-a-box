# Markdown Editing Guide

This guide explains how to edit the governance pages content using markdown files.

## File Locations

All markdown content files are located in:
```
src/content/pages/
```

The following pages are available:
- `bylaws.md` - Bylaws of HeatSync Labs
- `community-standards.md` - Community Standards & Accountability Process
- `do-ocracy.md` - The Do-ocracy Guide
- `decision-making.md` - Decision Making Process
- `board.md` - The Board of Directors
- `membership.md` - Membership

## Markdown Format

### Frontmatter

Every markdown file must start with frontmatter in YAML format:

```yaml
---
title: Page Title Here
description: Brief description of the page content
lastUpdated: 2024-12-05
---
```

### Basic Markdown

All standard markdown features are supported:

```markdown
## Heading Level 2
### Heading Level 3
#### Heading Level 4

**Bold text** and *italic text*

- Bullet list item
- Another item
  - Nested item

1. Numbered list
2. Second item

[Link text](https://example.com)

| Table Header | Another Header |
|--------------|----------------|
| Cell content | More content   |
```

### Custom Components

The markdown parser supports special components for enhanced styling:

#### Callout Boxes

Use callout boxes to highlight important information:

```markdown
:::callout{type="info"}
This is an info callout with no title.
:::

:::callout{type="tip" title="Pro Tip"}
This is a tip callout with a custom title.
:::

:::callout{type="warning" title="Warning"}
This is a warning callout.
:::
```

Available types: `info`, `tip`, `warning`

#### Step Cards

Use step cards to show sequential processes:

```markdown
:::step
### Step Title
Step description goes here.
:::

:::step
### Another Step
More description.
:::
```

#### Decision Level Cards

Use decision level cards for categorizing decision types:

```markdown
:::decision-level{type="individual"}
### Individual Action
Description of individual actions.
- List item
- Another item
:::

:::decision-level{type="feedback"}
### Seek Feedback
Description of feedback-required actions.
:::

:::decision-level{type="consensus"}
### Group Consensus
Description of consensus-required actions.
:::
```

Available types: `individual`, `feedback`, `consensus`

## Examples

### Creating a Section with a Callout

```markdown
## Section Title

Some introductory text about this section.

:::callout{type="info" title="Important Note"}
This callout provides additional context or important information that readers should pay attention to.
:::

Regular paragraph text continues here...
```

### Creating a Process with Steps

```markdown
## How It Works

:::step
### 1. First Step
Description of what happens in the first step.
:::

:::step
### 2. Second Step
Description of the second step in the process.
:::

:::step
### 3. Final Step
Description of the final step.
:::
```

### Creating a Decision Framework

```markdown
## Decision Framework

:::decision-level{type="individual"}
### Just Do It
- Tasks under $50
- Reversible changes
- Safety improvements
:::

:::decision-level{type="feedback"}
### Get Feedback First
- $50-$200 expenses
- Changes to shared spaces
- New procedures
:::

:::decision-level{type="consensus"}
### Needs Approval
- Over $200 expenses
- Permanent changes
- Policy updates
:::
```

## Editing Workflow

1. **Locate the file**: Find the markdown file in `src/content/pages/`
2. **Edit the content**: Make your changes using standard markdown and custom components
3. **Update the frontmatter**: Change the `lastUpdated` field to the current date
4. **Preview changes**: The dev server will hot-reload to show your changes
5. **Commit changes**: Use git to commit and push your changes

## Tips

- Keep paragraphs concise and use headers to organize content
- Use callout boxes sparingly for truly important information
- Maintain consistent formatting throughout the document
- Test that custom components render correctly before committing
- Don't use HTML directly - use markdown syntax instead
- Avoid inline styles - the styling is handled by the Vue components

## Troubleshooting

If a page isn't rendering correctly:

1. Check that the frontmatter is valid YAML
2. Ensure all custom components are properly closed with `:::`
3. Verify that component types are spelled correctly
4. Check for unmatched brackets in component attributes
5. Look at the browser console for any error messages

## Adding New Pages

To add a new governance page:

1. Create a new `.md` file in `src/content/pages/`
2. Add appropriate frontmatter
3. Write your content using markdown
4. Create a corresponding Vue page component in `src/pages/`
5. Add a route in `src/router/index.ts`
6. Add a navigation link in `src/components/AppHeader.vue`

## Questions?

If you need help with markdown editing or run into issues, check the existing page files for examples or reach out to the development team.