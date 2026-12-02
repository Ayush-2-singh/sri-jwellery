"use server";

import { eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db/client";
import { products } from "@/lib/db/schema";
import { parseProductForm } from "@/lib/admin/product-input";

export type SaveState = { errors?: Record<string, string>; message?: string };

function isUniqueViolation(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505";
}

export async function saveProduct(_previous: SaveState, form: FormData): Promise<SaveState> {
  await requireAdmin();

  const parsed = parseProductForm(form);
  if (!parsed.ok) return { errors: parsed.errors };

  const id = String(form.get("id") ?? "").trim();
  const values = { ...parsed.data, updatedAt: new Date() };

  try {
    if (id) {
      await db.update(products).set(values).where(eq(products.id, id));
    } else {
      await db.insert(products).values(values);
    }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { errors: { slug: "Another piece already uses that URL." } };
    }
    console.error("saveProduct failed", error);
    return { message: "Could not save. The database rejected the row." };
  }

  // updateTag, not revalidateTag: a server action must see its own write.
  updateTag("products");
  revalidatePath("/");
  revalidatePath("/collections");
  revalidatePath(`/collections/${values.category}`);
  revalidatePath(`/product/${values.slug}`);

  redirect("/admin?saved=1");
}

export async function deleteProduct(id: string): Promise<void> {
  await requireAdmin();
  await db.delete(products).where(eq(products.id, id));

  updateTag("products");
  revalidatePath("/");
  revalidatePath("/collections");

  redirect("/admin?deleted=1");
}
