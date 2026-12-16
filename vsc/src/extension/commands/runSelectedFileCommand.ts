import * as vscode from "vscode";

import {
    cleanupGeneratedArtifacts,
    getGeneratedArtifactPaths,
    isSacFile,
    readRuntimeCompilerSettings,
    resolveWorkspaceRoot,
    runCompiledFileInTerminal,
    runSac2cWithRetry,
} from "$extension/commands/contextMenuHelpers";
import type { ExtensionCommand } from "$extension/commands/types";
import { Logger } from "$extension/logging";

const COMMAND_ID = "sac.runSelectedFile";

/**
 * Runs sac2c on selected file(s) and shows output in the output channel.
 */
async function runSelectedSacFiles(fileUris: vscode.Uri[]): Promise<void> {
  if (fileUris.length === 0) {
    vscode.window.showWarningMessage("No SaC files selected.");
    return;
  }

  const output = vscode.window.createOutputChannel("SaC Compiler - Context Menu");
  output.clear();
  output.show(true);

  output.appendLine(`Running sac2c for ${fileUris.length} file(s)...`);
  output.appendLine("");

  let successCount = 0;
  let failureCount = 0;

  for (const fileUri of fileUris) {
    const fsPath = fileUri.fsPath;
    const workspaceRoot = resolveWorkspaceRoot(fileUri);
    const settings = readRuntimeCompilerSettings("sac", fsPath);

    try {
      output.appendLine(`--- ${fsPath} ---`);
      const result = await runSac2cWithRetry(settings, workspaceRoot, fsPath, true, true);

      if (result.stdout.trim().length > 0) {
        output.appendLine(result.stdout);
      }

      if (result.stderr.trim().length > 0) {
        output.appendLine(result.stderr);
      }

      if (result.code === 0) {
        output.appendLine(`✓ Compiled successfully`);
        const cleanupPaths = getGeneratedArtifactPaths(settings, fsPath);
        const activeTerminal = vscode.window.activeTerminal ?? vscode.window.createTerminal({ name: "SaC Compiler" });
        runCompiledFileInTerminal(activeTerminal, settings, fsPath);
        output.appendLine(`  launched ${cleanupPaths[0]}`);
        successCount++;
      } else {
        await cleanupGeneratedArtifacts(settings, fsPath);
        output.appendLine(`✗ Exited with code ${result.code === null ? "unknown" : String(result.code)}`);
        failureCount++;
      }

      output.appendLine("");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      await cleanupGeneratedArtifacts(settings, fsPath);
      output.appendLine(`✗ Error: ${message}`);
      output.appendLine("");
      failureCount++;
    }
  }

  if (failureCount === 0) {
    vscode.window.showInformationMessage(`SaC: sac2c run completed for ${successCount} file(s).`);
  } else {
    vscode.window.showWarningMessage(`SaC: sac2c run completed with ${failureCount} failure(s). Check output for details.`);
  }
}

/**
 * Handler for the "Run Selected File" command.
 */
function handleRunSelectedFile(clicked?: vscode.Uri, selected?: vscode.Uri[]): Promise<void> {
  const fileUris = selected?.filter(isSacFile) || (clicked && isSacFile(clicked) ? [clicked] : []);
  return runSelectedSacFiles(fileUris);
}

/**
 * Command to run selected SaC files via context menu.
 */
export const runSelectedFileCommand: ExtensionCommand = {
  id: COMMAND_ID,
  register(): vscode.Disposable {
    return vscode.commands.registerCommand(COMMAND_ID, (clicked?: vscode.Uri, selected?: vscode.Uri[]) => {
      Logger.info(`[context-menu] ${COMMAND_ID} invoked`);
      return handleRunSelectedFile(clicked, selected);
    });
  },
};
