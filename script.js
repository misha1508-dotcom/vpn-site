document.addEventListener('DOMContentLoaded', () => {
    // === КОНФИГУРАЦИЯ ПРОЕКТА ===

    // Ссылка на конфиг (VLESS)
    const vpnConfigUrl = "vless://1357f4e3-f0a1-4afb-96e3-3500bd95442f@72.56.123.161:443?encryption=none&security=reality&sni=vpnmishafree.ru&fp=chrome&pbk=_DpYWMGUzXaFZUkGlTWsAi53mKPDkUon8dfzO-4b1k8&sid=1a569677ab26924e&type=tcp&headerType=none#iphone-main";

    // Ссылка на роутинг для Госуслуг и банков
    // Замените на реальную ссылку, если она есть (например, happ://add-routing?url=...)
    // Если ссылки нет, оставьте пустой — тогда пользователю просто покажется инструкция.
    const routingUrl = "";


    const addConfigBtn = document.getElementById('add-config-btn');
    const routeBtn = document.getElementById('route-btn');

    // === ЛОГИКА АВАТАРА ===
    const avatarImg = document.getElementById('profile-avatar');
    const avatarUpload = document.getElementById('avatar-upload');

    // Загрузка сохраненного аватара из localStorage
    const savedAvatar = localStorage.getItem('vpnSiteAvatar');
    if (savedAvatar) {
        avatarImg.src = savedAvatar;
    }

    // Обработка загрузки нового аватара
    avatarUpload.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (event) {
                const dataUrl = event.target.result;
                avatarImg.src = dataUrl;
                // Сохраняем в localStorage чтобы аватарка оставалась при обновлении
                try {
                    localStorage.setItem('vpnSiteAvatar', dataUrl);
                } catch (err) {
                    console.warn("Файл слишком большой для localStorage");
                }
            };
            reader.readAsDataURL(file);
        }
    });

    // Кнопка 2: Добавить конфигурацию
    addConfigBtn.addEventListener('click', (e) => {
        e.preventDefault();

        // Визуальный feedback
        const originalText = addConfigBtn.innerText;
        addConfigBtn.innerText = "Открываем Happ...";
        addConfigBtn.style.background = "linear-gradient(135deg, #10b981, #059669)"; // Успешный зеленый

        // Попытка открыть приложение с конфигом: iOS (и само приложение) регистрирует схему vless://
        setTimeout(() => {
            window.location.href = vpnConfigUrl;
        }, 100);

        // Возврат кнопки в исходное состояние
        setTimeout(() => {
            addConfigBtn.innerText = originalText;
            addConfigBtn.style.background = ""; // Сброс инлайн-стиля
        }, 3000);
    });

    // Кнопка 3: Настроить роутинг
    routeBtn.addEventListener('click', (e) => {
        e.preventDefault();

        if (routingUrl && routingUrl.trim() !== "") {
            // Если есть прямая ссылка на добавление роутинга
            const originalText = routeBtn.innerText;
            routeBtn.innerText = "Открываем Happ...";
            routeBtn.style.background = "linear-gradient(135deg, #10b981, #059669)";

            setTimeout(() => {
                window.location.href = routingUrl;
            }, 100);

            setTimeout(() => {
                routeBtn.innerText = originalText;
                routeBtn.style.background = "";
            }, 3000);
        } else {
            // Иначе показываем простую инструкцию
            alert("Чтобы Сбербанк, ВТБ, Госуслуги и другие российские сайты работали без задержек, включите в приложении Happ маршрутизацию: \n\n1. Откройте приложение Happ\n2. Перейдите в раздел 'Роутинг' (Routing)\n3. Активируйте обход блокировок или добавьте правило 'Россия' в режим Direct.");
        }
    });
});
