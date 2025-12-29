export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>YOUR NAME</h3>
        <p>Building modern digital experiences.</p>

        <div className="footer-links">
          <a href="https://github.com/" target="_blank">GitHub</a>
          <a href="https://linkedin.com/" target="_blank">LinkedIn</a>
          <a href="mailto:your@email.com">Email</a>
        </div>

        <span className="footer-copy">
          © {new Date().getFullYear()} All rights reserved
        </span>
      </div>
    </footer>
  );
}
