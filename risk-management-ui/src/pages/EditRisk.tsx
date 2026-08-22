import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import RiskForm from "../components/RiskForm";
import { getRiskById, updateRisk } from "../api/riskApi";

import type {
  RiskRequest,
  RiskResponse,
} from "../types/risk";

function EditRisk() {

  const { riskId } = useParams();
  const navigate = useNavigate();

  const [risk, setRisk] = useState<RiskResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadRisk = async () => {
      const parsedRiskId = Number(riskId);

      if (!Number.isInteger(parsedRiskId) || parsedRiskId <= 0) {
        setError("A valid risk ID is required.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const data = await getRiskById(parsedRiskId);
        setRisk(data);
      } catch (error) {
        console.error("Failed to load risk", error);
        setError("Failed to load risk.");
      } finally {
        setLoading(false);
      }
    };

    loadRisk();
  }, [riskId]);

  const handleUpdate = async (
    riskRequest: RiskRequest
  ) => {

    const parsedRiskId = Number(riskId);

    if (!Number.isInteger(parsedRiskId) || parsedRiskId <= 0) {
      return;
    }

    try {

      setError(null);

      await updateRisk(
        parsedRiskId,
        riskRequest
      );

      navigate(`/risks/${riskId}`);

    } catch (error) {

      console.error("Failed to update risk", error);

      setError("Failed to update risk. Please try again.");
    }
  };

  if (loading) {
    return <div>Loading risk...</div>;
  }

  if (error && !risk) {
    return <div>{error}</div>;
  }

  if (!risk) {
    return <div>Risk not found.</div>;
  }

  const initialData: RiskRequest = {
    title: risk.title,
    description: risk.description,
    riskCategory: risk.riskCategory,
    owner: risk.owner,
    likelihood: risk.likelihood,
    impact: risk.impact,
    riskStatus: risk.riskStatus,
  };

  return (
    <div>

      <h1>Edit Risk</h1>

      <p>
        Update risk information.
      </p>

      {error && (
        <p>
          {error}
        </p>
      )}

      <RiskForm
        key={risk.riskId}
        initialData={initialData}
        onSubmit={handleUpdate}
        submitLabel="Update Risk"
      />

    </div>
  );
}

export default EditRisk;