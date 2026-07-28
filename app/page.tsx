"use client";

import { useEffect, useState } from "react";

type Language = "pt" | "en";

const copy = {
  pt: {
    eyebrow: "Olá, eu sou",
    role: "Desenvolvedor Full Stack",
    intro:
      "Transformo problemas reais de negócio em produtos digitais completos — da interface à infraestrutura.",
    availability: "Disponível para oportunidades PJ",
    nav: [
      ["sobre", "Sobre"],
      ["experiencia", "Experiência"],
      ["projetos", "Projetos"],
      ["trajetoria", "Trajetória"],
      ["contato", "Contato"],
    ],
    heroCta: "Conheça meu trabalho",
    aboutLabel: "01 / Sobre",
    aboutTitle: "Engenharia, produto e visão de negócio.",
    about: [
      "Minha trajetória na tecnologia nasceu de uma mudança de rota. Depois de anos de preparação para ingressar na Força Aérea Brasileira, encontrei na Engenharia de Computação uma forma de unir disciplina, raciocínio lógico e construção.",
      "Na PUCPR, o empreendedorismo mudou minha perspectiva. Criei a Hotlines antes mesmo de dominar desenvolvimento web e mobile — e aprendi construindo: produto, código, infraestrutura, equipe, vendas e relacionamento com clientes.",
      "Hoje, aplico essa visão de ponta a ponta para criar sistemas que resolvem operações complexas. Gosto de entender o problema no contexto real, tomar decisões técnicas conscientes e entregar software que continue útil depois do primeiro lançamento.",
    ],
    principles: [
      "Problema antes da tecnologia.",
      "Entrega antes da perfeição.",
      "Evolução guiada por uso real.",
    ],
    experienceLabel: "02 / Experiência",
    experienceTitle: "Onde gero impacto.",
    present: "presente",
    experiences: [
      {
        period: "MAR 2026 — PRESENTE",
        role: "Engenheiro de Software",
        company: "CASCO",
        text: "Desenvolvo soluções digitais para operações de comércio exterior, traduzindo processos complexos em sistemas web confiáveis. Atuo do levantamento de requisitos à arquitetura, implementação e evolução em produção.",
        tags: ["Next.js", "React", "Python", "Flask", "Cloud"],
      },
      {
        period: "2022 — PRESENTE",
        role: "Fundador & Desenvolvedor Full Stack",
        company: "Hotlines",
        text: "Idealizei e construí uma plataforma de eventos do zero. Lidero produto e tecnologia, desenvolvo aplicações web e mobile, APIs, pagamentos e infraestrutura, além de formar talentos e participar da aquisição de clientes.",
        tags: ["React", "Expo", "Flask", "NestJS", "GCP"],
      },
    ],
    projectsLabel: "03 / Projetos",
    projectsTitle: "Produtos construídos para uso real.",
    projects: [
      {
        index: "01",
        status: "Produto em operação",
        title: "Hotlines",
        subtitle: "Plataforma de eventos e ingressos",
        description:
          "Ecossistema web e mobile para criação de eventos, venda e validação de ingressos, pagamentos, gestão financeira e relacionamento com participantes. O produto atende de 500 a 1.000 usuários por mês e opera mais de cinco eventos mensalmente.",
        result: "500–1.000",
        resultLabel: "usuários mensais",
        tags: ["Next.js", "Expo", "Flask", "NestJS", "PostgreSQL", "GCP"],
      },
      {
        index: "02",
        status: "Em produção",
        title: "Sistema de Escopos",
        subtitle: "Transformação digital para a CASCO",
        description:
          "Aplicação que substituiu um sistema legado em Java executado em servidores físicos. Centraliza os escopos operacionais dos clientes, organiza responsabilidades e permite que a empresa evolua o processo conforme suas necessidades.",
        result: "+200",
        resultLabel: "escopos cadastrados",
        tags: ["Next.js", "Python", "Flask", "PostgreSQL", "Cloud"],
        note: "Utilizado por um time de 20 a 30 pessoas.",
      },
      {
        index: "03",
        status: "Em desenvolvimento",
        title: "Gerador de NF-e",
        subtitle: "Automação fiscal para importações",
        description:
          "Sistema para geração e assinatura de NF-e de mercadorias, com perfis fiscais, sequência numérica e integração aos dados de importação. O projeto reduzirá a dependência de uma solução terceirizada no atendimento de 100 a 200 clientes.",
        result: "R$ 10 mil",
        resultLabel: "economia mensal estimada",
        tags: ["Python", "Flask", "XML", "Certificado A1", "GCP"],
      },
    ],
    journeyLabel: "04 / Trajetória",
    journeyTitle: "Aprender, construir, recomeçar.",
    journey: [
      {
        year: "2018—20",
        title: "Disciplina e autonomia",
        text: "Preparação autodidata para a Força Aérea, incluindo uma mudança para o Rio de Janeiro. A experiência consolidou disciplina, persistência e capacidade de aprender sozinho.",
      },
      {
        year: "2021",
        title: "Engenharia de Computação",
        text: "Ingresso na PUCPR e descoberta da tecnologia como caminho profissional. Conclusão prevista para dezembro de 2026.",
      },
      {
        year: "2022",
        title: "PIBEP, Hotmilk e Hotlines",
        text: "Segundo lugar no programa de empreendedorismo da PUCPR e um ano de incubação na Hotmilk. Nasce a Hotlines — junto com o desafio de aprender e construir o MVP do zero.",
      },
      {
        year: "2023—25",
        title: "Mercado e validação",
        text: "Primeiras vendas, evolução do produto, novos clientes e participação em competições de startups com pitches para investidores.",
      },
      {
        year: "2026",
        title: "Software para operações complexas",
        text: "Atuação como Engenheiro de Software na CASCO e conclusão da graduação, ampliando a experiência em produtos internos, automação e comércio exterior.",
      },
    ],
    stackTitle: "Tecnologias",
    stackGroups: [
      ["Front-end", "JavaScript · TypeScript · React · Next.js"],
      ["Mobile", "React Native · Expo"],
      ["Back-end", "Python · Flask · NestJS · Node.js"],
      ["Dados", "PostgreSQL · MySQL · SQLAlchemy"],
      ["Cloud & DevOps", "Google Cloud · AWS · Azure · Docker"],
    ],
    contactLabel: "05 / Contato",
    contactTitle: "Vamos construir algo relevante?",
    contactText:
      "Busco oportunidades como Engenheiro de Software ou Desenvolvedor Full Stack, preferencialmente no modelo PJ. Estou aberto a posições remotas, híbridas ou presenciais.",
    emailCta: "Enviar um e-mail",
    whatsappCta: "Conversar pelo WhatsApp",
    whatsappMessage:
      "Olá, Henrique! Vi seu portfólio e gostaria de conversar sobre uma oportunidade profissional.",
    footer: "Projetado e desenvolvido por Henrique Lucek Gaspar.",
  },
  en: {
    eyebrow: "Hi, I’m",
    role: "Full-Stack Developer",
    intro:
      "I turn real business problems into complete digital products — from interface to infrastructure.",
    availability: "Available for contractor opportunities",
    nav: [
      ["sobre", "About"],
      ["experiencia", "Experience"],
      ["projetos", "Projects"],
      ["trajetoria", "Journey"],
      ["contato", "Contact"],
    ],
    heroCta: "Explore my work",
    aboutLabel: "01 / About",
    aboutTitle: "Engineering, product and business thinking.",
    about: [
      "My path into technology began with a change of direction. After years preparing to join the Brazilian Air Force, I found in Computer Engineering a way to combine discipline, logical thinking and building.",
      "At PUCPR, entrepreneurship changed my perspective. I created Hotlines before mastering web and mobile development — and learned by building: product, code, infrastructure, teams, sales and customer relationships.",
      "Today, I apply this end-to-end perspective to systems that solve complex operations. I enjoy understanding problems in their real context, making thoughtful technical decisions and delivering software that remains useful beyond its first release.",
    ],
    principles: [
      "Problem before technology.",
      "Delivery before perfection.",
      "Evolution guided by real use.",
    ],
    experienceLabel: "02 / Experience",
    experienceTitle: "Where I create impact.",
    present: "present",
    experiences: [
      {
        period: "MAR 2026 — PRESENT",
        role: "Software Engineer",
        company: "CASCO",
        text: "I build digital solutions for foreign trade operations, translating complex processes into reliable web systems. I work from requirements discovery through architecture, implementation and production evolution.",
        tags: ["Next.js", "React", "Python", "Flask", "Cloud"],
      },
      {
        period: "2022 — PRESENT",
        role: "Founder & Full-Stack Developer",
        company: "Hotlines",
        text: "I conceived and built an event platform from scratch. I lead product and technology, develop web and mobile apps, APIs, payments and infrastructure, while mentoring talent and supporting customer acquisition.",
        tags: ["React", "Expo", "Flask", "NestJS", "GCP"],
      },
    ],
    projectsLabel: "03 / Projects",
    projectsTitle: "Products built for real-world use.",
    projects: [
      {
        index: "01",
        status: "Live product",
        title: "Hotlines",
        subtitle: "Event and ticketing platform",
        description:
          "A web and mobile ecosystem for event creation, ticket sales and validation, payments, financial management and participant relationships. The product serves 500 to 1,000 users and operates more than five events every month.",
        result: "500–1,000",
        resultLabel: "monthly users",
        tags: ["Next.js", "Expo", "Flask", "NestJS", "PostgreSQL", "GCP"],
      },
      {
        index: "02",
        status: "In production",
        title: "Scope Management System",
        subtitle: "Digital transformation for CASCO",
        description:
          "An application that replaced a legacy Java system running on physical servers. It centralizes client operational scopes, organizes responsibilities and lets the company evolve the process according to its needs.",
        result: "200+",
        resultLabel: "registered scopes",
        tags: ["Next.js", "Python", "Flask", "PostgreSQL", "Cloud"],
        note: "Used by a team of 20 to 30 people.",
      },
      {
        index: "03",
        status: "In development",
        title: "Electronic Invoice Generator",
        subtitle: "Tax automation for imports",
        description:
          "A system for generating and digitally signing electronic merchandise invoices, including fiscal profiles, numbering sequences and import data integrations. It will reduce reliance on a third-party tool used to serve 100 to 200 clients.",
        result: "R$ 10k",
        resultLabel: "estimated monthly savings",
        tags: ["Python", "Flask", "XML", "A1 Certificate", "GCP"],
      },
    ],
    journeyLabel: "04 / Journey",
    journeyTitle: "Learn, build, begin again.",
    journey: [
      {
        year: "2018—20",
        title: "Discipline and autonomy",
        text: "Self-directed preparation for the Brazilian Air Force, including a move to Rio de Janeiro. The experience strengthened discipline, persistence and independent learning.",
      },
      {
        year: "2021",
        title: "Computer Engineering",
        text: "Started at PUCPR and found technology as a professional path. Graduation expected in December 2026.",
      },
      {
        year: "2022",
        title: "PIBEP, Hotmilk and Hotlines",
        text: "Second place in PUCPR’s entrepreneurship program and one year of incubation at Hotmilk. Hotlines was born — together with the challenge of learning and building its MVP from scratch.",
      },
      {
        year: "2023—25",
        title: "Market and validation",
        text: "First sales, product evolution, new clients and startup competitions with investor pitches.",
      },
      {
        year: "2026",
        title: "Software for complex operations",
        text: "Software Engineer at CASCO while completing my degree, expanding my experience in internal products, automation and foreign trade.",
      },
    ],
    stackTitle: "Technologies",
    stackGroups: [
      ["Front-end", "JavaScript · TypeScript · React · Next.js"],
      ["Mobile", "React Native · Expo"],
      ["Back-end", "Python · Flask · NestJS · Node.js"],
      ["Data", "PostgreSQL · MySQL · SQLAlchemy"],
      ["Cloud & DevOps", "Google Cloud · AWS · Azure · Docker"],
    ],
    contactLabel: "05 / Contact",
    contactTitle: "Let’s build something meaningful?",
    contactText:
      "I’m looking for Software Engineer or Full-Stack Developer opportunities, preferably as a contractor. I’m open to remote, hybrid and on-site positions.",
    emailCta: "Send an email",
    whatsappCta: "Message me on WhatsApp",
    whatsappMessage:
      "Hi, Henrique! I saw your portfolio and would like to talk about a professional opportunity.",
    footer: "Designed and developed by Henrique Lucek Gaspar.",
  },
} as const;

