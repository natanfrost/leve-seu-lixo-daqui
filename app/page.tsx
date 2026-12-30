import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import SponsorForm from "@/components/SponsorForm";
import RevealSection from "@/components/RevealSection";
import MusicPlayer from "@/components/MusicPlayer";
import { EVENTS, SHIRT_ROWS, SITE, SUPPORTERS, TIERS } from "@/lib/content";
import SocialMidia from "@/components/SocialMidia";
import { enableMusic } from "@/flags";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Home() {
  const musicEnabled = await enableMusic();
  return (
    <>
      <Header />
      <main id="topo">
        {/* HERO */}
        <RevealSection className="hero" direction="right">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">{SITE.eyebrow}</p>
              <h1>
                Leve seu lixo <span>daqui</span>
              </h1>
              <p className="lead">{SITE.tagline}</p>
              <div className="callout">
                <strong>Ação Local, Pensamento Global:</strong> com o fim das lixeiras na faixa de
                areia em Garopaba, cada frequentador passa a ser protagonista da preservação —
                recolhendo seus resíduos e levando-os até os pontos de descarte fora da praia.
              </div>
              <div className="hero-actions">
                <a href="#programacao" className="btn btn-primary">
                  Ver programação
                </a>
                <a href="#apoie" className="btn btn-ghost">
                  Apoie a campanha
                </a>
              </div>
            </div>
            <ImagePlaceholder
              label="Foto principal"
              hint="Praia de Garopaba, voluntários ou mutirão"
              ratio="4 / 5"
              src="/images/morro-indio.jpeg"
            />
          </div>
        </RevealSection>

        {/* 01 CONTEXTO */}
        <RevealSection id="contexto" className="section" direction="left">
          <div className="container split">
            <div>
              <p className="eyebrow">
                <span className="section-num">01</span> · Contexto e propósito
              </p>
              <h2 className="section-title">Uma nova etapa para a nossa orla</h2>
              <p>
                O município de Garopaba inicia uma nova etapa na gestão ambiental de sua orla: as
                praias não terão mais lixeiras instaladas na areia. Para que essa mudança gere impacto
                positivo imediato, é fundamental informar e engajar moradores, surfistas, veranistas e
                turistas de forma clara, positiva e culturalmente conectada com a cidade.
              </p>
              <p>
                O projeto <strong>Leve Seu Lixo Daqui</strong> transforma essa orientação em
                movimento comunitário, unindo música autoral e rock local, ações presenciais de
                limpeza e o apoio direto das empresas garopabenses.
              </p>
            </div>
            <ImagePlaceholder
              label="Imagem da orla"
              hint="Faixa de areia, banhistas ou sinalização"
              alternate
              src="/images/praia-central.webp"
            />
          </div>
        </RevealSection>

        {/* 02 TRILHA SONORA */}
        <RevealSection id="trilha" className="section" direction="right">
          <div className="container">
            <p className="eyebrow">
              <span className="section-num">02</span> · Trilha sonora oficial
            </p>
            <h2 className="section-title">A mensagem ganha voz e ritmo</h2>
            <p className="lead" style={{ maxWidth: 720 }}>
              Uma música tema composta pela banda Djambi e regravada em versão rock pela banda
              garopabense Happy Family, conectando diferentes cenas musicais em torno da preservação
              do litoral.
            </p>

            <div className="bands">
              <article className="band-card">
                <header>Composição original</header>
                <div className="band-body">
                  <ImagePlaceholder 
                    label="Logo Djambi" 
                    hint="Salve em /public/images/djambi.png" 
                    src="/images/djambi.jpeg"
                  />
                  <h3>Banda Djambi</h3>
                  <p>Autora da composição original da música tema da campanha “Leve Seu Lixo Daqui”.</p>
                  <SocialMidia
                    bandName="Djambi"
                    spotifyUrl="https://open.spotify.com/artist/2kCXmPu84qjZ3XBSqDqWrU"
                    instagramUrl="https://www.instagram.com/djambioficial/"
                  />
                </div>
              </article>
              <article className="band-card">
                <header>Regravação versão rock</header>
                <div className="band-body">
                  <ImagePlaceholder
                    label="Logo Happy Family"
                    alternate
                    src="/images/happy-family.png"
                  />
                  <h3>Banda Happy Family (Garopaba – SC)</h3>
                  <p>Responsável pela regravação em versão rock e mobilização cultural em Garopaba.</p>
                  <SocialMidia
                    bandName="Happy Family"
                    spotifyUrl="https://open.spotify.com/artist/0HJ5KZQ0OMNpnIyzLveyDY"
                    instagramUrl="https://www.instagram.com/happyfamily_punkrock/"
                  />
                </div>
              </article>
            </div>
          </div>
        </RevealSection>

        {/* 03 PROGRAMAÇÃO */}
        <RevealSection id="programacao" className="section" direction="left">
          <div className="container">
            <p className="eyebrow">
              <span className="section-num">03</span> · Programação oficial
            </p>
            <h2 className="section-title">Dois dias em janeiro</h2>
            <p className="lead" style={{ maxWidth: 720 }}>
              A campanha articula dois momentos complementares: o encontro musical de lançamento e a
              mobilização prática na areia.
            </p>

            <div className="events">
              {EVENTS.map((ev) => (
                <article className="event" key={ev.day}>
                  <div className="date-badge" aria-label={`${ev.day} de janeiro, ${ev.weekday}`}>
                    <b>{ev.day}</b>
                    <span>{ev.month}</span>
                  </div>
                  <div>
                    <p className="place">
                      {ev.weekday} · {ev.place}
                    </p>
                    <h3>{ev.title}</h3>
                    <p>{ev.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* 04 CAMISETA */}
        <RevealSection id="camiseta" className="section" direction="right">
          <div className="container split reverse">

            <ImagePlaceholder
              label="Mockup da camiseta"
              hint="Frente e costas. Layout ilustrativo"
              src="/images/t-shirt.png"
              zoomOnHover
            />
          </div>
        </RevealSection>

        {/* 05 APOIE */}
        <RevealSection id="apoie" className="section" direction="left">
          <div className="container">
            <p className="eyebrow">
              <span className="section-num">05</span> · Captação de recursos — empresas locais
            </p>
            <h2 className="section-title">Sua empresa na linha de frente</h2>
            <p className="lead" style={{ maxWidth: 720 }}>
              Convidamos as empresas de Garopaba a fortalecerem esta iniciativa socioambiental por
              meio de duas modalidades de apoio.
            </p>

            <div className="tiers">
              {TIERS.map((t) => (
                <article key={t.name} className={`tier${t.highlight ? " highlight" : ""}`}>
                  <h3>{t.name}</h3>
                  <p className="price">{t.price}</p>
                  <ul>
                    {t.perks.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <SponsorForm />

            <div id="patrocinadores" className="patrocinadores">
              <h3>Patrocinadores</h3>
              <p className="lead" style={{ maxWidth: 720 }}>
                Empresas que patrocinam a campanha Leve Seu Lixo Daqui.
              </p>
              <ul className="patrocinador-grid">
                <li className="patrocinador-logo">
                  <a
                    href="https://www.instagram.com/mercadoencantada/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visitar Instagram do Mercado Encantada"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/patrocinadores/mercado-encantada.png"
                      alt="Mercado Encantada"
                      width={800}
                      height={400}
                      loading="lazy"
                    />
                  </a>
                </li>
              </ul>
            </div>

            <div id="apoiadores" className="supporters">
              <h3>Apoiadores</h3>
              <p className="lead" style={{ maxWidth: 720 }}>
                Empresas que já estão com a campanha Leve Seu Lixo Daqui.
              </p>
              <ul className="supporter-grid">
                {SUPPORTERS.map((s) => (
                  <li key={s.name} className="supporter-logo">
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site de ${s.name}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.logo} alt={s.name} width={800} height={400} loading="lazy" />
                      </a>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.logo} alt={s.name} width={800} height={400} loading="lazy" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealSection>
      </main>
      <Footer />
      {musicEnabled ? <MusicPlayer /> : null}
    </>
  );
}
