import { INSTITUTIONAL, NAV, SITE } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">{SITE.name}</div>
            <p>
              Movimento cultural e ambiental de Garopaba – SC. Ação local, pensamento global: cada
              frequentador é protagonista da preservação das nossas praias.
            </p>
          </div>

          <div>
            <h4>Institucional</h4>
            <ul>
              <li>Responsável técnico: {INSTITUTIONAL.responsible}</li>
              <li>{INSTITUTIONAL.crea}</li>
              <li>{INSTITUTIONAL.city}</li>
              <li>
                Trilha sonora: Djambi (composição) e Happy Family (versão rock)
              </li>
              <li>Apoio: ASKG – Associação de Skate de Garopaba</li>
            </ul>
          </div>

          <div>
            <h4>Navegue</h4>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          Campanha Leve Seu Lixo Daqui • Garopaba – SC | Resp. Técnico: {INSTITUTIONAL.responsible} —{" "}
          {INSTITUTIONAL.crea}
        </div>
      </div>
    </footer>
  );
}
