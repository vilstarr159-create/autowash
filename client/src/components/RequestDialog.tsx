import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  FileText,
  Info,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { services, vehicles } from "@/lib/catalog";
import {
  formatDraft,
  localToday,
  validateDraft,
  type DraftErrors,
  type RequestDraft,
} from "@/lib/requestDraft";

export default function RequestDialog({
  open,
  onOpenChange,
  initialService,
  initialVehicle,
  onReturnFocus,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialService: string;
  initialVehicle: string;
  onReturnFocus: () => void;
}) {
  const [draft, setDraft] = useState<RequestDraft>({
    name: "",
    phone: "",
    service: initialService,
    vehicle: initialVehicle,
    date: "",
    time: "",
    note: "",
  });
  const [errors, setErrors] = useState<DraftErrors>({});
  const [preview, setPreview] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const previewHeadingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (open) {
      setDraft({
        name: "",
        phone: "",
        service: initialService,
        vehicle: initialVehicle,
        date: "",
        time: "",
        note: "",
      });
      setErrors({});
      setPreview("");
    }
  }, [open, initialService, initialVehicle]);
  useEffect(() => {
    if (!open) return;
    if (preview) previewHeadingRef.current?.focus();
    else
      formRef.current?.querySelector<HTMLInputElement>("#draft-name")?.focus();
  }, [preview, open]);

  function update(field: keyof RequestDraft, value: string) {
    setDraft(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: undefined }));
  }
  function review(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateDraft(
      draft,
      services.map(service => service.id),
      localToday()
    );
    setErrors(nextErrors);
    const firstField = Object.keys(nextErrors)[0];
    if (firstField) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstField}"]`)
        ?.focus();
      return;
    }
    const serviceLabel =
      services.find(item => item.id === draft.service)?.title ?? draft.service;
    const vehicleLabel =
      vehicles.find(item => item.id === draft.vehicle)?.label ?? draft.vehicle;
    setPreview(formatDraft(draft, serviceLabel, vehicleLabel));
  }
  function ErrorText({ field }: { field: keyof RequestDraft }) {
    return errors[field] ? (
      <span id={`${field}-error`} className="field-error" role="alert">
        {errors[field]}
      </span>
    ) : null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="request-dialog"
        showCloseButton={false}
        onOpenAutoFocus={event => {
          event.preventDefault();
          formRef.current
            ?.querySelector<HTMLInputElement>("#draft-name")
            ?.focus();
        }}
        onCloseAutoFocus={event => {
          event.preventDefault();
          onReturnFocus();
        }}
      >
        <DialogClose className="dialog-close" aria-label="Затвори черновата">
          <X size={20} aria-hidden="true" />
        </DialogClose>
        <p className="eyebrow">
          <span /> ТВОЯТ ИЗБОР НА ГРИЖА
        </p>
        <DialogTitle className="request-title">Подготви запитване.</DialogTitle>
        <DialogDescription className="request-description">
          Лесна чернова за услугата и предпочитаното посещение.
        </DialogDescription>
        <div className="draft-notice">
          <Info size={19} aria-hidden="true" />
          <p>
            <strong>Това е само локална чернова.</strong> Не изпраща заявка към
            автомивката и не запазва час. Каналът за реални запитвания предстои
            да бъде добавен.
          </p>
        </div>
        {!preview ? (
          <form
            ref={formRef}
            onSubmit={review}
            noValidate
            className="draft-form"
          >
            <div className="form-two">
              <div className="field">
                <label htmlFor="draft-name">
                  Твоето име <span>*</span>
                </label>
                <input
                  id="draft-name"
                  name="name"
                  value={draft.name}
                  onChange={event => update("name", event.target.value)}
                  placeholder="Как да те наричаме?"
                  autoComplete="name"
                  maxLength={80}
                  required
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                <ErrorText field="name" />
              </div>
              <div className="field">
                <label htmlFor="draft-phone">
                  Телефон <small>незадължително</small>
                </label>
                <input
                  id="draft-phone"
                  name="phone"
                  type="tel"
                  value={draft.phone}
                  onChange={event => update("phone", event.target.value)}
                  placeholder="Твоят телефон"
                  autoComplete="tel"
                  maxLength={30}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                />
                <ErrorText field="phone" />
              </div>
            </div>
            <div className="form-two">
              <div className="field">
                <label htmlFor="draft-service">
                  Предложена услуга <span>*</span>
                </label>
                <select
                  id="draft-service"
                  name="service"
                  value={draft.service}
                  onChange={event => update("service", event.target.value)}
                  aria-invalid={!!errors.service}
                  aria-describedby={
                    errors.service ? "service-error" : undefined
                  }
                >
                  {services.map(item => (
                    <option value={item.id} key={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
                <ErrorText field="service" />
              </div>
              <div className="field">
                <label htmlFor="draft-vehicle">
                  Тип автомобил <span>*</span>
                </label>
                <select
                  id="draft-vehicle"
                  name="vehicle"
                  value={draft.vehicle}
                  onChange={event => update("vehicle", event.target.value)}
                  aria-invalid={!!errors.vehicle}
                  aria-describedby={
                    errors.vehicle ? "vehicle-error" : undefined
                  }
                >
                  {vehicles.map(item => (
                    <option value={item.id} key={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <ErrorText field="vehicle" />
              </div>
            </div>
            <div className="form-two">
              <div className="field">
                <label htmlFor="draft-date">
                  Предпочитана дата <small>по желание</small>
                </label>
                <input
                  id="draft-date"
                  name="date"
                  type="date"
                  value={draft.date}
                  min={localToday()}
                  onChange={event => update("date", event.target.value)}
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? "date-error" : undefined}
                />
                <ErrorText field="date" />
              </div>
              <div className="field">
                <label htmlFor="draft-time">
                  Предпочитан час <small>по желание</small>
                </label>
                <input
                  id="draft-time"
                  name="time"
                  type="time"
                  value={draft.time}
                  onChange={event => update("time", event.target.value)}
                  aria-invalid={!!errors.time}
                  aria-describedby={errors.time ? "time-error" : undefined}
                />
                <ErrorText field="time" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="draft-note">
                Нещо, което е добре да знаем? <small>по желание</small>
              </label>
              <textarea
                id="draft-note"
                name="note"
                value={draft.note}
                onChange={event => update("note", event.target.value)}
                placeholder="Модел на автомобила, особености или предпочитания…"
                maxLength={1000}
                rows={3}
                aria-invalid={!!errors.note}
                aria-describedby={errors.note ? "note-error" : undefined}
              />
              <ErrorText field="note" />
            </div>
            <div className="form-footer">
              <p>
                <FileText size={15} aria-hidden="true" /> Прегледът не изпраща
                данните към автомивката.
              </p>
              <button type="submit" className="button button-primary">
                Прегледай черновата{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </div>
          </form>
        ) : (
          <div className="draft-preview" aria-live="polite">
            <div className="preview-heading">
              <FileText size={24} aria-hidden="true" />
              <div>
                <h3 ref={previewHeadingRef} tabIndex={-1}>
                  Черновата е готова за преглед.
                </h3>
                <p>Не е изпратена. Няма потвърден час.</p>
              </div>
            </div>
            <pre tabIndex={0}>{preview}</pre>
            <div className="preview-actions">
              <button
                className="button button-outline"
                onClick={() => setPreview("")}
              >
                <ArrowLeft size={16} aria-hidden="true" /> Редактирай
              </button>
              <a
                className="button button-primary"
                download="perla72-chernova.txt"
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(preview)}`}
              >
                Свали черновата <Download size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
