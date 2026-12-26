import { Badge, Button, Card } from "@fluentui/react-components";
import { Link, Route, Routes } from "react-router-dom";
import type { ReactNode } from "react";
import rosters from "./data/proposal-rosters.json";
import {
  conference,
  contacts,
  editionScope,
  homepageSpeakers,
  milestones,
  registrationFees,
  speakers,
  tracks,
} from "./data/conference";
import { PageIntro } from "./components/PageIntro";
import { ResponsiveTable } from "./components/ResponsiveTable";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { eceFacultyNames } from "./data/ece-faculty";
import { homepageOrganizingCommittee } from "./data/homepage-organizing-committee";
import nitjGate from "./assets/images/nitj-gate.jpeg";
import nitjCampus from "./assets/images/nitj-campus.png";
import nitjEceBuilding from "./assets/images/nitj-ece-building.jpg";
import nitjEceDepartment from "./assets/images/nitj-ece-department.jpg";
import track1Ai from "./assets/images/track-1-ai.png";
import track2Vlsi from "./assets/images/track-2-vlsi.png";
import track3Rf from "./assets/images/track-3-rf.png";
import track4Robotics from "./assets/images/track-4-robotics.png";
import track5Biomedical from "./assets/images/track-5-biomedical.png";
import nitjLogo from "./assets/images/nitj-logo.png";
import profRKNagariaPortrait from "./assets/images/prof-rk-nagaria.jpg";
import profAshishRamanPortrait from "./assets/images/prof-ashish-raman.jpg";
import drAnkurKumarPortrait from "./assets/images/dr-ankur-kumar.jpg";
import drAminaGirdherPortrait from "./assets/images/dr-amina-girdher.jpg";
import drSumonModakPortrait from "./assets/images/dr-sumon-modak.jpg";
import drVanditaSharmaPortrait from "./assets/images/dr-vandita-sharma.jpg";
import drAmarNathPortrait from "./assets/images/dr-amar-nath.jpg";
import drTarunChaudharyPortrait from "./assets/images/dr-tarun-chaudhary.webp";
import profArunKhoslaPortrait from "./assets/images/prof-arun-khosla.jpg";
import drBSainiPortrait from "./assets/images/dr-b-s-saini.jpg";
import drMamtaKhoslaPortrait from "./assets/images/dr-mamta-khosla.jpg";
import drMohitDuaPortrait from "./assets/images/dr-mohit-dua.png";
import drMrityunjaySinghPortrait from "./assets/images/dr-mrityunjay-singh.png";
import drNeetuSoodPortrait from "./assets/images/dr-neetu-sood.jpg";
import drNiteshKashyapPortrait from "./assets/images/dr-nitesh-kashyap.png";
import drPawanKumarVermaPortrait from "./assets/images/dr-pawan-kumar-verma.png";
import drPankajVermaPortrait from "./assets/images/dr-pankaj-verma.png";
import drLovKumarPortrait from "./assets/images/dr-lov-kumar.jpg";
import profManojKumarPortrait from "./assets/images/prof-manoj-kumar.webp";
import drManjeetSinghPortrait from "./assets/images/dr-manjeet-singh.png";
import drHemantKumarPortrait from "./assets/images/dr-hemant-kumar.png";
import drRobinKalyanPortrait from "./assets/images/dr-robin-kalyan.png";
import drAijazMehdiZaidiPortrait from "./assets/images/dr-aijaz-mehdi-zaidi.png";
import drRohitSinghPortrait from "./assets/images/dr-rohit-singh.png";
import drKundanKumarPortrait from "./assets/images/dr-kundan-kumar.png";
import drBodileRoshanMukindraoPortrait from "./assets/images/dr-bodile-roshan-mukindrao.png";
import drKappalaVinodKiranPortrait from "./assets/images/dr-kappala-vinod-kiran.png";
import drPheiroijamPoojaPortrait from "./assets/images/dr-pheiroijam-pooja.png";
import drSachchidanandPortrait from "./assets/images/dr-sachchidanand.png";
import drVNarasimhaNayakPortrait from "./assets/images/dr-v-narasimha-nayak.jpg";
import drChandanKumarSinghPortrait from "./assets/images/dr-chandan-kumar-singh.png";
import drSukhwinderSinghPortrait from "./assets/images/dr-sukhwinder-singh.png";
import drNamanGargPortrait from "./assets/images/dr-naman-garg.jpg";
import drHarimurgunPortrait from "./assets/images/dr-harimurgun.jpg";
import drShatrughanModiPortrait from "./assets/images/dr-shatrughan-modi.webp";
import drSahilPortrait from "./assets/images/dr-sahil.webp";
import drGurpreetKaurPortrait from "./assets/images/dr-gurpreet-kaur.webp";
import drTanuWadheraPortrait from "./assets/images/dr-tanu-wadhera.webp";
import drMohitKumarPortrait from "./assets/images/dr-mohit-kumar.png";
import profBKKanaujiaPortrait from "./assets/images/prof-b-k-kanaujia.jpg";
import profAnishSachdevaPortrait from "./assets/images/prof-anish-sachdeva.png";
import profRohitMehraPortrait from "./assets/images/prof-rohit-mehra.webp";
import profManishGaurPortrait from "./assets/images/prof-manish-gaur.webp";
import profAnilKumarTripathiPortrait from "./assets/images/prof-anil-kumar-tripathi.jpg";
import profSudebDasguptaPortrait from "./assets/images/prof-sudeb-dasgupta.jpg";
import speakerRamBilasPachoriPortrait from "./assets/images/speaker-ram-bilas-pachori.jpg";
import speakerAdityaBillorePortrait from "./assets/images/speaker-aditya-billore.jpg";
import speakerBharmjeetPortrait from "./assets/images/speaker-bharmjeet.jpg";
import speakerMukeshKumarPortrait from "./assets/images/speaker-mukesh-kumar.jpg";
import speakerRajendraSinghPortrait from "./assets/images/speaker-rajendra-singh.jpg";
import speakerPreetYadavPortrait from "./assets/images/speaker-preet-yadav.jpg";
import speakerPrernaGaurPortrait from "./assets/images/speaker-prerna-gaur.png";
import speakerDavidBrownPortrait from "./assets/images/speaker-david-brown.jpg";
import speakerMuftiMahmudPortrait from "./assets/images/speaker-mufti-mahmud.png";
import speakerManojSaxsenaPortrait from "./assets/images/speaker-manoj-saxsena.png";
import speakerSantoshKumarVishvakarmaPortrait from "./assets/images/speaker-santosh-kumar-vishvakarma.png";

