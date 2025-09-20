import React from "react";

export default function FilterControls({ state, dispatch }) {
  return (
    <div style={{ margin: "1rem 0" }}>
      {/* Dropdown for status */}
      <select
        value={state.status}
        onChange={(e) =>
          dispatch({ type: "SET_STATUS", payload: e.target.value })
        }
        style={{ marginRight: "10px", padding: "0.5rem" }}
      >
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="closed">Closed</option>
      </select>

      {/* Text input for label */}
      <input
        type="text"
        placeholder="Filter by label (e.g. bug)"
        value={state.label}
        onChange={(e) =>
          dispatch({ type: "SET_LABEL", payload: e.target.value })
        }
        style={{ padding: "0.5rem" }}
      />
    </div>
  );
}
