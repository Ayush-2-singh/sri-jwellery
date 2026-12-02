import { categories, type CategorySlug } from "../data";
import type { Karat } from "../gold-rate";

export const KARATS: Karat[] = ["24K", "22K", "18K"];
export const MAKING_TYPES = ["per-gram", "percent", "flat"] as const;
export const OCCASIONS = ["Wedding", "Festive", "Everyday", "Gifting"] as const;
export const STATUSES = ["draft", "published"] as const;

export type MakingType = (typeof MAKING_TYPES)[number];
export type ProductStatus = (typeof STATUSES)[number];

export type ProductInput = {
  slug: string;
  name: string;
  category: CategorySlug;
  karat: Karat;
  metal: string;
  netWeight: number;
  grossWeight: number;
  stoneName: string | null;
  stoneCount: number | null;
  stoneValue: number | null;
  makingType: MakingType;
  makingValue: number;
  imageUrl: string;
  alt: string;
  story: string;
  occasions: string[];
  pieces: number;
  status: ProductStatus;
};

export type ParseResult =
  | { ok: true; data: ProductInput }
  | { ok: false; errors: Record<string, string> };

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

function text(form: FormData, key: string): string {
  return String(form.get(key) ?? "").trim();
}

function num(form: FormData, key: string): number {
  const raw = text(form, key).replace(/,/g, "");
  return raw === "" ? Number.NaN : Number(raw);
}

/**
 * Turns a submitted form into a row or into field errors.
 *
 * Everything the product page will render is required here — the page has no
 * placeholder path, so a missing alt text or story is a validation failure, not
 * an empty space on the site.
 */
export function parseProductForm(form: FormData): ParseResult {
  const errors: Record<string, string> = {};

  const name = text(form, "name");
  if (name.length < 2) errors.name = "Give the piece a name.";
  if (name.length > 120) errors.name = "Keep the name under 120 characters.";

  const slugRaw = text(form, "slug");
  const slug = slugify(slugRaw || name);
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) {
    errors.slug = "URL can use lowercase letters, numbers and hyphens only.";
  }

  const categoryRaw = text(form, "category");
  const category = categories.find((c) => c.slug === categoryRaw)?.slug;
  if (!category) errors.category = "Pick a shelf.";

  const karatRaw = text(form, "karat");
  const karat = KARATS.find((k) => k === karatRaw);
  if (!karat) errors.karat = "Pick 24K, 22K or 18K.";

  const metal = text(form, "metal");
  if (metal.length < 3) errors.metal = "Describe the metal, e.g. \"22K yellow gold\".";

  const netWeight = num(form, "netWeight");
  if (!Number.isFinite(netWeight) || netWeight <= 0) {
    errors.netWeight = "Net weight must be greater than 0 g.";
  } else if (netWeight > 1000) {
    errors.netWeight = "That is over a kilogram — check the number.";
  }

  const grossWeight = num(form, "grossWeight");
  if (!Number.isFinite(grossWeight) || grossWeight <= 0) {
    errors.grossWeight = "Gross weight must be greater than 0 g.";
  } else if (Number.isFinite(netWeight) && grossWeight < netWeight) {
    errors.grossWeight = "Gross weight cannot be less than net weight.";
  }

  const hasStones = form.get("hasStones") === "on" || form.get("hasStones") === "true";
  let stoneName: string | null = null;
  let stoneCount: number | null = null;
  let stoneValue: number | null = null;

  if (hasStones) {
    stoneName = text(form, "stoneName") || null;
    const count = num(form, "stoneCount");
    const value = num(form, "stoneValue");

    if (!stoneName) errors.stoneName = "Name the stones or the grading.";
    if (!Number.isInteger(count) || count <= 0) errors.stoneCount = "How many stones?";
    if (!Number.isFinite(value) || value < 0) errors.stoneValue = "Enter the stone value in ₹.";

    if (errors.stoneName || errors.stoneCount || errors.stoneValue) {
      stoneName = null;
      stoneCount = null;
      stoneValue = null;
    } else {
      stoneCount = count;
      stoneValue = value;
    }
  }

  const makingTypeRaw = text(form, "makingType");
  const makingType = MAKING_TYPES.find((t) => t === makingTypeRaw);
  if (!makingType) errors.makingType = "Pick how the making charge is calculated.";

  const makingValue = num(form, "makingValue");
  if (!Number.isFinite(makingValue) || makingValue < 0) {
    errors.makingValue = "Making charge cannot be negative.";
  } else if (makingType === "percent" && makingValue > 100) {
    errors.makingValue = "A percentage over 100% is almost certainly a typo.";
  }

  const imageUrl = text(form, "imageUrl");
  if (!imageUrl) errors.imageUrl = "Add a photo.";
  else if (!/^(https:\/\/|\/)/.test(imageUrl)) {
    errors.imageUrl = "Photo must be an uploaded file or a site path.";
  }

  const alt = text(form, "alt");
  if (alt.length < 5) errors.alt = "Describe the photo for screen readers and Google.";

  const story = text(form, "story");
  if (story.length < 20) errors.story = "Write at least a sentence about the piece.";

  const occasions = form.getAll("occasions").map(String).filter((o) => OCCASIONS.some((x) => x === o));
  if (occasions.length === 0) errors.occasions = "Pick at least one occasion.";

  const pieces = num(form, "pieces");
  if (!Number.isInteger(pieces) || pieces < 0) {
    errors.pieces = "Pieces must be a whole number, 0 or more.";
  }

  const statusRaw = text(form, "status");
  const status = STATUSES.find((s) => s === statusRaw);
  if (!status) errors.status = "Choose draft or published.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      slug,
      name,
      category: category as CategorySlug,
      karat: karat as Karat,
      metal,
      netWeight,
      grossWeight,
      stoneName,
      stoneCount,
      stoneValue,
      makingType: makingType as MakingType,
      makingValue,
      imageUrl,
      alt,
      story,
      occasions,
      pieces,
      status: status as ProductStatus,
    },
  };
}

/** Filter errors for a single field, used by the form to render inline messages. */
export function fieldError(errors: Record<string, string> | undefined, key: string) {
  return errors?.[key];
}
