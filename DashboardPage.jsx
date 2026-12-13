export default function DashboardPage() {
  return (
    <div id="pg-dash">
      <div className="kpis" id="kpis"></div>
      <div className="grid">
        <div className="card">
          <h3>
            {"Revenue trend"}
          </h3>
          <div id="chart"></div>
        </div>
        <div className="card">
          <h3>
            {"Table status"}
          </h3>
          <div id="tstat"></div>
        </div>
      </div>
      <div className="grid">
        <div className="card">
          <h3>
            {"Best-selling dishes"}
          </h3>
          <div id="best"></div>
        </div>
        <div className="card">
          <h3>
            {"Recent activity"}
          </h3>
          <ul className="act" id="act"></ul>
        </div>
      </div>
    </div>
  )
}
