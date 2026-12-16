import { track as vercelTrack } from "@vercel/analytics";

export type AnalyticsEvent =
  | "cta_click"
  | "project_open"
  | "project_visit"
  | "form_submit"
  | "form_success"
  | "form_error"
  | "cv_download"
  | "contact_direct"
  | "narration_toggle";

type Props = Record<string, string | number | boolean | null>;

export function track(event: AnalyticsEvent, props?: Props) {
  try {
    vercelTrack(event, props);
  } catch {
    // analytics must never break the UI
  }
}
