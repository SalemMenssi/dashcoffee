import React, { useState, useEffect } from "react";
import axios from "axios";

const ServerList = () => {
  const [servers, setServers] = useState([]);

  useEffect(() => {
    const fetchServers = async () => {
      const { data } = await axios.get("http://localhost:5000/api/servers");
      setServers(data);
    };
    fetchServers();
  }, []);

  return (
    <div>
      <h2>Servers</h2>
      <ul>
        {servers.map((server) => (
          <li key={server._id}>
            {server.name} - {server.role}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServerList;
