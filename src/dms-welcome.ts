import { runDmsCommand } from "./utils";

export default async function Command() {
	await runDmsCommand("dms ipc call welcome open", "Opening Welcome Screen");
}
