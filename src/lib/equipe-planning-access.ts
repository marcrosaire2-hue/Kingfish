/**
 * Identification des comptes equipe (Zogbo + Gbégamey), utilisée pour
 * l'isolation des annulations entre équipes. Il n'y a plus aucune restriction
 * d'horaire ni de planning : un compte peut se connecter et vendre à toute heure.
 */
import { findZogboPlanningCompte } from "@/lib/zogbo-planning-comptes";
import { findGbegameyPlanningCompte } from "@/lib/gbegamey-planning-comptes";

export function isPlanningEquipeAccount(
  username: string | null | undefined,
): boolean {
  return Boolean(
    findZogboPlanningCompte(username) || findGbegameyPlanningCompte(username),
  );
}
