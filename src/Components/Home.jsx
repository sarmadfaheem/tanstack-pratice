import { Link } from "react-router-dom";
import "../Components/Home.css";

function Home() {
  return (
    <>
      <title>TanStack</title>
      <nav className="nav-header">
        <div>
          <Link to="/">TanStack</Link>
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/rq">FetchRQ</Link>
          <Link to="/rq/:id">FetchInd</Link>
          <Link to="/infinte">Infinite Scroll</Link>
        </div>
      </nav>
      <div>
        <h1>Welcome to my TanStack Practice</h1>
      </div>
    </>
  );
}

export default Home;
