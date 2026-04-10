import { chipStyles, type ChipVariant } from "./chip-config";

type paddingType = "default" | "sm"

const paddingMap = {
  default : "py-1 px-2",
  sm: "px-1 py-px"
}

interface ChipTagProps {
  label: ChipVariant | string | number;
  paddingSize?: paddingType
}

const ChipTag: React.FC<ChipTagProps> = ({ label, paddingSize = "default" }) => {
  const { className, width, textColor, labelName } = chipStyles[label] ?? "";
  const padding = paddingMap[paddingSize]

  return (
    <>{
        label && <span
      className={`inline-block text-center py-1 px-2 rounded-md typo-body-xs
        bg-bg-white outline outline-stroke-gray-quaternary
        ${textColor}
        ${padding}
        ${width}
        ${className}`}
    >
      {labelName}
    </span>
    }</>
  );
};

export { ChipTag, chipStyles };    
export type { ChipVariant };

