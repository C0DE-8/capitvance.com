import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiLayers,
  FiShield,
  FiPlus,
  FiMinus,
  FiMenu,
  FiX,
  FiActivity,
  FiCheck,
  FiPause,
  FiPlay,
  FiUserCheck,
  FiClock,
  FiFileText,
} from "react-icons/fi";
import { SiBitcoin, SiEthereum } from "react-icons/si";
import { Brand, Button, ArrowLink } from "../components/UI";
import s from "./Landing.module.css";
import HeroMarketCard from "../components/HeroMarketCard";
import TradingViewMarkets from "../components/TradingViewMarkets";
import SitePreloader from "../components/SitePreloader";
import DemoActivityToast from "../components/DemoActivityToast";
import { session } from "../api/client";
import { CoinTicker, TradingRoutes, BitcoinNews, MiningSection, CommunitySection } from "../components/LandingExtras";
export default function Landing() {
  const loggedIn = Boolean(session.get());
  const [menu, setMenu] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const headlines = ["whole market.", "clearer signals.", "every position.", "your portfolio.", "what comes next."];
  const [cardIndex, setCardIndex] = useState(0);
  const heroCards = [
    ["Your market, in perspective", "Portfolio tools in one place"],
    ["Follow every position", "Trading activity at a glance"],
    ["Keep balances in view", "Wallet and account, connected"],
    ["Make your next move", "Review the details as you go"],
  ];
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => setHeadlineIndex((value) => (value + 1) % headlines.length), 4200);
    const cardTimer = window.setInterval(() => setCardIndex((value) => (value + 1) % heroCards.length), 3600);
    return () => { window.clearInterval(timer); window.clearInterval(cardTimer); };
  }, []);
  return (
    <>
      {!ready && <SitePreloader onReady={setReady} />}
      <div className={s.page} inert={!ready}>
        {ready && <DemoActivityToast />}
        <div className={s.announcement}>
          <span className={s.liveDot} /> CAPITVANCE / YOUR DIGITAL ASSET WORKSPACE{" "}
          <Link to="/register">
            Meet your next chapter <FiArrowUpRight />
          </Link>
        </div>
        <header className={s.header}>
          <Brand />
          <nav className={menu ? s.open : ""}>
            <a href="#possibilities" onClick={() => setMenu(false)}>
              Why Capitvance
            </a>
            <a href="#markets" onClick={() => setMenu(false)}>
              Explore markets
            </a>
            <a href="#how-it-works" onClick={() => setMenu(false)}>
              How it works
            </a>
            <a href="#mining" onClick={() => setMenu(false)}>Mining</a>
            <a href="#news" onClick={() => setMenu(false)}>News</a>
            <a href="#faq" onClick={() => setMenu(false)}>
              FAQs
            </a>
          </nav>
          <div className={s.navActions}>
            {loggedIn ? (
              <Button to="/app">
                Dashboard <FiArrowUpRight />
              </Button>
            ) : (
              <>
                <Link to="/login">Log in</Link>
                <Button to="/register">
                  Get started <FiArrowUpRight />
                </Button>
              </>
            )}
            <button
              className={s.menuButton}
              onClick={() => setMenu(!menu)}
              aria-label="Toggle navigation"
              aria-expanded={menu}
            >
              {menu ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </header>
        <main>
          <section className={s.hero}>
            <div className={s.heroCopy}>
              <div className={s.pill}>
                <span />
                DIGITAL ASSETS, IN FULL VIEW
              </div>
              <h1>
                See the
                <br /><span key={headlineIndex} className={s.typedHeadline}>{headlines[headlineIndex]}</span>
              </h1>
              <p>
                Markets move fast. Your workspace should make every balance,
                position, and next step easier to understand.
              </p>
              <div className={s.heroActions}>
                <Button to="/register">
                  Enter Capitvance <FiArrowUpRight />
                </Button>
                <ArrowLink to="/preview">Explore the platform</ArrowLink>
              </div>
              <div className={s.heroNote}>
                <FiShield /> One connected view <span>•</span> Built around you
              </div>
            </div>
            <div
              className={`${s.heroVisual} ${motionPaused ? s.motionPaused : ""}`}
            >
              <div className={s.orbit} aria-hidden="true">
                <span className={s.orbitTrail} />
              </div>
              <div className={s.orbitTwo} aria-hidden="true">
                <span className={s.orbitTrail} />
              </div>
              <div className={s.grid} aria-hidden="true" />
              <div className={s.coinOrbit} aria-hidden="true"><span>₿</span><span>Ξ</span><span>◎</span></div>
              <button
                type="button"
                className={s.motionToggle}
                onClick={() => setMotionPaused((p) => !p)}
                aria-label={
                  motionPaused
                    ? "Resume hero animation"
                    : "Pause hero animation"
                }
                aria-pressed={motionPaused}
              >
                {motionPaused ? <FiPlay /> : <FiPause />}
              </button>
              <div className={s.floatEth} aria-hidden="true">
                <SiEthereum />
              </div>
              <div className={s.floatBtc} aria-hidden="true">
                <SiBitcoin />
              </div>
              <div className={s.portfolio}>
                <div className={s.marketPair}><HeroMarketCard asset="BTC" /><HeroMarketCard asset="ETH" /></div>
              </div>
              <div className={s.ufoCard} aria-label="Capitvance orbital trading signal illustration">
                <svg viewBox="0 0 220 190" role="img" aria-label="A luminous trading saucer projecting a market signal">
                  <defs>
                    <linearGradient id="ufoHull" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d7ff91"/><stop offset=".55" stopColor="#59e8d0"/><stop offset="1" stopColor="#207c72"/></linearGradient>
                    <radialGradient id="ufoBeam"><stop stopColor="#c8ff72" stopOpacity=".35"/><stop offset="1" stopColor="#54e4ce" stopOpacity="0"/></radialGradient>
                  </defs>
                  <ellipse cx="110" cy="163" rx="96" ry="12" fill="none" stroke="#54e4ce" strokeOpacity=".55"/>
                  <path d="m73 91-36 67h146l-36-67" fill="url(#ufoBeam)"/>
                  <ellipse cx="110" cy="88" rx="76" ry="25" fill="url(#ufoHull)"/>
                  <path d="M66 83c5-23 20-40 44-40s39 17 44 40" fill="#a4ffe8" fillOpacity=".32" stroke="#c8ff72" strokeWidth="2"/>
                  <ellipse cx="110" cy="88" rx="76" ry="25" fill="none" stroke="#e2ffb2" strokeOpacity=".8"/>
                  <path d="M57 89q53 20 106 0" fill="none" stroke="#0b3b34" strokeOpacity=".7" strokeWidth="3"/>
                  <circle cx="67" cy="90" r="4" fill="#f5ffe7"/><circle cx="110" cy="101" r="4" fill="#f5ffe7"/><circle cx="153" cy="90" r="4" fill="#f5ffe7"/>
                  <path d="M25 33h20m-10-10v20M181 45h16m-8-8v16" stroke="#c8ff72" strokeOpacity=".8" strokeLinecap="round"/>
                  <path d="M18 142c22-20 32-4 50-20s35-10 49-1 25 7 39-8 27-11 47 1" fill="none" stroke="#c8ff72" strokeWidth="2"/>
                </svg>
                <span>MARKET SIGNAL / 01</span>
              </div>
              <div className={s.floatingCard}>
                <span className={s.check}>
                  <FiCheck />
                </span>
                <div className={s.cardMessageViewport} aria-live="polite">
                  <div key={cardIndex} className={s.cardMessage}>
                    {heroCards[cardIndex][0]}
                    <small>{heroCards[cardIndex][1]}</small>
                  </div>
                </div>
                <FiArrowUpRight />
              </div>
            </div>
          </section>
          <CoinTicker />
          <section className={`${s.section} ${s.confidence}`}>
            <div className={s.sectionHeading}>
              <div>
                <span className={s.eyebrow}>BUILT FOR EVERY STEP</span>
                <h2>
                  More visibility.
                  <br />Less guesswork.
                </h2>
              </div>
              <p>Explore the controls available in your account.</p>
            </div>
            <div className={s.confidenceCards}>
              <article>
                <span className={s.confidenceNumber}>01</span>
                <div className={s.confidenceIcon}><FiUserCheck /></div>
                <h3>Account review</h3>
                <p>
                  Complete your profile and identity details in one place, then
                  follow the review status from your account.
                </p>
                <Link to="/register">Set up your account <FiArrowUpRight /></Link>
              </article>
              <article>
                <span className={s.confidenceNumber}>02</span>
                <div className={s.confidenceIcon}><FiClock /></div>
                <h3>Request tracking</h3>
                <p>
                  See deposit and withdrawal requests with their current status
                  and submission date inside your wallet.
                </p>
                <Link to="/preview">Preview the workspace <FiArrowUpRight /></Link>
              </article>
              <article>
                <span className={s.confidenceNumber}>03</span>
                <div className={s.confidenceIcon}><FiFileText /></div>
                <h3>Clear account records</h3>
                <p>
                  Keep balances, investments, and activity history organized in
                  a dashboard designed for easy review.
                </p>
                <Link to="/register">Start exploring <FiArrowUpRight /></Link>
              </article>
            </div>
          </section>
          <section className={s.section} id="possibilities">
            <div className={s.sectionHeading}>
              <div>
                <span className={s.eyebrow}>BUILT AROUND YOU</span>
                <h2>
                  Your ambitions.
                  <br />
                  Meet your possibilities.
                </h2>
              </div>
              <p>
                From your first investment to your next big move.
                <br />
                The tools to move forward, all together.
              </p>
            </div>
            <div className={s.features}>
              <article>
                <div className={s.featureIcon}>
                  <FiLayers />
                </div>
                <span className={s.number}>01 /</span>
                <h3>One home for your portfolio</h3>
                <p>
                  See your balances, investments, and transaction history in one
                  thoughtfully designed space.
                </p>
                <ArrowLink to="/preview">Find your perspective</ArrowLink>
                <div className={s.stackArt}>
                  <div>
                    <SiBitcoin />
                    <span>Bitcoin</span>
                    <b>BTC</b>
                  </div>
                  <div>
                    <SiEthereum />
                    <span>Ethereum</span>
                    <b>ETH</b>
                  </div>
                </div>
              </article>
              <article>
                <div className={s.featureIcon}>
                  <FiActivity />
                </div>
                <span className={s.number}>02 /</span>
                <h3>A strategy that fits you</h3>
                <p>
                  Explore investment plans and copy trading. Compare the details
                  before choosing your next step.
                </p>
                <ArrowLink to="/register">Explore your options</ArrowLink>
                <div className={s.bars}>
                  {[25, 36, 32, 52, 44, 65, 57, 79, 71, 95, 87, 110].map(
                    (h, i) => (
                      <i key={i} style={{ height: h }} />
                    ),
                  )}
                </div>
              </article>
              <article>
                <div className={s.featureIcon}>
                  <FiShield />
                </div>
                <span className={s.number}>03 /</span>
                <h3>Clarity at every step</h3>
                <p>
                  Track deposit and withdrawal requests, verify your identity,
                  and stay connected to your account.
                </p>
                <ArrowLink to="/register">Make yourself at home</ArrowLink>
                <div className={s.shieldArt}>
                  <div>
                    <FiShield />
                    <FiCheck />
                  </div>
                  <span>YOUR ACCOUNT. YOUR OVERVIEW.</span>
                </div>
              </article>
            </div>
          </section>
          <TradingRoutes />
          <section className={s.section} id="markets">
            <div className={s.sectionHeading}>
              <div>
                <span className={s.eyebrow}>EXPAND YOUR HORIZONS</span>
                <h2>A world that never stands still.</h2>
              </div>
              <ArrowLink to="/register">Explore investments</ArrowLink>
            </div>
            <TradingViewMarkets />
          </section>
          <BitcoinNews />
          <MiningSection />
          <CoinTicker compact />
          <CommunitySection />
          <section className={`${s.section} ${s.steps}`} id="how-it-works">
            <div>
              <span className={s.eyebrow}>SMALL STEPS. NEW POSSIBILITIES.</span>
              <h2>
                Your future starts
                <br />
                with a first step.
              </h2>
              <Button to="/register">
                Let’s get started <FiArrowUpRight />
              </Button>
            </div>
            <div className={s.stepsList}>
              {[
                [
                  "Create your account",
                  "A few details to get you started. Your own space to see the bigger picture.",
                ],
                [
                  "Make it yours",
                  "Verify your identity and fund your account with the available deposit methods.",
                ],
                [
                  "Find your next move",
                  "Explore plans, review the terms, and follow your investments in one place.",
                ],
              ].map(([title, text], i) => (
                <div key={title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <FiArrowUpRight />
                </div>
              ))}
            </div>
          </section>
          <section className={`${s.section} ${s.faq}`} id="faq">
            <div>
              <span className={s.eyebrow}>A LITTLE MORE CLARITY</span>
              <h2>
                Good questions.
                <br />
                Straight answers.
              </h2>
              <p>Get to know your next investment space.</p>
            </div>
            <div>
              {[
                [
                  "What can I do with Capitvance?",
                  "Manage your account, explore investment plans, follow copy traders, place supported trades, and track deposit and withdrawal requests from your dashboard.",
                ],
                [
                  "Can I mine crypto on Capitvance today?",
                  "Mining equipment levels, hourly credits, batteries, and account controls are available in the mining workspace. Configure and manage the service from the admin workspace.",
                ],
                [
                  "Are the news and prices live?",
                  "Market quotes come from Binance and refresh approximately every minute. Bitcoin headlines are provided by TradingView. Provider delays and outages can occur; unavailable or delayed quotes are labeled.",
                ],
                [
                  "How do I fund my account?",
                  "After signing in, open Wallet, choose an available asset, and use the deposit address displayed for that asset. Submit your amount and payment proof for review.",
                ],
                [
                  "Are investment returns guaranteed?",
                  "No. Investments and digital assets carry risk, including the loss of capital. Review every plan’s terms and make decisions that suit your circumstances.",
                ],
                [
                  "Is this a self-custody Web3 wallet?",
                  "No. Capitvance is an account-based investment platform. The dashboard uses the platform’s balances and deposit addresses; it does not connect to or control a self-custody wallet.",
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <FiPlus className={s.plus} />
                    <FiMinus className={s.minus} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
          <section className={s.cta}>
            <div className={s.ctaGlow} />
            <span className={s.eyebrow}>THE NEXT CHAPTER IS YOURS</span>
            <h2>
              Think forward.
              <br />
              <span>Start here.</span>
            </h2>
            <Button to="/register">
              Create your account <FiArrowUpRight />
            </Button>
            <p>A little vision can go a long way.</p>
          </section>
        </main>
        <footer className={s.footer}>
          <div>
            <Brand />
            <span>A clearer perspective. A world of possibilities.</span>
            <a href="#faq">
              Questions? Start here <FiArrowRight />
            </a>
            <Link to="/terms">
              Terms &amp; investment policy <FiArrowRight />
            </Link>
          </div>
          <p>
            Investing involves risk. Asset values can rise or fall, and you may
            lose your capital. Market quotes may be delayed and are not
            investment advice.
          </p>
          <div className={s.copyright}>
            <span>
              © {new Date().getFullYear()} Capitvance. All rights
              reserved.
            </span>
            <span>
              Built for your next chapter. <FiArrowUpRight />
            </span>
          </div>
        </footer>
      </div>
    </>
  );
}
