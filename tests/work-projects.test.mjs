import test from "node:test";
import assert from "node:assert/strict";
import { selectedEngineeringProjects } from "../src/lib/data.ts";

test("selected projects retain CartDevKit and include only the four recent contributions", () => {
  assert.deepEqual(selectedEngineeringProjects.map(project => project.name), [
    "CartDevKit", "RubiMedik", "Keluma", "Platoon", "DuceCRM",
  ]);
  assert.equal(selectedEngineeringProjects[0].relationship, "Independent project");
  assert.equal(selectedEngineeringProjects[0].github, "https://github.com/gconnect/cartdev-kit");
  assert.equal(selectedEngineeringProjects[0].demo, "https://africlab.gitbook.io/cartdevkit/");
});

test("client and team work clearly credits contribution without exposing source code", () => {
  for (const project of selectedEngineeringProjects.slice(1)) {
    assert.equal(project.relationship, "Client/team contribution");
    assert.match(project.description, /^Contributed to /);
    assert.ok(project.role);
    assert.equal(project.year, "2026");
    assert.match(project.url, /^https:\/\//);
    assert.equal(project.github, undefined);
    assert.equal(project.demo, undefined);
  }
});
