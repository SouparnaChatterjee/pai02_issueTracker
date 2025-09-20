import React, { useEffect, useState, useReducer } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import IssueCard from "../components/IssueCard";
import FilterControls from "../components/FilterControls";
import { filtersReducer, initialFilters } from "../reducers/filtersReducer";

export default function Issues() {
  const { owner, repo } = useParams();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);

  useEffect(() => {
    async function fetchIssues() {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://api.github.com/repos/${owner}/${repo}/issues?state=all`
        );
        setIssues(res.data);
      } catch (err) {
        setError("Failed to fetch issues");
      } finally {
        setLoading(false);
      }
    }
    fetchIssues();
  }, [owner, repo]);

  // Filtering logic
  const filteredIssues = issues.filter((issue) => {
    // Status filter
    if (filters.status !== "all" && issue.state !== filters.status) {
      return false;
    }
    // Label filter
    if (
      filters.label &&
      !issue.labels.some((label) =>
        label.name.toLowerCase().includes(filters.label.toLowerCase())
      )
    ) {
      return false;
    }
    return true;
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>
        Issues for {owner}/{repo}
      </h2>

      <FilterControls state={filters} dispatch={dispatch} />

      {filteredIssues.length === 0 ? (
        <p>No issues match your filters</p>
      ) : (
        filteredIssues.map((issue) => (
          <IssueCard key={issue.id} issue={issue} />
        ))
      )}
    </div>
  );
}
