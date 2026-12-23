import { useEffect, useMemo, useState } from "react";
import {
  demoSites,
  formatPrice,
  getSignatureDishes,
  type DemoSiteData,
  type MenuItem,
} from "../data/demos";

type BagLine = MenuItem & { qty: number };

function tomorrowValue() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

const timeSlots = ["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM"];

function MenuDish({
  item,
  action,
  addLabel = "Add",
  reserveLabel = "Reserve",
  onAdd,
  onReserve,
}: {
  item: MenuItem;
  action: DemoSiteData["action"];
  addLabel?: string;
  reserveLabel?: string;
  onAdd: () => void;
  onReserve: () => void;
}) {
  return (
    <article className={`demo-dish ${item.image ? "has-photo" : ""}`}>
      {item.image && <img src={item.image} alt={item.imageAlt ?? item.name} />}
      <div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        {item.tags && (
          <p className="demo-tags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </p>
        )}
      </div>
      <div className="demo-dish-buy">
        <strong>{formatPrice(item.price)}</strong>
        {action === "bag" ? (
          <button type="button" onClick={onAdd}>
            {addLabel}
          </button>
        ) : (
          <button type="button" onClick={onReserve}>
            {reserveLabel}
          </button>
        )}
      </div>
    </article>
  );
}

export function DemoSite({ site }: { site: DemoSiteData }) {
  const index = demoSites.findIndex((item) => item.id === site.id);
  const previous = demoSites[(index - 1 + demoSites.length) % demoSites.length];
  const next = demoSites[(index + 1) % demoSites.length];
  const [categoryId, setCategoryId] = useState(site.categories[0].id);
  const [bag, setBag] = useState<BagLine[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [orderNote, setOrderNote] = useState("");
  const [partySize, setPartySize] = useState("2");
  const [date, setDate] = useState(tomorrowValue);
  const [time, setTime] = useState(timeSlots[2]);
  const [reservationNote, setReservationNote] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuFilter, setMenuFilter] = useState("all");

  const category = site.categories.find((item) => item.id === categoryId) ?? site.categories[0];
  const bagCount = bag.reduce((sum, line) => sum + line.qty, 0);
  const bagTotal = useMemo(
    () => bag.reduce((sum, line) => sum + line.price * line.qty, 0),
    [bag],
  );

  useEffect(() => {
    setCategoryId(site.categories[0].id);
    setBag([]);
    setBagOpen(false);
    setOrderNote("");
    setReservationNote("");
    setMenuOpen(false);
    setMenuFilter("all");
    setPartySize("2");
    setDate(tomorrowValue());
    setTime(timeSlots[2]);
    window.scrollTo(0, 0);
    document.title = `${site.name} · ${site.neighborhood}`;
    return () => {
      document.title = "Gary Visionary — Restaurant Web Design in Mesa and the East Valley";
    };
  }, [site]);

  useEffect(() => {
    if (!menuOpen && !bagOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (bagOpen) setBagOpen(false);
      else setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, bagOpen]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openMenu = () => {
    setMenuFilter("all");
    setMenuOpen(true);
  };

  const reserveFromMenu = () => {
    setMenuOpen(false);
    window.setTimeout(() => scrollToSection("demo-reserve"), 40);
  };

  const menuCategories =
    menuFilter === "all" ? site.categories : site.categories.filter((item) => item.id === menuFilter);
  const signatures = getSignatureDishes(site);

  const addItem = (item: MenuItem) => {
    setOrderNote("");
    setBag((current) => {
      const existing = current.find((line) => line.id === item.id);
      if (existing) {
        return current.map((line) => (line.id === item.id ? { ...line, qty: line.qty + 1 } : line));
      }
      return [...current, { ...item, qty: 1 }];
    });
  };

  const changeQty = (id: string, delta: number) => {
    setBag((current) =>
      current
        .map((line) => (line.id === id ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0),
    );
  };

  const placeOrder = () => {
    if (bag.length === 0) return;
    setOrderNote(
      `Demo pickup confirmed for ${site.shortName}. ${bagCount} item${bagCount === 1 ? "" : "s"} · ${formatPrice(bagTotal)}. This is a concept demo, so no order was placed.`,
    );
    setBag([]);
  };

  const confirmReservation = () => {
    setReservationNote(
      `Demo table held for ${partySize} on ${date} at ${time}. This is a concept demo, so no reservation was placed.`,
    );
  };

  return (
    <div className={`demo demo-${site.theme}`}>
      <header className="demo-bar">
        <a className="demo-back" href="#examples">
          ← Back to Portfolio
        </a>
        <p className="demo-badge">
          {site.name} · {site.neighborhood}
        </p>
        <div className="demo-switch">
          <a href={`#demo/${previous.id}`} aria-label={`Previous demo, ${previous.name}`}>
            ←
          </a>
          <a href={`#demo/${next.id}`} aria-label={`Next demo, ${next.name}`}>
            →
          </a>
        </div>
        <a className="demo-cta" href="#contact">
          Want a Site Like This?
        </a>
      </header>

      <section className="demo-hero">
        <div className="demo-hero-copy">
          <p className="demo-kicker">{site.eyebrow}</p>
          <h1>{site.headline}</h1>
          <p>{site.lede}</p>
          <div className="demo-hero-actions">
            {site.action === "bag" ? (
              <button className="demo-btn" type="button" onClick={() => setBagOpen(true)}>
                {site.actionLabel}
                {bagCount > 0 ? ` · ${bagCount}` : ""}
              </button>
            ) : (
              <button className="demo-btn" type="button" onClick={() => scrollToSection("demo-reserve")}>
                {site.actionLabel}
              </button>
            )}
            <button className="demo-btn demo-btn-ghost" type="button" onClick={openMenu}>
              View Menu
            </button>
          </div>
        </div>
        <figure className="demo-hero-media">
          <img src={site.image} alt={site.imageAlt} />
          <figcaption>Concept homepage</figcaption>
        </figure>
      </section>

      <section className="demo-signatures" id="demo-signatures">
        <div className="demo-section-head">
          <p className="demo-kicker">Signature dishes</p>
          <h2>From the kitchen.</h2>
        </div>
        <div className="demo-signature-grid">
          {signatures.map((item) => (
            <article key={item.id} className="demo-signature-card">
              <img src={item.image} alt={item.imageAlt ?? item.name} />
              <div className="demo-signature-copy">
                <div className="demo-signature-title">
                  <h3>{item.name}</h3>
                  <span className="demo-price-badge">{formatPrice(item.price)}</span>
                </div>
                <p>{item.description}</p>
                {site.action === "bag" ? (
                  <button className="demo-btn" type="button" onClick={() => addItem(item)}>
                    + Add
                  </button>
                ) : (
                  <button className="demo-btn" type="button" onClick={reserveFromMenu}>
                    Reserve
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <nav className="demo-local-nav" aria-label={`${site.name} sections`}>
        <button type="button" onClick={() => scrollToSection("demo-signatures")}>
          Dishes
        </button>
        <button type="button" onClick={openMenu}>
          Menu
        </button>
        <button type="button" onClick={() => scrollToSection("demo-story")}>
          Story
        </button>
        <button type="button" onClick={() => scrollToSection("demo-visit")}>
          Hours
        </button>
        <button type="button" onClick={() => scrollToSection("demo-visit")}>
          Location
        </button>
      </nav>

      <section className="demo-menu" id="demo-menu">
        <div className="demo-section-head">
          <p className="demo-kicker">Menu</p>
          <h2>Order from the board.</h2>
        </div>
        <div className="demo-tabs" role="tablist" aria-label={`${site.name} menu categories`}>
          {site.categories.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={category.id === item.id}
              className={category.id === item.id ? "is-active" : ""}
              onClick={() => setCategoryId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="demo-menu-grid" role="tabpanel">
          {category.items.map((item) => (
            <MenuDish
              key={item.id}
              item={item}
              action={site.action}
              onAdd={() => addItem(item)}
              onReserve={reserveFromMenu}
            />
          ))}
        </div>
      </section>

      {site.action === "reserve" && (
        <section className="demo-reserve" id="demo-reserve">
          <div className="demo-section-head">
            <p className="demo-kicker">Patio & dining room</p>
            <h2>Reserve a table.</h2>
          </div>
          <form
            className="demo-reserve-form"
            onSubmit={(event) => {
              event.preventDefault();
              confirmReservation();
            }}
          >
            <label>
              Party size
              <select value={partySize} onChange={(event) => setPartySize(event.target.value)}>
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Date
              <input
                type="date"
                value={date}
                min={tomorrowValue()}
                onChange={(event) => setDate(event.target.value)}
                required
              />
            </label>
            <label>
              Time
              <select value={time} onChange={(event) => setTime(event.target.value)}>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
            <button className="demo-btn" type="submit">
              Confirm demo reservation
            </button>
          </form>
          {reservationNote && (
            <p className="demo-confirm" role="status">
              {reservationNote}
            </p>
          )}
        </section>
      )}

      {site.catering && (
        <section className="demo-catering">
          <p className="demo-kicker">Catering</p>
          <h2>{site.catering.title}</h2>
          <p>{site.catering.copy}</p>
        </section>
      )}

      <section className="demo-story" id="demo-story">
        <div>
          <p className="demo-kicker">The room</p>
          <h2>{site.storyTitle}</h2>
          <p>{site.story}</p>
        </div>
        <ul>
          {site.atmosphere.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="demo-visit" id="demo-visit">
        <div>
          <p className="demo-kicker">Visit</p>
          <h2>{site.neighborhood}</h2>
          <p>{site.address}</p>
          <p>{site.phone}</p>
        </div>
        <div>
          <p className="demo-kicker">Hours</p>
          {site.hours.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>

      <footer className="demo-footer">
        <p>
          {site.name} · {site.neighborhood}
        </p>
      </footer>

      {menuOpen && (
        <div className="demo-menu-backdrop" onClick={() => setMenuOpen(false)}>
          <div
            className="demo-menu-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-menu-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="demo-menu-modal-bar">
              <div>
                <p className="demo-kicker">Full menu</p>
                <h2 id="demo-menu-title">{site.name}</h2>
              </div>
              <button type="button" className="demo-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                ×
              </button>
            </div>
            <div className="demo-tabs" role="tablist" aria-label="Full menu categories">
              <button
                type="button"
                className={menuFilter === "all" ? "is-active" : ""}
                aria-pressed={menuFilter === "all"}
                onClick={() => setMenuFilter("all")}
              >
                All
              </button>
              {site.categories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={menuFilter === item.id ? "is-active" : ""}
                  aria-pressed={menuFilter === item.id}
                  onClick={() => setMenuFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="demo-menu-modal-body">
              {menuCategories.map((group) => (
                <section key={group.id} className="demo-menu-group">
                  <h3>{group.label}</h3>
                  {group.items.map((item) => (
                    <MenuDish
                      key={item.id}
                      item={item}
                      action={site.action}
                      addLabel="+ Add"
                      reserveLabel="Reserve a Table"
                      onAdd={() => addItem(item)}
                      onReserve={reserveFromMenu}
                    />
                  ))}
                </section>
              ))}
            </div>
            {site.action === "reserve" && (
              <button className="demo-btn demo-menu-reserve" type="button" onClick={reserveFromMenu}>
                Reserve a Table
              </button>
            )}
          </div>
        </div>
      )}

      {site.action === "bag" && bagOpen && (
        <div className="demo-bag-backdrop" onClick={() => setBagOpen(false)}>
          <aside
            className="demo-bag"
            role="dialog"
            aria-modal="true"
            aria-label={site.bagTitle}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="demo-bag-head">
              <h2>{site.bagTitle}</h2>
              <button type="button" onClick={() => setBagOpen(false)}>
                Close
              </button>
            </div>
            {bag.length === 0 ? (
              <p>Your bag is empty. Add something from the menu.</p>
            ) : (
              <ul>
                {bag.map((line) => (
                  <li key={line.id}>
                    <div>
                      <strong>{line.name}</strong>
                      <span>{formatPrice(line.price)}</span>
                    </div>
                    <div className="demo-qty">
                      <button type="button" onClick={() => changeQty(line.id, -1)} aria-label={`Remove one ${line.name}`}>
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button type="button" onClick={() => changeQty(line.id, 1)} aria-label={`Add one ${line.name}`}>
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <p className="demo-bag-total">Total {formatPrice(bagTotal)}</p>
            <button className="demo-btn" type="button" onClick={placeOrder} disabled={bag.length === 0}>
              Place demo pickup order
            </button>
            {orderNote && (
              <p className="demo-confirm" role="status">
                {orderNote}
              </p>
            )}
          </aside>
        </div>
      )}

      {site.action === "bag" && bagCount > 0 && !bagOpen && (
        <button className="demo-bag-fab" type="button" onClick={() => setBagOpen(true)}>
          {site.bagTitle} · {bagCount}
        </button>
      )}

      {site.action === "bag" && orderNote && !bagOpen && (
        <p className="demo-toast" role="status">
          {orderNote}
        </p>
      )}
    </div>
  );
}
