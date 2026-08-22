import { apiClient } from "./client";
import type {
  RiskRequest,
  RiskResponse,
} from "../types/risk";
import {
  normalizeRisk,
  type ApiRiskResponse,
} from "../utils/risk";


// Get all risks
export const getRisks = async (
  category?: string,
  status?: string
): Promise<RiskResponse[]> => {

  const response = await apiClient.get<ApiRiskResponse[]>(
    "/risks",
    {
      params: {
        category,
        status,
      },
    }
  );

  return response.data.map(normalizeRisk);
};


// Get one risk by ID
export const getRiskById = async (
  riskId: number
): Promise<RiskResponse> => {

  const response = await apiClient.get<ApiRiskResponse>(
    `/risk/${riskId}`
  );

  return normalizeRisk(response.data);
};


// Create risk
export const createRisk = async (
  riskRequest: RiskRequest
): Promise<RiskResponse> => {

  const response = await apiClient.post<ApiRiskResponse>(
    "/risk",
    riskRequest
  );

  return normalizeRisk(response.data);
};


// Update risk
export const updateRisk = async (
  riskId: number,
  riskRequest: RiskRequest
): Promise<RiskResponse> => {

  const response = await apiClient.put<ApiRiskResponse>(
    `/risk/${riskId}`,
    riskRequest
  );

  return normalizeRisk(response.data);
};


// Delete risk
export const deleteRisk = async (
  riskId: number
): Promise<void> => {

  await apiClient.delete(`/risk/${riskId}`);
};