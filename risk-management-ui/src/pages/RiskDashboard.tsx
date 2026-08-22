import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getRisks } from "../api/riskApi";
import type { RiskResponse } from "../types/risk";
import { sortRisksByResidualScore } from "../utils/risk";

import RiskTable from "../components/RiskTable";

import "./RiskDashboard.css";

function RiskDashboard() {

  const navigate = useNavigate();

  const [risks, setRisks] = useState<RiskResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    const loadRisks = async () => {
      try {
        setLoading(true);

        const data = await getRisks(
          category || undefined,
          status || undefined
        );

        setRisks(data);
      } catch (error) {
        console.error("Failed to load risks", error);
      } finally {
        setLoading(false);
      }
    };

    loadRisks();
  }, [category, status]);

  const sortedRisks = sortRisksByResidualScore(
    risks,
    sortOrder as "asc" | "desc"
  );

  if (loading) {
    return (
      <div className="loading">
        Loading risks...
      </div>
    );
  }

  return (
    <div className="dashboard">

      {/* Header */}
      <header className="dashboard-header">

        <div>
          <h1>Risk Register</h1>

          <p>
            Monitor and manage organizational risks
          </p>
        </div>

        <button
          onClick={() => navigate("/risks/new")}
        >
          + Create Risk
        </button>

      </header>


      {/* Filters */}
      <div className="filters">

        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >

          <option value="">
            All Categories
          </option>

          <option value="OPERATIONAL">
            Operational
          </option>

          <option value="FINANCIAL">
            Financial
          </option>

          <option value="COMPLIANCE">
            Compliance
          </option>

          <option value="SECURITY">
            Security
          </option>

          <option value="STRATEGIC">
            Strategic
          </option>

        </select>


        {/* Status Filter */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >

          <option value="">
            All Statuses
          </option>

          <option value="OPEN">
            Open
          </option>

          <option value="MITIGATING">
            Mitigating
          </option>

          <option value="CLOSED">
            Closed
          </option>

        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          aria-label="Sort by residual score"
        >
          <option value="desc">
            Residual Score: High to Low
          </option>
          <option value="asc">
            Residual Score: Low to High
          </option>
        </select>

      </div>


      {/* Risk Table */}
      <RiskTable risks={sortedRisks} />

    </div>
  );
}

export default RiskDashboard;