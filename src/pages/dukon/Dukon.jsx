import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Dukon = () => {
  return (
    <div>
      <ul className=" flex">
        <li>
          <NavLink to={"iphone"}>Iphone</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"sansung"}>Sansung</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"telefon"}>Telefon</NavLink>
        </li>
      </ul>
      <Outlet />
    </div>
  );
};

export default Dukon;
