import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#020617] text-foreground">
      {/* Background gradient */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 mx-auto h-72 max-w-lg rounded-full bg-gradient-to-br from-cyan-500/40 via-violet-500/40 to-fuchsia-500/40 blur-3xl" />
        <div className="absolute inset-x-10 bottom-0 mx-auto h-72 max-w-xl rounded-full bg-gradient-to-tr from-sky-500/20 via-emerald-500/20 to-indigo-500/20 blur-3xl" />
      </div>

      {/* Page container */}
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-16 pt-6 md:px-8 md:pt-10">
        {/* Nav */}
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
              <span className="text-lg font-semibold text-cyan-400">C</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white/90">Calvin N&apos;Diaye</p>
              <p className="text-xs text-white/40">Concepteur de solutions métiers</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-white/60 md:flex">
            <a href="#services" className="hover:text-white/90 transition">
              Services
            </a>
            <a href="#projects" className="hover:text-white/90 transition">
              Projets
            </a>
            <a href="#process" className="hover:text-white/90 transition">
              Méthode
            </a>
            <a href="#contact" className="hover:text-white/90 transition">
              Contact
            </a>
          </nav>

          <div className="hidden md:block">
            <Button
              asChild
              className="border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-100"
            >
              <a href="#contact">Faisons de votre projet une réalité</a>
            </Button>
          </div>
        </header>

        {/* Hero */}
        <section className="mt-16 grid flex-1 gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/50 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Disponible dès maintenant
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Je construis des interfaces
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                {" "}
                modernes
              </span>{" "}
              qui transforment vos idées
              <span className="bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                {" "}
                en produits.
              </span>{" "}
            </h1>

            <p className="mt-5 max-w-xl text-sm text-white/60 sm:text-base">
              Basé à Annecy, je conçois des solutions métiers sur mesure pour les environnements industriels et B2B.
              Mon objectif : transformer vos besoins opérationnels en leviers de performance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
              >
                <a href="#contact">Discuter de mon projet</a>
              </Button>

              <button className="text-sm text-white/60 underline-offset-4 hover:text-white hover:underline">
                Voir un exemple de projet réel
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-xs text-white/40">
              <div>
                <p className="text-sm font-medium text-white/80">
                  +3 ans d’expérience
                </p>
                <p>Apps métier, dashboards, outils internes</p>
              </div>
              <div>
                <p className="text-sm font-medium text-white/80">
                  Stack moderne
                </p>
                <p>C#(.NET), Siticone UI, Winforms, SQL Server, Next.js, React, TypeScript, Tailwind, ShadCN UI</p>
              </div>
            </div>
          </div>

          {/* Right - glass card */}
          <div className="relative">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-cyan-500/40 via-sky-500/20 to-purple-500/40 opacity-60 blur-xl" />
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between text-xs text-white/40">
                <span>Calvin / Dashboard projet</span>
                <span>Temps réel</span>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <p className="text-xs font-medium text-white/60">
                  Indicateurs clés d’un projet client
                </p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3">
                    <p className="text-[11px] text-emerald-300">Automatisation</p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      +6%
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-200/80">
                      Gain de productivité
                    </p>
                  </div>
                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3">
                    <p className="text-[11px] text-cyan-300">
                      Livraison à temps
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      100%
                    </p>
                    <p className="mt-1 text-[11px] text-cyan-200/80">
                      Projets 2025
                    </p>
                  </div>
                  <div className="rounded-xl border border-violet-500/20 bg-violet-500/10 p-3">
                    <p className="text-[11px] text-violet-300">
                      Satisfaction
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      5/5
                    </p>
                    <p className="mt-1 text-[11px] text-violet-200/80">
                      Feedback client
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-2 text-[11px] text-white/60">
                  <div className="flex items-center justify-between">
                    <span>Analyse du besoin</span>
                    <span className="text-white/40">Ateliers, maquettes,</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-9/10 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span>Développement</span>
                    <span className="text-white/40">Sprints courts</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400" />
                  </div>
                </div>
              </div>

              <p className="mt-5 text-xs text-white/50">
                Je conçois des outils métier centrés sur l’usage réel, en privilégiant la rapidité, 
                la fiabilité et la clarté — sans sacrifier l’impact.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section
          id="services"
          className="mt-20 space-y-6 border-t border-white/10 pt-12"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Ce que je peux faire pour vous
              </h2>
              <p className="mt-1 text-sm text-white/50">
                De l’idée brute au produit final, je vous accompagne sur toute
                la chaîne.
              </p>
            </div>
            <p className="text-xs text-white/40">
              Next.js · React · TypeScript · Tailwind · ShadCN UI
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-cyan-400/60 hover:bg-white/10">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
                UX / UI
              </p>
              <h3 className="mt-3 text-sm font-semibold text-white">
                Interfaces claires et modernes
                
              </h3>
              <p className="mt-2 text-xs text-white/60">
                Pages d’accueil, dashboards, tunnels de conversion pensés pour
                vos utilisateurs et vos objectifs business.
              </p>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-emerald-400/60 hover:bg-white/10">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
                Développement
              </p>
              <h3 className="mt-3 text-sm font-semibold text-white">
                Apps web performantes
              </h3>
              <p className="mt-2 text-xs text-white/60">
                Apps métier, outils internes, back-offices et front-ends
                robustes, maintenables et rapides à charger.
              </p>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-violet-400/60 hover:bg-white/10">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
                Accompagnement
              </p>
              <h3 className="mt-3 text-sm font-semibold text-white">
                Conseil & suivi
              </h3>
              <p className="mt-2 text-xs text-white/60">
                Je vous accompagne sur les choix techniques, la roadmap et les
                évolutions futures de votre produit.
              </p>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section
          id="contact"
          className="mt-20 rounded-3xl border border-cyan-500/40 bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-indigo-500/20 p-6 text-sm text-white backdrop-blur md:p-8"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-200">
                Travaillons ensemble
              </p>
              <h2 className="mt-2 text-lg font-semibold text-white">
                Un projet en tête ? Parlons-en.
              </h2>
              <p className="mt-2 text-xs text-white/70">
                Décrivez-moi votre besoin (contexte, objectifs, délais) et je
                vous reviens avec une proposition claire.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <Button
                asChild
                size="lg"
                className="w-full bg-white text-slate-950 hover:bg-slate-100 md:w-auto"
              >
                <a href="mailto:ton-email@tondomaine.com?subject=Projet%20web%20avec%20Calvin">
                  M’écrire un email
                </a>
              </Button>
              <p className="text-[11px] text-white/60">
                Ou ajoutez-moi sur LinkedIn et envoyez-moi un message privé.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}