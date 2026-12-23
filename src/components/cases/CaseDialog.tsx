import type { Ref } from "react";

interface CaseDialogProps { ref: Ref<HTMLDialogElement>; title: string; text: string }

export function CaseDialog({ ref, title, text }: CaseDialogProps) {
  return (
    <dialog ref={ref} className="case-dialog" aria-labelledby="case-dialog-title">
      <h2 id="case-dialog-title">{title}</h2>
      <p>{text}</p>
      {/* <p className="case-todo">Full story to be added: the problem, what was built and the outcome.</p> */}
      <form method="dialog">
        <button className="btn">Close</button>
      </form>
    </dialog>
  );
}
