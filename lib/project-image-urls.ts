export function getProjectImageApiUrl(projectId: string, admin = false): string {
  const base = admin ? "/api/admin/portfolio" : "/api/portfolio";
  return `${base}/projects/${encodeURIComponent(projectId)}/image`;
}
