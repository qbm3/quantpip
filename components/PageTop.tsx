import Image, { type StaticImageData } from "next/image";

/** The opening of every inner page: two halves that run to the edges of the window. */
export function PageTop({ title, text, image, alt = "", aside, children }: { title: string; text: string; image?: StaticImageData; alt?: string; aside?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="halves page-top" data-plain={!image && !aside}>
      <div className="half-copy">
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        {children && <div className="actions">{children}</div>}
      </div>
      {image && <Image className="half-photo" src={image} alt={alt} priority />}
      {aside && <div className="half-panel">{aside}</div>}
    </section>
  );
}
