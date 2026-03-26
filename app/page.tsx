"use client";

import * as React from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faBook } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Atkinson_Hyperlegible_Mono,
  Open_Sans,
  Overlock_SC,
} from "next/font/google";
import Image from "next/image";

const os = Open_Sans({
  subsets: ["latin"],
});

const handwriting = Overlock_SC({
  weight: "400",
  subsets: ["latin"],
});

const techy = Atkinson_Hyperlegible_Mono({
  subsets: ["latin"],
});

const LOCALES = ["en-US", "de-DE", "es-ES", "zh-CN"] as const;
type Locale = (typeof LOCALES)[number];

type Copy = {
  greeting: React.ReactNode;
  title: React.ReactNode;
  intro: React.ReactNode;
  languagesLead: string;
  languageHint: string;
  ctfLead: string;
  inaccuracyStatement: string;
};

const COPY: Record<Locale, Copy> = {
  "en-US": {
    greeting: (
      <>
        <strong>Bad</strong> evening.
      </>
    ),
    title: (
      <>
        I am <strong>Hanxuan.</strong>
      </>
    ),
    intro: <>I build full-stack things and play with languages.</>,
    languagesLead: "I speak some",
    languageHint: "Click a language code to shift my linguistic persona.",
    ctfLead: "Oh, I also capture",
    inaccuracyStatement:
      "This version is written manually and refined with the help of artificial intelligence, namely ChatGPT 5.4 Thinking. It remains faithful to my original meaning.",
  },

  "de-DE": {
    greeting: (
      <>
        <strong>Schlechte</strong> Nacht.
      </>
    ),
    title: (
      <>
        Ich bin <strong>Hanxuan.</strong>
      </>
    ),
    intro: <>Ich baue Full-Stack-Dinge und spiele mit Sprachen.</>,
    languagesLead: "Ich spreche etwas",
    languageHint:
      "Klicke auf einen Sprachcode, um meine Sprachpersona zu ändern.",
    ctfLead: "Ach ja, ich fange auch",
    inaccuracyStatement:
      "Ich spreche nicht besonders gut Deutsch. Diese Version wurde mit Hilfe künstlicher Intelligenz, nämlich ChatGPT 5.4 Thinking, übersetzt. Kleinere Ungenauigkeiten sind möglich.",
  },

  "es-ES": {
    greeting: (
      <>
        ...<strong>Malas</strong> noches.
      </>
    ),
    title: (
      <>
        Soy <strong>Hanxuan.</strong>
      </>
    ),
    intro: <>Construyo cosas full-stack y juego con los idiomas.</>,
    languagesLead: "Hablo algo de",
    languageHint:
      "Haz clic en un código de idioma para alterar mi persona lingüística.",
    ctfLead: "Ah, y también capturo",
    inaccuracyStatement:
      "Como no hablo muy bien español, esta versión ha sido traducida con ayuda de inteligencia artificial, en concreto ChatGPT 5.4 Thinking. Puede contener pequeñas imprecisiones.",
  },

  "zh-CN": {
    greeting: (
      <>
        晚上<strong>坏</strong>。
      </>
    ),
    title: (
      <>
        我是 <strong>Hanxuan。</strong>
      </>
    ),
    intro: <>我构建全栈项目，并且游玩语言。</>,
    languagesLead: "我认识一些",
    languageHint: "点击语言代码以切换我的语言人格。",
    ctfLead: "此外，我还捕捉",
    inaccuracyStatement: "本语言版本已经人工审校，并确保真实阐释仅限于本页所载内容之原意。",
  },
};

