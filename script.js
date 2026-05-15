let themeSelector = document.getElementById("themeSelector");

const saveTheme = (theme) => {
  localStorage.setItem("site-theme", theme);
  window.location.reload();
};

themeSelector.addEventListener("change", (event) => {
  saveTheme(event.target.value);
});

const loadTheme = () => {
  const key = "site-theme";
  const saved = localStorage.getItem(key);
  if (!saved) {
    localStorage.setItem("site-theme", "light");
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", saved);
  }
  themeSelector.value = saved;
};

loadTheme();
