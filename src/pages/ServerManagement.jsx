import React from "react";
import ServerList from "../components/ServerList";
import AddServer from "../components/AddServer";

const ServerManagement = () => {
  return (
    <div>
      <h1>Server Management</h1>
      <AddServer />
      <ServerList />
    </div>
  );
};

export default ServerManagement;
