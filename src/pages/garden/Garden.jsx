import React from 'react'
import { NavLink, Outlet } from 'react-router-dom';

const Garden = () => {
  return (
    <div>
      <ul className=" flex">
        <li>
          <NavLink to={"nazoratchiGarden"}>NazoratchiGarden</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"quriqchiGarden"}>QuriqchiGarden</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"sotuvchiGarden"}>SotuvchiGarden</NavLink>
        </li>
      </ul>
      <Outlet />
    </div>
  );
}

export default Garden