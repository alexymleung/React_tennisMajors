import { Link } from "react-router-dom";
import "./Homepage.css";

function Homepage() {
  return (
    <div className="homepage">
      {/* Background Video */}
      <div className="video-background">
        <video autoPlay loop muted playsInline className="video" controls>
          <source
            src="00WimbledonShotsoftheDecadeMenSingles.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>

      {/* Content */}
      <div className="homepage-content">
        <h1 className="main-title">Tennis Grand Slams</h1>
        <p className="subtitle">
          Come and enjoy the Majestic Moments in Tennis Greatest Championships
        </p>

        {/* Navigation removed as requested */}
      </div>
    </div>
  );
}

export default Homepage;
