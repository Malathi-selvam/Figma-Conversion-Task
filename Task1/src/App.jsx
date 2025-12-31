import "./App.css";
import TokenSalesSection from "./assets/TokenSalesSection";
import Features from "./assets/Features";
import Roadmap from "./assets/Roadmap";
import Advisers from "./assets/Advisers";
import StatsSection from "./assets/StatsSection.jsx";
import Contact from "./assets/Contact.jsx";
function App() {
  return (
    <>
      <div className="page">
        {/* Navbar */}
        <nav className="navbar">
          <div className="logo">
            <span className="logo-icon">⬡</span>
            <span>ironic</span>
          </div>

          <ul className="nav-links">
            <li>Home</li>
            <li>About</li>
            <li>Features</li>
            <li>Roadmap</li>
            <li>FAQ</li>
            <li>Insights</li>
          </ul>

          <button className="try-btn">Try it now</button>
        </nav>

        {/* Hero */}
        <section className="hero">
          <div className="hero-left">
            <span className="tag">A NEW SMART BLOCK CHAIN</span>

            <h1>
              Investing in <br />
              thing backed <br />
              by products
            </h1>

            <div className="actions">
              <button className="btn primary">Whitepaper</button>
              <button className="btn outline">Purchase Token</button>
            </div>
          </div>

          <div className="hero-right">
            <img src="hero.png" alt="Hero graphic" />
          </div>
        </section>
      </div>
      <TokenSalesSection />
      <Features />
      <Roadmap />
      <Advisers />
      <StatsSection />
      <Contact />
    </>
  );
}

export default App;
