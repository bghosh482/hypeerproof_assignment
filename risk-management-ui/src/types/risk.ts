export type RiskCategory =
  | "OPERATIONAL"
  | "FINANCIAL"
  | "COMPLIANCE"
  | "SECURITY"
  | "STRATEGIC";

export type RiskStatus =
  | "OPEN"
  | "MITIGATING"
  | "CLOSED";

export type Severity =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL";

export interface RiskRequest {
  title: string;
  description: string;
  riskCategory: RiskCategory;
  owner: string;
  likelihood: number;
  impact: number;
  riskStatus: RiskStatus;
}

export interface RiskResponse {
  riskId: number;

  title: string;
  description: string;
  riskCategory: RiskCategory;
  owner: string;

  likelihood: number;
  impact: number;

  riskStatus: RiskStatus;

  inherentScore: number;
  inherentSeverity: Severity;

  residualScore: number;
  residualSeverity: Severity;

  mitigationCount: number;

  // ADD THIS
  mitigations: MitigationResponse[];

  createdAt: string;
  updatedAt: string;
}

export interface MitigationResponse {
  mitigationId: number;
  description: string;
  effectiveness: number;
  createdAt: string;
}