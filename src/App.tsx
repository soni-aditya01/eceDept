import { Badge, Button, Card } from "@fluentui/react-components";
import { Link, Route, Routes } from "react-router-dom";
import type { ReactNode } from "react";
import rosters from "./data/proposal-rosters.json";
import {
  conference,
  contacts,
  editionScope,
  milestones,
  registrationFees,
  speakers,
  tracks,
} from "./data/conference";
import { PageIntro } from "./components/PageIntro";
import { ResponsiveTable } from "./components/ResponsiveTable";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

function NeutralCampusPlaceholder() {
  return (
    <div className="campus-placeholder" role="img" aria-label="NIT Jalandhar image pending verification">
      <span className="placeholder-grid" aria-hidden="true" />
      <span className="placeholder-label">NIT Jalandhar image pending verification</span>
      <span className="placeholder-caption">A campus image will be added after verification.</span>
    </div>
  );
}

function StatusNote({ children }: { children: ReactNode }) {
  return (
    <p className="status-note">
      <span className="status-dot" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" className="main-content">
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<AboutPage />} path="/about" />
          <Route element={<CallForPapersPage />} path="/call-for-papers" />
          <Route element={<PaperSubmissionPage />} path="/paper-submission" />
          <Route element={<RegistrationPage />} path="/registration" />
          <Route element={<CommitteesPage />} path="/committees" />
          <Route element={<PreviousEditionPage />} path="/previous-edition" />
          <Route element={<ContactPage />} path="/contact" />
          <Route element={<NotFoundPage />} path="*" />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}

export function AppRoutes() {
  return <SiteLayout />;
}

