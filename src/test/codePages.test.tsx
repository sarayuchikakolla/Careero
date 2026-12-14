import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const { invoke, auth } = vi.hoisted(() => ({ invoke: vi.fn(), auth: { user: { id: "u1" }, isAdmin: false, signOut: () => undefined } }));

vi.mock("@/integrations/supabase/client", () => {
  const make = () => {
    const c: any = { select: () => c, eq: () => c, order: () => c, limit: () => c, insert: async () => ({ error: null }),
      then: (res: any) => Promise.resolve({ data: [], error: null }).then(res) };
    return c;
  };
  return { supabase: { from: () => make(), functions: { invoke } } };
});
vi.mock("@/contexts/AuthContext", () => ({ useAuth: () => auth })); // stable object, like the real provider
vi.mock("@monaco-editor/react", () => ({
  default: (p: any) => <textarea data-testid="editor" data-language={p.language} value={p.value} onChange={(e) => p.onChange(e.target.value)} />,
}));

import CodePractice from "@/pages/CodePractice";
import CodeWorkspace from "@/pages/CodeWorkspace";
import { PROBLEMS } from "@/lib/codingProblems";

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/practice" element={<CodePractice />} />
        <Route path="/practice/:id" element={<CodeWorkspace />} />
        <Route path="*" element={<div>not found page</div>} />
      </Routes>
    </MemoryRouter>,
  );

beforeEach(() => { invoke.mockReset(); localStorage.clear(); });

describe("CodePractice", () => {
  it("lists every problem and filters by search and difficulty", async () => {
    renderAt("/practice");
    expect(await screen.findByText(`Showing ${PROBLEMS.length} of ${PROBLEMS.length} problems`)).toBeTruthy();
    fireEvent.change(screen.getByPlaceholderText(/search problems/i), { target: { value: "two sum" } });
    expect(await screen.findByText(/Showing 1 of/)).toBeTruthy();
    fireEvent.change(screen.getByPlaceholderText(/search problems/i), { target: { value: "" } });
    fireEvent.change(screen.getByLabelText("Difficulty"), { target: { value: "Hard" } });
    const hard = PROBLEMS.filter((p) => p.difficulty === "Hard").length;
    expect(await screen.findByText(`Showing ${hard} of ${PROBLEMS.length} problems`)).toBeTruthy();
  });
});

describe("CodeWorkspace", () => {
  it("shows the statement, runs examples through the judge and shows the verdict", async () => {
    invoke.mockResolvedValue({
      data: { mode: "samples", language: "cpp", results: [
        { index: 0, hidden: false, status: "passed", passed: true, time_ms: 5, memory_kb: 1000 },
        { index: 1, hidden: false, status: "wrong_answer", passed: false, time_ms: 6, memory_kb: 1000, input: "3 6\n3 2 4", expected: "1 2", actual: "0 1" },
      ], summary: { passed: 1, total: 2, score: 50, solved: false } }, error: null,
    });
    renderAt("/practice/two-sum");
    expect(await screen.findByRole("heading", { name: "Two Sum" })).toBeTruthy();
    expect(screen.getByText("Input Format")).toBeTruthy();
    expect((screen.getByTestId("editor") as HTMLTextAreaElement).value).toContain("#include <bits/stdc++.h>");

    // running the untouched template is refused
    fireEvent.click(screen.getByRole("button", { name: /^Run$/ }));
    expect(invoke).not.toHaveBeenCalled();

    fireEvent.change(screen.getByTestId("editor"), { target: { value: "int main(){}" } });
    fireEvent.click(screen.getByRole("button", { name: /^Run$/ }));
    await waitFor(() => expect(invoke).toHaveBeenCalledTimes(1));
    expect(invoke.mock.calls[0][0]).toBe("run-code");
    expect(invoke.mock.calls[0][1].body).toMatchObject({ mode: "samples", problem_id: "two-sum", language: "cpp", code: "int main(){}" });
    expect((await screen.findAllByText("Wrong Answer")).length).toBeGreaterThanOrEqual(2); // headline + the failed example
    expect(screen.getByText("1 / 2 tests passed (examples only)")).toBeTruthy();
    expect(screen.getByText("Your output")).toBeTruthy();
  });

  it("keeps a separate draft per language and persists the chosen language", async () => {
    renderAt("/practice/two-sum");
    await screen.findByRole("heading", { name: "Two Sum" });
    fireEvent.change(screen.getByTestId("editor"), { target: { value: "// my cpp draft" } });
    fireEvent.change(screen.getByLabelText("Language"), { target: { value: "python" } });
    await waitFor(() => expect((screen.getByTestId("editor") as HTMLTextAreaElement).value).toContain("import sys"));
    expect(screen.getByTestId("editor").getAttribute("data-language")).toBe("python");
    expect(localStorage.getItem("careero:code-lang")).toBe("python");
    fireEvent.change(screen.getByLabelText("Language"), { target: { value: "cpp" } });
    await waitFor(() => expect((screen.getByTestId("editor") as HTMLTextAreaElement).value).toBe("// my cpp draft"));
  });

  it("shows a clear message when the runner is down", async () => {
    invoke.mockResolvedValue({ data: null, error: { message: "boom", context: { json: async () => ({ error: "The code runner is unreachable right now." }) } } });
    renderAt("/practice/factorial");
    await screen.findByRole("heading", { name: "Factorial" });
    fireEvent.change(screen.getByTestId("editor"), { target: { value: "x" } });
    fireEvent.click(screen.getByRole("button", { name: /Submit/ }));
    expect(await screen.findByText("The code runner is unreachable right now.")).toBeTruthy();
  });

  it("custom input runs and shows stdout", async () => {
    invoke.mockResolvedValue({ data: { mode: "custom", language: "cpp", status: "ok", description: "Accepted", stdout: "42\n", stderr: "", compile_output: "", time_ms: 3, memory_kb: 100 }, error: null });
    renderAt("/practice/factorial");
    await screen.findByRole("heading", { name: "Factorial" });
    fireEvent.change(screen.getByTestId("editor"), { target: { value: "x" } });
    fireEvent.click(screen.getByRole("button", { name: "Custom input" }));
    fireEvent.click(screen.getByRole("button", { name: /Run with this input/ }));
    expect(await screen.findByText("42")).toBeTruthy();
    expect(invoke.mock.calls[0][1].body).toMatchObject({ mode: "custom", stdin: "5" });
  });

  it("unknown problem id shows the not-found page", async () => {
    renderAt("/practice/does-not-exist");
    expect(await screen.findByText(/Page not found/i)).toBeTruthy();
  });
});
