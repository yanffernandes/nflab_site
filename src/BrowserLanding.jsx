import { Fragment, useEffect, useRef, useState } from 'react'
import { browserCopy } from './browserCopy'
import './BrowserLanding.css'

const repo = 'https://github.com/yanffernandes/nfbrowser'
const media = '/browser/media/'
const screenshots = ['01-circle-or-star.png', '02-fallback.png', '03-friday.png', '04-format.png']
const commands = [
  'git clone ' + repo + '.git',
  'cd nfbrowser',
  './scripts/setup.sh',
  './scripts/install.sh --launch',
].join(' &&\n')

const icons = {
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.58.1.8-.25.8-.56v-2.19c-3.26.71-3.94-1.38-3.94-1.38-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.18.09 1.8 1.22 1.8 1.22 1.04 1.8 2.74 1.28 3.4.98.11-.76.41-1.28.74-1.57-2.6-.3-5.33-1.3-5.33-5.8 0-1.28.46-2.33 1.21-3.15-.12-.3-.52-1.49.12-3.1 0 0 .98-.32 3.22 1.2a11 11 0 0 1 5.86 0c2.24-1.52 3.22-1.2 3.22-1.2.64 1.61.24 2.8.12 3.1.75.82 1.21 1.87 1.21 3.15 0 4.5-2.74 5.49-5.35 5.78.43.37.8 1.08.8 2.18v3.22c0 .3.21.67.81.55A11.7 11.7 0 0 0 12 .6Z"
    />
  ),
  apple: (
    <path
      fill="currentColor"
      stroke="none"
      d="M17.4.7c.12 1.33-.46 2.66-1.22 3.6-.86 1-2.18 1.78-3.46 1.67-.15-1.27.46-2.65 1.23-3.52C14.8 1.46 16.25.76 17.4.7ZM21.5 17.2c-.55 1.47-1.25 2.76-2.18 4-1.05 1.4-1.89 2.11-3.12 2.11-1.24 0-1.8-.8-3.55-.8-1.76 0-2.49.82-3.6.82-1.17 0-2.18-.95-3.19-2.36C2 15.64 1.82 9.41 5.59 7.25a5.38 5.38 0 0 1 5-.21c.76.29 1.39.58 1.86.58.6 0 1.16-.26 1.99-.57 1.7-.67 4.45-1.13 6.52 1.72-3.85 2.16-3.48 6.89.54 8.43Z"
    />
  ),
  play: (
    <path
      d="M6 4.6c0-1 1-1.5 1.8-1l12.1 7.35c.8.48.8 1.62 0 2.1L7.8 20.4c-.8.5-1.8 0-1.8-1Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  external: <path d="M6 18 18 6M6.8 6H18v11.2" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  expand: <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="13" rx="2" />
      <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
    </>
  ),
  check: <path d="m4 12 5 5L20 6" />,
  spaces: <path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" />,
  peek: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <rect x="9" y="8" width="9" height="8" rx="1.5" />
      <path d="M6 9h.01M6 12h.01" />
    </>
  ),
  terminal: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m6 9 3 3-3 3m6 0h5" />
    </>
  ),
}

function Icon({ name, size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  )
}

function Video({ t, lang }) {
  const dialog = useRef(null)
  const video = useRef(null)
  const src = media + 'nfbrowser-' + lang

  function play() {
    dialog.current.showModal()
    video.current.play().catch(() => {
      // Native controls remain available if playback requires another gesture.
    })
  }

  function reset() {
    video.current.pause()
    video.current.currentTime = 0
  }

  return (
    <>
      <button type="button" className="nf-button nf-play" aria-haspopup="dialog" onClick={play}>
        <Icon name="play" size={16} /> {t.play} <span>0:17</span>
      </button>
      <dialog
        className="nf-film"
        ref={dialog}
        aria-labelledby="nf-film-title"
        aria-describedby="nf-transcript"
        onClose={reset}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close()
        }}
      >
        <div>
          <header>
            <h2 id="nf-film-title">{t.video}</h2>
            <button type="button" aria-label={t.close} onClick={() => dialog.current.close()}>
              <Icon name="close" size={20} />
            </button>
          </header>
          <video controls playsInline preload="none" ref={video} width="1080" height="1080">
            <source src={src + '.mp4'} type='video/mp4; codecs="avc1.640020"' />
            <source src={src + '.webm'} type="video/webm" />
          </video>
          <p id="nf-transcript" hidden>
            {t.transcript}
          </p>
        </div>
      </dialog>
    </>
  )
}

function Comparison({ t, lang }) {
  const [example, setExample] = useState('CSS')
  const [fixed, setFixed] = useState(false)
  const index = (example === 'CSS' ? 0 : 2) + Number(fixed)
  const image = media + screenshots[index]
  const url = '/browser/demo/' + (lang === 'pt' ? '?lang=pt' : '') + (example === 'HTML' ? '#week' : '')

  return (
    <figure className="nf-comparison" id="compare" aria-label={t.compare}>
      <a className="nf-capture" href={image} target="_blank" rel="noreferrer" aria-label={t.enlarge}>
        <img src={image} width="2880" height="1784" fetchPriority="high" alt={t.caption[index]} />
        <span>
          <Icon name="expand" />
        </span>
      </a>
      <figcaption>
        <div className="nf-controls">
          <div className="nf-choices" role="group" aria-label={t.cases}>
            {['CSS', 'HTML'].map((kind) => (
              <button
                key={kind}
                type="button"
                aria-pressed={example === kind}
                onClick={() => {
                  if (example !== kind) {
                    setExample(kind)
                    setFixed(false)
                  }
                }}
              >
                {kind}
              </button>
            ))}
          </div>
          <button
            type="button"
            role="switch"
            className="nf-toggle"
            aria-checked={fixed}
            onClick={() => setFixed(!fixed)}
          >
            <span aria-hidden="true" /> {t.corrected}
          </button>
          <a className="nf-link" href={url} target="_blank" rel="noreferrer">
            {t.try} <Icon name="external" size={16} />
          </a>
        </div>
        <p aria-live="polite" className="nf-caption">
          {t.caption[index]}
        </p>
        <p className="nf-tip">
          {t.tip} <kbd aria-label={t.shortcut}>⌥⌘E</kbd> {t.tipEnd}
        </p>
      </figcaption>
    </figure>
  )
}

