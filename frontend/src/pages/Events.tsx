import { Link } from "react-router-dom";
import "./Events.css";

export default function Events() {
  return (
    <>
      <header className="container events-header">
        <h1 className="site-heading">
          <span className="site-heading-upper">Appalachian Aid</span>
          <span className="site-heading-lower">Events</span>
        </h1>
        <p className="events-intro">
          Explore community gatherings, creative workshops, and ways to connect
          with neighbors.
        </p>
      </header>

      <main className="container events-list">
        <article className="event-card" aria-labelledby="slime-event-title">
          <div className="event-card-content">
            <p className="event-kicker">Community workshop</p>
            <h2 id="slime-event-title">Art Connect Slime Workshop</h2>
            <p>
              Get creative and make your own slime at Art Connect Community
              Studio. All ages are welcome!
            </p>
            <dl className="event-details">
              <div><dt>Date</dt><dd>Sunday, December 13, 2026</dd></div>
              <div><dt>Time</dt><dd>2:00 PM – 4:00 PM</dd></div>
              <div><dt>Cost</dt><dd>$10 per person</dd></div>
              <div><dt>Location</dt><dd>Art Connect Community Studio, 215 Wood Ave E, Suite B, Big Stone Gap</dd></div>
              <div><dt>Payment</dt><dd>Venmo @APPALACHIANAID</dd></div>
            </dl>
            <p className="event-note">All proceeds go to Appalachian Aid.</p>
          </div>
          <a
            className="event-poster"
            href="/images/slime-workshop.jpeg"
            target="_blank"
            rel="noreferrer"
            aria-label="Open the full-size Art Connect Slime Workshop flyer"
          >
            <img src="/images/slime-workshop.jpeg" alt="Art Connect Slime Workshop flyer" loading="lazy" />
            <span>View full-size flyer ↗</span>
          </a>
        </article>

        <article className="event-card" aria-labelledby="thrift-event-title">
          <div className="event-card-content">
            <p className="event-kicker">Community gathering</p>
            <h2 id="thrift-event-title">Community Thrift Swap</h2>
            <p>
              Bring neighbors together to share, discover something new, and
              give pre-loved items another life. Thank you to everyone who
              helped make this community event special.
            </p>
            <dl className="event-details">
              <div><dt>Date</dt><dd>November 5</dd></div>
              <div><dt>Time</dt><dd>6:00 PM – 8:00 PM</dd></div>
              <div><dt>Location</dt><dd>215 Wood Ave E, Suite B, Big Stone Gap</dd></div>
            </dl>
          </div>
          <a
            className="event-poster"
            href="/images/THRIFTSWAP.png"
            target="_blank"
            rel="noreferrer"
            aria-label="Open the full-size Community Thrift Swap flyer"
          >
            <img src="/images/THRIFTSWAP.png" alt="Community Thrift Swap event flyer" loading="lazy" />
            <span>View full-size flyer ↗</span>
          </a>
        </article>
      </main>

      <section className="cta">
        <div className="container">
          <div className="cta-inner text-center">
            <h2>Want to host an event?</h2>
            <p className="mx-auto prose">
              Our spaces are available to neighbors, clubs and local groups.
              Tell us what you have in mind.
            </p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Ask about booking
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
