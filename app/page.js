import { Suspense } from "react";
import Celebration from "./celebration";


async function getTotal() {
  try {
    const response = await fetch("https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1", {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const total = response.headers.get("x-pagination-total-rows");
    if (!total || !/^\d+$/.test(total)) return null;
    return Number(total).toLocaleString("pt-BR");
  } catch {
    return null;
  }
}

async function ContentTotal() {
  const total = await getTotal();

  return <><strong>{total ?? "Indisponível no momento"}</strong><span className="stat-caption">{total ? "ideias, histórias e aprendizados compartilhados." : "Não foi possível consultar a API agora."}</span></>;
}

export default function Home() {
  return (
    <>
      <Celebration />
      <header className="header"><div className="container"><a className="brand" href="/" aria-label="TabNews, página inicial"><span className="brand-mark">T<span>N</span></span> tabnews<span className="brand-dot">.</span></a><span className="header-note">UM LUGAR PARA COMPARTILHAR</span></div></header>
      <main className="container main">
        <div className="content">
          <div className="status"><span /> EM CONSTRUÇÃO</div>
          <h1>Estamos<br /><span>construindo</span><br />algo por aqui<span className="period">.</span></h1>
          <p className="description">Estamos neste exato momento reconstruindo o TabNews, um lugar na intenert para quem trabalha com tecnologia e precisa consumir conteúdos com valor concreto</p>
          <div className="divider" />
          <div className="bottom">
            <div className="stat"><span className="stat-label">CONTEÚDOS PUBLICADOS NO TABNEWS</span><Suspense fallback={<><strong>Carregando...</strong><span className="stat-caption">Consultando a API do TabNews.</span></>}><ContentTotal /></Suspense></div>
            <a className="button" href="https://www.tabnews.com.br/">Visitar o TabNews <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="art" aria-hidden="true"><div className="art-grid" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-card"><span className="card-top">&lt; EM PROGRESSO /&gt;</span><div className="brackets">[ <span>✳</span> ]</div><div className="card-bottom"><span>BOAS IDEIAS<br />LEVAM TEMPO.</span><span>01 / 01</span></div></div><span className="art-caption">CONHECIMENTO EM CONSTRUÇÃO · DESDE AGORA</span></div>
      </main>
      <footer className="container footer"><span>FEITO PARA QUEM CONSTRÓI.</span><span>ATÉ LOGO <span aria-hidden="true">✳</span></span></footer>
    </>
  );
}
