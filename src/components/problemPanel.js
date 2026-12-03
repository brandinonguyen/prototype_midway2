import { useState } from "react";
import css from "../styles/tutor.module.css";

export default function ProblemPanel(props) {
  const problem = props.problem;
  const [answer, setAnswer] = useState("");

  function submit() {
    if (answer !== "") {
      props.onCheck(answer);
    }
  }

  return (
    <section className={css.problemPanel}>
      <p className={css.topic}>{problem.title}</p>
      <p className={css.prompt}>{problem.prompt}</p>

      <div className={css.hintBar}>
        <span>
          Hints unlocked: {problem.hintsUsed} of {problem.hints.length}
        </span>
        <div className={css.hintSteps}>
          {problem.hints.map((h, index) => (
            <span key={index} className={index < problem.hintsUsed ? `${css.step} ${css.stepOn}` : css.step} />
          ))}
        </div>
      </div>

      <div className={css.howTo}>
        <strong>How it works</strong>
        <span>1. Tell the Virtual TA what you tried, even if it's wrong.</span>
        <span>2. Each real attempt unlocks the next hint.</span>
        <span>3. Check your answer when you think you have it.</span>
      </div>

      {problem.solved ? (
        <p className={css.solved}>Done! Pick the next problem from the list.</p>
      ) : problem.check === "open" ? (
        <div className={css.answerBox}>
          <span className={css.muted}>This is an open-ended step, so there's no single right answer.</span>
          <button className={css.primaryBtn} onClick={props.onMarkDone}>
            Mark step done
          </button>
        </div>
      ) : (
        <div className={css.answerBox}>
          <label htmlFor="answer">Your answer</label>
          <div className={css.answerRow}>
            <input id="answer" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type your answer" />
            <button className={css.primaryBtn} onClick={submit}>
              Check
            </button>
          </div>
          {props.feedback !== "" ? <p className={css.wrong}>{props.feedback}</p> : null}
        </div>
      )}
    </section>
  );
}
