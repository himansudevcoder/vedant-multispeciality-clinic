import {
  Smile,
  ScanLine,
  HeartPulse,
  FlaskConical,
  Bone,
  Stethoscope,
  Accessibility,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { SERVICES } from "./content";

export const SERVICE_ICONS = {
  dental: Smile,
  "x-ray": ScanLine,
  ecg: HeartPulse,
  pathology: FlaskConical,
  orthopedics: Bone,
  "general-medicine": Stethoscope,
  physiotherapy: Accessibility,
  gastroenterology: Utensils,
} satisfies Record<(typeof SERVICES)[number]["id"], LucideIcon>;
