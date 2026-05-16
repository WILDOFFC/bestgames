// ========== ТЕМА ОФОРМЛЕНИЯ ==========

// Получаем элемент выбора темы
let themeSelector = document.getElementById("themeSelector");

// Функция сохранения темы в localStorage и перезагрузки страницы
const saveTheme = (theme) => {
  localStorage.setItem("site-theme", theme);
  window.location.reload();
};

// Обработчик события изменения темы
themeSelector.addEventListener("change", (event) => {
  saveTheme(event.target.value);
});

// Функция загрузки сохранённой темы при загрузке страницы
const loadTheme = () => {
  const key = "site-theme";
  const saved = localStorage.getItem(key);
  // Если тема не сохранена, устанавливаем тёмную тему по умолчанию
  if (!saved) {
    localStorage.setItem("site-theme", "dark");
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    // Применяем сохранённую тему
    document.documentElement.setAttribute("data-theme", saved);
  }
  // Устанавливаем значение селектора
  themeSelector.value = saved;
};

// Загружаем тему при загрузке страницы
loadTheme();

// ========== СЛАЙДЕР ИГРОВЫХ КАРТОЧЕК ==========

// Функция инициализации слайдера
const initSlider = () => {
  // Получаем контейнер слайдера
  const sliderContainer = document.querySelector(".slider-container");
  // Получаем стрелку влево
  const arrowLeft = document.querySelector(".slider-arrow--left");
  // Получаем стрелку вправо
  const arrowRight = document.querySelector(".slider-arrow--right");

  // Проверяем наличие элементов управления слайдером
  if (!sliderContainer || !arrowLeft || !arrowRight) return;

  // Обработчик клика на стрелку вправо
  arrowRight.addEventListener("click", () => {
    // Получаем первую карточку
    const firstCard = sliderContainer.querySelector(".slider-game-card");
    if (firstCard) {
      // Перемещаем первую карточку в конец (эффект листания вправо)
      sliderContainer.appendChild(firstCard);
    }
  });

  // Обработчик клика на стрелку влево
  arrowLeft.addEventListener("click", () => {
    // Получаем все карточки
    const cards = sliderContainer.querySelectorAll(".slider-game-card");
    if (cards.length > 0) {
      // Получаем последнюю карточку
      const lastCard = cards.at(-1);
      // Перемещаем последнюю карточку в начало (эффект листания влево)
      sliderContainer.insertBefore(lastCard, cards[0]);
    }
  });
};

// Инициализируем слайдер
initSlider();
