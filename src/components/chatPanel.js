import { useState } from "react";
import css from "../styles/tutor.module.css";

export default function ChatPanel(props) {
  const [text, setText] = useState("");

  function send() {
    if (text !== "") {
      props.onSend(text);
      setText("");
    }
  }

  return (
    <section className={css.chat}>
      <div className={css.chatHead}>
        <span className={css.taIcon}>TA</span>
        <div>
          <strong>Virtual TA</strong>
          <span className={css.chatSub}>Guides you with hints. Never gives the answer.</span>
        </div>
      </div>

      <div className={css.messages}>
        {props.messages.map((m, index) => (
          <div
            key={index}
            className={`${css.bubble} ${m.from === "ta" ? css.ta : css.student} ${
              m.tone === "good" ? css.good : m.tone === "warn" ? css.warn : ""
            }`}
          >
            {m.label !== undefined ? <strong className={css.hintLabel}>{m.label}: </strong> : null}
            {m.text}
          </div>
        ))}
      </div>

      <div className={css.composer}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={props.solved ? "Solved! Ask a follow-up if you like" : "Describe what you tried…"}
        />
        <button className={css.primaryBtn} onClick={send}>
          Send
        </button>
      </div>
    </section>
  );
}
