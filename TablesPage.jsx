export default function TablesPage() {
  return (
    <div id="pg-tables" style={{display: "none"}}>
      <div className="top" style={{marginBottom: "12px"}}>
        <button className="sw" onClick={(event) => { setMode('3d') }}>
          {"3D view"}
        </button>
        <button className="sw" onClick={(event) => { setMode('2d') }}>
          {"2D view"}
        </button>
        <select id="flr" aria-label="Floor" onChange={(event) => { setFl(+event.currentTarget.value) }}>
          <option value="1">
            {"Floor 1"}
          </option>
          <option value="2">
            {"Floor 2"}
          </option>
        </select>
        <span id="adm">
          <button className="sw" onClick={(event) => { addT() }}>
            {"+ Add table"}
          </button>
        </span>
      </div>
      <div className="tg">
        <div className="card">
          <div id="v3"></div>
          <div id="v2"></div>
          <p className="mute" style={{fontSize: "13px", margin: "8px 0 0"}}>
            {"3D: drag to rotate, scroll or pinch to zoom, right-drag to pan. Tap a table to select it."}
          </p>
        </div>
        <div className="card" id="det"></div>
      </div>
    </div>
  )
}
