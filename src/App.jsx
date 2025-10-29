import { Routes, Route } from "react-router-dom";
import "./App.css";
import FetchRQ from "./Components/FetchRQ";
import FetchInd from "./Components/FetchInd";
import Home from "./Components/Home";
import InfiniteScroll from "./Components/InfiniteScroll";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rq" element={<FetchRQ />} />
        <Route path="/rq/:id" element={<FetchInd />} />
        <Route path="/infinte" element={<InfiniteScroll />} />
      </Routes>
    </>
  );
}

export default App;
