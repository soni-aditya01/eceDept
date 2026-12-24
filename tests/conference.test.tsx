import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "../src/App";
import {
  conference,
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
      "Committees",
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

  it("serves direct route entry and presents the submission portal placeholder without a fabricated URL", () => {
    renderRoute("/paper-submission");

    expect(screen.getByRole("heading", { name: /submission portal \/ details pending confirmation/i })).toBeInTheDocument();
    expect(screen.getByText("Portal link not yet provided")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /submission portal/i })).not.toBeInTheDocument();
  });

  it("shows all five tracks, proposal topics, chairs, and tentative milestone disclosure", () => {
    renderRoute("/call-for-papers");

    expect(screen.getByRole("heading", { name: "Call for Papers" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(tracks.length);
    for (const track of tracks) {
      expect(screen.getByRole("heading", { name: track.title })).toBeInTheDocument();
      expect(screen.getByText(track.chairs.join("; "))).toBeInTheDocument();
      for (const topic of track.topics) {
        expect(screen.getByText(topic)).toBeInTheDocument();
      }
    }
    expect(screen.getByText("All milestones are tentative.")).toBeInTheDocument();
    expect(screen.getByText("31 October 2027")).toBeInTheDocument();
  });

  it("discloses that the full committee and speaker rosters are tentative", async () => {
    const user = userEvent.setup();
    renderRoute("/committees");

    expect(screen.getByText(/entire organizing committee, roles, affiliations, and committee rosters below are tentative/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tentative speaker list" })).toBeInTheDocument();
    expect(screen.getByText("Chief Patron")).toBeInTheDocument();
    expect(screen.getByText("Prof. B. K. Kanaujia (Director, NIT Jalandhar)")).toBeInTheDocument();
    for (const speaker of speakers) {
      expect(screen.getByText(speaker.name)).toBeInTheDocument();
    }
    expect(screen.getByText("Technical Program Committee (502)")).toBeInTheDocument();
    await user.click(screen.getByText("International Advisory Committee (30)"));
    expect(screen.getByText(/Prof\. Mufti Mahmud, Professor, NTU UK/)).toBeInTheDocument();
    await user.click(screen.getByText("Technical Program Committee (502)"));
    expect(screen.getByText("Dr. Tomohiro Hase,Ryukoku University, Seta, Japan")).toBeInTheDocument();
    expect(screen.getByText("Dr. Sunil Kumar, K. L. University")).toBeInTheDocument();
  });

  it("shows proposal fees, dates, and tentative labels on registration", () => {
    renderRoute("/registration");

    expect(screen.getByRole("heading", { name: "Proposed registration fees" })).toBeInTheDocument();
    expect(screen.getByText("All fee amounts are tentative and require organizer confirmation.")).toBeInTheDocument();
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

    expect(screen.getByRole("heading", { name: "Conference contacts" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "ramana@nitj.ac.in" })).toHaveAttribute("href", "mailto:ramana@nitj.ac.in");
    expect(screen.getByRole("link", { name: "ankurkumar@nitj.ac.in" })).toHaveAttribute("href", "mailto:ankurkumar@nitj.ac.in");
    expect(screen.getByText(/image pending verification/i)).toBeInTheDocument();
  });
});
