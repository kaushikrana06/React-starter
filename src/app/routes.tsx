import React from "react";
import { Route, Routes } from "react-router-dom";

import ExamplePage from "@/features/example/ExamplePage";
import Home from "@/pages/Home";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/example" element={<ExamplePage />} />
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
}
