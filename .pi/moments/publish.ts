import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
export function prepend(date: string, previous: string, text: string) {
	if (!text.trim()) throw new Error("Leeg moment.");
	const header = `---\ndate: "${date}"\n---\n`;
	if (previous && !previous.startsWith(header)) throw new Error("Onverwacht dagbestand. Controleer de metadata.");
	const rest = previous.slice(header.length).trimStart();
	return `${header}\n${text.trim()}\n${rest ? `\n---\n\n${rest}` : ""}`;
}
export async function publish(cwd: string, text: string, image: string) {
	const git = async (...args: string[]) =>
		(
			await run("git", args, { cwd, timeout: 30000, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } })
		).stdout.trim();
	if ((await git("branch", "--show-current")) !== "main" || (await git("status", "--porcelain")))
		throw new Error("Publiceren vereist een schone main-branch.");
	const head = await git("rev-parse", "HEAD");
	if ((await git("ls-remote", "origin", "refs/heads/main")).split(/\s/)[0] !== head)
		throw new Error("Synchroniseer main eerst.");
	const date = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Amsterdam" }).format(new Date());
	const file = `content/moments/${date}.md`,
		path = join(cwd, file),
		id = randomUUID();
	const previous = await readFile(path, "utf8").catch((e) => {
		if (e.code === "ENOENT") return "";
		throw e;
	});
	const photo = `public/images/moments/${date}-${id}.jpg`;
	const content = prepend(date, previous, text + (image ? `\n\n![Moment](${photo.slice(6)})` : ""));
	const files = [file];
	const tmp = `${path}.${id}`;
	let replaced = false;
	try {
		if (image) {
			const bytes = Buffer.from(image, "base64");
			if (bytes.readUInt16BE() !== 0xffd8) throw new Error("Ongeldige foto.");
			await mkdir(join(cwd, "public/images/moments"), { recursive: true });
			await writeFile(join(cwd, photo), bytes, { flag: "wx" });
			files.push(photo);
		}
		await writeFile(tmp, content, { flag: "wx" });
		await rename(tmp, path);
		replaced = true;
		await git("add", "--", ...files);
		await git("commit", "--only", "-m", `Moment ${date}`, "--", ...files);
	} catch (error) {
		await rm(tmp, { force: true });
		if ((await git("rev-parse", "HEAD")) === head) {
			if (replaced) {
				await git("reset", "--quiet", "HEAD", "--", ...files);
				if (previous) await writeFile(path, previous);
				else await rm(path);
			}
			if (files.includes(photo)) await rm(join(cwd, photo), { force: true });
		}
		throw error;
	}
	const commit = await git("rev-parse", "HEAD");
	try {
		await git("push", "origin", `${commit}:refs/heads/main`);
	} catch {
		return `Lokaal vastgelegd (${commit.slice(0, 8)}). Push mislukt. Controleer Git en push handmatig, niet opnieuw publiceren.`;
	}
	return "Naar main gepusht. GitHub Actions verzorgt de publicatie.";
}
