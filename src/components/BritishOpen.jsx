import { Link } from "react-router-dom";
import "./TournamentPage.css";

function BritishOpen() {
  return (
    <div className="tournament-page">
      {/* Background Video */}
      <div className="video-background">
        <video autoPlay loop muted playsInline className="video">
          <source src="/3StAndrewsOpenMoments.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>
      <header className="page-header">
        <h1>British Open</h1>
        <p className="subtitle">St. Andrews Links - The Home of Golf</p>
      </header>

      <div className="page-content">
        <section className="content-section">
          <h2>History</h2>
          <p>
            The Open Championship, often referred to as The Open or the British
            Open, is the oldest golf tournament in the world, and one of the
            most prestigious. First played in 1860 at Prestwick Golf Club in
            Scotland, it is now played on the weekend of the third Friday in
            July.
          </p>
          <p>
            St. Andrews Links in Fife, Scotland, is considered the "Home of
            Golf" and has hosted The Open more times than any other venue. The
            Old Course at St. Andrews has hosted The Open 30 times as of 2022.
            The tournament is organized by The R&A, which is the governing body
            of golf outside the United States and Mexico.
          </p>
        </section>

        <section className="content-section">
          <h2>Ticket Information</h2>
          <p>
            Tickets for The Open Championship are available through The Open's
            official website. Various ticket options include daily tickets,
            season tickets, and premium hospitality packages.
          </p>
          <p>
            <strong>Practice Days:</strong> Monday-Wednesday
            <br />
            <strong>Championship Days:</strong> Thursday-Sunday
            <br />
            <strong>Next at St. Andrews:</strong> 2026 (dates TBA)
            <br />
            <strong>Ticket Sales:</strong> Typically begin 12 months in advance
          </p>
          <div className="ticket-link">
            <a
              href="https://www.theopen.com/tickets"
              target="_blank"
              rel="noopener noreferrer"
              className="ticket-button"
            >
              Get 2026 British Open Tickets
            </a>
          </div>
        </section>

        <section className="content-section">
          <h2>Attractions at St. Andrews</h2>
          <ul>
            <li>
              The Swilcan Bridge on the 18th hole (iconic photo opportunity)
            </li>
            <li>The Road Hole (17th hole) - one of golf's most famous holes</li>
            <li>The Royal and Ancient Golf Club clubhouse</li>
            <li>St. Andrews Castle and Cathedral ruins</li>
            <li>The Himalayas Putting Course</li>
            <li>British Golf Museum</li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Travel Guide</h2>
          <p>
            <strong>Getting There:</strong> Edinburgh Airport (EDI) is about 1.5
            hours away by car or train. Glasgow Airport (GLA) is about 2 hours
            away. Regular train services connect major Scottish cities to
            Leuchars station, which is about 10 minutes from St. Andrews by taxi
            or bus.
          </p>
          <p>
            <strong>Accommodations:</strong> St. Andrews offers various
            accommodations from luxury hotels to B&Bs. Book well in advance as
            the town fills up quickly during The Open. Consider staying in
            nearby cities like Dundee or Edinburgh if local accommodations are
            unavailable.
          </p>
          <p>
            <strong>Local Attractions:</strong> St. Andrews University (third
            oldest in English-speaking world), St. Andrews Castle, St. Andrews
            Cathedral, West Sands Beach (featured in Chariots of Fire), and
            numerous historic pubs and restaurants.
          </p>
        </section>

        <section className="multimedia-section">
          <h2>Experience The British Open</h2>
          <div className="videos-grid">
            <div className="video-pair">
              <h3>The Joy</h3>
              <div className="video-container">
                <iframe
                  width="100%"
                  height="300"
                  src="https://www.youtube.com/embed/Dr8oMEjnzRE"
                  title="Henrik Stenson Wins 2016 British Open"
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
                  src="https://www.youtube.com/embed/JxEGyXlDqHM"
                  title="Van De Velde's Collapse at Carnoustie"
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

export default BritishOpen;
