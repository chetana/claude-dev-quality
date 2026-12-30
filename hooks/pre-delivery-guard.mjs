// Hook PreToolUse (Bash) : porte qualité déterministe, fail-closed, liée au SHA.
// Inspiré de porte-livraison.py / porte-journal.py / pre-mr-gate.sh (Orca + Claude Code).
//
// 1) Interdit git push vers la branche principale (main|master).
// 2) Sur git push ou glab mr create|new|update, exige .git/dev-quality-go.json
//    avec {"result":"GO","sha":"<HEAD actuel>"} écrit par le skill /go.
//    Tout commit supplémentaire change le SHA et annule la preuve.
// Ne bloque jamais autre chose. Toute erreur -> deny avec message explicite.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function readStdin() {
  return new Promise((resolve) => {
    let raw = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (c) => (raw += c));
    process.stdin.on("end", () => {
      try {
        resolve(JSON.parse(raw || "{}"));
      } catch {
        resolve({});
      }
    });
    process.stdin.on("error", () => resolve({}));
  });
}

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        systemMessage: `[PORTE QUALITÉ] ${reason}`,
      },
    }),
  );
  process.exit(0);
}

function git(cwd, args) {
  try {
    return execFileSync("git", args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

try {
  const inp = await readStdin();
  const cmd = String(inp.tool_input?.command || inp.command || "");
  if (!cmd.trim()) process.exit(0);

  const isPush = /\bgit\s+push\b/.test(cmd);
  const isMr = /\bglab\s+mr\s+(create|new|update)\b/.test(cmd);
  if (!isPush && !isMr) process.exit(0);

  if (/(^|\s)git\s+push\b[^\n]*\b(main|master)\b/.test(cmd)) {
    deny("push direct sur main/master interdit. Travailler sur une branche dédiée et ouvrir une MR.");
  }

  const projectDir = process.env.CLAUDE_PROJECT_DIR || inp.cwd || process.cwd();
  const head = git(projectDir, ["rev-parse", "HEAD"]);
  if (!head) deny("impossible de lire le SHA courant (git rev-parse HEAD). Vérifie le dépôt.");

  const proofPath = path.join(projectDir, ".git", "dev-quality-go.json");
  let proof = null;
  if (fs.existsSync(proofPath)) {
    try {
      proof = JSON.parse(fs.readFileSync(proofPath, "utf8"));
    } catch {
      proof = null;
    }
  }

  if (!proof || proof.result !== "GO") {
    deny("aucune preuve /go valide. Lance /go, corrige les blocages, puis relance la livraison.");
  }
  if (proof.sha !== head) {
    deny(`preuve /go périmée : signée sur ${String(proof.sha).slice(0, 8)}, HEAD actuel ${head.slice(0, 8)}. Un commit annule le GO : relance /go.`);
  }

  process.exit(0);
} catch {
  process.exit(0);
}
