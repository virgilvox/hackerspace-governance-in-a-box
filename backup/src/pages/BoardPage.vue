<template>
  <div class="board-page">
    <DocumentHeader
      title="The Board of Directors"
      description="Infrastructure maintainers and conflict resolvers - not leaders. The board exists to handle what members can't do individually."
      :last-updated="new Date('2024-12-05')"
    />

    <CalloutBox type="info" title="Key Principle">
      <p>
        <strong>Board members are wardens, not rulers.</strong> They maintain the infrastructure,
        handle legal requirements, and resolve conflicts the community can't handle directly.
        They should be indistinguishable from normal members in day-to-day operations.
      </p>
    </CalloutBox>

    <section id="legal-reality">
      <h2>Legal Requirements vs Actual Roles</h2>

      <p>
        Arizona law requires certain corporate officer positions for our 501(c)(3) status.
        Here's how we map legal requirements to our actual flat hierarchy:
      </p>

      <table>
        <thead>
          <tr>
            <th>Legal Title (On Paper)</th>
            <th>Actual Role at HeatSync</th>
            <th>Real Responsibilities</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>President</td>
            <td>Champion</td>
            <td>Coordination between offices, membership support, bylaw enforcement</td>
          </tr>
          <tr>
            <td>Vice President</td>
            <td>Co-Champion</td>
            <td>Shares Champion duties, provides backup and balance</td>
          </tr>
          <tr>
            <td>Treasurer</td>
            <td>Treasurer</td>
            <td>Financial management, dues collection, budget oversight</td>
          </tr>
          <tr>
            <td>Secretary</td>
            <td>Secretary</td>
            <td>Meeting records, documentation, official correspondence</td>
          </tr>
        </tbody>
      </table>

      <p class="text-muted mt-4">
        <em>Note: We use functional titles internally but file legal paperwork with
        traditional titles to meet state requirements.</em>
      </p>
    </section>

    <section id="board-offices">
      <h2>Board Offices</h2>

      <h3>Champion (1-2 officers)</h3>
      <p>The Champion coordinates between board offices and assists members. Responsibilities:</p>
      <ul>
        <li>Coordinate tasks between board offices</li>
        <li>Assist members with membership-related tasks</li>
        <li>Ensure bylaws are followed (not enforce with an iron fist)</li>
        <li>Be the "face" of the board when needed for external relations</li>
        <li>Call and facilitate board meetings</li>
      </ul>
      <p class="text-small text-muted">
        Maximum 2 officers. Each gets a full vote. If two Champions, they should
        coordinate to avoid duplication.
      </p>

      <h3>Treasurer (1-2 officers)</h3>
      <p>The Treasurer manages finances and ensures bills get paid. Responsibilities:</p>
      <ul>
        <li>Manage bank accounts and financial assets</li>
        <li>Collect membership dues and donations</li>
        <li>Pay bills and manage expenses</li>
        <li>Provide monthly financial reports</li>
        <li>File required tax documents</li>
        <li>Manage reimbursements for do-ocracy projects</li>
      </ul>
      <p class="text-small text-muted">
        Maximum 2 officers. Dual signatures required for expenses over $50.
      </p>

      <h3>Secretary (1 officer)</h3>
      <p>The Secretary documents what happens. Responsibilities:</p>
      <ul>
        <li>Record meeting minutes (board and membership meetings)</li>
        <li>Maintain official records and documents</li>
        <li>Handle official correspondence</li>
        <li>Manage membership roster</li>
        <li>Post public notices as required</li>
        <li>Maintain corporate records for legal compliance</li>
      </ul>

      <h3>Operations (1+ officers)</h3>
      <p>Operations keeps the space running. Responsibilities:</p>
      <ul>
        <li>Coordinate space maintenance and improvements</li>
        <li>Delegate operational tasks to volunteers</li>
        <li>Ensure safety procedures are followed</li>
        <li>Manage relationships with landlord</li>
        <li>Coordinate tool maintenance and certification</li>
      </ul>
      <p class="text-small text-muted">
        No maximum. Can create committees for specific operational areas.
      </p>
    </section>

    <section id="limitations">
      <h2>What the Board CANNOT Do</h2>

      <CalloutBox type="warning">
        <p>The board's power is intentionally limited to prevent power accumulation:</p>
      </CalloutBox>

      <ul>
        <li><strong>Cannot control space direction:</strong> Members decide what HeatSync becomes</li>
        <li><strong>Cannot override do-ocracy:</strong> If someone's doing the work, they make decisions</li>
        <li><strong>Cannot act unilaterally:</strong> Major decisions need member input</li>
        <li><strong>Cannot self-perpetuate:</strong> All positions are elected annually</li>
        <li><strong>Cannot hide proceedings:</strong> All meetings are open except sensitive legal/personnel matters</li>
      </ul>
    </section>

    <section id="elections">
      <h2>Elections and Terms</h2>

      <h3>Regular Elections</h3>
      <ul>
        <li>Held at first membership meeting in October</li>
        <li>One-year terms for all positions</li>
        <li>No term limits - officers can serve multiple terms</li>
        <li>Candidates must be dues-paying members in good standing</li>
        <li>Majority vote of present members wins</li>
      </ul>

      <h3>Interim Officers</h3>
      <p>If an officer leaves mid-term:</p>
      <ol>
        <li>Board appoints interim replacement at next board meeting</li>
        <li>Interim serves remainder of original term</li>
        <li>If board can't agree, special election within 60 days</li>
      </ol>

      <h3>Removal from Office</h3>
      <p>An officer can be removed by:</p>
      <ul>
        <li>Unanimous vote of other board members, OR</li>
        <li>Majority vote of all dues-paying members</li>
        <li>Missing 2 board meetings without 24-hour notice</li>
      </ul>
    </section>

    <section id="operations">
      <h2>How the Board Operates</h2>

      <h3>Meetings</h3>
      <ul>
        <li><strong>Frequency:</strong> At least quarterly</li>
        <li><strong>Annual Meeting:</strong> First member meeting in April</li>
        <li><strong>Quorum:</strong> 2/3 of elected officers</li>
        <li><strong>Openness:</strong> All members can observe (except executive session)</li>
        <li><strong>Minutes:</strong> Posted publicly within 7 days</li>
      </ul>

      <h3>Decision Making</h3>
      <ul>
        <li>Consensus preferred, majority vote when needed</li>
        <li>Each officer gets one vote (even if sharing an office)</li>
        <li>Purchases over $50 need board approval</li>
        <li>All expenditures need 2 board signatures</li>
      </ul>

      <h3>Committees</h3>
      <p>
        Any board office can create committees for their area. For example:
      </p>
      <ul>
        <li>Operations might create a Safety Committee</li>
        <li>Treasurer might create a Fundraising Committee</li>
        <li>Champion might create a Membership Committee</li>
      </ul>
      <p>
        Committees are advisory and report to their creating office.
      </p>
    </section>

    <section id="conflict-resolution">
      <h2>Board as Conflict Resolvers</h2>

      <p>
        When the do-ocracy can't resolve something, the board steps in as mediators:
      </p>

      <h3>The Process</h3>
      <ol>
        <li><strong>Private Talk:</strong> Board member talks privately with each party</li>
        <li><strong>Mediation:</strong> Bring parties together to find resolution</li>
        <li><strong>Decision if Needed:</strong> Board decides if mediation fails</li>
        <li><strong>Temporary Measures:</strong> Can restrict access if safety is at risk</li>
        <li><strong>Community Communication:</strong> Inform members appropriately</li>
      </ol>

      <h3>Principles</h3>
      <ul>
        <li>Protect the space's ability to function</li>
        <li>Be transparent about interventions</li>
        <li>Focus on resolution, not punishment</li>
        <li>Document decisions for consistency</li>
      </ul>
    </section>

    <section id="accountability">
      <h2>Board Accountability</h2>

      <p>
        The board is accountable to members through:
      </p>

      <ul>
        <li><strong>Open Meetings:</strong> Members can observe and speak</li>
        <li><strong>Posted Minutes:</strong> All decisions are documented</li>
        <li><strong>Financial Reports:</strong> Monthly treasurer reports</li>
        <li><strong>Annual Elections:</strong> Members choose who serves</li>
        <li><strong>Removal Process:</strong> Members can remove officers</li>
        <li><strong>Limited Authority:</strong> Can't override member initiatives</li>
      </ul>

      <CalloutBox type="tip">
        <p>
          <strong>Remember:</strong> Board members should be contributing members first,
          officers second. The best board members are barely distinguishable from
          active members except when their specific duties are needed.
        </p>
      </CalloutBox>
    </section>

    <section id="current-board">
      <h2>Current Board</h2>
      <p>
        See the wiki or bulletin board for current board members and contact information.
        Board emails:
      </p>
      <ul>
        <li><strong>All board members:</strong> board@heatsynclabs.org</li>
        <li><strong>Champions:</strong> champion@heatsynclabs.org</li>
        <li><strong>Treasurer:</strong> treasurer@heatsynclabs.org</li>
        <li><strong>Secretary:</strong> secretary@heatsynclabs.org</li>
        <li><strong>Operations:</strong> operations@heatsynclabs.org</li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import DocumentHeader from '@/components/document/DocumentHeader.vue'
import CalloutBox from '@/components/ui/CalloutBox.vue'
</script>

<style lang="scss" scoped>
.board-page {
  max-width: $max-content-width;

  section {
    margin-bottom: $space-7;
  }

  h3 {
    margin-top: $space-5;
    color: $color-accent;
  }

  table {
    margin: $space-5 0;
  }
}</style>