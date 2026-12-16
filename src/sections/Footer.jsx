export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__cols">
        <p>
          Halden Arkitekter
          <br />
          Copenhagen
        </p>
        <ul>
          <li><a href="#index">Projects</a></li>
          <li><a href="#studio">Studio</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <p>Site visits within two hours of the studio are free.</p>
      </div>
      <p className="site-footer__mark" aria-hidden="true">
        Halden
      </p>
      <p className="site-footer__note">
        Halden is a fictional studio, designed and built by Muhammad Musab as a portfolio piece. The buildings pictured
        are by other architects; the projects and texts are invented. Enquiries are stored to show the backend working.
        Photographs from <a href="https://unsplash.com" rel="noopener noreferrer">Unsplash</a>.
      </p>
    </footer>
  );
}
