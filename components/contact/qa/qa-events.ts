/**
 * Window event asking the classic header's AI assistant to open (used by the
 * quick menu). Only the assistant button that is on screen answers: the
 * header renders one for desktop and one for mobile.
 */
export const QA_OPEN_EVENT = "qa:open";

export function openQaAssistant() {
  window.dispatchEvent(new Event(QA_OPEN_EVENT));
}
