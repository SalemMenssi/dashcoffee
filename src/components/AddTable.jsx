import React, { useState, useEffect } from "react";
import axios from "axios";

const AddTable = () => {
  const [name, setName] = useState("");
  const [menus, setMenus] = useState([]);
  const [servers, setServers] = useState([]);
  const [selectedMenu, setSelectedMenu] = useState("");
  const [selectedServer, setSelectedServer] = useState("");

  useEffect(() => {
    const fetchMenusAndServers = async () => {
      const { data: menuData } = await axios.get(
        "http://localhost:5000/api/menus"
      );
      setMenus(menuData);
      const { data: serverData } = await axios.get(
        "http://localhost:5000/api/servers"
      );
      setServers(serverData);
    };
    fetchMenusAndServers();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:5000/api/tables", {
        name,
        menu: selectedMenu,
        server: selectedServer,
      });
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <div>
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label>Menu</label>
        <select
          value={selectedMenu}
          onChange={(e) => setSelectedMenu(e.target.value)}
        >
          <option value="">Select Menu</option>
          {menus.map((menu) => (
            <option key={menu._id} value={menu._id}>
              {menu.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label>Server</label>
        <select
          value={selectedServer}
          onChange={(e) => setSelectedServer(e.target.value)}
        >
          <option value="">Select Server</option>
          {servers.map((server) => (
            <option key={server._id} value={server._id}>
              {server.name}
            </option>
          ))}
        </select>
      </div>
      <button type="submit">Add Table</button>
    </form>
  );
};

export default AddTable;
