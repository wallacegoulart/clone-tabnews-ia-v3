export default function Home() {
  return (
    <>
<header>
    <nav className="wrap" aria-label="Navegação principal">
      <a className="brand" href="#inicio">NAÇÃO <span>RUBRO-NEGRA</span></a>
      <a className="nav-link" href="#homenagem">A homenagem ↗</a>
    </nav>
  </header>
  <main>
    <section className="hero" id="inicio">
      <div className="wrap hero-content">
        <div className="eyebrow">Uma homenagem imaginada · Brasileirão 2026</div>
        <h1>O sonho<br />é <span>rubro</span><br />negro.</h1>
        <p className="intro">Uma página para celebrar a paixão que move milhões e imaginar mais um capítulo inesquecível da história do Flamengo.</p>
        <a className="button" href="#homenagem">Sinta essa paixão <span aria-hidden="true">↘</span></a>
        <div className="hero-bottom"><strong>FLAMENGO<br />ATÉ O FIM.</strong><span>Uma nação. Uma paixão.</span></div>
      </div>
    </section>
    <section className="story" id="homenagem">
      <div className="wrap story-grid">
        <div><div className="eyebrow">De coração rubro-negro</div><h2>O sonho de<br />uma nação.</h2></div>
        <div className="story-copy"><p>Do primeiro ao último apito, o Flamengo carrega a força de uma torcida que canta, acredita e transforma cada jogo em uma história.</p><p>Esta homenagem imagina a festa pelo Brasileirão de 2026 e celebra o sentimento que acompanha o time em cada partida.</p><div className="signature">Uma vez Flamengo, sempre Flamengo.</div></div>
      </div>
    </section>
  </main>
  <footer><div className="wrap"><span>Feito por e para a Nação Rubro-Negra.</span><span>Homenagem independente · 2026</span></div></footer>
    </>
  );
}
