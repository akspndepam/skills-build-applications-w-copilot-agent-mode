import { BrowserRouter, Route, Routes } from 'react-router-dom';

function Home() {
  return (
    <div className="container py-5">
      <h1 className="display-5">OctoFit Tracker</h1>
      <p className="lead">A modern multi-tier tracker for fitness activities.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
