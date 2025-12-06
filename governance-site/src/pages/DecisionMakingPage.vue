<template>
  <div class="decision-making-page">
    <DocumentHeader
      title="Decision Making Process"
      description="When to act independently, when to seek consensus, and how to make group decisions efficiently."
      :last-updated="new Date('2024-12-05')"
    />

    <CalloutBox type="tip" title="Core Principle">
      <p>
        <strong>Default to action.</strong> Most decisions should be made by whoever
        is doing the work. Group decisions are only for irreversible changes or
        things that affect everyone.
      </p>
    </CalloutBox>

    <section id="decision-framework">
      <h2>The Decision Framework</h2>

      <div class="decision-tree">
        <div class="decision-level individual">
          <h3>Individual Action (Just Do It)</h3>
          <p><strong>Timeline:</strong> Immediate</p>
          <p><strong>Who decides:</strong> You</p>
          <ul>
            <li>Reversible changes</li>
            <li>Under $50 cost</li>
            <li>Doesn't affect others' work</li>
            <li>Safety improvements</li>
            <li>Cleaning and organizing</li>
            <li>Documentation</li>
          </ul>
        </div>

        <div class="decision-level feedback">
          <h3>Seek Feedback (Post & Wait)</h3>
          <p><strong>Timeline:</strong> 3-7 days</p>
          <p><strong>Who decides:</strong> You, with input</p>
          <ul>
            <li>$50-$200 expenses</li>
            <li>Changes to shared spaces</li>
            <li>New procedures or guidelines</li>
            <li>Events using significant space</li>
            <li>Tool modifications</li>
            <li>Affects specific groups</li>
          </ul>
        </div>

        <div class="decision-level consensus">
          <h3>Group Consensus (Meeting)</h3>
          <p><strong>Timeline:</strong> 9-14 days</p>
          <p><strong>Who decides:</strong> Present members</p>
          <ul>
            <li>Over $200 expenses</li>
            <li>Permanent infrastructure</li>
            <li>Policy changes</li>
            <li>Access and membership</li>
            <li>Irreversible changes</li>
            <li>Affects everyone</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="feedback-process">
      <h2>The Feedback Process</h2>

      <p>
        When your action needs feedback (middle tier), here's how to gather it effectively:
      </p>

      <ol>
        <li>
          <h4>1. Document Your Proposal</h4>
          <p>Write a clear description including:</p>
          <ul>
            <li>What you want to do</li>
            <li>Why it's needed</li>
            <li>How it affects others</li>
            <li>Estimated cost and timeline</li>
            <li>How to provide feedback</li>
          </ul>
        </li>

        <li>
          <h4>2. Post in Multiple Places</h4>
          <ul>
            <li>Wiki or documentation site</li>
            <li>Slack/Discord announcement</li>
            <li>Physical board in the space</li>
            <li>Mailing list if significant</li>
          </ul>
        </li>

        <li>
          <h4>3. Set a Deadline</h4>
          <ul>
            <li>Small changes: 72 hours</li>
            <li>Medium changes: 7 days</li>
            <li>Large but not permanent: 9-14 days</li>
          </ul>
        </li>

        <li>
          <h4>4. Address Feedback</h4>
          <ul>
            <li>Acknowledge all input</li>
            <li>Adjust plan if needed</li>
            <li>Explain if you can't accommodate</li>
            <li>Find compromise when possible</li>
          </ul>
        </li>

        <li>
          <h4>5. Proceed or Escalate</h4>
          <ul>
            <li>No objections? Do it!</li>
            <li>Minor concerns? Address and proceed</li>
            <li>Major objections? Bring to meeting</li>
            <li>Deadlock? Board mediates</li>
          </ul>
        </li>
      </ol>
    </section>

    <section id="meetings">
      <h2>Membership Meetings</h2>

      <p>
        Some decisions need face-to-face discussion. Here's how our meetings work:
      </p>

      <h3>Regular Meetings</h3>
      <ul>
        <li><strong>Frequency:</strong> Monthly, first Tuesday</li>
        <li><strong>Time:</strong> 7:00 PM</li>
        <li><strong>Location:</strong> Main area of the space</li>
        <li><strong>Who can attend:</strong> Anyone (guests welcome)</li>
        <li><strong>Who can vote:</strong> Dues-paying members</li>
      </ul>

      <h3>Meeting Agenda</h3>
      <ol>
        <li>Welcome and introductions (5 min)</li>
        <li>Review previous meeting actions (5 min)</li>
        <li>Officer reports (10 min)</li>
        <li>Old business (15 min)</li>
        <li>New proposals (30 min)</li>
        <li>Open discussion (15 min)</li>
        <li>Action items and close (5 min)</li>
      </ol>

      <h3>Proposal Process</h3>
      <ul>
        <li>Post proposal 14 days before meeting</li>
        <li>Present proposal at meeting (5 min max)</li>
        <li>Q&A and discussion (10 min max)</li>
        <li>Modify based on feedback if needed</li>
        <li>Call for consensus or vote</li>
      </ul>

      <CalloutBox type="info">
        <p>
          <strong>Keep it short:</strong> Meetings should be under 90 minutes.
          Long discussions can continue after the formal meeting.
        </p>
      </CalloutBox>
    </section>

    <section id="consensus">
      <h2>Consensus vs Voting</h2>

      <h3>We Prefer Consensus</h3>
      <p>
        Consensus doesn't mean everyone loves the decision, but everyone can live with it.
        Signs of consensus:
      </p>
      <ul>
        <li>No strong objections raised</li>
        <li>People saying "I can live with that"</li>
        <li>Thumbs up or sideways (not down)</li>
        <li>General nodding and agreement</li>
      </ul>

      <h3>When to Vote</h3>
      <p>If consensus fails after reasonable discussion:</p>
      <ul>
        <li>Board elections (always vote)</li>
        <li>Bylaw changes (2/3 majority required)</li>
        <li>Budget over $500 (majority)</li>
        <li>Membership issues (majority)</li>
        <li>Deadlocked after 15 minutes discussion</li>
      </ul>

      <h3>Blocking Consensus</h3>
      <p>
        Anyone can block consensus, but it's a serious action. If you block:
      </p>
      <ul>
        <li>Explain your fundamental concern</li>
        <li>Propose an alternative if possible</li>
        <li>Be willing to work toward resolution</li>
        <li>Consider if it's really block-worthy</li>
      </ul>
      <p class="text-muted">
        Blocking should be rare. Most concerns can be addressed through modification.
      </p>
    </section>

    <section id="special-decisions">
      <h2>Special Decision Types</h2>

      <h3>Emergency Decisions</h3>
      <p>When immediate action is needed (safety, legal, infrastructure failure):</p>
      <ul>
        <li>Any member can act to protect safety</li>
        <li>Any board member can make emergency decisions</li>
        <li>Document actions taken</li>
        <li>Report at next meeting</li>
        <li>Retroactive approval if needed</li>
      </ul>

      <h3>Financial Decisions</h3>
      <table>
        <thead>
          <tr>
            <th>Amount</th>
            <th>Who Decides</th>
            <th>Process</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Under $50</td>
            <td>Individual member</td>
            <td>Just do it, save receipt</td>
          </tr>
          <tr>
            <td>$50 - $200</td>
            <td>Individual with feedback</td>
            <td>Post proposal, wait 72 hours</td>
          </tr>
          <tr>
            <td>$200 - $500</td>
            <td>Membership meeting</td>
            <td>Proposal + discussion</td>
          </tr>
          <tr>
            <td>Over $500</td>
            <td>Membership vote</td>
            <td>14-day notice + formal vote</td>
          </tr>
        </tbody>
      </table>

      <h3>Access Decisions</h3>
      <ul>
        <li><strong>New member approval:</strong> Board reviews application</li>
        <li><strong>Key/card access:</strong> After orientation completion</li>
        <li><strong>Tool certification:</strong> Certified member signs off</li>
        <li><strong>Access revocation:</strong> Board decision with member appeal rights</li>
        <li><strong>Banning:</strong> See Community Standards process</li>
      </ul>
    </section>

    <section id="documentation">
      <h2>Documenting Decisions</h2>

      <p>All decisions need documentation proportional to their impact:</p>

      <h3>Individual Actions</h3>
      <ul>
        <li>Note in appropriate log or wiki</li>
        <li>Receipt in expense folder</li>
        <li>Before/after photos if visual change</li>
      </ul>

      <h3>Feedback Decisions</h3>
      <ul>
        <li>Original proposal preserved</li>
        <li>Feedback received noted</li>
        <li>Final implementation documented</li>
        <li>Outcomes tracked</li>
      </ul>

      <h3>Meeting Decisions</h3>
      <ul>
        <li>Recorded in meeting minutes</li>
        <li>Posted within 7 days</li>
        <li>Action items tracked</li>
        <li>Follow-up at next meeting</li>
      </ul>
    </section>

    <section id="conflicts">
      <h2>When Decisions Conflict</h2>

      <p>Sometimes decisions or actions conflict. Here's the precedence:</p>

      <ol>
        <li><strong>Safety always wins</strong> - Safety concerns override everything</li>
        <li><strong>Legal requirements</strong> - We must follow the law</li>
        <li><strong>Bylaws</strong> - Our governing document</li>
        <li><strong>Meeting decisions</strong> - Group consensus/votes</li>
        <li><strong>Board decisions</strong> - Within their scope</li>
        <li><strong>Do-ocracy actions</strong> - Individual initiative</li>
      </ol>

      <p>When same-level decisions conflict:</p>
      <ul>
        <li>More recent generally wins</li>
        <li>More specific overrides general</li>
        <li>Irreversible overrides reversible</li>
        <li>Talk it out when unclear</li>
      </ul>
    </section>

    <section id="tips">
      <h2>Tips for Good Decision Making</h2>

      <div class="tips-grid">
        <div class="tip">
          <h4>Bias Toward Action</h4>
          <p>When in doubt, try it. Most things are reversible.</p>
        </div>

        <div class="tip">
          <h4>Communicate Early</h4>
          <p>Surprises create conflict. Share plans before implementing.</p>
        </div>

        <div class="tip">
          <h4>Accept Good Enough</h4>
          <p>Perfect consensus is rare. Workable solutions are valuable.</p>
        </div>

        <div class="tip">
          <h4>Time Box Discussions</h4>
          <p>Set limits. Not every decision needs an hour of debate.</p>
        </div>

        <div class="tip">
          <h4>Document Rationale</h4>
          <p>Future members need to understand why, not just what.</p>
        </div>

        <div class="tip">
          <h4>Review and Adjust</h4>
          <p>Decisions aren't permanent. Review and improve over time.</p>
        </div>
      </div>
    </section>

    <CalloutBox type="tip">
      <p>
        <strong>Remember:</strong> The goal is to enable action, not prevent it.
        When the decision-making process becomes a barrier to doing things,
        it's time to simplify the process.
      </p>
    </CalloutBox>
  </div>
