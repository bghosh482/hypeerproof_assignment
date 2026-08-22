export interface Mitigation {
  mitigationId: number;
  description: string;
  effectiveness: number;
  createdAt: string;
}

export interface MitigationRequest {
  description: string;
  effectiveness: number;
}