export const TOKEN_KEY = "zentrax_token";
export const USER_KEY = "zentrax_user";
export const REMEMBER_KEY = "zentrax_remember";

export const getStorage = () =>
  localStorage.getItem(REMEMBER_KEY) === "false" ? window.sessionStorage : window.localStorage;

export const clearAuthStorage = () => {
  [window.localStorage, window.sessionStorage].forEach((storage) => {
    storage.removeItem(TOKEN_KEY);
    storage.removeItem(USER_KEY);
  });
};

