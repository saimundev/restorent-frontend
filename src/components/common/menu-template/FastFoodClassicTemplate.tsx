import type { createMenuSchema } from "@/schemas/CreateMenuSchema";
import type z from "zod";
import { Star, Flame, Clock } from "lucide-react";

// Small class combiner
const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

// Format helpers
const formatPrice = (p?: number | string) => {
  if (p === undefined || p === null || p === "") return undefined;
  const n = typeof p === "string" ? parseFloat(p) : p;
  if (Number.isNaN(n)) return undefined;
  return `$${n.toFixed(n % 1 === 0 ? 0 : 2)}`;
};

const getMinSizePrice = (
  sizes?: Array<{ size: string; price?: number | string }>
) => {
  if (!sizes || sizes.length === 0) return undefined;
  const nums = sizes
    .map((s) => (typeof s.price === "string" ? parseFloat(s.price) : s.price))
    .filter((v): v is number => typeof v === "number" && !Number.isNaN(v));
  if (nums.length === 0) return undefined;
  const min = Math.min(...nums);
  return formatPrice(min);
};

const Rating = ({ value }: { value?: number }) => {
  if (value === undefined || value === null) return null;
  const full = Math.floor(value);
  const stars = Array.from({ length: 5 }).map((_, i) => (
    <Star
      key={i}
      className={cx(
        "w-4 h-4 inline-block mr-0.5",
        i < full ? "fill-current" : "opacity-30"
      )}
    />
  ));
  return (
    <div className="flex items-center gap-1 text-yellow-500" aria-label={`Rating ${value}/5`}>
      {stars}
      <span className="text-xs text-gray-600 ml-1">{value.toFixed(1)}</span>
    </div>
  );
};

const Badge = ({
  children,
  bg,
  color,
}: {
  children: React.ReactNode;
  bg: string;
  color: string;
}) => (
  <span
    className="px-2 py-0.5 text-[10px] uppercase tracking-wide rounded"
    style={{ backgroundColor: bg, color }}
  >
    {children}
  </span>
);

const SizeChip = ({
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
  <div className="flex items-stretch rounded overflow-hidden border" style={{ borderColor: accent }}>
    <span className="px-2 py-1 text-xs" style={{ backgroundColor: accent, color: secondary }}>
      {label}
    </span>
    <span className="px-2 py-1 text-xs font-semibold text-white" style={{ backgroundColor: primary }}>
      {formatPrice(price)}
    </span>
  </div>
);

const ItemCard = ({
  item,
  customColors,
}: {
  item: z.infer<typeof createMenuSchema>["sections"][number]["items"][number];
  customColors: z.infer<typeof createMenuSchema>["customizationSchema"];
}) => {
  const price = formatPrice(item.itemPrice);
  const fromPrice = getMinSizePrice(item.itemSizes);

  return (
    <div
      className="group grid grid-cols-[72px,1fr,auto] gap-4 p-3 rounded-xl border bg-white transition-shadow hover:shadow-md"
      style={{ borderColor: customColors.accentColor }}
    >
      {/* Image */}
      <div
        className="w-18 h-18 rounded-lg overflow-hidden border"
        style={{ borderColor: customColors.accentColor }}
      >
        <img
          src={item.itemImage || "/placeholder.svg"}
          alt={item.itemName}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="min-w-0">
        <div className="flex items-start gap-2 flex-wrap">
          <h3
            className={cx(
              "text-lg",
              customColors.itemFontFamily,
              customColors.itemFontWeight,
              customColors.itemFontSize
            )}
            style={{ color: customColors.secondaryColor }}
          >
            {item.itemName}
          </h3>
          {item.itemFeatured && (
            <Badge bg={customColors.accentColor} color={customColors.secondaryColor}>
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3 h-3" /> Popular
              </span>
            </Badge>
          )}
        </div>
        <p
          className={cx(
            "mt-1 line-clamp-3",
            customColors.descriptionFontFamily,
            customColors.descriptionFontWeight,
            customColors.descriptionFontSize
          )}
          style={{ color: customColors.textColor }}
        >
          {item.itemDescription}
        </p>

        <div className="mt-2 flex items-center gap-3 flex-wrap">
          {item.itemSizes && item.itemSizes.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.itemSizes.map((s, idx) => (
                <SizeChip
                  key={idx}
                  label={s.size}
                  price={s.price}
                  primary={customColors.primaryColor}
                  accent={customColors.accentColor}
                  secondary={customColors.secondaryColor}
                />
              ))}
            </div>
          )}

          {/* Meta */}
          <div className="flex items-center gap-3 text-gray-600">
            {item.itemPrepTime && (
              <span className="inline-flex items-center gap-1 text-xs">
                <Clock className="w-3 h-3" /> {item.itemPrepTime}
              </span>
            )}
            <Rating value={typeof item.itemRating === "number" ? item.itemRating : undefined} />
          </div>
        </div>
      </div>

      {/* Price / From */}
      <div className="text-right">
        <div
          className={cx(
            "px-3 py-2 rounded-lg inline-block",
            customColors.priceFontFamily,
            customColors.priceFontWeight,
            customColors.priceFontSize
          )}
          style={{ backgroundColor: customColors.primaryColor, color: "white" }}
        >
          {price ? (
            <span>{price}</span>
          ) : fromPrice ? (
            <span>From {fromPrice}</span>
          ) : (
            <span className="text-xs">See Sizes</span>
          )}
        </div>
      </div>
    </div>
  );
};

