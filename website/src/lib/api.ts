export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

export const TOKEN_KEY = "ppmhss_admin_token";
export const USER_KEY = "ppmhss_admin_user";

export async function fetchPublicCollection<T>(
  endpoint: string,
  fallback: T
): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      cache: "no-store",
    });
    if (!res.ok) return fallback;
    const data = await res.json();
    if (Array.isArray(data) && data.length === 0 && Array.isArray(fallback)) {
      return fallback;
    }
    return data;
  } catch {
    return fallback;
  }
}

export async function submitPublicInquiry(payload: {
  type: "Admission" | "Alumni" | "Contact";
  name: string;
  phone?: string;
  email?: string;
  sectionOrBatch?: string;
  organizationOrSchool?: string;
  location?: string;
  message?: string;
}): Promise<{ ok: boolean; referenceId: string }> {
  const res = await fetch(`${API_BASE}/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Failed to submit inquiry");
  }
  return data;
}

export async function adminRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (res.status === 401 && typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    window.location.href = "/admin/login";
    throw new Error("Session expired. Please log in again.");
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

export interface UploadResult {
  url: string;
  key: string;
  type: "image" | "video";
  originalSize: number;
  compressedSize: number;
  compressionRatio: string;
}

export async function uploadMediaFile(
  file: File,
  folder = "general"
): Promise<UploadResult> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;

  const formData = new FormData();
  formData.append("folder", folder);
  formData.append("file", file);

  const res = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  if (res.status === 401 && typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    window.location.href = "/admin/login";
    throw new Error("Session expired. Please log in again.");
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Media upload failed");
  }
  return data;
}

