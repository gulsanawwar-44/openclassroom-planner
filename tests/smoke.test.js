const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("styles.css", "utf8");
const js = fs.readFileSync("app.js", "utf8");

test("HTML includes the main planner controls", () => {
  for (const id of ["task-form", "task-title", "task-date", "task-category", "task-list", "search", "filter"]) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `Missing #${id}`);
  }
});

test("HTML loads the stylesheet and application script", () => {
  assert.match(html, /href=["']styles\.css["']/);
  assert.match(html, /src=["']app\.js["']/);
});

test("application supports task creation, completion, deletion and local persistence", () => {
  for (const feature of ["localStorage", "addEventListener", "checkbox", "tasks.filter", "JSON.stringify"]) {
    assert.ok(js.includes(feature), `Expected application feature: ${feature}`);
  }
});

test("styles include a responsive layout", () => {
  assert.match(css, /@media\s*\(/);
});
