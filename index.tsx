import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Coins,
  Dribbble,
  Goal,
  ShieldCheck,
  Target,
  Ticket,
  Trophy,
} from "lucide-react";

import { useGame } from "@/components/game-provider";
import { MatchCard } from "@/components/match-card";
import { MobileSlipBar } from "@/components/page-parts";
import { demoPlayers, featuredMatches, matchesBySport } from "@/lib/demo-data";
import { buildLeaderboard, formatCoins } from "@/lib/game";

// Ana sayfa og:image vermez; paylaşım görselini barındırma ekler.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BETZONE — Sanal Spor Tahmin Oyunu" },
      {
        name: "description",
        content:
          "Futbol ve basketbol maçlarını tahmin et, 1.000 sanal coin ile kupon oluştur ve liderlik tablosunda yüksel. Gerçek para yok.",
      },
      { property: "og:title", content: "BETZONE — Sanal Spor Tahmin Oyunu" },
      {
        property: "og:description",
        content:
          "Futbol ve basketbol maçlarını tahmin et, 1.000 sanal coin ile kupon oluştur ve liderlik tablosunda yüksel. Gerçek para yok.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

const steps = [
  {
    icon: Coins,
    title: "1.000 coin ile başla",
    text: "Kayıt olan her oyuncunun cüzdanına 1.000 sanal coin eklenir.",
  },
  {
    icon: Target,
    title: "Tahminini seç",
    text: "Futbol ve basketbol maçlarında oranlara dokun, kuponuna ekle.",
  },
  {
    icon: Trophy,
    title: "Kazan ve yüksel",
    text: "Kuponun tutarsa coin kazan, liderlik tablosunda sıranı yükselt.",
  },
];

function HomePage() {
  const { state } = useGame();
  const top = buildLeaderboard(demoPlayers).slice(0, 5);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-hero">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          className="pointer-events-none absolute -right-24 top-1/2 h-[130%] -translate-y-1/2 text-foreground/[0.06]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="20" y="20" width="560" height="360" rx="6" />
          <line x1="300" y1="20" x2="300" y2="380" />
          <circle cx="300" cy="200" r="70" />
          <rect x="20" y="110" width="90" height="180" />
          <rect x="490" y="110" width="90" height="180" />
          <rect x="20" y="155" width="36" height="90" />
          <rect x="544" y="155" width="36" height="90" />
        </svg>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-success">
              <ShieldCheck className="size-4" />
              Sadece sanal coin · Gerçek para yok
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold uppercase leading-[0.95] sm:text-7xl">
              Maçı oku,
              <br />
              <span className="text-gold-gradient">tahminini yap,</span>
              <br />
              zirveye çık.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              BETZONE, futbol ve basketbol bilgini sanal coinlerle sınadığın ücretsiz bir tahmin
              oyunu. Kuponunu oluştur, arkadaşlarınla sıralamada yarış.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {state.user ? (
                <Link
                  to="/kupon"
                  className="flex h-12 items-center gap-2 rounded-xl bg-gold-gradient px-6 font-display text-lg font-bold uppercase tracking-wide text-primary-foreground shadow-gold hover:opacity-90"
                >
                  Kuponuma Git <ArrowRight className="size-5" />
                </Link>
              ) : (
                <Link
                  to="/kayit"
                  className="flex h-12 items-center gap-2 rounded-xl bg-gold-gradient px-6 font-display text-lg font-bold uppercase tracking-wide text-primary-foreground shadow-gold hover:opacity-90"
                >
                  1.000 Coin ile Başla <ArrowRight className="size-5" />
                </Link>
              )}
              <Link
                to="/futbol"
                className="flex h-12 items-center rounded-xl border border-border bg-secondary px-6 font-display text-lg font-bold uppercase tracking-wide hover:bg-accent"
              >
                Maçlara Göz At
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-primary/30 bg-card/80 p-5 shadow-card backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 font-display text-xl font-bold uppercase">
                <Ticket className="size-5 text-primary" /> Örnek Kupon
              </p>
              <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-bold text-success">
                Kazandı
              </span>
            </div>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                ["Anadolu Kartalları – Boğaz United", "Maç Sonucu: 1", "1.95"],
                ["Boğaz Devleri – Kapadokya Basket", "Maç Sonucu: 1", "1.40"],
                ["Kuzey Aslanları – Liman City", "2.5 Üst", "1.78"],
              ].map(([match, pick, odds]) => (
                <li
                  key={match}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-secondary px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{match}</p>
                    <p className="text-xs text-muted-foreground">{pick}</p>
                  </div>
                  <span className="shrink-0 font-bold text-primary">{odds}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
              <div>
                <dt className="text-xs text-muted-foreground">Oynanan</dt>
                <dd className="font-display text-2xl font-bold">100</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Toplam oran</dt>
                <dd className="font-display text-2xl font-bold text-primary">4.86</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Kazanç</dt>
                <dd className="font-display text-2xl font-bold text-success">486</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10">
        <section aria-label="Spor dalları" className="grid gap-4 sm:grid-cols-2">
          {(
            [
              {
                to: "/futbol",
                icon: Goal,
                title: "Futbol",
                count: matchesBySport("futbol").length,
              },
              {
                to: "/basketbol",
                icon: Dribbble,
                title: "Basketbol",
                count: matchesBySport("basketbol").length,
              },
            ] as const
          ).map(({ to, icon: Icon, title, count }) => (
            <Link
              key={to}
              to={to}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/60"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                <Icon className="size-7" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-3xl font-bold uppercase">{title}</h2>
                <p className="text-sm text-muted-foreground">{count} maç tahmine açık</p>
              </div>
              <ArrowRight className="size-6 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </section>

        <section aria-label="Öne çıkan maçlar">
          <div className="mb-4 flex items-end justify-between gap-3">
            <h2 className="flex items-center gap-3 font-display text-3xl font-bold uppercase">
              <span className="h-6 w-1 rounded-full bg-primary" />
              Öne Çıkan Maçlar
            </h2>
            <Link to="/futbol" className="shrink-0 text-sm font-bold text-primary hover:underline">
              Tüm maçlar
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featuredMatches.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-2">
          <section aria-label="Nasıl oynanır">
            <h2 className="mb-4 flex items-center gap-3 font-display text-3xl font-bold uppercase">
              <span className="h-6 w-1 rounded-full bg-success" />
              Nasıl Oynanır?
            </h2>
            <ol className="space-y-3">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li
                  key={title}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-4 shadow-card"
                >
                  <span className="relative flex size-12 items-center justify-center rounded-xl bg-secondary text-success">
                    <Icon className="size-6" />
                    <span className="absolute -left-2 -top-2 flex size-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                  </span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-label="Haftanın liderleri">
            <div className="mb-4 flex items-end justify-between gap-3">
              <h2 className="flex items-center gap-3 font-display text-3xl font-bold uppercase">
                <span className="h-6 w-1 rounded-full bg-primary" />
                Liderler
              </h2>
              <Link
                to="/liderlik"
                className="shrink-0 text-sm font-bold text-primary hover:underline"
              >
                Tüm sıralama
              </Link>
            </div>
            <ol className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              {top.map((p) => (
                <li
                  key={p.username}
                  className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-3 last:border-b-0"
                >
                  <span
                    className={
                      p.rank <= 3
                        ? "font-display text-2xl font-bold text-primary"
                        : "font-display text-2xl font-bold text-muted-foreground"
                    }
                  >
                    {p.rank}
                  </span>
                  <span className="truncate font-semibold">{p.username}</span>
                  <span className="shrink-0 font-bold text-success">
                    {formatCoins(p.coins)} coin
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
      <MobileSlipBar />
    </>
  );
}
