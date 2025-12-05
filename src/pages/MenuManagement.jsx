import React from "react";
import MenuList from "../components/MenuList";
import AddMenu from "../components/AddMenu";

const MenuManagement = () => {
  return (
    <div>
      <h1>Menu Management</h1>
      <AddMenu />
      <MenuList />
    </div>
  );
};

export default MenuManagement;
