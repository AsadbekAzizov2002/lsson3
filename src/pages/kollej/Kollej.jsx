import React from 'react'
import { NavLink, Outlet } from 'react-router-dom';

const Kollej = () => {
  return (
    <div>
      <ul className=" flex">
        <li>
          <NavLink to={"uqtuvchilarFormasi"}>UqtuvchilarFormasi</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"uquvchilarDavomadi"}>UquvchilarDavomadi</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"xonalar"}>Xonalar</NavLink>
        </li>
      </ul>
      <Outlet />
    </div>
  );
}

export default Kollej