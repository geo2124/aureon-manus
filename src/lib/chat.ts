export const OPEN_CHAT_EVENT = 'aureon:open-chat'

export function openAureonChat(seed?: string) {
  window.dispatchEvent(new CustomEvent<string | undefined>(OPEN_CHAT_EVENT, { detail: seed }))
}
