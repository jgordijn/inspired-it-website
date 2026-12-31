import assert from "node:assert/strict";
import { it } from "node:test";
import { prepend } from "../publish.ts";

it("keeps new moments above older ones", () => {
	const date = "2026-03-01";
	const first = prepend(date, "", "Old");
	assert.equal(prepend(date, first, "New"), '---\ndate: "2026-03-01"\n---\n\nNew\n\n---\n\nOld\n');
	assert.throws(() => prepend(date, "bad", "New"));
});

import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { publish } from "../publish.ts";

it("pushes to a temporary local remote and refuses a dirty checkout", async (t) => {
	const root = await mkdtemp(join(tmpdir(), "moment-"));
	t.after(() => rm(root, { recursive: true, force: true }));
	const cwd = join(root, "site");
	await mkdir(join(cwd, "content/moments"), { recursive: true });
	const git = (...args: string[]) => execFileSync("git", args, { cwd, encoding: "utf8" });
	git("init", "-q", "-b", "main");
	git("config", "user.name", "Test");
	git("config", "user.email", "test@example.org");
	git("config", "commit.gpgsign", "false");
	git("commit", "--allow-empty", "-m", "Initial");
	git("init", "-q", "--bare", "../remote");
	git("remote", "add", "origin", "../remote");
	git("push", "-q", "origin", "main");
	await publish(cwd, "First", "");
	await publish(cwd, "Second", "/9j/2Q==");
	assert.equal(git("rev-parse", "HEAD"), git("rev-parse", "origin/main"));
	assert.match(git("show", "HEAD", "--", "content"), /Second[\s\S]*!\[Moment\][\s\S]*First/);
	await writeFile(join(cwd, "draft"), "draft");
	await assert.rejects(publish(cwd, "Third", ""), /schone/);
});
