import { Gallery, HeroArt, Order } from './interactions';

const products = [
  { name: 'Vaso Aurora', category: 'Marfim & oliva', price: 289, image: 'aurora', description: 'Copos-de-leite em marfim se erguem de um vaso escultural em tom de areia.' },
  { name: 'Terra Queimada', category: 'Terracota & âmbar', price: 349, image: 'terra', description: 'Dálias em tons de ferrugem e folhagens delicadas emolduram a cerâmica terracota.' },
  { name: 'Coleção Névoa', category: 'Giz & ardósia', price: 389, image: 'nevoa', description: 'Hortênsias claras repousam sobre uma base de cerâmica em tom de ardósia.' },
];

const steps = [
  ['Seleção de materiais', 'Texturas, pétalas e folhagens escolhidas pela cor e pelo toque.', 'M3 20c7-1 14-7 17-17C10 3 4 8 5 15m-2 6L15 9'],
  ['Modelagem do vaso', 'A cerâmica ganha forma à mão, com o ritmo próprio de cada peça.', 'M8 3h8m-7 0v5c0 3-5 4-5 8a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5c0-4-5-5-5-8V3'],
  ['Composição floral', 'Cada haste encontra seu lugar entre cheios, vazios e movimentos.', 'M12 22V10m0 8c-4 0-6-3-6-6 4 0 6 2 6 6m0 2c4 0 6-3 6-6-4 0-6 2-6 6M12 4c-4-4-7 4 0 6 7-2 4-10 0-6Z'],
  ['Acabamento final', 'Ajustamos os detalhes antes de embalar a peça com cuidado.', 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z'],
];

function Brand() {
  return <a className="brand" href="#inicio" aria-label="Atelier Flora Eterna, início"><span aria-hidden="true">✿</span><span><small>ATELIER</small>Flora Eterna</span></a>;
}

export default function Home() {
  return (
    <>
      <header className="header wrap">
        <Brand />
        <nav aria-label="Navegação principal"><a href="#filosofia">O Atelier</a><a href="#colecao">Coleção</a><a href="#processo">Processo</a></nav>
        <a className="button outline header-cta" href="#encomendas">Sob encomenda</a>
      </header>
      <main id="inicio">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Design botânico artesanal</p>
            <h1 id="hero-title">Flores que<br className="desktop" /> nunca murcham.<br /> <em>Arte que vive<br className="desktop" /> para sempre.</em></h1>
            <p className="lede">Vasos artesanais de flores artificiais feitos à mão, com alma e precisão.</p>
            <p className="availability">Peças limitadas <span>•</span> Feitas sob encomenda</p>
            <a className="button primary" href="#colecao">Explorar Coleção</a>
          </div>
          <HeroArt />
        </section>
        <section id="filosofia" className="wrap section philosophy">
          <div className="philosophy-image" role="img" aria-label="Detalhe das pétalas e folhagens de um arranjo artesanal" />
          <div className="philosophy-copy">
            <p className="eyebrow"><span /> A Filosofia</p>
            <h2>Beleza feita<br /> <em>para ficar.</em></h2>
            <p>Há flores que guardam a luz de um instante. No Atelier Flora Eterna, compomos arranjos para que esse instante encontre um lugar na sua casa.</p>
            <p>Cada vaso é esculpido e montado à mão. Da curva da cerâmica ao desenho de uma pétala, pequenas variações tornam cada peça única. As flores mantêm sua forma e cor sem rega ou poda.</p>
          </div>
        </section>
        <section id="colecao" className="wrap section collection">
          <p className="eyebrow"><span /> A Coleção</p>
          <div className="section-heading"><h2>Composições <em>eternas.</em></h2><p>Três estudos em cor, textura e forma.</p></div>
          <Gallery products={products} />
        </section>
        <section id="processo" className="wrap section process">
          <p className="eyebrow"><span /> Processo artesanal</p>
          <h2>Feito à mão, <em>em quatro gestos.</em></h2>
          <ol>{steps.map(([title, copy, path]) => <li key={title}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg><h3>{title}</h3><p>{copy}</p></li>)}</ol>
        </section>
        <section className="wrap atmosphere" aria-label="Atmosfera do atelier">
          <div><span aria-hidden="true">✿</span><blockquote>“Parece real. Parece arte.<br /> <em>Parece eterno.”</em></blockquote><p className="eyebrow">Manifesto do Atelier</p></div>
        </section>
        <section id="encomendas" className="closing section">
          <p className="eyebrow">Sob encomenda</p>
          <h2>Leve a eternidade<br /> <em>para sua casa.</em></h2>
          <Order products={products} />
          <p>Peças limitadas. Produção artesanal sob demanda.</p>
        </section>
      </main>
      <footer className="wrap footer"><Brand /><p>Objetos florais artesanais</p><a href="#inicio">Voltar ao início</a></footer>
    </>
  );
}
