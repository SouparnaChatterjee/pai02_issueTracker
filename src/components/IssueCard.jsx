import React from "react";

// React.memo prevents re-renders when props don’t change
const IssueCard = React.memo(function IssueCard({ issue }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "6px",
        padding: "1rem",
        margin: "0.5rem 0",
      }}
    >
      <h3>
        #{issue.number} {issue.title}
      </h3>
      <p>State: {issue.state}</p>
      <p>Author: {issue.user.login}</p>
      <div>
        {issue.labels.map((label) => (
          <span
            key={label.id}
            style={{
              background: `#${label.color}`,
              color: "black",
              padding: "2px 6px",
              marginRight: "4px",
              borderRadius: "4px",
              fontSize: "0.8rem",
            }}
          >
            {label.name}
          </span>
        ))}
      </div>
    </div>
  );
});


export default IssueCard;
