import { useState } from "react";
import Spinner from "../ui/Spinner";
import { VEHICLE_TYPES } from "../../utils/constants";

export default function ConfirmationPanel({
  prediction,
  loading,
  onConfirm,
  onSubmitEdit,
}) {
  const [editMode, setEditMode] = useState(false);
  const [selected, setSelected] = useState(prediction.type);

  return (
    <div>
      <p className="vi-confirm-label">Is this correct?</p>

      {!editMode ? (
        <div className="vi-btn-row">
          <button
            type="button"
            className="vi-confirm-btn"
            onClick={() => onConfirm(prediction.type)}
          >
            ✓ Confirm
          </button>
          <button
            type="button"
            className="vi-edit-btn"
            onClick={() => setEditMode(true)}
          >
            ✎ Edit
          </button>
        </div>
      ) : (
        <div>
          <select
            className="vi-select"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            aria-label="Select vehicle type"
          >
            {VEHICLE_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <div className="vi-btn-row">
            <button
              type="button"
              className="vi-confirm-btn"
              onClick={() => onSubmitEdit(selected)}
            >
              {loading ? (
                <>
                  <Spinner /> Saving…
                </>
              ) : (
                "✓ Save & Confirm"
              )}
            </button>

            <button
              type="button"
              className="vi-edit-btn"
              onClick={() => {
                setSelected(prediction.type);
                setEditMode(false);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
