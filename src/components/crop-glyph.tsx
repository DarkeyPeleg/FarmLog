import { Carrot, Coffee, Grains, Plant } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

const iconClass = "size-5 text-primary";

function CropIcon({ crop }: { crop: string }) {
  const key = crop.trim().toLowerCase();
  if (
    key.includes("maize") ||
    key.includes("corn") ||
    key.includes("rice") ||
    key.includes("millet") ||
    key.includes("sorghum")
  ) {
    return <Grains className={iconClass} weight="regular" />;
  }
  if (key.includes("cocoa") || key.includes("coffee")) {
    return <Coffee className={iconClass} weight="regular" />;
  }
  if (
    key.includes("tomato") ||
    key.includes("pepper") ||
    key.includes("onion") ||
    key.includes("vegetable")
  ) {
    return <Carrot className={iconClass} weight="regular" />;
  }
  return <Plant className={iconClass} weight="regular" />;
}

export function CropGlyph({
  crop,
  className,
}: {
  crop: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary",
        className,
      )}
    >
      <CropIcon crop={crop} />
    </span>
  );
}
