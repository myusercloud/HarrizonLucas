import React from "react";

export default function SectionTitle({ title, subtitle }) {
  return (
    <div style={{ marginBottom: "2rem" }}>
      <h2 style={{ fontSize: "2rem", fontWeight: "bold" }}>{title}</h2>
      {subtitle && (
        <p style={{ opacity: 0.7 }}>{subtitle}</p>
      )}
    </div>
  );
}