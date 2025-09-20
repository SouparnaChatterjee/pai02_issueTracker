import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [repoInput, setRepoInput] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!repoInput.includes("/")) {
      alert("Please enter in format owner/repo (e.g. facebook/react)");
      return;
    }

    const [owner, repo] = repoInput.split("/");
    navigate(`/repo/${owner}/${repo}/issues`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>GitHub Issue Tracker</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter repo (e.g. facebook/react)"
          value={repoInput}
          onChange={(e) => setRepoInput(e.target.value)}
          style={{ padding: "0.5rem", width: "250px" }}
        />
        <button type="submit" style={{ marginLeft: "10px", padding: "0.5rem" }}>
          View Issues
        </button>
      </form>
    </div>
  );
}
