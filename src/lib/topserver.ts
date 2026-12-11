export const TOPSERVER_ENDPOINT =
  "https://api.top-serveurs.net/v1/servers/7MLCLNHNPVLVBP/players-ranking";

export interface TopServerPlayer {
  votes: number;
  playername: string;
}

export interface TopServerResponse {
  code: number;
  success: boolean;
  players: TopServerPlayer[];
}

function isPlayer(value: unknown): value is TopServerPlayer {
  if (!value || typeof value !== "object") return false;
  const player = value as Record<string, unknown>;
  return typeof player.votes === "number" && typeof player.playername === "string";
}

export function isTopServerResponse(value: unknown): value is TopServerResponse {
  if (!value || typeof value !== "object") return false;
  const response = value as Record<string, unknown>;
  return (
    typeof response.code === "number" &&
    typeof response.success === "boolean" &&
    Array.isArray(response.players) &&
    response.players.every(isPlayer)
  );
}

export async function fetchVotingData(signal?: AbortSignal): Promise<TopServerPlayer[]> {
  const response = await fetch(TOPSERVER_ENDPOINT, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`TopServeur a répondu avec le statut ${response.status}.`);

  const data: unknown = await response.json();
  if (!isTopServerResponse(data) || !data.success) {
    throw new Error("La réponse TopServeur est invalide.");
  }

  return [...data.players].sort((a, b) => b.votes - a.votes);
}
