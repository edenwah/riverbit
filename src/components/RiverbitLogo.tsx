import React from "react";
import { Link } from "react-router-dom";

interface RiverbitLogoProps {
  className?: string;
}

const RiverbitLogo: React.FC<RiverbitLogoProps> = ({ className }) => {
  return (
    <Link
          key={"/trading"}
          to={"/trading"}
          >
      <span className={`flex items-center gap-2 h-10 ${className || ""}`}>
        <img
          src={`${import.meta.env.BASE_URL}riverbit_square.svg`}
          className="h-full w-auto"
          alt=""
        />
        <span className="text-white text-lg font-bold">Riverbit</span>
      </span>
    </Link>
  );
};

export default RiverbitLogo;