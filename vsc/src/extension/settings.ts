/**
 * VS Code settings integration
 */

import { readSacConfigOverrides } from "$extension/config/settings";
import { isCompilerChannel, normalizeStringArray } from "$sac2c/invoke/options";
import { getDefaultSettings, type SacSettings } from "$settings";

export * from "$settings";

/**
 * Read compiler settings from VS Code configuration.
 * If a .sac-config file exists for document path, it can override per-project compiler settings.
 */
export function readRuntimeCompilerSettings(configurationSection = "sac", resourcePath?: string): SacSettings {
  const defaults = getDefaultSettings();
  // TODO: if we use `vscode` then we cannot use this in lsp-server, the server likely needs a full rewrite in, I prefer; Rust.
  // TODO: so for now we do a require here but a "shared" module might be a good idea later...
  const vscode = require("vscode") as typeof import("vscode");
  const config = vscode.workspace.getConfiguration(configurationSection);
  const sacConfig = resourcePath ? readSacConfigOverrides(resourcePath) : {};

  const channel = config.get<string>("compiler.channel");
  const backend = config.get<string>("compiler.executionBackend");

  return {
    ...defaults,
    compilerChannel: isCompilerChannel(channel) ? channel : defaults.compilerChannel,
    compilerPath: config.get<string>("compiler.path", defaults.compilerPath),
    fallbackToSystem: config.get<boolean>("compiler.fallbackToSystem", defaults.fallbackToSystem),
    executionBackend: backend === "local" || backend === "wsl" || backend === "docker" ? backend : defaults.executionBackend,
    wslDistribution: config.get<string>("compiler.wsl.distribution", defaults.wslDistribution),
    dockerImage: config.get<string>("compiler.docker.image", defaults.dockerImage),
    dockerRunArgs: normalizeStringArray(config.get<unknown>("compiler.docker.runArgs"), defaults.dockerRunArgs),
    messagingEnabled: config.get<boolean>("compiler.messaging.enabled", defaults.messagingEnabled),
    messagingArgs: normalizeStringArray(config.get<unknown>("compiler.messaging.args"), defaults.messagingArgs),
    compilerExtraArgs: normalizeStringArray(config.get<unknown>("compiler.extraArgs"), defaults.compilerExtraArgs),
    compilerOutputBase: sacConfig.compilerOutputBase ?? config.get<"file-name" | "a">("compiler.outputBase", defaults.compilerOutputBase),
  };
}
