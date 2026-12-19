export default function Home() {
  return (
    <main>
      <header className="header">
        <a href="#home" className="brand">
          <img src="/tt1.png" alt="TRHEVAN" />
        </a>

        <nav>
          <a href="#home">HOME</a>
          <a href="#collection">COLLECTION</a>
          <a href="#story">OUR STORY</a>
          <a href="#contact">CONTACT</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <p className="eyebrow">A NEW STANDARD OF EVERYDAY LUXURY</p>
        <h1>IDENTITY WITHOUT LIMITS.</h1>
        <p className="hero-text">
          Some things don't need to be loud to be noticed.
        </p>
        <a href="#collection" className="button">
          DISCOVER TRHEVAN
        </a>
      </section>

      <section className="philosophy">
        <p className="eyebrow">OUR PHILOSOPHY</p>
        <h2>SIMPLICITY WITH MEANING.</h2>
        <div className="philosophy-divider"></div>
        <p>
          Style is more than what you wear. It is an expression of who you are.
        </p>
      </section>

      <section className="collection" id="collection">
        <p className="eyebrow">THE BEGINNING</p>
        <h2>THE FIRST EDITION.</h2>
        <p>
          A considered collection. A distinct identity. The beginning of
          something different.
        </p>
        <span className="coming-soon">COMING SOON</span>
      </section>

      <section className="story" id="story">
        <p className="eyebrow">THE TRHEVAN STORY</p>
        <h2>KNOW YOUR WORTH.</h2>
        <p>
          We believe in the confidence to be yourself, the freedom to embrace
          your individuality and the comfort of knowing your worth without
          needing to prove anything.
        </p>
        <p>
          We appreciate clean designs, timeless style and the beauty of
          simplicity. Because something doesn't have to be complicated to be
          meaningful.
        </p>
        <p>
          Our journey begins with the essentials, but our vision reaches far
          beyond them.
        </p>
      </section>

      <section className="closing">
        <h2>BE YOURSELF. WITHOUT LIMITS.</h2>
        <p>TRHEVAN — IDENTITY WITHOUT LIMITS.</p>
      </section>

      <footer id="contact">
        <img src="/tt2.png" alt="TRHEVAN symbol" />
        <p>TRHEVAN</p>
        <a href="https://wa.me/233559772884" target="_blank">
          CONTACT US ON WHATSAPP
        </a>
        <a href="mailto:trhevan9890@gmail.com" className="email-link">
  trhevan9890@gmail.com
</a>
        <small>© 2026 TRHEVAN. ALL RIGHTS RESERVED.</small>
      </footer>

      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background: #f6f3ed;
          color: #171715;
          font-family: Arial, Helvetica, sans-serif;
        }

        h1, h2, h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
        }

        .header {
          min-height: 95px;
          padding: 15px 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          background: #f6f3ed;
        }

        .brand {
          display: flex;
          align-items: center;
          width: 260px;
          min-height: 75px;
        }

        .brand img {
          display: block;
          width: 100%;
          max-width: 260px;
          height: 75px;
          object-fit: contain;
          object-position: left center;
        }

        nav {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        nav a,
        footer a {
          color: #171715;
          text-decoration: none;
          font-size: 11px;
          letter-spacing: 2px;
        }

        nav a:hover,
        footer a:hover {
          opacity: 0.55;
        }

        .hero {
          min-height: 620px;
          padding: 120px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: #e9e5dc;
        }

        .eyebrow {
          font-size: 11px;
          letter-spacing: 4px;
          margin-bottom: 28px;
        }

        .hero h1 {
          max-width: 950px;
          font-size: clamp(42px, 7vw, 82px);
          line-height: 1.1;
          letter-spacing: 2px;
        }

        .hero-text {
          margin-top: 25px;
          font-size: 15px;
          line-height: 1.8;
          letter-spacing: 1px;
        }

        .button {
          display: inline-block;
          margin-top: 40px;
          padding: 17px 32px;
          border: 1px solid #171715;
          color: #171715;
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 3px;
          transition: 0.3s;
        }

        .button:hover {
          background: #171715;
          color: #f6f3ed;
        }

        .philosophy,
        .collection,
        .story {
          padding: 120px 12%;
          text-align: center;
        }

        .philosophy h2,
        .collection h2,
        .story h2,
        .closing h2 {
          font-size: clamp(32px, 5vw, 55px);
          letter-spacing: 2px;
          line-height: 1.2;
        }
          
        .philosophy > p:last-child,
        .collection > p:not(.eyebrow),
        .story > p:not(.eyebrow) {
          max-width: 650px;
          margin: 25px auto 0;
          font-size: 15px;
          line-height: 2;
          color: #55534e;
        }

        .philosophy-divider {
  width: 65px;
  height: 1px;
  background: #171715;
  margin: 30px auto;
}
        .collection {
          background: #e9e5dc;
        }

      .coming-soon {
  display: inline-block;
  margin-top: 35px;
  padding: 13px 25px;
  border: 1px solid #171715;
  background: #171715;
  color: #ffffff;
  font-size: 10px;
  letter-spacing: 4px;
}
        .story {
          background: #f6f3ed;
        }

        .closing {
          padding: 100px 20px;
          text-align: center;
          background: #171715;
          color: #f6f3ed;
        }

        .closing p {
          margin-top: 25px;
          font-size: 11px;
          letter-spacing: 4px;
        }

        footer {
          padding: 65px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          text-align: center;
          background: #e9e5dc;
        }

        footer img {
          width: 55px;
          height: 55px;
          object-fit: contain;
        }

        footer p {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 19px;
          letter-spacing: 5px;
        }

        footer small {
          margin-top: 20px;
          font-size: 9px;
          letter-spacing: 2px;
          color: #77736b;
        }

        @media (max-width: 700px) {
          .header {
            flex-direction: column;
            padding: 15px 20px 25px;
          }

          .brand {
            width: 210px;
            justify-content: center;
          }

          .brand img {
            object-position: center;
          }

          nav {
            justify-content: center;
            flex-wrap: wrap;
            gap: 15px 20px;
          }

          nav a {
            font-size: 9px;
          }

          .hero {
            min-height: 520px;
            padding: 90px 20px;
          }

          .eyebrow {
            font-size: 9px;
            letter-spacing: 3px;
          }

          .hero-text {
            font-size: 13px;
          }

          .philosophy,
          .collection,
          .story {
            padding: 85px 8%;
          }

          .closing {
            padding: 80px 20px;
          }
        }
      `}</style>
    </main>
  );
}