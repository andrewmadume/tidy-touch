import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Sparkles,
  Menu,
  X,
  Check,
  Leaf,
  Clock3,
  Heart,
  Shirt,
  House,
  WashingMachine,
  Plus,
  Minus,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import { business, metadata, routes } from "./config";
import { services, packages, faqs, photos } from "./data";

const book = (service = "") =>
  `/booking${service ? `?service=${encodeURIComponent(service)}` : ""}`;
function Logo() {
  return (
    <a className="logo" href="/" aria-label="TidyTouch home">
      <span className="logo-symbol">
        <Sparkles size={27} />
      </span>
      <span>
        Tidy<span className="logo-light">Touch</span>
        <small>HOME & LAUNDRY CARE</small>
      </span>
    </a>
  );
}
function Picture({
  id,
  alt,
  className = "",
  eager = false,
}: {
  id: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      className={className}
      src={`/images/${id}.jpg`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      width="1400"
      height="1000"
    />
  );
}
function Intro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="intro">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}
function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <article className="service-card" key={s.id}>
          <a href={`/services#${s.id}`} className="image-link">
            <Picture
              id={s.image}
              alt={photos.find((p) => p.id === s.image)!.alt}
            />
            <span className="image-icon">
              {i === 0 ? <House /> : i === 1 ? <WashingMachine /> : <Shirt />}
            </span>
          </a>
          <div className="card-body">
            <h3>{s.name}</h3>
            <p>{s.description}</p>
            <a className="text-link" href={`/services#${s.id}`}>
              Explore {s.name.toLowerCase()} <Plus size={15} />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
