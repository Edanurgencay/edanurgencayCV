import "./GlassBox.css";

import type { ReactNode } from "react";

interface GlassBoxProps {
  navbar: ReactNode;
  children?: ReactNode;
}

// Component'in kendisi.
const GlassBox = ({ navbar, children }: GlassBoxProps) => {
  return (
    <div className="glass-box">
      <div className="glassbox-navbar">{navbar}</div>
      <div className="glassbox-content">{children}</div>
    </div>
  );
};

export default GlassBox;
