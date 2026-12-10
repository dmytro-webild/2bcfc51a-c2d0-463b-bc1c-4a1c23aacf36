import { createElement, useEffect, useRef, useState, type FormEvent } from "react";

export type FormStatus = "idle" | "sending" | "sent" | "error";
export type SubmitResult = { ok: true } | { ok: false; error: string };

const DEFAULT_API_URL = "https://api.webild.io";
const DEFAULT_PROJECT_ID = "2bcfc51a-c2d0-463b-bc1c-4a1c23aacf36";

export const formEndpoint = () => {
  const envApi = typeof import.meta !== "undefined" && import.meta.env ? String(import.meta.env.VITE_API_URL ?? "").trim() : "";
  const winObj = typeof window !== "undefined" ? (window as unknown as Record<string, unknown>) : null;
  const winApi = winObj ? String(winObj.__WEBILD_API_URL__ || winObj.VITE_API_URL || "").trim() : "";
  const apiUrl = (winApi || envApi || DEFAULT_API_URL).replace(/\/+$/, "");

  const envProj = typeof import.meta !== "undefined" && import.meta.env ? String(import.meta.env.VITE_PROJECT_ID ?? "").trim() : "";
  const winProj = winObj ? String(winObj.__WEBILD_PROJECT_ID__ || winObj.VITE_PROJECT_ID || "").trim() : "";
  const projectId = winProj || envProj || DEFAULT_PROJECT_ID;

  return apiUrl && projectId ? `${apiUrl}/forms/${projectId}` : "";
};

export const okOrThrow = (res: Response) => {
  if (!res.ok) throw new Error(`Form not sent (${res.status})`);
  return res;
};

const formOf = (target: Element | null) => (target instanceof HTMLFormElement ? target : (target?.closest("form") ?? null));

const fieldsOf = (form: HTMLFormElement) => {
  const fields: Record<string, string> = {};
  new FormData(form).forEach((value, key) => {
    if (typeof value !== "string") return;
    fields[key] = key in fields ? `${fields[key]}, ${value}` : value;
  });
  return fields;
};

const LOADED_AT = Date.now();

export async function submitForm(source: Element | Record<string, string>, startedAt = LOADED_AT): Promise<SubmitResult> {
  const endpoint = formEndpoint();
  if (!endpoint) return { ok: false, error: "This form is not connected yet." };
  const form = source instanceof Element ? formOf(source) : null;
  const rawFields = source instanceof Element ? (form ? fieldsOf(form) : null) : { ...source };
  if (!rawFields) return { ok: false, error: "This form could not be read." };

  const fields: Record<string, string> = { ...rawFields };
  if ("_hp" in fields) {
    if (fields._hp) {
      return { ok: true };
    }
    delete fields._hp;
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        fields,
        _t: Math.max(1, Date.now() - startedAt),
        page: typeof window !== "undefined" ? window.location.pathname : "/",
      }),
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => null)) as { message?: unknown; error?: unknown } | null;
    const msg = typeof body?.message === "string" ? body.message : typeof body?.error === "string" ? body.error : null;
    return { ok: false, error: msg || "Your message could not be sent. Please try again." };
  } catch {
    return { ok: false, error: "Your message could not be sent. Check your connection and try again." };
  }
}

export async function sendForm(target: EventTarget | null): Promise<boolean> {
  const form = formOf(target instanceof Element ? target : null);
  if (!form) return false;
  const buttons = [...form.querySelectorAll<HTMLButtonElement | HTMLInputElement>("button[type=submit], button:not([type]), input[type=submit]")];
  buttons.forEach((b) => (b.disabled = true));
  form.setAttribute("aria-busy", "true");
  const result = await submitForm(form);
  form.removeAttribute("aria-busy");
  buttons.forEach((b) => (b.disabled = false));
  if (result.ok) return true;
  const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement>("input:not([type=hidden]):not([name=_hp]), textarea");
  if (field) {
    field.setCustomValidity(result.error);
    field.reportValidity();
    field.addEventListener("input", () => field.setCustomValidity(""), { once: true });
  }
  return false;
}

export function useSiteForm<T = Record<string, string>>(onSent?: (fields: T) => void) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const startedAt = useRef(LOADED_AT);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const fields = fieldsOf(form);
    setStatus("sending");
    setError("");
    void submitForm(fields, startedAt.current).then((result) => {
      if (result.ok) {
        setStatus("sent");
        onSent?.(fields as T);
        return;
      }
      setStatus("error");
      setError(result.error);
    });
  };

  const honeypot = createElement("input", {
    type: "text",
    name: "_hp",
    tabIndex: -1,
    autoComplete: "off",
    "aria-hidden": true,
    defaultValue: "",
    style: { position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0, pointerEvents: "none" },
  });

  return { status, error, onSubmit, honeypot, sending: status === "sending", sent: status === "sent", failed: status === "error" };
}
