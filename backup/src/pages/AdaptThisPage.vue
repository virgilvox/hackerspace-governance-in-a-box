<template>
  <div class="adapt-this-page">
    <DocumentHeader
      title="Adapt This for Your Hackerspace"
      description="How to customize this governance framework for your own community."
      :last-updated="new Date('2024-12-05')"
    />

    <CalloutBox type="tip" title="License">
      <p>
        This entire framework is released under Creative Commons BY-SA 4.0.
        You're free to use, modify, and share it. We only ask that you share
        your improvements back to the community.
      </p>
    </CalloutBox>

    <section id="quick-start">
      <h2>Quick Start Guide</h2>

      <div class="step-list">
        <div class="step-card">
          <h3>Step 1: Download Everything</h3>
          <p>Get all the documents and source code:</p>
          <ul>
            <li>Download the complete package from Resources</li>
            <li>Clone the GitHub repository</li>
            <li>Fork for your own modifications</li>
          </ul>
        </div>

        <div class="step-card">
          <h3>Step 2: Find & Replace Basics</h3>
          <p>Global replacements to make:</p>
          <ul>
            <li>"HeatSync Labs" → Your hackerspace name</li>
            <li>"Mesa, Arizona" → Your location</li>
            <li>"heatsynclabs.org" → Your domain</li>
            <li>Contact emails → Your addresses</li>
          </ul>
        </div>

        <div class="step-card">
          <h3>Step 3: Customize Key Numbers</h3>
          <p>Adjust these to match your needs:</p>
          <ul>
            <li>Membership dues amounts</li>
            <li>Spending authority limits</li>
            <li>Meeting schedules</li>
            <li>Proposal timelines (we use 9-14 days)</li>
            <li>Board size and structure</li>
          </ul>
        </div>

        <div class="step-card">
          <h3>Step 4: Legal Alignment</h3>
          <p>Match your local requirements:</p>
          <ul>
            <li>State/country nonprofit laws</li>
            <li>Required officer positions</li>
            <li>Tax-exempt requirements</li>
            <li>Insurance minimums</li>
            <li>Liability considerations</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="what-to-keep">
      <h2>What to Keep vs What to Change</h2>

      <div class="comparison-grid">
        <div class="keep-card">
          <h3>Keep These Core Elements</h3>
          <ul>
            <li><strong>Do-ocracy principles</strong> - They work universally</li>
            <li><strong>Conflict resolution process</strong> - Time-tested approach</li>
            <li><strong>Decision framework</strong> - Clear paths for action</li>
            <li><strong>Board limitations</strong> - Prevents power accumulation</li>
            <li><strong>Documentation culture</strong> - Essential for continuity</li>
            <li><strong>"Be excellent"</strong> - Simple, effective principle</li>
          </ul>
        </div>

        <div class="change-card">
          <h3>Customize These Elements</h3>
          <ul>
            <li><strong>Membership tiers</strong> - Match your economics</li>
            <li><strong>Officer roles</strong> - Per legal requirements</li>
            <li><strong>Meeting frequency</strong> - Based on activity level</li>
            <li><strong>Tool policies</strong> - Depends on equipment</li>
            <li><strong>Space-specific rules</strong> - Your layout matters</li>
            <li><strong>Cultural references</strong> - Make it yours</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="cultural-adaptation">
      <h2>Cultural Adaptation</h2>

      <p>
        Every hackerspace has its own culture. Here's how to preserve yours
        while adopting this framework:
      </p>

      <h3>Language and Tone</h3>
      <ul>
        <li>Adjust formality level to match your community</li>
        <li>Translate to your primary language(s)</li>
        <li>Use local idioms and references</li>
        <li>Match your existing communication style</li>
      </ul>

      <h3>Values Emphasis</h3>
      <ul>
        <li>Highlight what matters most to your community</li>
        <li>Add sections for unique priorities</li>
        <li>Adjust the balance between structure and flexibility</li>
        <li>Include your origin story and mission</li>
      </ul>

      <h3>Community Norms</h3>
      <ul>
        <li>Incorporate existing unwritten rules</li>
        <li>Respect established traditions</li>
        <li>Acknowledge founding members' contributions</li>
        <li>Build on what already works</li>
      </ul>
    </section>

    <section id="technical-setup">
      <h2>Technical Setup</h2>

      <h3>Website Deployment</h3>
      <p>To deploy your own version of this site:</p>

      <pre><code>1. Clone the repository:
   git clone https://github.com/yourusername/governance-site
   cd governance-site

