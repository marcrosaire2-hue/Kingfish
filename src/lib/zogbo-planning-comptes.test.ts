import { describe, expect, it } from "vitest";
import {
  findZogboPlanningCompte,
  ZOGBO_PLANNING_COMPTES,
} from "@/lib/zogbo-planning-comptes";

describe("registre des 12 comptes Zogbo", () => {
  it("expose exactement equipe1 … equipe12 (6 matin + 6 soir)", () => {
    expect(ZOGBO_PLANNING_COMPTES).toHaveLength(12);
    expect(ZOGBO_PLANNING_COMPTES.map((c) => c.username)).toEqual(
      Array.from({ length: 12 }, (_, i) => `equipe${i + 1}`),
    );
    expect(ZOGBO_PLANNING_COMPTES.filter((c) => c.periode === "matin")).toHaveLength(6);
    expect(ZOGBO_PLANNING_COMPTES.filter((c) => c.periode === "soir")).toHaveLength(6);
    expect(ZOGBO_PLANNING_COMPTES[0]).toMatchObject({
      username: "equipe1",
      name: "Équipe 1",
      periode: "matin",
      jourSlug: "mardi",
    });
    expect(ZOGBO_PLANNING_COMPTES[11]).toMatchObject({
      username: "equipe12",
      name: "Équipe 12",
      periode: "soir",
      jourSlug: "dimanche",
    });
  });

  it("reconnaît un compte equipe, et ignore les autres", () => {
    expect(findZogboPlanningCompte("EQUIPE1")?.username).toBe("equipe1");
    expect(findZogboPlanningCompte("marc")).toBeNull();
    expect(findZogboPlanningCompte(null)).toBeNull();
  });
});
