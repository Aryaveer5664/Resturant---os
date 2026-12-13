export default function Landing() {
  return (
    <section id="land">
      <div className="nav">
        <div className="logo">
          {"Restaurant "}
          <b>
            {"OS"}
          </b>
        </div>
        <div>
          <button className="sw" onClick={(event) => { theme() }}>
            {"Theme"}
          </button>
          {' '}
          <button className="btn" onClick={(event) => { openApp() }}>
            {"Open live demo"}
          </button>
        </div>
      </div>
      <div className="hero">
        <div>
          <h1>
            {"Run your whole restaurant from one screen."}
          </h1>
          <p>
            {"Tables, orders, kitchen, billing and analytics in one premium platform. Phase 1 previews the dashboard with sample data."}
          </p>
          <div className="row">
            <button className="btn" onClick={(event) => { openApp() }}>
              {"Explore the dashboard"}
            </button>
            <button className="btn ghost" onClick={(event) => { document.getElementById('feat').scrollIntoView({behavior:'smooth'}) }}>
              {"See features"}
            </button>
          </div>
        </div>
        <div className="stage">
          <div className="floor" id="floor"></div>
        </div>
      </div>
      <div className="feat" id="feat"></div>
    </section>
  )
}
