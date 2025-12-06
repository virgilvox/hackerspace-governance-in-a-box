<template>
  <div class="resources-page">
    <DocumentHeader
      title="Resources & Templates"
      description="Practical tools, templates, and resources for running your hackerspace."
      :last-updated="new Date('2024-12-05')"
    />

    <section id="templates">
      <h2>Document Templates</h2>

      <div class="template-grid">
        <div class="template-card">
          <h3>Meeting Templates</h3>
          <ul>
            <li>Meeting agenda template</li>
            <li>Meeting minutes format</li>
            <li>Proposal template</li>
            <li>Action items tracker</li>
          </ul>
          <button class="btn-download">Download Pack</button>
        </div>

        <div class="template-card">
          <h3>Membership Forms</h3>
          <ul>
            <li>Membership application</li>
            <li>Liability waiver</li>
            <li>Guest sign-in sheet</li>
            <li>Orientation checklist</li>
          </ul>
          <button class="btn-download">Download Pack</button>
        </div>

        <div class="template-card">
          <h3>Financial Documents</h3>
          <ul>
            <li>Budget template</li>
            <li>Expense report form</li>
            <li>Reimbursement request</li>
            <li>Monthly treasurer report</li>
          </ul>
          <button class="btn-download">Download Pack</button>
        </div>

        <div class="template-card">
          <h3>Safety & Training</h3>
          <ul>
            <li>Tool certification form</li>
            <li>Safety checklist</li>
            <li>Incident report</li>
            <li>Training log</li>
          </ul>
          <button class="btn-download">Download Pack</button>
        </div>
      </div>
    </section>

    <section id="guides">
      <h2>How-To Guides</h2>

      <div class="guide-list">
        <div class="guide-item">
          <h3>Starting a Hackerspace</h3>
          <p>Step-by-step guide from idea to opening day</p>
          <ul>
            <li>Finding founding members</li>
            <li>Choosing a legal structure</li>
            <li>Finding and negotiating space</li>
            <li>Initial fundraising</li>
            <li>Building community</li>
          </ul>
        </div>

        <div class="guide-item">
          <h3>501(c)(3) Application</h3>
          <p>Navigate the nonprofit application process</p>
          <ul>
            <li>Form 1023 walkthrough</li>
            <li>Required documentation</li>
            <li>Common pitfalls</li>
            <li>Timeline expectations</li>
            <li>State-specific requirements</li>
          </ul>
        </div>

        <div class="guide-item">
          <h3>Insurance for Hackerspaces</h3>
          <p>Protect your organization and members</p>
          <ul>
            <li>General liability basics</li>
            <li>Directors & Officers insurance</li>
            <li>Equipment coverage</li>
            <li>Event insurance</li>
            <li>Working with brokers</li>
          </ul>
        </div>

        <div class="guide-item">
          <h3>Tool Acquisition</h3>
          <p>Building your tool library strategically</p>
          <ul>
            <li>Priority tool lists by area</li>
            <li>New vs used equipment</li>
            <li>Donation strategies</li>
            <li>Grants and funding</li>
            <li>Maintenance planning</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="software">
      <h2>Recommended Software</h2>

      <div class="software-grid">
        <div class="software-card">
          <h3>Membership Management</h3>
          <ul>
            <li><strong>Wild Apricot:</strong> All-in-one membership platform</li>
            <li><strong>MemberPress:</strong> WordPress-based solution</li>
            <li><strong>Open Source:</strong> CiviCRM for nonprofits</li>
            <li><strong>DIY:</strong> Google Workspace + scripts</li>
          </ul>
        </div>

        <div class="software-card">
          <h3>Access Control</h3>
          <ul>
            <li><strong>RFID:</strong> DIY solutions on GitHub</li>
            <li><strong>Commercial:</strong> Kisi, Brivo systems</li>
            <li><strong>Hybrid:</strong> Arduino + cloud services</li>
            <li><strong>Simple:</strong> Keypad locks + codes</li>
          </ul>
        </div>

        <div class="software-card">
          <h3>Communication</h3>
          <ul>
            <li><strong>Chat:</strong> Slack, Discord, Matrix</li>
            <li><strong>Forum:</strong> Discourse, phpBB</li>
            <li><strong>Wiki:</strong> MediaWiki, DokuWiki</li>
            <li><strong>Calendar:</strong> Google Calendar, Nextcloud</li>
          </ul>
        </div>

        <div class="software-card">
          <h3>Financial Tools</h3>
          <ul>
            <li><strong>Accounting:</strong> QuickBooks, Wave</li>
            <li><strong>Payments:</strong> Stripe, PayPal, Square</li>
            <li><strong>Expense:</strong> Expensify for reimbursements</li>
            <li><strong>Fundraising:</strong> Open Collective</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="community">
      <h2>Hackerspace Community</h2>

      <h3>Networks & Organizations</h3>
      <ul>
        <li><strong>Hackerspace.org:</strong> Global hackerspace wiki and directory</li>
        <li><strong>Space Federation:</strong> European hackerspace network</li>
        <li><strong>School Factory:</strong> Educational programs framework</li>
        <li><strong>Maker Faire:</strong> Event network and resources</li>
      </ul>

      <h3>Conferences & Events</h3>
      <ul>
        <li><strong>Chaos Communication Congress:</strong> Annual hacker conference</li>
        <li><strong>DEF CON:</strong> Security and hacking conference</li>
        <li><strong>Maker Faire:</strong> Regional maker events</li>
        <li><strong>EMF Camp:</strong> UK hacker camp</li>
      </ul>

      <h3>Online Resources</h3>
      <ul>
        <li><strong>Hackerspace Design Patterns:</strong> hackerspace.design</li>
        <li><strong>Hackerspace Blueprint:</strong> GitHub repository</li>
        <li><strong>Discourse Forum:</strong> discuss.hackerspaces.org</li>
        <li><strong>Reddit:</strong> r/hackerspaces</li>
      </ul>
    </section>

    <section id="books">
      <h2>Recommended Reading</h2>

      <div class="book-grid">
        <div class="book">
          <h4>The Hackerspace Cookbook</h4>
          <p>Practical recipes for common hackerspace challenges</p>
        </div>

        <div class="book">
          <h4>Making Spaces</h4>
          <p>Design patterns for collaborative workshops</p>
        </div>

        <div class="book">
          <h4>The Art of Community</h4>
          <p>Building and managing online and offline communities</p>
        </div>

        <div class="book">
          <h4>Nonprofit Kit for Dummies</h4>
          <p>Comprehensive guide to nonprofit management</p>
        </div>
      </div>
    </section>

    <section id="legal">
      <h2>Legal Resources</h2>

      <CalloutBox type="warning">
        <p>
          <strong>Not Legal Advice:</strong> These resources are for reference only.
          Always consult with a qualified attorney for your specific situation.
        </p>
      </CalloutBox>

      <h3>Key Documents</h3>
      <ul>
        <li>IRS 501(c)(3) requirements and forms</li>
        <li>State nonprofit incorporation guides</li>
        <li>Sample bylaws from other hackerspaces</li>
        <li>Liability waiver templates</li>
        <li>Insurance requirement checklists</li>
      </ul>

      <h3>Legal Help</h3>
      <ul>
        <li><strong>Pro Bono:</strong> Local bar association referrals</li>
        <li><strong>Low Cost:</strong> Legal aid societies</li>
        <li><strong>Specialized:</strong> Nonprofit law centers</li>
        <li><strong>Online:</strong> LegalZoom, Nolo guides</li>
      </ul>
    </section>

    <section id="downloads">
      <h2>Quick Downloads</h2>

      <div class="download-section">
        <h3>Complete Governance Package</h3>
        <p>All documents from this site in various formats:</p>
        <div class="download-buttons">
          <button class="btn-download">PDF Package</button>
          <button class="btn-download">Markdown Files</button>
          <button class="btn-download">Word Documents</button>
          <button class="btn-download">Google Docs Templates</button>
        </div>
      </div>

      <div class="download-section">
        <h3>Source Code</h3>
        <p>This website's source code for your own adaptation:</p>
        <div class="download-buttons">
          <a href="https://github.com/yourusername/governance-site" class="btn-download">
            View on GitHub
          </a>
          <button class="btn-download">Download ZIP</button>
        </div>
      </div>
    </section>

    <CalloutBox type="tip">
      <p>
        <strong>Contributing:</strong> Have resources to share? Submit a pull request
        on GitHub or email resources@heatsynclabs.org with your suggestions.
      </p>
    </CalloutBox>
  </div>
