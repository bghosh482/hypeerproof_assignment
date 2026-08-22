import type { RiskResponse } from "../types/risk";
import { Link, useNavigate } from "react-router-dom";
import SeverityBadge from "./SeverityBadge";

interface RiskTableProps {
  risks: RiskResponse[];
}

function RiskTable({ risks }: RiskTableProps) {
  const navigate = useNavigate();

  return (
    <table className="risk-table">

      <thead>
        <tr>
          <th>Risk</th>
          <th>Category</th>
          <th>Status</th>
          <th>Inherent</th>
          <th>Residual</th>
          <th>Mitigations</th>
        </tr>
      </thead>

      <tbody>

        {risks.map((risk, index) => (
          <tr
            key={`${risk.riskId}-${index}`}
            className={Number.isInteger(Number(risk.riskId)) && Number(risk.riskId) > 0 ? "risk-row-clickable" : undefined}
            onClick={() => {
              const riskId = Number(risk.riskId);

              if (Number.isInteger(riskId) && riskId > 0) {
                navigate(`/risks/${riskId}`);
              }
            }}
          >

            <td>
              {Number.isInteger(Number(risk.riskId)) && Number(risk.riskId) > 0 ? (
                <Link
                  to={`/risks/${Number(risk.riskId)}`}
                  onClick={(event) => event.stopPropagation()}
                >
                  {risk.title}
                </Link>
              ) : (
                risk.title
              )}
            </td>

            <td>
              {risk.riskCategory}
            </td>

            <td>
              {risk.riskStatus}
            </td>

            <td>
              <div>
                {risk.inherentScore}
              </div>

              <SeverityBadge
                severity={risk.inherentSeverity}
              />
            </td>

            <td>
              <div>
                {risk.residualScore}
              </div>

              <SeverityBadge
                severity={risk.residualSeverity}
              />
            </td>

            <td>
              {risk.mitigationCount}
            </td>

          </tr>
        ))}

      </tbody>

    </table>
  );
}

export default RiskTable;