export default function Home() {
  const [locale, setLocale] = React.useState<Locale>("en-US");
  const [contentPhase, setContentPhase] = React.useState<"in" | "out">("in");
  const [catOnShow, setCatOnShow] = React.useState<"bad" | "utterly-bad">(
    "utterly-bad",
  );
  const switchTimeoutRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    const randomLocale = LOCALES[Math.floor(Math.random() * LOCALES.length)];
    setLocale(randomLocale);

    const randomCat = ["bad", "utterly-bad"][
      Math.floor(Math.random() * 2)
    ] as unknown as "bad" | "utterly-bad";
    setCatOnShow(randomCat);

    return () => {
      if (switchTimeoutRef.current) {
        window.clearTimeout(switchTimeoutRef.current);
      }
    };
  }, []);

  const switchLocale = React.useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) return;

      if (switchTimeoutRef.current) {
        window.clearTimeout(switchTimeoutRef.current);
      }

      setContentPhase("out");

      switchTimeoutRef.current = window.setTimeout(() => {
        setLocale(nextLocale);
        setContentPhase("in");
      }, 180);
    },
    [locale],
  );

  const t = COPY[locale];

  return (
    <div
      className={`${os.className} min-h-screen w-full flex items-center justify-center px-4 py-8 md:px-6`}
    >
      <div className="w-full max-w-6xl">
        <div className="c-border-earth relative overflow-hidden border-t-4 border-b-4">
          <div className="flex flex-col md:flex-row">
            <div className="flex w-full items-center justify-center px-6 pt-8 md:w-1/3 md:px-8 md:py-8 c-animation-fly-in-top">
              <div className="w-full max-w-55 md:max-w-65 lg:max-w-[320px]">
                {catOnShow == "utterly-bad" ? (
                  <Image
                    src="/utterly-bad.png"
                    width={720}
                    height={720}
                    alt="Cat."
                    className="h-auto w-full object-contain"
                    priority
                  />
                ) : (
                  <Image
                    src="/bad.png"
                    width={720}
                    height={720}
                    alt={"Cat."}
                    className="h-auto w-full object-contain"
                    priority
                  />
                )}
              </div>
            </div>

            <div className="flex w-full flex-col justify-between px-6 pb-8 pt-4 md:w-2/3 md:px-8 md:py-8">
              <div
                className={`c-animation-fly-in-top c-copy-switch ${
                  contentPhase === "in"
                    ? "c-copy-switch-in"
                    : "c-copy-switch-out"
                }`}
              >
                <div
                  className={`${handwriting.className} pb-2 text-2xl font-normal sm:text-3xl`}
                >
                  {t.greeting}
                </div>

                <div className="pb-3 text-4xl font-semibold leading-tight sm:text-5xl">
                  {t.title}
                </div>

                <div className="text-base leading-7 sm:text-lg sm:leading-8">
                  {t.intro}
                  <br />
                  <span className="inline">
                    {t.languagesLead}{" "}
                    <code
                      className={`${techy.className} inline break-words whitespace-normal`}
                    >
                      [
                      {LOCALES.map((item, idx) => (
                        <React.Fragment key={item}>
                          <button
                            type="button"
                            onClick={() => switchLocale(item)}
                            aria-pressed={item === locale}
                            className={`c-locale-button ${
                              item === locale ? "c-locale-button-active" : ""
                            }`}
                          >
                            {item}
                          </button>
                          {idx < LOCALES.length - 1 ? ", " : ""}
                        </React.Fragment>
                      ))}
                      ]
                    </code>
                    .
                  </span>
                  <br />
                  {t.languageHint}
                  <br />
                  {t.ctfLead}{" "}
                  <button
                    type="button"
                    onClick={() => {
                      alert("flag{0H-y0U-FounD-M#!}");
                    }}
                    className="underline decoration-1 underline-offset-4 transition-opacity duration-200 hover:opacity-70"
                  >
                    flags
                  </button>
                  .
                </div>
              </div>

              <div className="c-animation-fly-in-bottom pt-6 text-2xl sm:text-3xl">
                <a
                  href="https://github.com/baihanxuan"
                  className="mr-5 inline-block transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-80"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FontAwesomeIcon icon={faGithub} />
                </a>
                {/* <a
                  href="mailto:infringement@hanxuan.org"
                  className="mr-5 inline-block transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-80"
                  aria-label="Email"
                >
                  <FontAwesomeIcon icon={faEnvelope} />
                </a> */}
                <a
                  href="https://a.bad.pm"
                  className="inline-block transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-80"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Works"
                >
                  <FontAwesomeIcon icon={faBook} />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-2 min-h-16">{t.inaccuracyStatement}</div>
      </div>

      <style jsx global>{`
        .c-copy-switch {
          will-change: transform, opacity, filter;
          transition:
            opacity 180ms ease,
            transform 180ms ease,
            filter 300ms ease;
        }

        .c-copy-switch-in {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        .c-copy-switch-out {
          opacity: 0;
          transform: translateY(8px);
          filter: blur(3px);
        }

        .c-locale-button {
          position: relative;
          display: inline;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
          transition:
            transform 180ms ease,
            opacity 180ms ease,
            text-shadow 180ms ease;
        }

        .c-locale-button::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -0.08em;
          width: 100%;
          height: 1px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 180ms ease;
          opacity: 0.7;
        }

        .c-locale-button:hover {
          transform: translateY(-1px);
          opacity: 0.8;
        }

        .c-locale-button:hover::after {
          transform: scaleX(1);
        }

        .c-locale-button-active {
          font-weight: 700;
        }

        .c-locale-button-active::after {
          transform: scaleX(1);
        }

        @media (prefers-reduced-motion: reduce) {
          .c-copy-switch,
          .c-locale-button,
          .c-locale-button::after {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
