import { exec } from "node:child_process";
import { closeMainWindow, showToast, Toast } from "@vicinae/api";

export async function runDmsCommand(command: string, successMessage?: string) {
	// Close the launcher window immediately
	await closeMainWindow();

	exec(command, (error, stdout, stderr) => {
		if (error) {
			console.error(`Error executing command: ${command}`, error);
			showToast({
				style: Toast.Style.Failure,
				title: "Failed to execute command",
				message: error.message,
			});
			return;
		}

		if (successMessage) {
			showToast({
				style: Toast.Style.Success,
				title: successMessage,
			});
		}
	});
}