function CTA() {
  return (
    <section className="cta wrap">
      <span className="eyebrow">A FRESHER EVERYDAY STARTS HERE</span>
      <h2>
        Ready to experience the
        <br />
        TidyTouch difference?
      </h2>
      <p>
        Get in touch today and let us make your home and laundry care easier.
      </p>
      <a className="button light" href="/booking">
        Request a Booking
      </a>
      <Sparkles className="cta-spark" size={112} />
    </section>
  );
}
function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="little-line" /> A LITTLE CARE. A LIGHTER EVERYDAY.
          </span>
          <h1>
            Enjoy a cleaner
            <br />
            home and
            <br />
            <em>fresher living.</em>
          </h1>
          <p>
            Let TidyTouch take care of the cleaning, laundry and ironing while
            you enjoy more time for the things that matter.
          </p>
          <div className="actions">
            <a className="button" href="/booking">
              Book a Service
            </a>
            <a className="button outline" href="/services">
              Explore Our Services
            </a>
          </div>
          <div className="hero-note">
            <span className="small-badge">
              <Check size={16} />
            </span>{" "}
            Professional care. Reliable service. Spotless results.
          </div>
        </div>
        <div className="hero-visual">
          <Picture
            id="living"
            alt="Sunlit, beautifully arranged living room with soft furnishings and green plants"
            eager
          />
          <div className="photo-label">
            <Leaf size={18} /> A fresh home. A fresh feeling.
          </div>
          <div className="care-card">
            <span>
              <Sparkles size={24} />
            </span>
            <div>
              A little TidyTouch.<small>A whole lot of peace of mind.</small>
            </div>
          </div>
          <span className="hero-flower">✳</span>
        </div>
      </section>
      <div className="trust-strip">
        <div className="wrap trust-inner">
          <span>
            <House /> A home you love coming back to
          </span>
          <i />
          <span>
            <Leaf /> Thoughtful care, down to the details
          </span>
          <i />
          <span>
            <Clock3 /> More time for what matters
          </span>
        </div>
      </div>
      <section className="section wrap">
        <div className="section-top">
          <div>
            <span className="eyebrow">WHAT WE TAKE CARE OF</span>
            <h2>
              A fresh touch for
              <br />
              your everyday.
            </h2>
          </div>
          <p>
            From sparkling spaces to freshly folded laundry,
            <br />
            we help make home feel like home.
          </p>
        </div>
        <ServiceCards />
      </section>
      <section className="care-section">
        <div className="wrap split">
          <div className="care-photo">
            <Picture
              id="bedroom"
              alt="Freshly made bed in a bright peaceful bedroom"
            />
            <span className="photo-pill">
              <Heart size={17} /> Your home, thoughtfully cared for.
            </span>
          </div>
          <div>
            <span className="eyebrow">IT’S THE LITTLE THINGS</span>
            <h2>
              More than a clean home.
              <br />
              <em>A little breathing room.</em>
            </h2>
            <p>
              Because a tidy home should make life feel easier. We bring a
              careful approach and a personal touch to your everyday household
              needs.
            </p>
            <div className="benefits">
              {[
                [
                  "Thoughtful attention",
                  "Care for the details that make a difference.",
                ],
                [
                  "Made around your life",
                  "Flexible arrangements, once-off or regular.",
                ],
                [
                  "Clear from the start",
                  "Personal quotations with an agreed scope.",
                ],
                [
                  "People-first service",
                  "A helpful approach, from enquiry to follow-up.",
                ],
              ].map(([t, d]) => (
                <div key={t}>
                  <Check size={18} />
                  <span>
                    <strong>{t}</strong>
                    <small>{d}</small>
                  </span>
                </div>
              ))}
            </div>
            <a className="text-link" href="/about">
              Get to know TidyTouch <Plus size={15} />
            </a>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <div className="center">
          <span className="eyebrow">LESS TO DO. MORE TO ENJOY.</span>
          <h2>A fresher home, made simple.</h2>
        </div>
        <div className="steps">
          {[
            [
              "Choose your service",
              "A home refresh, laundry care or a little of everything.",
              House,
            ],
            [
              "Pick your time",
              "Choose an available one-hour appointment.",
              Menu,
            ],
            [
              "Book with Mfaro",
              "Enter your details and review your booking.",
              MessageCircle,
            ],
            [
              "Enjoy your fresh space",
              "Make time for the moments that matter.",
              Sparkles,
            ],
          ].map(([title, desc, Icon], i) => {
            const I = Icon as typeof House;
            return (
              <article key={i}>
                <div className="step-icon">
                  <I size={25} />
                </div>
                <h3>{title as string}</h3>
                <p>{desc as string}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="featured wrap">
        <div>
          <span className="eyebrow">ONE LESS THING ON YOUR LIST</span>
          <h2>
            Fresh clothes.
            <br />A lighter week.
          </h2>
          <p>
            From the first wash to the final fold, bring your laundry and
            ironing together in one convenient enquiry.
          </p>
          <a className="button" href={book("Fresh Laundry")}>
            Explore laundry care
          </a>
        </div>
        <Picture id="laundry" alt="Freshly folded household knitwear" />
      </section>
      <section className="section wrap testimonial">
        <span className="eyebrow">SPACE FOR YOUR STORIES</span>
        <h2>Good care deserves a good word.</h2>
        <p className="quote">
          “Your experience with TidyTouch could be shared here.”
        </p>
        <span className="demo-label">
          Demonstration testimonial placeholder · Not a customer review
        </span>
      </section>
      <CTA />
    </>
  );
}
function About() {
  return (
    <>
      <section className="wrap">
        <Intro
          eyebrow="A THOUGHTFUL TOUCH"
          title="A little care goes a long way."
        >
          Your Home. Our Touch of Clean.
        </Intro>
        <div className="split section">
          <Picture
            className="rounded"
            id="bedroom"
            alt="Calm bedroom with neatly arranged bedding"
          />
          <div>
            <h2>Home is where life happens.</h2>
            <p>
              TidyTouch brings house cleaning, laundry and ironing together to
              make everyday living easier. Our story starts with a simple idea:
              a well-cared-for home creates room for the things you value.
            </p>
            <p>
              Our approach centres on listening to your needs, agreeing the work
              clearly and treating your space and belongings with care. Each
              enquiry is the start of a personal conversation.
            </p>
            <h3>Our commitment</h3>
            <p>
              Attention to detail, clear communication and a professional
              approach guide how we plan every service. We welcome feedback and
              discuss any concerns with you.
            </p>
          </div>
        </div>
        <div className="two-cards">
          <article>
            <Leaf />
            <h2>Our mission</h2>
            <p>
              To make everyday living easier by providing convenient, dependable
              and quality cleaning, laundry and ironing services.
            </p>
          </article>
          <article>
            <Sparkles />
            <h2>Our vision</h2>
            <p>
              To become a trusted household cleaning and laundry services brand
              recognised for excellent customer care and consistently fresh
              results.
            </p>
          </article>
        </div>
        <section className="section center">
          <span className="eyebrow">WHAT GUIDES OUR TOUCH</span>
          <h2>Simple values. Everyday care.</h2>
          <div className="value-grid">
            {[
              "Reliability",
              "Cleanliness",
              "Professionalism",
              "Integrity",
              "Convenience",
              "Customer satisfaction",
            ].map((v) => (
              <div key={v}>
                <Check size={18} />
                {v}
              </div>
            ))}
          </div>
        </section>
      </section>
      <CTA />
    </>
  );
}
function Services() {
  return (
    <>
      <section className="wrap">
        <Intro eyebrow="OUR SERVICES" title="Freshness, in every detail.">
          Thoughtful care for your home and your wardrobe. Choose what you need;
          we’ll discuss the details with you.
        </Intro>
        <ServiceCards />
        <p className="notice">
          Service scope, suitability, products, equipment and availability are
          confirmed with your quotation.
        </p>
        {services.map((s) => (
          <section className="service-detail section" id={s.id} key={s.id}>
            <div className="section-top">
              <div>
                <span className="eyebrow">{s.tag}</span>
                <h2>{s.name}</h2>
              </div>
              <a className="button" href={book(s.name)}>
                Request {s.name}
              </a>
            </div>
            <div className="catalogue">
              {s.items.map(([name, description]) => (
                <article key={name}>
                  <Picture
                    id={s.image}
                    alt={`${s.name}: representative ${s.id === "cleaning" ? "clean home" : s.id === "laundry" ? "folded laundry" : "hanging shirts"}`}
                  />
                  <div>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <a className="text-link" href={book(name)}>
                      Request Service <Plus size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </section>
      <CTA />
    </>
  );
}
function Packages() {
  return (
    <section className="wrap section">
      <Intro
        eyebrow="CARE THAT FITS YOUR LIFE"
        title="Your home. Your kind of care."
      >
        Choose a starting point and we’ll tailor the details. Every package is
        quoted individually.
      </Intro>
      <div className="package-grid">
        {packages.map((p, i) => (
          <article
            className={i === 3 ? "package highlight" : "package"}
            key={p.name}
          >
            {i === 3 && (
              <span className="package-ribbon">ALL TOGETHER, BEAUTIFULLY</span>
            )}
            <Sparkles />
            <h2>{p.name}</h2>
            <p>{p.note}</p>
            <ul>
              {p.items.map((item) => (
                <li key={item}>
                  <Check size={17} />
                  {item}
                </li>
              ))}
            </ul>
            <span className="quote-price">A quotation, made for you.</span>
            <a
              className={`button ${i === 3 ? "light" : "outline"}`}
              href={book(p.name)}
            >
              Request a Quote
            </a>
          </article>
        ))}
      </div>
      <div className="custom-package">
        <div>
          <h2>A little of this, a little of that?</h2>
          <p>
            Combine services to create a package that works for your household.
          </p>
        </div>
        <a className="button" href={book("Custom package")}>
          Customise your care
        </a>
      </div>
    </section>
  );
}
function FAQs({ short = false }: { short?: boolean }) {
  return (
    <div className="faq-list">
      {(short ? faqs.slice(0, 4) : faqs).map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus size={19} className="plus" />
            <Minus size={19} className="minus" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (selected === null) return;
    closeRef.current?.focus();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const listener = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", listener);
      triggerRef.current?.focus();
    };
  }, [selected]);
  return (
    <section className="wrap section">
      <Intro
        eyebrow="THE FEELING OF FRESH"
        title="A little inspiration for home."
      >
        Fresh spaces, soft linens and those satisfying finishing touches.
      </Intro>
      <p className="notice">
        Representative stock photography, shown for inspiration. These are not
        completed TidyTouch projects.
      </p>
      <div className="filters" aria-label="Filter gallery">
        {[
          "All",
          "House Cleaning",
          "Laundry",
          "Ironing",
          "Before and After",
        ].map((f) => (
          <button
            aria-pressed={f === filter}
            className={f === filter ? "active" : ""}
            key={f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {filter === "Before and After" ? (
        <div className="empty-state">
          <Sparkles />
          <h2>A fresh story, coming soon.</h2>
          <p>
            Genuine before-and-after photographs will be added when available.
          </p>
        </div>
      ) : (
        <div className="gallery-grid">
          {photos.map(
            (p, i) =>
              (filter === "All" || filter === p.category) && (
                <button
                  key={p.id}
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setSelected(i);
                  }}
                  aria-label={`View ${p.title}`}
                >
                  <Picture id={p.id} alt={p.alt} />
                  <span>
                    <small>{p.category}</small>
                    {p.title}
                    <Plus size={20} />
                  </span>
                </button>
              ),
          )}
        </div>
      )}
      {selected !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={photos[selected].title}
          onClick={() => setSelected(null)}
        >
          <button
            ref={closeRef}
            className="close-lightbox"
            aria-label="Close image"
            onClick={() => setSelected(null)}
          >
            <X />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Picture
              id={photos[selected].id}
              alt={photos[selected].alt}
              eager
            />
            <figcaption>
              {photos[selected].title} · Representative stock image
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

function EnquiryForm({ contact = false }: { contact?: boolean }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [siteKey, setSiteKey] = useState("");
  const [ready, setReady] = useState(false);
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("service");
    if (s) setChosen([s]);
    fetch("/api/config")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((c) => {
        setSiteKey(c.turnstileSiteKey || "");
        setReady(Boolean(c.ready));
        if (!c.ready)
          setStatus(
            "Online enquiries are awaiting configuration. Please check back soon; no enquiry can be sent yet.",
          );
      })
      .catch(() =>
        setStatus(
          "Online enquiries are unavailable at the moment. Please check back soon.",
        ),
      );
  }, []);
  useEffect(() => {
    if (!siteKey || !widget.current) return;
    let cancelled = false;
    const w = window as unknown as {
      turnstile?: {
        render: (el: HTMLElement, opts: object) => string;
        remove: (id: string) => void;
        reset: (id: string) => void;
      };
    };
    const render = () => {
      if (!cancelled && w.turnstile && widget.current)
        widgetId.current = w.turnstile.render(widget.current, {
          sitekey: siteKey,
          action: "enquiry",
        });
    };
    let script = document.querySelector<HTMLScriptElement>(
      "script[data-turnstile]",
    );
    if (w.turnstile) render();
    else {
      if (!script) {
        script = document.createElement("script");
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.dataset.turnstile = "true";
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
    }
    return () => {
      cancelled = true;
      script?.removeEventListener("load", render);
      if (widgetId.current) w.turnstile?.remove(widgetId.current);
    };
  }, [siteKey]);
  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    if (!contact && !chosen.length) {
      setStatus("Please select at least one service.");
      return;
    }
    const fd = new FormData(form);
    if (!contact && String(fd.get("date")) < today()) {
      setStatus("Please choose today or a future date.");
      return;
    }
    setBusy(true);
    setStatus("Sending your enquiry…");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(fd),
          kind: contact ? "contact" : "booking",
          services: chosen,
          consent: fd.get("consent") === "on",
          token: fd.get("cf-turnstile-response"),
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          data.error || "Your enquiry could not be sent. Please try again.",
        );
      setSuccess(true);
      setStatus(
        "Thank you for your enquiry. Our team will contact you to confirm availability and your booking.",
      );
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to send. Please try again.",
      );
      const w = window as unknown as {
        turnstile?: { reset: (id: string) => void };
      };
      if (widgetId.current) w.turnstile?.reset(widgetId.current);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="enquiry-form" onSubmit={submit}>
      <h2>{contact ? "Send us a note" : "Tell us what you need"}</h2>
      <p>
        Fields marked * are required. Your appointment is confirmed personally.
      </p>
      <fieldset disabled={busy || success}>
        <div className="form-grid">
          <label>
            Full name *
            <input
              name="name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
            />
          </label>
          <label>
            Phone number *
            <input
              name="phone"
              autoComplete="tel"
              type="tel"
              required
              pattern="[+]?[0-9 ]{7,24}"
              title="Enter 7–15 digits, optionally with + and spaces."
              maxLength={24}
            />
          </label>
          <label className="full">
            Email address *
            <input
              name="email"
              autoComplete="email"
              type="email"
              required
              maxLength={254}
            />
          </label>
        </div>
        {!contact && (
          <>
            <fieldset className="service-choices">
              <legend>
                Service required * <small>Select all that apply</small>
              </legend>
              {Array.from(
                new Set([
                  ...services.map((s) => s.name),
                  ...packages.map((p) => p.name),
                  "Custom package",
                  ...chosen,
                ]),
              ).map((s) => (
                <label key={s}>
                  <input
                    type="checkbox"
                    checked={chosen.includes(s)}
                    onChange={(e) =>
                      setChosen(
                        e.target.checked
                          ? [...chosen, s]
                          : chosen.filter((v) => v !== s),
                      )
                    }
                  />
                  {s}
                </label>
              ))}
            </fieldset>
            <div className="form-grid">
              <label>
                Property type *
                <select name="propertyType" required defaultValue="">
                  <option value="" disabled>
                    Select property
                  </option>
                  {["House", "Apartment", "Office", "Other"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Service frequency *
                <select name="frequency" required defaultValue="Once-off">
                  {["Once-off", "Weekly", "Biweekly", "Monthly"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Bedrooms
                <input name="bedrooms" type="number" min="0" max="50" />
              </label>
              <label>
                Bathrooms
                <input name="bathrooms" type="number" min="0" max="50" />
              </label>
              <label>
                Preferred date *
                <input name="date" type="date" min={today()} required />
              </label>
              <label>
                Preferred time *
                <select name="time" required defaultValue="">
                  <option value="" disabled>
                    Select a time
                  </option>
                  {["Morning", "Afternoon", "Flexible"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label className="full">
                Property location *
                <input
                  name="location"
                  autoComplete="street-address"
                  required
                  maxLength={300}
                />
                <small>
                  Share your suburb or area so we can check coverage.
                </small>
              </label>
            </div>
          </>
        )}
        <label>
          {contact ? "Your message *" : "Additional instructions"}
          <textarea
            name="message"
            required={contact}
            rows={4}
            maxLength={3000}
            placeholder={
              contact
                ? "How can we help?"
                : "Special requirements, priorities or garment care notes…"
            }
          />
        </label>
        <div className="honeypot" aria-hidden="true">
          <label>
            Leave this blank
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="consent">
          <input name="consent" type="checkbox" required />{" "}
          <span>
            I agree to the <a href="/privacy">privacy policy</a> and consent to
            being contacted about this enquiry. *
          </span>
        </label>
        <div ref={widget} />
        <button
          className="button"
          disabled={busy || success || !ready}
          type="submit"
        >
          {busy
            ? "Sending…"
            : success
              ? "Enquiry received"
              : contact
                ? "Send Enquiry"
                : "Request a Booking"}
        </button>
      </fieldset>
      <p
        className={`form-status ${success ? "success" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
      <small>
        No payment is taken. Availability, scope and price are confirmed before
        your service.
      </small>
    </form>
  );
}
function MfaroBooking() {
  const embedUrl = new URL(business.bookingUrl);
  embedUrl.searchParams.set("embed", "1");
  return (
    <section className="wrap section">
      <Intro
        eyebrow="BOOK WITH MFARO BOOKING"
        title="A little less admin. A fresher home."
      >
        Choose your TidyTouch service and send your booking through Mfaro
        Booking. Review the service details and booking terms before submitting.
      </Intro>
      <div className="mfaro-booking-bar">
        <div>
          <strong>TidyTouch online booking</strong>
          <p>One-hour appointments · US$20 · Harare</p>
          <p>
            Daily, 08:00–18:00 (Harare time). Choose House Cleaning, Laundry or
            Ironing below.
          </p>
        </div>
        <a
          className="button outline"
          href={business.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open booking in a new tab
        </a>
      </div>
      <p className="notice">
        For a service at your home, choose “Client site” in the booking form and
        add your address and requirements in the booking notes. Payment is
        arranged directly with TidyTouch.
      </p>
      <iframe
        className="mfaro-booking-frame"
        src={embedUrl.toString()}
        title="Book a TidyTouch service with Mfaro Booking"
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <p className="notice">
        If the booking form does not load, use “Open booking in a new tab”
        above.
      </p>
    </section>
  );
}
function Booking() {
  if (business.bookingUrl) return <MfaroBooking />;
  return (
    <section className="wrap section">
      <Intro
        eyebrow="A FRESHER DAY STARTS HERE"
        title="Let’s take a little off your list."
      >
        Tell us about your home and the care you have in mind. We’ll be in touch
        to discuss your quotation and confirm availability.
      </Intro>
      <div className="booking-layout">
        <EnquiryForm />
        <aside>
          <div className="aside-card">
            <Sparkles />
            <h2>Care, made personal.</h2>
            <p>
              One home or a whole laundry basket. One visit or a regular
              routine. Let’s find what works for you.
            </p>
            <ul>
              <li>
                <Check />
                Tailored to your needs
              </li>
              <li>
                <Check />
                Clear, personal quotations
              </li>
              <li>
                <Check />
                No instant booking assumptions
              </li>
            </ul>
          </div>
          <h3>A question before you enquire?</h3>
          <a className="text-link" href="/faqs">
            Explore our FAQs <Plus size={16} />
          </a>
          <Picture
            className="rounded"
            id="laundry"
            alt="Fresh folded household towels"
          />
        </aside>
      </div>
    </section>
  );
}
function Contact() {
  return (
    <section className="wrap section">
      <Intro
        eyebrow="WE’D LOVE TO HEAR FROM YOU"
        title="A conversation away from fresh."
      >
        Tell us how we can help make everyday living a little easier.
      </Intro>
      <div className="booking-layout">
        <EnquiryForm contact />
        <aside className="contact-details">
          <h2>Get in touch</h2>
          {[
            [
              Phone,
              "Telephone",
              business.telephone,
              business.telephone ? `tel:${business.telephone}` : "",
            ],
            [
              MessageCircle,
              "WhatsApp",
              business.whatsapp,
              business.whatsapp
                ? `https://wa.me/${business.whatsapp.replace(/\D/g, "")}`
                : "",
            ],
            [
              Mail,
              "Email",
              business.email,
              business.email ? `mailto:${business.email}` : "",
            ],
            [MapPin, "Address", business.address, ""],
          ].map(([Icon, label, value, href]) => {
            const I = Icon as typeof Phone;
            return (
              <div className="contact-row" key={label as string}>
                <I />
                <span>
                  <strong>{label as string}</strong>
                  {href ? (
                    <a href={href as string}>{value as string}</a>
                  ) : (
                    <small>{(value as string) || "To be confirmed"}</small>
                  )}
                </span>
              </div>
            );
          })}
          <h3>Service areas</h3>
          <p>
            {business.serviceAreas.join(", ") ||
              "Coverage areas to be confirmed. Include your location in your enquiry."}
          </p>
          <h3>Operating hours</h3>
          <p>{business.operatingHours || "Hours to be confirmed."}</p>
          {business.mapsEmbedUrl ? (
            <iframe
              title="TidyTouch business location"
              src={business.mapsEmbedUrl}
              loading="lazy"
            />
          ) : (
            <div className="map-placeholder">
              <MapPin />
              <p>Map will be added once a business location is confirmed.</p>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
function Privacy() {
  return (
    <section className="wrap section policy">
      <Intro
        eyebrow="PRIVACY & CARE"
        title="Your information, treated thoughtfully."
      >
        Privacy notice · Configuration draft, 4 December 2026
      </Intro>
      <p className="notice">
        The business’s responsible party, privacy contact, retention period and
        applicable jurisdiction must be confirmed before enquiries are enabled.
        This draft describes the implemented enquiry system.
      </p>
      {[
        [
          "What we collect",
          "Enquiry forms request your name, phone number, email and message. Booking enquiries also request service selections, property details, approximate location, preferred date and frequency. Please do not submit identity documents, payment details or sensitive personal information. File uploads are not supported.",
        ],
        [
          "Why information is used",
          "Information is used to respond to your request, assess service coverage, prepare quotations and arrange services. Consent is requested before submission. Enquiry details are not used for marketing without a separate lawful basis or consent.",
        ],
        [
          "Storage and protection",
          "Online bookings are submitted directly to Mfaro Booking, which stores the appointment and customer details for TidyTouch to manage. This website does not copy the information entered inside the Mfaro booking form. When separately configured, contact enquiries are forwarded to the business mailbox using Resend. Access, retention and deletion must be managed by the business; the retention schedule is awaiting confirmation.",
        ],
        [
          "Third-party services",
          "Vercel hosts the TidyTouch website. The booking page embeds Mfaro Booking at mfarobooking.vercel.app; information entered there is processed by Mfaro Booking for appointment management. Turnstile and Resend are used only when the separate contact enquiry service is configured. These providers may process information outside your country. Optional WhatsApp, maps and social links are subject to those providers’ privacy practices.",
        ],
        [
          "Cookies and analytics",
          "No advertising or analytics tools are installed. Turnstile may process browser and network signals for fraud prevention when configured. Optional maps load only if a map is configured. The site does not store booking form contents in browser local storage.",
        ],
        [
          "Your privacy rights",
          `Depending on applicable law, you may request access, correction, deletion, restriction or withdrawal of consent, subject to lawful retention obligations. Contact TidyTouch at ${business.email || "the email published on the contact page"} about your information, including information held in Mfaro Booking.`,
        ],
        [
          "POPIA and other applicable laws",
          "Where South African POPIA applies, the business must confirm its responsible party and Information Officer details, lawful processing basis, retention schedule, operator arrangements and cross-border safeguards. You may also have the right to raise concerns with the applicable privacy regulator. This notice must be reviewed for the business’s actual practices and jurisdiction before launch.",
        ],
        [
          "Updates",
          "This notice should be updated when contact details, providers, retention practices or site features change.",
        ],
      ].map(([t, d]) => (
        <section key={t}>
          <h2>{t}</h2>
          <p>{d}</p>
        </section>
      ))}
    </section>
  );
}
export function App({ path }: { path: string }) {
  const [menu, setMenu] = useState(false);
  const cleanPath = path.replace(/\/$/, "") || "/";
  const known = routes.includes(cleanPath);
  const nav = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Services", "/services"],
    ["Packages", "/packages"],
    ["Gallery", "/gallery"],
    ["FAQs", "/faqs"],
    ["Contact", "/contact"],
  ];
  useEffect(() => {
    document.title = `${metadata[cleanPath]?.[0] || "Page not found"} | TidyTouch`;
  }, [cleanPath]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="announcement">
        Fresh homes. Clean clothes. <span>More time for you.</span>
      </div>
      <header>
        <div className="wrap header-inner">
          <Logo />
          <nav aria-label="Main navigation" className={menu ? "open" : ""}>
            {nav.map(([t, p]) =>
              p === "/services" ? (
                <div className="nav-services" key={p}>
                  <a
                    href={p}
                    aria-current={cleanPath === p ? "page" : undefined}
                  >
                    {t}
                  </a>
                  <button
                    aria-label="Show service categories"
                    aria-expanded={menu}
                    onClick={() => setMenu(!menu)}
                  >
                    <ChevronDown size={13} />
                  </button>
                  <div className="service-dropdown">
                    {services.map((s) => (
                      <a key={s.id} href={`/services#${s.id}`}>
                        {s.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  href={p}
                  key={p}
                  aria-current={cleanPath === p ? "page" : undefined}
                >
                  {t}
                </a>
              ),
            )}
          </nav>
          <a className="button header-book" href="/booking">
            Book Now
          </a>
          <button
            className="menu-toggle"
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        {!known ? (
          <section className="wrap section empty-state">
            <span className="eyebrow">404 · A LITTLE OUT OF PLACE</span>
            <h1>Let’s get you back home.</h1>
            <p>We couldn’t find that page.</p>
            <a className="button" href="/">
              Back to Home
            </a>
          </section>
        ) : cleanPath === "/" ? (
          <Home />
        ) : cleanPath === "/about" ? (
          <About />
        ) : cleanPath === "/services" ? (
          <Services />
        ) : cleanPath === "/packages" ? (
          <Packages />
        ) : cleanPath === "/booking" ? (
          <Booking />
        ) : cleanPath === "/gallery" ? (
          <Gallery />
        ) : cleanPath === "/faqs" ? (
          <section className="wrap section faq-page">
            <Intro
              eyebrow="A LITTLE CLARITY"
              title="Good questions. Clear answers."
            >
              Everything you might like to know before your first enquiry.
            </Intro>
            <FAQs />
            <div className="center section">
              <h2>Something else on your mind?</h2>
              <a className="button" href="/contact">
                Let’s talk
              </a>
            </div>
          </section>
        ) : cleanPath === "/contact" ? (
          <Contact />
        ) : (
          <Privacy />
        )}
      </main>
      <footer>
        <div className="wrap footer-grid">
          <div>
            <Logo />
            <p>Your Home. Our Touch of Clean.</p>
            <span>
              Thoughtful cleaning, laundry and ironing.
              <br />
              For a fresher, lighter everyday.
            </span>
          </div>
          <div>
            <h3>Around the home</h3>
            <a href="/services#cleaning">House cleaning</a>
            <a href="/services#laundry">Laundry services</a>
            <a href="/services#ironing">Ironing services</a>
            <a href="/packages">Our packages</a>
          </div>
          <div>
            <h3>A little more</h3>
            <a href="/about">About TidyTouch</a>
            <a href="/gallery">Gallery</a>
            <a href="/faqs">Frequently asked questions</a>
            <a href="/contact">Contact us</a>
          </div>
          <div>
            <h3>Make room for fresh.</h3>
            <p>Let’s find the right care for you.</p>
            <a className="button" href="/booking">
              Request a Booking
            </a>
            {Object.entries(business.socials).map(([name, url]) => (
              <a key={name} href={url}>
                {name}
              </a>
            ))}
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} TidyTouch. All rights reserved.
          </span>
          <a href="/privacy">Privacy policy</a>
          <span>Made for a little more living.</span>
        </div>
      </footer>
      {business.whatsapp && (
        <a
          className="whatsapp"
          aria-label="Chat with TidyTouch on WhatsApp"
          href={`https://wa.me/${business.whatsapp.replace(/\D/g, "")}`}
        >
          <MessageCircle />
        </a>
      )}
    </>
  );
}
