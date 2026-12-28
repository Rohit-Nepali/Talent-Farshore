"use client";

import { useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { useAdminAction } from "@/hooks/useAdminAction";
import { avatarUrl } from "@/lib/admin/format";
import { PICTURE_TYPES, squarePicture } from "@/lib/admin/picture";
import { adminRequest } from "@/lib/admin/request";
import type { AdminSession } from "@/lib/admin/types";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { ConfirmAction } from "../ui/ConfirmAction";

interface PictureFormProps {
  user: AdminSession["user"];
  /** Whose picture it is, shown under it. */
  children: ReactNode;
}

export function PictureForm({ user, children }: PictureFormProps) {
  const { pending, error, run, clearError } = useAdminAction();
  const inputRef = useRef<HTMLInputElement>(null);
  /** The chosen picture as a data URL, until it is saved or cancelled. */
  const [preview, setPreview] = useState<string | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [fileError, setFileError] = useState("");
  const [notice, setNotice] = useState("");
  const saved = avatarUrl(user.id, user.avatarVersion);

  const choose = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    setNotice("");
    setFileError("");
    clearError();
    setPreparing(true);
    try {
      setPreview(await squarePicture(file));
      setNotice("This is a preview. Save it to use it.");
    } catch (cause) {
      setPreview(null);
      setFileError(cause instanceof Error ? cause.message : String(cause));
    }
    setPreparing(false);
    // So choosing the same file again still counts as a change.
    input.value = "";
  };
  const finish = (message: string) => {
    setPreview(null);
    setNotice(message);
  };
  const cancel = () => {
    clearError();
    finish("");
  };
  const save = (picture: string) => {
    setNotice("");
    run(() => adminRequest("PUT", "/profile/avatar", { image: picture.slice(picture.indexOf(",") + 1) }), () => finish("Your picture is saved."));
  };
  const remove = () => {
    setNotice("");
    run(() => adminRequest("DELETE", "/profile/avatar"), () => finish("Your picture is removed."));
  };
  const message = fileError || error;
  return (
    <section className="admin-panel admin-picture" aria-label="Your picture">
      <Avatar large name={user.name ?? user.email} src={preview ?? saved} />
      {children}
      <input ref={inputRef} type="file" accept={PICTURE_TYPES.join()} aria-label="Picture file" hidden onChange={choose} />
      <div className="admin-actions">
        {preview ? (
          <>
            <Button icon="check" label="Save picture" loading={pending} onClick={() => save(preview)} />
            <Button variant="secondary" icon="close" label="Cancel" disabled={pending} onClick={cancel} />
          </>
        ) : (
          <>
            <Button variant="secondary" icon="pencil" label={saved ? "Change picture" : "Choose picture"} loading={preparing} disabled={pending} onClick={() => inputRef.current?.click()} />
            {saved && (
              <ConfirmAction
                label="Remove picture"
                quiet
                labelIcon="trash"
                confirmLabel="Yes, remove picture"
                confirmIcon="trash"
                keepLabel="Keep picture"
                keepIcon="arrowLeft"
                pending={pending || preparing}
                onConfirm={remove}
              >
                Other admins will see your initial instead.
              </ConfirmAction>
            )}
          </>
        )}
      </div>
      {message && <p className="admin-error" role="alert">{message}</p>}
      <div>
        <p className="admin-notice" role="status">{notice}</p>
        <p className="muted">JPEG, PNG or WebP, up to 10 MB. The middle is used.</p>
      </div>
    </section>
  );
}
