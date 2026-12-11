"use client";

import {
  AlertCircle,
  BarChart3,
  Crown,
  LoaderCircle,
  RefreshCw,
  Search,
  Trophy,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { fetchVotingData, type TopServerPlayer } from "@/lib/topserver";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";

type RankingState =
  | { status: "loading"; players: [] }
  | { status: "success"; players: TopServerPlayer[] }
  | { status: "empty"; players: [] }
  | { status: "error"; players: []; message: string };

function getErrorMessage(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError"
    ? "Le classement met trop de temps à répondre."
    : "Le classement est momentanément indisponible.";
}

export function VoteRanking({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<RankingState>({ status: "loading", players: [] });
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    setState({ status: "loading", players: [] });
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);

    try {
      const players = await fetchVotingData(controller.signal);
      setState(players.length ? { status: "success", players } : { status: "empty", players: [] });
    } catch (error) {
      setState({ status: "error", players: [], message: getErrorMessage(error) });
    } finally {
      window.clearTimeout(timeout);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);

    fetchVotingData(controller.signal)
      .then((players) => {
        setState(players.length ? { status: "success", players } : { status: "empty", players: [] });
      })
      .catch((error: unknown) => {
        setState({ status: "error", players: [], message: getErrorMessage(error) });
      })
      .finally(() => window.clearTimeout(timeout));

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, []);

  const filteredPlayers = useMemo(() => {
    if (state.status !== "success") return [];
    const normalizedQuery = query.trim().toLocaleLowerCase("fr");
    if (!normalizedQuery) return state.players;
    return state.players.filter((player) => player.playername.toLocaleLowerCase("fr").includes(normalizedQuery));
  }, [query, state]);

  if (state.status === "loading") {
    return (
      <div className="ranking-state" role="status">
        <LoaderCircle className="spin" aria-hidden="true" />
        <p>Connexion au classement TopServeur…</p>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="ranking-state ranking-state--error" role="alert">
        <AlertCircle aria-hidden="true" />
        <p>{state.message}</p>
        <button type="button" onClick={() => void load()}>
          <RefreshCw aria-hidden="true" size={15} />
          Réessayer
        </button>
      </div>
    );
  }

  if (state.status === "empty") {
    return (
      <div className="ranking-state">
        <Trophy aria-hidden="true" />
        <p>Le classement ne contient encore aucun vote.</p>
      </div>
    );
  }

  const podium = state.players.slice(0, 3);
  const podiumOrder = [podium[1], podium[0], podium[2]].filter(Boolean);

  if (compact) {
    return (
      <div className="ranking ranking--compact">
        <div className="podium" aria-label="Podium des votes">
          {podiumOrder.map((player) => {
            const position = state.players.indexOf(player) + 1;
            const entranceOrder = position === 2 ? 0 : position === 1 ? 1 : 2;
            return (
              <SpotlightSurface
                key={`${player.playername}-${position}`}
                className={`podium__item podium__item--${position}`}
                style={{ "--podium-order": entranceOrder } as CSSProperties}
              >
                <span className="podium__position">{position}</span>
                <div className="podium__avatar" aria-hidden="true">{player.playername.slice(0, 1).toUpperCase()}</div>
                <h3>{player.playername}</h3>
                <p><CountUpNumber value={player.votes} /> {player.votes > 1 ? "votes" : "vote"}</p>
              </SpotlightSurface>
            );
          })}
        </div>
        <p className="ranking__source"><span aria-hidden="true" /> Données en direct · TopServeur</p>
      </div>
    );
  }

  const totalVotes = state.players.reduce((sum, player) => sum + player.votes, 0);
  const leader = state.players[0];

  return (
    <div className="vote-ranking">
      <div className="vote-ranking__stats" aria-label="Statistiques du classement">
        <div><BarChart3 aria-hidden="true" /><span>Total du mois</span><strong><CountUpNumber value={totalVotes} /> votes</strong></div>
        <div><Users aria-hidden="true" /><span>Joueurs classés</span><strong><CountUpNumber value={state.players.length} /></strong></div>
        <div><Crown aria-hidden="true" /><span>Leader actuel</span><strong>{leader.playername}</strong></div>
      </div>

      <div className="vote-ranking__layout">
        <aside className="vote-ranking__podium" aria-labelledby="podium-title">
          <div className="vote-ranking__podium-heading">
            <span>Top 3</span>
            <h3 id="podium-title">Le podium du mois</h3>
          </div>
          <ol>
            {podium.map((player, index) => {
              const position = index + 1;
              const share = totalVotes ? Math.round((player.votes / totalVotes) * 100) : 0;
              return (
                <li key={`${player.playername}-${position}`} className={`vote-ranking__podium-player vote-ranking__podium-player--${position}`}>
                  <span className="vote-ranking__medal">{String(position).padStart(2, "0")}</span>
                  <div className="vote-ranking__identity">
                    <span aria-hidden="true">{player.playername.slice(0, 1).toUpperCase()}</span>
                    <div><strong>{player.playername}</strong><small>{share}% des votes</small></div>
                  </div>
                  <strong className="vote-ranking__score"><CountUpNumber value={player.votes} /><small>votes</small></strong>
                </li>
              );
            })}
          </ol>
          <p><span aria-hidden="true" /> Actualisé depuis TopServeur</p>
        </aside>

        <section className="vote-ranking__directory" aria-labelledby="ranking-title">
          <header>
            <div>
              <span>Classement intégral</span>
              <h3 id="ranking-title">Tous les votants</h3>
            </div>
            <label className="vote-ranking__search">
              <Search aria-hidden="true" size={17} />
              <span className="sr-only">Rechercher un joueur</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un joueur"
              />
            </label>
          </header>

          <div className="vote-ranking__table" role="table" aria-label="Classement complet des votes">
            <div className="vote-ranking__table-head" role="row">
              <span role="columnheader">Rang</span>
              <span role="columnheader">Joueur</span>
              <span role="columnheader">Votes</span>
            </div>
            <ol>
              {filteredPlayers.map((player) => {
                const position = state.players.indexOf(player) + 1;
                return (
                  <li key={`${player.playername}-${position}`} role="row">
                    <span role="cell">#{String(position).padStart(2, "0")}</span>
                    <strong role="cell"><i aria-hidden="true">{player.playername.slice(0, 1).toUpperCase()}</i>{player.playername}</strong>
                    <span role="cell"><CountUpNumber value={player.votes} /> <small>{player.votes > 1 ? "votes" : "vote"}</small></span>
                  </li>
                );
              })}
            </ol>
            {filteredPlayers.length === 0 ? <p className="vote-ranking__no-result">Aucun joueur ne correspond à cette recherche.</p> : null}
          </div>
          <footer>{filteredPlayers.length} joueur{filteredPlayers.length > 1 ? "s" : ""} affiché{filteredPlayers.length > 1 ? "s" : ""} sur {state.players.length}</footer>
        </section>
      </div>
    </div>
  );
}
