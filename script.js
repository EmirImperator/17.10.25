// Переменная для хранения данных пользователей, загруженных из JSON
let USERS_DATA = [];

// Данные о товарах остаются в JS, так как они не были явно запрошены в отдельном JSON
const WATCHES_DATA = [
    { model: "SpeedMaster", brand: "Omega", price: "450 000 руб." },
    { model: "Submariner", brand: "Rolex", price: "800 000 руб." },
    { model: "Carrera", brand: "Tag Heuer", price: "250 000 руб." },
    { model: "Big Pilot", brand: "IWC", price: "600 000 руб." },
    { model: "Nautilus", brand: "Patek Philippe", price: "1 500 000 руб." }
];

// Получение элементов DOM
const loginForm = document.getElementById('login-form');
const loginPage = document.getElementById('login-page');
const shopPage = document.getElementById('shop-page');
const loginMessage = document.getElementById('login-message');
const welcomeMessage = document.getElementById('welcome-message');
const watchesContainer = document.getElementById('watches-container');

/**
 * Асинхронная функция для загрузки данных пользователей из data.json.
 * ⚠️ ТРЕБУЕТ ЗАПУСКА ЛОКАЛЬНОГО СЕРВЕРА!
 */
async function loadUsersData() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            // Если файл не найден или ошибка сервера
            throw new Error(`Ошибка загрузки: статус ${response.status}. Убедитесь, что запущен локальный сервер.`);
        }
        const data = await response.json();
        USERS_DATA = data.users || [];
        console.log("Данные пользователей успешно загружены.");
    } catch (error) {
        console.error("КРИТИЧЕСКАЯ ОШИБКА: ", error);
        loginMessage.textContent = 'Ошибка загрузки данных! (Проверьте Консоль и запустите сервер).';
        loginMessage.classList.remove('hidden');
    }
}

/**
 * Функция для создания и отображения карточек часов.
 */
function displayWatches(watches) {
    watchesContainer.innerHTML = '';
    watches.forEach(watch => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <h4>${watch.model}</h4>
            <p>Бренд: ${watch.brand}</p>
            <p class="price">${watch.price}</p>
            <button>Купить</button>
        `;
        watchesContainer.appendChild(card);
    });
}

/**
 * Главная функция для проверки логина и переключения страниц.
 */
function handleLogin(e) {
    e.preventDefault();

    const usernameInput = document.getElementById('login-username').value;
    const passwordInput = document.getElementById('login-password').value;

    // Сброс сообщения об ошибке
    loginMessage.classList.add('hidden');

    if (USERS_DATA.length === 0) {
        loginMessage.textContent = 'Данные пользователей не загружены. Пожалуйста, перезагрузите страницу (F5).';
        loginMessage.classList.remove('hidden');
        return;
    }

    // Поиск пользователя в загруженном массиве
    const user = USERS_DATA.find(u => 
        u.login === usernameInput && u.password === passwordInput
    );

    if (user) {
        // ✅ Успешный вход
        alert(`Успешно! Вы вошли как ${user.login}.`); 
        
        loginPage.classList.add('hidden');
        shopPage.classList.remove('hidden');
        
        welcomeMessage.textContent = `Добро пожаловать, ${user.name}!`;

        displayWatches(WATCHES_DATA);

    } else {
        // ❌ Ошибка входа
        loginMessage.textContent = 'Неверный логин или пароль.';
        loginMessage.classList.remove('hidden');
        
        // Скрыть сообщение об ошибке через 3 секунды
        setTimeout(() => {
            loginMessage.classList.add('hidden');
        }, 3000);
    }
}

// 4. Добавление слушателя события для формы входа
loginForm.addEventListener('submit', handleLogin);

// 5. Запуск загрузки данных при старте
loadUsersData();