const plans = Array.from({ length: 20 }, (_, i) => i + 1);

export default function Home() {
  return (
    <main className="page">
      <header className="header">
        <div className="logo">J&J</div>
        <div>
          <div className="eyebrow">PLANNING SYSTEM v1.0</div>
          <h1>Jake & Josh Text About Plans</h1>
        </div>
        <div className="status">
          <span className="dot" />
          LIVE
        </div>
      </header>

      <section className="feed">
        {plans.map((plan) => (
          <article className="plan-card" key={plan}>
            <div className="card-header">
              <span>PLAN #{String(plan).padStart(3, "0")}</span>
              <span>SYNCED JUST NOW</span>
            </div>

            <img
              src="/banner.jpg"
              alt="Jake and Josh"
              className="banner"
            />

            <div className="card-content">
              <div className="tag">GROUP CHAT</div>
              <h2>Jake & Josh Text About Plans</h2>
              <p>
                A highly sophisticated platform for determining what
                Jake and Josh are doing.
              </p>
            </div>

            <div className="card-footer">
              <span>● 2 PARTICIPANTS</span>
              <span>● STATUS: PENDING</span>
            </div>
          </article>
        ))}
      </section>

      <footer>
        <span>JAKE & JOSH PLANNING INFRASTRUCTURE</span>
        <span>ALL SYSTEMS OPERATIONAL</span>
      </footer>
    </main>
  );
}
