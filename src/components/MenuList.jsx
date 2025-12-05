import React, { useState, useEffect } from "react";
import axios from "axios";

const MenuList = () => {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    const fetchMenus = async () => {
      const { data } = await axios.get("http://localhost:5000/api/menus");
      setMenus(data);
    };
    fetchMenus();
  }, []);

  return (
    <div>
      <h2>Menus</h2>
      <ul>
        {menus.map((menu) => (
          <li key={menu._id}>{menu.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default MenuList;
