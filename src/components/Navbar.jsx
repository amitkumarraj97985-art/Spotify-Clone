import React from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  return (
    <div className="w-full flex justify-between items-center font-semibold">

      {/* Left Section */}
      <div className="flex items-center gap-2">

        <img
          className="w-8 bg-black p-2 rounded-2xl cursor-pointer"
          src={assets.arrow_left}
          alt=""
        />

        <img
          className="w-8 bg-black p-2 rounded-2xl cursor-pointer"
          src={assets.arrow_right}
          alt=""
        />

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        <p className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl cursor-pointer hidden md:block">
          Explore Premium
        </p>

        <p className="bg-black py-1 px-3 rounded-2xl text-[15px] cursor-pointer">
          Install App
        </p>

        <img
          className="w-5 cursor-pointer"
          src={assets.bell_icon}
          alt=""
        />

        <img
          className="w-8 rounded-full cursor-pointer"
          src={assets.profile_icon}
          alt=""
        />

      </div>

    </div>
  );
};

export default Navbar;