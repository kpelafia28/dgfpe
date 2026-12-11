const forms = [
  {
    number: "01",
    category: "Audit & planification",
    title: "Grille d’audit budgétaire et de planification",
    subtitle: "Stratégie genre",
    description:
      "Évaluez l’intégration de la budgétisation sensible au genre, le suivi des lignes budgétaires et la prise en compte du genre dans les programmes.",
    url: "https://ee.kobotoolbox.org/x/LmJlcDVv",
    accent: "sage",
    icon: "01",
  },
  {
    number: "02",
    category: "Entretien interne",
    title: "Guide d’entretien interne",
    subtitle: "Cadres, directions et CFG",
    description:
      "Destiné aux directeurs techniques, chefs de service, cadres de la DAF, de la DRH, de la planification et aux membres de la CFG.",
    url: "https://ee.kobotoolbox.org/x/Tk6vRk0Y",
    accent: "blue",
    icon: "02",
  },
  {
    number: "03",
    category: "Auto-évaluation",
    title: "Questionnaire individuel",
    subtitle: "Compétences Genre & BSG",
    description:
      "Faites le point sur vos connaissances et compétences en matière de genre et de budgétisation sensible au genre.",
    url: "https://ee.kobotoolbox.org/x/EKaALriA",
    accent: "peach",
    icon: "03",
  },
  {
    number: "04",
    category: "Entretien externe",
    title: "Guide d’entretien externe",
    subtitle: "Secteur privé",
    description:
      "Recueillez les perspectives et expériences des acteurs du secteur privé sur les enjeux de genre.",
    url: "https://ee.kobotoolbox.org/x/FfAiSJXH",
    accent: "lilac",
    icon: "04",
  },
  {
    number: "05",
    category: "Audit des ressources humaines",
    title: "Grille d’audit statistique",
    subtitle: "Ressources humaines (GRH)",
    description:
      "Examinez les données statistiques des ressources humaines sous l’angle de l’égalité et du genre.",
    url: "https://ee.kobotoolbox.org/x/0ECI966t",
    accent: "yellow",
    icon: "05",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      <path
        d="M4.5 10h10.75M10 4.75 15.25 10 10 15.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FormCard({ form }) {
  return (
    <article className={`form-card form-card--${form.accent}`}>
      <div className="card-topline">
        <span className="card-number">{form.number}</span>
        <span className="card-category">{form.category}</span>
      </div>

      <div className="card-mark" aria-hidden="true">
        <span>{form.icon}</span>
      </div>

      <div className="card-copy">
        <h2>{form.title}</h2>
        <p className="card-subtitle">{form.subtitle}</p>
        <p className="card-description">{form.description}</p>
      </div>

      <a
        className="card-link"
        href={form.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ouvrir le formulaire : ${form.title} (${form.subtitle}), dans un nouvel onglet`}
      >
        <span>Accéder au formulaire</span>
        <ArrowIcon />
      </a>
    </article>
  );
}

export default function App() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Accueil, Formulaires Genre et BSG">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            <strong>Collecte</strong>
            <span>GENRE &amp; BSG</span>
          </span>
        </a>
        <div className="header-note">
          <span className="status-dot" />
          <span>Portail de formulaires</span>
        </div>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <div className="intro-copy">
          <p className="eyebrow">Espace de collecte · Stratégie genre</p>
          <h1 id="page-title">
            Faire avancer
            <br />
            <span>l’égalité, ensemble.</span>
          </h1>
          <p className="intro-description">
            Retrouvez ici les outils de collecte pour évaluer l’intégration du
            genre, renforcer la budgétisation sensible au genre et mieux
            comprendre les pratiques.
          </p>
        </div>
        <div className="intro-aside" aria-label="5 formulaires disponibles">
          <span className="aside-number">05</span>
          <span className="aside-label">formulaires<br />à votre disposition</span>
          <span className="aside-rule" />
          <span className="aside-small">Choisissez un outil<br />pour commencer</span>
        </div>
      </section>

      <section className="forms-section" aria-labelledby="forms-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Les outils</p>
            <h2 id="forms-title">Choisissez votre formulaire</h2>
          </div>
          <p className="section-hint">
            Chaque formulaire s’ouvrira dans un nouvel onglet.
          </p>
        </div>

        <div className="forms-grid">
          {forms.map((form) => (
            <FormCard key={form.number} form={form} />
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <span>Genre &amp; budgétisation sensible au genre</span>
        <span className="footer-divider" aria-hidden="true" />
        <span>Plateforme de collecte</span>
      </footer>
    </main>
  );
}