</template>

<script setup lang="ts">
import DocumentHeader from '@/components/document/DocumentHeader.vue'
import CalloutBox from '@/components/ui/CalloutBox.vue'
</script>

<style lang="scss" scoped>
.decision-making-page {
  max-width: $max-content-width;

  section {
    margin-bottom: $space-7;
  }

  .decision-tree {
    display: grid;
    gap: $space-4;
    margin: $space-5 0;

    .decision-level {
      padding: $space-4;
      border-radius: $radius-md;
      border: 2px solid;

      h3 {
        margin-bottom: $space-2;
      }

      p {
        margin-bottom: $space-3;
        font-size: $font-size-sm;
      }

      &.individual {
        background-color: rgba($color-success, 0.05);
        border-color: $color-success;

        h3 {
          color: $color-success;
        }
      }

      &.feedback {
        background-color: rgba($color-warning, 0.05);
        border-color: $color-warning;

        h3 {
          color: $color-warning;
        }
      }

      &.consensus {
        background-color: rgba($color-accent, 0.05);
        border-color: $color-accent;

        h3 {
          color: $color-accent;
        }
      }
    }
  }

  ol li {
    margin-bottom: $space-4;

    h4 {
      color: $color-accent;
      margin-bottom: $space-2;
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
        font-size: $font-size-md;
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