import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const TOPSERVER_ENDPOINT = "https://api.top-serveurs.net/v1/servers/7MLCLNHNPVLVBP/players-ranking";
const WEBHOOK_URL = process.env.DISCORD_VOTE_WEBHOOK_URL;
const isDryRun = process.argv.includes("--dry-run");
const isForced = process.argv.includes("--force");

function parisDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  return Object.fromEntries(parts.map((part) => [part.type, part.value]));
}

function isPlayer(value) {
  return value && typeof value === "object" && typeof value.playername === "string" && typeof value.votes === "number";
}

async function fetchRanking() {
  const response = await fetch(TOPSERVER_ENDPOINT, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`TopServeur a répondu avec le statut ${response.status}.`);

  const data = await response.json();
  if (!data?.success || !Array.isArray(data.players) || !data.players.every(isPlayer)) {
    throw new Error("La réponse TopServeur est invalide.");
  }

  return [...data.players].sort((a, b) => b.votes - a.votes);
}

function buildPayload(players, date) {
  const totalVotes = players.reduce((sum, player) => sum + player.votes, 0);
  const podiumLabels = ["🥇", "🥈", "🥉"];
  const podium = players.slice(0, 3).map((player, index) =>
    `${podiumLabels[index]} **${player.playername}** — ${player.votes} vote${player.votes > 1 ? "s" : ""}`,
  );
  const topTen = players.slice(0, 10).map((player, index) =>
    `**${String(index + 1).padStart(2, "0")}.** ${player.playername} · **${player.votes}**`,
  );

  return {
    username: "WESTLINE · Votes",
    avatar_url: undefined,
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: "BILAN MENSUEL DES VOTES",
        description: "Le classement du mois est terminé. Merci à chaque membre ayant soutenu **WESTLINE** sur TopServeur.",
        color: 0xb866ff,
        thumbnail: { url: "attachment://westline-logo.png" },
        fields: [
          {
            name: "🏆 PODIUM DU MOIS",
            value: podium.length ? podium.join("\n") : "Aucun vote enregistré ce mois-ci.",
            inline: false,
          },
          {
            name: "📊 RÉCAPITULATIF",
            value: `**${players.length}** votant${players.length > 1 ? "s" : ""}\n**${totalVotes}** vote${totalVotes > 1 ? "s" : ""} au total`,
            inline: true,
          },
          {
            name: "👑 MEILLEUR VOTANT",
            value: players[0] ? `**${players[0].playername}**\n${players[0].votes} vote${players[0].votes > 1 ? "s" : ""}` : "Aucun",
            inline: true,
          },
          {
            name: "CLASSEMENT · TOP 10",
            value: topTen.length ? topTen.join("\n") : "Aucun joueur classé.",
            inline: false,
          },
        ],
        footer: { text: `WESTLINE · Rapport automatique du ${date.day}/${date.month}/${date.year}` },
        timestamp: new Date().toISOString(),
      },
    ],
  };
}

async function alreadySent(markerPath) {
  try {
    await access(markerPath);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const date = parisDateParts();
  if (date.day !== "30" && !isForced) {
    console.log(`Rapport ignoré : nous sommes le ${date.day}/${date.month}/${date.year}, pas le 30.`);
    return;
  }

  const stateDirectory = path.resolve(".local-state");
  const markerPath = path.join(stateDirectory, `vote-report-${date.year}-${date.month}.json`);
  if (!isDryRun && !isForced && await alreadySent(markerPath)) {
    console.log(`Rapport déjà envoyé pour ${date.month}/${date.year}.`);
    return;
  }

  const players = await fetchRanking();
  const payload = buildPayload(players, date);

  if (isDryRun) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  if (!WEBHOOK_URL) throw new Error("DISCORD_VOTE_WEBHOOK_URL est absent de .env.local.");

  const logoPath = path.resolve("public", "images", "logo-sans-fond.png");
  const logo = await readFile(logoPath);
  const form = new FormData();
  form.append("payload_json", JSON.stringify(payload));
  form.append("files[0]", new Blob([logo], { type: "image/png" }), "westline-logo.png");

  const response = await fetch(WEBHOOK_URL, { method: "POST", body: form });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Discord a répondu avec le statut ${response.status}: ${details.slice(0, 300)}`);
  }

  await mkdir(stateDirectory, { recursive: true });
  await writeFile(markerPath, JSON.stringify({ sentAt: new Date().toISOString(), players: players.length }, null, 2));
  console.log(`Rapport envoyé pour ${date.month}/${date.year} (${players.length} joueurs).`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
