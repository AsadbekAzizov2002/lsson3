import React from 'react'
import { NavLink, Outlet } from 'react-router-dom';

const UquvBulimi = () => {
  return (
    <div>
      <ul className=" flex">
        <li>
          <NavLink to={"darsliklar"}>Darsliklar</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"nazoratchi"}>Nazoratchi</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"fanlar"}>Fanlar</NavLink>
        </li>
      </ul>
      <Outlet />
    </div>
  );
}

export default UquvBulimi