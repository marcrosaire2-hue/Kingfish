import { describe, expect, it } from "vitest";
import { isPlanningEquipeAccount } from "@/lib/equipe-planning-access";
import * as pos from "@/lib/pos-repo";
import * as vente from "@/lib/vente-repo";

// Plus aucune restriction d'horaire ni de planning : aucune garde de ce type
// ne doit réapparaître dans le code des ventes, de la connexion ou de la session.
describe("accès sans planning", () => {
  it("garde l'identification des comptes equipe (isolation des annulations)", () => {
    expect(isPlanningEquipeAccount("equipe1")).toBe(true);
    expect(isPlanningEquipeAccount("equipe13")).toBe(true);
    expect(isPlanningEquipeAccount("gloria")).toBe(false);
  });

  it("n'expose plus de garde de créneau", () => {
    const exposes = Object.keys({ ...pos, ...vente }).join(" ");
    expect(exposes).not.toMatch(/Planning|Creneau|Horaire/i);
  });
});
