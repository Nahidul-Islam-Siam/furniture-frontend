export interface CompletedProjectItem {
  id: string;
  title: string;
  category: string;
  location?: string;
  clientName?: string;
  completedDate?: string;
  description?: string;
  images: string[];
}

export const PROJECT_CATEGORIES = [
  "Gates & Doors",
  "Staircase Railings",
  "Ceilings & Pergolas",
  "Showroom & Wall Racks",
  "Custom Furniture",
  "CNC Architectural",
] as const;

export const DEFAULT_COMPLETED_PROJECTS: CompletedProjectItem[] = [];

export function parseCompletedProjects(raw?: string | null): CompletedProjectItem[] {
  if (!raw || typeof raw !== "string") return DEFAULT_COMPLETED_PROJECTS;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item) => item && typeof item.title === "string" && item.title.trim().length > 0
      );
    }
  } catch {
    // Fallback to empty array if malformed JSON
  }
  return DEFAULT_COMPLETED_PROJECTS;
}
