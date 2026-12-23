import { Suspense } from "react";
import { ApplyForm } from "./ApplyForm";
import { ApplyFormPrefilled } from "./ApplyFormPrefilled";
import { ApplyIntro } from "./ApplyIntro";

export function Apply() {
  return (
    <section id="apply">
      <div className="wrap form-layout">
        <ApplyIntro />
        <Suspense fallback={<ApplyForm />}>
          <ApplyFormPrefilled />
        </Suspense>
      </div>
    </section>
  );
}
