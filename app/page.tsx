import { categories } from "@/data/businessCategories";

export default function Home() {
  return (
    <div className="category-stack">
      {categories.map((category) => (
        <section key={category.id} id={category.id} className="category-section">
          <div className="category-metadata">
            <h2 className="category-title">{category.name}</h2>
            <p className="category-description">{category.description}</p>
            <div className="tags">
              {category.examples.map((example) => (
                <span className="tag" key={`${category.id}-${example.name}`}>
                  {example.focus}
                </span>
              ))}
            </div>
          </div>
          <div className="category-grid" role="list">
            {category.examples.map((example) => (
              <article className="example-card" key={example.name} role="listitem">
                <div className="example-header">
                  <h3 className="example-name">{example.name}</h3>
                  <span className="example-badge">{example.focus}</span>
                </div>
                <p className="example-description">{example.description}</p>
                <div>
                  <p className="list-title">{example.uiConsiderations.title}</p>
                  <ul className="detail-list">
                    {example.uiConsiderations.items.map((item) => (
                      <li key={`${example.name}-ui-${item}`}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="list-title">{example.keyFlows.title}</p>
                  <ul className="detail-list">
                    {example.keyFlows.items.map((item) => (
                      <li key={`${example.name}-flow-${item}`}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="tags">
                  {example.highlights.map((highlight) => (
                    <span className="tag" key={`${example.name}-highlight-${highlight}`}>
                      {highlight}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
