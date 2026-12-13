export default function SettingsPage() {
  return (
    <div id="pg-settings" style={{display: "none"}}>
      <div className="card" style={{maxWidth: "460px"}}>
        <h3>
          {"Restaurant settings"}
        </h3>
        <label>
          {"Restaurant name"}
          <input id="sn" maxLength="40" />
        </label>
        <label>
          {"GST %"}
          <input id="sg" type="number" min="0" max="28" step="0.5" />
        </label>
        <label>
          {"Service charge %"}
          <input id="ss" type="number" min="0" max="20" step="0.5" />
        </label>
        <button className="btn" onClick={(event) => { saveS() }}>
          {"Save settings"}
        </button>
        <p className="mute">
          {"Demo only: settings live in memory and reset when the page is refreshed."}
        </p>
      </div>
    </div>
  )
}
