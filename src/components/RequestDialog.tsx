import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { serviceIds, type Dictionary, type ServiceId } from "../i18n";
import { mailUrl, whatsappUrl } from "../lib/contact";

type Props = {
  t: Dictionary;
  open: boolean;
  service: ServiceId | "";
  onService: (service: ServiceId | "") => void;
  onClose: () => void;
};

const isReachable = (value: string) =>
  /^\S+@\S+\.\S+$/.test(value.trim()) ||
  (/^[+\d\s()./-]+$/.test(value.trim()) && value.replace(/\D/g, "").length >= 10);

export function RequestDialog({ t, open, service, onService, onClose }: Props) {
  const f = t.form;
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [values, setValues] = useState({ name: "", website: "", note: "", contact: "" });
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const [review, setReview] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "done" | "failed">("idle");

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      setReview(false);
      setErrors({});
      el.showModal();
    }
    if (!open && el.open) el.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    if (review) heading.current?.focus();
  }, [review]);

  const set = (key: keyof typeof values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const message = [
    f.greeting,
    "",
    `${f.name}: ${values.name.trim()}`,
    `${f.service}: ${service ? t.services.items[service].title : f.serviceOther}`,
    values.website.trim() && `${f.website}: ${values.website.trim()}`,
    values.note.trim() && `${f.note}: ${values.note.trim()}`,
    `${f.contact}: ${values.contact.trim()}`,
  ]
    .filter((line, i) => line || i === 1)
    .join("\n");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = {
      name: values.name.trim() ? undefined : f.errorName,
      contact: isReachable(values.contact) ? undefined : f.errorContact,
    };
    setErrors(next);
    const firstInvalid = next.name ? "name" : next.contact ? "contact" : null;
    if (firstInvalid) {
      (e.currentTarget.elements.namedItem(firstInvalid) as HTMLInputElement).focus();
      return;
    }
    setCopyState("idle");
    setReview(true);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState("done");
    } catch {
      setCopyState("failed");
    }
  }

  const wa = whatsappUrl(message);
  const mail = mailUrl(f.subject, message);
  const copyLabel = copyState === "done" ? f.copied : f.copy;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="talep-baslik"
      onClose={onClose}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto overscroll-contain rounded-lg bg-white text-ink backdrop:bg-ink/75"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="talep-baslik" ref={heading} tabIndex={-1} className="pt-1.5 text-2xl leading-snug font-bold outline-none">
            {review ? f.reviewTitle : f.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={f.close}
            className="-mt-1 -mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-paper"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>

        {review ? (
          <div className="mt-2">
            <p className="text-slate">{wa || mail ? f.reviewText : f.reviewTextCopy}</p>
            <p className="mt-5 max-h-72 overflow-y-auto rounded-md border border-line bg-paper p-4 leading-relaxed break-words whitespace-pre-wrap select-all">
              {message}
            </p>
            <div className="mt-5 grid gap-3">
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-copper">
                  {f.sendWhatsapp}
                </a>
              )}
              {mail && (
                <a href={mail} className={wa ? "btn-outline" : "btn-copper"}>
                  {f.sendEmail}
                </a>
              )}
              <button type="button" onClick={copy} className={wa || mail ? "btn-outline" : "btn-copper"}>
                {copyLabel}
              </button>
              <p role="status" className="text-sm text-slate empty:hidden">
                {copyState === "failed" ? f.copyFailed : ""}
              </p>
              <button type="button" onClick={() => setReview(false)} className="btn text-slate hover:text-ink">
                {f.edit}
              </button>
            </div>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="mt-2">
            <p className="text-slate">{f.intro}</p>
            <div className="mt-6 grid gap-5">
              <Field label={f.name} error={errors.name} errorId="hata-ad">
                <input
                  name="name"
                  autoComplete="organization"
                  required
                  value={values.name}
                  onChange={set("name")}
                  aria-invalid={!!errors.name || undefined}
                  aria-describedby={errors.name && "hata-ad"}
                  className="field"
                />
              </Field>
              <Field label={f.service}>
                <select
                  name="service"
                  value={service}
                  onChange={(e) => onService(e.target.value as ServiceId | "")}
                  className="field"
                >
                  <option value="">{f.serviceOther}</option>
                  {serviceIds.map((id) => (
                    <option key={id} value={id}>
                      {t.services.items[id].short}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={f.website} hint={f.optional}>
                <input
                  name="website"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  value={values.website}
                  onChange={set("website")}
                  className="field"
                />
              </Field>
              <Field label={f.note} hint={f.optional}>
                <textarea
                  name="note"
                  rows={3}
                  maxLength={600}
                  placeholder={f.notePlaceholder}
                  value={values.note}
                  onChange={set("note")}
                  className="field"
                />
              </Field>
              <Field label={f.contact} error={errors.contact} errorId="hata-iletisim">
                <input
                  name="contact"
                  required
                  autoCapitalize="none"
                  value={values.contact}
                  onChange={set("contact")}
                  aria-invalid={!!errors.contact || undefined}
                  aria-describedby={errors.contact && "hata-iletisim"}
                  className="field"
                />
              </Field>
              <button type="submit" className="btn-copper">
                {f.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

function Field(props: { label: string; hint?: string; error?: string; errorId?: string; children: ReactNode }) {
  return (
    <div>
      <label className="block font-semibold">
        {props.label}
        {props.hint && <span className="font-normal text-slate"> ({props.hint})</span>}
        {props.children}
      </label>
      {props.error && (
        <p id={props.errorId} className="mt-1.5 text-sm font-medium text-[#b3261e]">
          {props.error}
        </p>
      )}
    </div>
  );
}
