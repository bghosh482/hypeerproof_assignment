import { useState } from "react";
import { useNavigate } from "react-router-dom";

import RiskForm from "../components/RiskForm";
import { createRisk } from "../api/riskApi";
import type { RiskRequest } from "../types/risk";

function CreateRisk() {

  const navigate = useNavigate();

  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (
    riskRequest: RiskRequest
  ) => {

    try {

      setError(null);

      await createRisk(riskRequest);

      navigate("/");

    } catch (error) {

      console.error("Failed to create risk", error);

      setError("Failed to create risk. Please try again.");
    }
  };

  return (
  <div className="create-risk-page">

    <div className="create-risk-header">
      <h1>Create Risk</h1>
      <p>Create a new organizational risk.</p>
    </div>

    {error && (
      <div className="form-error">
        {error}
      </div>
    )}

    <div className="risk-form-container">

      <RiskForm
        onSubmit={handleCreate}
        submitLabel="Create Risk"
      />

    </div>

  </div>
);
}

export default CreateRisk;