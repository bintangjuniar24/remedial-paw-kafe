import { goto } from "$app/navigation";
export const session = $state<{token:string|null;email:string|null}>({token:null,email:null});
export function restoreSession() {
  if (typeof localStorage !== "undefined") {
    session.token = localStorage.getItem("token");
    session.email = localStorage.getItem("email");
  }
}
export function saveSession(token:string,email:string) {
  localStorage.setItem("token",token); localStorage.setItem("email",email);
  session.token=token; session.email=email;
}
export function logout() {
  localStorage.removeItem("token"); localStorage.removeItem("email");
  session.token=null; session.email=null; goto("/login");
}
