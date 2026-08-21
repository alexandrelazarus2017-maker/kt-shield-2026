export const INTERNAL_INTERACTIVE_VIDEO_STATUSES = ["internal_draft", "needs_revision", "archived"] as const;
export type InternalInteractiveVideoStatus = typeof INTERNAL_INTERACTIVE_VIDEO_STATUSES[number];

export type InternalInteractiveVideoCandidate = {
  videoKey: string;
  title: string;
  description: string;
  storageUrl: string;
  durationSeconds?: number | null;
  hasNarration: boolean;
  isInteractiveEducational: boolean;
};

export function getInternalInteractiveVideoValidationError(candidate: InternalInteractiveVideoCandidate): string | null {
  if (!candidate.storageUrl.startsWith("/manus-storage/")) return "O vídeo deve apontar somente para o armazenamento interno aprovado.";
  if (!candidate.hasNarration) return "Todo vídeo interno exige locução educativa declarada.";
  if (!candidate.isInteractiveEducational) return "Todo vídeo interno exige matéria interativa educativa declarada.";
  if (candidate.durationSeconds !== null && candidate.durationSeconds !== undefined && (candidate.durationSeconds < 1 || candidate.durationSeconds > 180)) return "A duração informada deve estar entre 1 e 180 segundos.";
  return null;
}