2. Install dependencies:
   npm install

3. Customize content:
   - Edit pages in src/pages/
   - Update store in src/stores/hackerspace.ts
   - Modify styles in src/styles/

4. Build for production:
   npm run build

5. Deploy to your host:
   - Static hosting (Netlify, Vercel, GitHub Pages)
   - Your own server (nginx, Apache)
   - CDN (CloudFlare Pages)</code></pre>

      <h3>Alternative Formats</h3>
      <ul>
        <li><strong>Wiki:</strong> Convert markdown to MediaWiki format</li>
        <li><strong>Google Docs:</strong> Import and share with comments enabled</li>
        <li><strong>PDF:</strong> Print from browser or use pandoc</li>
        <li><strong>Physical:</strong> Print and bind for the space</li>
      </ul>
    </section>

    <section id="common-modifications">
      <h2>Common Modifications</h2>

      <h3>For Smaller Spaces (under 20 members)</h3>
      <ul>
        <li>Simplify board to 3 positions</li>
        <li>Combine roles (Champion/Secretary)</li>
        <li>Reduce meeting frequency to quarterly</li>
        <li>Lower quorum requirements</li>
        <li>Informal documentation acceptable</li>
      </ul>

      <h3>For Larger Spaces (100+ members)</h3>
      <ul>
        <li>Add committee structure</li>
        <li>Implement area captains</li>
        <li>Create member tiers</li>
        <li>Formalize training programs</li>
        <li>Add staff positions</li>
      </ul>

      <h3>For Non-US Spaces</h3>
      <ul>
        <li>Replace 501(c)(3) with local equivalent</li>
        <li>Adjust to local nonprofit law</li>
        <li>Convert measurements and currency</li>
        <li>Update legal references</li>
        <li>Consider language translations</li>
      </ul>
    </section>

    <section id="implementation">
      <h2>Implementation Strategy</h2>

      <h3>For New Hackerspaces</h3>
      <ol>
        <li>Use this as your starting framework</li>
        <li>Customize before opening</li>
        <li>Get founding member buy-in</li>
        <li>File legal paperwork with adapted bylaws</li>
        <li>Iterate based on early experience</li>
      </ol>

      <h3>For Existing Hackerspaces</h3>
      <ol>
        <li>Compare with current governance</li>
        <li>Identify gaps and improvements</li>
        <li>Propose changes gradually</li>
        <li>Get member feedback</li>
        <li>Vote on adoption at meeting</li>
        <li>Phase in over time</li>
      </ol>

      <CalloutBox type="warning">
        <p>
          <strong>Don't break what works!</strong> If your current system is
          functioning, cherry-pick improvements rather than wholesale replacement.
        </p>
      </CalloutBox>
    </section>

    <section id="share-back">
      <h2>Share Your Improvements</h2>

      <p>
        The hackerspace community thrives on sharing. When you adapt this framework:
      </p>

      <ul>
        <li><strong>Document your changes</strong> - Others can learn from them</li>
        <li><strong>Share your templates</strong> - Upload to the community repo</li>
        <li><strong>Report what worked</strong> - Success stories help others</li>
        <li><strong>Share what didn't</strong> - Failures are valuable too</li>
        <li><strong>Contribute translations</strong> - Help non-English spaces</li>
      </ul>

      <h3>How to Contribute</h3>
      <ul>
        <li>Submit pull requests to the main repository</li>
        <li>Share in hackerspace forums</li>
        <li>Present at hackerspace conferences</li>
        <li>Write blog posts about your experience</li>
        <li>Add to hackerspace.org wiki</li>
      </ul>
    </section>

    <section id="help">
      <h2>Getting Help</h2>

      <p>
        Adapting governance can be challenging. Here's where to get help:
      </p>

      <h3>Community Resources</h3>
      <ul>
        <li><strong>Hackerspace Forums:</strong> discuss.hackerspaces.org</li>
        <li><strong>Slack/Discord:</strong> Join hackerspace channels</li>
        <li><strong>Regional Networks:</strong> Connect with nearby spaces</li>
        <li><strong>Conferences:</strong> Meet others who've done this</li>
      </ul>

      <h3>Direct Support</h3>
      <ul>
        <li><strong>Email us:</strong> governance@heatsynclabs.org</li>
        <li><strong>Video call:</strong> Schedule a consultation</li>
        <li><strong>Visit:</strong> Come see how we do things</li>
        <li><strong>Mentorship:</strong> We'll pair you with an experienced space</li>
      </ul>
    </section>

    <section id="checklist">
      <h2>Final Checklist</h2>

      <p>Before launching with your adapted framework:</p>

      <div class="checklist">
        <label><input type="checkbox"> All names and locations updated</label>
        <label><input type="checkbox"> Legal requirements verified</label>
        <label><input type="checkbox"> Financial amounts appropriate</label>
        <label><input type="checkbox"> Contact information current</label>
        <label><input type="checkbox"> Processes match your culture</label>
        <label><input type="checkbox"> Members have reviewed drafts</label>
        <label><input type="checkbox"> Legal counsel consulted if needed</label>
        <label><input type="checkbox"> Documentation accessible to all</label>
        <label><input type="checkbox"> Training plan for rollout</label>
        <label><input type="checkbox"> Feedback mechanism in place</label>
      </div>
    </section>

    <CalloutBox type="tip">
      <p>
        <strong>Remember:</strong> Perfect is the enemy of done. Start with
        something workable and improve it over time. Your governance will
        evolve with your community.
      </p>
    </CalloutBox>

    <section id="acknowledgments">
      <h2>Acknowledgments</h2>

      <p>
        This framework builds on the work of hundreds of hackerspaces worldwide.
        Special thanks to:
      </p>

      <ul>
        <li>Mitch Altman and the hackerspace founders</li>
        <li>Hackerspace Gent for the Blueprint</li>
        <li>Noisebridge for radical inclusion</li>
        <li>Pumping Station: One for governance innovation</li>
        <li>All spaces that shared their documents openly</li>
        <li>The entire hackerspace community</li>
      </ul>

      <p class="text-center mt-7">
        <strong>Now go forth and make things!</strong>
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
import DocumentHeader from '@/components/document/DocumentHeader.vue'
import CalloutBox from '@/components/ui/CalloutBox.vue'
</script>