const socialLinks = [
  ["GitHub", "https://github.com/ricklucek"],
  ["LinkedIn", "https://www.linkedin.com/in/henrique-lucek-094961216/"],
  ["Instagram", "https://www.instagram.com/rick_lucek/"],
] as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("pt");
  const [activeSection, setActiveSection] = useState("sobre");
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";

    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [language]);

  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <div className="shell">
        <aside className="intro-panel">
          <div>
            <a className="monogram" href="#top" aria-label="Voltar ao topo">
              H<span>.</span>
            </a>

            <div className="hero" id="top">
              <p className="eyebrow">{t.eyebrow}</p>
              <h1>Henrique Lucek Gaspar</h1>
              <h2>{t.role}</h2>
              <p className="hero-copy">{t.intro}</p>
              <div className="availability">
                <span className="status-dot" />
                {t.availability}
              </div>
              <a className="primary-link" href="#projetos">
                {t.heroCta}
                <span aria-hidden="true">↘</span>
              </a>
            </div>

            <nav className="desktop-nav" aria-label="Navegação principal">
              {t.nav.map(([href, label]) => (
                <a
                  className={activeSection === href ? "active" : ""}
                  href={`#${href}`}
                  key={href}
                >
                  <span />
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div className="intro-footer">
            <div className="language-switch" aria-label="Selecionar idioma">
              <button
                className={language === "pt" ? "selected" : ""}
                onClick={() => setLanguage("pt")}
                type="button"
              >
                PT
              </button>
              <span>/</span>
              <button
                className={language === "en" ? "selected" : ""}
                onClick={() => setLanguage("en")}
                type="button"
              >
                EN
              </button>
            </div>
            <div className="socials">
              {socialLinks.map(([label, url]) => (
                <a href={url} key={label} rel="noreferrer" target="_blank">
                  {label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </aside>

        <div className="content">
          <section id="sobre" className="section about-section">
            <p className="section-label">{t.aboutLabel}</p>
            <h2 className="section-title">{t.aboutTitle}</h2>
            <div className="about-copy">
              {t.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="principles">
              {t.principles.map((principle, index) => (
                <div className="principle-row" key={principle}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{principle}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="experiencia" className="section">
            <p className="section-label">{t.experienceLabel}</p>
            <h2 className="section-title">{t.experienceTitle}</h2>
            <div className="experience-list">
              {t.experiences.map((experience) => (
                <article className="experience-card" key={experience.company}>
                  <p className="period">{experience.period}</p>
                  <div>
                    <h3>{experience.role}</h3>
                    <p className="company">{experience.company}</p>
                    <p className="card-copy">{experience.text}</p>
                    <ul className="tags" aria-label="Tecnologias">
                      {experience.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="projetos" className="section projects-section">
            <p className="section-label">{t.projectsLabel}</p>
            <h2 className="section-title">{t.projectsTitle}</h2>
            <div className="projects-list">
              {t.projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-topline">
                    <span>{project.index}</span>
                    <span className="project-status">{project.status}</span>
                  </div>
                  <div className="project-grid">
                    <div>
                      <p className="project-subtitle">{project.subtitle}</p>
                      <h3>{project.title}</h3>
                      <p className="card-copy">{project.description}</p>
                      {"note" in project && project.note ? (
                        <p className="project-note">{project.note}</p>
                      ) : null}
                      <ul className="tags" aria-label="Tecnologias">
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="project-result">
                      <strong>{project.result}</strong>
                      <span>{project.resultLabel}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="trajetoria" className="section">
            <p className="section-label">{t.journeyLabel}</p>
            <h2 className="section-title">{t.journeyTitle}</h2>
            <div className="timeline">
              {t.journey.map((item) => (
                <article className="timeline-item" key={item.year}>
                  <p className="timeline-year">{item.year}</p>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="stack-card">
              <p className="section-label">{t.stackTitle}</p>
              {t.stackGroups.map(([name, technologies]) => (
                <div className="stack-row" key={name}>
                  <h3>{name}</h3>
                  <p>{technologies}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="contato" className="section contact-section">
            <p className="section-label">{t.contactLabel}</p>
            <h2 className="contact-title">{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="contact-actions">
              <a
                className="email-link"
                href="mailto:henrique.lucek@hotlines.com.br"
              >
                {t.emailCta}
                <span aria-hidden="true">↗</span>
              </a>
              <a
                className="whatsapp-link"
                href={`https://wa.me/5544999126801?text=${encodeURIComponent(t.whatsappMessage)}`}
                rel="noreferrer"
                target="_blank"
              >
                {t.whatsappCta}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <a
              className="email-address"
              href="mailto:henrique.lucek@hotlines.com.br"
            >
              henrique.lucek@hotlines.com.br
            </a>
          </section>

          <footer>
            <p>{t.footer}</p>
            <p>Curitiba, PR · 2026</p>
          </footer>
        </div>
      </div>
    </main>
  );
}
