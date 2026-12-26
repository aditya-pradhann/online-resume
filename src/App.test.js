import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "./App";
import resume from "./data/resume.json";

test("shows the Truminds promotion and energy project under one employer", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "Technical Lead" })).toBeInTheDocument();
  const history = screen.getByRole("region", { name: "Work experience" });
  const employer = within(history).getByRole("heading", {
    name: "Truminds Software Systems",
  });
  const job = within(employer.closest("article"));
  expect(job.getByText("Technical Lead").parentElement).toHaveTextContent("April 2026 - Present");
  expect(job.getByText("Senior Engineer").parentElement).toHaveTextContent("Aug 2021 - March 2026");
  const lead = job.getByRole("group", { name: "Technical Lead" });
  const engineer = job.getByRole("group", { name: "Senior Engineer" });
  expect(lead).toHaveTextContent(/Co-manage the development team/);
  expect(lead).toHaveTextContent(/technical design discussions/);
  expect(engineer).toHaveTextContent(/real-time chat/);
  expect(history).not.toHaveTextContent(/Luminous/i);
  expect(within(history).getAllByRole("article")).toHaveLength(4);
});

test("shows the summary, locations, skills and education from the shared résumé", () => {
  render(<App />);
  expect(screen.getByText(resume.summary)).toBeVisible();
  for (const job of resume.experience) {
    const article = screen.getByRole("heading", { name: job.company }).closest("article");
    expect(article).toHaveTextContent(job.location);
    for (const role of job.roles) {
      const group = within(article).getByRole("group", { name: role.position });
      expect(within(group).getAllByRole("listitem").map(item => item.textContent))
        .toEqual(role.highlights);
    }
  }
  expect(screen.getByRole("region", { name: "Skills" })).toHaveTextContent("macOS, Linux, Windows");
  expect(screen.getByRole("region", { name: "Education" })).toHaveTextContent(resume.education.school);
});

test("offers a direct PDF link and generates the download in the browser", async () => {
  render(<App />);
  const link = screen.getByRole("link", { name: "Download PDF" });
  expect(link).toHaveAttribute("href", "/static/" + resume.pdf.filename);
  expect(link).toHaveAttribute("download", resume.pdf.filename);

  const original = URL.createObjectURL;
  URL.createObjectURL = jest.fn(() => "blob:resume");
  const click = jest.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  try {
    fireEvent.click(link);
    await waitFor(() => expect(link).toHaveAttribute("aria-busy", "false"));
    expect(click).toHaveBeenCalledTimes(1);
    expect(URL.createObjectURL).toHaveBeenCalledWith(expect.objectContaining({
      type: "application/pdf",
    }));
  } finally {
    URL.createObjectURL = original;
    click.mockRestore();
  }
});

test("switches themes without changing the résumé", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
  expect(document.documentElement.dataset.theme).toBe("dark");
  fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
  expect(localStorage.getItem("resume-theme")).toBe("light");
  expect(screen.getByRole("heading", { name: resume.name })).toBeVisible();
});
