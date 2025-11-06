import type { createMenuSchema } from "@/schemas/CreateMenuSchema";
import type z from "zod";

const FastFoodModernTemplate = ({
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
      className="p-8 rounded-3xl shadow-2xl max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-14">
        <h1
          className={`tracking-wide uppercase ${customColors.mainFontFamily} ${customColors.mainFontSize} ${customColors.mainFontWeight}`}
          style={{ color: customColors.primaryColor }}
        >
          {restaurantName}
        </h1>
        {tagline && (
          <p
            className={`mt-3 italic ${customColors.descriptionFontFamily} ${customColors.descriptionFontSize}`}
            style={{ color: customColors.secondaryColor }}
          >
            {tagline}
          </p>
        )}
      </div>

      {/* Menu Sections */}
      {menuSections.map((section, sectionIdx) => (
        <div key={sectionIdx} className="mb-16">
          {/* Section Title */}
          <div className="flex items-center mb-6">
            <div
              className="h-1 w-16 rounded-full mr-4"
              style={{ backgroundColor: customColors.accentColor }}
            ></div>
            <h2
              className={`${customColors.sectionFontFamily} ${customColors.sectionFontSize} ${customColors.sectionFontWeight}`}
              style={{ color: customColors.secondaryColor }}
            >
              {section.sectionName}
            </h2>
          </div>

          {/* Items */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {section.items.map((item, itemIdx) => (
              <div
                key={itemIdx}
                className="flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all hover:shadow-2xl hover:-translate-y-1"
              >
                {item.itemImage && (
                  <div className="relative">
                    <img
                      src={item.itemImage}
                      alt={item.itemName}
                      className="w-full h-44 object-cover"
                    />
                    {item.itemFeatured && (
                      <span
                        className="absolute top-3 left-3 px-3 py-1 text-xs rounded-full font-semibold"
                        style={{
                          backgroundColor: customColors.accentColor,
                          color: customColors.secondaryColor,
                        }}
                      >
                        Popular
                      </span>
                    )}
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <h3
                    className={`mb-2 ${customColors.itemFontFamily} ${customColors.itemFontSize} ${customColors.itemFontWeight}`}
                    style={{ color: customColors.secondaryColor }}
                  >
                    {item.itemName}
                  </h3>
                  <p
                    className={`flex-1 ${customColors.descriptionFontFamily} ${customColors.descriptionFontSize}`}
                    style={{ color: customColors.textColor }}
                  >
                    {item.itemDescription}
                  </p>
                  {item.itemSizes && item.itemSizes.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.itemSizes.map((size, idx) => (
                        <div
                          key={idx}
                          className="flex items-center overflow-hidden rounded-full"
                        >
                          <span
                            className="px-3 py-1 text-xs font-medium"
                            style={{
                              backgroundColor: customColors.accentColor,
                              color: customColors.secondaryColor,
                            }}
                          >
                            {size.size}
                          </span>
                          <span
                            className="px-3 py-1 text-xs font-bold"
                            style={{
                              backgroundColor: customColors.primaryColor,
                              color: "white",
                            }}
                          >
                            ${size.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div
                      className="mt-4 text-lg font-bold"
                      style={{ color: customColors.primaryColor }}
                    >
                      ${item.itemPrice}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FastFoodModernTemplate;