function CampusPhoto({ locationHref }: { locationHref?: string } = {}) {
  return (
    <figure className="campus-photo">
      {locationHref ? (
        <a
          aria-label="Open NIT Jalandhar location on Google Maps"
          href={locationHref}
          rel="noreferrer"
          target="_blank"
        >
          <img
            alt="Campus grounds and academic building at NIT Jalandhar"
            loading="lazy"
            src={nitjCampus}
          />
        </a>
      ) : (
        <img
          alt="Campus grounds and academic building at NIT Jalandhar"
          loading="lazy"
          src={nitjCampus}
        />
      )}
      <figcaption>
        {locationHref ? (
          <a
            href={locationHref}
            rel="noreferrer"
            target="_blank"
          >
            Dr. B. R. Ambedkar National Institute of Technology, Jalandhar
          </a>
        ) : (
          "Dr. B. R. Ambedkar National Institute of Technology, Jalandhar"
        )}
      </figcaption>
    </figure>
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
          <Route element={<AdvisoryCommitteePage />} path="/committees/advisory" />
          <Route element={<OrganizingCommitteePage />} path="/committees/organizing" />
          <Route element={<TechnicalProgramCommitteePage />} path="/committees/technical" />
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

const verifiedCommitteePortraits: Record<string, string> = {
  "Prof. R. K. Nagaria": profRKNagariaPortrait,
  "Prof. Ashish Raman": profAshishRamanPortrait,
  "Dr. Ankur Kumar": drAnkurKumarPortrait,
  "Dr. Amina Girdher": drAminaGirdherPortrait,
  "Dr Sumon Modak": drSumonModakPortrait,
  "Dr. Sumon Modak": drSumonModakPortrait,
  "Dr. Vandita Sharma": drVanditaSharmaPortrait,
  "Dr. Amar nath": drAmarNathPortrait,
  "Dr. Tarun Chaudhary": drTarunChaudharyPortrait,
  "Prof. Arun Khosla": profArunKhoslaPortrait,
  "Prof. B. S. Saini": drBSainiPortrait,
  "Prof. Mamta Khosla": drMamtaKhoslaPortrait,
  "Dr. Mamta Khosla": drMamtaKhoslaPortrait,
  "Dr. Neetu Sood": drNeetuSoodPortrait,
  "Dr. Nitesh Kashyap": drNiteshKashyapPortrait,
  "Dr. Pawan Kumar Verma": drPawanKumarVermaPortrait,
  "Dr. Pankaj Verma": drPankajVermaPortrait,
  "Dr. Lov Kumar": drLovKumarPortrait,
  "Prof. Manoj Kumar": profManojKumarPortrait,
  "Dr. Manjeet Singh": drManjeetSinghPortrait,
  "Dr. Hemant Kumar": drHemantKumarPortrait,
  "Dr. Robin Kalyan": drRobinKalyanPortrait,
  "Dr. Aijaz Mehdi Zaidi": drAijazMehdiZaidiPortrait,
  "Dr. Rohit Singh": drRohitSinghPortrait,
  "Dr. Kundan Kumar": drKundanKumarPortrait,
  "Dr. Bodile Roshan Mukindrao": drBodileRoshanMukindraoPortrait,
  "Dr. Kappala Vinod Kiran": drKappalaVinodKiranPortrait,
  "Dr. Pheiroijam Pooja": drPheiroijamPoojaPortrait,
  "Dr. Sachchidanand": drSachchidanandPortrait,
  "Dr. V. Narasimha Nayak": drVNarasimhaNayakPortrait,
  "Dr. Chandan Kumar Singh": drChandanKumarSinghPortrait,
  "Dr. Sukhwinder Singh": drSukhwinderSinghPortrait,
  "Dr. Naman Garg": drNamanGargPortrait,
  "Dr. Harimurgun": drHarimurgunPortrait,
  "Dr. Shatrughan Modi": drShatrughanModiPortrait,
  "Dr. Sahil": drSahilPortrait,
  "Dr. Gurpreet Kaur": drGurpreetKaurPortrait,
  "Dr. Tanu Wadhera": drTanuWadheraPortrait,
  "Dr. Mohit Kumar": drMohitKumarPortrait,
  "Prof. B. K. Kanaujia": profBKKanaujiaPortrait,
  "Prof. Rohit Mehra": profRohitMehraPortrait,
  "Prof. Anish Sachdeva": profAnishSachdevaPortrait,
  "Prof. Manish Gaur": profManishGaurPortrait,
  "Prof. Anil Kumar Tripathi": profAnilKumarTripathiPortrait,
  "Dr Mohit Dua": drMohitDuaPortrait,
  "Dr Mrityunjay Singh": drMrityunjaySinghPortrait,
};

const speakerPortraits: Record<string, string> = {
  "Prof. Sudeb Dasgupta": profSudebDasguptaPortrait,
  "Prof. Manish Gaur": profManishGaurPortrait,
  "Prof. Prerna Gaur": speakerPrernaGaurPortrait,
  "Mr. Preet Yadav": speakerPreetYadavPortrait,
  "Prof. Rajendra Singh": speakerRajendraSinghPortrait,
  "Prof. Manoj Saxsena": speakerManojSaxsenaPortrait,
  "Prof. Mukesh Kumar": speakerMukeshKumarPortrait,
  "Prof. Santosh Kumar Vishvakarma": speakerSantoshKumarVishvakarmaPortrait,
  "Prof. Bharmjeet": speakerBharmjeetPortrait,
  "Prof. Aditya Billore": speakerAdityaBillorePortrait,
  "Prof. Mufti Mahmud": speakerMuftiMahmudPortrait,
  "Prof. David Brown": speakerDavidBrownPortrait,
  "Prof. Ram Bilas Pachori": speakerRamBilasPachoriPortrait,
};

function getMemberInitials(name: string) {
  const baseName = name.split(",")[0].trim();
  const words = baseName.replace(/^(?:Prof\.|Dr\.?)\s+/i, "").trim().split(/\s+/);
  return `${words[0]?.[0] ?? ""}${words[words.length - 1]?.[0] ?? ""}`.toUpperCase();
}

function getCommitteeMemberPortrait(name: string) {
  const baseName = getCommitteeMemberBaseName(name);
  return verifiedCommitteePortraits[name] ?? verifiedCommitteePortraits[baseName];
}

function getCommitteeMemberBaseName(name: string) {
  return name.split(",")[0].trim();
}

function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <img
          alt="Main entrance gate of Dr. B. R. Ambedkar National Institute of Technology, Jalandhar"
          className="home-hero-background"
          fetchPriority="high"
          src={nitjGate}
        />
        <div className="home-hero-shade" aria-hidden="true" />
        <div className="home-hero-copy">
          <p className="eyebrow">2nd International Conference on</p>
          <h1 id="home-title">
            Intelligent Processing, Hardware, Electronics, and Radio Systems
            <span>(CIPHER-2028)</span>
          </h1>
        </div>
        <div className="hero-dates">
          <h2 id="hero-dates-heading">Important Dates <span>· Tentative</span></h2>
          <ol className="date-timeline">
            {milestones.map(({ name, date }, index) => (
              <li className={index === 0 ? "is-first" : ""} key={name}>
                <span className="timeline-date">{date}</span>
                <span className="timeline-dot" aria-hidden="true" />
                <span className="timeline-label">{name}</span>
              </li>
            ))}
          </ol>
          <p className="date-note">{conference.dateNote}</p>
        </div>
        <div className="hero-host">
          <img alt="NIT Jalandhar" className="hero-nitj-logo" src={nitjLogo} />
          <div>
            <p>Organised by</p>
            <strong>Dr. B. R. Ambedkar National Institute of Technology</strong>
            <span>Jalandhar, Punjab, India</span>
          </div>
          <Link to="/call-for-papers">Explore conference details <span aria-hidden="true">→</span></Link>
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
        <CampusPhoto />
        <div className="home-bottom-copy">
          <p className="eyebrow">Hosted at NIT Jalandhar</p>
          <h2>Ideas for next-generation intelligent systems.</h2>
          <p>{conference.venue}</p>
          <StatusNote>{conference.dateNote}</StatusNote>
          <Link className="text-link" to="/about">About the conference <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="home-committee section-block" aria-labelledby="home-committee-title">
        <div className="home-committee-inner">
          <div className="home-committee-heading">
            <h2 id="home-committee-title">Organizing Committee</h2>
          </div>
          {homepageOrganizingCommittee.map(({ role, members }, roleIndex) => {
            const headingId = `home-committee-role-${roleIndex}`;
            return (
              <>
                <section
                  aria-labelledby={headingId}
                  className="home-committee-group"
                  key={role}
                >
                  <h3 id={headingId}>{role}</h3>
                  <div className="home-committee-grid">
                    {members.map((name, memberIndex) => {
                      const portrait = getCommitteeMemberPortrait(name);
                      const baseName = getCommitteeMemberBaseName(name);
                      return (
                        <article
                          aria-label={name}
                          className="home-committee-card"
                          key={`${name}-${memberIndex}`}
                        >
                          {portrait ? (
                            <img
                              alt={`Portrait of ${baseName}`}
                              className={`home-committee-portrait home-committee-portrait-image${baseName === "Prof. Arun Khosla" ? " portrait-arun-khosla" : ""}${baseName === "Dr. Lov Kumar" ? " portrait-lov-kumar" : ""}`}
                              loading="lazy"
                              src={portrait}
                            />
                          ) : (
                            <div
                              aria-label={`Portrait placeholder for ${name}`}
                              className="home-committee-portrait"
                              role="img"
                            >
                              <span aria-hidden="true">{getMemberInitials(name)}</span>
                            </div>
                          )}
                          <div className="home-committee-details">
                            <h4>{baseName}</h4>
                            {name !== baseName && (
                              <small>{name.slice(baseName.length + 1).trim()}</small>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
                {role === "General Chair" && (
                  <section className="home-speakers" aria-labelledby="home-speakers-title">
                  <h3 id="home-speakers-title">Keynote Speakers</h3>
                  <div className="home-speakers-grid">
                    {homepageSpeakers.map((speaker, speakerIndex) => {
                      const portrait = speakerPortraits[speaker.name];
                      const words = speaker.name.replace(/^(?:Prof\.|Dr\.?|Mr\.?)\s+/i, "").trim().split(/\s+/);
                      const initials = `${words[0]?.[0] ?? ""}${words[words.length - 1]?.[0] ?? ""}`.toUpperCase();
                      return (
                        <article className="home-speaker-card" key={`${speaker.name}-${speakerIndex}`}>
                          {portrait ? (
                            <img
                              alt={`Portrait of ${speaker.name}`}
                              className="home-speaker-portrait"
                              loading="lazy"
                              src={portrait}
                            />
                          ) : (
                            <div
                              aria-label={`Portrait placeholder for ${speaker.name}`}
                              className="home-speaker-portrait home-speaker-placeholder"
                              role="img"
                            >
                              <span aria-hidden="true">{initials}</span>
                            </div>
                          )}
                          <div className="home-speaker-details">
                            <h4>{speaker.name}</h4>
                            <small>{speaker.affiliation}</small>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}
              </>
            );
          })}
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
  const proposalOverview =
    "The Second International Conference on “International Conference on Intelligent Processing, Hardware, Electronics, and Radio Systems (CIPHER-2028)” serves as a premier international forum for presenting state-of-the-art research, technological innovations, and emerging trends in intelligent processing, advanced hardware, electronics, and radio systems. The conference focuses on cutting-edge areas such as Artificial Intelligence and Machine Learning, VLSI and Semiconductor Technologies, Analog and Mixed-Signal Integrated Circuits, Advanced Communication Systems, RF and Microwave Engineering, Antenna Technologies, 5G/6G Communication, Embedded Systems, Internet of Things (IoT), and Cyber-Physical Systems. By bringing together experts from academia, research organizations, and industry across the globe, CIPHER-2028 aims to foster knowledge exchange, interdisciplinary collaboration, and technological innovation to address contemporary and future challenges in intelligent computing, electronic hardware, and next-generation communication systems.";
  const trackPhotos = [
    { src: track1Ai, alt: "Artificial intelligence, computing and emerging technology illustration" },
    { src: track2Vlsi, alt: "VLSI semiconductor and electronic circuit board illustration" },
    { src: track3Rf, alt: "Microwave, RF, antenna and circuit design illustration" },
    { src: track4Robotics, alt: "Robotics, embedded systems and intelligent automation illustration" },
    { src: track5Biomedical, alt: "Biomedical electronics and sustainable technology illustration" },
  ];

  return (
    <div className="cfp-page">
      <section className="cfp-overview" aria-labelledby="cfp-title">
        <div className="cfp-overview-copy">
          <h1 id="cfp-title">Call for Papers</h1>
          <p>{proposalOverview}</p>
        </div>
        <figure className="cfp-overview-photo">
          <img
            alt="Campus grounds and academic building at NIT Jalandhar"
            src={nitjCampus}
          />
          <figcaption>Dr. B. R. Ambedkar National Institute of Technology, Jalandhar</figcaption>
        </figure>
      </section>

      <section className="cfp-department" aria-labelledby="cfp-department-title">
        <h2 id="cfp-department-title">NIT Jalandhar ECE Department</h2>
        <div className="cfp-department-grid">
          <figure>
            <img
              alt="Electronics and Communication Engineering Department building at NIT Jalandhar"
              loading="lazy"
              src={nitjEceBuilding}
            />
            <figcaption>Department of Electronics and Communication Engineering</figcaption>
          </figure>
          <figure>
            <img
              alt="ECE department academic building and courtyard at NIT Jalandhar"
              loading="lazy"
              src={nitjEceDepartment}
            />
            <figcaption>Dr. B. R. Ambedkar National Institute of Technology, Jalandhar</figcaption>
          </figure>
        </div>
      </section>

      <section className="cfp-tracks" aria-label="Conference tracks and topics">
        {tracks.map((track, index) => (
          <article className={`cfp-track${index % 2 === 1 ? " is-reversed" : ""}`} key={track.title}>
            <h2>Track {String(index + 1).padStart(2, "0")}: {track.title}</h2>
            <div className="cfp-track-body">
              <div className="cfp-track-copy">
                <p className="cfp-track-chairs"><strong>Track Chairs:</strong> {track.chairs.join("; ")}</p>
                <h3>Topics</h3>
                <ul>
                  {track.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </div>
              <figure className="cfp-track-photo">
                <img
                  alt={trackPhotos[index]?.alt
                    ?? "Campus grounds and academic building at NIT Jalandhar"}
                  loading="lazy"
                  src={trackPhotos[index]?.src
                    ?? (index % 2 === 0 ? nitjCampus : nitjGate)}
                />
                <figcaption>{trackPhotos[index] ? `Track ${index + 1}` : "NIT Jalandhar campus"}</figcaption>
              </figure>
            </div>
          </article>
        ))}
      </section>
    </div>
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
    <div className="registration-page">
      <header className="registration-page-heading">
        <h1 id="fee-title">The registration fees for National/International Authors/Participants are as follows:</h1>
        <p>Proposed fees are tentative and require organizer confirmation.</p>
      </header>
      <div className="registration-table-scroll">
        <table className="registration-fee-table">
          <caption>Tentative registration fees listed in the conference proposal</caption>
          <thead>
            <tr className="fee-member-headings">
              <th aria-hidden="true"></th>
              <th aria-hidden="true"></th>
              <th id="member-ieee">IEEE Member</th>
              <th id="member-non-ieee">Non-IEEE Member</th>
              <th id="member-international-ieee">IEEE Member</th>
              <th id="member-international-non-ieee">Non-IEEE Member</th>
            </tr>
            <tr className="fee-region-headings">
              <th scope="col">Sr. No.</th>
              <th scope="col">Registration Type</th>
              <th headers="member-ieee" scope="col">National</th>
              <th headers="member-non-ieee" scope="col">National</th>
              <th headers="member-international-ieee" scope="col">International</th>
              <th headers="member-international-non-ieee" scope="col">International</th>
            </tr>
          </thead>
          <tbody>
            {registrationFees.map((fee, index) => (
              <tr key={fee.category}>
                <td className="fee-serial">{index + 1}</td>
                <th scope="row">{fee.category}</th>
                <td>{fee.indiaIEEE}</td>
                <td>{fee.indiaNonIEEE}</td>
                <td>{fee.internationalIEEE}</td>
                <td>{fee.internationalNonIEEE}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="registration-payment" aria-labelledby="payment-title">
        <h2 id="payment-title">Payment Details</h2>
        <p>Payment instructions and the registration portal will be added when confirmed by the organizers.</p>
      </section>

      <section className="registration-dates" aria-labelledby="registration-dates-title">
        <h2 id="registration-dates-title">Important Dates</h2>
        <ResponsiveTable
          caption="Tentative conference milestones"
          headers={["Milestone", "Proposed date", "Status"]}
          rows={milestones.map(({ name, date }) => [name, date, "Tentative"])}
        />
      </section>
    </div>
  );
}

function CommitteesPage() {
  return (
    <>
      <CommitteePageTitle
        title="Committees"
        description="Browse the proposed committees for CIPHER-2028."
      />
      <section className="section-block committee-disclosure">
        <StatusNote>
          Committee membership and roles are tentative as identified in the proposal.
        </StatusNote>
      </section>
      <section className="section-block committee-categories" aria-label="Committee sections">
        {[
          {
            title: "Advisory Committee",
            to: "/committees/advisory",
            description: "International and national advisory members.",
          },
          {
            title: "Organizing Committee",
            to: "/committees/organizing",
            description: "Proposed event leadership and organizing roles.",
          },
          {
            title: "Technical Program Committee",
            to: "/committees/technical",
            description: "The proposed technical program reviewer roster.",
          },
        ].map((item) => (
          <Card className="committee-category-card" key={item.to}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <Link className="card-link" to={item.to}>View committee list <span aria-hidden="true">→</span></Link>
          </Card>
        ))}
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

function AdvisoryCommitteePage() {
  return (
    <>
      <CommitteePageTitle
        title="Advisory Committee"
        description="Proposed international and national advisory members."
      />
      <section className="section-block committee-disclosure">
        <StatusNote>Advisory committee names and affiliations are tentative.</StatusNote>
      </section>
      <CommitteeRosterColumns
        panels={[
          { title: "International Advisory Committee", entries: rosters.internationalAdvisory },
          { title: "National Advisory Committee", entries: rosters.nationalAdvisory },
        ]}
      />
    </>
  );
}

function OrganizingCommitteePage() {
  return (
    <section className="section-block ece-faculties" aria-labelledby="ece-faculties-title">
      <h1 id="ece-faculties-title">NIT J ECE Department Faculties</h1>
      <ul>
        {eceFacultyNames.map((name) => <li key={name}>{name}</li>)}
      </ul>
    </section>
  );
}

function TechnicalProgramCommitteePage() {
  const midpoint = Math.ceil(rosters.technicalProgramCommittee.length / 2);

  return (
    <>
      <CommitteePageTitle
        title="Technical Program Committee"
        description="Proposed technical program committee roster."
      />
      <section className="section-block committee-disclosure">
        <StatusNote>Technical Program Committee names and affiliations are tentative.</StatusNote>
      </section>
      <CommitteeRosterColumns
        panels={[
          { title: "Technical Program Committee", entries: rosters.technicalProgramCommittee.slice(0, midpoint) },
          { title: "Technical Program Committee", entries: rosters.technicalProgramCommittee.slice(midpoint) },
        ]}
      />
    </>
  );
}

function CommitteePageTitle({ title, description }: { title: string; description: string }) {
  return (
    <header className="committee-page-title">
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

function CommitteeRosterColumns({ panels }: { panels: { title: string; entries: string[] }[] }) {
  return (
    <section className="section-block committee-roster-columns">
      {panels.map(({ title, entries }, panelIndex) => (
        <article className="committee-roster-card" key={`${title}-${panelIndex}`}>
          <h2>{title}</h2>
          <ul className="committee-member-list">
            {entries.map((entry, index) => (
              <CommitteeMember entry={entry} key={`${panelIndex}-${index}`} />
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

function CommitteeMember({ entry }: { entry: string }) {
  let separator = entry.indexOf(",");
  while (separator >= 0 && /\b[A-Z]\.$/.test(entry.slice(0, separator).trimEnd())) {
    separator = entry.indexOf(",", separator + 1);
  }
  const name = separator < 0 ? entry.trim() : entry.slice(0, separator).trim();
  const affiliation = separator < 0 ? "" : entry.slice(separator + 1).trim();

  return (
    <li>
      <strong>{name}</strong>
      {affiliation && `, ${affiliation}`}
    </li>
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
        <CampusPhoto />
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
          <CampusPhoto locationHref="https://www.google.com/maps/search/?api=1&query=Dr.+B.+R.+Ambedkar+National+Institute+of+Technology+Jalandhar" />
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
