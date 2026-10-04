import { useState } from 'react'
import './BrowserLanding.css'

const landingContent = {
  pt: {
    backToLab: '← Voltar para NFLab.org',
    tag: 'macOS 14+ • Apple Silicon & Intel',
    eyebrow: 'NFBrowser • Navegador Experimental NFLab',
    titleMain: 'Navegação Fluida.',
    titleAccent: 'Dual Engine & IA Integrada.',
    subtitle:
      'Construído nativamente em Swift e SwiftUI. Alterne entre a velocidade do WebKit e a compatibilidade do Chromium por espaço, com pré-visualização Peek flutuante e terminal de agente de IA embutido.',
    downloadDmg: 'Baixar DMG (v0.2.14)',
    viewGithub: 'Código no GitHub',
    copyInstall: 'Copiar comando de instalação',
    copied: 'Copiado!',
    installNote: 'Instalação com 1 comando via terminal:',
    mockupSpaceWork: 'Trabalho (WebKit)',
    mockupSpaceDev: 'Dev & Testes (Chromium)',
    mockupSpacePersonal: 'Pessoal (WebKit)',
    mockupUrl: 'https://browser.nflab.org',
    mockupPeekTitle: 'Peek Preview Flutuante',
    mockupPeekDesc: 'Clique ou passe o mouse em links para abrir uma pré-visualização elegante sem sair da página.',
    mockupPromoteTab: 'Promover para Aba Permanente',
    mockupAgentTitle: 'Browser Agent Terminal',
    mockupAgentRunning: 'AGY Agente ativo: analisando DOM...',
    featuresTitle: 'Recursos Feitos para Quem Produz',
    featuresTag: 'arquitetura nativa',
    f1Title: 'Dual Engine: WebKit + Chromium',
    f1Body:
      'O melhor dos dois mundos: use WebKit para economia de bateria e velocidade instantânea, ou Chromium nativo (CEF) quando precisar de máxima compatibilidade web.',
    f2Title: 'Peek Flutuante (Arc-style)',
    f2Body:
      'Abra links em uma janela modal flutuante sobre a página atual. Veja o que precisa, feche com Esc ou promova para aba definitiva com um clique.',
    f3Title: 'Spaces & Perfis Isolados',
    f3Body:
      'Organize suas abas em Spaces com ícones especiais (Check, X, customizados), sessões, cookies e configurações de privacidade totalmente isoladas.',
    f4Title: 'Terminal de Agente de IA',
    f4Body:
      'Painel lateral integrado para rodar agentes inteligentes (Antigravity, Gemini, scripts locais) com controle seguro e automação de páginas.',
    f5Title: 'Lifecycle Fluido & Undo (Cmd+Z)',
    f5Body:
      'Fechamento instantâneo em 0ms com suporte total a desfazer abas fechadas (Cmd+Z) e reordenação drag-and-drop com animações de mola.',
    f6Title: '100% Aberto & Sem Rastreamento',
    f6Body:
      'Privacidade em primeiro lugar: bloqueador de anúncios nativo, proteção contra fingerprinting e zero telemetria comercial sob licença GPL-3.0.',
    buildTitle: 'Como Compilar e Rodar Localmente',
    buildTag: 'open source',
    step1: 'Clone o repositório',
    step2: 'Instale as ferramentas de build',
    step3: 'Compile e abra o NFBrowser',
    footerAttribution: 'NFBrowser é um projeto open source mantido pela NFLab.',
    footerLicense: 'Licenciado sob GPL-3.0. Baseado no Ora Browser.',
  },
  en: {
    backToLab: '← Back to NFLab.org',
    tag: 'macOS 14+ • Apple Silicon & Intel',
    eyebrow: 'NFBrowser • NFLab Experimental Browser',
    titleMain: 'Fluid Navigation.',
    titleAccent: 'Dual Engine & Built-in AI.',
    subtitle:
      'Built natively with Swift and SwiftUI. Switch between Apple WebKit speed and Chromium compatibility per space, featuring floating Peek modals and an embedded AI agent terminal.',
    downloadDmg: 'Download DMG (v0.2.14)',
    viewGithub: 'Source on GitHub',
    copyInstall: 'Copy install command',
    copied: 'Copied!',
    installNote: 'One-line terminal installation:',
    mockupSpaceWork: 'Work (WebKit)',
    mockupSpaceDev: 'Dev & Tests (Chromium)',
    mockupSpacePersonal: 'Personal (WebKit)',
    mockupUrl: 'https://browser.nflab.org',
    mockupPeekTitle: 'Floating Peek Preview',
    mockupPeekDesc: 'Click or hover links to open a modal preview over the page without cluttering your tabs.',
    mockupPromoteTab: 'Promote to Permanent Tab',
    mockupAgentTitle: 'Browser Agent Terminal',
    mockupAgentRunning: 'AGY Agent active: analyzing DOM...',
    featuresTitle: 'Engineered for Real Flow',
    featuresTag: 'native architecture',
    f1Title: 'Dual Engine: WebKit + Chromium',
    f1Body:
      'The best of both worlds: ultra-efficient WebKit for battery life and swiftness, or native Chromium (CEF) whenever full web compatibility is needed.',
    f2Title: 'Floating Peek (Arc-style)',
    f2Body:
      'Preview links in a lightweight floating card directly over the active page. Check what you need, press Esc to dismiss, or promote to a tab.',
    f3Title: 'Isolated Spaces & Profiles',
    f3Body:
      'Group tabs into distinct Spaces with special icons (Check, X, custom), sandboxed cookies, sessions, and per-space privacy policies.',
    f4Title: 'Embedded AI Agent Terminal',
    f4Body:
      'An integrated sidecar terminal to run autonomous browser agents (Antigravity, Gemini, shell tools) with bounded control of the active tab.',
    f5Title: 'Fluid Lifecycle & Undo (Cmd+Z)',
    f5Body:
      'Zero-delay 0ms tab closing with instant Cmd+Z restore and smooth spring-animated drag-and-drop tab reordering.',
    f6Title: '100% Open & Zero Tracking',
    f6Body:
      'Privacy first: built-in content blocker, anti-fingerprinting protection, and zero commercial telemetry under the GPL-3.0 license.',
    buildTitle: 'Build and Run Locally',
    buildTag: 'open source',
    step1: 'Clone the repository',
    step2: 'Install build tooling',
    step3: 'Build and launch NFBrowser',
    footerAttribution: 'NFBrowser is an open-source project by NFLab.',
    footerLicense: 'Licensed under GPL-3.0. Derived from Ora Browser.',
  },
}

