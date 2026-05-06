import "./globals.css";
import Navigation from "./component/navigation";
export const metadata = {
  title: "Training App",
  description: "Learning Next.js layouts",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>
          {children}
        </main>
        <footer>
          <p>© 2025 My App</p>
        </footer>
      </body>
    </html>
  );
}
