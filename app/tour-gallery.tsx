import { Maximize2, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";

type TourPhoto = {
  src: StaticImageData;
  thumbnail: StaticImageData;
  alt: string;
  caption: string;
  position?: string;
};

export default function TourGallery({ photos }: { photos: TourPhoto[] }) {
  return (
    <div className="tour-photo-grid">
      {photos.map((photo) => (
        <figure className="tour-photo" key={photo.src.src}>
          <div className="tour-photo-frame">
            <Image src={photo.thumbnail} alt={photo.alt} unoptimized style={{ objectPosition: photo.position }} />
            <details className="tour-photo-control" data-caption={photo.caption}>
              <summary className="tour-expand" aria-label={`Enlarge photo: ${photo.caption}`} title="Enlarge photo">
                <Maximize2 className="tour-expand-icon" size={18} aria-hidden="true" />
                <X className="tour-close-icon" size={21} aria-hidden="true" />
              </summary>
              <div className="tour-photo-lightbox">
                <div className="tour-photo-lightbox-content">
                  <Image src={photo.src} alt={photo.alt} unoptimized />
                  <p>{photo.caption}</p>
                </div>
              </div>
            </details>
          </div>
          <figcaption>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
