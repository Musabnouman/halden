export default function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <a className="brand" href="#top">
        Halden
      </a>
      <nav className="site-nav" aria-label="Main">
        <a href="#index">Projects</a>
        <a href="#studio">Studio</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
