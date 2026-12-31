import { momentsPlugin } from "./plugin.ts";

const labels = { kindTitle: "Moments", view: "Moment", read: "Open", write: "Schrijven" };
export const messages = momentsPlugin.messages({ en: labels, de: labels });
