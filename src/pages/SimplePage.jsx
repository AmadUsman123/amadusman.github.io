function SimplePage({ title, description, children }) {
  return (
    <section className="simple-page">
      <div className="simple-page-content">
        <p className="page-label">RAFTAR+</p>
        <h1>{title}</h1>
        <p>{description}</p>

        {children}
      </div>
    </section>
  );
}

export default SimplePage;