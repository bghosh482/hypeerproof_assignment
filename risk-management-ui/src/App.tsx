import { BrowserRouter, Routes, Route } from "react-router-dom";

import RiskDashboard from "./pages/RiskDashboard";
import CreateRisk from "./pages/CreateRisk";
import EditRisk from "./pages/EditRisk";
import RiskDetail from "./pages/RiskDetail";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<RiskDashboard />}
        />

        <Route
          path="/risks/new"
          element={<CreateRisk />}
        />

        <Route
          path="/risks/:riskId"
          element={<RiskDetail />}
        />

        <Route
          path="/risks/:riskId/edit"
          element={<EditRisk />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;