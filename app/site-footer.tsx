import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer section-wrap">
      <Link className="footer-name" href="/">Justin Bucod<span>.</span></Link>
      <p>Information technology student</p>
      <Link href="/#home" className="back-top">Back to top</Link>
    </footer>
  );
}
