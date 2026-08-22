import { describe, expect, it } from "vitest";
import type { RiskResponse } from "../types/risk";
import {
  normalizeRisk,
  sortRisksByResidualScore,
  type ApiRiskResponse,
} from "./risk";

const makeRisk = (
  riskId: number,
  residualScore: number
): RiskResponse => ({
  riskId,
  title: `Risk ${riskId}`,
  description: "Test risk",
  riskCategory: "OPERATIONAL",
  owner: "Owner",
  likelihood: 3,
  impact: 3,
  riskStatus: "OPEN",
  inherentScore: 9,
  inherentSeverity: "HIGH",
  residualScore,
  residualSeverity: "MEDIUM",
  mitigationCount: 0,
  mitigations: [],
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-01-01T00:00:00Z",
});

describe("normalizeRisk", () => {
  it("converts a string riskId to a number", () => {
    const risk = normalizeRisk({
      ...makeRisk(7, 4),
      riskId: "7",
    } as ApiRiskResponse);

    expect(risk.riskId).toBe(7);
  });

  it("supports alternate backend ID field names", () => {
    const risk = normalizeRisk({
      ...makeRisk(12, 4),
      riskId: undefined,
      id: "12",
    });

    expect(risk.riskId).toBe(12);
  });

  it("does not silently turn a missing ID into a valid ID", () => {
    const risk = normalizeRisk({
      ...makeRisk(0, 4),
      riskId: undefined,
    });

    expect(Number.isNaN(risk.riskId)).toBe(true);
  });
});

describe("sortRisksByResidualScore", () => {
  const risks = [
    makeRisk(1, 4),
    makeRisk(2, 16),
    makeRisk(3, 9),
  ];

  it("sorts highest residual score first", () => {
    expect(sortRisksByResidualScore(risks, "desc").map((risk) => risk.riskId))
      .toEqual([2, 3, 1]);
  });

  it("sorts lowest residual score first", () => {
    expect(sortRisksByResidualScore(risks, "asc").map((risk) => risk.riskId))
      .toEqual([1, 3, 2]);
  });

  it("does not mutate the input list", () => {
    const originalOrder = risks.map((risk) => risk.riskId);

    sortRisksByResidualScore(risks, "desc");

    expect(risks.map((risk) => risk.riskId)).toEqual(originalOrder);
  });
});
