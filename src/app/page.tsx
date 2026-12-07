import ModeRouter from "@/components/ModeRouter";
import { profile } from "@/content/profile";

/**
 * "/" picks the right experience on the client (stored choice -> touch/narrow = GUI -> terminal).
 * The server HTML still contains real content and plain links so crawlers and no-JS visitors are served.
 */
export default function Home() {
  return (
    <main className="boot">
      <div>
        <ModeRouter />
        <h1 style={{ fontSize: "1.4rem", margin: "0 0 .5rem" }}>{profile.name}</h1>
        <p style={{ opacity: 0.8, margin: "0 0 1rem" }}>{profile.title}</p>
        <p style={{ maxWidth: "42rem", margin: "0 auto 1.25rem", opacity: 0.7 }}>{profile.summary}</p>
        <p>
          <a href="/gui">Open GUI</a> · <a href="/terminal">Open terminal</a>
        </p>
        <noscript>
          <p>JavaScript is required for the terminal. The GUI version works at /gui.</p>
        </noscript>
      </div>
    </main>
  );
}
