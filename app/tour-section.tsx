import TourGallery from "./tour-gallery";
import { tourEvents, activeSystemsPhotos, jairosoftPhotos, central911Photos, pssoPhotos } from "./tour-data";

const visitAnchors: Record<string, string> = {
  "ActiveSystems Software, Inc.": "activesystems",
  "Jairosoft, Inc.": "jairosoft",
  "Davao City Central Communication & Emergency Response Center": "central-911",
  "Public Safety & Security Office": "psso",
};

export default function TourSection() {
  return (
    <section className="tour-section section-wrap section-block" id="tour" aria-labelledby="tour-title">
      <div className="section-heading heading-row">
        <div><p className="section-kicker">BEYOND THE CLASSROOM</p><h2 id="tour-title">A day in Davao.</h2></div>
        <p className="heading-aside">An educational tour with Holy Cross of Davao College, from software companies to emergency response and public safety.</p>
      </div>
      <div className="tour-layout">
        <div className="tour-overview">
          <p className="section-kicker">DAVAO DAY TOUR</p>
          <h3>Learning beyond the classroom.</h3>
          <p>A day of visits with classmates across Davao City.</p>
          <p className="tour-date"><time dateTime="2026-11-24">November 24, 2026</time></p>
        </div>
        <div className="tour-itinerary">
          <div className="tour-itinerary-heading"><h3>The itinerary</h3><span>Scheduled times · Philippine time</span></div>
          <ol className="tour-timeline">
            {tourEvents.map((event) => (
              <li className={event.visit ? "tour-event tour-event-visit" : "tour-event"} key={event.dateTime}>
                <time dateTime={event.dateTime}>{event.time}</time>
                <div><h4>{event.title}</h4><p>{event.detail}</p>{visitAnchors[event.title] && <a className="tour-photos-link" href={`#${visitAnchors[event.title]}`}>View visit photos</a>}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <section className="tour-visit" id="activesystems" aria-labelledby="activesystems-title">
        <div className="tour-visit-heading"><div><p className="section-kicker">COMPANY VISIT</p><h3 id="activesystems-title">ActiveSystems Software, Inc.</h3></div><p>Select the enlarge icon to view a photo in full.</p></div>
        <TourGallery photos={activeSystemsPhotos} />
      </section>
      <section className="tour-visit" id="jairosoft" aria-labelledby="jairosoft-title">
        <div className="tour-visit-heading"><div><p className="section-kicker">COMPANY VISIT</p><h3 id="jairosoft-title">Jairosoft, Inc.</h3></div><p>Inside the workspace and around the visit.</p></div>
        <TourGallery photos={jairosoftPhotos} />
      </section>
      <section className="tour-visit" id="central-911" aria-labelledby="central-911-title">
        <div className="tour-visit-heading"><div><p className="section-kicker">EDUCATIONAL VISIT</p><h3 id="central-911-title">Davao City Central 911</h3></div><p>Emergency response, rescue equipment, and vehicles.</p></div>
        <TourGallery photos={central911Photos} />
      </section>
      <section className="tour-visit" id="psso" aria-labelledby="psso-title">
        <div className="tour-visit-heading"><div><p className="section-kicker">EDUCATIONAL VISIT</p><h3 id="psso-title">Public Safety &amp; Security Office</h3></div><p>The final stop on the day tour.</p></div>
        <TourGallery photos={pssoPhotos} />
      </section>
    </section>
  );
}
