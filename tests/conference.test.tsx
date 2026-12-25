import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "../src/App";
import rosters from "../src/data/proposal-rosters.json";
import { eceFacultyNames } from "../src/data/ece-faculty";
import { homepageOrganizingCommittee } from "../src/data/homepage-organizing-committee";
import {
  conference,
  homepageSpeakers,
  milestones,
  registrationFees,
  speakers,
  tracks,
} from "../src/data/conference";

afterEach(cleanup);

function renderRoute(initialEntry = "/") {
  return render(
    <FluentProvider theme={webLightTheme}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <AppRoutes />
      </MemoryRouter>
    </FluentProvider>,
  );
}

describe("CIPHER-2028 conference site", () => {
  it("renders the required primary navigation order and opens the mobile menu", async () => {
    const user = userEvent.setup();
    renderRoute();

    const navigation = screen.getByRole("navigation", { name: "Primary navigation" });
    expect(
      within(navigation).getAllByRole("link").map((link) => link.textContent),
    ).toEqual([
      "Home",
      "About",
      "Call for Papers",
      "Paper Submission",
      "Registration",
      "Previous Edition",
      "Contact",
    ]);

    const menuButton = screen.getByRole("button", { name: "Open navigation menu" });
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await user.click(within(navigation).getByRole("link", { name: "Paper Submission" }));
    expect(screen.getByRole("heading", { name: /submission details pending confirmation/i })).toBeInTheDocument();
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("opens the Committee dropdown and navigates to the selected committee list", async () => {
    const user = userEvent.setup();
    renderRoute();

    const committeeButton = screen.getByRole("button", { name: /committee/i });
    await user.click(committeeButton);
    expect(committeeButton).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("link", { name: "Advisory Committee" }));

    expect(screen.getByRole("heading", { name: "Advisory Committee" })).toBeInTheDocument();
    expect(screen.getByText("Prof. Mufti Mahmud")).toBeInTheDocument();
    expect(screen.getByText(/Professor, NTU UK/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "National Advisory Committee" })).toBeInTheDocument();
  });

  it("uses the supplied NIT Jalandhar photo in the hero and shows the proposed dates", () => {
    renderRoute();

    expect(
      screen.getByRole("img", {
        name: "Main entrance gate of Dr. B. R. Ambedkar National Institute of Technology, Jalandhar",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Important Dates · Tentative" })).toBeInTheDocument();
    expect(screen.queryByText(conference.theme)).not.toBeInTheDocument();
    for (const milestone of milestones) {
      expect(screen.getByText(milestone.date)).toBeInTheDocument();
    }
    expect(screen.getByRole("img", { name: "Campus grounds and academic building at NIT Jalandhar" })).toBeInTheDocument();
  });

  it("shows all proposed committee members in the bottom-of-home portrait gallery", () => {
    renderRoute();

    const gallery = screen.getByRole("region", { name: "Organizing Committee" });
    const expectedMemberCount = homepageOrganizingCommittee
      .reduce((count, role) => count + role.members.length, 0);

    expect(within(gallery).getAllByRole("article")).toHaveLength(expectedMemberCount + homepageSpeakers.length);
    expect(
      within(gallery).getAllByRole("heading", { level: 3 }).slice(0, 3).map((heading) => heading.textContent),
    ).toEqual(["Chief Patron", "Co-Patron", "Honorary Chair"]);
    expect(within(gallery).getByRole("heading", { name: "General Chair" })).toBeInTheDocument();
    expect(within(gallery).getByRole("heading", { name: "Contacts" })).toBeInTheDocument();
    expect(within(gallery).getByText("Dr. Tanu Wadhera")).toBeInTheDocument();
    expect(within(gallery).getByText("Dr. Amar nath")).toBeInTheDocument();
    expect(within(gallery).getByText("Director, NIT Jalandhar")).toBeInTheDocument();
    expect(within(gallery).getByText("MNNIT Allahabad")).toBeInTheDocument();
    for (const name of [
      "Prof. B. K. Kanaujia",
      "Prof. Rohit Mehra",
      "Prof. Anish Sachdeva",
      "Prof. Manish Gaur",
      "Prof. Sudeb Dasgupta",
    ]) {
      expect(within(gallery).getAllByRole("heading", { name }).length).toBeGreaterThan(0);
    }
    expect(within(gallery).getByRole("img", { name: "Portrait of Prof. R. K. Nagaria" })).toBeInTheDocument();
    expect(within(gallery).getByRole("img", { name: "Portrait of Prof. Arun Khosla" })).toBeInTheDocument();
    for (const name of [
      "Prof. Ashish Raman",
      "Dr. Ankur Kumar",
      "Dr. Amina Girdher",
      "Dr Sumon Modak",
      "Dr. Vandita Sharma",
      "Dr. Amar nath",
      "Dr. Tarun Chaudhary",
      "Prof. Arun Khosla",
      "Prof. B. S. Saini",
      "Prof. Mamta Khosla",
      "Dr. Neetu Sood",
      "Dr. Nitesh Kashyap",
      "Dr. Pawan Kumar Verma",
      "Dr. Manjeet Singh",
      "Dr. Hemant Kumar",
      "Dr. Robin Kalyan",
      "Dr. Aijaz Mehdi Zaidi",
      "Dr. Rohit Singh",
      "Dr. Kundan Kumar",
      "Dr. Bodile Roshan Mukindrao",
      "Dr. Kappala Vinod Kiran",
      "Dr. Pheiroijam Pooja",
      "Dr. Sachchidanand",
      "Dr. V. Narasimha Nayak",
      "Dr. Chandan Kumar Singh",
      "Dr. Sukhwinder Singh",
      "Dr. Naman Garg",
      "Dr. Harimurgun",
      "Dr. Shatrughan Modi",
      "Dr. Sahil",
      "Dr. Gurpreet Kaur",
      "Dr. Tanu Wadhera",
      "Dr. Mohit Kumar",
      "Prof. B. K. Kanaujia",
      "Prof. Rohit Mehra",
      "Prof. Anish Sachdeva",
      "Prof. Manish Gaur",
      "Prof. Sudeb Dasgupta",
    ]) {
      expect(within(gallery).getAllByRole("img", { name: `Portrait of ${name}` }).length).toBeGreaterThan(0);
    }
  });

  it("serves direct route entry and presents the submission portal placeholder without a fabricated URL", () => {
    renderRoute("/paper-submission");

    expect(screen.getByRole("heading", { name: /submission portal \/ details pending confirmation/i })).toBeInTheDocument();
    expect(screen.getByText("Portal link not yet provided")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /submission portal/i })).not.toBeInTheDocument();
  });

  it("shows all five tracks, proposal topics, chairs, and track images", () => {
    renderRoute("/call-for-papers");

    expect(screen.getByRole("heading", { name: "Call for Papers" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(tracks.length);
    for (const track of tracks) {
      expect(screen.getByRole("heading", { name: new RegExp(track.title) })).toBeInTheDocument();
      expect(screen.getByText(track.chairs.join("; "))).toBeInTheDocument();
      for (const topic of track.topics) {
        expect(screen.getByText(topic)).toBeInTheDocument();
      }
    }
    expect(screen.getAllByRole("img", { name: /NIT Jalandhar/ })).toHaveLength(3);
    expect(screen.getByRole("heading", { name: "NIT Jalandhar ECE Department" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Electronics and Communication Engineering Department building at NIT Jalandhar" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "ECE department academic building and courtyard at NIT Jalandhar" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Proposed Important Dates" })).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Artificial intelligence, computing and emerging technology illustration" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "VLSI semiconductor and electronic circuit board illustration" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Microwave, RF, antenna and circuit design illustration" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Robotics, embedded systems and intelligent automation illustration" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Biomedical electronics and sustainable technology illustration" })).toBeInTheDocument();
  });

  it("shows proposed organizing roles and tentative speakers", () => {
    renderRoute("/committees");

    expect(screen.getAllByRole("link", { name: /view committee list/i })).toHaveLength(3);
    expect(screen.getByRole("heading", { level: 2, name: "Organizing Committee" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tentative speaker list" })).toBeInTheDocument();
    for (const speaker of speakers) {
      expect(screen.getByText(speaker.name)).toBeInTheDocument();
    }
  });

  it("shows the supplied NITJ ECE faculty names and shared footer on the organizing page", () => {
    renderRoute("/committees/organizing");

    expect(screen.getByRole("heading", { name: "NIT J ECE Department Faculties" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(eceFacultyNames.length);
    for (const name of eceFacultyNames) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
    expect(screen.getAllByRole("link", { name: "ramana@nitj.ac.in" }).length).toBeGreaterThan(0);
  });

  it("shows the full technical program roster on its own page", () => {
    renderRoute("/committees/technical");

    expect(
      screen.getAllByRole("heading", { level: 2, name: "Technical Program Committee" }),
    ).toHaveLength(2);
    expect(screen.getAllByRole("listitem")).toHaveLength(rosters.technicalProgramCommittee.length);
    expect(screen.getByText("Dr. Tomohiro Hase")).toBeInTheDocument();
    expect(screen.getByText(/Ryukoku University, Seta, Japan/)).toBeInTheDocument();
    expect(screen.getByText("Dr. Sunil Kumar")).toBeInTheDocument();
  });

  it("shows proposal fees, dates, and tentative labels on registration", () => {
    renderRoute("/registration");

    expect(screen.getByRole("heading", { name: /registration fees for National\/International Authors\/Participants/i })).toBeInTheDocument();
    expect(screen.getByText("Proposed fees are tentative and require organizer confirmation.")).toBeInTheDocument();
    const feeTable = screen.getByRole("table", { name: "Tentative registration fees listed in the conference proposal" });
    expect(within(feeTable).getAllByRole("row")).toHaveLength(registrationFees.length + 2);
    expect(screen.getByRole("heading", { name: "Payment Details" })).toBeInTheDocument();
    expect(screen.getByText(/payment instructions and the registration portal will be added when confirmed/i)).toBeInTheDocument();
    expect(screen.getByText(/proposal spells the regular-registration month “Fab’28”/i)).toBeInTheDocument();
    for (const fee of registrationFees) {
      expect(screen.getByText(fee.category)).toBeInTheDocument();
      expect(screen.getByText(fee.indiaIEEE)).toBeInTheDocument();
      expect(screen.getByText(fee.internationalNonIEEE)).toBeInTheDocument();
    }
    for (const milestone of milestones) {
      expect(screen.getByText(milestone.date)).toBeInTheDocument();
    }
  });

  it("keeps historical metrics explicitly proposal-reported and links to the supplied proceedings", () => {
    renderRoute("/previous-edition");

    expect(screen.getByText(String(conference.firstEdition.submissions))).toBeInTheDocument();
    expect(screen.getByText(String(conference.firstEdition.acceptedAndPublished))).toBeInTheDocument();
    expect(screen.getAllByText(/proposal-reported/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /open first-edition proceedings/i })).toHaveAttribute(
      "href",
      conference.proceedingsUrl,
    );
  });

  it("shows only the proposal-confirmed contacts", () => {
    renderRoute("/contact");

    expect(screen.getByRole("heading", { name: "Address" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Email us at" })).toBeInTheDocument();
    for (const email of ["ramana@nitj.ac.in", "ankurkumar@nitj.ac.in"]) {
      expect(screen.getAllByRole("link", { name: email }).length).toBeGreaterThan(0);
    }
    expect(screen.getByText(/The Microsoft CMT service was used/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Conference contacts" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Campus grounds and academic building at NIT Jalandhar" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open NIT Jalandhar location on Google Maps" })).toHaveAttribute(
      "href",
      "https://www.google.com/maps/search/?api=1&query=Dr.+B.+R.+Ambedkar+National+Institute+of+Technology+Jalandhar",
    );
  });
});
