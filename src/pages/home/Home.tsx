import Background from "../../components/background/Background";
import DownloadButton from "../../components/downloadButton/DownloadButton";
import GlassBox from "../../components/glassBox/GlassBox";
import NavBar from "../../components/navBar/NavBar";
import { MdDownload } from "react-icons/md";

import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <Background />

      <GlassBox navbar={<NavBar />}>
        <div className="content">
          <div className="image-box"></div>

          <div className="text-box">
            <h1>Merhaba ben Eda</h1>
            <p>
              Buraya açıklama gelecek…...............
              .............................................................
              ..................................
              ..........................................................................
            </p>
            <DownloadButton label="CV indir" icon={<MdDownload size={18} />} />
          </div>
        </div>
      </GlassBox>
    </div>
  );
};

export default Home;
