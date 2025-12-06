<template>
  <div class="do-ocracy-page">
    <DocumentHeader
      title="The Do-ocracy Guide"
      description="How to actually get things done at HeatSync Labs. If you want something done: Just do it!"
      :last-updated="new Date('2024-12-05')"
    />

    <CalloutBox type="tip" title="The Golden Rule">
      <p>
        <strong>If you want something done: Just do it!</strong>
      </p>
      <p>
        Doing a task is in itself justification for you being the person who does that job.
        Authority is earned through action, not election.
      </p>
    </CalloutBox>

    <section id="what-is-doocracy">
      <h2>What is Do-ocracy?</h2>

      <p class="lead">
        In a do-ocracy, individuals choose to take on tasks and roles independently.
        The authority to make decisions and take action lies with those who do the work.
      </p>

      <p>
        This is different from democracy (where everyone votes) and different from
        meritocracy (where the "best" person does it). In a do-ocracy, <strong>whoever
        shows up and does the work has the authority to make decisions about that work.</strong>
      </p>

      <h3>Core Principles</h3>
      <ul>
        <li><strong>Initiative:</strong> Don't wait for permission or assignment</li>
        <li><strong>Action:</strong> Doing beats planning</li>
        <li><strong>Communication:</strong> Tell others what you're doing</li>
        <li><strong>Openness:</strong> Be receptive to feedback and help</li>
        <li><strong>Responsibility:</strong> Own your actions and their outcomes</li>
      </ul>
    </section>

    <section id="how-it-works">
      <h2>How It Works in Practice</h2>

      <div class="process-steps">
        <div class="step">
          <h3>1. See a Need</h3>
          <p>Notice something that needs doing: broken equipment, messy area, missing documentation, cool project idea.</p>
        </div>

        <div class="step">
          <h3>2. Communicate Intent</h3>
          <p>For significant actions, post your plan on the wiki, Slack, or physical board. This allows for feedback.</p>
        </div>

        <div class="step">
          <h3>3. Seek Input</h3>
          <p>Actively ask for feedback, especially from those who might be affected. Address constructive objections.</p>
        </div>

        <div class="step">
          <h3>4. Take Action</h3>
          <p>If no unresolvable objections arise within 9-14 days (or immediately for small tasks), proceed responsibly.</p>
        </div>

        <div class="step">
          <h3>5. Document Results</h3>
          <p>Record what you did, how much it cost, and any relevant details for future reference.</p>
        </div>
      </div>
    </section>

    <section id="when-to-act">
      <h2>When to Just Act vs When to Discuss</h2>

      <div class="decision-grid">
        <div class="decision-card act">
          <h3>Just Do It</h3>
          <ul>
            <li>Cleaning and organizing</li>
            <li>Fixing broken things</li>
            <li>Routine maintenance</li>
            <li>Documentation improvements</li>
            <li>Small improvements (under $50)</li>
            <li>Reversible changes</li>
            <li>Safety fixes</li>
          </ul>
        </div>

        <div class="decision-card discuss">
          <h3>Seek Feedback First</h3>
          <ul>
            <li>Changes affecting others' work</li>
            <li>Spending $50-$200</li>
            <li>Moving/reorganizing shared spaces</li>
            <li>New policies or procedures</li>
            <li>Tool modifications</li>
            <li>Events using significant space</li>
          </ul>
        </div>

        <div class="decision-card vote">
          <h3>Needs Formal Approval</h3>
          <ul>
            <li>Spending over $200</li>
            <li>Permanent infrastructure changes</li>
            <li>Legal commitments</li>
            <li>Bylaw changes</li>
            <li>Safety policy changes</li>
            <li>Membership decisions</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="practical-examples">
      <h2>Practical Examples</h2>

      <div class="example-box">
        <h3>Example: Organizing a Workshop</h3>
        <p>Sarah wants to run a soldering workshop:</p>
        <ol>
          <li>She posts on Slack: "Planning a soldering workshop for next Saturday 2-5pm"</li>
          <li>Gets feedback about material costs and space availability</li>
          <li>Orders supplies using the workshop budget</li>
          <li>Runs the workshop</li>
          <li>Documents attendance and expenses on the wiki</li>
        </ol>
        <p class="text-muted">
          Sarah didn't need permission - she took initiative, communicated, and made it happen.
        </p>
      </div>

      <div class="example-box">
        <h3>Example: Tool Area Reorganization</h3>
        <p>Mike notices the electronics bench is chaotic:</p>
        <ol>
          <li>Takes photos of current state</li>
          <li>Posts proposal with mockup on wiki: "Reorganizing electronics bench for better workflow"</li>
          <li>Waits 10 days for feedback, incorporates suggestions</li>
          <li>Spends a Saturday reorganizing with help from volunteers</li>
          <li>Updates tool documentation with new layout</li>
        </ol>
        <p class="text-muted">
          Mike communicated first because this affected others' workspaces, but still led the change himself.
        </p>
      </div>
    </section>

    <section id="budget">
      <h2>Do-ocracy Budget Guidelines</h2>

      <table>
        <thead>
          <tr>
            <th>Amount</th>
            <th>Process</th>
            <th>Documentation</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Under $50</td>
            <td>Just do it</td>
            <td>Save receipt, note in expense log</td>
          </tr>
          <tr>
            <td>$50 - $200</td>
            <td>Post intent, wait 72 hours for feedback</td>
            <td>Receipt + brief wiki entry</td>
          </tr>
          <tr>
            <td>Over $200</td>
            <td>Formal proposal at meeting</td>
            <td>Full proposal + receipts + report</td>
          </tr>
        </tbody>
      </table>

      <CalloutBox type="info">
        <p>
          <strong>Reimbursement:</strong> Submit receipts with documentation to the
          treasurer. Approved do-ocracy expenses are reimbursed within 30 days.
        </p>
      </CalloutBox>
    </section>

    <section id="boundaries">
      <h2>Boundaries and Limitations</h2>

      <h3>Do-ocracy Does NOT Apply To:</h3>
      <ul>
        <li><strong>Safety violations:</strong> Never compromise safety for expediency</li>
        <li><strong>Others' property:</strong> Don't modify someone else's project without permission</li>
        <li><strong>Irreversible changes:</strong> Major alterations need group consensus</li>
        <li><strong>Legal matters:</strong> Contracts, liability issues need board approval</li>
        <li><strong>Access control:</strong> Membership and access decisions follow formal process</li>
      </ul>

      <h3>Conflict Resolution</h3>
      <p>When do-ocracy actions conflict:</p>
      <ol>
        <li><strong>Direct dialogue:</strong> Talk to each other first</li>
        <li><strong>Seek mediation:</strong> Ask a neutral member to help</li>
        <li><strong>Community input:</strong> Bring to next meeting if needed</li>
        <li><strong>Board intervention:</strong> Only for unresolvable disputes</li>
      </ol>
    </section>

    <section id="tips">
      <h2>Tips for Successful Do-ocracy</h2>

      <div class="tips-grid">
        <div class="tip">
          <h4>Start Small</h4>
          <p>Build trust by successfully completing small projects before taking on major initiatives.</p>
        </div>

        <div class="tip">
          <h4>Document Everything</h4>
          <p>Future members benefit from knowing what was done and why. Over-documentation beats under-documentation.</p>
        </div>

        <div class="tip">
          <h4>Ask for Help</h4>
          <p>Do-ocracy doesn't mean working alone. Recruit others who share your vision.</p>
        </div>

        <div class="tip">
          <h4>Accept Feedback Gracefully</h4>
          <p>Not all ideas work out. Be ready to adjust or even abandon plans based on community input.</p>
        </div>

        <div class="tip">
          <h4>Celebrate Successes</h4>
          <p>Share what you accomplished! It inspires others and builds community momentum.</p>
        </div>

        <div class="tip">
          <h4>Learn from Failures</h4>
          <p>Things will go wrong. Document what didn't work so others can learn.</p>
        </div>
      </div>
    </section>

    <CalloutBox type="tip" title="Remember">
      <p>
        <strong>Perfect is the enemy of done.</strong> It's better to do something
        imperfectly than to do nothing perfectly. The community will help iterate
        and improve over time.
      </p>
    </CalloutBox>

    <section id="resources">
      <h2>Resources</h2>
      <ul>
        <li>Wiki: Document your projects and read about others</li>
        <li>Slack #do-ocracy: Coordinate with other doers</li>
        <li>Physical board: Post plans and gather feedback</li>
        <li>Treasurer: Submit reimbursement requests</li>
        <li>Meeting notes: Review past do-ocracy discussions</li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import DocumentHeader from '@/components/document/DocumentHeader.vue'
