import { runDmsCommand } from "./utils";

export default async function Command() {
	await runDmsCommand("dms ipc call notepad open", "Opening Notes");
}
