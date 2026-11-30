const portfolio = {
  tema: {
    corPrimaria: "#2563eb",
    corFundo: "#0f172a",
    corCard: "#1e293b",
    corTexto: "#f8fafc"
  },
  perfil: {
    nome: "José Fabiano Santos Gomes",
    cargo: "Desenvolvimento de Software | Redes | Cibersegurança",
    resumo: "Estudante do SENAI com prática em laboratórios Cisco, servidores, desenvolvimento web e testes de segurança. Aprendo rápido e gosto de entender como os sistemas funcionam por dentro.",
    disponivel: "Buscando estágio ou CLT em Aracaju, SE",
    foto: "", // ex.: "./assets/foto.jpg"
    links: [
      { rotulo: "GitHub", url: "https://github.com/josefgomes9-collab" },
      { rotulo: "LinkedIn", url: "https://linkedin.com/in/josefabiano-dev" }
    ]
  },
  secoes: [
    {
      id: "sobre",
      titulo: "Sobre mim",
      tipo: "texto",
      conteudo: "Estudante de Desenvolvimento de Software pelo SENAI, com experiência prática em laboratórios de redes, configuração de servidores, desenvolvimento web e fundamentos de cibersegurança. Tenho conhecimentos em Windows, Linux, redes de computadores, banco de dados e lógica de programação, além de projetos acadêmicos voltados para testes de segurança, proteção de sistemas e desenvolvimento de aplicações. Busco meu primeiro emprego como estagiário ou jovem aprendiz, para desenvolver minhas habilidades, ganhar experiência prática e contribuir com dedicação."
    },
    {
      id: "habilidades",
      titulo: "Habilidades",
      tipo: "grupos",
      itens: [
        { titulo: "Desenvolvimento", itens: ["Python (intermediário)", "SQL (intermediário)", "Lógica de Programação", "HTML & CSS", "JavaScript", "Git & GitHub"] },
        { titulo: "Infraestrutura e redes", itens: ["Redes de Computadores (intermediário)", "Laboratório Cisco", "Configuração de servidores", "Windows e Linux", "Manutenção básica de computadores"] },
        { titulo: "Cibersegurança", itens: ["Testes básicos de invasão (pentest)", "Análise de vulnerabilidades", "Proteção de sistemas"] },
        { titulo: "Suporte e organização", itens: ["Suporte técnico ao usuário", "Atendimento ao cliente", "Pacote Office (Excel, Word e PowerPoint)", "Organização de processos e documentos"] },
        { titulo: "Idiomas", itens: ["Espanhol avançado", "Inglês básico"] }
      ]
    },
    {
      id: "projetos",
      titulo: "Projetos e atividades",
      tipo: "cards",
      itens: [
        {
          titulo: "Infraestrutura e Redes",
          descricao: "Configuração de servidores e redes em laboratório Cisco, com troubleshooting e suporte técnico em ambientes simulados.",
          tags: ["Cisco", "Servidores", "Troubleshooting"]
        },
        {
          titulo: "Cibersegurança",
          descricao: "Testes básicos de invasão, análise de vulnerabilidades e projetos acadêmicos de proteção de sistemas.",
          tags: ["Pentest", "Vulnerabilidades", "Linux"]
        },
        {
          titulo: "Desenvolvimento de Software",
          descricao: "Criação de websites e bancos de dados, com projetos de front-end e back-end.",
          tags: ["Front-end", "Back-end", "SQL"],
          link: "https://github.com/josefgomes9-collab"
        }
      ]
    },
    {
      id: "formacao",
      titulo: "Formação",
      tipo: "linha",
      itens: [
        { titulo: "\Tecnico em Desenvolvimento de Software", subtitulo: "  SENAI", periodo: "03/2024 até 12/2026" },
        { titulo: "Ensino Médio", subtitulo: "  SESI", periodo: "02/2024 até 12/2026" }
      ]
    },
    {
      id: "cursos",
      titulo: "Cursos e certificações",
      tipo: "linha",
      itens: [
        { titulo: "Redes de Computadores (CCNA Básico)", subtitulo: "  Cisco Networking", periodo: "Concluído" },
        { titulo: "Cibersegurança Pentest", subtitulo: "  Solyd", periodo: "Concluído" },
        { titulo: "Cibersegurança", subtitulo: "  DIO", periodo: "Concluído" },
        { titulo: "Desenvolvimento Python", subtitulo: "  Curso em Vídeo", periodo: "Concluído" },
        { titulo: "SQL Workbench", subtitulo: "  SENAI", periodo: "Concluído" }
      ]
    },
    {
      id: "contato",
      titulo: "Contato",
      tipo: "contato",
      conteudo: "Estou buscando minha primeira oportunidade como estagiário ou jovem aprendiz. Se a sua equipe tem uma vaga, vou adorar conversar.",
      links: [
        { rotulo: "LinkedIn", url: "https://linkedin.com/in/josefabiano-dev" },
        { rotulo: "GitHub", url: "https://github.com/josefgomes9-collab" }
      ]
    }
  ]
};
 
const esc = (t = "") =>
  String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
 
function carregarPortfolio() {
  aplicarTema(portfolio.tema);
  renderizarPerfil(portfolio.perfil, document.getElementById("topo"));
  renderizarSecoes(portfolio.secoes || [], document.getElementById("navegacao"), document.getElementById("conteudo"));
  document.getElementById("rodape").textContent =
    `© ${new Date().getFullYear()} ${portfolio.perfil.nome}. Todos os direitos reservados.`;
  destacarNavegacao();
}
 
