const tastingModes = [
  { number: "01", title: "Cata rápida", detail: "Datos del vino y tu opinión personal.", time: "2 min" },
  { number: "02", title: "Cata media", detail: "Vista, nariz, boca y apreciación.", time: "5 min" },
  { number: "03", title: "Cata exhaustiva", detail: "Ficha técnica y análisis sensorial completo.", time: "10 min" },
];

export default function Home() {
  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="/" aria-label="Wine Notes inicio">
          <span className="brand-mark">W</span>
          <span>WINE NOTES</span>
        </a>
        <span className="topbar-note">TU DIARIO DE CATA</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">UN REGISTRO PERSONAL DEL VINO</p>
        <h1>Cada vino tiene<br /><em>una historia.</em></h1>
        <p className="hero-copy">Guardá tus degustaciones, ordená tus descubrimientos y construí tu propia biblioteca de vinos.</p>
        <div className="hero-actions">
          <a className="primary-button" href="#modalidades">Explorar fichas <span>↗</span></a>
          <span className="quiet-note">Tu biblioteca, a tu manera.</span>
        </div>
      </section>
      <section className="modes-section" id="modalidades">
        <div className="section-heading">
          <div><p className="eyebrow">EMPEZÁ A REGISTRAR</p><h2>Tres formas de catar.</h2></div>
          <p className="section-intro">Desde una impresión espontánea hasta un análisis detallado.</p>
        </div>
        <div className="mode-grid">
          {tastingModes.map((mode) => (
            <article className="mode-card" key={mode.number}>
              <span className="mode-number">{mode.number}</span>
              <div><h3>{mode.title}</h3><p>{mode.detail}</p></div>
              <span className="mode-time">{mode.time}</span>
            </article>
          ))}
        </div>
      </section>
      <footer className="footer"><span>WINE NOTES</span><span>Una biblioteca para tus sentidos.</span><span>BUENOS AIRES · ARGENTINA</span></footer>
    </main>
  );
}