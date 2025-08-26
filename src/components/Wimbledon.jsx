import { Link } from "react-router-dom";
import "./TournamentPage.css";

function Wimbledon() {
  return (
    <div className="tournament-page">
      {/* Background Video */}
      <div className="video-background">
        <video autoPlay loop muted playsInline className="video">
          <source
            src="03WimbledonRalliesoftheDecadeMenSingles.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>
      <header className="page-header">
        <h1>Wimbledon</h1>
        <p className="subtitle">All England Lawn Tennis and Croquet Club</p>
      </header>

      <div className="page-content">
        <section className="content-section">
          <h2>History</h2>
          <p>
            The Wimbledon Championships, commonly known simply as Wimbledon, is
            the oldest tennis tournament in the world and is widely regarded as
            the most prestigious. It has been held at the All England Lawn
            Tennis and Croquet Club in Wimbledon, London, since 1877 and is
            played on outdoor grass courts.
          </p>
          <p>
            Wimbledon is the third Grand Slam tournament of the year, following
            the Australian Open and the French Open and preceding the US Open.
            It is the only major still played on grass, the game's original
            surface, which gave the game its original name of "lawn tennis". The
            tournament is notable for its traditions, including a strict
            all-white dress code for competitors and royal patronage.
          </p>
        </section>

        <section className="content-section">
          <h2>Ticket Information</h2>
          <p>
            Wimbledon tickets are available through a public ballot system,
            queueing on the day, or through authorized hospitality providers.
            The ballot typically opens several months before the tournament.
          </p>
          <p>
            <strong>Tournament Dates:</strong> Late June to early July
            <br />
            <strong>2025 Dates:</strong> June 30 - July 13
            <br />
            <strong>Ticket Sales:</strong> Public ballot opens in December
            <br />
            <strong>Venue:</strong> All England Club, Wimbledon, London
          </p>
          <div className="ticket-link">
            <a
              href="https://www.wimbledon.com/en_GB/tickets/"
              target="_blank"
              rel="noopener noreferrer"
              className="ticket-button"
            >
              Get 2026 Wimbledon Tickets
            </a>
          </div>
        </section>

        <section className="content-section">
          <h2>Attractions at Wimbledon</h2>
          <ul>
            <li>Centre Court - main stadium with retractable roof</li>
            <li>No. 1 Court - second largest stadium</li>
            <li>
              Henman Hill/Murray Mound - famous viewing area with giant screen
            </li>
            <li>
              Wimbledon Lawn Tennis Museum - comprehensive tennis history
              collection
            </li>
            <li>Strawberries and cream - traditional Wimbledon treat</li>
            <li>Royal Box - where members of the royal family watch matches</li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Travel Guide</h2>
          <p>
            <strong>Getting There:</strong> London has several airports
            including Heathrow (LHR), Gatwick (LGW), and City (LCY). The venue
            is accessible via London Underground (District Line to Southfields
            or Wimbledon) and numerous bus routes.
          </p>
          <p>
            <strong>Accommodations:</strong> Various hotels are available in
            London, from luxury options in central London to more affordable
            accommodations in the Wimbledon area.
          </p>
          <p>
            <strong>Local Attractions:</strong> Wimbledon Village, Wimbledon
            Common, Hampton Court Palace, and easy access to all of London's
            major attractions.
          </p>
        </section>

        <section className="multimedia-section">
          <h2>Past Champions</h2>
          <div className="video-container">
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/ZFLTQTtk-q8"
              title="Wimbledon Past Champion - Roger Federer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Wimbledon;
