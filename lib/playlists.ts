import type { Chanson } from "@/data/types";

/* Playlists de l'animateur, enregistrées dans le navigateur (localStorage). */

export type Liste = { lancement?: Chanson; chansons: Chanson[] };
export type Playlist = Liste & { id: string; nom: string };
export type Stock = { active: string; playlists: Playlist[] };

export const MIN_CHANSONS = 3;
/** Identifiant de la liste du site (data/roues.ts) : toujours disponible, jamais modifiée */
export const SITE = "site";

/** Nettoie une chanson (champs vides retirés) */
export const propre = ({ artiste, titre, photo, karaoke }: Chanson): Chanson => ({
  artiste: artiste.trim(),
  titre: titre.trim(),
  ...(photo?.trim() ? { photo: photo.trim() } : {}),
  ...(karaoke?.trim() ? { karaoke: karaoke.trim() } : {}),
});

/** Vérifie une liste importée ou relue du navigateur */
export function listeValide(x: unknown): Liste | null {
  if (!x || typeof x !== "object") return null;
  const o = x as { chansons?: unknown; lancement?: unknown };
  if (!Array.isArray(o.chansons)) return null;
  const chansons = o.chansons
    .filter((c): c is Chanson => !!c && typeof c.artiste === "string" && typeof c.titre === "string")
    .map(propre);
  if (chansons.length < MIN_CHANSONS) return null;
  const l = o.lancement as Chanson | undefined;
  const lancement = l && typeof l.artiste === "string" && typeof l.titre === "string" && l.titre.trim() ? l : undefined;
  return { chansons, ...(lancement ? { lancement: propre(lancement) } : {}) };
}

const cle = (slug: string) => `roue:${slug}:playlists`;

const lire = (k: string): unknown => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? "null");
  } catch {
    return null;
  }
};

/** idsSite : playlists supplémentaires du site, qui peuvent aussi être la playlist active */
export function lireStock(slug: string, idsSite: string[] = []): Stock {
  const s = lire(cle(slug)) as { active?: unknown; playlists?: unknown } | null;
  if (s && Array.isArray(s.playlists)) {
    const playlists = s.playlists.flatMap((p): Playlist[] => {
      const l = listeValide(p);
      return l && typeof p.id === "string" && typeof p.nom === "string" ? [{ ...l, id: p.id, nom: p.nom }] : [];
    });
    const active = [...playlists.map((p) => p.id), ...idsSite].find((id) => id === s.active) ?? SITE;
    return { active, playlists };
  }
  // Avant les playlists, une seule liste modifiée était enregistrée : elle devient la première playlist
  const ancienne = listeValide(lire(`roue:${slug}:liste`));
  return ancienne
    ? { active: "ma-liste", playlists: [{ ...ancienne, id: "ma-liste", nom: "Ma liste" }] }
    : { active: SITE, playlists: [] };
}

/** false si le navigateur refuse l'enregistrement (navigation privée, stockage plein) */
export function ecrireStock(slug: string, s: Stock): boolean {
  try {
    localStorage.setItem(cle(slug), JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}
