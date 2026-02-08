import { runDmsCommand } from "./utils";

export default async function Command() {
	await runDmsCommand("dms ipc call settings openWith displays", "Opening Display Settings");
}
