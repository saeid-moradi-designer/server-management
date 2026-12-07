import { execFile } from "node:child_process";

export function getNginxStatus(): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile("systemctl", ["is-active", "nginx"], (error, stdout) => {
      if (error && !stdout.trim()) {
        reject(error);
        return;
      }

      resolve(stdout.trim());
    });
  });
}
