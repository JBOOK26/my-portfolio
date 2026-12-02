import type { Metadata } from "next";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";

export const metadata: Metadata = {
  title: "Resume | Justin Bucod",
  description: "View Justin Bucod’s resume.",
};

const resumePath = "/Justin_Bucod_Resume.pdf";

export default function ResumePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" className="resume-page section-wrap">
        <div className="resume-heading">
          <div><p className="section-kicker">JUSTIN BUCOD</p><h1>Resume<span className="name-period">.</span></h1><p>Information technology student</p></div>
          <div className="resume-actions"><a className="button button-primary" href={resumePath} target="_blank" rel="noopener noreferrer">Open PDF</a><a className="button button-secondary" href={resumePath} download>Download resume</a></div>
        </div>
        <div className="resume-document">
          <iframe src={`${resumePath}#view=FitH`} title="Justin Bucod’s resume" />
        </div>
        <p className="resume-help">Can’t see the document? <a href={resumePath} target="_blank" rel="noopener noreferrer">Open the PDF directly</a>.</p>
      </main>
      <SiteFooter />
    </>
  );
}
