# Spreeda Chatbot ⚡🧠

A modern, responsive AI chatbot application powered by Google's Gemini API. Features a premium dark glassmorphism design, multiple chat tabs, and persistent settings.

![Spreeda Chatbot](./public/favicon.svg)

## 🚀 Technologies Used

- **Frontend Core:** [React 18](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Language:** JavaScript (ES6+)
- **Styling:** Vanilla CSS3 (Custom Properties/Variables, Flexbox, Grid, Glassmorphism)
- **AI Integration:** [Google Gemini API](https://ai.google.dev/) (`@google/generative-ai`)
- **Persistence:** Browser `localStorage` (for secure, client-side only API key storage)
- **Icons:** Custom SVG + Inline Vector Icons

## ✨ Features

- **🤖 Model Selection:** Choose from 20+ Gemini models (Gemini 2.0 Flash, 1.5 Pro, etc.)
- **📑 Multi-Tab Chat:** Manage multiple independent conversations simultaneously.
- **💾 Local Persistence:** Chat history and API keys are saved locally in your browser.
- **🎨 Premium UI:** Dark theme with glassmorphism effects and smooth animations.
- **📱 Responsive:** Fully optimized for desktop, tablet, and mobile devices.
- **🔒 Privacy First:** Your API key is stored *only* in your browser and communicates directly with Google. No intermediate servers.

## 🛠️ Installation & Local Development

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/spreeda-chatbot.git
    cd spreeda-chatbot
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

4.  Open `http://localhost:5173` in your browser.

## 🌍 Deployment

Since this is a static React application, it can be deployed easily to any static hosting provider.

### Option 1: Vercel (Recommended)

1.  Install Vercel CLI: `npm i -g vercel`
2.  Run `vercel` from the project root.
3.  Follow the prompts. Vercel detects Vite automatically.
4.  **Done!** You'll get a live URL (e.g., `spreeda-chatbot.vercel.app`).

### Option 2: Netlify

1.  Drag and drop your `dist` folder (run `npm run build` first) to Netlify Drop.
2.  Or connect your GitHub repository to Netlify and it will auto-deploy.

### Option 3: GitHub Pages

1.  Update `vite.config.js` to set `base` to your repo name if needed.
2.  Push to a GitHub repository.
3.  Configure Pages in GitHub Settings to deploy from the branch.

## 🔑 Usage

1.  Open the app.
2.  Click the **Settings (⚙️)** icon or start typing.
3.  Enter your **Google Gemini API Key** (Get one active [here](https://aistudio.google.com/app/apikey)).
4.  Select your preferred model.
5.  Start chatting!

---

*Built with ❤️ for AntiGravityProject*
