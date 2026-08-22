import { apiClient } from "./client";
import type {
  Mitigation,
  MitigationRequest,
} from "../types/mitigatation";

export const createMitigation = async (
  riskId: number,
  mitigationRequest: MitigationRequest
): Promise<Mitigation> => {

  const response = await apiClient.post<Mitigation>(
    `/${riskId}/mitigations`,
    mitigationRequest
  );

  return response.data;
};