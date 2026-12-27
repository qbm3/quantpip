import Image, { type StaticImageData } from "next/image";

/** The opening of every inner page: words on the left, a picture on the right when there is one. */
export function PageTop({ title, text, image, alt = "", art = false, children }: { title: string; text: string; image?: StaticImageData; alt?: string; art?: boolean; children?: React.ReactNode }) {
  return (
    <section className="page-top" data-art={art} data-image={Boolean(image)}>
      <div className="wrap split">
        <div>
          <h1>{title}</h1>
          <p className="lead">{text}</p>
          {children && <div className="actions">{children}</div>}
        </div>
        {image && <Image src={image} alt={alt} priority />}
      </div>
    </section>
  );
}
