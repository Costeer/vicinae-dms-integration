import { runDmsCommand } from "./utils";

export default async function Command() {
	await runDmsCommand("dms ipc call night toggle", "Toggling Night Mode");
}
