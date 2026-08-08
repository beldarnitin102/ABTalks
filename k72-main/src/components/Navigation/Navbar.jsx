import React, { useContext } from "react";
import { NavbarColorContext } from "../../context/NavContext";

const Navbar = () => {
  const [navColor] = useContext(NavbarColorContext);

  return (
    <div className="z-4 flex fixed top-0 w-full items-start justify-between">
      {/* Left Side: Brand Text */}
      <div className="lg:p-5 p-2">
        <div className="lg:w-36 w-24 flex items-center">
          <span
            className="font-black italic text-3xl lg:text-5xl tracking-tighter uppercase select-none relative block"
            style={{
              color: navColor,
              textShadow: "2px 2px 0px rgba(0,0,0,0.15)",
            }}
          >
            ABT
            <span className="text-[#D3FD50] not-italic ml-0.5">.</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
