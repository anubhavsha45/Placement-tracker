import { useState } from "react";
import { questions } from "../data/data";

export default function Questions() {
  const [step, setStep] = useState(0);

  if (step >= questions.length) {
    return (
      <div className="card p-4 shadow text-center">
        <h2>Assessment Completed ✅</h2>
      </div>
    );
  }

  return (
    <div className="card p-4 shadow text-center" style={{ maxWidth: "500px" }}>
      <h5 className="mb-3">
        Question {step + 1} / {questions.length}
      </h5>

      <Question q={questions[step]} />

      <div className="d-flex justify-content-between mt-3">
        <button
          className="btn btn-secondary"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
        >
          Previous
        </button>

        <button className="btn btn-primary" onClick={() => setStep(step + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

function Question({ q }) {
  return <h4>{q.question}</h4>;
}
