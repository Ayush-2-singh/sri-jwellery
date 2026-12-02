"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { saveProduct, type SaveState } from "@/app/admin/(dashboard)/product-actions";
import { KARATS, MAKING_TYPES, OCCASIONS, slugify } from "@/lib/admin/product-input";
import { categories } from "@/lib/data";
import { makingLabel, priceBreakup, rupees, type Karat, type MakingCharge } from "@/lib/gold-rate";

export type ProductFormValues = {
  id?: string;
  slug: string;
  name: string;
  category: string;
  karat: string;
  metal: string;
  netWeight: number;
  grossWeight: number;
  stoneName: string | null;
  stoneCount: number | null;
  stoneValue: number | null;
  makingType: string;
  makingValue: number;
  imageUrl: string;
  alt: string;
  story: string;
  occasions: string[];
  pieces: number;
  status: string;
};

const blank: ProductFormValues = {
  slug: "",
  name: "",
  category: categories[0].slug,
  karat: "22K",
  metal: "22K yellow gold",
  netWeight: 0,
  grossWeight: 0,
  stoneName: null,
  stoneCount: null,
  stoneValue: null,
  makingType: "per-gram",
  makingValue: 0,
  imageUrl: "",
  alt: "",
  story: "",
  occasions: ["Wedding"],
  pieces: 1,
  status: "published",
};

