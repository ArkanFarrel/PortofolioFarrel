import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { projects } from "@/data/projects";
import { en } from "@/i18n/dictionaries/en";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ProjectNav } from "@/components/projects/project-nav";
import { ContactForm } from "@/components/sections/contact/contact-form";

const pushMock = vi.fn();
const setThemeMock = vi.fn();
let currentTheme = "light";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/projects/flowerp-ai",
  useRouter: () => ({
    push: pushMock,
  }),
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({
    theme: currentTheme,
    setTheme: setThemeMock,
  }),
}));

describe("UI and interactive components", () => {
  beforeEach(() => {
    pushMock.mockReset();
    setThemeMock.mockReset();
    currentTheme = "light";
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("cycles ThemeToggle modes with accessible labels", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle labels={en.theme} />);

    const button = screen.getByRole("button", {
      name: /Change color theme\. Current mode: Light/i,
    });
    await user.click(button);
    expect(setThemeMock).toHaveBeenCalledWith("dark");
  });

  it("renders LanguageSwitcher with hreflang attributes and preserves hash on switch", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/en/projects/flowerp-ai#architecture");

    render(
      <LanguageSwitcher
        currentLocale="en"
        labels={{
          groupAriaLabel: en.language.groupAriaLabel,
          switchToEn: en.language.switchToEn,
          switchToId: en.language.switchToId,
        }}
      />,
    );

    const enLink = screen.getByRole("link", {
      name: en.language.switchToEn,
    });
    const idLink = screen.getByRole("link", {
      name: en.language.switchToId,
    });

    expect(enLink).toHaveAttribute("aria-current", "page");
    expect(idLink).toHaveAttribute("href", "/id/projects/flowerp-ai");
    expect(idLink).toHaveAttribute("hreflang", "id");

    await user.click(idLink);
    expect(pushMock).toHaveBeenCalledWith("/id/projects/flowerp-ai#architecture");
  });

  it("renders wrap-around ProjectNav links correctly", () => {
    render(
      <ProjectNav
        previous={projects[3]}
        next={projects[1]}
        lang="en"
        dict={en}
      />,
    );

    expect(
      screen.getByRole("link", { name: /Booking Lapangan Olahraga/i }),
    ).toHaveAttribute("href", "/en/projects/booking-lapangan-olahraga");
    expect(
      screen.getByRole("link", { name: /NEXUS AI LABS/i }),
    ).toHaveAttribute("href", "/en/projects/nexus-ai-labs");
  });

  it("validates empty ContactForm fields and handles success & 429 states", async () => {
    const user = userEvent.setup();
    render(<ContactForm lang="en" labels={en.contact.form} />);

    await user.click(
      screen.getByRole("button", { name: en.contact.form.submitCta }),
    );

    expect(
      await screen.findByText(en.contact.form.validation.nameRequired),
    ).toBeInTheDocument();
    expect(
      screen.getByText(en.contact.form.validation.emailInvalid),
    ).toBeInTheDocument();

    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), { status: 200 }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: false, code: "rate_limited" }), {
          status: 429,
        }),
      );

    await user.type(screen.getByLabelText(en.contact.form.nameLabel), "Sari");
    await user.type(
      screen.getByLabelText(en.contact.form.emailLabel),
      "sari@startup.id",
    );
    await user.type(
      screen.getByLabelText(en.contact.form.subjectLabel),
      "Engineering inquiry",
    );
    await user.type(
      screen.getByLabelText(en.contact.form.messageLabel),
      "Looking to collaborate on a Next.js product build.",
    );

    await user.click(
      screen.getByRole("button", { name: en.contact.form.submitCta }),
    );

    await waitFor(() => {
      expect(
        screen.getByText(en.contact.form.successTitle),
      ).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    await user.type(screen.getByLabelText(en.contact.form.nameLabel), "Sari");
    await user.type(
      screen.getByLabelText(en.contact.form.emailLabel),
      "sari@startup.id",
    );
    await user.type(
      screen.getByLabelText(en.contact.form.subjectLabel),
      "Follow up",
    );
    await user.type(
      screen.getByLabelText(en.contact.form.messageLabel),
      "Checking rate limit feedback behavior cleanly.",
    );
    await user.click(
      screen.getByRole("button", { name: en.contact.form.submitCta }),
    );

    await waitFor(() => {
      expect(
        screen.getByText(en.contact.form.errorRateLimit),
      ).toBeInTheDocument();
    });
  });
});
