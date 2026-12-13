export default function Sidebar() {
  return (
    <aside className="side" id="side">
      <div className="logo">
        {"Restaurant "}
        <b>
          {"OS"}
        </b>
      </div>
      <div className="mute" id="rn" style={{padding: "0 10px 12px", fontSize: "13px"}}></div>
      <div id="navs"></div>
    </aside>
  )
}
