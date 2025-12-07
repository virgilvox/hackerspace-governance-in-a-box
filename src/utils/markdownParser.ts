import { marked } from 'marked'
import { markedHighlight } from 'marked-highlight'
import hljs from 'highlight.js'
import matter from 'gray-matter'
import { Buffer } from 'buffer'

// Polyfill Buffer for browser
if (typeof window !== 'undefined' && !window.Buffer) {
  window.Buffer = Buffer
}

// Configure marked with syntax highlighting
marked.use(
  markedHighlight({
    langPrefix: 'hljs language-',
    highlight(code, lang) {
      const language = hljs.getLanguage(lang) ? lang : 'plaintext'
      return hljs.highlight(code, { language }).value
    }
  })
)

// Set marked options
marked.setOptions({
  breaks: true,
  gfm: true,
  headerIds: true,
  mangle: false
})

export interface MarkdownContent {
  content: string
  data: {
    title?: string
    description?: string
    lastUpdated?: string
    [key: string]: any
  }
  html: string
}

// Custom extension to handle our special components
const customComponentsExtension = {
  name: 'customComponents',
  level: 'block' as const,
  start(src: string) {
    return src.indexOf(':::')
  },
  tokenizer(src: string) {
    // Match decision-grid with nested cards
    const decisionGridMatch = src.match(/^:::decision-grid\n([\s\S]*?)\n:::(?:\n|$)/)
    if (decisionGridMatch) {
      const gridContent = decisionGridMatch[1]
      const cards: any[] = []

      // Extract each decision card
      const cardRegex = /:::decision-card\{type="([^"]+)"\}\n([\s\S]*?)\n:::/g
      let cardMatch

      while ((cardMatch = cardRegex.exec(gridContent)) !== null) {
        const [, type, content] = cardMatch
        cards.push({ type, content: content.trim() })
      }

      return {
        type: 'customComponents',
        raw: decisionGridMatch[0],
        componentType: 'decision-grid',
        cards
      }
    }

    // Match tips-grid with nested tips
    const tipsGridMatch = src.match(/^:::tips-grid\n([\s\S]*?)\n:::(?:\n|$)/)
    if (tipsGridMatch) {
      const gridContent = tipsGridMatch[1]
      const tips: any[] = []

      // Extract each tip
      const tipRegex = /:::tip\n([\s\S]*?)\n:::/g
      let tipMatch

      while ((tipMatch = tipRegex.exec(gridContent)) !== null) {
        const [, content] = tipMatch
        tips.push({ content: content.trim() })
      }

      return {
        type: 'customComponents',
        raw: tipsGridMatch[0],
        componentType: 'tips-grid',
        tips
      }
    }

    // Match callout boxes
    const calloutMatch = src.match(/^:::callout\{type="([^"]+)"(?:\s+title="([^"]+)")?\}\n([\s\S]*?)\n:::/)
    if (calloutMatch) {
      return {
        type: 'customComponents',
        raw: calloutMatch[0],
        componentType: 'callout',
        calloutType: calloutMatch[1],
        title: calloutMatch[2],
        content: calloutMatch[3].trim()
      }
    }

    // Match steps
    const stepMatch = src.match(/^:::step\n([\s\S]*?)\n:::/)
    if (stepMatch) {
      return {
        type: 'customComponents',
        raw: stepMatch[0],
        componentType: 'step',
        content: stepMatch[1].trim()
      }
    }

    // Match decision-level
    const decisionLevelMatch = src.match(/^:::decision-level\{type="([^"]+)"\}\n([\s\S]*?)\n:::/)
    if (decisionLevelMatch) {
      return {
        type: 'customComponents',
        raw: decisionLevelMatch[0],
        componentType: 'decision-level',
        levelType: decisionLevelMatch[1],
        content: decisionLevelMatch[2].trim()
      }
    }

    // Match membership-card
    const membershipCardMatch = src.match(/^:::membership-card\{(?:type="([^"]+)")?\}\n([\s\S]*?)\n:::/)
    if (membershipCardMatch) {
      return {
        type: 'customComponents',
        raw: membershipCardMatch[0],
        componentType: 'membership-card',
        cardType: membershipCardMatch[1],
        content: membershipCardMatch[2].trim()
      }
    }

    // Match example-box
    const exampleBoxMatch = src.match(/^:::example-box\n([\s\S]*?)\n:::/)
    if (exampleBoxMatch) {
      return {
        type: 'customComponents',
        raw: exampleBoxMatch[0],
        componentType: 'example-box',
        content: exampleBoxMatch[1].trim()
      }
    }

    return null
  },
  renderer(token: any) {
    switch (token.componentType) {
      case 'decision-grid': {
        const cards = token.cards.map((card: any) => {
          const cardHtml = marked.parse(card.content)
          return `<div class="decision-card ${card.type}">${cardHtml}</div>`
        }).join('\n')
        return `<div class="decision-grid">${cards}</div>`
      }

      case 'tips-grid': {
        const tips = token.tips.map((tip: any) => {
          const tipHtml = marked.parse(tip.content)
          return `<div class="tip">${tipHtml}</div>`
        }).join('\n')
        return `<div class="tips-grid">${tips}</div>`
      }

      case 'callout': {
        const titleHtml = token.title ? `<h4 class="callout-title">${token.title}</h4>` : ''
        const contentHtml = marked.parse(token.content)
        return `<div class="callout-box callout-${token.calloutType}">
          <div class="callout-content">
            ${titleHtml}
            ${contentHtml}
          </div>
        </div>`
      }

      case 'step': {
        const stepHtml = marked.parse(token.content)
        return `<div class="step">${stepHtml}</div>`
      }

      case 'decision-level': {
        const levelHtml = marked.parse(token.content)
        return `<div class="decision-level ${token.levelType}">${levelHtml}</div>`
      }

      case 'membership-card': {
        const className = token.cardType === 'featured' ? 'membership-card featured' : 'membership-card'
        const cardHtml = marked.parse(token.content)
        return `<div class="${className}">${cardHtml}</div>`
      }

      case 'example-box': {
        const exampleHtml = marked.parse(token.content)
        return `<div class="example-box">${exampleHtml}</div>`
      }

      default:
        return ''
    }
  }
}

// Register the extension
marked.use({ extensions: [customComponentsExtension] })

export function parseMarkdown(markdown: string): MarkdownContent {
  const { content, data } = matter(markdown)

  // Parse the markdown with our custom extensions
  const html = marked.parse(content) as string

  return {
    content,
    data,
    html
  }
}

// Helper to extract table of contents from markdown
export function extractTOC(markdown: string): { id: string; title: string; level: number }[] {
  const toc: { id: string; title: string; level: number }[] = []
  const headingRegex = /^(#{1,6})\s+(.+)$/gm
  let match

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length
    const title = match[2]
    const id = title.toLowerCase().replace(/[^\w]+/g, '-')
    toc.push({ id, title, level })
  }

  return toc
}