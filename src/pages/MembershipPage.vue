<template>
  <div class="membership-page">
    <DocumentHeader
      title="Membership"
      description="How to join HeatSync Labs, membership levels, benefits, and expectations."
      :last-updated="new Date('2024-12-05')"
    />

    <CalloutBox type="info">
      <p>
        <strong>HeatSync Labs is open to everyone.</strong> You don't need to be an
        expert, have specific skills, or fit any particular mold. If you want to
        make things and learn alongside others, you belong here.
      </p>
    </CalloutBox>

    <section id="becoming-member">
      <h2>Becoming a Member</h2>

      <div class="membership-steps">
        <div class="step">
          <h3>1. Visit the Space</h3>
          <p>Come to an open house or public event. Get a feel for the community and space.</p>
        </div>

        <div class="step">
          <h3>2. Attend Orientation</h3>
          <p>Learn about safety, culture, and how to use the space effectively.</p>
        </div>

        <div class="step">
          <h3>3. Submit Application</h3>
          <p>Simple form with emergency contact and agreement to community standards.</p>
        </div>

        <div class="step">
          <h3>4. Pay Dues</h3>
          <p>Monthly dues support rent, utilities, and supplies. Sliding scale available.</p>
        </div>

        <div class="step">
          <h3>5. Get Access</h3>
          <p>Receive your key/card and start making things!</p>
        </div>
      </div>
    </section>

    <section id="membership-levels">
      <h2>Membership Levels</h2>

      <div class="membership-grid">
        <div class="membership-card">
          <h3>Friend of the Space</h3>
          <p class="price">Free</p>
          <ul>
            <li>Attend public events</li>
            <li>Use space during open hours</li>
            <li>Join mailing list/Slack</li>
            <li>Participate in community</li>
          </ul>
          <p class="note">No voting rights or 24/7 access</p>
        </div>

        <div class="membership-card featured">
          <h3>Regular Member</h3>
          <p class="price">$50/month</p>
          <ul>
            <li>24/7 access to space</li>
            <li>Storage space (small)</li>
            <li>Tool certification eligibility</li>
            <li>Workshop discounts</li>
            <li>Voting rights after 3 months</li>
          </ul>
          <p class="note">Standard membership for most</p>
        </div>

        <div class="membership-card">
          <h3>Supporting Member</h3>
          <p class="price">$100+/month</p>
          <ul>
            <li>All regular member benefits</li>
            <li>Additional storage space</li>
            <li>Priority workshop registration</li>
            <li>Guest passes (2/month)</li>
            <li>Good karma and our thanks</li>
          </ul>
          <p class="note">For those who can contribute more</p>
        </div>
      </div>

      <CalloutBox type="tip">
        <p>
          <strong>Sliding Scale Available:</strong> We never want money to be a barrier.
          If you can't afford full dues, talk to a board member about reduced rates
          or work-trade options. We'd rather have you as an active member than not at all.
        </p>
      </CalloutBox>
    </section>

    <section id="voting-member">
      <h2>Becoming a Voting Member</h2>

      <p>
        Voting members shape the direction of HeatSync Labs. To become one:
      </p>

      <ol>
        <li><strong>Be a dues-paying member</strong> in good standing</li>
        <li><strong>Actively contribute</strong> within the last 6 months</li>
        <li><strong>Complete orientation</strong> and understand our culture</li>
        <li><strong>Participate regularly</strong> in space activities</li>
      </ol>

      <h3>What Counts as Active Contribution?</h3>
      <ul>
        <li>Working on projects in the space</li>
        <li>Teaching workshops or skills</li>
        <li>Maintaining tools or areas</li>
        <li>Organizing events</li>
        <li>Improving documentation</li>
        <li>Helping other members</li>
        <li>Participating in workdays</li>
      </ul>

      <p class="text-muted">
        Contribution is self-documented. If you're doing things, you're contributing.
        No need for formal tracking or approval.
      </p>
    </section>

    <section id="member-benefits">
      <h2>Member Benefits</h2>

      <div class="benefits-grid">
        <div class="benefit">
          <h4>24/7 Access</h4>
          <p>Work on projects whenever inspiration strikes</p>
        </div>

        <div class="benefit">
          <h4>Tool Library</h4>
          <p>Access to thousands of dollars worth of tools</p>
        </div>

        <div class="benefit">
          <h4>Community Knowledge</h4>
          <p>Learn from experts in dozens of fields</p>
        </div>

        <div class="benefit">
          <h4>Project Space</h4>
          <p>Room to work on things you can't do at home</p>
        </div>

        <div class="benefit">
          <h4>Storage</h4>
          <p>Keep projects and materials at the space</p>
        </div>

        <div class="benefit">
          <h4>Classes & Workshops</h4>
          <p>Free or discounted learning opportunities</p>
        </div>
      </div>
    </section>

    <section id="expectations">
      <h2>Member Expectations</h2>

      <p>
        With membership comes responsibility. We expect all members to:
      </p>

      <h3>Follow the Prime Directive</h3>
      <ul>
        <li><strong>Be excellent to each other</strong></li>
        <li>Follow Community Standards</li>
        <li>Respect others' work and space</li>
        <li>Communicate constructively</li>
      </ul>

      <h3>Maintain the Space</h3>
      <ul>
        <li>Clean up after yourself</li>
        <li>Return tools to their homes</li>
        <li>Report broken things</li>
        <li>Participate in occasional workdays</li>
        <li>Leave things better than you found them</li>
      </ul>

      <h3>Engage with Community</h3>
      <ul>
        <li>Share knowledge when you can</li>
        <li>Ask for help when you need it</li>
        <li>Attend meetings occasionally</li>
        <li>Contribute to the culture</li>
      </ul>

      <h3>Pay Your Dues</h3>
      <ul>
        <li>Pay on time (by the 5th)</li>
        <li>Communicate if you have issues</li>
        <li>Update payment info when needed</li>
      </ul>
    </section>

    <section id="guest-policy">
      <h2>Guest Policy</h2>

      <p>
        Members can bring guests, but are responsible for them:
      </p>

      <ul>
        <li><strong>Always accompany guests</strong> - Don't leave them alone</li>
        <li><strong>Explain safety rules</strong> - Especially for tools</li>
        <li><strong>Limit frequency</strong> - Regular visitors should become members</li>
        <li><strong>Take responsibility</strong> - You're liable for guest actions</li>
        <li><strong>Sign them in</strong> - Log in the guest book</li>
      </ul>

      <CalloutBox type="info">
        <p>
          Guests are welcome during open hours without a member host.
          This policy applies to 24/7 access times.
        </p>
      </CalloutBox>
    </section>

    <section id="suspension">
      <h2>Suspension & Termination</h2>

      <p>
        We hate to lose members, but sometimes it's necessary:
      </p>

      <h3>Automatic Suspension</h3>
      <ul>
        <li>Dues 60+ days overdue</li>
        <li>During investigation of serious violations</li>
        <li>Safety violations endangering others</li>
      </ul>

      <h3>Termination Causes</h3>
      <ul>
        <li>Serious Community Standards violations</li>
        <li>Theft or intentional damage</li>
        <li>Repeated violations after warnings</li>
        <li>Actions harming the organization</li>
      </ul>

      <h3>Due Process</h3>
      <ol>
        <li>Member notified of issue</li>
        <li>Opportunity to respond</li>
        <li>Board review and decision</li>
        <li>Appeal to membership if desired</li>
      </ol>

      <p class="text-muted">
        See Community Standards for detailed violation and appeals process.
      </p>
    </section>

    <section id="taking-break">
      <h2>Taking a Break</h2>

      <p>
        Life happens. If you need to pause membership:
      </p>

      <ul>
        <li><strong>Notify the board</strong> before dues are due</li>
        <li><strong>Return any borrowed items</strong></li>
        <li><strong>Clean out personal storage</strong></li>
        <li><strong>Stay connected</strong> via Slack/mailing list if desired</li>
      </ul>

      <p>
        We'll welcome you back whenever you're ready. Alumni are always
        part of the HeatSync family.
      </p>
    </section>

    <section id="how-to-join">
      <h2>Ready to Join?</h2>

      <div class="join-options">
        <div class="join-card">
          <h3>Visit First</h3>
          <p>Come to our next open house:</p>
          <ul>
            <li>Every Thursday, 7-10 PM</li>
            <li>First Saturday, 12-4 PM</li>
            <li>Or any public event</li>
          </ul>
        </div>

        <div class="join-card">
          <h3>Apply Online</h3>
          <p>If you've visited:</p>
          <ul>
            <li>Fill out application</li>
            <li>Schedule orientation</li>
            <li>Set up payment</li>
          </ul>
          <a href="#" class="btn">Apply Now</a>
        </div>

        <div class="join-card">
          <h3>Questions?</h3>
          <p>Contact us:</p>
          <ul>
            <li>membership@heatsynclabs.org</li>
            <li>Join Slack for quick answers</li>
            <li>Ask any member</li>
          </ul>
        </div>
      </div>
    </section>

    <CalloutBox type="tip">
      <p>
        <strong>Pro tip:</strong> The best way to know if HeatSync is right for you
        is to visit. Every community has its own vibe. Come see if ours matches what
        you're looking for.
      </p>
    </CalloutBox>
  </div>
