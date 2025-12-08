import NavBarButton from "../navBarButton/NavBarButton";
import "./NavBar.css";

const NavBar = () => {
  return (
    <div className="navbar">
      <ul>
        <NavBarButton label="HOME" />
        <NavBarButton label="ABOUT ME" />
        <NavBarButton label="SKILLS" />
        <NavBarButton label="PROJECTS" />
        <NavBarButton label="EXPERIENCE" />
        <NavBarButton label="CONTACT" />
      </ul>
    </div>
  );
};

export default NavBar;
