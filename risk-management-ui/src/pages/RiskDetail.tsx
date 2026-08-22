import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  deleteRisk,
  getRiskById,
} from "../api/riskApi";
import { createMitigation } from "../api/mitigatationApi";

import type { RiskResponse } from "../types/risk";
import type { MitigationRequest } from "../types/mitigatation";

import SeverityBadge from "../components/SeverityBadge";
import MitigationForm from "../components/MitigationForm";

import "./RiskDetail.css";

function RiskDetail() {

  const { riskId } = useParams();
  const navigate = useNavigate();

  const [risk, setRisk] = useState<RiskResponse | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const [deleting, setDeleting] = useState(false);
  const [addingMitigation, setAddingMitigation] = useState(false);
  const [showMitigationForm, setShowMitigationForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);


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
  }, [refreshKey, riskId]);


  const handleDelete = async () => {

    const parsedRiskId = Number(riskId);

    if (!Number.isInteger(parsedRiskId) || parsedRiskId <= 0) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this risk?"
    );

    if (!confirmed) {
      return;
    }

    try {

      setDeleting(true);

      await deleteRisk(parsedRiskId);

      navigate("/");

    } catch (error) {

      console.error("Failed to delete risk", error);

      setError(
        "Failed to delete risk. Please try again."
      );

    } finally {

      setDeleting(false);
    }
  };

  const handleAddMitigation = async (
    mitigationRequest: MitigationRequest
  ) => {
    const parsedRiskId = Number(riskId);

    if (!Number.isInteger(parsedRiskId) || parsedRiskId <= 0) {
      return;
    }

    try {
      setAddingMitigation(true);
      setError(null);

      await createMitigation(parsedRiskId, mitigationRequest);
      setRefreshKey((previous) => previous + 1);
      setShowMitigationForm(false);
    } catch (error) {
      console.error("Failed to add mitigation", error);
      setError("Failed to add mitigation. Please try again.");
    } finally {
      setAddingMitigation(false);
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


  return (
    <div className="risk-detail">

      {/* Header */}

      <header>

        <div>

          <h1>
            {risk.title}
          </h1>

          <p>
            {risk.description}
          </p>

        </div>


        <div>

          <button
            onClick={() =>
              navigate(`/risks/${risk.riskId}/edit`)
            }
          >
            Edit Risk
          </button>


          <button
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting
              ? "Deleting..."
              : "Delete Risk"
            }
          </button>

        </div>

      </header>


      {/* Error */}

      {error && (
        <p>
          {error}
        </p>
      )}


      {/* Basic Information */}

      <section>

        <h2>Risk Information</h2>

        <p>
          <strong>Category:</strong>{" "}
          {risk.riskCategory}
        </p>

        <p>
          <strong>Owner:</strong>{" "}
          {risk.owner}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {risk.riskStatus}
        </p>

        <p>
          <strong>Likelihood:</strong>{" "}
          {risk.likelihood}
        </p>

        <p>
          <strong>Impact:</strong>{" "}
          {risk.impact}
        </p>

      </section>


      {/* Risk Scores */}

      <section>

        <h2>Risk Score</h2>

        <div>

          <h3>
            Inherent Risk
          </h3>

          <p>
            Score: {risk.inherentScore}
          </p>

          <SeverityBadge
            severity={risk.inherentSeverity}
          />

        </div>


        <div>

          <h3>
            Residual Risk
          </h3>

          <p>
            Score: {risk.residualScore}
          </p>

          <SeverityBadge
            severity={risk.residualSeverity}
          />

        </div>

      </section>


      {/* Mitigations */}

      <section>

        <div>

          <h2>
            Mitigations
          </h2>

          <button
            type="button"
            onClick={() => setShowMitigationForm((previous) => !previous)}
          >
            {showMitigationForm ? "Hide Form" : "Add Mitigation"}
          </button>

        </div>


        <p>
          Total Mitigations:{" "}
          {risk.mitigationCount}
        </p>

        {showMitigationForm && (
          <MitigationForm
            onSubmit={handleAddMitigation}
            submitLabel={addingMitigation ? "Adding..." : "Add Mitigation"}
            disabled={addingMitigation}
          />
        )}


        {(risk.mitigations?.length ?? 0) === 0 ? (

          <p>
            No mitigations have been added.
          </p>

        ) : (

          <div>

            {risk.mitigations?.map(
              (mitigation) => (

                <div
                  key={mitigation.mitigationId}
                >

                  <h3>
                    {mitigation.description}
                  </h3>

                  <p>
                    Effectiveness:{" "}
                    {mitigation.effectiveness}/5
                  </p>

                </div>

              )
            )}

          </div>

        )}

      </section>


      {/* Back */}

      <button
        onClick={() => navigate("/")}
      >
        ← Back to Risks
      </button>

    </div>
  );
}

export default RiskDetail;