function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="eyebrow">Second edition · NIT Jalandhar</p>
          <h1 id="home-title">Intelligent ideas.<br /><span>Connected futures.</span></h1>
          <p className="home-title-long">{conference.title}</p>
          <p className="theme-statement">{conference.theme}</p>
          <div className="hero-actions">
            <Button appearance="primary" as="a" href="/call-for-papers">
              Explore the call for papers
            </Button>
            <Link className="text-link" to="/paper-submission">Paper submission details <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="hero-visual-copy">
            <strong>CIPHER</strong>
            <span>2028</span>
            <small>Research · Hardware · Radio</small>
          </div>
          <p className="hero-visual-note">Intelligent systems, converging disciplines</p>
        </div>
      </section>

      <section className="quick-facts" aria-label="Conference dates and venue">
        <div className="fact-block">
          <span className="fact-label">Proposed dates</span>
          <strong>{conference.dates}</strong>
          <small>Tentative · organizers remain flexible</small>
        </div>
        <div className="fact-block">
          <span className="fact-label">Venue</span>
          <strong>{conference.venueShort}</strong>
          <small>Jalandhar, Punjab, India</small>
        </div>
        <div className="fact-block fact-edition">
          <span className="fact-label">Conference</span>
          <strong>2nd edition</strong>
          <small>Intelligent processing &amp; systems</small>
        </div>
      </section>

      <section className="section-block home-overview" aria-labelledby="overview-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Welcome to CIPHER-2028</p>
            <h2 id="overview-title">Where intelligent processing meets advanced systems</h2>
          </div>
          <p>
            A proposed forum for research spanning intelligent computing,
            electronic hardware, and next-generation communication technologies.
          </p>
        </div>
        <div className="overview-grid">
          <Card className="overview-card">
            <span className="card-index">01 / RESEARCH</span>
            <h3>Five connected tracks</h3>
            <p>Explore the full subject scope across computing, hardware, communications, embedded systems, and sustainable technologies.</p>
            <Link className="card-link" to="/call-for-papers">Browse topics <span aria-hidden="true">↗</span></Link>
          </Card>
          <Card className="overview-card">
            <span className="card-index">02 / EDITION</span>
            <h3>Built on a first edition</h3>
            <p>Proposal-reported first-edition figures and a link to the proceedings are available for context.</p>
            <Link className="card-link" to="/previous-edition">Previous edition <span aria-hidden="true">↗</span></Link>
          </Card>
          <Card className="overview-card">
            <span className="card-index">03 / PARTICIPATE</span>
            <h3>Plan your participation</h3>
            <p>Review proposed milestones and tentative fee bands. Final details are pending confirmation.</p>
            <Link className="card-link" to="/registration">Registration details <span aria-hidden="true">↗</span></Link>
          </Card>
        </div>
      </section>

      <section className="home-bottom section-block">
        <NeutralCampusPlaceholder />
        <div className="home-bottom-copy">
          <p className="eyebrow">Hosted at NIT Jalandhar</p>
          <h2>Ideas for next-generation intelligent systems.</h2>
          <p>{conference.venue}</p>
          <StatusNote>{conference.dateNote}</StatusNote>
          <Link className="text-link" to="/about">About the conference <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Second edition · conference overview"
        title="About CIPHER-2028"
        description={conference.title}
      />
      <section className="section-block split-layout">
        <div>
          <p className="eyebrow">Conference purpose</p>
          <h2>Interdisciplinary research for intelligent systems</h2>
          <p>
            CIPHER-2028 is proposed as an international forum for presenting
            research, technological innovations, and emerging trends in
            intelligent processing, advanced hardware, electronics, and radio
            systems.
          </p>
          <p>{conference.theme}</p>
          <p>
            The proposal describes the event as the second edition and frames
            it as a place for knowledge exchange and interdisciplinary
            collaboration across academia, research organizations, and
            industry.
          </p>
        </div>
        <aside className="scope-panel" aria-labelledby="scope-heading">
          <p className="eyebrow">Conference scope</p>
          <h2 id="scope-heading">Research areas</h2>
          <ul className="check-list">
            {editionScope.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </aside>
      </section>
      <section className="section-block edition-record" aria-labelledby="edition-record-title">
        <div className="edition-record-copy">
          <p className="eyebrow">First edition · proposal-reported</p>
          <h2 id="edition-record-title">A record from the previous conference</h2>
          <p>{conference.firstEdition.disclosure}</p>
          <Link className="text-link" to="/previous-edition">View the proceedings record <span aria-hidden="true">→</span></Link>
        </div>
        <div className="metric-pair">
          <div><strong>{conference.firstEdition.submissions}</strong><span>Submissions</span></div>
          <div><strong>{conference.firstEdition.acceptedAndPublished}</strong><span>Accepted and published</span></div>
        </div>
      </section>
    </>
  );
}

