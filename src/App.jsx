import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Issues from "./pages/Issues";

export default function App() {
  return (
    <Routes>
      {/* Homepage - repository search */}
      <Route path="/" element={<Home />} />

      {/* Issues Page - shows repo issues */}
      <Route path="/repo/:owner/:repo/issues" element={<Issues />} />
    </Routes>
  );
}

