import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";

test("Docket sees both unpublished files and preserves partial staging", () => {
  const cli = resolve(process.env.DOCKET_CLI);
  const cwd = mkdtempSync(join(tmpdir(), "docket-example-"));
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" });
  try {
    git("init", "-q");
    const file = join(cwd, "tracked.txt");
    writeFileSync(file, "original");
    git("add", "tracked.txt");
    git("-c", "user.name=Demo", "-c", "user.email=demo@example.org", "commit", "-qm", "Start fixture");
    writeFileSync(file, "staged");
    git("add", "tracked.txt");
    writeFileSync(file, "final");
    writeFileSync(join(cwd, "new.txt"), "untracked");
    const index = join(cwd, ".git/index");
    const before = readFileSync(index);
    const committed = git("diff", "--name-only", "HEAD...HEAD").trim();
    assert.equal(committed, "");
    const report = JSON.parse(execFileSync(process.execPath, [cli, "verify", "--json", "--base", "HEAD"], {
      cwd, encoding: "utf8",
    }));
    assert.equal(report.files_changed, 2);
    assert.deepEqual(readFileSync(index), before);
    assert.equal(git("show", ":tracked.txt"), "staged");
    assert.equal(readFileSync(file, "utf8"), "final");
  } finally {
    rmSync(cwd, { force: true, recursive: true });
  }
});
