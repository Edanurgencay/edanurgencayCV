import React from "react";
import "./DownloadButton.css";

interface DownloadButtonProps {
  label: string;
  icon?: React.ReactNode; // ikon opsiyonel
  onClick?: () => void; // tıklama eventi opsiyonel
}

const DownloadButton = ({ label, icon, onClick }: DownloadButtonProps) => {
  return (
    <button className="download-button" onClick={onClick}>
      <span>{label}</span>
      {icon && <span className="icon">{icon}</span>}
    </button>
  );
};

export default DownloadButton;
