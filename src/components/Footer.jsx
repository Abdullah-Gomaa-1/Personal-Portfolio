import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="px-section-x py-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-nav text-text-muted">
      <p>
        © {new Date().getFullYear()}{" "}
        <span className="text-text-primary font-semibold">Abdullah Gomaa</span>.
        All rights reserved.
      </p>

      <div className="flex items-center gap-5 text-xl">
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="hover:text-accent transition-colors"
        >
          <FaGithub />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="hover:text-accent transition-colors"
        >
          <FaLinkedin />
        </a>
      </div>
    </footer>
  );
}

export default Footer;