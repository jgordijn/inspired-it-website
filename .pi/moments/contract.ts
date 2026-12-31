import { editor, method, obj, str, viewer } from "@earendil-works/pi-roam/v1";
import { messages } from "./messages.ts";
import { momentsPlugin } from "./plugin.ts";
export const MomentView = momentsPlugin.view("composer");
const text = str({ min: 1, max: 12000 });
export const MomentKind = momentsPlugin.thing("composer", {
	version: 1,
	make: { atLeast: editor },
	state: { site: str() },
	methods: {
		check: method(obj({ text }), str()),
		publish: method(obj({ text, image: str({ max: 1500000 }) }), str()),
	},
	ticks: {
		read: { label: messages.message("read"), gives: ["site"], atLeast: viewer },
		write: { label: messages.message("write"), gives: ["read", "check", "publish"], atLeast: editor },
	},
});
