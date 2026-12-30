// Hook SessionStart (français simple) : injecte CLAUDE.md.template quand
// l'utilisateur a créé $CLAUDE_CONFIG_DIR/.dev-quality-always (défaut ~/.claude).
// Ne bloque jamais le démarrage : toute erreur sort avec le code 0.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

try {
  const claudeDir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude");
  const flagPath = path.join(claudeDir, ".dev-quality-always");
  if (!fs.existsSync(flagPath)) process.exit(0);

  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const templatePath = path.join(scriptDir, "..", "CLAUDE.md.template");
  if (!fs.existsSync(templatePath)) process.exit(0);

  const body = fs.readFileSync(templatePath, "utf8").trimEnd();
  process.stdout.write(
    "PACK DÉVELOPPEUR QUALITÉ ACTIF (permanent). Ces règles s'appliquent à chaque réponse. " +
      `Supprime ${flagPath} pour éteindre définitivement.\n\n${body}\n`,
  );
} catch {
  process.exit(0);
}
