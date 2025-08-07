import React from 'react'
import { NavLink, Outlet } from 'react-router-dom';

const Idora = () => {
  return (
    <div>
      <ul className=" flex">
        <li>
          <NavLink to={"idoraXodimi"}>IdoraXodimi</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"raxbar"}>Raxbar</NavLink>
        </li>{" "}
        <li>
          <NavLink to={"xaydovchilar"}>Xaydovchilar</NavLink>
        </li>
      </ul>
      <Outlet />
    </div>
  );
}

export default Idora