function CallForPapersPage() {
  return (
    <>
      <PageIntro
        eyebrow="Research themes · proposed timeline"
        title="Call for Papers"
        description="CIPHER-2028 invites contributions across five proposed tracks. The track subjects below follow the conference proposal."
      />
      <section className="section-block" aria-labelledby="tracks-heading">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow">Five research tracks</p><h2 id="tracks-heading">Topics of interest</h2></div>
          <Badge appearance="tint" color="success">Proposal content</Badge>
        </div>
        <div className="track-list">
          {tracks.map((track, index) => (
            <Card className="track-card" key={track.title}>
              <div className="track-number">{String(index + 1).padStart(2, "0")}</div>
              <div className="track-copy">
                <h3>{track.title}</h3>
                <p className="track-chairs"><strong>Proposed track chairs:</strong> {track.chairs.join("; ")}</p>
                <ul className="topic-list">
                  {track.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </section>
      <section className="section-block shaded-section" aria-labelledby="cfp-dates-heading">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow">2027–2028</p><h2 id="cfp-dates-heading">Proposed important dates</h2></div>
          <StatusNote>All milestones are tentative.</StatusNote>
        </div>
        <ResponsiveTable
          caption="Proposed conference schedule milestones — tentative"
          headers={["Milestone", "Proposed date", "Status"]}
          rows={milestones.map(({ name, date }) => [name, date, "Tentative"])}
        />
      </section>
    </>
  );
}

function PaperSubmissionPage() {
  return (
    <>
      <PageIntro
        eyebrow="Paper submission"
        title="Submission details pending confirmation"
        description="The conference proposal does not provide a confirmed submission portal or submission instructions."
      />
      <section className="section-block placeholder-page">
        <div className="placeholder-icon" aria-hidden="true">↗</div>
        <div>
          <h2>Submission portal / details pending confirmation</h2>
          <p>
            No submission URL is available yet. We will update this page when
            the organizers confirm the portal and paper-submission process.
          </p>
          <StatusNote>Portal link not yet provided</StatusNote>
          <Link className="text-link" to="/contact">Contact the organizers <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}

function RegistrationPage() {
  return (
    <>
      <PageIntro
        eyebrow="Participation information"
        title="Registration"
        description="Proposed registration fees and important dates from the conference proposal."
      />
      <section className="section-block" aria-labelledby="fee-title">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow">Fee schedule</p><h2 id="fee-title">Proposed registration fees</h2></div>
          <Badge appearance="tint" color="warning">Tentative</Badge>
        </div>
        <StatusNote>All fee amounts are tentative and require organizer confirmation.</StatusNote>
        <ResponsiveTable
          caption="Tentative registration fees listed in the proposal"
          className="fees-table"
          headers={[
            "Participant type",
            "India · IEEE author",
            "India · non-IEEE author",
            "International · IEEE author",
            "International · non-IEEE author",
          ]}
          rows={registrationFees.map((fee) => [
            fee.category,
            fee.indiaIEEE,
            fee.indiaNonIEEE,
            fee.internationalIEEE,
            fee.internationalNonIEEE,
          ])}
        />
      </section>
      <section className="section-block shaded-section" aria-labelledby="registration-dates">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow">Proposed schedule</p><h2 id="registration-dates">Registration milestones</h2></div>
          <StatusNote>Dates are tentative.</StatusNote>
        </div>
        <ResponsiveTable
          caption="Tentative conference milestones"
          headers={["Milestone", "Proposed date", "Status"]}
          rows={milestones.map(({ name, date }) => [name, date, "Tentative"])}
        />
        <p className="small-note">
          The proposal spells the regular-registration month “Fab’28”; February
          is shown provisionally, as in the approved plan, and needs organizer
          confirmation.
        </p>
        <div className="section-action">
          <p>Payment instructions and the registration portal have not been confirmed.</p>
          <Button appearance="primary" as="a" href="/contact">Contact the organizers</Button>
        </div>
      </section>
    </>
  );
}

function CommitteesPage() {
  return (
    <>
      <PageIntro
        eyebrow="People · proposed organization"
        title="Committees"
        description="Proposed organizers, advisors, and technical program committee for CIPHER-2028."
      />
      <section className="section-block committee-disclosure">
        <StatusNote>
          The entire organizing committee, roles, affiliations, and committee
          rosters below are tentative as identified in the proposal.
        </StatusNote>
      </section>
      <section className="section-block" aria-labelledby="organizing-roles-heading">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow">Conference organization</p><h2 id="organizing-roles-heading">Proposed organizing roles</h2></div>
          <Badge appearance="tint" color="warning">Tentative roster</Badge>
        </div>
        <div className="role-grid">
          {[...rosters.leadershipRoles, ...rosters.organizingRoles].map(({ role, members }) => (
            <article className="role-card" key={role}>
              <h3>{role}</h3>
              <ul>{members.map((member, index) => <li key={`${role}-${index}`}>{member}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="section-block shaded-section" aria-labelledby="advisory-heading">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow">Advisory and technical committees</p><h2 id="advisory-heading">Proposed committee rosters</h2></div>
          <p className="muted-copy">Names and affiliations are transcribed from the proposal.</p>
        </div>
        <RosterDisclosure title={`International Advisory Committee (${rosters.internationalAdvisory.length})`}>
          <RosterList entries={rosters.internationalAdvisory} />
        </RosterDisclosure>
        <RosterDisclosure title={`National Advisory Committee (${rosters.nationalAdvisory.length})`}>
          <RosterList entries={rosters.nationalAdvisory} />
        </RosterDisclosure>
        <RosterDisclosure title={`Technical Program Committee (${rosters.technicalProgramCommittee.length})`}>
          <RosterList entries={rosters.technicalProgramCommittee} />
        </RosterDisclosure>
      </section>
      <section className="section-block" aria-labelledby="speakers-heading">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow">Plenary and invited talks</p><h2 id="speakers-heading">Tentative speaker list</h2></div>
          <Badge appearance="tint" color="warning">Tentative</Badge>
        </div>
        <p className="muted-copy">The proposal lists the following possible speakers and session details; all are subject to confirmation.</p>
        <ResponsiveTable
          caption="Possible speakers and sessions listed in the conference proposal"
          headers={["Proposed session", "Speaker", "Affiliation as listed"]}
          rows={speakers.map((speaker) => [speaker.session, speaker.name, speaker.affiliation])}
        />
      </section>
    </>
  );
}

function RosterDisclosure({ children, title }: { children: ReactNode; title: string }) {
  return (
    <details className="roster-disclosure">
      <summary>{title}<span aria-hidden="true">+</span></summary>
      {children}
    </details>
  );
}

function RosterList({ entries }: { entries: string[] }) {
  return (
    <ol className="roster-list">
      {entries.map((entry, index) => <li key={`${index}-${entry}`}>{entry}</li>)}
    </ol>
  );
}

function PreviousEditionPage() {
  return (
    <>
      <PageIntro
        eyebrow="Conference history"
        title="Previous Edition"
        description="CIPHER-2028 is identified in the proposal as the second edition of the conference."
      />
      <section className="section-block previous-edition-layout">
        <div className="previous-copy">
          <p className="eyebrow">First edition record</p>
          <h2>Proposal-reported participation and publication figures</h2>
          <p>{conference.firstEdition.disclosure}</p>
          <div className="metric-pair">
            <div><strong>{conference.firstEdition.submissions}</strong><span>Submissions</span></div>
            <div><strong>{conference.firstEdition.acceptedAndPublished}</strong><span>Accepted and published</span></div>
          </div>
          <p className="muted-copy">These figures are presented as reported in the proposal, not as independently verified statistics.</p>
          <Button appearance="primary" as="a" href={conference.proceedingsUrl} target="_blank" rel="noreferrer">
            Open first-edition proceedings on IEEE Xplore <span aria-hidden="true">↗</span>
          </Button>
          <p className="small-note">Proceedings link supplied in the conference proposal.</p>
        </div>
        <NeutralCampusPlaceholder />
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Get in touch"
        title="Contact"
        description="Proposal-confirmed conference contacts and proposed venue information."
      />
      <section className="section-block contact-layout">
        <div className="contact-venue">
          <p className="eyebrow">Proposed venue</p>
          <h2>Dr B R Ambedkar National Institute of Technology</h2>
          <p>Jalandhar, Punjab, India</p>
          <StatusNote>{conference.dates} · tentative proposed dates</StatusNote>
          <NeutralCampusPlaceholder />
        </div>
        <div className="contact-details">
          <p className="eyebrow">Confirmed in proposal</p>
          <h2>Conference contacts</h2>
          <div className="contact-card-list">
            {contacts.map((contact) => (
              <article className="contact-card" key={contact.email}>
                <h3>{contact.name}</h3>
                <p>{contact.position}</p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={`tel:${contact.phone}`}>{contact.phone}</a>
              </article>
            ))}
          </div>
          <p className="muted-copy">Department of Electronics and Communication Engineering, Punjab – 144008, India.</p>
        </div>
      </section>
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="section-block not-found">
      <p className="eyebrow">Page not found</p>
      <h1>This page is not part of the conference site.</h1>
      <Link className="text-link" to="/">Return to Home <span aria-hidden="true">→</span></Link>
    </section>
  );
}

export default function App() {
  return <SiteLayout />;
}
