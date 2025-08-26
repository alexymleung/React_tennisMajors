import { Link } from "react-router-dom";
import "./TournamentPage.css";

function AustralianOpen() {
  return (
    <div className="tournament-page">
      {/* Background Video */}
      <div className="video-background">
        <video autoPlay loop muted playsInline className="video">
          <source src="01AustralianOpen2025top10points.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>
      <header className="page-header">
        <h1>Australian Open</h1>
        <p className="subtitle">Melbourne Park</p>
      </header>

      <div className="page-content">
        <section className="content-section">
          <h2>History</h2>
          <p>
            The Australian Open is a major tennis tournament held annually at
            Melbourne Park in Melbourne, Australia. The tournament is the first
            of the four Grand Slam tennis events held each year, preceding the
            French Open, Wimbledon, and the US Open. It features men's and
            women's singles; men's, women's, and mixed doubles; junior's
            championships; and wheelchair, legends, and exhibition events.
          </p>
          <p>
            First held in 1905, the tournament was originally known as the
            Australasian Championships and later the Australian Championships
            before becoming the Australian Open in 1969. It has been held at
            Melbourne Park since 1988, featuring hard courts with Plexicushion
            surfaces since 2008.
          </p>
        </section>

        <section className="content-section">
          <h2>Ticket Information</h2>
          <p>
            Australian Open tickets are available through the official
            tournament website and authorized ticket sellers. Various ticket
            packages include ground passes, stadium tickets, and premium
            hospitality experiences.
          </p>
          <p>
            <strong>Tournament Dates:</strong> Typically mid-January
            <br />
            <strong>2025 Dates:</strong> January 13-26
            <br />
            <strong>Ticket Sales:</strong> Typically begin 6-9 months in advance
            <br />
            <strong>Venue:</strong> Melbourne Park, Melbourne, Australia
          </p>
          <div className="ticket-link">
            <a
              href="https://ausopen.com/tickets"
              target="_blank"
              rel="noopener noreferrer"
              className="ticket-button"
            >
              Get 2026 Australian Open Tickets
            </a>
          </div>
        </section>

        <section className="content-section">
          <h2>Attractions</h2>
          <ul>
            <li>Rod Laver Arena - main stadium with retractable roof</li>
            <li>Margaret Court Arena - second largest stadium</li>
            <li>Melbourne Arena (formerly Hisense Arena)</li>
            <li>Grand Slam Oval with live entertainment and food vendors</li>
            <li>Player practice courts accessible to spectators</li>
            <li>Australian Open merchandise and memorabilia shops</li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Travel Guide</h2>
          <p>
            <strong>Getting There:</strong> Melbourne Airport (MEL) is the main
            international airport, about 30 minutes from the city center.
            Tullamarine Freeway provides direct access to Melbourne Park.
          </p>
          <p>
            <strong>Accommodations:</strong> Various hotels are available in
            Melbourne CBD, Southbank, and surrounding suburbs. Book early as
            accommodations fill up quickly during the tournament.
          </p>
          <p>
            <strong>Local Attractions:</strong> Federation Square, Royal Botanic
            Gardens, National Gallery of Victoria, Melbourne Cricket Ground, and
            the Yarra River precinct.
          </p>
        </section>

        <section className="multimedia-section">
          <h2>Past Champions</h2>
          <div className="video-container">
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/7Dp-ks7rfqQ"
              title="Australian Open Past Champion - Djokovic"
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

export default AustralianOpen;
