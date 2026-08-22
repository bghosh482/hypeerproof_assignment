import { useState } from "react";
import type {
  RiskRequest,
} from "../types/risk";

import "./RiskForm.css";

interface RiskFormProps {
  initialData?: RiskRequest;
  onSubmit: (data: RiskRequest) => void;
  submitLabel: string;
}

function RiskForm({
  initialData,
  onSubmit,
  submitLabel,
}: RiskFormProps) {

  const [formData, setFormData] = useState<RiskRequest>(
    initialData ?? {
      title: "",
      description: "",
      riskCategory: "OPERATIONAL",
      owner: "",
      likelihood: 1,
      impact: 1,
      riskStatus: "OPEN",
    }
  );

  const inherentScore =
    formData.likelihood * formData.impact;

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,

      [name]:
        name === "likelihood" ||
        name === "impact"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    onSubmit(formData);
  };

  return (
    <form
      className="risk-form"
      onSubmit={handleSubmit}
    >

      {/* Title */}
      <div className="form-group">

        <label htmlFor="title">
          Title
        </label>

        <input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter risk title"
          required
        />

      </div>


      {/* Description */}
      <div className="form-group">

        <label htmlFor="description">
          Description
        </label>

        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the risk..."
          required
        />

      </div>


      {/* Category */}
      <div className="form-group">

        <label htmlFor="riskCategory">
          Risk Category
        </label>

        <select
          id="riskCategory"
          name="riskCategory"
          value={formData.riskCategory}
          onChange={handleChange}
        >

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

      </div>


      {/* Owner */}
      <div className="form-group">

        <label htmlFor="owner">
          Owner
        </label>

        <input
          id="owner"
          name="owner"
          value={formData.owner}
          onChange={handleChange}
          placeholder="Enter risk owner"
          required
        />

      </div>


      {/* Likelihood + Impact */}
      <div className="score-fields">

        <div className="form-group">

          <label htmlFor="likelihood">
            Likelihood
          </label>

          <input
            id="likelihood"
            name="likelihood"
            type="number"
            min="1"
            max="5"
            value={formData.likelihood}
            onChange={handleChange}
            required
          />

          <small>
            Value must be between 1 and 5
          </small>

        </div>


        <div className="form-group">

          <label htmlFor="impact">
            Impact
          </label>

          <input
            id="impact"
            name="impact"
            type="number"
            min="1"
            max="5"
            value={formData.impact}
            onChange={handleChange}
            required
          />

          <small>
            Value must be between 1 and 5
          </small>

        </div>

      </div>


      {/* Status */}
      <div className="form-group">

        <label htmlFor="riskStatus">
          Risk Status
        </label>

        <select
          id="riskStatus"
          name="riskStatus"
          value={formData.riskStatus}
          onChange={handleChange}
        >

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

      </div>


      {/* Inherent Score */}
      <div className="inherent-score">

        <span className="inherent-score-label">
          Inherent Risk Score
        </span>

        <span className="inherent-score-value">
          {inherentScore}
        </span>

        <span className="score-description">
          Likelihood × Impact
        </span>

      </div>


      {/* Actions */}
      <div className="form-actions">

        <button
          type="button"
          className="cancel-button"
          onClick={() => window.history.back()}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="submit-button"
        >
          {submitLabel}
        </button>

      </div>

    </form>
  );
}

export default RiskForm;