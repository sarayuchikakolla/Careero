import { describe, it, expect } from "vitest";
import { PROBLEMS, CATEGORIES, getProblem } from "@/lib/codingProblems";
import { PROBLEM_TESTS } from "../../supabase/functions/_shared/problemTests";
import { LANGUAGES, getLanguage } from "@/lib/codeLanguages";
import { LANGS } from "../../supabase/functions/_shared/judge";

describe("problem bank", () => {
  it("has plenty of problems with unique ids", () => {
    expect(PROBLEMS.length).toBeGreaterThanOrEqual(100);
    expect(new Set(PROBLEMS.map((p) => p.id)).size).toBe(PROBLEMS.length);
    expect(CATEGORIES.length).toBeGreaterThanOrEqual(10);
    expect(getProblem("two-sum")?.title).toBe("Two Sum");
  });

  PROBLEMS.forEach((p) => {
    it(`${p.id}: statement is complete and matches the server-side tests`, () => {
      expect(p.title.length).toBeGreaterThan(2);
      expect(p.description.length).toBeGreaterThan(20);
      expect(p.inputFormat).toBeTruthy();
      expect(p.outputFormat).toBeTruthy();
      expect(p.constraints.length).toBeGreaterThan(0);
      expect(p.examples.length).toBeGreaterThan(0);

      const srv = PROBLEM_TESTS[p.id];
      expect(srv, "server tests exist").toBeTruthy();
      expect(srv.tests.length).toBe(p.totalTests);
      const samples = srv.tests.filter((t) => t[2] === 1);
      const hidden = srv.tests.filter((t) => t[2] === 0);
      expect(samples.length).toBe(p.examples.length);
      expect(hidden.length).toBeGreaterThanOrEqual(3);
      samples.forEach((t, i) => {
        expect(p.examples[i].input).toBe(t[0].replace(/\n$/, ""));
        expect(p.examples[i].output).toBe(t[1]);
      });
      srv.tests.forEach((t) => expect(t[1].trim().length).toBeGreaterThan(0));
    });
  });

  it("never ships hidden test data to the browser bundle", () => {
    const hiddenInputs = Object.values(PROBLEM_TESTS).flatMap((s) => s.tests.filter((t) => t[2] === 0).map((t) => t[0]));
    expect(hiddenInputs.length).toBeGreaterThan(500);
    PROBLEMS.forEach((p) => expect(Object.keys(p)).not.toContain("tests"));
  });
});

describe("languages", () => {
  it("every editor language is known to the judge, and has a starter template", () => {
    expect(LANGUAGES.length).toBeGreaterThanOrEqual(15);
    LANGUAGES.forEach((l) => {
      expect(LANGS[l.id], l.id).toBeTruthy();
      expect(l.template.trim().length).toBeGreaterThan(10);
    });
    Object.keys(LANGS).forEach((k) => expect(LANGUAGES.some((l) => l.id === k), k).toBe(true));
    expect(getLanguage("nope").id).toBe(LANGUAGES[0].id);
  });
  it("Java starter uses class Main (required by the runner)", () => {
    expect(getLanguage("java").template).toContain("public class Main");
  });
});
