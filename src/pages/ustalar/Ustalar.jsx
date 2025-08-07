import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Ustalar = () => {
  return (
    <div>
      <ul className=" flex">
        <li>
          <NavLink to={"boshUsta"}>BoshUsta</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"YordamchiUsta"}>YordamchiUsta</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"ustaAnjomlari"}>UstaAnjomlari</NavLink>
        </li>
      </ul>
      <Outlet />
    </div>
  );
};

export default Ustalar;
