import type { IconName } from "@/components/Icon";

export type SocialLink = {
  id: string;
  label: string;
  icon: IconName;
  url: string;
};

/** Paste your real page links. Entries with an empty url are hidden on the live site (and shown as a preview in development). */
export const SOCIAL: SocialLink[] = [
  // { id: "facebook", label: "Facebook", icon: "facebook", url: "" },
  {
    id: "instagram",
    label: "Instagram",
    icon: "instagram",
    url: "https://www.instagram.com/vedantclinic/",
  },
  // { id: "youtube", label: "YouTube", icon: "youtube", url: "" },
  // { id: "x", label: "X (Twitter)", icon: "x", url: "" },
  // { id: "linkedin", label: "LinkedIn", icon: "linkedin", url: "" },
  {
    id: "google",
    label: "Google reviews",
    icon: "star",
    url: "https://share.google/1tUB5bM1AD17sW5KP",
  },
];
