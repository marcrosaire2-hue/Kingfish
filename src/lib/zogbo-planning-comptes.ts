/**
 * Comptes gérant Zogbo (équipe1 … équipe12) — simple registre de comptes,
 * sans contrôle d'horaire.
 *
 * Ancien planning (information) :
 * Actif à partir du 2026-09-01 (mardi) — fermeture tous les lundis.
 *
 * 1–6  = Matin 08h–16h (mardi → dimanche)
 * 7–12 = Soir  16h–00h (mardi → dimanche)
 */

/** Premier jour d’application du planning (mardi 1er septembre 2026). */
export const ZOGBO_PLANNING_START_ISO = "2026-09-01";


export type ZogboJourSlug =
  | "dimanche"
  | "lundi"
  | "mardi"
  | "mercredi"
  | "jeudi"
  | "vendredi"
  | "samedi";
export type ZogboPeriode = "matin" | "soir";

export type ZogboPlanningCompte = {
  /** Identifiant de connexion : equipe1 … equipe12 */
  username: string;
  /** Libellé affiché : Équipe 1 … Équipe 12 */
  name: string;
  numero: number;
  periode: ZogboPeriode;
  jourSlug: Exclude<ZogboJourSlug, "lundi">;
  /** Shift stocké en base (matin → jour, soir → soir). */
  shift: "jour" | "soir";
  horaire: string;
};

const JOURS_OUVERTS = [
  "mardi",
  "mercredi",
  "jeudi",
  "vendredi",
  "samedi",
  "dimanche",
] as const;

function buildComptes(): ZogboPlanningCompte[] {
  const out: ZogboPlanningCompte[] = [];
  let n = 1;
  for (const jourSlug of JOURS_OUVERTS) {
    out.push({
      numero: n,
      username: `equipe${n}`,
      name: `Équipe ${n}`,
      periode: "matin",
      jourSlug,
      shift: "jour",
      horaire: "08h00–16h00",
    });
    n += 1;
  }
  for (const jourSlug of JOURS_OUVERTS) {
    out.push({
      numero: n,
      username: `equipe${n}`,
      name: `Équipe ${n}`,
      periode: "soir",
      jourSlug,
      shift: "soir",
      horaire: "16h00–00h00",
    });
    n += 1;
  }
  return out;
}

export const ZOGBO_PLANNING_COMPTES: readonly ZogboPlanningCompte[] =
  buildComptes();

const BY_USERNAME = new Map(
  ZOGBO_PLANNING_COMPTES.map((c) => [c.username, c] as const),
);

export function findZogboPlanningCompte(
  username: string | null | undefined,
): ZogboPlanningCompte | null {
  if (!username?.trim()) return null;
  return BY_USERNAME.get(username.trim().toLowerCase()) ?? null;
}
