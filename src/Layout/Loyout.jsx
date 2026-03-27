import React from "react";
import Home from "../page/Home";
import { Outlet,Link } from "react-router";

function Loyout() {
  return (
    <div>
      <div className="flex gap-[20px]">
        <img src="" alt="Logo" />
        <div>
            <Link to={"/"}>Home</Link>
            <Link to={"/about"}>About</Link>
        </div>
        <div>Ну чтото там </div>
      </div>
      <Outlet/>
    </div>
  );
}

export default Loyout;
