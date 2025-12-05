import React, { useState, useEffect } from "react";
import axios from "axios";

const TableList = () => {
  const [tables, setTables] = useState([]);

  useEffect(() => {
    const fetchTables = async () => {
      const { data } = await axios.get("http://localhost:5000/api/tables");
      setTables(data);
    };
    fetchTables();
  }, []);

  return (
    <div>
      <h2>Tables</h2>
      <ul>
        {tables.map((table) => (
          <li key={table._id}>
            {table.name} - {table.status} - {table.menu?.name} -{" "}
            {table.server?.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TableList;
