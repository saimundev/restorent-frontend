import type { createMenuSchema } from "@/schemas/CreateMenuSchema";
import type z from "zod";
import { Star, Heart, IceCream, Clock } from "lucide-react";

// ---------- utils ----------
const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

const fmt = (p?: number | string) => {
  if (p === undefined || p === null || p === "") return undefined;
  const n = typeof p === "string" ? parseFloat(p) : p;
  if (Number.isNaN(n)) return undefined;
  return `$${n.toFixed(n % 1 ? 2 : 0)}`;
};

const minSizePrice = (sizes?: Array<{ size: string; price?: number | string }>) => {
  if (!sizes || sizes.length === 0) return undefined;
  const nums = sizes
    .map((s) => (typeof s.price === "string" ? parseFloat(s.price) : s.price))
    .filter((v): v is number => typeof v === "number" && !Number.isNaN(v));
  if (nums.length === 0) return undefined;
  return `$${Math.min(...nums).toFixed(2)}`;
};

// ---------- subcomponents ----------
const Rating = ({ value, color = "#f59e0b" }: { value?: number; color?: string }) => {
  if (typeof value !== "number") return null;
  const f = Math.round(value);
  return (
    <div className="flex items-center gap-1 text-xs" style={{ color }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cx("w-4 h-4", i < f ? "fill-current" : "opacity-30")} />
      ))}
      <span className="ml-1 text-gray-600">{value.toFixed(1)}</span>
    </div>
  );
};

const SizePill = ({
  label,
  price,
  primary,
  accent,
  secondary,
}: {
  label: string;
  price?: number | string;
  primary: string;
  accent: string;
  secondary: string;
}) => (
  <div className="flex items-stretch rounded-full overflow-hidden border" style={{ borderColor: accent }}>
    <span className="px-3 py-1 text-[11px]" style={{ backgroundColor: accent, color: secondary }}>
      {label}
    </span>
    <span className="px-3 py-1 text-[11px] font-semibold text-white" style={{ backgroundColor: primary }}>
      {fmt(price)}
    </span>
  </div>
);

const DessertCard = ({
  item,
  customColors,
}: {
  item: z.infer<typeof createMenuSchema>["sections"][number]["items"][number];
  customColors: z.infer<typeof createMenuSchema>["customizationSchema"];
}) => {
  const price = fmt(item.itemPrice);
  const fromPrice = minSizePrice(item.itemSizes);

  return (
    <article
      className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all group"
      style={{ borderColor: customColors.accentColor }}
    >
      {/* media */}
      <div className="relative h-48">
        <img
          src={item.itemImage || "/placeholder.svg"}
          alt={item.itemName}
          className="w-full h-full object-cover"
        />
        {item.itemFeatured && (
          <span
            className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full shadow"
            style={{ backgroundColor: customColors.accentColor, color: customColors.secondaryColor }}
          >
            <Heart className="w-3 h-3" /> Chef's Pick
          </span>
        )}
        {/* gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
        {/* price pill */}
        <div
          className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-sm font-bold text-white shadow-lg"
          style={{ backgroundColor: customColors.primaryColor }}
        >
          {price || (fromPrice ? `From ${fromPrice}` : "See Sizes")}
        </div>
      </div>

      {/* body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3
            className={cx(
              customColors.itemFontFamily,
              customColors.itemFontWeight,
              customColors.itemFontSize,
              "leading-snug"
            )}
            style={{ color: customColors.secondaryColor }}
          >
            {item.itemName}
          </h3>
          <Rating value={typeof item.itemRating === "number" ? item.itemRating : undefined} />
        </div>
        <p
          className={cx(
            "mt-2 text-sm",
            customColors.descriptionFontFamily,
            customColors.descriptionFontWeight,
            customColors.descriptionFontSize
          )}
          style={{ color: customColors.textColor }}
        >
          {item.itemDescription}
        </p>

        {/* meta */}
        <div className="mt-3 flex items-center gap-3 text-gray-600">
          {item.itemPrepTime && (
            <span className="inline-flex items-center gap-1 text-xs">
              <Clock className="w-3 h-3" /> {item.itemPrepTime}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-xs">
            <IceCream className="w-3 h-3" /> Sweet
          </span>
        </div>

        {/* sizes */}
        {item.itemSizes && item.itemSizes.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.itemSizes.map((s, i) => (
              <SizePill
                key={i}
                label={s.size}
                price={s.price}
                primary={customColors.primaryColor}
                accent={customColors.accentColor}
                secondary={customColors.secondaryColor}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const Section = ({
  section,
  customColors,
}: {
  section: z.infer<typeof createMenuSchema>["sections"][number];
  customColors: z.infer<typeof createMenuSchema>["customizationSchema"];
}) => {
  return (
    <section id={section.sectionName.replace(/\s+/g, "-").toLowerCase()} className="mb-14">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-1 w-10 rounded-full" style={{ backgroundColor: customColors.primaryColor }} />
        <h2
          className={cx(
            customColors.sectionFontFamily,
            customColors.sectionFontWeight,
            customColors.sectionFontSize
          )}
          style={{ color: customColors.secondaryColor }}
        >
          {section.sectionName}
        </h2>
        <div className="h-1 flex-1 rounded-full" style={{ backgroundColor: customColors.accentColor }} />
      </div>

      {section.items && section.items.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {section.items.map((item, idx) => (
            <DessertCard key={idx} item={item} customColors={customColors} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8" style={{ color: customColors.textColor }}>
          No items in this section yet
        </div>
      )}
    </section>
  );
};

// ---------- main ----------
const DessertDelightTemplate = ({
  customColors,
  menuSections = [],
  restaurantName,
  tagline,
}: {
  customColors: z.infer<typeof createMenuSchema>["customizationSchema"];
  menuSections: z.infer<typeof createMenuSchema>["sections"];
  restaurantName: string;
  tagline?: string;
}) => {
  return (
    <div className="max-w-7xl mx-auto p-6 md:p-8 rounded-3xl" style={{ backgroundColor: customColors.backgroundColor }}>
      {/* Header */}
      <header className="text-center mb-10">
        <h1
          className={cx(
            customColors.mainFontFamily,
            customColors.mainFontWeight,
            customColors.mainFontSize,
            "tracking-tight"
          )}
          style={{ color: customColors.primaryColor }}
        >
          {restaurantName}
        </h1>
        {tagline && (
          <p
            className={cx("mt-2", customColors.descriptionFontFamily, customColors.descriptionFontSize)}
            style={{ color: customColors.secondaryColor }}
          >
            {tagline}
          </p>
        )}

        {/* quick nav */}
        {menuSections.length > 1 && (
          <nav className="mt-6 flex flex-wrap justify-center gap-2">
            {menuSections.map((s, i) => (
              <a
                key={i}
                href={`#${s.sectionName.replace(/\s+/g, "-").toLowerCase()}`}
                className="px-3 py-1 rounded-full text-xs border hover:opacity-90"
                style={{ backgroundColor: customColors.accentColor, color: customColors.secondaryColor, borderColor: customColors.accentColor }}
              >
                {s.sectionName}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Sections */}
      <main className="space-y-12">
        {menuSections.map((section, idx) => (
          <Section key={idx} section={section} customColors={customColors} />
        ))}
      </main>

      {/* Footer ribbon */}
      <div className="mt-14 h-1 w-24 mx-auto rounded-full" style={{ backgroundColor: customColors.primaryColor }} />
    </div>
  );
};

export default DessertDelightTemplate;
