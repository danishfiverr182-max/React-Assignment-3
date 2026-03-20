import CardList from "./components/CardList";

function App() {
  return (
    <>
      <header className="app-header">
        <div className="logo">
          Course-<span>ela</span>
        </div>
        <p><b>React Assignment 3: Component Card System</b></p>
      </header>

      <section className="hero-banner">
        <h1>
          Explore Our <span className="spn" >Learning Catalog</span>
        </h1>
        <p>
          Browse top-rated courses handpicked for developers, designers, and
          data enthusiasts.
        </p>
      </section>

      <main>
        <CardList />
      </main>

      <footer className="app-footer">
        <b>© 2026 <span>Course-ela</span><b>:</b> Built with React by <span>Danish Khan</span></b> ⚛️
      </footer>
    </>
  );
}

export default App;