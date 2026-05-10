export default function WelcomeScreen({ onStart }) {
  return (
    <div className="welcome-screen">
      <p className="welcome-eyebrow">Avlokai · Automation Discovery</p>

      <h1 className="welcome-headline">
        What's eating your<br />team's time?
      </h1>

      <p className="welcome-sub">
        Eight quick questions. We'll map your biggest automation opportunities and send you a tailored report.
      </p>

      <div className="welcome-pills">
        <span className="welcome-pill">8 questions</span>
        <span className="welcome-pill">~3 minutes</span>
        <span className="welcome-pill">Free analysis</span>
      </div>

      <button className="welcome-btn" onClick={onStart}>
        Begin
      </button>
    </div>
  )
}
