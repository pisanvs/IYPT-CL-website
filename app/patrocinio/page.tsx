import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'IYPT Chile — Propuesta de Patrocinio',
  description: 'Propuesta de patrocinio en dos rondas para IYPT Chile 2026–27, con destino a la 40ª edición del IYPT en Auckland, Nueva Zelanda (2027).',
  robots: { index: false, follow: false },
};

const DECK_HTML = `
<style>
  :root {
    --paper: #FAFAF8;
    --paper-alt: #F1EDE2;
    --ink: #16232c;
    --ink-soft: #52616b;
    --ink-faint: #8b98a1;
    --line: rgba(22,35,44,0.16);
    --brass: #a8712f;
    --brass-tint: rgba(168,113,47,0.12);
    --band-dark-bg: #0b2038;
    --band-dark-bg-alt: #0e2740;
    --band-dark-text: #f2eee2;
    --band-dark-text-soft: #b7c3ce;
    --band-dark-line: rgba(242,238,226,0.16);
    --band-dark-brass: #d7a15f;

    --display: Georgia, 'Iowan Old Style', 'Palatino Linotype', 'Times New Roman', serif;
    --sans: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    --mono: ui-monospace, 'SF Mono', 'Cascadia Mono', Menlo, Consolas, monospace;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --paper: #0a0f16;
      --paper-alt: #111823;
      --ink: #e9e4d6;
      --ink-soft: #a7b0b8;
      --ink-faint: #6b7680;
      --line: rgba(255,255,255,0.14);
      --brass: #d7a15f;
      --brass-tint: rgba(215,161,95,0.14);
      --band-dark-bg: #122642;
      --band-dark-bg-alt: #163055;
    }
  }
  :root[data-theme="dark"] {
    --paper: #0a0f16;
    --paper-alt: #111823;
    --ink: #e9e4d6;
    --ink-soft: #a7b0b8;
    --ink-faint: #6b7680;
    --line: rgba(255,255,255,0.14);
    --brass: #d7a15f;
    --brass-tint: rgba(215,161,95,0.14);
    --band-dark-bg: #122642;
    --band-dark-bg-alt: #163055;
  }
  :root[data-theme="light"] {
    --paper: #FAFAF8;
    --paper-alt: #F1EDE2;
    --ink: #16232c;
    --ink-soft: #52616b;
    --ink-faint: #8b98a1;
    --line: rgba(22,35,44,0.16);
    --brass: #a8712f;
    --brass-tint: rgba(168,113,47,0.12);
    --band-dark-bg: #0b2038;
    --band-dark-bg-alt: #0e2740;
  }

  #patrocinio-deck * { box-sizing: border-box; }
  #patrocinio-deck {
    background: var(--paper);
    color: var(--ink);
    font-family: var(--sans);
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  #patrocinio-deck img, #patrocinio-deck svg, #patrocinio-deck canvas { max-width: 100%; display: block; }

  #patrocinio-deck .wrap {
    max-width: 760px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }
  #patrocinio-deck .wrap--wide { max-width: 920px; }

  #patrocinio-deck .band { padding: 5.5rem 0; position: relative; }
  #patrocinio-deck .band--alt { background: var(--paper-alt); }
  #patrocinio-deck .band--dark {
    background: linear-gradient(180deg, var(--band-dark-bg) 0%, var(--band-dark-bg-alt) 100%);
    color: var(--band-dark-text);
  }
  #patrocinio-deck .band--dark .ink-soft { color: var(--band-dark-text-soft); }
  #patrocinio-deck .band--dark .hairline { background: var(--band-dark-line); }
  #patrocinio-deck .band + .band { border-top: 1px solid var(--line); }
  #patrocinio-deck .band--dark + .band--dark { border-top: 1px solid var(--band-dark-line); }

  #patrocinio-deck .eyebrow {
    font-family: var(--mono);
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--brass);
    margin: 0 0 0.9rem;
  }
  #patrocinio-deck .band--dark .eyebrow { color: var(--band-dark-brass); }

  #patrocinio-deck h1, #patrocinio-deck h2, #patrocinio-deck h3 { font-family: var(--display); font-weight: 400; text-wrap: balance; margin: 0; }
  #patrocinio-deck h1 { font-size: clamp(2.2rem, 5vw, 3.4rem); line-height: 1.08; letter-spacing: -0.01em; }
  #patrocinio-deck h2 { font-size: clamp(1.7rem, 3.4vw, 2.35rem); line-height: 1.15; margin-bottom: 1.1rem; }
  #patrocinio-deck h3 { font-size: 1.28rem; line-height: 1.3; margin-bottom: 0.4rem; }

  #patrocinio-deck p { margin: 0 0 1rem; }
  #patrocinio-deck p:last-child { margin-bottom: 0; }
  #patrocinio-deck .lede { font-size: 1.14rem; color: var(--ink-soft); max-width: 62ch; }
  #patrocinio-deck .band--dark .lede { color: var(--band-dark-text-soft); }
  #patrocinio-deck .ink-soft { color: var(--ink-soft); }
  #patrocinio-deck .small { font-size: 0.86rem; }
  #patrocinio-deck .mono { font-family: var(--mono); font-variant-numeric: tabular-nums; }

  #patrocinio-deck a { color: inherit; }
  #patrocinio-deck .cta {
    display: inline-flex;
    align-items: center;
    gap: 0.5em;
    font-family: var(--sans);
    font-weight: 600;
    font-size: 0.98rem;
    padding: 0.85em 1.7em;
    border-radius: 3px;
    background: var(--brass);
    color: #fff9f0;
    text-decoration: none;
    letter-spacing: 0.01em;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    box-shadow: 0 6px 20px -8px rgba(168,113,47,0.5);
  }
  #patrocinio-deck .cta:hover { transform: translateY(-1px); box-shadow: 0 10px 26px -8px rgba(168,113,47,0.6); }
  #patrocinio-deck .cta--ghost {
    background: transparent;
    color: inherit;
    border: 1px solid var(--line);
    box-shadow: none;
  }
  #patrocinio-deck .band--dark .cta--ghost { border-color: var(--band-dark-line); }

  #patrocinio-deck .hairline { height: 1px; background: var(--line); border: none; margin: 3rem 0; }

  /* ---- hero ---- */
  #patrocinio-deck .hero {
    position: relative;
    min-height: 92vh;
    display: flex;
    align-items: center;
    background: linear-gradient(180deg, var(--band-dark-bg) 0%, var(--band-dark-bg-alt) 100%);
    color: var(--band-dark-text);
    overflow: hidden;
  }
  #patrocinio-deck .hero .wrap { position: relative; z-index: 1; padding-top: 4rem; padding-bottom: 4rem; }
  #patrocinio-deck .hero h1 { margin: 0.7rem 0 1.3rem; }
  #patrocinio-deck .hero .lede { color: var(--band-dark-text-soft); }
  #patrocinio-deck .hero-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 1.6rem;
    margin-top: 2.8rem;
    padding-top: 2.2rem;
    border-top: 1px solid var(--band-dark-line);
  }
  #patrocinio-deck .stat-figure { font-family: var(--mono); font-size: 1.7rem; color: var(--band-dark-brass); font-variant-numeric: tabular-nums; }
  #patrocinio-deck .stat-label { font-size: 0.8rem; color: var(--band-dark-text-soft); margin-top: 0.25rem; }
  #patrocinio-deck .hero-cta { margin-top: 2.4rem; display: flex; gap: 1rem; flex-wrap: wrap; }

  /* ---- stat row (light bands) ---- */
  #patrocinio-deck .stats-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
  }
  #patrocinio-deck .stats-row .stat-figure { color: var(--brass); }
  #patrocinio-deck .stats-row .stat-label { color: var(--ink-soft); }

  /* ---- roadmap ---- */
  #patrocinio-deck .roadmap { margin-top: 2.6rem; }
  #patrocinio-deck .roadmap-item {
    display: grid;
    grid-template-columns: 2.6rem 1fr;
    gap: 1.2rem;
    padding: 1.5rem 0;
    border-top: 1px solid var(--band-dark-line);
  }
  #patrocinio-deck .roadmap-item:last-child { border-bottom: 1px solid var(--band-dark-line); }
  #patrocinio-deck .roadmap-num {
    font-family: var(--mono);
    font-size: 0.95rem;
    color: var(--band-dark-brass);
    padding-top: 0.2rem;
  }
  #patrocinio-deck .roadmap-when {
    font-family: var(--mono);
    font-size: 0.76rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--band-dark-text-soft);
    margin-bottom: 0.3rem;
  }

  /* ---- people ---- */
  #patrocinio-deck .people-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 1.6rem;
    margin-top: 2.2rem;
  }
  #patrocinio-deck .person-card {
    border: 1px solid var(--line);
    border-radius: 4px;
    padding: 1.4rem;
    background: var(--paper);
  }
  #patrocinio-deck .person-role { font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--brass); font-family: var(--mono); margin-bottom: 0.6rem; }
  #patrocinio-deck .person-name { font-family: var(--display); font-size: 1.1rem; margin-bottom: 0.2rem; }
  #patrocinio-deck .person-tbd { color: var(--ink-faint); font-style: italic; }

  /* ---- partners ---- */
  #patrocinio-deck .partners-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-top: 2rem;
  }
  #patrocinio-deck .partner-chip {
    font-family: var(--display);
    font-size: 1.05rem;
    letter-spacing: 0.02em;
    border: 1px solid var(--line);
    border-radius: 3px;
    padding: 0.85em 1.4em;
    color: var(--ink-soft);
  }

  /* ---- tier table ---- */
  #patrocinio-deck .table-scroll { overflow-x: auto; margin-top: 2.2rem; }
  #patrocinio-deck table { border-collapse: collapse; width: 100%; min-width: 560px; }
  #patrocinio-deck th, #patrocinio-deck td { text-align: left; padding: 0.9rem 1rem; border-bottom: 1px solid var(--line); font-size: 0.95rem; vertical-align: top; }
  #patrocinio-deck thead th { font-family: var(--mono); font-size: 0.72rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-soft); border-bottom: 2px solid var(--line); }
  #patrocinio-deck .tier-price { font-family: var(--mono); font-size: 1.15rem; font-variant-numeric: tabular-nums; color: var(--brass); }
  #patrocinio-deck .check { color: var(--brass); }
  #patrocinio-deck .dash { color: var(--ink-faint); }

  /* ---- track cards ---- */
  #patrocinio-deck .track-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.4rem; margin-top: 2.2rem; }
  #patrocinio-deck .track-card { border: 1px solid var(--line); border-radius: 4px; padding: 1.6rem; }
  #patrocinio-deck .track-card--escalonado { border-color: var(--brass); background: var(--brass-tint); }
  #patrocinio-deck .track-tag { font-family: var(--mono); font-size: 0.7rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-soft); margin-bottom: 0.6rem; }

  /* ---- in-kind menu ---- */
  #patrocinio-deck .menu-list { list-style: none; margin: 2rem 0 0; padding: 0; display: grid; gap: 0.9rem; }
  #patrocinio-deck .menu-list li { padding-left: 1.6rem; position: relative; }
  #patrocinio-deck .menu-list li::before { content: "—"; position: absolute; left: 0; color: var(--brass); }
  #patrocinio-deck .band--dark .menu-list li::before { color: var(--band-dark-brass); }
  #patrocinio-deck .callout {
    margin-top: 2.2rem;
    padding: 1.5rem 1.7rem;
    border-left: 3px solid var(--brass);
    background: var(--brass-tint);
    border-radius: 0 4px 4px 0;
  }

  /* ---- scorecard ---- */
  #patrocinio-deck .scorecard { display: grid; gap: 1rem; margin-top: 2.2rem; }
  #patrocinio-deck .score-item {
    display: grid;
    grid-template-columns: 2.2rem 1fr;
    gap: 1rem;
    padding: 1.1rem 1.3rem;
    border: 1px solid var(--line);
    border-radius: 4px;
    align-items: start;
  }
  #patrocinio-deck .score-mark {
    width: 1.6rem; height: 1.6rem;
    border: 1.5px solid var(--brass);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--mono); font-size: 0.75rem; color: var(--brass);
  }
  #patrocinio-deck .score-goal { font-family: var(--mono); font-weight: 600; color: var(--brass); }
  #patrocinio-deck .gate-banner {
    margin-top: 2rem;
    text-align: center;
    padding: 1.4rem;
    font-family: var(--display);
    font-size: 1.15rem;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }
  #patrocinio-deck .band--dark .gate-banner { border-color: var(--band-dark-line); }

  /* ---- budget table ---- */
  #patrocinio-deck .budget-table td:last-child, #patrocinio-deck .budget-table th:last-child { text-align: right; font-family: var(--mono); font-variant-numeric: tabular-nums; }
  #patrocinio-deck .budget-total td { border-top: 2px solid var(--line); border-bottom: none; font-weight: 600; }
  #patrocinio-deck .budget-total .mono { font-size: 1.1rem; color: var(--brass); }
  #patrocinio-deck .source-note { color: var(--ink-faint); font-size: 0.55em; display: block; margin-top: 0.2rem; font-family: var(--sans); }

  /* ---- contact ---- */
  #patrocinio-deck .contact-fields { margin-top: 2.4rem; display: grid; gap: 0.9rem; max-width: 420px; }
  #patrocinio-deck .contact-field { display: flex; justify-content: space-between; gap: 1rem; padding: 0.9rem 0; border-bottom: 1px solid var(--band-dark-line); font-family: var(--mono); font-size: 0.92rem; }
  #patrocinio-deck .contact-field .k { color: var(--band-dark-text-soft); }

  #patrocinio-deck footer { padding: 2.5rem 0; text-align: center; font-size: 0.8rem; color: var(--ink-faint); }

  @media (max-width: 640px) {
    #patrocinio-deck .band { padding: 3.6rem 0; }
    #patrocinio-deck .hero { min-height: auto; padding: 5rem 0 3.5rem; }
  }
</style>

<div id="patrocinio-deck">

<section class="hero">
  <div class="wrap">
    <h1>En 2018, un colegio de Coyhaique llegó a Beijing y representó a Chile en el Mundial de la Física.</h1>
    <p class="lede">Desde entonces, no se ha vuelto a participar. En julio de 2027, Auckland recibe la 40ª edición del IYPT. Queremos que Chile vuelva para quedarse.</p>
    <div class="hero-stats">
      <div><div class="stat-figure mono">2018</div><div class="stat-label">Beijing, la última vez que Chile compitió</div></div>
      <div><div class="stat-figure mono">9</div><div class="stat-label">años sin un equipo chileno</div></div>
      <div><div class="stat-figure mono">2027</div><div class="stat-label">Auckland — el regreso</div></div>
      <div><div class="stat-figure mono">38+</div><div class="stat-label">países ya confirmados</div></div>
    </div>
    <div class="hero-cta">
      <a class="cta" href="#ronda-1">Ver cómo ser socio</a>
      <a class="cta cta--ghost" href="#programa">Ver el programa</a>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="reveal">
      <h2>Una nueva organización</h2>
      <p class="lede">El MIT trajo el IYPT a Chile en 2015. Lo que faltó fue una estructura local que no dependiera de una sola universidad para fondos y distribución: ahora sí la tenemos.</p>
      <p class="ink-soft">Esta vez el proyecto no cuelga de una sola universidad: tenemos un equipo independiente, nexo directo a los colegios, partners institucionales y llevamos meses de proceso para que los jóvenes salgan preparados a competir en tan solo unos meses.</p>
    </div>
  </div>
</section>

<section class="band band--alt">
  <div class="wrap">
    <div class="reveal">
      <h2>El "Mundial de la Física"</h2>
      <p class="lede">Lo primero: no es una olimpiada tradicional. Nada de pruebas escritas. Equipos de enseñanza media investigan durante meses preguntas como por qué una gota de agua flota sobre una plancha caliente, o por qué una cadena forma un arco en el aire antes de caer de un vaso. Con esto, se enfrentan en batallas físicas en vivo.</p>
      <p class="ink-soft">Cada <em>Physics Fight</em> enfrenta a tres equipos: uno presenta su investigación (Reporter), otro la ataca buscando el error (Opponent), y el último arbitra el intercambio (Reviewer). Los roles rotan: todos tienen que saber presentar, atacar, y arbitrar.</p>
      <div class="stats-row">
        <div><div class="stat-figure mono">1988</div><div class="stat-label">primer torneo internacional</div></div>
        <div><div class="stat-figure mono">2013</div><div class="stat-label">Reconocimiento de la IUPAP por su aporte a la educación en física</div></div>
        <div><div class="stat-figure mono">38+</div><div class="stat-label">países</div></div>
        <div><div class="stat-figure mono">17</div><div class="stat-label">problemas abiertos por año</div></div>
      </div>
      <p class="ink-soft" style="margin-top:2rem;">La edición 2027 — la 40ª — se realiza en Auckland, Nueva Zelanda, organizada por la Universidad de Auckland: el destino concreto al que apunta esta propuesta.</p>
    </div>
  </div>
</section>

<section class="band band--dark" id="programa">
  <div class="wrap">
    <div class="reveal">
      <h2>No es un solo evento. Es una serie de convocatorias.</h2>
      <p class="lede">Antes de llegar a las rondas clasificatorias, construimos el camino con una secuencia de instancias públicas. Cada una, un punto de visibilidad distinto para nuestros partners.</p>
      <div class="roadmap">
        <div class="roadmap-item">
          <div class="roadmap-num mono">01</div>
          <div>
            <div class="roadmap-when">Agosto 2026</div>
            <h3>Inauguración</h3>
            <p class="ink-soft">Lanzamiento público de IYPT Chile: presentamos el torneo, abrimos inscripciones y presentamos a los partners y socios fundadores a los colegios de todo el país.</p>
          </div>
        </div>
        <div class="roadmap-item">
          <div class="roadmap-num mono">02</div>
          <div>
            <div class="roadmap-when">Septiembre 2026 · fecha por confirmar</div>
            <h3>Hackathon de Física</h3>
            <p class="ink-soft">Un fin de semana intensivo donde equipos recién formados atacan en conjunto un puñado de los 17 problemas del año — formato de hackathon, no de clase: mentores circulando, resultados en vivo, sin certeza de qué va a funcionar.</p>
          </div>
        </div>
        <div class="roadmap-item">
          <div class="roadmap-num mono">03</div>
          <div>
            <div class="roadmap-when">Octubre · fecha por confirmar</div>
            <h3>Ceremonia</h3>
            <p class="ink-soft">Cierre simbólico de la etapa de reclutamiento y la apertura de la competencia real.</p>
          </div>
        </div>
        <div class="roadmap-item">
          <div class="roadmap-num mono">04</div>
          <div>
            <div class="roadmap-when">Diciembre 2026</div>
            <h3>Rondas clasificatorias</h3>
            <p class="ink-soft">Physics Fights presenciales entre los equipos inscritos, en distintas sedes para no concentrar todo en la Región Metropolitana.</p>
          </div>
        </div>
        <div class="roadmap-item">
          <div class="roadmap-num mono">05</div>
          <div>
            <div class="roadmap-when">Enero 2027</div>
            <h3>Final nacional</h3>
            <p class="ink-soft">Se define el equipo que representará a Chile — el evento de mayor asistencia y cobertura de toda la temporada.</p>
          </div>
        </div>
        <div class="roadmap-item">
          <div class="roadmap-num mono">06</div>
          <div>
            <div class="roadmap-when">Enero – Julio 2027</div>
            <h3>Entrenamiento del equipo ganador</h3>
            <p class="ink-soft">El equipo ganador tendrá acceso a laboratorios, mentores especializados en cada uno de los problemas, y materiales a disposición para preparar su participación.</p>
          </div>
        </div>
        <div class="roadmap-item">
          <div class="roadmap-num mono">07</div>
          <div>
            <div class="roadmap-when">Julio 2027</div>
            <h3>IYPT Internacional — Auckland</h3>
            <p class="ink-soft">El Team Chile compite en la 40ª edición del torneo, en la Universidad de Auckland, frente a delegaciones de más de 36 países.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="reveal">
      <h2>Gente que ya eligió estar en esto.</h2>
      <p class="lede">Nadie en esta mesa está de paso — cada uno trae algo que la versión anterior del proyecto no tuvo.</p>
      <div class="people-grid">
        <div class="person-card">
          <div class="person-role">Organizador</div>
          <div class="person-name">Max Morel</div>
          <p class="small ink-soft">Lidera la convocatoria.</p>
        </div>
        <div class="person-card">
          <div class="person-role">Representante oficial IYPT Chile</div>
          <div class="person-name">Marina Stepanova</div>
          <p class="small ink-soft">Directora de Astrofísica en la USACH. Es el nexo entre Chile y la organización internacional del torneo. Fue parte de los primeros torneos en Rusia.</p>
        </div>
        <div class="person-card">
          <div class="person-role">Coaching técnico</div>
          <div class="person-name">Mateusz Tarczynski</div>
          <p class="small ink-soft">Compitió en el IYPT internacional por Polonia. Preparará semanalmente a los equipos chilenos en el formato que vivió desde adentro.</p>
        </div>
        <div class="person-card">
          <div class="person-role">Físico académico, Universidad de la Serena</div>
          <div class="person-name">Maximiliano Montenegro</div>
          <p class="small ink-soft">Jurado y mentoría técnica en las rondas nacionales — el primero de un cuerpo académico que seguimos armando con PUC, U. de Chile y USACH.</p>
        </div>
        <div class="person-card">
          <div class="person-role">MIT '16</div>
          <div class="person-name">Sasha Churikova</div>
          <p class="small ink-soft">Formó parte del equipo que organizó el IYPT en Chile hasta 2019 — trae la memoria exacta de qué funcionó y qué no. Su vuelo a Chile es, literalmente, lo primero que financia la Ronda 1.</p>
        </div>
        <div class="person-card">
          <div class="person-role">Los estudiantes</div>
          <div class="person-name">De la Región Metropolitana a Magallanes</div>
          <p class="small ink-soft">Equipos de 3 a 5 estudiantes de enseñanza media, de cualquier colegio de Chile, sin costo de inscripción. Uno de ellos representará al país en 2027.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="band band--alt" id="red">
  <div class="wrap">
    <div class="reveal">
      <h2>La red de ciencia joven más grande de Chile ya está adentro.</h2>
      <p class="lede">No partimos de cero en alcance. Esta temporada se apoya en alianzas y figuras que ya mueven a audiencia científica joven en Chile, antes de sumar un solo peso de pauta paga.</p>
      <div class="stats-row">
        <div><div class="stat-figure mono">100K+</div><div class="stat-label">seguidores — creador científico juvenil <span class="ink-faint">(nombre en reserva)</span></div></div>
        <div><div class="stat-figure mono">65K+</div><div class="stat-label">seguidores — creador científico juvenil <span class="ink-faint">(nombre en reserva)</span></div></div>
      </div>
      <p class="small ink-soft" style="margin-top:1.4rem;">En conversaciones con estos y otros creadores de contenido enfocados en audiencia joven y científica. Identidades en reserva hasta confirmar participación — igual que hicimos con nuestros charlistas de TEDx.</p>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="reveal">
      <h2>Quiénes ya caminan con nosotros.</h2>
      <p class="lede">Contamos con el respaldo de académicos y espacios de estas instituciones para sostener el nivel de mentoría y evaluación que el torneo exige.</p>
      <div class="partners-strip">
        <div class="partner-chip">Pontificia Universidad Católica</div>
        <div class="partner-chip">Universidad de Chile</div>
        <div class="partner-chip">USACH</div>
        <div class="partner-chip">MIT</div>
      </div>
    </div>
  </div>
</section>

<section class="band band--dark" id="ronda-1">
  <div class="wrap wrap--wide">
    <div class="reveal">
      <h2>La base: $10.000.000 CLP para poner de pie la temporada.</h2>
      <p class="lede">Este monto financia la temporada completa — inauguración, hackathon, ceremonia y clasificatorias. Tu logo sale público desde el primer evento, antes de que te pidamos nada más.</p>
      <div class="table-scroll">
        <table>
          <thead>
            <tr><th></th><th>Bronce</th><th>Plata</th><th>Oro</th></tr>
          </thead>
          <tbody>
            <tr><td>Aporte</td><td class="tier-price">$2.000.000</td><td class="tier-price">$4.000.000</td><td class="tier-price">$6.000.000</td></tr>
            <tr><td>Logo en sitio web y RRSS</td><td class="check">✓</td><td class="check">✓</td><td class="check">✓</td></tr>
            <tr><td>Mención en materiales oficiales</td><td class="check">✓</td><td class="check">✓</td><td class="check">✓</td></tr>
            <tr><td>Presencia en la final nacional (stand / activación)</td><td class="dash">—</td><td class="check">✓</td><td class="check">✓</td></tr>
            <tr><td>Reconocimiento destacado + contenido RRSS colaborativo</td><td class="dash">—</td><td class="dash">—</td><td class="check">✓</td></tr>
          </tbody>
        </table>
      </div>

      <div class="track-cards">
        <div class="track-card">
          <div class="track-tag">Opción A</div>
          <h3>Aporte único</h3>
          <p class="small ink-soft">Tu compromiso es este. No incluye participación en la fase internacional. Ideal si quieres respaldar la temporada nacional y no necesariamente el viaje internacional.</p>
        </div>
        <div class="track-card track-card--escalonado">
          <div class="track-tag">Opción B</div>
          <h3>Aporte escalonado</h3>
          <p class="small ink-soft">Partes en el mismo nivel, pero indicas interés real en llegar hasta Auckland. Si la temporada cumple sus metas (ver más abajo), te invitamos a escalar tu aporte para la Ronda 2 — con libertad de no hacerlo.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="reveal">
      <h2>No todo aporte tiene que ser en dinero.</h2>
      <p class="lede">Si un aporte en efectivo no calza con tu organización ahora, hay formas igual de valiosas de ser parte — y cuentan para tu nivel de patrocinio (Bronce, Plata u Oro), no son un simple gesto aparte.</p>
      <ul class="menu-list">
        <li>Materiales y equipo de laboratorio para los 17 problemas</li>
        <li>Venue, audio/video o catering para la final nacional</li>
        <li>Transporte para equipos de regiones a las rondas clasificatorias</li>
        <li>Mentoría técnica o jueces para los Physics Fights</li>
        <li>Diseño, fotografía/video, o cobertura de prensa</li>
        <li>Merch del equipo (uniformes, credenciales) o premios</li>
      </ul>
      <div class="callout">
        <p style="margin:0;"><strong>¿Tienes una idea distinta?</strong> Escríbenos directamente y lo conversamos!</p>
      </div>
    </div>
  </div>
</section>

<section class="band band--alt">
  <div class="wrap">
    <div class="reveal">
      <h2>Tres de cinco metas desbloquean la siguiente etapa.</h2>
      <p class="lede">No te pedimos que financies el viaje a Auckland especulativamente. Revisamos estas cinco métricas en <strong>enero de 2027</strong> — si cumplimos al menos tres, la Ronda 2 se activa para quienes eligieron el aporte escalonado.</p>
      <div class="scorecard">
        <div class="score-item"><div class="score-mark">1</div><div><span class="score-goal mono">20 equipos</span> demuestran interés en participar <span class="ink-faint">(previo a selección)</span></div></div>
        <div class="score-item"><div class="score-mark">2</div><div>equipos presentes en al menos <span class="score-goal mono">5 regiones</span> de Chile, más allá de la Región Metropolitana <span class="ink-faint">(por definir)</span></div></div>
        <div class="score-item"><div class="score-mark">3</div><div><span class="score-goal mono">100K+</span> alcance en redes sociales + sitio web</div></div>
        <div class="score-item"><div class="score-mark">4</div><div>menciones de prensa cubriendo el torneo</div></div>
        <div class="score-item"><div class="score-mark">5</div><div>final nacional realizada con éxito</div></div>
      </div>
      <div class="gate-banner">3 de 5 → Ronda 2 se activa</div>
    </div>
  </div>
</section>

<section class="band band--dark">
  <div class="wrap wrap--wide">
    <div class="reveal">
      <h2>Internacional: llevar al equipo Chile a Auckland.</h2>
      <p class="lede">Solo se activa si cumplimos la meta anterior. El aporte sugerido es <strong>≈3× tu nivel de Ronda 1</strong> (Bronce → +$6.000.000, Plata → +$12.000.000, Oro → +$18.000.000) — un múltiplo elegido porque coincide, casi exacto, con el costo real estimado de la delegación.</p>
      <ul class="menu-list">
        <li>Vuelos internacionales (7 personas — 5 estudiantes + 2 profesores/coaches)</li>
        <li>Alojamiento y viáticos en Auckland (~10 noches)</li>
        <li>Inscripción / cuotas IYPT</li>
        <li>Visas y seguros de viaje</li>
        <li>Honorarios mentores/jueces galardonados</li>
        <li>Escalamiento del evento nacional</li>
        <li>Contingencia (10%)</li>
      </ul>
      <div class="gate-banner">Total Ronda 2 — ≈ $28.800.000</div>
      <p class="small ink-soft" style="margin-top:1.2rem;">Cifras estimadas, sujetas a confirmación con cotizaciones reales. Se aceptan también aportes en especie.</p>
      <p class="small" style="margin-top:2rem; border-top:1px solid var(--band-dark-line); padding-top:1.4rem;"><strong>Sobre la libertad de salida:</strong> si elegiste el aporte escalonado y decides no continuar en la Ronda 2 una vez activada, no pierdes nada de lo ya aportado — pero sí dejas de figurar en los materiales oficiales de ahí en adelante. Quienes eligieron el aporte único desde el inicio nunca están sujetos a esta cláusula.</p>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="reveal">
      <h2>Escríbenos y armamos la propuesta a tu medida.</h2>
      <p class="lede">Beijing fue hace nueve años. Auckland puede ser la próxima vez que Chile esté en la sala — con tu nombre en la delegación que lo hizo posible.</p>
      <p class="ink-soft">Con gusto agendamos una conversación para revisar niveles, aporte en especie, o cualquier variación de esta propuesta.</p>
      <div class="contact-fields" style="max-width:none;">
        <div class="contact-field" style="border-color:var(--line);"><span class="k" style="color:var(--ink-soft);">Correo</span><span>maxmorel@pisanvs.cl</span></div>
        <div class="contact-field" style="border-color:var(--line);"><span class="k" style="color:var(--ink-soft);">Teléfono</span><span>+56 9 3423 5849</span></div>
        <div class="contact-field" style="border-color:var(--line);"><span class="k" style="color:var(--ink-soft);">Sitio</span><span>iypt.cl</span></div>
      </div>
    </div>
  </div>
</section>

<footer>IYPT Chile — Propuesta de patrocinio · documento interno, no distribuir sin autorización.</footer>

</div>
`;

export default function PatrocinioPage() {
  return <div dangerouslySetInnerHTML={{ __html: DECK_HTML }} />;
}