<style lang="scss" scoped>
.adapt-this-page {
  max-width: $max-content-width;

  section {
    margin-bottom: $space-7;
  }

  .step-list {
    display: grid;
    gap: $space-4;
    margin: $space-5 0;

    .step-card {
      padding: $space-4;
      background-color: $color-paper-light;
      border-left: 4px solid $color-accent;
      border-radius: $radius-md;

      h3 {
        color: $color-accent;
        margin-bottom: $space-3;
      }

      p {
        margin-bottom: $space-3;
        font-style: italic;
      }

      ul {
        font-size: $font-size-sm;
      }
    }
  }

  .comparison-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $space-4;
    margin: $space-5 0;

    @media (max-width: $breakpoint-md) {
      grid-template-columns: 1fr;
    }

    .keep-card, .change-card {
      padding: $space-4;
      border-radius: $radius-md;

      h3 {
        margin-bottom: $space-3;
      }

      ul {
        font-size: $font-size-sm;
      }
    }

    .keep-card {
      background-color: rgba($color-success, 0.05);
      border: 2px solid $color-success;

      h3 {
        color: $color-success;
      }
    }

    .change-card {
      background-color: rgba($color-warning, 0.05);
      border: 2px solid $color-warning;

      h3 {
        color: $color-warning;
      }
    }
  }

  pre {
    background-color: $color-paper-light;
    padding: $space-4;
    border-radius: $radius-md;
    overflow-x: auto;
    font-size: $font-size-sm;

    code {
      background: transparent;
      padding: 0;
    }
  }

  .checklist {
    display: flex;
    flex-direction: column;
    gap: $space-3;
    margin: $space-4 0;
    padding: $space-4;
    background-color: $color-paper-light;
    border-radius: $radius-md;

    label {
      display: flex;
      align-items: center;
      gap: $space-2;
      cursor: pointer;
      font-size: $font-size-sm;

      input[type="checkbox"] {
        width: 18px;
        height: 18px;
        cursor: pointer;
      }
    }
  }

  .text-center {
    text-align: center;
  }

  .mt-7 {
    margin-top: $space-7;
  }
}</style>