const SectionBlock = ({
  section,
  customColors,
}: {
  section: z.infer<typeof createMenuSchema>["sections"][number];
  customColors: z.infer<typeof createMenuSchema>["customizationSchema"];
}) => {
  return (
    <section id={section.sectionName.replace(/\s+/g, "-").toLowerCase()} className="mb-10">
      <div
        className="inline-flex items-center gap-2 px-4 py-2 rounded-t-xl border-b-0 border"
        style={{ backgroundColor: customColors.secondaryColor, borderColor: customColors.secondaryColor }}
      >
        <h2
          className={cx(
            "text-white",
            customColors.sectionFontFamily,
            customColors.sectionFontWeight,
            customColors.sectionFontSize
          )}
        >
          {section.sectionName}
        </h2>
      </div>
      <div
        className="p-4 rounded-b-xl rounded-tr-xl border bg-white"
        style={{ borderColor: customColors.secondaryColor }}
      >
        {section.items && section.items.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {section.items.map((item, idx) => (
              <ItemCard key={idx} item={item} customColors={customColors} />
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <p style={{ color: customColors.textColor }}>No items in this section yet</p>
          </div>
        )}
      </div>
    </section>
  );
};

const FastFoodClassicTemplate = ({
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
    <div
      style={{ backgroundColor: customColors.backgroundColor }}
      className="p-6 md:p-8 rounded-2xl"
    >
      {/* Header */}
      <div className="text-center mb-10">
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
            className={cx("mt-2", customColors.itemFontFamily, customColors.itemFontWeight, customColors.itemFontSize)}
            style={{ color: customColors.secondaryColor }}
          >
            {tagline}
          </p>
        )}
      </div>

      {/* Quick Section Nav */}
      {menuSections && menuSections.length > 1 && (
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {menuSections.map((s, i) => (
            <a
              key={i}
              href={`#${s.sectionName.replace(/\s+/g, "-").toLowerCase()}`}
              className="px-3 py-1 rounded-full text-sm border transition-colors hover:opacity-90"
              style={{
                backgroundColor: customColors.accentColor,
                color: customColors.secondaryColor,
                borderColor: customColors.accentColor,
              }}
            >
              {s.sectionName}
            </a>
          ))}
        </div>
      )}

      {/* Sections */}
      <div className="space-y-10">
        {menuSections.map((section, index) => (
          <SectionBlock key={index} section={section} customColors={customColors} />
        ))}
      </div>
    </div>
  );
};

export default FastFoodClassicTemplate;