function Install({ t }) {
  const [status, setStatus] = useState('copy')
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(commands)
      setStatus('copied')
      timer.current = setTimeout(() => setStatus('copy'), 2600)
    } catch {
      setStatus('failed')
    }
  }

  return (
    <section className="nf-install" id="install" aria-labelledby="nf-build">
      <div>
        <h2 id="nf-build">{t.buildTitle}</h2>
        <p>{t.buildLead}</p>
        <a className="nf-link" href={repo + '#chromium-engine'}>
          {t.limitations} <Icon name="external" size={16} />
        </a>
      </div>
      <div>
        <div className="nf-code">
          <div>
            <span>
              <Icon name="terminal" /> Terminal
            </span>
            <button type="button" onClick={copy} aria-live="polite">
              <Icon name={status === 'copied' ? 'check' : 'copy'} size={16} />
              {status === 'copied' ? t.copied : t.copy}
            </button>
          </div>
          <pre tabIndex="0">
            <code>
              {commands.split(/(\/+)/).map((part, i) => (
                <Fragment key={i}>
                  {part}
                  {part === '/' && <wbr />}
                </Fragment>
              ))}
            </code>
          </pre>
        </div>
        {status === 'failed' && <p role="alert">{t.failed}</p>}
        <p className="nf-note">{t.buildNote}</p>
      </div>
    </section>
  )
}

export function BrowserLanding({ lang, browserHost }) {
  const t = browserCopy[lang]
  const lab = (browserHost ? 'https://nflab.org/' : '/') + (lang === 'en' ? '?lang=en' : '')
  const base = browserHost ? '/' : '/browser/'

  useEffect(() => {
    document.title = 'NF Browser — ' + t.headline.join(' ')
    if (!document.querySelector('link[rel="canonical"]')) {
      document.querySelector('meta[name="description"]').content = t.lead
    }
  }, [t])

  return (
    <div className="nf-browser" id="top">
      <a className="nf-skip" href="#main">
        {t.skip}
      </a>
      <header className="nf-header nf-width">
        <a className="nf-brand" href="#top">
          <img width="40" height="40" src="/browser-icon.png" alt="" /> NF Browser
        </a>
        <nav aria-label={t.nav}>
          <a href="#compare">{t.compare}</a>
          <a href="#features">{t.features}</a>
          <a href="#install">{t.install}</a>
          <a href={lab}>
            NFLab <Icon name="external" size={14} />
          </a>
        </nav>
        <div className="nf-actions">
          <div className="nf-lang" role="group" aria-label={t.language}>
            <a
              href={base}
              hrefLang="pt-BR"
              lang="pt-BR"
              aria-label="PT — Português"
              aria-current={lang === 'pt' ? 'page' : undefined}
            >
              PT
            </a>
            <a
              href={base + 'en/'}
              hrefLang="en"
              lang="en"
              aria-label="EN — English"
              aria-current={lang === 'en' ? 'page' : undefined}
            >
              EN
            </a>
          </div>
          <a className="nf-repo" href={repo} aria-label="GitHub">
            <Icon name="github" size={19} /> <span>GitHub</span>
          </a>
        </div>
      </header>

      <main id="main">
        <div className="nf-showcase">
          <div className="nf-intro">
            <div className="nf-platform">
              macOS 15.4+ <span aria-hidden="true" /> {t.open}
            </div>
            <h1>
              {t.headline[0]} <span>{t.headline[1]}</span>
            </h1>
            <p>{t.lead}</p>
            <div className="nf-cta">
              <a className="nf-button nf-primary" href="#install">
                <Icon name="apple" size={20} />
                {t.getStarted}
              </a>
              <Video t={t} lang={lang} />
            </div>
          </div>
          <Comparison t={t} lang={lang} />
        </div>
        <div className="nf-width nf-details">
          <section id="features" className="nf-features" aria-labelledby="nf-tools">
            <h2 id="nf-tools">{t.featureHeadline}</h2>
            <div>
              {t.tools.map(([name, description], i) => (
                <article key={name} id={i === 2 ? 'agent' : undefined}>
                  <Icon name={['spaces', 'peek', 'terminal'][i]} size={30} />
                  <h3>{name}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>
          <Install t={t} />
        </div>
      </main>

      <footer className="nf-width nf-footer">
        <a className="nf-signature" href={lab}>
          <span aria-hidden="true" />
          NF Browser {t.by} NFLab
        </a>
        <div>
          <a href={repo + '/issues'}>{t.report}</a>
          <a href={repo + '#open-source--credits'}>{t.credits}</a>
          <a href={repo + '/blob/main/THIRD_PARTY_NOTICES.md'}>{t.notices}</a>
          <a href={repo + '/blob/main/LICENSE'}>GPL-3.0</a>
        </div>
      </footer>
    </div>
  )
}
