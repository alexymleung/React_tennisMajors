import { Link } from "react-router-dom";
import "./TournamentPage.css";

function FrenchOpen() {
  return (
    <div className="tournament-page">
      {/* Background Video */}
      <div className="video-background">
        <video autoPlay loop muted playsInline className="video">
          <source src="02FrenchOpenNadaltop10points.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>
      <header className="page-header">
        <h1>French Open</h1>
        <p className="subtitle">Roland Garros</p>
      </header>

      <div className="page-content">
        <section className="content-section">
          <h2>History</h2>
          <p>
            The French Open, also known as Roland Garros, is a major tennis
            tournament held over two weeks at the Stade Roland Garros in Paris,
            France. It is the premier clay court tennis championship event in
            the world and the second of the four annual Grand Slam tournaments.
          </p>
          <p>
            The tournament was first held in 1891 and was open only to tennis
            players who were members of French clubs. It is named after Roland
            Garros, a French aviator who completed the first solo flight across
            the Mediterranean Sea. The tournament is widely regarded as the most
            physically demanding tennis tournament in the world due to the
            slow-playing surface and the best-of-five-set men's singles matches
            without a tiebreak in the final set.
          </p>
        </section>

        <section className="content-section">
          <h2>Ticket Information</h2>
          <p>
            French Open tickets are available through the official tournament
            website and authorized resellers. Various ticket options include
            grounds passes, stadium tickets, and premium hospitality packages.
          </p>
          <p>
            <strong>Tournament Dates:</strong> Late May to early June
            <br />
            <strong>2025 Dates:</strong> May 26 - June 9
            <br />
            <strong>Ticket Sales:</strong> Typically begin 3-6 months in advance
            <br />
            <strong>Venue:</strong> Stade Roland Garros, Paris, France
          </p>
          <div className="ticket-link">
            <a
              href="https://www.rolandgarros.com/en-us/tickets"
              target="_blank"
              rel="noopener noreferrer"
              className="ticket-button"
            >
              Get 2026 French Open Tickets
            </a>
          </div>
        </section>

        <section className="content-section">
          <h2>Attractions at Roland Garros</h2>
          <ul>
            <li>
              Court Philippe Chatrier - main stadium with retractable roof
            </li>
            <li>Court Suzanne Lenglen - second largest stadium</li>
            <li>
              Court Simonne Mathieu - beautiful sunken court with greenhouse
              surroundings
            </li>
            <li>Roland Garros Museum - tennis history and memorabilia</li>
            <li>French Open merchandise shops and boutiques</li>
            <li>Gourmet French cuisine and wine experiences</li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Travel Guide</h2>
          <p>
            <strong>Getting There:</strong> Paris has two main airports -
            Charles de Gaulle (CDG) and Orly (ORY). The venue is easily
            accessible via Paris Metro (Line 9 and 10) and bus services.
          </p>
          <p>
            <strong>Accommodations:</strong> Various hotels are available in
            Paris, ranging from luxury options near the Champs-Élysées to more
            affordable accommodations in surrounding arrondissements.
          </p>
          <p>
            <strong>Local Attractions:</strong> Eiffel Tower, Louvre Museum,
            Notre-Dame Cathedral, Arc de Triomphe, and the charming streets of
            Montmartre.
          </p>
        </section>

        <section className="multimedia-section">
          <h2>Past Champions</h2>
          <div className="video-container">
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/xnG39b0qvZ0"
              title="French Open Past Champion - Nadal"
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

export default FrenchOpen;
