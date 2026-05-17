const products = [
  { id: "prd-001", name: "Wireless Mouse", price: "$29.99" },
  { id: "prd-002", name: "Mechanical Keyboard", price: "$79.99" },
  { id: "prd-003", name: "USB-C Hub", price: "$49.99" }
];

function App() {
  const productApi = import.meta.env.VITE_PRODUCT_SERVICE_URL ?? "http://localhost:3000";
  const orderApi = import.meta.env.VITE_ORDER_SERVICE_URL ?? "http://localhost:3001";

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">ShopLite Demo Platform</p>
        <h1>Frontend for the ShopLite microservice demo.</h1>
        <p className="lede">
          This UI is intentionally small. Its job is to showcase a frontend deployment
          behind the same GitOps, Helm, and Argo CD flow as the backend services.
        </p>
      </section>

      <section className="panel">
        <h2>Service endpoints</h2>
        <div className="service-grid">
          <article>
            <span>Product API</span>
            <code>{productApi}</code>
          </article>
          <article>
            <span>Order API</span>
            <code>{orderApi}</code>
          </article>
        </div>
      </section>

      <section className="panel">
        <h2>Featured products</h2>
        <div className="card-grid">
          {products.map((product) => (
            <article className="card" key={product.id}>
              <p className="card-id">{product.id}</p>
              <h3>{product.name}</h3>
              <p>{product.price}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
