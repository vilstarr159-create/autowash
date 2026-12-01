import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { gallery } from "@/lib/catalog";

export default function ObjectGallery() {
  const [active, setActive] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const selected = gallery[active ?? 0];
  function move(delta: number) {
    setActive(
      index => ((index ?? 0) + delta + gallery.length) % gallery.length
    );
  }

  return (
    <section
      id="gallery"
      className="section gallery-section"
      aria-labelledby="gallery-title"
    >
      <span id="packages" className="anchor-alias" aria-hidden="true" />
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> ОТ НАШИЯ ОБЕКТ. В РЕАЛНИ КАДРИ.
            </p>
            <h2 id="gallery-title">
              Истинска Перла.
              <br />
              <span className="muted-heading">Истински кадри.</span>
            </h2>
          </div>
          <div className="heading-note">
            <span className="outline-label">Реални снимки от обекта</span>
            <p>
              Разгледай автомивката и миенето в действие. Натисни снимка, за да
              я видиш цяла.
            </p>
          </div>
        </div>
        <div className="object-gallery">
          {gallery.map((photo, index) => (
            <figure key={photo.src}>
              <button
                className="gallery-tile"
                aria-label={`Отвори снимка: ${photo.title}`}
                onClick={event => {
                  trigger.current = event.currentTarget;
                  setActive(index);
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                />
                <span className="gallery-expand">
                  <Expand size={19} aria-hidden="true" />
                </span>
              </button>
              <figcaption>
                <span>{photo.title}</span>
                <small>{photo.caption}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <Dialog
        open={active !== null}
        onOpenChange={open => {
          if (!open) setActive(null);
        }}
      >
        <DialogContent
          className="gallery-dialog"
          showCloseButton={false}
          onOpenAutoFocus={event => {
            event.preventDefault();
            title.current?.focus();
          }}
          onCloseAutoFocus={event => {
            event.preventDefault();
            trigger.current?.focus();
          }}
          onKeyDown={event => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              move(1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(-1);
            }
          }}
        >
          <div className="gallery-dialog-heading">
            <div>
              <DialogTitle ref={title} tabIndex={-1}>
                {selected.title}
              </DialogTitle>
              <DialogDescription>{selected.caption}</DialogDescription>
            </div>
            <DialogClose
              className="gallery-control"
              aria-label="Затвори снимката"
            >
              <X size={22} aria-hidden="true" />
            </DialogClose>
          </div>
          <img
            className="gallery-full-image"
            src={selected.src}
            alt={selected.alt}
            width={selected.width}
            height={selected.height}
          />
          <div className="gallery-controls">
            <button
              className="gallery-control"
              aria-label="Предишна снимка"
              onClick={() => move(-1)}
            >
              <ArrowLeft size={21} aria-hidden="true" />
            </button>
            <span aria-live="polite">
              {(active ?? 0) + 1} / {gallery.length} · {selected.title}
            </span>
            <button
              className="gallery-control"
              aria-label="Следваща снимка"
              onClick={() => move(1)}
            >
              <ArrowRight size={21} aria-hidden="true" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