import CalloutBox from '@/components/ui/CalloutBox.vue'
</script>

<style lang="scss" scoped>
.do-ocracy-page {
  max-width: $max-content-width;

  section {
    margin-bottom: $space-7;
  }

  .process-steps {
    margin: $space-5 0;

    .step {
      padding: $space-4;
      margin-bottom: $space-3;
      background-color: $color-paper-light;
      border-left: 4px solid $color-accent;
      border-radius: $radius-md;

      h3 {
        color: $color-accent;
        margin-bottom: $space-2;
      }

      p {
        margin: 0;
      }
    }
  }

  .decision-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: $space-4;
    margin: $space-5 0;

    .decision-card {
      padding: $space-4;
      border-radius: $radius-md;

      h3 {
        margin-bottom: $space-3;
        font-size: $font-size-lg;
      }

      ul {
        margin: 0;
        padding-left: $space-4;
      }

      &.act {
        background-color: rgba($color-success, 0.05);
        border: 2px solid $color-success;

        h3 {
          color: $color-success;
        }
      }

      &.discuss {
        background-color: rgba($color-warning, 0.05);
        border: 2px solid $color-warning;

        h3 {
          color: $color-warning;
        }
      }

      &.vote {
        background-color: rgba($color-accent, 0.05);
        border: 2px solid $color-accent;

        h3 {
          color: $color-accent;
        }
      }
    }
  }

  .example-box {
    padding: $space-5;
    margin: $space-4 0;
    background-color: $color-paper-light;
    border-radius: $radius-md;

    h3 {
      color: $color-accent;
      margin-bottom: $space-3;
    }

    ol {
      margin: $space-3 0;
    }
  }

  .tips-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: $space-4;
    margin: $space-5 0;

    .tip {
      padding: $space-3;
      background-color: $color-paper-light;
      border-radius: $radius-md;

      h4 {
        color: $color-accent;
        margin-bottom: $space-2;
      }

      p {
        margin: 0;
        font-size: $font-size-sm;
      }
    }
  }

  table {
    margin: $space-5 0;
  }
}</style>