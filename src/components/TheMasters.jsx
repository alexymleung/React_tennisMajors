import { Link } from "react-router-dom";
import "./TournamentPage.css";

function TheMasters() {
  return (
    <div className="tournament-page">
      {/* Background Video */}
      <div className="video-background">
        <video autoPlay loop muted playsInline className="video">
          <source src="/1TheMastersRoryHole15.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>
      <header className="page-header">
        <h1>The Masters</h1>
        <p className="subtitle">Augusta National Golf Club</p>
      </header>

      <div className="page-content">
        <section className="content-section">
          <h2>History</h2>
          <p>
            The Masters Tournament, often referred to simply as The Masters, is
            one of the four major championships in professional golf. Scheduled
            for the first full week of April, it is the first major of the year,
            and unlike the others, it is always held at the same location,
            Augusta National Golf Club, a private course in the southeastern
            United States, in the city of Augusta, Georgia.
          </p>
          <p>
            The tournament was established by Clifford Roberts and Bobby Jones.
            Jones designed Augusta National with course architect Alister
            MacKenzie. The first Masters was held in 1934 and was originally
            called the Augusta National Invitational. The name was changed to
            The Masters in 1939.
          </p>
        </section>

        <section className="content-section">
          <h2>Ticket Information</h2>
          <p>
            Masters Tournament tickets are among the most sought-after in
            sports. Practice round tickets are available through a random
            selection process, while tournament badges are typically passed down
            through generations or obtained through corporate sponsorships.
          </p>
          <p>
            <strong>Practice Rounds:</strong> Monday-Wednesday
            <br />
            <strong>Tournament Days:</strong> Thursday-Sunday
            <br />
            <strong>2025 Dates:</strong> April 10-13
            <br />
            <strong>Application Period:</strong> Typically June 1-20 for the
            following year
          </p>
          <div className="ticket-link">
            <a
              href="https://www.masters.com/en_US/tickets/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="ticket-button"
            >
              Get 2026 Masters Tickets
            </a>
          </div>
        </section>

        <section className="content-section">
          <h2>Attractions</h2>
          <ul>
            <li>
              Augusta National's pristine course conditions and iconic azaleas
            </li>
            <li>The famous Amen Corner (holes 11, 12, and 13)</li>
            <li>The Green Jacket ceremony</li>
            <li>Magnolia Lane entrance</li>
            <li>Ike's Pond and the Par 3 Contest</li>
            <li>The Champions Dinner tradition</li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Travel Guide</h2>
          <p>
            <strong>Getting There:</strong> Augusta Regional Airport (AGS) is
            the closest airport, about 20 minutes from the course. Atlanta
            International Airport (ATL) is about 2.5 hours away and offers more
            flight options.
          </p>
          <p>
            <strong>Accommodations:</strong> Book early as hotels fill up
            quickly. Consider staying in nearby cities like Atlanta or Columbia,
            SC if local accommodations are unavailable.
          </p>
          <p>
            <strong>Local Attractions:</strong> Visit the Augusta Museum of
            History, Phinizy Swamp Nature Park, and enjoy Southern cuisine at
            local restaurants.
          </p>
        </section>

        <section className="multimedia-section">
          <h2>Experience The Masters</h2>
          <div className="videos-grid">
            <div className="video-pair">
              <h3>The Joy</h3>
              <div className="video-container">
                <iframe
                  width="100%"
                  height="300"
                  src="https://www.youtube.com/embed/v1k62_1g7b0"
                  title="Larry Mize Chip In 1987 Masters"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            <div className="video-pair">
              <h3>The Agony</h3>
              <div className="video-container">
                <iframe
                  width="100%"
                  height="300"
                  src="https://www.youtube.com/embed/PPLsVVEWXhY"
                  title="Jordan Spieth Masters Meltdown"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default TheMasters;
