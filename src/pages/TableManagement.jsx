import React from "react";
import TableList from "../components/TableList";
import AddTable from "../components/AddTable";

const TableManagement = () => {
  return (
    <div>
      <h1>Table Management</h1>
      <AddTable />
      <TableList />
    </div>
  );
};

export default TableManagement;
