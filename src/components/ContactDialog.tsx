import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

interface ContactDialogProps {
  open: boolean;
  onClose: () => void;
  email: string;
  whatsappHref: string;
}

export default function ContactDialog({
  open,
  onClose,
  email,
  whatsappHref,
}: ContactDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!open) return;
    setStatus("");
    formRef.current?.reset();
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());
  }, [open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const sender = String(formData.get("email") ?? "").trim();
    const brief = String(formData.get("brief") ?? "").trim();
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${sender}\n\nProject outline:\n${brief}`);

    setStatus("Your email app is opening with the enquiry ready. This website has not sent it.");
    window.location.assign(`mailto:${email}?subject=${subject}&body=${body}`);
  };

  return (
    <div
      className={`contact-backdrop ${open ? "is-open" : ""}`}
      aria-hidden={!open}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title">
        <div className="contact-dialog__topline">
          <span>FORM / FIELD / NEW ENQUIRY</span>
          <button
            className="contact-dialog__close"
            type="button"
            aria-label="Close project enquiry"
            onClick={onClose}
            ref={closeButtonRef}
            tabIndex={open ? 0 : -1}
          >
            <X size={19} strokeWidth={1.5} />
          </button>
        </div>

        <div className="contact-dialog__body">
          <p className="eyebrow">A GOOD PLACE TO BEGIN</p>
          <h2 id="contact-dialog-title">Tell us what you have in mind.</h2>
          <p className="contact-dialog__intro">
            A few first details are enough. We will take it from there.
          </p>

          <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
            <label>
              <span>Your name</span>
              <input name="name" autoComplete="name" required tabIndex={open ? 0 : -1} />
            </label>
            <label>
              <span>Email address</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                tabIndex={open ? 0 : -1}
              />
            </label>
            <label>
              <span>What are you looking to build?</span>
              <textarea name="brief" rows={3} required tabIndex={open ? 0 : -1} />
            </label>
            <button className="button button--dark" type="submit" tabIndex={open ? 0 : -1}>
              Prepare an enquiry <ArrowUpRight size={17} strokeWidth={1.6} />
            </button>
            <p className="contact-form__status" aria-live="polite">
              {status}
            </p>
          </form>

          <div className="contact-dialog__direct">
            <a href={`mailto:${email}`} tabIndex={open ? 0 : -1}>
              {email} <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
            <a href={whatsappHref} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              Open WhatsApp <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </div>
          <p className="contact-dialog__note">
            The form prepares an email on your device; no information is stored on this site.
          </p>
        </div>
      </section>
    </div>
  );
}