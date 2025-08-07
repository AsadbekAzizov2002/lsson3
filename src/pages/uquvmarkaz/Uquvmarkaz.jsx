import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const Uquvmarkaz = () => {
  return (
    <div>
      <ul className=" flex">
        <li>
          <NavLink to={"uqtuvchilar"}>Uqutuvchilar</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"admenlar"}>Admenlar</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"uqtuvchilarFormasi"}>UqtuvchilarFormasi</NavLink>
        </li>
      </ul>
      <Outlet />
    </div>
  );
}

export default Uquvmarkaz