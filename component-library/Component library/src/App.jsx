import { ButtonExample } from './demo/ButtonExample.jsx';
import { CardExample } from './demo/CardExample.jsx';
import { ModalExample } from './demo/ModalExample.jsx';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="page-width header-inner">
          <a className="wordmark" href="#top">
            <span className="wordmark-icon" aria-hidden="true"><i /><i /><i /><i /></span>
            Component Library
          </a>
          <nav aria-label="Components">
            <a href="#button">Button</a>
            <a href="#card">Card</a>
            <a href="#modal">Modal</a>
          </nav>
        </div>
      </header>

      <main className="page-width main-content" id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-content">
            <h1 id="page-title">Reusable React<br />components</h1>
            <p>Try each component and see how to use it in your own project.</p>
            <a className="hero-link" href="#components">
              Explore components <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit" />
            <div className="hero-card-art">
              <div className="hero-card-picture" />
              <i className="art-line" />
              <i className="art-line art-line--short" />
            </div>
            <div className="hero-modal-art">
              <div className="hero-modal-window">
                <div className="hero-modal-bar"><i className="art-line" /><span>×</span></div>
                <i className="art-line art-line--muted" />
                <i className="art-line art-line--muted art-line--short" />
                <div className="hero-modal-actions"><i /><i /></div>
              </div>
            </div>
            <div className="hero-button-art"><i /> <span>↗</span></div>
          </div>
        </section>

        <section className="showcase" id="components" aria-labelledby="showcase-title">
          <h2 id="showcase-title">Try the components</h2>
          <div className="example-grid">
            <ButtonExample />
            <CardExample />
            <ModalExample />
          </div>
        </section>
      </main>
    </>
  );
}
