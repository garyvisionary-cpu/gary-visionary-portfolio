import { useMemo, useState } from "react";
import { formatPrice, getDemoSite, getSignatureDishes } from "../data/demos";
import { cuisineFilters, examples, type RestaurantExample } from "../data/examples";
import { Reveal } from "./Reveal";

function ExampleCard({
  example,
  featured = false,
}: {
  example: RestaurantExample;
  featured?: boolean;
}) {
  const site = getDemoSite(example.id);
  const dishes = site ? getSignatureDishes(site) : [];

  return (
    <a
      className={`example-card ${featured ? "is-featured" : ""}`}
      href={`#demo/${example.id}`}
      aria-label={`Explore the ${example.name} demo site`}
    >
      <img src={example.image} alt="" />
      {dishes.length > 0 && (
        <span className="example-dishes">
          {dishes.map((dish) => (
            <span className="example-dish" key={dish.id}>
              <img src={dish.image} alt="" />
              <span className="example-dish-name">{dish.name}</span>
              <span className="example-dish-price">{formatPrice(dish.price)}</span>
            </span>
          ))}
        </span>
      )}
      <span className="example-copy">
        <span className="example-meta">
          <span className="example-cuisine">{example.cuisine}</span>
          <span className="example-place">{example.neighborhood}</span>
        </span>
        <strong>{example.name}</strong>
        <span className="example-summary">{example.summary}</span>
        <span className="example-open">Explore Demo Site →</span>
      </span>
    </a>
  );
}

export function Examples() {
  const [filter, setFilter] = useState<(typeof cuisineFilters)[number]>("All");

  const visible = useMemo(
    () => (filter === "All" ? examples : examples.filter((example) => example.cuisine === filter)),
    [filter],
  );

  const featured = visible[0];
  const rest = visible.slice(1);

  return (
    <section className="examples" id="examples">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">EAST VALLEY RESTAURANT WEBSITE EXAMPLES</p>
          <h2 className="section-title">
            Five restaurant websites across Mesa, Scottsdale, Gilbert, Queen Creek, and Chandler.
          </h2>
          <p className="section-lede">
            Open a card to walk through the full demo site in Mesa, Scottsdale, Gilbert, Queen Creek,
            or Chandler, with its menu, ordering or reservation flow, and neighborhood details.
          </p>
        </Reveal>

        <div className="cuisine-filters" role="group" aria-label="Filter examples by cuisine">
          {cuisineFilters.map((cuisine) => (
            <button
              key={cuisine}
              type="button"
              className={filter === cuisine ? "is-active" : ""}
              aria-pressed={filter === cuisine}
              onClick={() => setFilter(cuisine)}
            >
              {cuisine}
            </button>
          ))}
        </div>

        {featured && (
          <div className={`example-layout ${rest.length === 0 ? "is-single" : ""}`}>
            <Reveal key={featured.id}>
              <ExampleCard example={featured} featured />
            </Reveal>
            {rest.length > 0 && (
              <div className="example-grid">
                {rest.map((example, index) => (
                  <Reveal key={example.id} delay={index * 60}>
                    <ExampleCard example={example} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
