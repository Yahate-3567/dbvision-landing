// pages/index.tsx
// Landing page principale DBVISION — optimisée conversion Meta Ads

import Head from 'next/head';
import LeadForm from '@/components/LeadForm';

// ── Données statiques ────────────────────────────────────────────────
const BENEFITS = [
  {
    icon: '📈',
    title: '+20 à +45% de CA supplémentaire',
    desc: "Nos partenaires génèrent en moyenne 3 000 à 8 000 € de chiffre d'affaires additionnel par mois, depuis la même cuisine.",
  },
  {
    icon: '🕐',
    title: 'Heures creuses enfin rentables',
    desc: 'Transformez le creux 14h–18h en source de revenus. Votre brigade est là, autant lui donner du travail.',
  },
  {
    icon: '🏷️',
    title: 'Marque clé en main',
    desc: "Nous créons la marque virtuelle, les menus, les visuels et les fiches Uber Eats / Deliveroo. Vous n'avez rien à faire.",
  },
  {
    icon: '🔒',
    title: 'Zéro investissement, zéro risque',
    desc: 'Pas de loyer, pas de local, pas de matériel. Vous avez déjà tout. Nous activons simplement ce que vous possédez déjà.',
  },
];

const IDEAL_PROFILES = [
  'Restaurant avec une cuisine opérationnelle + espace de stockage',
  'Capacité de production disponible en dehors des services',
  'Gérant motivé à développer un revenu passif',
  'Ouvert à travailler avec les plateformes de livraison',
  'Idéalement situé dans une zone urbaine ou péri-urbaine',
];

const FAQS = [
  {
    q: 'Est-ce que je dois acheter du matériel ?',
    a: 'Non. Nous utilisons votre équipement existant. Aucun achat n\'est requis pour démarrer.',
  },
  {
    q: 'Est-ce que mes clients habituels verront ce changement ?',
    a: 'Absolument pas. Le restaurant virtuel opère sous une marque distincte, invisible pour votre clientèle habituelle.',
  },
  {
    q: "Comment fonctionne le partage des revenus ?",
    a: "Vous conservez la totalité du CA livraison. DBVISION perçoit une commission sur le CA net généré par la marque virtuelle, sans minimum garanti.",
  },
  {
    q: 'Combien de temps avant le lancement ?',
    a: "En moyenne 3 à 4 semaines après signature. Nous gérons la création de compte, la mise en ligne et le démarrage des commandes.",
  },
  {
    q: 'Que se passe-t-il si ça ne fonctionne pas ?',
    a: "Vous pouvez arrêter à tout moment. Pas d'engagement long terme, pas de pénalité. Notre succès dépend du vôtre.",
  },
];