</template>

<script setup lang="ts">
import DocumentHeader from '@/components/document/DocumentHeader.vue'
import CalloutBox from '@/components/ui/CalloutBox.vue'
</script>

<style lang="scss" scoped>
.resources-page {
  max-width: $max-content-width;

  section {
    margin-bottom: $space-7;
  }

  .template-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: $space-4;
    margin: $space-5 0;

    .template-card {
      padding: $space-4;
      background-color: $color-paper-light;
      border-radius: $radius-md;

      h3 {
        color: $color-accent;
        margin-bottom: $space-3;
      }

      ul {
        margin: $space-3 0;
        font-size: $font-size-sm;
      }
    }
  }

  .guide-list {
    .guide-item {
      margin-bottom: $space-5;
      padding: $space-4;
      background-color: $color-paper-light;
      border-radius: $radius-md;

      h3 {
        color: $color-accent;
        margin-bottom: $space-2;
      }

      p {
        margin-bottom: $space-3;
        font-style: italic;
        color: $color-text-muted;
      }
    }
  }

  .software-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: $space-4;
    margin: $space-5 0;

    .software-card {
      padding: $space-4;
      border: 1px solid $color-border;
      border-radius: $radius-md;

      h3 {
        color: $color-accent;
        margin-bottom: $space-3;
      }

      ul {
        font-size: $font-size-sm;

        li {
          margin-bottom: $space-2;
        }
      }
    }
  }

  .book-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: $space-4;
    margin: $space-5 0;

    .book {
      padding: $space-3;
      background-color: $color-paper-light;
      border-radius: $radius-md;

      h4 {
        color: $color-accent;
        margin-bottom: $space-2;
      }

      p {
        font-size: $font-size-sm;
        margin: 0;
      }
    }
  }

  .download-section {
    margin-bottom: $space-5;
    padding: $space-4;
    background-color: $color-paper-light;
    border-radius: $radius-md;

    h3 {
      color: $color-accent;
      margin-bottom: $space-2;
    }

    p {
      margin-bottom: $space-3;
    }

    .download-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: $space-2;
    }
  }

  .btn-download {
    padding: $space-2 $space-4;
    background-color: $color-accent;
    color: white;
    border: none;
    border-radius: $radius-md;
    cursor: pointer;
    font-size: $font-size-sm;
    text-decoration: none;
    display: inline-block;

    &:hover {
      background-color: darken($color-accent, 10%);
    }
  }
}</style>