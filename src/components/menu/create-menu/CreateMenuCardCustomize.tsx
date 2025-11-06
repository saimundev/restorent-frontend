import { useFormContext, Controller, useWatch } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Slider } from "@/components/ui/slider";
import type { CreateMenuFormValues } from "@/schemas/CreateMenuSchema";
import GenericInputField from "@/components/generic-form/GenericInputField";
import {
  customizeColor,
  fonts,
  fontSizes,
  fontWeight,
  type FontType,
  type SizeType,
  type WeightType,
} from "@/constants/menuData";
import GenericSelectField from "@/components/generic-form/GenericSelectField";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CreateMenuCardCustomize = () => {
  const { control } = useFormContext<CreateMenuFormValues>();

  const customColors = useWatch({
    control,
    name: "customizationSchema",
  });

  return (
    <ScrollArea className="h-[calc(100vh-400px)] pr-4">
      <Tabs defaultValue="colors">
        <div className="space-y-4">
          <TabsList className="w-full rounded-md">
            <TabsTrigger value="colors" className="rounded-md">
              Colors
            </TabsTrigger>
            <TabsTrigger value="layout">Layout</TabsTrigger>
            <TabsTrigger value="fonts">Fonts</TabsTrigger>
            <TabsTrigger value="header">Header</TabsTrigger>
          </TabsList>

          {/* Colors */}
          <TabsContent value="colors">
            <div className="space-y-4">
              {customizeColor.map(({ label, key }) => (
                <div key={key} className="grid gap-2">
                  <div className="flex justify-between">
                    <Label htmlFor={key}>{label}</Label>
                    <div
                      className="w-6 h-6 rounded-full border"
                      style={{ backgroundColor: customColors?.[key] || "#000" }}
                    />
                  </div>
                  <Controller
                    control={control}
                    name={
                      `customizationSchema.${key}` as keyof CreateMenuFormValues
                    }
                    render={({ field }) => (
                      <Input
                        id={key}
                        type="color"
                        value={field.value as string}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                    )}
                  />
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Layout */}
          <TabsContent value="layout">
            <div className="space-y-4">
              <div className="grid gap-3">
                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <Label htmlFor="spacing">Section Spacing</Label>
                    <span className="text-sm">
                      {customColors?.sectionSpacing ?? 3}
                    </span>
                  </div>
                  <Controller
                    control={control}
                    name="customizationSchema.sectionSpacing"
                    render={({ field }) => (
                      <Slider
                        min={1}
                        max={10}
                        step={1}
                        value={[field.value || 3]}
                        onValueChange={(val) => field.onChange(val[0])}
                      />
                    )}
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <Label htmlFor="spacing">Item Spacing</Label>
                    <span className="text-sm">
                      {customColors?.itemSpacing ?? 3}
                    </span>
                  </div>
                  <Controller
                    control={control}
                    name="customizationSchema.itemSpacing"
                    render={({ field }) => (
                      <Slider
                        min={1}
                        max={10}
                        step={1}
                        value={[field.value || 3]}
                        onValueChange={(val) => field.onChange(val[0])}
                      />
                    )}
                  />
                </div>

                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <Label htmlFor="cornerRounded">Menu Rounded</Label>
                    <span className="text-sm">
                      {customColors?.menuRounded ?? 3}
                    </span>
                  </div>
                  <Controller
                    control={control}
                    name="customizationSchema.menuRounded"
                    render={({ field }) => (
                      <Slider
                        min={1}
                        max={10}
                        step={1}
                        value={[field.value || 3]}
                        onValueChange={(val) => field.onChange(val[0])}
                      />
                    )}
                  />
                </div>

                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <Label htmlFor="cornerRounded">Box Rounded</Label>
                    <span className="text-sm">
                      {customColors?.boxRounded ?? 3}
                    </span>
                  </div>
                  <Controller
                    control={control}
                    name="customizationSchema.boxRounded"
                    render={({ field }) => (
                      <Slider
                        min={1}
                        max={10}
                        step={1}
                        value={[field.value || 3]}
                        onValueChange={(val) => field.onChange(val[0])}
                      />
                    )}
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <Label htmlFor="cornerRounded">Image Rounded</Label>
                    <span className="text-sm">
                      {customColors?.imageRounded ?? 3}
                    </span>
                  </div>
                  <Controller
                    control={control}
                    name="customizationSchema.imageRounded"
                    render={({ field }) => (
                      <Slider
                        min={1}
                        max={10}
                        step={1}
                        value={[field.value || 3]}
                        onValueChange={(val) => field.onChange(val[0])}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Fonts */}
          <TabsContent value="fonts">
            <div className="space-y-4">
              <div className="grid gap-3">
                <div className="">
                  <h3 className="text-sm font-semibold">Main Title Font</h3>
                  <div className="space-y-1.5">
                    <GenericSelectField<CreateMenuFormValues, FontType>
                      control={control}
                      name="customizationSchema.mainFontFamily"
                      label=""
                      placeholder="Font Family"
                      items={fonts}
                    />
                    <GenericSelectField<CreateMenuFormValues, SizeType>
                      control={control}
                      name="customizationSchema.mainFontSize"
                      label=""
                      placeholder="Font Size"
                      items={fontSizes}
                    />
                    <GenericSelectField<CreateMenuFormValues, WeightType>
                      control={control}
                      name="customizationSchema.mainFontWeight"
                      label=""
                      placeholder="Font Weight"
                      items={fontWeight}
                    />
                  </div>
                </div>

                <div className="">
                  <h3 className="text-sm font-semibold">Section Title Font</h3>
                  <div className="space-y-1.5">
                    <GenericSelectField<CreateMenuFormValues, FontType>
                      control={control}
                      name="customizationSchema.sectionFontFamily"
                      label=""
                      placeholder="Font Family"
                      items={fonts}
                    />
                    <GenericSelectField<CreateMenuFormValues, SizeType>
                      control={control}
                      name="customizationSchema.sectionFontSize"
                      label=""
                      placeholder="Font Size"
                      items={fontSizes}
                    />
                    <GenericSelectField<CreateMenuFormValues, WeightType>
                      control={control}
                      name="customizationSchema.sectionFontWeight"
                      label=""
                      placeholder="Font Weight"
                      items={fontWeight}
                    />
                  </div>
                </div>

                <div className="">
                  <h3 className="text-sm font-semibold">Item Title Font</h3>
                  <div className="space-y-1.5">
                    <GenericSelectField<CreateMenuFormValues, FontType>
                      control={control}
                      name="customizationSchema.itemFontFamily"
                      label=""
                      placeholder="Font Family"
                      items={fonts}
                    />
                    <GenericSelectField<CreateMenuFormValues, SizeType>
                      control={control}
                      name="customizationSchema.itemFontSize"
                      label=""
                      placeholder="Font Size"
                      items={fontSizes}
                    />
                    <GenericSelectField<CreateMenuFormValues, WeightType>
                      control={control}
                      name="customizationSchema.itemFontWeight"
                      label=""
                      placeholder="Font Weight"
                      items={fontWeight}
                    />
                  </div>
                </div>

                <div className="">
                  <h3 className="text-sm font-semibold">Description Title Font</h3>
                  <div className="space-y-1.5">
                    <GenericSelectField<CreateMenuFormValues, FontType>
                      control={control}
                      name="customizationSchema.descriptionFontFamily"
                      label=""
                      placeholder="Font Family"
                      items={fonts}
                    />
                    <GenericSelectField<CreateMenuFormValues, SizeType>
                      control={control}
                      name="customizationSchema.descriptionFontSize"
                      label=""
                      placeholder="Font Size"
                      items={fontSizes}
                    />
                    <GenericSelectField<CreateMenuFormValues, WeightType>
                      control={control}
                      name="customizationSchema.descriptionFontWeight"
                      label=""
                      placeholder="Font Weight"
                      items={fontWeight}
                    />
                  </div>
                </div>

                <div className="">
                  <h3 className="text-sm font-semibold">Price Title Font</h3>
                  <div className="space-y-1.5">
                    <GenericSelectField<CreateMenuFormValues, FontType>
                      control={control}
                      name="customizationSchema.priceFontFamily"
                      label=""
                      placeholder="Font Family"
                      items={fonts}
                    />
                    <GenericSelectField<CreateMenuFormValues, SizeType>
                      control={control}
                      name="customizationSchema.priceFontSize"
                      label=""
                      placeholder="Font Size"
                      items={fontSizes}
                    />
                    <GenericSelectField<CreateMenuFormValues, WeightType>
                      control={control}
                      name="customizationSchema.priceFontWeight"
                      label=""
                      placeholder="Font Weight"
                      items={fontWeight}
                    />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Header Customize */}
          <TabsContent value="header">
            <div className="space-y-4">
              <div className="grid gap-3">
                <div className="grid gap-2">
                  <GenericInputField<CreateMenuFormValues>
                    control={control}
                    name="restaurantName"
                    label="Restaurant Name"
                    placeholder="Your restaurant name"
                  />
                </div>
                <GenericInputField<CreateMenuFormValues>
                  control={control}
                  name="tagLine"
                  label="Tagline"
                  placeholder="Restaurant tagline"
                />
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </ScrollArea>
  );
};

export default CreateMenuCardCustomize;
