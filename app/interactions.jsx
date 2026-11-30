'use client';

import { useEffect, useRef, useState } from 'react';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

export function HeroArt() {
  function move(event) {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const frame = event.currentTarget;
    const rect = frame.getBoundingClientRect();
    frame.style.setProperty('--x', `${((event.clientX - rect.left) / rect.width - .5) * 18}px`);
    frame.style.setProperty('--y', `${((event.clientY - rect.top) / rect.height - .5) * 18}px`);
  }

  function reset(event) {
    event.currentTarget.style.removeProperty('--x');
    event.currentTarget.style.removeProperty('--y');
  }

  return <figure className="hero-art" onPointerMove={move} onPointerLeave={reset}>
    <img src="/images/hero.webp" alt="Flores em bordô e marfim em um vaso artesanal de cerâmica escura" fetchPriority="high" />
    <figcaption><span>FLOR DE OBSIDIANA</span><span>Estudo botânico</span></figcaption>
  </figure>;
}

export function Gallery({ products }) {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);

  return <>
    <div className="products">{products.map(product => <article key={product.name}>
      <button className="product" onClick={() => { setSelected(product); dialog.current.showModal(); }} aria-label={`Ver detalhes de ${product.name}`}>
        <div className="product-image"><img src={`/images/${product.image}.webp`} alt="" loading="lazy" /><span aria-hidden="true">+</span></div>
        <div className="product-details"><div><h3>{product.name}</h3><p>{product.category}</p></div><p>A partir de <strong>{currency.format(product.price)}</strong></p></div>
      </button>
    </article>)}</div>
    <dialog ref={dialog} aria-labelledby="product-title">
      <form method="dialog"><button className="close" aria-label="Fechar detalhes">×</button></form>
      {selected && <><img className="dialog-image" src={`/images/${selected.image}.webp`} alt={selected.name} /><div className="dialog-copy">
        <p className="eyebrow">{selected.category}</p><h2 id="product-title">{selected.name}</h2><p>{selected.description}</p>
        <button className="button primary" onClick={() => {
          dialog.current.close();
          document.getElementById('encomendas').scrollIntoView();
          window.dispatchEvent(new CustomEvent('select-arrangement', { detail: selected.name }));
        }}>Escolher esta peça</button>
      </div></>}
    </dialog>
  </>;
}

export function Order({ products }) {
  const dialog = useRef(null);
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const [selection, setSelection] = useState('');
  const [status, setStatus] = useState('');
  const message = selection ? `Olá, Atelier Flora Eterna! Gostaria de consultar a disponibilidade e o prazo para encomendar ${selection}.` : 'Olá, Atelier Flora Eterna! Gostaria de conhecer as opções de arranjos sob encomenda.';

  useEffect(() => {
    function choose(event) {
      setSelection(event.detail);
      setStatus('');
      dialog.current.showModal();
    }

    window.addEventListener('select-arrangement', choose);
    return () => window.removeEventListener('select-arrangement', choose);
  }, []);

  return <>
    <button className="button primary" onClick={() => { setStatus(''); dialog.current.showModal(); }}>Consultar encomenda</button>
    <dialog ref={dialog} aria-labelledby="order-title">
      <form method="dialog"><button className="close" aria-label="Fechar consulta">×</button></form>
      <div className="dialog-copy order-copy">
        <p className="eyebrow">Atelier Flora Eterna</p><h2 id="order-title">Sua encomenda</h2>
        <label htmlFor="arrangement">Escolha um arranjo</label>
        <select id="arrangement" value={selection} onChange={event => { setSelection(event.target.value); setStatus(''); }}>
          <option value="">Quero conhecer as opções</option>
          {products.map(product => <option key={product.name}>{product.name}</option>)}
        </select>
        {number ? <a className="button primary" href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Continuar no WhatsApp</a> : <>
          <label htmlFor="order-message">Mensagem para o Atelier</label>
          <textarea id="order-message" readOnly value={message} rows={4} />
          <button className="button primary" onClick={async () => {
            try {
              await navigator.clipboard.writeText(message);
              setStatus('Mensagem copiada.');
            } catch {
              document.getElementById('order-message').select();
              setStatus('Selecione e copie a mensagem.');
            }
          }}>Copiar mensagem</button>
          <p role="status">{status}</p>
        </>}
      </div>
    </dialog>
  </>;
}
