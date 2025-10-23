# Instruções de Deploy na Netlify

## Preparação Rápida

Esta página de vendas está pronta para ser hospedada na Netlify. Siga os passos abaixo:

### 1. Conectar ao GitHub (Recomendado)

1. Faça push do projeto para um repositório GitHub
2. Acesse [netlify.com](https://netlify.com)
3. Clique em "New site from Git"
4. Conecte sua conta GitHub
5. Selecione o repositório `pagina-vendas-adulto`
6. Deixe as configurações padrão (já estão no `netlify.toml`)
7. Clique em "Deploy site"

### 2. Deploy Manual (Sem GitHub)

1. Instale Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Faça login:
   ```bash
   netlify login
   ```

3. Na pasta do projeto, execute:
   ```bash
   netlify deploy --prod
   ```

### 3. Configurações Importantes

O arquivo `netlify.toml` já contém:
- Comando de build: `pnpm build`
- Pasta de publicação: `client/dist`
- Redirecionamentos para SPA (Single Page Application)
- Cache inteligente para assets

### 4. Variáveis de Ambiente (Se Necessário)

Se precisar adicionar variáveis de ambiente:
1. Vá para Site settings → Build & deploy → Environment
2. Adicione as variáveis necessárias

### 5. Domínio Personalizado

1. Vá para Site settings → Domain management
2. Clique em "Add custom domain"
3. Siga as instruções para apontar seu domínio

## Estrutura do Projeto

```
pagina-vendas-adulto/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx (Página de vendas)
│   │   ├── App.tsx
│   │   └── index.css (Estilos com cores preto e vermelho)
│   ├── public/ (Assets estáticos)
│   └── dist/ (Build final - gerado automaticamente)
├── netlify.toml (Configuração Netlify)
└── package.json
```

## Características da Página

✅ Design responsivo (mobile, tablet, desktop)
✅ VSL integrado via Vimeo (https://vimeo.com/1129769801)
✅ Contador regressivo de urgência
✅ Cores personalizadas (preto e vermelho)
✅ Link de pagamento integrado (https://pay.sunize.com.br/fxlifQLr)
✅ Otimizado para conversão

## Suporte

Para dúvidas sobre Netlify, visite: https://docs.netlify.com

