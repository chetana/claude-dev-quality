// Hook UserPromptSubmit : verrouille la langue de la réponse sur celle du dernier prompt.
// Lit le JSON de Claude Code sur stdin (champ user_prompt) et renvoie un contexte
// injecté avant la réponse. Ne bloque jamais : toute erreur sort avec le code 0.

const FR = /\b(je|tu|il|elle|nous|vous|les|des|une|un|le|la|de|du|pour|avec|est|sont|que|qui|dans|pas|sur|mais|ou|et|au|aux|ce|cette|mon|ma|mes|ton|ton|comme|comment|pourquoi|est-ce|fais|faire|peux|veux|besoin|merci|bonjour|salut)\b/gi;
const EN = /\b(the|is|are|you|i|we|they|to|of|and|for|with|in|on|please|can|could|do|does|did|this|that|it|my|your|our|how|why|what|when|where|make|fix|add|check|run|need|want|thanks|hello|hi|go)\b/gi;

function detect(text) {
  const accents = /[àâçéèêëîïôùûüÿœ]/i.test(text);
  const fr = (text.match(FR) || []).length + (accents ? 2 : 0);
  const en = (text.match(EN) || []).length;
  if (fr > en) return "FR";
  if (en > fr) return "EN";
  return "AUTO";
}

try {
  let raw = "";
  for await (const chunk of process.stdin) raw += chunk;
  if (!raw.trim()) process.exit(0);
  const input = JSON.parse(raw);
  const prompt = String(input.user_prompt || input.prompt || "");
  const lang = detect(prompt);

  const instruction =
    lang === "EN"
      ? "LANGUAGE LOCK: the user's latest prompt is in ENGLISH. Reply in ENGLISH only — including verdicts, summaries and explanations — even if the code, specs, comments or teammates are in French. Keep identifiers, commands, paths and ticket numbers unchanged."
      : lang === "FR"
        ? "VERROUILLAGE LANGUE : le dernier prompt est en FRANÇAIS. Réponds uniquement en FRANÇAIS (y compris verdicts et résumés), même si le code ou les termes techniques sont en anglais. Garde identifiants, commandes, chemins et numéros de ticket inchangés."
        : "LANGUAGE LOCK: match the language of the user's latest readable message; default to ENGLISH if the prompt is mostly code or technical identifiers.";

  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "UserPromptSubmit",
        additionalContext: instruction,
      },
    }),
  );
} catch {
  process.exit(0);
}