// ── Page ──────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Head>
        <title>DBVISION — Augmentez votre CA avec votre cuisine</title>
        <meta
          name="description"
          content="Lancez un restaurant virtuel depuis votre cuisine existante. +20 à +45% de CA supplémentaire. Zéro investissement. DBVISION s'occupe de tout."
        />
      </Head>

      <div className="min-h-screen bg-dark-900">
        {/* ── NAVBAR ───────────────────────────────────────────── */}
        <nav className="fixed top-0 inset-x-0 z-50 bg-dark-900/80 backdrop-blur-md border-b border-white/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <span className="font-display text-2xl font-bold tracking-tight">
              DB<span className="gradient-text">VISION</span>
            </span>
            <a
              href="#formulaire"
              className="btn-primary text-sm px-5 py-2.5 hidden sm:inline-flex"
            >
              Devenir partenaire
            </a>
          </div>
        </nav>

        {/* ═══════════════════════════════════════════════════════
            HERO
        ═══════════════════════════════════════════════════════ */}
        <section className="relative pt-28 pb-20 px-4 sm:px-6 overflow-hidden">
          {/* Ambient glow */}
          <div
            aria-hidden
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)',
            }}
          />

          <div className="relative max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6 text-sm text-brand-400 font-medium">
              <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse-slow" />
              Partenariat exclusif — Places limitées
            </div>

            {/* Titre */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] mb-6">
              Votre cuisine dort{' '}
              <br className="hidden sm:block" />
              pendant que vos{' '}
              <span className="gradient-text">concurrents encaissent.</span>
            </h1>

            {/* Sous-titre */}
            <p className="text-xl sm:text-2xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
              DBVISION lance un restaurant virtuel depuis votre cuisine
              existante. Vous cuisinez, les commandes arrivent, le CA grimpe.{' '}
              <strong className="text-white/80">Zéro investissement.</strong>
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#formulaire" className="btn-primary text-base px-10 py-4">
                Candidater maintenant
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#concept" className="btn-secondary text-base px-10 py-4">
                Découvrir le concept
              </a>
            </div>

            {/* Social proof minimal */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
              {[
                { value: '+3 000 €', label: 'CA moyen additionnel / mois' },
                { value: '3–4 sem.', label: 'Délai de lancement' },
                { value: '0 €', label: "d'investissement requis" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                    {value}
                  </div>
                  <div className="text-sm text-white/40 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            CONCEPT
        ═══════════════════════════════════════════════════════ */}
        <section id="concept" className="py-24 px-4 sm:px-6 border-t border-white/5">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="section-divider" />
              <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
                Comment ça fonctionne ?
              </h2>
              <p className="text-white/50 text-lg max-w-xl mx-auto">
                Un modèle simple, éprouvé et déjà adopté par les plus grandes
                chaînes mondiales de restauration.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  title: 'Audit & sélection',
                  desc: 'Nous analysons votre restaurant : superficie cuisine, créneaux disponibles, spécialité. Si le potentiel est là, on vous sélectionne.',
                },
                {
                  step: '02',
                  title: 'Lancement clé en main',
                  desc: 'DBVISION crée votre marque virtuelle, les menus optimisés pour la livraison, et ouvre vos comptes Uber Eats & Deliveroo.',
                },
                {
                  step: '03',
                  title: 'Vous cuisinez, on gère',
                  desc: "Les commandes arrivent sur votre tablette. Vous préparez, les livreurs récupèrent. Nous gérons la relation plateforme et l'optimisation.",
                },
              ].map(({ step, title, desc }) => (
                <div
                  key={step}
                  className="glass rounded-2xl p-6 relative overflow-hidden group hover:border-brand-500/30 transition-colors duration-300"
                >
                  <span className="absolute top-4 right-4 font-display text-6xl font-bold text-white/5 group-hover:text-white/[0.07] transition-colors">
                    {step}
                  </span>
                  <div className="relative">
                    <div className="w-8 h-0.5 bg-brand-500 mb-4" />
                    <h3 className="font-display text-xl font-semibold mb-3">
                      {title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            BÉNÉFICES
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 px-4 sm:px-6 bg-dark-800 border-y border-white/5">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="section-divider" />
              <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
                Ce que vous gagnez concrètement
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {BENEFITS.map(({ icon, title, desc }) => (
                <div
                  key={title}
                  className="glass rounded-2xl p-6 flex gap-4 hover:border-brand-500/20 transition-colors duration-300"
                >
                  <span className="text-3xl shrink-0">{icon}</span>
                  <div>
                    <h3 className="font-semibold text-white mb-2">{title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            PROFIL IDÉAL
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <div className="section-divider" />
              <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
                Est-ce que vous correspondez ?
              </h2>
              <p className="text-white/50 text-lg">
                Nous cherchons des partenaires sérieux, pas des curieux.
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              <h3 className="font-display text-2xl font-semibold mb-6 text-brand-400">
                Profil de restaurant idéal
              </h3>
              <ul className="space-y-4">
                {IDEAL_PROFILES.map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="w-5 h-5 rounded-full bg-brand-500/20 border border-brand-500/50 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-white/70 text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SÉLECTION PARTENAIRES
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 px-4 sm:px-6 bg-dark-800 border-y border-white/5">
          <div className="max-w-4xl mx-auto text-center">
            <div className="section-divider" />
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              Nous sélectionnons nos partenaires
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
              DBVISION ne travaille pas avec tous les restaurants. Nous opérons
              sur un modèle à partenaires limités par zone géographique, pour
              garantir la performance et l&apos;exclusivité de chaque collaboration.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {[
                { icon: '🎯', title: 'Exclusivité de zone', desc: 'Un seul partenaire DBVISION par secteur géographique.' },
                { icon: '📋', title: 'Processus de sélection', desc: "Entretien de qualification + visite des locaux avant engagement." },
                { icon: '🤝', title: 'Accompagnement dédié', desc: "Un chargé de compte DBVISION disponible à tout moment." },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="glass rounded-xl p-5 text-left">
                  <span className="text-2xl mb-3 block">{icon}</span>
                  <h4 className="font-semibold text-white mb-1">{title}</h4>
                  <p className="text-white/40 text-sm">{desc}</p>
                </div>
              ))}
            </div>

            <div
              className="inline-flex items-center gap-3 glass rounded-full px-6 py-3 text-sm text-amber-400 border-amber-500/20"
              style={{ borderColor: 'rgba(245,158,11,0.2)' }}
            >
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse-slow" />
              <span>
                <strong>Attention :</strong> Nous n&apos;acceptons que 3 nouveaux partenaires par mois.
              </span>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            PREUVE SOCIALE
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <div className="section-divider" />
              <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
                Ils nous font confiance
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  quote: "Franchement je n'y croyais pas trop au départ. Mais en 6 semaines on avait déjà +4 200 € de CA livraison sur le mois. La cuisine était sous-exploitée, DBVISION a tout changé.",
                  name: 'Marco L.',
                  restaurant: 'Restaurant La Piazza — Lyon 6e',
                  revenue: '+4 200 € / mois',
                },
                {
                  quote: "Ce qui m'a convaincu c'est qu'on ne prend aucun risque. Pas d'investissement, pas de contrat long terme. On a lancé en 3 semaines et ça tourne tout seul.",
                  name: 'Amina B.',
                  restaurant: 'Le Safran — Paris 13e',
                  revenue: '+3 800 € / mois',
                },
              ].map(({ quote, name, restaurant, revenue }) => (
                <div key={name} className="glass rounded-2xl p-7 relative">
                  <div className="text-4xl text-brand-500/40 font-display absolute top-5 right-6 leading-none">&ldquo;</div>
                  <p className="text-white/70 text-sm leading-relaxed mb-5 italic">{quote}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white text-sm">{name}</div>
                      <div className="text-white/40 text-xs">{restaurant}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-brand-400 font-semibold text-sm">{revenue}</div>
                      <div className="text-white/30 text-xs">additionnels</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Logos plateformes */}
            <div className="mt-12 text-center">
              <p className="text-white/30 text-sm mb-6 uppercase tracking-widest text-xs">
                Présent sur les plateformes
              </p>
              <div className="flex flex-wrap justify-center gap-8 items-center">
                {['Uber Eats', 'Deliveroo', 'Just Eat'].map((p) => (
                  <span
                    key={p}
                    className="text-white/20 font-semibold text-lg tracking-tight"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FAQ
        ═══════════════════════════════════════════════════════ */}
        <section className="py-24 px-4 sm:px-6 bg-dark-800 border-y border-white/5">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <div className="section-divider" />
              <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
                Questions fréquentes
              </h2>
            </div>

            <div className="space-y-4">
              {FAQS.map(({ q, a }) => (
                <details
                  key={q}
                  className="glass rounded-xl group [&[open]]:border-brand-500/30 transition-colors duration-200"
                >
                  <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none">
                    <span className="font-medium text-white text-sm sm:text-base">{q}</span>
                    <span className="w-5 h-5 shrink-0 text-white/40 group-open:rotate-45 transition-transform duration-200">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-5 text-white/50 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FORMULAIRE
        ═══════════════════════════════════════════════════════ */}
        <section
          id="formulaire"
          className="py-24 px-4 sm:px-6 relative overflow-hidden"
        >
          {/* Ambient glow */}
          <div
            aria-hidden
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]"
            style={{
              background:
                'radial-gradient(ellipse, rgba(249,115,22,0.08) 0%, transparent 70%)',
            }}
          />

          <div className="relative max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <div className="section-divider" />
              <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
                Candidatez maintenant
              </h2>
              <p className="text-white/50 text-lg">
                Remplissez le formulaire. Nous vous contacterons sous 24h pour
                qualifier votre dossier.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 sm:p-10">
              <LeadForm />
            </div>
          </div>
        </section>

        {/* ── FOOTER ───────────────────────────────────────────── */}
        <footer className="border-t border-white/5 py-10 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-sm">
            <span className="font-display text-xl font-bold">
              DB<span className="text-brand-500">VISION</span>
            </span>
            <p>© {new Date().getFullYear()} DBVISION — Tous droits réservés</p>
            <div className="flex gap-6">
              <a href="/mentions-legales" className="hover:text-white/60 transition-colors">
                Mentions légales
              </a>
              <a href="/confidentialite" className="hover:text-white/60 transition-colors">
                Confidentialité
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
