import type { Severity } from "../types/risk";

interface SeverityBadgeProps {
  severity: Severity;
}

function SeverityBadge({ severity }: SeverityBadgeProps) {

  return (
    <span className={`severity-badge ${severity.toLowerCase()}`}>
      {severity}
    </span>
  );
}

export default SeverityBadge;