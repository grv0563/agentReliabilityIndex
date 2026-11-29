import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import ari_Logo from './assets/ari_logo.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={ari_Logo} className="base" width="170" height="179" alt="" />
          {/* <img src={ari_Logo} className="ari" alt="Agent Reliability Index logo" /> */}
          {/* <img src={viteLogo} className="vite" alt="Vite logo" /> */}
        </div>
        <div>
          <h1>Agent Reliability Index</h1>
          <p>
            The Problem: The Paralyzing Paradox of Agent Choice: There are 100+ Agent Provider and Custom Agent Builder Platforms - How to choose that fits the needs and wants of user and has worth the Token Cost.
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Agents Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Reseach</h2>
          <p>Signal over hype. Reliability per token</p>
          <ul>
            <li>
              <a href="/agent-index" target="_blank">
                <img className="logo" src={ari_Logo} alt="" />
                Explore ARI
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={ari_Logo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the ARI community</p>
          <ul>
            <li>
              <a href="https://github.com/grv0563/agentReliabilityIndex" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/company/selfdrivingenterprise" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#linkedin-icon"></use>
                </svg>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </section>
        <div>
          <p>© 2026 Agent Reliability Index, Inc. All rights reserved.</p>
        </div>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
