import { AgGridReact } from "ag-grid-react";

const EmployeeGrid = ({ rowData, quickFilter }) => {
  const columnDefs = [
    { field: "id", width: 90 },
    { field: "firstName", headerName: "First Name" },
    { field: "lastName", headerName: "Last Name" },
    { field: "email" },
    { field: "department" },
    { field: "position" },
    { field: "salary" },
    { field: "projectsCompleted", headerName: "Projects" },
    { field: "isActive", headerName: "Status" },
  ];

  const defaultColDef = {
    sortable: true,
    filter: true,
    resizable: true,
  };

  return (
    <div className="ag-theme-alpine" style={{ height: 600, width: "100%" }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination
        paginationPageSize={10}
        quickFilterText={quickFilter}
      />
    </div>
  );
};

export default EmployeeGrid;
