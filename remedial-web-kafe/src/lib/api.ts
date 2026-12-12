const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
export type Kategori = "Kopi" | "Non-Kopi" | "Makanan";
export interface Menu { id: number; nama: string; kategori: Kategori; harga: number; stok: number; }
export class ApiError extends Error {
  constructor(message: string, public status: number, public errors: {field:string;message:string}[] = []) { super(message); }
}
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof localStorage !== "undefined" ? localStorage.getItem("token") : null;
  let response: Response;
  try {
    response = await fetch(`${API}${path}`, { ...options, headers: { "Content-Type":"application/json", ...(token ? {Authorization:`Bearer ${token}`} : {}), ...options.headers } });
  } catch { throw new ApiError("Server tidak dapat dihubungi. Pastikan API berjalan.", 0); }
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.success) throw new ApiError(body?.message || `Permintaan gagal (${response.status})`, response.status, body?.errors || []);
  return body.data as T;
}
export const listMenu = () => request<Menu[]>("/menu");
export const createMenu = (data: Omit<Menu,"id">) => request<Menu>("/menu", {method:"POST",body:JSON.stringify(data)});
export const updateMenu = (id:number,data:Omit<Menu,"id">) => request<Menu>(`/menu/${id}`, {method:"PUT",body:JSON.stringify(data)});
export const deleteMenu = (id:number) => request<void>(`/menu/${id}`, {method:"DELETE"});
export { API };
