import { Link } from "react-router-dom";
import "./About.css";

const communityPhotos = [
  {
    src: "/images/SLIME1.jpeg",
    alt: "Neighbors taking part in the Slime Workshop",
  },
  {
    src: "/images/THRIFT1.jpeg",
    alt: "Community members at the Community Thrift Swap",
  },
  {
    src: "/images/SLIME2.jpeg",
    alt: "A creative moment from the Slime Workshop",
  },
  {
    src: "/images/THRIFT2.jpeg",
    alt: "Shared items and community moments at the Thrift Swap",
  },
];

export default function About() {
  return (
    <>
      <header className="about-welcome">
        <div className="container">
          <p className="about-kicker">Appalachian Aid</p>
          <h1>About our community</h1>
          <p className="about-intro">
            A place to connect, create, share, and make community happen.
          </p>
        </div>
      </header>

      <section className="container about-story">
        <div className="about-story-copy">
          <p className="about-kicker">Who we are</p>
          <h2>Community starts with showing up.</h2>
          <p>
            Appalachian Aid is about bringing people together and creating
            opportunities for neighbors to connect. Through community events
            and hands-on activities, we make room for people of different ages
            and backgrounds to learn, share, and enjoy time together.
          </p>
          <p>
            From creative workshops to community swaps, each gathering is a
            chance to build connections and make our corner of Appalachia a
            little stronger.
          </p>
          <Link to="/events" className="btn btn-primary">
            See our events
          </Link>
        </div>
        <div className="about-photo-grid" aria-label="Photos from community events">
          {communityPhotos.map((photo) => (
            <figure className="about-photo" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="about-values-heading">
            <p className="about-kicker">What brings us together</p>
            <h2>A community built on connection</h2>
          </div>
          <div className="about-values-grid">
            <article className="about-value">
              <span className="about-value-number">01</span>
              <h3>Welcome</h3>
              <p>Creating a friendly space where neighbors feel included and valued.</p>
            </article>
            <article className="about-value">
              <span className="about-value-number">02</span>
              <h3>Creativity</h3>
              <p>Making room to try new things, learn together, and have fun.</p>
            </article>
            <article className="about-value">
              <span className="about-value-number">03</span>
              <h3>Community</h3>
              <p>Building connections through shared experiences and local events.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-invitation">
        <div className="container">
          <h2>Be part of what we're building.</h2>
          <p>
            Have an idea for an event, want to get involved, or simply want to
            say hello? We'd love to hear from you.
          </p>
          <Link to="/contact" className="btn btn-primary btn-lg">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
