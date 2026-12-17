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
      <span className={`flex items-center h-10 ${className || ""}`}>
        <img
          src={`${import.meta.env.BASE_URL}riverbit_logo.svg`}
          className="h-5 w-auto"
          alt="Riverbit"
        />
      </span>
    </Link>
  );
};

export default RiverbitLogo;