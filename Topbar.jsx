export default function Topbar() {
  return (
    <div className="top">
      <button className="sw menu" onClick={(event) => { document.getElementById('side').classList.toggle('open') }}>
        {"Menu"}
      </button>
      <h2 id="ttl">
        {"Dashboard"}
      </h2>
      <select id="br" aria-label="Branch" onChange={(event) => { brChange() }}></select>
      <select id="rg" aria-label="Date range" onChange={(event) => { draw() }}>
        <option value="7">
          {"Last 7 days"}
        </option>
        <option value="14">
          {"Last 14 days"}
        </option>
        <option value="30">
          {"Last 30 days"}
        </option>
      </select>
      <button className="sw" onClick={(event) => { theme() }}>
        {"Theme"}
      </button>
      <button className="sw" id="lnow" style={{display: "none"}} onClick={(event) => { lockNow() }}>
        {"🔒 Lock now"}
      </button>
      <button className="sw" onClick={(event) => { location.reload() }}>
        {"Reset demo"}
      </button>
      <span className="sw" id="who"></span>
      <button className="sw" onClick={(event) => { logout() }}>
        {"Log out"}
      </button>
    </div>
  )
}
