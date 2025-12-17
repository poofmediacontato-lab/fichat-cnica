# Lume Ficha Técnica 🚀

O **Lume** é um SaaS focado em gestão de custos e precificação inteligente para pequenos negócios de alimentação. Ele funciona como um "gerente de produção" que ajuda a eliminar desperdícios e aumentar o lucro.

## Funcionalidades Principais

- 📝 **Fichas Técnicas Inteligentes**: Criação automática com IA (Gemini).
- 💰 **Precificação Automática**: Cálculo de margem, custo e preço sugerido.
- 🛒 **Lista de Compras**: Geração baseada na produção desejada.
- 📊 **Dashboard Financeiro**: Acompanhamento de metas e lucro real.
- 📱 **Cardápio Digital**: Exportação de cardápios em PDF para WhatsApp.

## 🛠️ Como Instalar (Desenvolvedores)

1.  **Instale as dependências:**
    ```bash
    npm install
    ```

2.  **Configure a Inteligência Artificial:**
    - Crie um arquivo `.env` na raiz do projeto.
    - Adicione: `API_KEY=sua_chave_do_google_aqui`

3.  **Rode o projeto:**
    ```bash
    npm run dev
    ```

## ☁️ Como Colocar no Ar (Deploy Manual)

Se você baixou o código e quer colocar na Vercel sem usar terminal:

### 1. GitHub (Upload)
1. Crie um repositório vazio no GitHub.
2. Clique em **"uploading an existing file"**.
3. Arraste todos os arquivos deste projeto (exceto a pasta `node_modules`).
4. Clique em "Commit changes".

### 2. Vercel (Publicação)
1. Crie uma conta na [Vercel](https://vercel.com).
2. Clique em "Add New Project" e importe o repositório do GitHub.
3. Nas configurações de **Environment Variables**, adicione:
   - Name: `API_KEY`
   - Value: `Sua Chave do Google AI Studio`
4. Clique em **Deploy**.

## Tecnologias

- React + Vite
- Tailwind CSS
- Google Gemini API
- Recharts (Gráficos)
- jsPDF (Relatórios)
