'use client';
import {useEffect, useRef, useState} from 'react';

type QA = {question: string; answer: string};

/** Întrebări frecvente ca o conversație: alegi o întrebare, răspunsul apare după „scrie...”. */
export default function FaqChat({items, pickLabel}: {items: QA[]; pickLabel: string}) {
  const [thread, setThread] = useState<number[]>([0]);
  const [typing, setTyping] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { box.current?.scrollTo({top: box.current.scrollHeight, behavior: 'smooth'}); }, [thread, typing]);
  const ask = (i: number) => {
    if (typing) return;
    setTyping(true);
    setThread(t => [...t.filter(x => x !== i), -1 - i]);
    window.setTimeout(() => { setThread(t => t.map(x => (x === -1 - i ? i : x))); setTyping(false); }, 650);
  };
  return <div className="st-chat">
    <div className="st-chat-box" ref={box} aria-live="polite">
      {thread.map(n => {
        const i = n < 0 ? -1 - n : n; const q = items[i]; if (!q) return null;
        return <div key={i} className="st-chat-pair">
          <p className="st-chat-q">{q.question}</p>
          {n < 0 ? <p className="st-chat-a st-chat-typing" aria-label="..."><i/><i/><i/></p> : <p className="st-chat-a">{q.answer}</p>}
        </div>;
      })}
    </div>
    <div className="st-chat-pick"><span>{pickLabel}</span><div>{items.map((q, i) => <button type="button" key={q.question} onClick={() => ask(i)} className={thread.includes(i) ? 'is-asked' : ''}>{q.question}</button>)}</div></div>
    <noscript>{items.map(q => <details key={q.question}><summary>{q.question}</summary><p>{q.answer}</p></details>)}</noscript>
  </div>;
}
