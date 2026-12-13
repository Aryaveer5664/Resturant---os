export default function LockModal() {
  return (
    <div id="lk" className="ov" style={{zIndex: "70"}}>
      <div className="card box">
        <h3 id="lkt"></h3>
        <p className="mute" id="lkm"></p>
        <input id="lk1" type="password" maxLength="64" autoComplete="off" />
        <input id="lk2" type="password" maxLength="64" placeholder="Confirm password" autoComplete="off" />
        <button className="btn" id="lko">
          {"OK"}
        </button>
        {' '}
        <button className="sw" id="lkc2">
          {"Cancel"}
        </button>
      </div>
    </div>
  )
}
