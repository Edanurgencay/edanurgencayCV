import "./NavBarButton.css";
import React from "react";

interface NavBarButtonProps {
  label: string;
  onClick?: () => void; // tıklama eventi opsiyonel
}

const NavBarButton = ({ label, onClick }: NavBarButtonProps) => {
  return (
    <button className="navbar-button" onClick={onClick}>
      <span>{label}</span>
    </button>
  );
};

export default NavBarButton;
