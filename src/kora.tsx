export default function KoraLandingPage() {
  const services = [
    {
      title: "Sistemas Sob Medida",
      text: "Projetamos plataformas alinhadas ao seu processo, com foco em performance, segurança e escalabilidade.",
    },
    {
      title: "Aplicativos Web e Mobile",
      text: "Criamos experiências modernas, intuitivas e prontas para crescer junto com a sua operação.",
    },
    {
      title: "Automação com IA",
      text: "Automatize rotinas, extraia dados, processe documentos e ganhe produtividade com inteligência aplicada.",
    },
    {
      title: "Integrações e APIs",
      text: "Conectamos ERPs, CRMs, gateways, bancos e ferramentas internas em um ecossistema fluido.",
    },
  ];

  const highlights = [
    "Atendimento consultivo e próximo",
    "Arquitetura pensada para escalar",
    "Entrega com foco em resultado real",
    "Design moderno e experiência profissional",
  ];

  const cases = [
    "Portal interno para gestão operacional",
    "Plataforma de pedidos e acompanhamento",
    "Sistema de leitura de e-mails e documentos com IA",
    "Dashboard executivo com indicadores em tempo real",
  ];

  return (
    <div className="min-h-screen bg-[#081730] text-white selection:bg-blue-500/30">
      <style>{`
        .kora-bg {
          background-image:
            linear-gradient(180deg, rgba(4,10,26,.72) 0%, rgba(6,18,42,.82) 38%, rgba(243, 244, 247, 0.92)   200%),
            url('/kora-bg.png');
          background-size: cover;
          background-position: center top;
          background-attachment: fixed;
        }
        .glass {
          background: rgba(255,255,255,.08);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,.10);
          box-shadow: 0 10px 30px rgba(0,0,0,.25);
        }
        .grid-line {
        //   background-image: linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
        //   background-size: 28px 28px;
        }
      `}</style>

      <div className="kora-bg">
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071427]/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
            <div className="flex items-center gap-4">
              <img
                src="/kora-logo.png"
                alt="Kora"
                className="h-10 w-auto object-contain"
              />
            </div>

            <nav className="hidden items-center gap-8 text-sm text-white/80 md:flex">
              <a href="#servicos" className="transition hover:text-white">
                Serviços
              </a>
              <a href="#diferenciais" className="transition hover:text-white">
                Diferenciais
              </a>
              <a href="#cases" className="transition hover:text-white">
                Projetos
              </a>
              <a href="#contato" className="transition hover:text-white">
                Contato
              </a>
            </nav>

            <a
              href="#contato"
              className="rounded-full bg-[#3167FF] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-700/30 transition hover:-translate-y-0.5 hover:bg-[#4676ff]"
            >
              Solicitar orçamento
            </a>
          </div>
        </header>

        <main>
          <section className="grid-line relative overflow-hidden">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-28">
              <div className="flex flex-col justify-center">
                <span className="mb-5 inline-flex w-fit rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-blue-200">
                  Software House • Sistemas • IA
                </span>

                <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                  Software sob medida para empresas que querem crescer com
                  tecnologia.
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78">
                  A Kora desenvolve sistemas web, aplicações personalizadas,
                  automações e soluções com IA para transformar processos em
                  resultado.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#contato"
                    className="rounded-full bg-[#3167FF] px-7 py-4 text-center text-base font-semibold text-white shadow-xl shadow-blue-900/40 transition hover:-translate-y-0.5 hover:bg-[#4676ff]"
                  >
                    Falar com especialista
                  </a>
                  <a
                    href="#servicos"
                    className="rounded-full border border-white/15 bg-white/5 px-7 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
                  >
                    Ver serviços
                  </a>
                </div>

                <div className="mt-12 grid gap-4 sm:grid-cols-2">
                  {highlights.map((item) => (
                    <div
                      key={item}
                      className="glass rounded-2xl p-4 text-sm text-white/85"
                    >
                      <div className="mb-2 h-2 w-12 rounded-full bg-[#3167FF]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="glass relative w-full max-w-xl overflow-hidden rounded-[2rem] p-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-300/10" />
                  <div className="relative space-y-5">
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B1E3D]/80 p-4">
                      <div>
                        <p className="text-sm text-white/60">
                          Projeto em andamento
                        </p>
                        <p className="mt-1 text-lg font-semibold">
                          Plataforma Kora Business
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">
                        Online
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <p className="text-sm text-white/60">Entrega</p>
                        <p className="mt-2 text-3xl font-bold">Ágil</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <p className="text-sm text-white/60">Tecnologia</p>
                        <p className="mt-2 text-3xl font-bold">IA + Web</p>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a1f43] to-[#0b1630] p-5">
                      <div className="mb-4 flex items-center justify-between">
                        <p className="font-semibold">O que a Kora entrega</p>
                        <span className="text-xs text-white/50">
                          sob medida
                        </span>
                      </div>
                      <div className="space-y-3">
                        {[
                          "Mapeamento do processo",
                          "Design de interface profissional",
                          "Desenvolvimento escalável",
                          "Suporte na evolução do produto",
                        ].map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/85"
                          >
                            <div className="h-2.5 w-2.5 rounded-full bg-[#4E8BFF]" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            id="servicos"
            className="mx-auto max-w-7xl px-6 py-20 lg:px-8"
          >
            <div className="mb-14 max-w-3xl">
              <span className="text-sm uppercase tracking-[0.22em] text-blue-200/80">
                Serviços
              </span>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Soluções pensadas para o seu negócio
              </h2>
              <p className="mt-4 text-white/70">
                Atuamos do planejamento à entrega, construindo produtos digitais
                sólidos, modernos e prontos para operar com eficiência.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="glass rounded-[1.75rem] p-6 transition hover:-translate-y-1"
                >
                  <div className="mb-5 h-12 w-12 rounded-2xl bg-gradient-to-br from-[#3167FF] to-[#6fb8ff]" />
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    {service.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="diferenciais"
            className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-20"
          >
            <div className="grid gap-8 lg:grid-cols-[.95fr_1.05fr]">
              <div className="glass rounded-[2rem] p-8 lg:p-10">
                <span className="text-sm uppercase tracking-[0.22em] text-blue-200/80">
                  Por que escolher a Kora
                </span>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                  Mais que desenvolvimento: visão de negócio e execução forte.
                </h2>
                <p className="mt-5 max-w-2xl text-white/72">
                  Nossa proposta é unir estratégia, design e tecnologia para
                  construir sistemas que realmente resolvem problemas e geram
                  eficiência.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  [
                    "Sob medida",
                    "Nada de solução engessada. O projeto nasce a partir da sua operação.",
                  ],
                  [
                    "Escalável",
                    "Arquitetura preparada para crescimento, manutenção e novas integrações.",
                  ],
                  [
                    "Profissional",
                    "Design limpo, interface forte e experiência que transmite confiança.",
                  ],
                  [
                    "Orientado a resultado",
                    "Priorizamos o que reduz custo, economiza tempo e aumenta controle.",
                  ],
                ].map(([title, text]) => (
                  <div key={title} className="glass rounded-[1.6rem] p-6">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="cases" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <span className="text-sm uppercase tracking-[0.22em] text-blue-200/80">
                  Projetos
                </span>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                  Exemplos do que podemos construir
                </h2>
              </div>
              <p className="max-w-xl text-white/70">
                Desenvolvemos soluções corporativas com foco em operação,
                automação, análise e experiência do usuário.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {cases.map((item, index) => (
                <div key={item} className="glass rounded-[1.8rem] p-7">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-sm text-white/50">
                      Projeto {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1 text-xs text-blue-200">
                      Kora
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold leading-snug">
                    {item}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    Estruturado com experiência moderna, regras de negócio
                    claras e tecnologia adequada ao cenário do cliente.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="contato"
            className="mx-auto max-w-7xl px-6 pb-24 pt-6 lg:px-8"
          >
            <div className="glass grid overflow-hidden rounded-[2rem] lg:grid-cols-[1fr_.92fr]">
              <div className="border-b border-white/10 p-8 lg:border-b-0 lg:border-r lg:p-10">
                <span className="text-sm uppercase tracking-[0.22em] text-blue-200/80">
                  Contato
                </span>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                  Vamos transformar sua ideia em software.
                </h2>
                <p className="mt-5 max-w-xl text-white/72">
                  Conte seu projeto, sua necessidade ou o problema que você quer
                  resolver. A Kora entra com estratégia, design e
                  desenvolvimento para tirar do papel.
                </p>

                <div className="mt-10 space-y-4 text-sm text-white/78">
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                    Atendimento consultivo e proposta personalizada
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                    Ideal para empresas, operações e produtos digitais
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                    Projetos com foco em performance, controle e crescimento
                  </div>
                </div>
              </div>

              <div className="p-8 lg:p-10">
                <form className="space-y-4">
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-[#091a36] px-5 py-4 text-white outline-none placeholder:text-white/35"
                    placeholder="Seu nome"
                  />
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-[#091a36] px-5 py-4 text-white outline-none placeholder:text-white/35"
                    placeholder="Seu e-mail"
                  />
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-[#091a36] px-5 py-4 text-white outline-none placeholder:text-white/35"
                    placeholder="Empresa"
                  />
                  <textarea
                    rows={5}
                    className="w-full rounded-2xl border border-white/10 bg-[#091a36] px-5 py-4 text-white outline-none placeholder:text-white/35"
                    placeholder="Descreva seu projeto"
                  />
                  <button
                    type="button"
                    className="w-full rounded-2xl bg-[#3167FF] px-6 py-4 font-semibold text-white shadow-xl shadow-blue-900/40 transition hover:bg-[#4676ff]"
                  >
                    Solicitar orçamento
                  </button>
                </form>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
