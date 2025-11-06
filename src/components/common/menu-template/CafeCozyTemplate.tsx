import type { createMenuSchema } from "@/schemas/CreateMenuSchema";
import type z from "zod";

const CafeCozyTemplate = ({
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
      className="max-w-6xl mx-auto p-8 rounded-3xl shadow-xl"
      style={{ backgroundColor: customColors.backgroundColor }}
    >
      {/* Header */}
      <div className="text-center mb-14">
        <h1
          className={`${customColors.mainFontFamily} ${customColors.mainFontSize} ${customColors.mainFontWeight} tracking-wide`}
          style={{ color: customColors.primaryColor }}
        >
          {restaurantName}
        </h1>
        {tagline && (
          <p
            className={`mt-3 ${customColors.descriptionFontFamily} ${customColors.descriptionFontSize}`}
            style={{ color: customColors.secondaryColor }}
          >
            {tagline}
          </p>
        )}
      </div>

      {/* Menu Sections */}
      {menuSections.map((section, idx) => (
        <div key={idx} className="mb-16">
          <h2
            className={`mb-6 pb-2 border-b-2 ${customColors.sectionFontFamily} ${customColors.sectionFontSize} ${customColors.sectionFontWeight}`}
            style={{
              color: customColors.secondaryColor,
              borderColor: customColors.accentColor,
            }}
          >
            {section.sectionName}
          </h2>

          <div className="space-y-6">
            {section.items.map((item, iIdx) => (
              <div
                key={iIdx}
                className="flex items-center bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
              >
                {item.itemImage && (
                  <img
                    src={item.itemImage}
                    alt={item.itemName}
                    className="w-28 h-28 object-cover flex-shrink-0"
                  />
                )}
                <div className="p-5 flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3
                      className={`${customColors.itemFontFamily} ${customColors.itemFontSize} ${customColors.itemFontWeight}`}
                      style={{ color: customColors.secondaryColor }}
                    >
                      {item.itemName}
                    </h3>
                    {item.itemPrice && (
                      <span
                        className="text-lg font-semibold"
                        style={{ color: customColors.primaryColor }}
                      >
                        ${item.itemPrice}
                      </span>
                    )}
                  </div>
                  <p
                    className={`${customColors.descriptionFontFamily} ${customColors.descriptionFontSize}`}
                    style={{ color: customColors.textColor }}
                  >
                    {item.itemDescription}
                  </p>

                  {item.itemSizes && item.itemSizes.length > 0 && (
                    <div className="mt-3 flex gap-2 flex-wrap">
                      {item.itemSizes.map((size, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-3 py-1 text-xs rounded-full font-medium"
                          style={{
                            backgroundColor: customColors.accentColor,
                            color: customColors.secondaryColor,
                          }}
                        >
                          {size.size} - ${size.price}
                        </span>
                      ))}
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

export default CafeCozyTemplate;
