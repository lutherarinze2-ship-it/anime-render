import Navbar from "../components/Navbar";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div className="container">
        <div className="banner-container">
          <div className="banner">
            <h2>Anime Wiki</h2>
            <Link to="/anime">
              <div className="btn">View your Favorite anime here</div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
