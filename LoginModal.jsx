export default function LoginModal() {
  return (
    <div id="login" className="ov">
      <div className="card box">
        <h3>
          {"Sign in (demo)"}
        </h3>
        <p className="mute">
          {"Demo login only. This is not secure authentication. Choose a role to explore."}
        </p>
        <input id="nm" maxLength="30" placeholder="Your name" autoComplete="off" />
        <div className="rl" id="roles"></div>
        <button className="sw" style={{marginTop: "12px"}} onClick={(event) => { document.getElementById('login').style.display='none' }}>
          {"Cancel"}
        </button>
      </div>
    </div>
  )
}
