const params = new URLSearchParams(
  typeof window !== "undefined" ? window.location.search : ""
);

const env = import.meta.env;

export const appParams = {
  appId: env.VITE_BASE44_APP_ID || params.get("app_id") || "",
  token:
    env.VITE_BASE44_TOKEN ||
    params.get("access_token") ||
    (typeof localStorage !== "undefined"
      ? localStorage.getItem("base44_access_token")
      : "") ||
    "",
  functionsVersion: env.VITE_BASE44_FUNCTIONS_VERSION || "",
  appBaseUrl: env.VITE_BASE44_APP_BASE_URL || "",
};
