import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { AddIcon, ErrorLine, type ThingViewProps, thingPage, useAction } from "@earendil-works/pi-roam/v1/web";
import MarkdownIt from "markdown-it";
import { useState } from "react";
import { MomentKind, MomentView } from "./contract.ts";
import { messages } from "./messages.ts";
import "./style.css";
export default defineFacet((_host, self) => {
	thingPage(self, MomentKind, {
		title: messages.message("kindTitle"),
		icon: AddIcon,
		views: [{ id: MomentView, title: messages.message("view"), area: "main", component: Composer, read: ["site"] }],
	});
	self.contribute(Translations, messages.translations);
});
const key = "inspired.moments.draft.v1";
const markdown = new MarkdownIt({ html: false, linkify: true, typographer: true });
async function jpeg(file: File) {
	const bitmap = await createImageBitmap(file);
	const canvas = document.createElement("canvas");
	const ratio = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
	canvas.width = Math.round(bitmap.width * ratio);
	canvas.height = Math.round(bitmap.height * ratio);
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error();
	ctx.fillStyle = "white";
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
	bitmap.close();
	const data = canvas.toDataURL("image/jpeg", 0.8).split(",")[1];
	if (!data || data.length > 1500000) throw new Error();
	return data;
}
function Composer({ held }: ThingViewProps<typeof MomentKind, ["site"]>) {
	const write = held.can.write;
	const action = useAction(held);
	const [text, setText] = useState("");
	const [image, setImage] = useState("");
	const [busy, setBusy] = useState(false);
	const [note, setNote] = useState("");
	const [suggestion, suggest] = useState("");
	const [preview, show] = useState(false);
	if (!write) return <p>Geen schrijfrechten.</p>;
	const locked = busy || action.pending;
	function edit(value: string) {
		setText(value);
		suggest("");
		setNote("");
	}
	async function attach(file: File) {
		setBusy(true);
		try {
			setImage(await jpeg(file));
			setNote("");
		} catch {
			setNote("Gebruik een kleinere PNG of JPEG.");
		} finally {
			setBusy(false);
		}
	}
	async function check() {
		if (!write) return;
		setNote("Claude controleert de tekst…");
		suggest("");
		const result = await action.run((ctx) => write.check({ text }, ctx));
		setNote("");
		if (result.kind === "done") {
			if (result.value === text.trim()) setNote("Geen correcties voorgesteld.");
			else suggest(result.value);
		}
	}
	async function publish() {
		if (!write || !window.confirm("Dit moment op inspired-it.nl publiceren via GitHub?")) return;
		setNote("Publiceren…");
		const result = await action.run((ctx) => write.publish({ text, image }, ctx));
		setNote("");
		if (result.kind === "done") {
			edit("");
			setImage("");
			show(false);
			setNote(result.value);
			try {
				if (localStorage.getItem(key) === JSON.stringify({ text, image })) localStorage.removeItem(key);
			} catch {}
		}
	}
	function draft(save: boolean) {
		try {
			if (save) {
				localStorage.setItem(key, JSON.stringify({ text, image }));
				setNote("Concept in deze browser opgeslagen.");
			} else {
				const data = localStorage.getItem(key);
				if (!data) {
					setNote("Geen lokaal concept.");
					return;
				}
				if ((text || image) && !window.confirm("Huidige invoer vervangen?")) return;
				const saved = JSON.parse(data);
				edit(saved.text);
				setImage(saved.image);
				show(false);
			}
		} catch {
			setNote("Browseropslag niet beschikbaar.");
		}
	}
	return (
		<section className="ii-moment">
			<small>{held.data.site} / moments</small>
			<h2>Nieuw moment</h2>
			<fieldset disabled={locked}>
				{preview ? (
					// biome-ignore lint/security/noDangerouslySetInnerHtml: markdown-it escapes raw HTML and validates URL schemes.
					<article dangerouslySetInnerHTML={{ __html: markdown.render(text) }} />
				) : (
					<textarea
						aria-label="Moment"
						maxLength={12000}
						placeholder="Wat wil je delen?"
						rows={8}
						value={text}
						onChange={(e) => edit(e.target.value)}
						onPaste={(e) => {
							const file = e.clipboardData.files[0];
							if (file?.type.startsWith("image/")) {
								e.preventDefault();
								void attach(file);
							}
						}}
					/>
				)}
				{image && (
					<>
						<img alt="Bijlage" src={`data:image/jpeg;base64,${image}`} />
						<button type="button" onClick={() => setImage("")}>
							Foto verwijderen
						</button>
					</>
				)}
				<div>
					<button type="button" onClick={() => show(!preview)}>
						{preview ? "Bewerken" : "Voorbeeld"}
					</button>
					<label>
						+ Foto
						<input
							hidden
							type="file"
							accept="image/*"
							onChange={(e) => {
								const file = e.target.files?.[0];
								if (file) void attach(file);
								e.target.value = "";
							}}
						/>
					</label>
					<button type="button" disabled={!text.trim()} onClick={check}>
						✦ Taalcheck
					</button>
				</div>
				<small>Markdown · Taalcheck stuurt alleen de tekst naar Claude.</small>
				{suggestion && (
					<aside>
						<strong>Voorstel</strong>
						<p>{suggestion}</p>
						<div>
							<button
								type="button"
								onClick={() => {
									edit(suggestion);
									show(false);
								}}
							>
								Overnemen
							</button>
							<button type="button" onClick={() => suggest("")}>
								Negeren
							</button>
						</div>
					</aside>
				)}
				<div>
					<button type="button" onClick={() => draft(false)}>
						Concept openen
					</button>
					<button type="button" disabled={!text && !image} onClick={() => draft(true)}>
						Lokaal opslaan
					</button>
					<button type="button" className="publish" disabled={!text.trim()} onClick={publish}>
						Publiceren
					</button>
				</div>
			</fieldset>
			<output>{note}</output>
			<ErrorLine text={action.error} />
		</section>
	);
}
