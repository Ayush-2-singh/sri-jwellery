"use client";

import { useState } from "react";
import { deleteProduct } from "@/app/admin/(dashboard)/product-actions";

export function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const [pending, setPending] = useState(false);

  return (
    <button
      type="button"
      disabled={pending}
      onClick={async () => {
        if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
        setPending(true);
        await deleteProduct(id);
      }}
      className="text-[12px] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-sindoor disabled:opacity-50"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
