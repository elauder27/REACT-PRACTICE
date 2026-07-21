import LogoTitle from "../../assets/images/logo-s.png";
import { Link } from "react-router-dom";
import "./index.scss";

const Home = () => {
  return (
    <div className="container home-page">
      <div className="text-area">
        <h1>
          Hi, <br />
          I'm <img src={LogoTitle} alt="developer's name" />
          ther
          <br />
          Web Developer
        </h1>
        <h2>
          Frontend Developer / Product Manager / Project Management
          Undergraduate
        </h2>
        <Link to="/contact" className="call-button">
          CONTACT ME
        </Link>
      </div>
    </div>
  );
};

export default Home;
