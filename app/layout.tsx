import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const themeScript = `try { document.documentElement.dataset.theme = localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'; } catch {}`;

// The viewer uses native <details>, so its close controls must also work before
// React has hydrated the gallery.
const tourViewerScript = `
  if (!window.__tourViewerReady) {
    window.__tourViewerReady = true;
    const updateTourViewer = (viewer) => {
      const control = viewer.querySelector('summary');
      const caption = viewer.dataset.caption || 'Photo';
      if (viewer.open) {
        viewer.setAttribute('role', 'dialog');
        viewer.setAttribute('aria-modal', 'true');
        viewer.setAttribute('aria-label', caption);
        control?.setAttribute('aria-label', 'Close photo viewer');
        control?.setAttribute('title', 'Close photo viewer');
        control?.focus({ preventScroll: true });
      } else {
        viewer.removeAttribute('role');
        viewer.removeAttribute('aria-modal');
        viewer.removeAttribute('aria-label');
        control?.setAttribute('aria-label', 'Enlarge photo: ' + caption);
        control?.setAttribute('title', 'Enlarge photo');
      }
    };
    const closeTourViewer = (viewer) => {
      viewer.open = false;
      updateTourViewer(viewer);
      viewer.querySelector('summary')?.focus({ preventScroll: true });
    };
    document.addEventListener('toggle', (event) => {
      const viewer = event.target;
      if (viewer instanceof HTMLDetailsElement && viewer.classList.contains('tour-photo-control')) updateTourViewer(viewer);
    }, true);
    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const backdrop = event.target.closest('.tour-photo-lightbox');
      if (!backdrop || event.target.closest('img')) return;
      const viewer = backdrop.closest('details');
      if (viewer) closeTourViewer(viewer);
    }, true);
    document.addEventListener('keydown', (event) => {
      const viewer = document.querySelector('.tour-photo-control[open]');
      if (!viewer) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeTourViewer(viewer);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        viewer.querySelector('summary')?.focus({ preventScroll: true });
      }
    }, true);
  }
`;

const portfolioTitle = "Justin Bucod — Portfolio";
const portfolioDescription =
  "Projects and learning by Justin Bucod, an IT student interested in software development, networking, and databases.";

export const metadata: Metadata = {
  title: portfolioTitle,
  description: portfolioDescription,
  openGraph: {
    title: portfolioTitle,
    description: portfolioDescription,
    siteName: "Justin Bucod — Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: portfolioTitle,
    description: portfolioDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /><script dangerouslySetInnerHTML={{ __html: tourViewerScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