export function BrowserLanding({ lang = 'pt', setLang, onBackToLab }) {
  const t = landingContent[lang] || landingContent.pt
  const [copied, setCopied] = useState(false)

  const installCmd = 'curl -fsSL https://raw.githubusercontent.com/yanffernandes/nfbrowser/main/scripts/install.sh | bash'

  const handleCopy = () => {
    navigator.clipboard.writeText(installCmd)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="browser-page">
      {/* Background visual layers */}
      <div className="bg-layer" aria-hidden="true">
        <div className="bg-gradient" />
        <div className="stars stars-a" />
        <div className="stars stars-b" />
        <div className="grid-mask" />
        <div className="red-glow browser-glow" />
      </div>

      {/* Top navigation */}
      <header className="topbar">
        <nav className="nav">
          <div className="browser-brand-wrapper">
            {onBackToLab ? (
              <button type="button" className="back-link-btn" onClick={onBackToLab}>
                {t.backToLab}
              </button>
            ) : (
              <a href="https://nflab.org" className="back-link">
                {t.backToLab}
              </a>
            )}
            <div className="brand browser-brand">
              <img src="/browser-icon.png" alt="NFBrowser" className="browser-logo" onError={(e) => { e.target.style.display = 'none' }} />
              <span className="brand-text">NFBrowser</span>
              <span className="browser-tag-pill">{t.tag}</span>
            </div>
          </div>

          <div className="nav-right">
            <div className="lang-switch" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={lang === 'pt' ? 'lang-btn active' : 'lang-btn'}
                onClick={() => setLang('pt')}
              >
                PT
              </button>
              <button
                type="button"
                className={lang === 'en' ? 'lang-btn active' : 'lang-btn'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>
            <a
              className="nav-btn"
              href="https://github.com/yanffernandes/nfbrowser"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="browser-hero">
          <div className="hero-eyebrow fade-up" style={{ animationDelay: '0.1s' }}>
            <span className="dot" /> {t.eyebrow}
          </div>

          <h1 className="browser-hero-title fade-up" style={{ animationDelay: '0.18s' }}>
            {t.titleMain}
            <br />
            <span className="gradient-text">{t.titleAccent}</span>
          </h1>

          <p className="browser-hero-subtitle fade-up" style={{ animationDelay: '0.26s' }}>
            {t.subtitle}
          </p>

          <div className="hero-actions fade-up" style={{ animationDelay: '0.34s' }}>
            <a
              href="https://github.com/yanffernandes/nfbrowser/releases"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-large"
            >
              <span className="btn-icon"></span> {t.downloadDmg}
            </a>
            <a
              href="https://github.com/yanffernandes/nfbrowser"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-large"
            >
              {t.viewGithub} ↗
            </a>
          </div>

          {/* Quick install box */}
          <div className="install-snippet-box fade-up" style={{ animationDelay: '0.42s' }}>
            <span className="install-label">{t.installNote}</span>
            <div className="cmd-container">
              <code>{installCmd}</code>
              <button type="button" className="copy-btn" onClick={handleCopy}>
                {copied ? t.copied : t.copyInstall}
              </button>
            </div>
          </div>
        </section>

        {/* Interactive App Window Mockup */}
        <section className="mockup-section container">
          <div className="browser-window-frame">
            <div className="window-titlebar">
              <div className="traffic-lights">
                <span className="light light-red" />
                <span className="light light-yellow" />
                <span className="light light-green" />
              </div>
              <div className="window-omnibar">
                <span className="engine-badge webkit">WebKit</span>
                <span className="omnibar-url">{t.mockupUrl}</span>
                <span className="engine-switch-hint">⇄ Chromium</span>
              </div>
              <div className="window-actions-right">
                <span className="agent-indicator">⚡ Agent On</span>
              </div>
            </div>

            <div className="window-body">
              {/* Sidebar */}
              <div className="mockup-sidebar">
                <div className="sidebar-section-title">SPACES</div>
                <div className="space-item active">
                  <span className="space-icon">✓</span>
                  <span>{t.mockupSpaceWork}</span>
                </div>
                <div className="space-item">
                  <span className="space-icon">✕</span>
                  <span>{t.mockupSpaceDev}</span>
                </div>
                <div className="space-item">
                  <span className="space-icon">✦</span>
                  <span>{t.mockupSpacePersonal}</span>
                </div>

                <div className="sidebar-tabs-list">
                  <div className="tab-pill active">NFBrowser Overview</div>
                  <div className="tab-pill">GitHub Repository</div>
                  <div className="tab-pill">WebKit vs CEF Docs</div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="mockup-content">
                <div className="mockup-viewport">
                  {/* Floating Peek Modal Preview */}
                  <div className="peek-modal-preview">
                    <div className="peek-header">
                      <span className="peek-badge">PEEK PREVIEW</span>
                      <span className="peek-title">{t.mockupPeekTitle}</span>
                      <button type="button" className="peek-close">✕</button>
                    </div>
                    <div className="peek-body">
                      <p>{t.mockupPeekDesc}</p>
                      <div className="peek-action-row">
                        <button type="button" className="peek-promote-btn">{t.mockupPromoteTab} ↗</button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Agent Terminal Panel */}
                <div className="mockup-terminal-panel">
                  <div className="terminal-header">
                    <span className="terminal-dot" />
                    <span>{t.mockupAgentTitle}</span>
                  </div>
                  <div className="terminal-body">
                    <p className="terminal-line prompt">$ nfbrowser agent --start</p>
                    <p className="terminal-line status">{t.mockupAgentRunning}</p>
                    <p className="terminal-line info">✓ Dual-Engine bridge initialized (0ms latency)</p>
                    <p className="terminal-line info">✓ Page state synchronized with active tab</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="section container">
          <div className="section-head">
            <h2>{t.featuresTitle}</h2>
            <span>{t.featuresTag}</span>
          </div>

          <div className="features-grid">
            <article className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>{t.f1Title}</h3>
              <p>{t.f1Body}</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">👁</div>
              <h3>{t.f2Title}</h3>
              <p>{t.f2Body}</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">📁</div>
              <h3>{t.f3Title}</h3>
              <p>{t.f3Body}</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>{t.f4Title}</h3>
              <p>{t.f4Body}</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">↺</div>
              <h3>{t.f5Title}</h3>
              <p>{t.f5Body}</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">🛡</div>
              <h3>{t.f6Title}</h3>
              <p>{t.f6Body}</p>
            </article>
          </div>
        </section>

        {/* Build & Run Section */}
        <section className="section container">
          <div className="panel build-panel">
            <div className="build-header">
              <h2>{t.buildTitle}</h2>
              <span>{t.buildTag}</span>
            </div>

            <div className="build-steps">
              <div className="step-item">
                <span className="step-num">1</span>
                <div>
                  <h4>{t.step1}</h4>
                  <code>git clone https://github.com/yanffernandes/nfbrowser.git && cd nfbrowser</code>
                </div>
              </div>

              <div className="step-item">
                <span className="step-num">2</span>
                <div>
                  <h4>{t.step2}</h4>
                  <code>./scripts/setup.sh</code>
                </div>
              </div>

              <div className="step-item">
                <span className="step-num">3</span>
                <div>
                  <h4>{t.step3}</h4>
                  <code>./scripts/install.sh --launch</code>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="browser-footer">
        <div className="container footer-content">
          <p>{t.footerAttribution}</p>
          <p className="footer-sub">{t.footerLicense}</p>
        </div>
      </footer>
    </div>
  )
}
