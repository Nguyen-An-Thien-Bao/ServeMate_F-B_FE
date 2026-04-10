export type ModalStatus = "draft" | "ready" | "publish" | "inuse";
export type DeviceStatus = "offline" | "online";
export type DeviceConfirmStatus = "yes" | "no";
export type ChipVariant = "new" | "changed" | "archived" | "hot" | "cool" | "normal" | ModalStatus | DeviceStatus | DeviceConfirmStatus;

export interface ChipStyleProps {
  textColor: string;
  className: string;
  width: string;
  labelName: string
}

export const chipStyles: Record<ChipVariant | string, ChipStyleProps> = {
  new: {
    textColor: "text-accent-green",
    className: "",
    width: "w-full max-w-18",
    labelName: "new"
  },
  changed: {
    textColor: "text-accent-orange",
    className: "",
    width: "w-full max-w-18",
    labelName: "changed"
  },
  archived: {
    textColor: "text-text-black-medium",
    className: "",
    width: "w-full max-w-18",
    labelName: "archived"
  },
  hot: {
    textColor: "text-text-white-high",
    className: "bg-accent-red! outline-transparent",
    width: "w-full max-w-24",
    labelName: "hot"
  },
  cool: {
    textColor: "text-text-white-high",
    className: " bg-accent-blue! outline-transparent",
    width: "w-full max-w-24",
    labelName: "cool"
  },
  normal:{
    textColor: "text-text-white-high",
    className: " bg-gray-400 outline-transparent",
    width: "w-full max-w-24",
    labelName: "normal"
  },
  draft: {
    textColor: "text-text-black-medium",
    className: "",
    width: "w-full max-w-18",
    labelName: "draft"
  },
  ready: {
    textColor: "text-accent-green",
    className: "",
    width: "w-full max-w-18",
    labelName: "ready"
  },
  publish: {
    textColor: "text-accent-pink",
    className: "",
    width: "w-full max-w-18",
    labelName: "publish"
  },
  inuse: {
    textColor: "text-accent-blue",
    className: "",
    width: "w-full max-w-18",
    labelName: "In Use"
  },
  online: {
    textColor: "text-accent-green",
    className: "",
    width: "w-full max-w-18",
    labelName: "online"
  },
  offline: {
    textColor: "text-text-black-medium",
    className: "",
    width: "w-full max-w-18",
    labelName: "offline"
  },
  yes: {
    textColor: "text-text-white-high",
    className: "bg-accent-green! outline-transparent",
    width: "w-full max-w-16",
    labelName: "yes"
  },
  no: {
    textColor: "text-text-white-high",
    className: "bg-gray-2! outline-transparent",
    width: "w-full max-w-16",
    labelName: "no"
  },
};