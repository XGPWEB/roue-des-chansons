import type { RoueConfig } from "./types";

/**
 * Toutes les roues de l'application.
 * Pour en ajouter une : copier un bloc, changer le slug, puis git push.
 * Elle sera disponible sur /<slug>.
 */
export const roues: RoueConfig[] = [
  {
    slug: "chansons",
    titre: "La Roue des Chansons",
    playlist: "Vœux du personnel",
    lancement: { artiste: "Grégoire", titre: "Toi + Moi" },
    chansons: [
      { artiste: "Claude François", titre: "Alexandrie Alexandra" },
      { artiste: "Joe Dassin", titre: "On ira" },
      { artiste: "Gilbert Montagné", titre: "On va s'aimer" },
      { artiste: "Daniel Guichard", titre: "Mon vieux" },
      { artiste: "Louise Attaque", titre: "Je t'emmène au vent" },
      { artiste: "Francky Vincent", titre: "Fruit de la passion" },
      { artiste: "Céline Dion", titre: "J'irai où tu iras" },
      { artiste: "Lorie", titre: "Ta meilleure amie" },
      { artiste: "Stromae", titre: "Papaoutai" },
      { artiste: "Pigloo", titre: "Papa Pingouin" },
      { artiste: "Gims", titre: "Ciel" },
      { artiste: "Lagaf'", titre: "La Zoubida" },
    ],
    playlists: [
      {
        id: "soiree-famille",
        nom: "Soirée en famille",
        lancement: { artiste: "Michel Fugain", titre: "C'est la fête", karaoke: "https://youtu.be/cwRTb1-HR90" },
        chansons: [
          { artiste: "Charles Aznavour", titre: "Emmenez-moi", karaoke: "https://youtu.be/9ITRXv9ZZAs" },
          { artiste: "Soolking", titre: "Suavemente", karaoke: "https://youtu.be/CKP0k4i1_U4" },
          { artiste: "Zaz", titre: "Je veux", karaoke: "https://youtu.be/KtzTxHU45VY" },
          { artiste: "Khaled", titre: "Aïcha", karaoke: "https://youtu.be/Ez0IYiK_Rko" },
          { artiste: "K-Maro", titre: "Femme Like U", karaoke: "https://youtu.be/SC3BXHGcJCI" },
          { artiste: "Aya Nakamura", titre: "Djadja", karaoke: "https://youtu.be/kWxHWrammUs" },
          { artiste: "Tragédie", titre: "Hey Oh", karaoke: "https://youtu.be/po9P1OL_eF0" },
          { artiste: "Keblack", titre: "Bazardée", karaoke: "https://youtu.be/Vp6-KgyjRNU" },
          { artiste: "La Compagnie Créole", titre: "Bons baisers de Fort-de-France", karaoke: "https://youtu.be/M2gUPadl-H0" },
          { artiste: "Vegedream", titre: "Ramenez la coupe à la maison", karaoke: "https://youtu.be/rX9CkgaJaXI" },
          { artiste: "Yannick", titre: "Ces soirées-là", karaoke: "https://youtu.be/J7LZN4aeBr0" },
          { artiste: "RnBoi", titre: "Mon bébé", karaoke: "https://youtu.be/EMrO61nwHlE" },
          { artiste: "Joe Dassin", titre: "Les Champs-Élysées", karaoke: "https://youtu.be/DtrKz8eJW1Q" },
          { artiste: "Vitaa & Slimane", titre: "Ça va ça vient", karaoke: "https://youtu.be/AU5CjaGcT3Y" },
          { artiste: "Magic System", titre: "Premier gaou", karaoke: "https://youtu.be/aWglG-N5u-s" },
          { artiste: "Kendji Girac", titre: "Color Gitano", karaoke: "https://youtu.be/cd-2UUMdxVc" },
          { artiste: "Johnny Hallyday", titre: "Allumer le feu", karaoke: "https://youtu.be/hR0H2836NJ4" },
          { artiste: "Stromae", titre: "Alors on danse", karaoke: "https://youtu.be/LYsQyXmvU14" },
          { artiste: "France Gall", titre: "Ella, elle l'a", karaoke: "https://youtu.be/2IWRgRJEyZE" },
          { artiste: "Gims", titre: "Ninao", karaoke: "https://youtu.be/tm7Qy5AxdjM" },
          { artiste: "Hugues Aufray", titre: "Santiano", karaoke: "https://youtu.be/b8pLuQZVD8o" },
          { artiste: "Gims & La Mano 1.9", titre: "Parisienne", karaoke: "https://youtu.be/vpZTWUb7B_E" },
          { artiste: "Michel Fugain", titre: "Une belle histoire", karaoke: "https://youtu.be/DS5ZS88p1Oo" },
          { artiste: "Gims & Vianney", titre: "La même", karaoke: "https://youtu.be/cNZIXu4zEQk" },
          { artiste: "Michel Sardou", titre: "Les lacs du Connemara", karaoke: "https://youtu.be/iogSK7v4-Z8" },
          { artiste: "Gims", titre: "Bella", karaoke: "https://youtu.be/c9XB1Q_bdv0" },
          { artiste: "Larusso", titre: "Tu m'oublieras", karaoke: "https://youtu.be/87GFf0v_tkY" },
          { artiste: "Disiz & Theodora", titre: "Melodrama", karaoke: "https://youtu.be/LJ2Z1I-huBw" },
          { artiste: "Jean-Jacques Goldman", titre: "Quand la musique est bonne", karaoke: "https://youtu.be/cDH4ZaDA0vQ" },
          { artiste: "Mauvais Djo", titre: "Pilé", karaoke: "https://youtu.be/gO85YksOA4A" },
        ],
      },
    ],
  },
];

export function getRoue(slug: string) {
  return roues.find((r) => r.slug === slug);
}
