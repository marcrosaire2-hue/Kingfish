import { describe, expect, it } from "vitest";
import {
  findGbegameyPlanningCompte,
  GBEGAMEY_PLANNING_COMPTES,
} from "@/lib/gbegamey-planning-comptes";

describe("registre des comptes Gbégamey", () => {
  it("conserve 13 comptes : 1 nuit + 7 matin + 5 soir", () => {
    expect(GBEGAMEY_PLANNING_COMPTES).toHaveLength(13);
    expect(GBEGAMEY_PLANNING_COMPTES.filter((c) => c.periode === "nuit")).toHaveLength(1);
    expect(GBEGAMEY_PLANNING_COMPTES.filter((c) => c.periode === "matin")).toHaveLength(7);
    expect(GBEGAMEY_PLANNING_COMPTES.filter((c) => c.periode === "soir")).toHaveLength(5);
    expect(GBEGAMEY_PLANNING_COMPTES[0]?.username).toBe("equipe13");
    expect(GBEGAMEY_PLANNING_COMPTES.at(-1)?.username).toBe("equipe25");
  });

  it("reconnaît un compte equipe, et ignore les autres", () => {
    expect(findGbegameyPlanningCompte("EQUIPE13")?.username).toBe("equipe13");
    expect(findGbegameyPlanningCompte("gloria")).toBeNull();
    expect(findGbegameyPlanningCompte(undefined)).toBeNull();
  });
});
