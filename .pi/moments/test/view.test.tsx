import { it } from "node:test";
import { componentPage } from "@earendil-works/pi-roam/v1/testing/component";
import { MomentKind, MomentView } from "../contract.ts";

it("writes and previews a moment", async () => {
	const page = await componentPage({ as: "editor" });
	page.show(await page.make(MomentKind), MomentView);
	await page.user.type(await page.screen.findByRole("textbox"), "**Hallo**");
	await page.user.click(await page.screen.findByText("Voorbeeld"));
	await page.screen.findByText("Hallo");
});
