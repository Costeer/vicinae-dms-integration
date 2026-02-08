import { runDmsCommand } from "./utils";

export default async function Command() {
	await runDmsCommand("dms ipc call inhibit toggle", "Toggling Keep Awake");
}
