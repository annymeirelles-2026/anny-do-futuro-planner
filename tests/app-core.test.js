"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { getPhase, defaultWeather, getStudyPlan, buildIcs } = require("../app-core.js");

test("cycle phases are configured only for the specified inclusive date ranges", () => {
  assert.equal(getPhase("2026-12-07").name, "Verão · Ovulatória");
  assert.equal(getPhase("2026-12-08").name, "Verão · Ovulatória");
  assert.equal(getPhase("2026-12-09").name, "Outono · Lútea");
  assert.equal(getPhase("2026-12-20").name, "Outono · Lútea");
  assert.equal(getPhase("2026-12-21").name, "Inverno · Menstrual");
  assert.equal(getPhase("2026-12-26").name, "Primavera · Folicular");
  assert.equal(getPhase("2027-01-02").name, "Primavera · Folicular");
  assert.equal(getPhase("2027-01-03"), null);
});

test("rain mode defaults only from December 7 through December 11", () => {
  assert.equal(defaultWeather("2026-12-06"), false);
  assert.equal(defaultWeather("2026-12-07"), true);
  assert.equal(defaultWeather("2026-12-11"), true);
  assert.equal(defaultWeather("2026-12-12"), false);
});

test("the weekly study roadmap gives all seven days practical private exercises", () => {
  const dates = ["2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13"];
  const plans = dates.map(getStudyPlan);
  assert.equal(new Set(plans.map((plan) => plan.subject)).size, 7);
  for (const plan of plans) {
    assert.ok(plan.title);
    assert.ok(plan.objective);
    assert.equal(plan.concepts.length, 3);
    assert.equal(plan.steps.length, 3);
    assert.ok(plan.deliverable);
    assert.ok(plan.links.length);
  }
  assert.match(plans[0].subject, /Webhook/);
  assert.match(plans[1].subject, /Gemini/);
  assert.match(plans[2].subject, /PostgreSQL/);
  assert.match(plans[3].subject, /handoff/i);
  assert.match(plans[4].subject, /Evolution API/);
  assert.match(plans[5].subject, /testes/);
  assert.match(plans[6].title, /sem abrir novas frentes/i);
  assert.equal(getStudyPlan("2026-12-07").subject, getStudyPlan("2026-12-14").subject);
});

test("calendar export escapes text, uses the selected date, and excludes events after 21:00", () => {
  const expectedStart = new Date("2026-12-07T11:00:00").toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const ics = buildIcs("2026-12-07", [
    { id: "lesson", start: "11:00", end: "12:00", title: "Estudo, n8n; teste", description: "Privado\nsem contatos" },
    { id: "late", start: "21:00", end: "21:30", title: "Não exportar", description: "" }
  ], new Date("2026-12-06T12:00:00Z"));
  assert.ok(ics.includes("DTSTART:" + expectedStart));
  assert.match(ics, /SUMMARY:Estudo\\, n8n\\; teste/);
  assert.match(ics, /DESCRIPTION:Privado\\nsem contatos/);
  assert.doesNotMatch(ics, /Não exportar/);
  assert.match(ics, /END:VCALENDAR\r\n$/);
});
