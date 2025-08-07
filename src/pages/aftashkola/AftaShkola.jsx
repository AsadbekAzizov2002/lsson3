import React from 'react'
import { NavLink, Outlet } from 'react-router-dom';

const AftaShkola = () => {
  return (
    <div>
      <ul className=" flex">
        <li>
          <NavLink to={"moshinalar"}>Moshinalar</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"nozosozlar"}>Nozosozlar</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"texniklar"}>Texniklar</NavLink>
        </li>
      </ul>
      <Outlet />
    </div>
  );
}

export default AftaShkola