function aplicarTema(tema = {}) {
  const root = document.documentElement;
  if (tema.corPrimaria) root.style.setProperty("--cor-primaria", tema.corPrimaria);
  if (tema.corFundo) root.style.setProperty("--cor-fundo", tema.corFundo);
  if (tema.corCard) root.style.setProperty("--cor-card", tema.corCard);
  if (tema.corTexto) root.style.setProperty("--cor-texto", tema.corTexto);
}
 
function renderizarPerfil(perfil = {}, container) {
  document.title = perfil.nome ? `${perfil.nome} | Portfólio` : "Portfólio";
 
  const links = (perfil.links || [])
    .map((l, i) => `<a class="btn ${i ? "secundario" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.rotulo)}</a>`)
    .join("");
 
  const habilidades = (portfolio.secoes.find((s) => s.id === "habilidades")?.itens || [])
    .flatMap((g) => g.itens || []).slice(0, 4);
 
  const linhas = [
    `<span class="c">// perfil.json</span>`,
    `<span class="k">const</span> dev = {`,
    `  nome: <span class="s">"${esc(perfil.nome)}"</span>,`,
    `  foco: [<span class="s">"Web"</span>, <span class="s">"Redes"</span>, <span class="s">"Segurança"</span>],`,
    `  stack: [${habilidades.map((h) => `<span class="s">"${esc(h)}"</span>`).join(", ")}],`,
    `  formacao: <span class="s">"SENAI"</span>,`,
    `  aprendendo: <span class="k">true</span>`,
    `};`
  ];
  const codigo = linhas
    .map((l, i) => `<span class="l" style="animation-delay:${0.15 + i * 0.14}s">${l}</span>`)
    .join("");
 
  const foto = perfil.foto
    ? `<img class="avatar" src="${esc(perfil.foto)}" alt="Foto de ${esc(perfil.nome)}" onerror="this.remove()" />`
    : "";
 
  container.innerHTML = ` <div class="hero-info">
      ${perfil.disponivel ? `<p class="status">${esc(perfil.disponivel)}</p>` : ""}
      <h1>${esc(perfil.nome || "Seu Nome")}</h1>
      <p class="cargo">${esc(perfil.cargo)}</p>
      <p class="resumo">${esc(perfil.resumo)}</p>
      <div class="links">${links}</div>
    </div>
    <div class="codigo" aria-hidden="true">
      <div class="codigo-topo"><i></i><i></i><i></i><span>perfil.js</span>${foto}</div>
      <pre>${codigo}</pre>
    </div>
  `;
}
 
function renderizarSecoes(secoes, navEl, mainEl) {
  navEl.innerHTML = [`<a href="#topo">Início</a>`]
    .concat(secoes.map((s) => `<a href="#${esc(s.id)}">${esc(s.titulo)}</a>`))
    .join("");
 
  const tags = (arr = []) => arr.map((t) => `<li class="tag">${esc(t)}</li>`).join("");
 
  mainEl.innerHTML = secoes
    .map((secao) => {
      let corpo = "";
      switch (secao.tipo) {
        case "texto":
          corpo = `<div class="card-box"><p>${esc(secao.conteudo)}</p></div>`;
          break;
        case "lista":
          corpo = `<ul class="lista-tags">${tags(secao.itens)}</ul>`;
          break;
        case "grupos":
          corpo = `<div class="grupos">${(secao.itens || [])
            .map((g) => `<div class="grupo"><h3>${esc(g.titulo)}</h3><ul class="lista-tags">${tags(g.itens)}</ul></div>`)
            .join("")}</div>`;
          break;
        case "cards":
          corpo = `<div class="grid-cards">${(secao.itens || [])
            .map((item) => `
              <article class="projeto-card">
                <h3>${esc(item.titulo || "Sem título")}</h3>
                <p>${esc(item.descricao)}</p>
                <ul class="lista-tags">${tags(item.tags)}</ul>
                ${item.link ? `<a class="ver" href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">Ver projeto</a>` : ""}
              </article>`)
            .join("")}</div>`;
          break;
        case "linha":
          corpo = `<ol class="linha">${(secao.itens || [])
            .map((it) => `<li><div><strong>${esc(it.titulo)}</strong><span>${esc(it.subtitulo)}</span></div><em>${esc(it.periodo)}</em></li>`)
            .join("")}</ol>`;
          break;
        case "contato":
          corpo = `<div class="card-box contato"><p>${esc(secao.conteudo)}</p>
            <div class="links">${(secao.links || portfolio.perfil.links || [])
              .map((l, i) => `<a class="btn ${i ? "secundario" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.rotulo)}</a>`)
              .join("")}</div></div>`;
          break;
        default:
          corpo = `<div class="card-box"><p>Tipo de seção "${esc(secao.tipo)}" ainda não suportado.</p></div>`;
      }
      return `<section id="${esc(secao.id)}" class="secao"><h2>${esc(secao.titulo)}</h2>${corpo}</section>`;
    })
    .join("");
}
 
function destacarNavegacao() {
  const links = [...document.querySelectorAll(".nav a")];
  const alvos = [document.getElementById("topo"), ...document.querySelectorAll(".secao")];
  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === `#${e.target.id}`));
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  alvos.forEach((el) => el && obs.observe(el));
}
 
carregarPortfolio();
 