/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import fs from "node:fs";
import path from "node:path";
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

/**
 * Ambiente na nuvem (Claude Code): o download do Chrome do Remotion
 * (remotion.media) pode estar bloqueado. Se existir o Chrome Headless Shell
 * pré-instalado pelo Playwright em /opt/pw-browsers, usamos esse.
 * Noutros computadores isto é ignorado e o Remotion descarrega o seu próprio.
 */
const pwDir = "/opt/pw-browsers";
if (fs.existsSync(pwDir)) {
  const shellDir = fs
    .readdirSync(pwDir)
    .filter((d) => d.startsWith("chromium_headless_shell-"))
    .sort()
    .pop();
  if (shellDir) {
    const exe = path.join(pwDir, shellDir, "chrome-headless-shell-linux64", "chrome-headless-shell");
    if (fs.existsSync(exe)) {
      Config.setBrowserExecutable(exe);
    }
  }
}
