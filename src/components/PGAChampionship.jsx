import { Link } from "react-router-dom";
import "./TournamentPage.css";

function PGAChampionship() {
  return (
    <div className="tournament-page">
      {/* Background Video */}
      <div className="video-background">
        <video autoPlay loop muted playsInline className="video">
          <source src="/4Oakmont2025Highlights.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>
      <header className="page-header">
        <h1>PGA Championship</h1>
        <p className="subtitle">Oakmont Country Club</p>
      </header>

      <div className="page-content">
        <section className="content-section">
          <h2>History</h2>
          <p>
            The PGA Championship (often referred to as the US PGA Championship
            or USPGA outside the United States) is an annual golf tournament
            conducted by the Professional Golfers' Association of America. It is
            one of the four major championships in professional golf.
          </p>
          <p>
            First held in 1916, the PGA Championship was originally a match play
            tournament but switched to stroke play in 1958. Oakmont Country
            Club, located in Oakmont, Pennsylvania, has hosted the PGA
            Championship three times in its storied history: in 1922 (won by
            Gene Sarazen), 1951 (won by Sam Snead), and 1978 (won by John
            Mahaffey in a playoff).
          </p>
        </section>

        <section className="content-section">
          <h2>Ticket Information</h2>
          <p>
            PGA Championship tickets are available through the PGA of America's
            official website. Various ticket packages include daily grounds
            tickets, weekly passes, and premium hospitality experiences.
          </p>
          <p>
            <strong>Practice Rounds:</strong> Monday-Wednesday
            <br />
            <strong>Championship Days:</strong> Thursday-Sunday
            <br />
            <strong>Next PGA Championship:</strong> May 15-18, 2025 (Quail
            Hollow)
            <br />
            <strong>Future at Oakmont:</strong> TBA (last hosted in 1978)
            <br />
            <strong>Ticket Sales:</strong> Typically begin 9-12 months in
            advance
          </p>
          <div className="ticket-link">
            <a
              href="https://www.pgachampionship.com/tickets"
              target="_blank"
              rel="noopener noreferrer"
              className="ticket-button"
            >
              Get 2026 PGA Championship Tickets
            </a>
          </div>
        </section>

        <section className="content-section">
          <h2>Attractions at Oakmont</h2>
          <ul>
            <li>Church Pews bunker (famous hazard between holes 3 and 4)</li>
            <li>Extremely fast and challenging greens</li>
            <li>Over 200 deep bunkers throughout the course</li>
            <li>Historic clubhouse with rich golf tradition</li>
            <li>The famous "Oakmont" look with minimal trees</li>
            <li>
              Challenging layout that tests every aspect of a golfer's game
            </li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Travel Guide</h2>
          <p>
            <strong>Getting There:</strong> Pittsburgh International Airport
            (PIT) is about 30 minutes from Oakmont. The club is easily
            accessible from downtown Pittsburgh via Pennsylvania Route 28.
          </p>
          <p>
            <strong>Accommodations:</strong> Various hotels are available in
            Pittsburgh, ranging from luxury downtown hotels to more affordable
            options in the suburbs. Oakmont itself has limited accommodations,
            so most visitors stay in Pittsburgh.
          </p>
          <p>
            <strong>Local Attractions:</strong> Carnegie Museums of Pittsburgh,
            Phipps Conservatory and Botanical Gardens, Andy Warhol Museum,
            Pittsburgh Zoo & PPG Aquarium, and numerous sports venues including
            PNC Park (Pirates) and Acrisure Stadium (Steelers).
          </p>
        </section>

        <section className="multimedia-section">
          <h2>Experience The PGA Championship</h2>
          <div className="videos-grid">
            <div className="video-pair">
              <h3>The Joy</h3>
              <div className="video-container">
                <iframe
                  width="100%"
                  height="300"
                  src="https://www.youtube.com/embed/2Bpip0p4k4c"
                  title="Phil Mickelson's Final Hole 2021 PGA Championship"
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
                  src="https://www.youtube.com/embed/UIOB_RWx-Lw"
                  title="Erik Van Rooyan Meltdown at 2021 PGA Championship"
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

export default PGAChampionship;
