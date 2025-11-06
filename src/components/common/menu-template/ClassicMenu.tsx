import {
  fontMap,
  fonts,
  FONTS,
  fontSizeMap,
  fontWeightMap,
  gapMap,
  imageRoundedMap,
  menuRoundedMap,
  spaceMap,
} from "@/constants/menuData";
import { cn } from "@/lib/utils";
import type { createMenuSchema } from "@/schemas/CreateMenuSchema";
import { setCustomStyle } from "@/utils/customizeStyle";
import type z from "zod";

const ClassicMenu = ({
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
      style={{
        backgroundColor: customColors?.backgroundColor,
      }}
      className={cn(
        "p-6 rounded-lg border border-amber-200",
        menuRoundedMap[customColors?.menuRounded || 0]
      )}
    >
      {/* Menu Header */}
      <div
        style={{
          backgroundColor: customColors.primaryColor,
        }}
        className="text-white text-center py-8 px-4 rounded-lg mb-6"
      >
        <h1
          className={cn(
            "text-3xl",
            fontMap[customColors.mainFontFamily || "--font-playfair"],
            fontSizeMap[customColors?.mainFontSize || 4],
            fontWeightMap[customColors?.mainFontWeight || 4]
          )}
        >
          {restaurantName}
        </h1>
        <p className="text-lg mt-2">{tagline}</p>
      </div>

      {/* Menu Sections */}
      <div className={spaceMap[customColors.sectionSpacing || 4]}>
        {menuSections.map((section, index) => (
          <div key={index}>
            <div
              style={{ backgroundColor: customColors.secondaryColor }}
              className={cn(
                "text-white inline-block px-6 py-2 rounded-lg mb-4",
                menuRoundedMap[customColors?.boxRounded || 0]
              )}
            >
              <h2
                className={cn(
                  "text-xl font-bold",
                  ...setCustomStyle(
                    customColors?.sectionFontFamily,
                    customColors?.sectionFontSize,
                    customColors?.sectionFontWeight
                  )
                )}
              >
                {section.sectionName}
              </h2>
            </div>

            {section.items.length > 0 ? (
              <div
                className={`grid grid-cols-1 md:grid-cols-2 ${
                  gapMap[customColors.itemSpacing || 4]
                }`}
              >
                {section.items.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      borderColor: customColors.accentColor,
                      borderStyle: "dashed",
                      borderWidth: "2px",
                      borderRadius: "0.5rem",
                    }}
                    className="p-4 flex flex-col md:flex-row gap-4"
                  >
                    <div className="flex-shrink-0">
                      <div
                        className={cn(
                          "overflow-hidden border-2",
                          imageRoundedMap[customColors?.imageRounded || 0]
                        )}
                        style={{ borderColor: customColors.primaryColor }}
                      >
                        <img
                          src={item.itemImage}
                          alt={item.itemName}
                          width={120}
                          height={120}
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3
                          className={cn(
                            ...setCustomStyle(
                              customColors?.itemFontFamily,
                              customColors?.itemFontSize,
                              customColors?.itemFontWeight
                            )
                          )}
                          style={{ color: customColors.secondaryColor }}
                        >
                          {item.itemName}
                        </h3>
                        {item.itemPrice && (
                          <span
                            style={{
                              backgroundColor: customColors.primaryColor,
                            }}
                            className={cn(
                              "text-white px-2 py-1 rounded-md text-sm font-bold",
                              ...setCustomStyle(
                                customColors?.priceFontFamily,
                                customColors?.priceFontSize,
                                customColors?.priceFontWeight
                              )
                            )}
                          >
                            ${item.itemPrice}/-
                          </span>
                        )}
                      </div>
                      <p
                        className={cn(
                          ...setCustomStyle(
                            customColors?.descriptionFontFamily,
                            customColors?.descriptionFontSize,
                            customColors?.descriptionFontWeight
                          )
                        )}
                        style={{ color: customColors.textColor }}
                      >
                        {item.itemDescription}
                      </p>

                      {item.itemSizes && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.itemSizes.map((sizeOption, index) => (
                            <div key={index} className="flex items-center">
                              <span
                                style={{
                                  backgroundColor: customColors.accentColor,
                                  color: customColors.secondaryColor,
                                }}
                                className="px-3 py-1 rounded-full text-sm border"
                              >
                                {sizeOption.size}
                              </span>
                              <span
                                style={{
                                  backgroundColor: customColors.primaryColor,
                                }}
                                className="text-white px-2 py-1 rounded-md text-sm font-bold ml-1"
                              >
                                ${sizeOption.price}/-
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="text-center py-8 bg-white/50 rounded-lg border"
                style={{ borderColor: customColors.accentColor }}
              >
                <p style={{ color: customColors.textColor }}>
                  No items in this section yet
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassicMenu;
