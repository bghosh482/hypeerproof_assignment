import { useState } from "react";
import type { MitigationRequest } from "../types/mitigatation";

import "./MitigationForm.css";

interface MitigationFormProps {
  onSubmit: (data: MitigationRequest) => void | Promise<void>;
  submitLabel?: string;
  disabled?: boolean;
}

function MitigationForm({
  onSubmit,
  submitLabel = "Add Mitigation",
  disabled = false,
}: MitigationFormProps) {

  const [formData, setFormData] = useState<MitigationRequest>(
    {
      description: "",
      effectiveness: 1,
    }
  );

  const handleChange = (
    event: React.ChangeEvent<
      HTMLTextAreaElement | HTMLInputElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "effectiveness"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    await onSubmit(formData);

    setFormData({
      description: "",
      effectiveness: 1,
    });
  };

  return (
    <form className="mitigation-form" onSubmit={handleSubmit}>

      {/* Description */}
      <div className="mitigation-form-field">
        <label htmlFor="description">
          Mitigation Description
        </label>

        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the mitigation..."
          required
        />
      </div>

      {/* Effectiveness */}
      <div className="mitigation-form-field">
        <label htmlFor="effectiveness">
          Effectiveness
        </label>

        <input
          id="effectiveness"
          name="effectiveness"
          type="number"
          min="1"
          max="5"
          value={formData.effectiveness}
          onChange={handleChange}
          required
        />
      </div>

      {/* Submit */}
      <button type="submit" disabled={disabled}>
        {submitLabel}
      </button>

    </form>
  );
}

export default MitigationForm;