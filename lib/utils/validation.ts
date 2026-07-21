export function isValidUrl(url: string): boolean {
  if (!url.trim()) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateUrl(url: string): string | null {
  if (!url.trim()) {
    return "URLを入力してください";
  }
  if (!isValidUrl(url)) {
    return "有効なURL（http:// または https://）を入力してください";
  }
  return null;
}

export function validateRequired(value: string, fieldName: string): string | null {
  if (!value.trim()) {
    return `${fieldName}を入力してください`;
  }
  return null;
}
