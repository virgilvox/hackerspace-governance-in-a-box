<template>
  <div class="community-standards-page">
    <DocumentHeader
      title="Community Standards & Accountability Process"
      description="HeatSync Labs exists so people can make things. These standards protect that mission by ensuring everyone can participate safely."
      :last-updated="new Date('2024-12-05')"
    />

    <CalloutBox type="info">
      <p>
        <strong>We're a do-ocracy:</strong> if you see a problem, you can address it.
        But some problems need backup. This document tells you when to act, when to
        escalate, and what happens next.
      </p>
    </CalloutBox>

    <section id="core-principle">
      <h2>1. The Core Principle</h2>
      <p class="lead"><strong>Be excellent to each other.</strong></p>

      <p>This means:</p>
      <ol>
        <li><strong>Respect people's right to exist and make things here,</strong> regardless of who they are.</li>
        <li><strong>Take care of the space</strong> so others can use it too.</li>
        <li><strong>Handle conflicts directly when you can,</strong> and ask for help when you can't.</li>
        <li><strong>Support the community's ability to enforce its norms,</strong> even when it's uncomfortable.</li>
      </ol>
    </section>

    <section id="who-applies">
      <h2>2. Who This Applies To</h2>
      <p>
        Everyone in HeatSync spaces—physical or digital—including members, guests,
        visitors, board members, and anyone at HSL-sponsored events. No one is exempt.
      </p>
    </section>

    <section id="protected-groups">
      <h2>3. Who We Protect</h2>
      <p>HeatSync Labs does not tolerate discrimination or harassment based on:</p>

      <ul>
        <li>Race or ethnicity</li>
        <li>Gender identity or expression</li>
        <li>Sexual orientation</li>
        <li>Disability (visible or invisible)</li>
        <li>Age</li>
        <li>Religion (or lack thereof)</li>
        <li>National origin</li>
        <li>Socioeconomic status</li>
        <li>Body size or appearance</li>
        <li>Neurodivergence</li>
      </ul>

      <p class="text-muted">
        <em>This list is not exhaustive.</em> If you're being targeted for who you are, that's covered.
      </p>
    </section>

    <section id="behaviors">
      <h2>4. Behavior That Isn't Tolerated</h2>

      <h3>4.1 Immediate Removal Behaviors</h3>
      <p>These result in immediate removal from the space. No warnings.</p>

      <ol>
        <li><strong>Violence or credible threats of violence</strong></li>
        <li><strong>Sexual harassment or assault</strong></li>
        <li><strong>Stalking or deliberate intimidation</strong></li>
        <li><strong>Doxxing</strong> (publishing someone's private information)</li>
        <li><strong>Theft or intentional destruction of property</strong></li>
        <li><strong>Grossly unsafe tool use</strong> that endangers others</li>
      </ol>

      <h3>4.2 Escalating Behaviors</h3>
      <p>These may result in warnings, then escalating consequences if they continue.</p>

      <ul>
        <li>Slurs, discriminatory jokes, or derogatory language targeting protected characteristics</li>
        <li>Unwelcome physical contact (you need consent before touching someone)</li>
        <li>Sustained disruption of events, meetings, or others' work</li>
        <li>Refusing to stop behavior when asked</li>
        <li>Repeated boundary violations after being informed</li>
        <li>Creating a hostile environment through patterns of microaggressions</li>
        <li>Retaliation against someone who made a report</li>
      </ul>

      <h3>4.3 Space & Tool Violations</h3>

      <ul>
        <li>Using tools you're not certified for</li>
        <li>Leaving messes for others to clean up</li>
        <li>Ignoring posted safety procedures</li>
        <li>Using more space than you need during busy times</li>
        <li>Taking or using others' property without permission</li>
      </ul>
    </section>

    <section id="do-ocracy-response">
      <h2>5. The Do-ocracy Response</h2>

      <CalloutBox type="tip">
        <p>
          <strong>We're a do-ocracy.</strong> That means you have standing to address
          problems directly. You don't need permission to say "hey, that's not cool"
          or "please clean up after yourself." Most issues should be handled this way.
        </p>
      </CalloutBox>

      <h3>5.1 When to Handle It Yourself</h3>

      <ul>
        <li>Someone forgot safety glasses → remind them</li>
        <li>Someone left a mess → ask them to clean it up</li>
        <li>Someone's being loud during your work → politely ask them to keep it down</li>
        <li>Someone said something mildly off → call it in ("hey, that came across weird")</li>
        <li>A tool needs maintenance → fix it if you can, report it if you can't</li>
      </ul>

      <h3>5.2 When to Escalate</h3>

      <ul>
        <li>The behavior is in the "Immediate Removal" category</li>
        <li>You've addressed it directly and it continues</li>
        <li>You don't feel safe addressing it directly</li>
        <li>The person becomes hostile when confronted</li>
        <li>It's a pattern, not a one-time thing</li>
        <li>You witness something happening to someone else who seems distressed</li>
      </ul>
    </section>

    <section id="reporting">
      <h2>6. Reporting & Response Process</h2>

      <h3>6.1 How to Report</h3>
      <p>Choose the method that works for you:</p>

      <ul>
        <li><strong>Email:</strong> conduct@heatsynclabs.org (goes to all board members)</li>
        <li><strong>In person:</strong> Any board member or host present at the space</li>
        <li><strong>Anonymous:</strong> Drop box at [LOCATION] or anonymous form at [URL]</li>
        <li><strong>Direct to specific board member:</strong> If you're not comfortable with full board seeing the report</li>
      </ul>

      <h3>6.2 What Happens Next</h3>

      <table>
        <thead>
          <tr>
            <th>Timeline</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>48 hours</strong></td>
            <td>Acknowledgment sent to reporter (unless anonymous)</td>
          </tr>
          <tr>
            <td><strong>7 days</strong></td>
            <td>Initial investigation complete; interim measures if needed</td>
          </tr>
          <tr>
            <td><strong>21 days</strong></td>
            <td>Final decision communicated to all parties</td>
          </tr>
        </tbody>
      </table>

      <p class="text-muted">
        <em>Exceptions:</em> Complex situations may take longer. If so, you'll be told why and given an updated timeline.
      </p>

      <h3>6.3 Investigation Process</h3>

      <ol>
        <li><strong>Intake:</strong> At least two board members review the report</li>
        <li><strong>Gathering information:</strong> We talk to the reporter, the respondent, and any witnesses</li>
        <li><strong>Interim measures:</strong> If someone's safety is at risk, we may restrict access during investigation</li>
        <li><strong>Decision:</strong> Board determines what happened and what response is appropriate</li>
        <li><strong>Communication:</strong> Both parties are informed of the outcome</li>
      </ol>

      <CalloutBox type="info">
        <p>
          <strong>Conflict of Interest:</strong> If a board member is involved in the
          incident (as reporter, respondent, or close relation), they recuse themselves
          from the process.
        </p>
      </CalloutBox>
    </section>

    <section id="consequences">
      <h2>7. Consequences</h2>
      <p>Responses are proportional to the severity and pattern of behavior.</p>

      <h3>Tier A: Verbal or Written Warning</h3>
      <p>For first-time minor violations where the person seems unaware or immediately corrects.</p>
      <ul>
        <li>Documented internally but not announced publicly</li>
      </ul>

      <h3>Tier B: Required Action</h3>
      <p>For repeated minor violations or moderate violations. May include:</p>
      <ul>
        <li>Apology to affected parties</li>
        <li>Cleaning duty or other community service</li>
        <li>Temporary restriction from specific areas or tools</li>
        <li>Required re-certification for safety training</li>
      </ul>

      <h3>Tier C: Temporary Suspension</h3>
      <p>For serious violations or continued problems after warnings. 30-180 days.</p>
      <ul>
        <li>No access to space during suspension</li>
        <li>Card access revoked</li>
        <li>Reinstatement may require conditions (e.g., meeting with board)</li>
      </ul>

      <h3>Tier D: Permanent Ban</h3>
      <p>For severe violations or repeated serious problems. Reserved for:</p>
      <ul>
        <li>Violence, sexual assault, stalking, or credible threats</li>
        <li>Pattern of harassment despite previous consequences</li>
        <li>Actions that seriously endanger others</li>
      </ul>

      <CalloutBox type="warning">
        <p>
          <strong>No waiting for multiple complaints:</strong> The board is not required
          to wait for a specific number of reports before taking action. A single credible
          report of serious behavior is sufficient to investigate and act.
        </p>
      </CalloutBox>
    </section>

    <section id="appeals">
      <h2>8. Appeals</h2>
      <p>If you believe a decision was unfair, you may appeal.</p>

      <h3>8.1 Grounds for Appeal</h3>
      <ul>
        <li>New evidence that wasn't available during the investigation</li>
        <li>Procedural errors that affected the outcome</li>
        <li>Consequence is disproportionate to the violation</li>
      </ul>

      <h3>8.2 Appeal Process</h3>
      <ul>
        <li>Submit written appeal to conduct@heatsynclabs.org within 14 days of decision</li>
        <li>Appeal is reviewed by board members not involved in original decision</li>
        <li>If all board members were involved, appeal goes to membership vote at HYH</li>
        <li>Decision on appeal is final</li>
      </ul>
    </section>

    <section id="confidentiality">
      <h2>9. Confidentiality & Documentation</h2>
      <ul>
        <li>Reports are kept confidential to those involved in the investigation</li>
        <li>The board maintains records of all reports and outcomes</li>
        <li>Consequences may be shared with the community without naming individuals</li>
        <li>Deliberately making consequences public when the board chose privacy is itself a violation</li>
        <li>If the community needs to know for safety reasons, the board will communicate appropriately</li>
      </ul>
    </section>

    <section id="amendments">
      <h2>10. Amendments</h2>
      <p>
        This document may be amended through the standard HSL proposal process.
        Amendments require a majority vote at HYH followed by board ratification.
      </p>
    </section>

    <CalloutBox type="tip">
      <p>
        <strong>The goal isn't punishment—it's a space where people can make things
        without worrying about being harassed, endangered, or excluded.</strong>
        When we hold each other accountable, we're protecting what makes HeatSync worth having.
      </p>
    </CalloutBox>

    <section id="contact" class="mt-7">
      <h2>Contact</h2>
      <ul>
        <li><strong>Report a concern:</strong> conduct@heatsynclabs.org</li>
        <li><strong>General board inquiries:</strong> board@heatsynclabs.org</li>
        <li><strong>Physical drop box:</strong> [LOCATION TBD]</li>
      </ul>
    </section>

    <p class="text-small text-muted mt-7">
      <em>This document is adapted from the Geek Feminism Anti-Harassment Policy and distributed under CC BY-SA 3.0.</em>
    </p>
  </div>
</template>

<script setup lang="ts">
import DocumentHeader from '@/components/document/DocumentHeader.vue'
import CalloutBox from '@/components/ui/CalloutBox.vue'
</script>

<style lang="scss" scoped>
.community-standards-page {
  max-width: $max-content-width;

  section {
    margin-bottom: $space-6;
  }

  h3 {
    margin-top: $space-5;
  }

  table {
    margin: $space-5 0;
  }
}</style>