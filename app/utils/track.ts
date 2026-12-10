import posthog from 'posthog-js'

/** Funnel events: course_signup → course_qualified → diagnostic_request (call request; name kept for funnel continuity). Calculator: roi_process_selected, roi_calculated. Cal.com button clicks: call_booking_click. Client only. */
export function track(event: string, properties?: Record<string, unknown>): void {
  if (import.meta.client) {
    posthog.capture(event, properties)
  }
}
