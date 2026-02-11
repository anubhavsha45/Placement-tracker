import { useState } from "react";
import Questions from "./Components/Question";

export default function App() {
  const [clicked, setClicked] = useState(false);

  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      {!clicked ? (
        <div
          className="card shadow p-4 text-center"
          style={{ maxWidth: "600px", width: "100%" }}
        >
          <h2 className="mb-3">Placement Tracker App</h2>

          <p className="text-muted">
            Stop making assumptions and answer our questions to check where you
            stand.
          </p>

          <button
            className="btn btn-primary mt-3"
            onClick={() => setClicked(true)}
          >
            Start Assessment
          </button>
        </div>
      ) : (
        <Questions />
      )}
    </div>
  );
}
