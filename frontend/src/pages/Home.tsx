export default function Home() {
  return (
    <section className="page-section page-section--tint">
      <div className="container">
        <h1 className="section-heading">
          <span className="section-heading-upper">A look back</span>
          <span className="section-heading-lower">Past Events</span>
        </h1>

        <section className="mb-5" aria-labelledby="thrift-swap-heading">
          <h2 id="thrift-swap-heading">Community Thrift Swap</h2>
          <p className="lead prose">
            Thank you to everyone who joined us for our Community Thrift Swap!
            It was wonderful bringing neighbors together to share, discover
            something new, and give pre-loved items another life.
          </p>
          <div className="gallery" aria-label="Photos from the Community Thrift Swap">
            <figure className="gallery-item">
              <img src="/images/THRIFTSWAP.png" alt="Community Thrift Swap event graphic" loading="lazy" />
            </figure>
            <figure className="gallery-item">
              <img src="/images/THRIFT1.jpeg" alt="Community members at the Thrift Swap" loading="lazy" />
            </figure>
            <figure className="gallery-item">
              <img src="/images/THRIFT2.jpeg" alt="Items shared at the Community Thrift Swap" loading="lazy" />
            </figure>
            <figure className="gallery-item">
              <img src="/images/THRIFT3.jpeg" alt="Memories from the Community Thrift Swap" loading="lazy" />
            </figure>
          </div>
        </section>

        <section aria-labelledby="slime-workshop-heading">
          <h2 id="slime-workshop-heading">Slime Workshop</h2>
          <p className="lead prose">
            A big thank-you to everyone who joined us for our Slime Workshop!
            We loved seeing everyone get creative, have fun, and spend time
            together. Your support helps us keep bringing our community
            together.
          </p>
          <div className="gallery" aria-label="Photos from the Slime Workshop">
            <figure className="gallery-item">
              <img src="/images/SLIME1.jpeg" alt="Community members enjoying the Slime Workshop" loading="lazy" />
            </figure>
            <figure className="gallery-item">
              <img src="/images/SLIME2.jpeg" alt="Creative slime activity at the community workshop" loading="lazy" />
            </figure>
            <figure className="gallery-item">
              <img src="/images/SLIME3.jpeg" alt="Memories from the community Slime Workshop" loading="lazy" />
            </figure>
          </div>
        </section>
      </div>
    </section>
  );
}
