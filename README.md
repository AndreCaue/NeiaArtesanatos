# Atelier Flora Eterna

Landing page em português com Next.js App Router e animações em CSS. As fotografias WebP estão em `public/images`.

## Desenvolvimento

Requer Node.js 22. No diretório do projeto, execute:

```sh
npm install
npm run dev
```

Abra `http://localhost:3000`. Para produção, use `npm run build` e `npm start`.

## Configuração

Defina as variáveis em `.env.local` antes de iniciar o servidor ou gerar o build:

- `NEXT_PUBLIC_WHATSAPP_NUMBER` recebe o telefone do Atelier com código do país e DDD, usando apenas dígitos. Sem essa variável, o formulário permite copiar a mensagem de consulta.
- `NEXT_PUBLIC_SITE_URL` recebe a URL pública completa do site e habilita a URL canônica e a imagem de compartilhamento.

Os nomes, preços ilustrativos e descrições das peças podem ser editados em `app/page.jsx`.
