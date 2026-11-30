import './style.css';

const description = 'Vasos artesanais de flores artificiais feitos à mão, com alma e precisão.';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata = {
  title: 'Atelier Flora Eterna | Arranjos florais artesanais',
  description,
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: '/' } }),
  openGraph: {
    title: 'Atelier Flora Eterna',
    description,
    locale: 'pt_BR',
    type: 'website',
    ...(siteUrl && { images: ['/images/hero.webp'] }),
  },
};

export default function Layout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
