import Background from "../../components/background/Background";
import GlassBox from "../../components/glassBox/GlassBox";
import NavBar from "../../components/navBar/NavBar";
import "./AboutMe.css";

const AboutMe = () => {
  return (
    <div className="home-container">
      <Background />
      <GlassBox />

      <NavBar />
    </div>
  );
};

export default AboutMe;
