# GitTransform ✨

GitTransform is a local web app that helps you quickly design, preview, and generate a beautiful GitHub profile README without writing any code manually. No more struggling with Markdown syntax or searching for widget URLs—GitTransform handles everything with a beautiful, real-time GUI.

## 🚀 Features

*   **Real-time GitHub Preview**: See exactly how your profile will look inside a pixel-perfect GitHub UI simulation.
*   **Auto-Fill from GitHub API**: Just type your username and instantly fetch your Name, Bio, and Website.
*   **Pro Widgets & Integrations**:
    *   Animated Greeting (Waving hand, Rocket, Robot, etc.)
    *   Dynamic typing text effects
    *   GitHub Stats & Top Languages Cards
    *   GitHub Streak Tracking
    *   GitHub Profile Trophies
    *   Profile View Counter
*   **Featured Repositories**: Pin your top repositories easily with beautiful preview cards.
*   **GitHub Actions Generator**: Automatically generates `.yml` workflow files to keep widgets (like the Snake graph and Latest Blog Posts) updated in the background.
*   **Local Auto-Save**: Never lose your progress. Your profile state is safely saved in your browser's local storage.

## 🛠️ Tech Stack

*   **HTML5**
*   **CSS3** (Custom UI, Glassmorphism, Responsive Design)
*   **JavaScript (ES6+)** (Vanilla JS, no heavy frameworks)
*   **Marked.js** (For real-time Markdown-to-HTML compilation)

## 💻 Running Locally

GitTransform is a completely client-side application. To run it locally:

1.  Clone this repository.
2.  Open the project folder in your terminal.
3.  Run a local development server. For example, using `npx`:
    ```bash
    npx -y http-server -o
    ```
4.  The application will open in your default browser!

## 📸 How it Works

1.  **Configure**: Use the left panel to input your details, select your tech stack, and toggle widgets.
2.  **Preview**: Watch the right panel update in real-time.
3.  **Export**: Switch to the **Export README.md** tab to copy your generated code.
4.  **Workflows**: If you enabled automated widgets, grab your ready-to-use GitHub Actions code from the **Workflow Files** tab.

---
*Created for beautiful developer profiles.*
