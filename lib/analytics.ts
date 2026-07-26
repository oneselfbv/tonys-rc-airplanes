// Lichte event-adapter. Nog geen provider gekoppeld — later GA4/Plausible/Matomo.

export type AnalyticsEvent =
  | "view_item_list"
  | "select_item"
  | "view_item"
  | "add_to_cart"
  | "remove_from_cart"
  | "view_cart"
  | "begin_checkout"
  | "use_filter"
  | "use_sort"
  | "start_choice_helper"
  | "complete_choice_helper"
  | "play_product_video";

export function track(event: AnalyticsEvent, payload: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  // Vervang dit door je provider. Voor nu een veilige debug-log.
  // eslint-disable-next-line no-console
  if (process.env.NODE_ENV !== "production") console.debug("[analytics]", event, payload);
}
