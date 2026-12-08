export function isDark() {
  return document.documentElement.classList.contains("dark");
}

export function setTheme(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}

export function toggleTheme() {
  setTheme(!isDark());
  return isDark();
}
