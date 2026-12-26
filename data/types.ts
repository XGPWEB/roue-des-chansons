export type Chanson = {
  artiste: string;
  titre: string;
  /** URL d'une photo, ou chemin dans /public (ex. "/photos/stromae.jpg"). Par défaut : photo de l'artiste sur Deezer */
  photo?: string;
  /** Lien YouTube de la version karaoké. Par défaut : vidéo trouvée par la recherche YouTube */
  karaoke?: string;
};

/** Playlist supplémentaire du site : visible par tout le monde, jamais modifiée depuis le navigateur */
export type PlaylistSite = { id: string; nom: string; lancement?: Chanson; chansons: Chanson[] };

export type RoueConfig = {
  /** Identifiant d'URL : /<slug> */
  slug: string;
  titre: string;
  /** Nom de la liste ci-dessous dans le menu ⚙ Animateur → Playlist */
  playlist: string;
  /** Chanson d'ouverture (menu ⚙ Animateur → « Jouer la chanson d'ouverture ») */
  lancement?: Chanson;
  /** Tranches de la roue (12 recommandées, 6 minimum) */
  chansons: Chanson[];
  /** Autres playlists du site, proposées dans le même menu (id unique, à ne plus changer ensuite) */
  playlists?: PlaylistSite[];
};
