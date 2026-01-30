import { useState } from "react";
import { employees } from "./data/employees";
import EmployeeGrid from "./components/EmployeeGrid";
import KpiCard from "./components/KpiCard";
import SearchBar from "./components/SearchBar";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

function App() {
  const [quickFilter, setQuickFilter] = useState("");

  const total = employees.length;
  const active = employees.filter((e) => e.isActive).length;
  const avgSalary = employees.reduce((a, b) => a + b.salary, 0) / total;

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Employee Dashboard</h1>

      {/* KPI Section */}
      <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
        <KpiCard title="Total Employees" value={total} />
        <KpiCard title="Active Employees" value={active} />
        <KpiCard title="Avg Salary" value={`$${avgSalary.toFixed(0)}`} />
      </div>

      {/* Search */}
      <SearchBar onSearch={setQuickFilter} />

      {/* Employee Grid */}
      <div className="ag-theme-alpine" style={{ height: 400, width: "100%" }}>
        <EmployeeGrid rowData={employees} quickFilter={quickFilter} />
      </div>
    </div>
  );
}

export default App;
