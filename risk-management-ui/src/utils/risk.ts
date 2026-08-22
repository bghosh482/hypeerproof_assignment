import type { RiskResponse } from "../types/risk";

export type ApiRiskResponse = Omit<RiskResponse, "riskId"> & {
  riskId?: number | string;
  id?: number | string;
  risk_id?: number | string;
};

export const normalizeRisk = (
  risk: ApiRiskResponse
): RiskResponse => {
  const rawRiskId = risk.riskId ?? risk.id ?? risk.risk_id;

  return {
    ...risk,
    riskId: Number(rawRiskId),
  } as RiskResponse;
};

export const sortRisksByResidualScore = (
  risks: RiskResponse[],
  direction: "asc" | "desc"
): RiskResponse[] => {
  return [...risks].sort((firstRisk, secondRisk) => {
    const difference = firstRisk.residualScore - secondRisk.residualScore;
    return direction === "asc" ? difference : -difference;
  });
};