export function ProductForm({ product }: { product?: ProductFormValues }) {
  const initial = product ?? blank;
  const [state, formAction, pending] = useActionState<SaveState, FormData>(saveProduct, {});

  const [name, setName] = useState(initial.name);
  const [slug, setSlug] = useState(initial.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.slug));
  const [karat, setKarat] = useState(initial.karat);
  const [netWeight, setNetWeight] = useState(String(initial.netWeight || ""));
  const [makingType, setMakingType] = useState(initial.makingType);
  const [makingValue, setMakingValue] = useState(String(initial.makingValue || ""));
  const [stoneValue, setStoneValue] = useState(String(initial.stoneValue ?? ""));
  const [hasStones, setHasStones] = useState(Boolean(initial.stoneName));
  const [imageUrl, setImageUrl] = useState(initial.imageUrl);

  const errors = state.errors;

  const breakup = priceBreakup({
    karat: (KARATS.includes(karat as Karat) ? karat : "22K") as Karat,
    netWeight: Number(netWeight) || 0,
    stoneValue: hasStones ? Number(stoneValue) || 0 : 0,
    making: {
      type: MAKING_TYPES.includes(makingType as MakingCharge["type"])
        ? (makingType as MakingCharge["type"])
        : "per-gram",
      value: Number(makingValue) || 0,
    } as MakingCharge,
  });

  return (
    <form action={formAction} className="grid gap-8 lg:grid-cols-[1fr_290px] lg:items-start">
      {product?.id && <input type="hidden" name="id" value={product.id} />}
      <input type="hidden" name="imageUrl" value={imageUrl} />

      <div className="space-y-8">
        {/* ——— The piece ——— */}
        <Section title="The piece">
          <Field label="Name" error={errors?.name}>
            <input
              name="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              required
              className={inputClass}
            />
          </Field>

          <Field label="URL" hint="Lowercase, hyphens. Changing this breaks old links." error={errors?.slug}>
            <input
              name="slug"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(slugify(e.target.value));
              }}
              required
              className={inputClass}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Shelf" error={errors?.category}>
              <select name="category" defaultValue={initial.category} className={inputClass}>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Status" error={errors?.status}>
              <select name="status" defaultValue={initial.status} className={inputClass}>
                <option value="published">Published — visible on the site</option>
                <option value="draft">Draft — hidden</option>
              </select>
            </Field>
          </div>

          <Field label="Story" hint="Two or three sentences, in the shop's voice." error={errors?.story}>
            <textarea
              name="story"
              defaultValue={initial.story}
              rows={4}
              className={inputClass}
            />
          </Field>

          <Field label="Occasions" error={errors?.occasions}>
            <div className="flex flex-wrap gap-3 pt-1">
              {OCCASIONS.map((occasion) => (
                <label key={occasion} className="flex items-center gap-2 text-[13px] text-ink/80">
                  <input
                    type="checkbox"
                    name="occasions"
                    value={occasion}
                    defaultChecked={initial.occasions.includes(occasion)}
                    className="size-4 accent-[#0e3b3a]"
                  />
                  {occasion}
                </label>
              ))}
            </div>
          </Field>
        </Section>

        {/* ——— The gold ——— */}
        <Section title="The gold">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Karat" error={errors?.karat}>
              <select
                name="karat"
                value={karat}
                onChange={(e) => setKarat(e.target.value)}
                className={inputClass}
              >
                {KARATS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Metal" hint="Printed on the page." error={errors?.metal}>
              <input name="metal" defaultValue={initial.metal} className={inputClass} />
            </Field>

            <Field label="Net weight (g)" error={errors?.netWeight}>
              <input
                name="netWeight"
                type="number"
                step="0.01"
                min="0"
                value={netWeight}
                onChange={(e) => setNetWeight(e.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label="Gross weight (g)" error={errors?.grossWeight}>
              <input
                name="grossWeight"
                type="number"
                step="0.01"
                min="0"
                defaultValue={initial.grossWeight || ""}
                className={inputClass}
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Making charge" error={errors?.makingType}>
              <select
                name="makingType"
                value={makingType}
                onChange={(e) => setMakingType(e.target.value)}
                className={inputClass}
              >
                <option value="per-gram">Per gram</option>
                <option value="percent">Percent of metal value</option>
                <option value="flat">Flat amount</option>
              </select>
            </Field>

            <Field label="Making value" error={errors?.makingValue}>
              <input
                name="makingValue"
                type="number"
                step="0.01"
                min="0"
                value={makingValue}
                onChange={(e) => setMakingValue(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
        </Section>

        {/* ——— Stones ——— */}
        <Section title="Stones">
          <label className="flex items-center gap-2 text-[13px] text-ink/80">
            <input
              type="checkbox"
              name="hasStones"
              checked={hasStones}
              onChange={(e) => setHasStones(e.target.checked)}
              className="size-4 accent-[#0e3b3a]"
            />
            This piece has stones
          </label>

          {hasStones && (
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <Field label="Stone" error={errors?.stoneName}>
                <input
                  name="stoneName"
                  defaultValue={initial.stoneName ?? ""}
                  placeholder="Natural diamond, VVS-SI"
                  className={inputClass}
                />
              </Field>
              <Field label="Count" error={errors?.stoneCount}>
                <input
                  name="stoneCount"
                  type="number"
                  min="1"
                  defaultValue={initial.stoneCount ?? ""}
                  className={inputClass}
                />
              </Field>
              <Field label="Value (₹)" error={errors?.stoneValue}>
                <input
                  name="stoneValue"
                  type="number"
                  step="1"
                  min="0"
                  value={stoneValue}
                  onChange={(e) => setStoneValue(e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          )}
        </Section>

        {/* ——— Photo ——— */}
        <Section title="The photo">
          <div className="flex flex-wrap items-start gap-5">
            <div className="relative size-28 overflow-hidden rounded-card border border-line bg-[#f3ece0]">
              {imageUrl ? (
                <Image src={imageUrl} alt="" fill sizes="112px" className="object-cover" />
              ) : (
                <span className="grid h-full place-items-center text-[11px] text-muted">No photo</span>
              )}
            </div>
            <div className="min-w-[220px] flex-1">
              <Uploader onUploaded={setImageUrl} hasImage={Boolean(imageUrl)} />
              {errors?.imageUrl && <ErrorText>{errors.imageUrl}</ErrorText>}
            </div>
          </div>

          <Field
            label="Photo description"
            hint="What a blind customer should know. Required."
            error={errors?.alt}
          >
            <input name="alt" defaultValue={initial.alt} className={inputClass} />
          </Field>
        </Section>

        {/* ——— The shelf ——— */}
        <Section title="The shelf">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Pieces in stock" hint="0 shows “made to order”." error={errors?.pieces}>
              <input
                name="pieces"
                type="number"
                min="0"
                step="1"
                defaultValue={initial.pieces}
                className={inputClass}
              />
            </Field>
          </div>
        </Section>

        {state.message && (
          <p role="alert" className="text-[13px] text-sindoor">
            {state.message}
          </p>
        )}
      </div>

      {/* ——— Live price ——— */}
      <aside className="lg:sticky lg:top-24">
        <div className="rounded-card border border-line bg-white/70 p-5">
          <p className="eyebrow text-gold">Live price</p>
          <p className="tabular mt-3 font-display text-3xl text-teal-900">{rupees(breakup.total)}</p>
          <p className="mt-1 text-[11px] text-muted">Including 3% GST</p>

          <dl className="mt-5 space-y-2 border-t border-line pt-4 text-[12px]">
            <Row label={`Metal · ${breakup.ratePerGram}/g`} value={rupees(breakup.metalValue)} />
            <Row label="Making" value={rupees(breakup.making)} />
            {breakup.stoneValue > 0 && <Row label="Stones" value={rupees(breakup.stoneValue)} />}
            <Row label="GST" value={rupees(breakup.gst)} />
          </dl>

          <p className="mt-4 text-[11px] leading-relaxed text-muted">
            {Number(netWeight) > 0
              ? `${Number(netWeight).toFixed(2)} g net · ${makingLabel({
                  type: makingType as MakingCharge["type"],
                  value: Number(makingValue) || 0,
                } as MakingCharge)}`
              : "Enter a net weight to see the price."}
          </p>
        </div>

        <div className="mt-4 space-y-2">
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-card bg-teal-900 px-5 py-3.5 text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700 disabled:opacity-60"
          >
            {pending ? "Saving…" : product ? "Save changes" : "Add to the shelf"}
          </button>
          <Link
            href="/admin"
            className="block rounded-card border border-line px-5 py-3 text-center text-[12px] text-muted transition-colors hover:border-teal-900 hover:text-teal-900"
          >
            Cancel
          </Link>
        </div>
      </aside>
    </form>
  );
}

const inputClass =
  "mt-2 w-full rounded-card border border-line bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-teal-900";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-card border border-line bg-white/60 p-5 md:p-6">
      <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[12px] font-medium text-ink/75">{label}</span>
      {children}
      {hint && !error && <span className="mt-1.5 block text-[11px] text-muted">{hint}</span>}
      {error && <ErrorText>{error}</ErrorText>}
    </label>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return (
    <span role="alert" className="mt-1.5 block text-[11px] text-sindoor">
      {children}
    </span>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="tabular text-ink/80">{value}</dd>
    </div>
  );
}

function Uploader({
  onUploaded,
  hasImage,
}: {
  onUploaded: (url: string) => void;
  hasImage: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function upload(file: File) {
    setStatus("uploading");
    setMessage("");

    const body = new FormData();
    body.append("file", file);

    try {
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        setStatus("error");
        setMessage(data.error ?? "Upload failed.");
        return;
      }

      onUploaded(data.url);
      setStatus("idle");
    } catch {
      setStatus("error");
      setMessage("Network error. Try again.");
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void upload(file);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={status === "uploading"}
        className="rounded-card border border-teal-900/25 px-4 py-2.5 text-[12px] text-teal-900 transition-colors hover:border-teal-900 disabled:opacity-60"
      >
        {status === "uploading" ? "Uploading…" : hasImage ? "Replace photo" : "Upload photo"}
      </button>
      <p className="mt-2 text-[11px] text-muted">JPG, PNG, WebP or AVIF · up to 8 MB</p>
      {status === "error" && <ErrorText>{message}</ErrorText>}
    </div>
  );
}
