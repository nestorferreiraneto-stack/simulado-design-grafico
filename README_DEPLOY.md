# Simulado de Design Gráfico - Guia de Deploy

Este documento explica como hospedar o simulado de forma **gratuita e permanente**.

## 📋 Pré-requisitos

- Conta no GitHub (gratuita)
- Conta no Vercel ou Railway (ambos gratuitos)
- Banco de dados MySQL (você pode usar um serviço gratuito)

## 🚀 Passo 1: Preparar o Repositório GitHub

### 1.1 Criar um repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em **"New"** (criar novo repositório)
3. Nome: `simulado-design-grafico`
4. Descrição: `Simulado interativo de Design Gráfico`
5. Deixe como **Public** (público)
6. Clique em **"Create repository"**

### 1.2 Fazer upload do código

Após criar o repositório, você verá instruções. Execute estes comandos no terminal:

```bash
cd /home/ubuntu/simulado-design-grafico

# Configurar o repositório remoto
git remote set-url origin https://github.com/SEU_USERNAME/simulado-design-grafico.git

# Fazer commit final
git add .
git commit -m "Deploy inicial do simulado de design gráfico"

# Fazer push para GitHub
git push -u origin main
```

**Substitua `SEU_USERNAME` pelo seu username do GitHub (nestorferreiraneto-stack)**

## 🌐 Passo 2: Configurar Banco de Dados

### Opção A: Usar PlanetScale (Recomendado - Gratuito)

1. Acesse [planetscale.com](https://planetscale.com)
2. Crie uma conta gratuita
3. Crie um novo banco de dados chamado `simulado-design-grafico`
4. Copie a **connection string** (URL de conexão)
5. Guarde para usar no próximo passo

### Opção B: Usar Railway (Banco de dados incluído)

Se usar Railway (próximo passo), o banco de dados já vem configurado.

## 🎯 Passo 3: Deploy no Vercel (Mais Fácil)

### 3.1 Conectar GitHub ao Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em **"Sign up"** → escolha **"Continue with GitHub"**
3. Autorize o Vercel a acessar seus repositórios
4. Clique em **"Import Project"**
5. Selecione o repositório `simulado-design-grafico`

### 3.2 Configurar Variáveis de Ambiente

Vercel pedirá para você adicionar as variáveis de ambiente:

```
DATABASE_URL = (copie a connection string do PlanetScale)
JWT_SECRET = (gere uma chave aleatória, ex: openssl rand -base64 32)
VITE_APP_ID = (deixe em branco por enquanto)
OAUTH_SERVER_URL = https://api.manus.im
VITE_OAUTH_PORTAL_URL = https://portal.manus.im
OWNER_OPEN_ID = seu_id
OWNER_NAME = Seu Nome
BUILT_IN_FORGE_API_URL = https://api.manus.im
BUILT_IN_FORGE_API_KEY = (deixe em branco)
VITE_FRONTEND_FORGE_API_URL = https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY = (deixe em branco)
VITE_ANALYTICS_ENDPOINT = (deixe em branco)
VITE_ANALYTICS_WEBSITE_ID = (deixe em branco)
```

### 3.3 Deploy

1. Clique em **"Deploy"**
2. Aguarde o build completar (leva 2-5 minutos)
3. Você receberá um link como: `https://simulado-design-grafico.vercel.app`

---

## 🚂 Alternativa: Deploy no Railway

Se preferir usar Railway (que já inclui banco de dados):

1. Acesse [railway.app](https://railway.app)
2. Clique em **"Start a New Project"**
3. Selecione **"Deploy from GitHub"**
4. Conecte sua conta GitHub
5. Selecione o repositório
6. Railway detectará automaticamente que é um Node.js + React
7. Configure as variáveis de ambiente (mesmas acima)
8. Clique em **"Deploy"**

---

## ✅ Testar o Deploy

Após o deploy:

1. Acesse o link fornecido (ex: `https://simulado-design-grafico.vercel.app`)
2. Teste como aluno: preencha nome, e-mail, responda algumas questões
3. Teste como professor: faça login e veja o painel administrativo

---

## 🔄 Atualizações Futuras

Sempre que você quiser fazer mudanças:

1. Faça as alterações no código local
2. Execute:
   ```bash
   git add .
   git commit -m "Descrição da mudança"
   git push
   ```
3. Vercel/Railway detectará automaticamente e fará o deploy

---

## 📞 Suporte

Se tiver dúvidas durante o processo:
- Vercel: [Documentação](https://vercel.com/docs)
- Railway: [Documentação](https://docs.railway.app)
- PlanetScale: [Documentação](https://planetscale.com/docs)

---

**Seu simulado estará permanente, gratuito e sempre online! 🎉**
