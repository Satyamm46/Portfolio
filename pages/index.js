import CodeAnimation from "../components/CodeAnimation";

export default function Home() {
  return (
    <main className="home">
      <div className="hero-text">
        <h1>
          I build <span>intelligent</span><br />
          digital experiences
        </h1>

        <p>
          Write your name, qualification and personal introduction here.
        </p>

        <div className="hero-buttons">
          <button className="primary">View Projects</button>
          <button className="secondary">Contact Me</button>
        </div>
      </div>

      <CodeAnimation />
    </main>
  );
}