</template>

<script setup lang="ts">
import DocumentHeader from '@/components/document/DocumentHeader.vue'
import CalloutBox from '@/components/ui/CalloutBox.vue'
</script>

<style lang="scss" scoped>
.membership-page {
  max-width: $max-content-width;

  section {
    margin-bottom: $space-7;
  }

  .membership-steps {
    display: grid;
    gap: $space-3;
    margin: $space-5 0;

    .step {
      display: flex;
      gap: $space-4;
      padding: $space-3;
      background-color: $color-paper-light;
      border-radius: $radius-md;

      h3 {
        color: $color-accent;
        margin: 0;
        white-space: nowrap;
      }

      p {
        margin: 0;
      }
    }
  }

  .membership-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: $space-4;
    margin: $space-5 0;

    .membership-card {
      padding: $space-5;
      border: 2px solid $color-border;
      border-radius: $radius-md;
      text-align: center;

      &.featured {
        border-color: $color-accent;
        background-color: rgba($color-accent, 0.02);
      }

      h3 {
        color: $color-accent;
        margin-bottom: $space-2;
      }

      .price {
        font-size: $font-size-2xl;
        font-weight: 700;
        color: $color-text;
        margin: $space-3 0;
      }

      ul {
        text-align: left;
        margin: $space-4 0;
        padding-left: $space-4;
      }

      .note {
        font-size: $font-size-sm;
        color: $color-text-muted;
        font-style: italic;
      }
    }
  }

  .benefits-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: $space-4;
    margin: $space-5 0;

    .benefit {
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

  .join-options {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: $space-4;
    margin: $space-5 0;

    .join-card {
      padding: $space-4;
      background-color: $color-paper-light;
      border-radius: $radius-md;

      h3 {
        color: $color-accent;
        margin-bottom: $space-3;
      }

      ul {
        margin: $space-3 0;
      }

      .btn {
        display: inline-block;
        padding: $space-2 $space-4;
        background-color: $color-accent;
        color: white;
        border-radius: $radius-md;
        text-decoration: none;
        margin-top: $space-3;

        &:hover {
          background-color: darken($color-accent, 10%);
        }
      }
    }
  }
}</style>