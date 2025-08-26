import { Link } from "react-router-dom";
import "./TournamentPage.css";

function USOpen() {
  return (
    <div className="tournament-page">
      {/* Background Video */}
      <div className="video-background">
        <video autoPlay loop muted playsInline className="video">
          <source src="04USOpenCenturyBest.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>
      <header className="page-header">
        <h1>US Open</h1>
        <p className="subtitle">USTA Billie Jean King National Tennis Center</p>
      </header>

      <div className="page-content">
        <section className="content-section">
          <h2>History</h2>
          <p>
            The US Open Tennis Championships is a hardcourt tennis tournament
            held annually in Queens, New York. It is the modern version of one
            of the oldest tennis championships in the world, the U.S. National
            Championship, for which men's singles was first contested in 1881.
          </p>
          <p>
            Since 1987, the US Open has been chronologically the fourth and
            final Grand Slam tournament of the year. It is held annually from
            August to September over a two-week period. The main tournament
            consists of five event championships: men's and women's singles,
            men's and women's doubles, and mixed doubles, with additional
            tournaments for senior, junior, and wheelchair players.
          </p>
        </section>

        <section className="content-section">
          <h2>Ticket Information</h2>
          <p>
            US Open tickets are available through the official tournament
            website and authorized ticket sellers. Various ticket packages
            include grounds passes, stadium tickets, and premium hospitality
            experiences.
          </p>
          <p>
            <strong>Tournament Dates:</strong> Late August to early September
            <br />
            <strong>2025 Dates:</strong> August 25 - September 7
            <br />
            <strong>Ticket Sales:</strong> Typically begin 3-6 months in advance
            <br />
            <strong>Venue:</strong> USTA Billie Jean King National Tennis
            Center, New York
          </p>
          <div className="ticket-link">
            <a
              href="https://www.usopen.org/tickets"
              target="_blank"
              rel="noopener noreferrer"
              className="ticket-button"
            >
              Get 2026 US Open Tickets
            </a>
          </div>
        </section>

        <section className="content-section">
          <h2>Attractions at US Open</h2>
          <ul>
            <li>Arthur Ashe Stadium - largest tennis stadium in the world</li>
            <li>Louis Armstrong Stadium - second largest stadium</li>
            <li>Grandstand - intimate third stadium</li>
            <li>US Open Fan Week with free access and player practices</li>
            <li>Various food courts featuring New York's diverse cuisine</li>
            <li>Merchandise shops with official US Open apparel</li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Travel Guide</h2>
          <p>
            <strong>Getting There:</strong> New York has three main airports -
            JFK, LaGuardia (LGA), and Newark (EWR). The venue is easily
            accessible via New York City Subway (7 train to Mets-Willets Point).
          </p>
          <p>
            <strong>Accommodations:</strong> Various hotels are available in
            Manhattan, Queens, and surrounding boroughs. Book early as New York
            accommodations fill up quickly during the tournament.
          </p>
          <p>
            <strong>Local Attractions:</strong> Times Square, Central Park,
            Empire State Building, Statue of Liberty, Broadway shows, and
            countless museums and restaurants.
          </p>
        </section>

        <section className="multimedia-section">
          <h2>Past Champions</h2>
          <div className="video-container">
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/EV85IhQB4gA"
              title="US Open Past Champion - Carlos Alcaraz"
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

export default USOpen;
