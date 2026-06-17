/* ==========================================
   VoltShield - Main Application Logic
   ========================================== */

// Translation Dictionaries
const translations = {
    uz: {
        search_placeholder: "Elektr shitlarini qidirish...",
        toggle_theme: "Mavzuni o'zgartirish",
        hot_deal: "Maxsus Taklif!",
        hero_title: "Xavfsiz va Sifatli Elektr Shitlari",
        hero_subtitle: "Sanoat ob'ektlari, ko'p qavatli uylar va mahallalar uchun (tok va svet taqsimlovchi) GRSh, VRU hamda hisoblagich shitlari kafolat bilan.",
        sale_ends: "Chegirma tugashiga qoldi:",
        hours: "soat",
        minutes: "daqiqa",
        seconds: "soniya",
        shop_now: "Katalogga o'tish",
        our_catalog: "Mahsulotlarimiz",
        cat_all: "Barchasi",
        cat_industrial: "Sanoat shitlari",
        cat_distribution: "Taqsimlash shitlari",
        cat_metering: "Hisob-kitob shitlari",
        cat_components: "Butlovchilar",
        sort_by: "Saralash:",
        sort_default: "Standart",
        sort_price_low: "Narx: Pastdan Yuqoriga",
        sort_price_high: "Narx: Yuqoridan Pastga",
        sort_rating: "Reyting bo'yicha",
        shopping_cart: "Savat",
        subtotal: "Jami summa:",
        discount: "Chegirma:",
        total: "To'lanadigan summa:",
        checkout_now: "Rasmiylashtirish",
        checkout_title: "Buyurtmani rasmiylashtirish",
        label_name: "Buyurtmachi (F.I.Sh. yoki Kompaniya)",
        label_phone: "Telefon raqamingiz",
        label_address: "Yetkazib berish/O'rnatish manzili",
        promo_label: "Promo kod (Ixtiyoriy)",
        apply: "Kiritish",
        items_total: "Mahsulotlar summasi:",
        promo_discount: "Promo kod chegirmasi:",
        final_total: "Jami to'lov:",
        place_order: "Buyurtma berish",
        order_success: "Buyurtmangiz qabul qilindi!",
        order_success_desc: "Muhandislarimiz tez orada siz bilan bog'lanishadi. Buyurtma holatini quyida kuzatishingiz mumkin.",
        order_status: "Buyurtma holati:",
        status_placed: "Qabul qilindi",
        status_packing: "Yig'ilmoqda",
        status_delivering: "Yetkazilmoqda",
        continue_shopping: "Katalogga qaytish",
        footer_desc: "O'zbekistondagi eng yirik elektr shitlar, taqsimlash shkaflari va tok uskunalari yetkazib beruvchi do'koni. Sifat va xavfsizlik — bosh maqsadimiz.",
        footer_categories: "Kategoriyalar",
        footer_contact: "Aloqa bo'limi",
        all_rights: "Barcha huquqlar himoyalangan.",
        specs_title: "Texnik parametrlar:",
        add_to_cart: "Buyurtma berish",
        cart_empty: "Savat bo'sh",
        cart_empty_desc: "Hozircha savatingizga hech qanday shit yoki jihoz qo'shilmagan.",
        toast_added: "mahsuloti savatga qo'shildi!",
        toast_removed: "mahsuloti savatdan olib tashlandi!",
        toast_promo_valid: "Promo kod tasdiqlandi! Chegirma: ",
        toast_promo_invalid: "Noto'g'ri promo kod!",
        toast_order_success: "Buyurtmangiz rasmiylashtirildi, yig'ish boshlandi!",
        currency: "UZS",
        rating_out_of: "dan",
        in_stock: "Sotuvda bor"
    },
    en: {
        search_placeholder: "Search electrical panels...",
        toggle_theme: "Change theme",
        hot_deal: "Special Offer!",
        hero_title: "Reliable and Safe Electrical Panels",
        hero_subtitle: "All types of electrical switchboards, distribution cabinets, and metering boxes with warranty for industrial facilities, buildings, and neighborhoods.",
        sale_ends: "Offer ends in:",
        hours: "hours",
        minutes: "minutes",
        seconds: "seconds",
        shop_now: "View Catalog",
        our_catalog: "Our Products",
        cat_all: "All Panels",
        cat_industrial: "Industrial Panels",
        cat_distribution: "Distribution Boards",
        cat_metering: "Metering Cabinets",
        cat_components: "Components",
        sort_by: "Sort by:",
        sort_default: "Default",
        sort_price_low: "Price: Low to High",
        sort_price_high: "Price: High to Low",
        sort_rating: "By Rating",
        shopping_cart: "Cart",
        subtotal: "Subtotal:",
        discount: "Discount:",
        total: "Total:",
        checkout_now: "Order Panel Assembly",
        checkout_title: "Confirm Your Order",
        label_name: "Customer (Full Name or Company)",
        label_phone: "Phone Number",
        label_address: "Delivery/Installation Address",
        promo_label: "Promo Code (Optional)",
        apply: "Apply",
        items_total: "Items Total:",
        promo_discount: "Promo Discount:",
        final_total: "Total Payment:",
        place_order: "Submit Order",
        order_success: "Order Placed Successfully!",
        order_success_desc: "Our assembly engineers will contact you shortly. You can track your panel assembly status below.",
        order_status: "Order Status:",
        status_placed: "Accepted",
        status_packing: "Assembling",
        status_delivering: "Delivering",
        continue_shopping: "Back to Catalog",
        footer_desc: "The largest electrical panels, distribution cabinets, and power equipment supplier store in Uzbekistan. Quality and safety are our main goals.",
        footer_categories: "Categories",
        footer_contact: "Contact Us",
        all_rights: "All rights reserved.",
        specs_title: "Technical Parameters:",
        add_to_cart: "Add to Order",
        cart_empty: "Cart is Empty",
        cart_empty_desc: "You haven't added any electrical boxes or components yet.",
        toast_added: "added to cart!",
        toast_removed: "removed from cart!",
        toast_promo_valid: "Promo code applied! Discount: ",
        toast_promo_invalid: "Invalid promo code!",
        toast_order_success: "Your order has been placed, panel assembly started!",
        currency: "UZS",
        rating_out_of: "of",
        in_stock: "In stock"
    },
    ru: {
        search_placeholder: "Поиск электрощитов...",
        toggle_theme: "Сменить тему",
        hot_deal: "Специальное Предложение!",
        hero_title: "Надежные и Безопасные Электрощиты",
        hero_subtitle: "Все виды электрических щитов, распределительных шкафов и счетчиков с гарантией для промышленных объектов, зданий и кварталов.",
        sale_ends: "До конца акции осталось:",
        hours: "ч",
        minutes: "мин",
        seconds: "сек",
        shop_now: "Перейти к каталогу",
        our_catalog: "Наша Продукция",
        cat_all: "Все щиты",
        cat_industrial: "Промышленные щиты",
        cat_distribution: "Распределительные щиты",
        cat_metering: "Щиты учета",
        cat_components: "Комплектующие",
        sort_by: "Сортировка:",
        sort_default: "По умолчанию",
        sort_price_low: "Цена: от дешевых",
        sort_price_high: "Цена: от дорогих",
        sort_rating: "По рейтингу",
        shopping_cart: "Корзина",
        subtotal: "Сумма:",
        discount: "Скидка:",
        total: "Итого к оплате:",
        checkout_now: "Оформить сборку щита",
        checkout_title: "Оформление заказа",
        label_name: "Заказчик (Ф.И.О. или Компания)",
        label_phone: "Номер телефона",
        label_address: "Адрес доставки/установки",
        promo_label: "Промокод (Необязательно)",
        apply: "Применить",
        items_total: "Стоимость товаров:",
        promo_discount: "Скидка по промокоду:",
        final_total: "Итого к оплате:",
        place_order: "Подтвердить заказ",
        order_success: "Ваш заказ принят!",
        order_success_desc: "Наши инженеры-сборщики свяжутся с вами в ближайшее время. Вы можете отслеживать статус сборки ниже.",
        order_status: "Статус заказа:",
        status_placed: "Принят",
        status_packing: "Сборка",
        status_delivering: "Доставка",
        continue_shopping: "Вернуться в каталог",
        footer_desc: "Крупнейший магазин поставок электрических щитов, распределительных шкафов и силового оборудования в Узбекистане. Качество и безопасность — наша цель.",
        footer_categories: "Категории",
        footer_contact: "Контакты",
        all_rights: "Все права защищены.",
        specs_title: "Технические параметры:",
        add_to_cart: "Добавить к заказу",
        cart_empty: "Корзина пуста",
        cart_empty_desc: "Вы еще не добавили ни одного щита или комплектующего в корзину.",
        toast_added: "добавлен в корзину!",
        toast_removed: "удален из корзины!",
        toast_promo_valid: "Промокод применен! Скидка: ",
        toast_promo_invalid: "Неверный промокод!",
        toast_order_success: "Ваш заказ оформлен, сборка щита началась!",
        currency: "сум",
        rating_out_of: "из",
        in_stock: "В наличии"
    }
};

// Application State
let currentLang = localStorage.getItem("electroPulse_lang") || "uz";
let currentTheme = localStorage.getItem("electroPulse_theme") || "dark";
let cart = JSON.parse(localStorage.getItem("electroPulse_cart")) || [];
let activeCategory = "all";
let activeSort = "default";
let promoApplied = false;
let promoDiscount = 0; // percentage (e.g., 20)
let promoCodeValue = "";

// Product Database (Electrical Panels & Components)
const products = [
    {
        id: "p1",
        name: "GRSh-1600A (Bosh Taqsimlash Shiti)",
        category: "industrial",
        price: 24500000,
        oldPrice: 29900000,
        image: "assets/main_distribution.png",
        rating: 4.9,
        badge_uz: "SANOAT HIT",
        badge_en: "HEAVY POWER",
        badge_ru: "ГРЩ 1600А",
        specs: {
            "Tok kuchi / Rated Current": "1600 A",
            "Kuchlanish / Voltage": "380 V / 50 Hz",
            "Himoya darajasi / IP Rating": "IP54 (Tashqi/Ichki)",
            "Gabaritlari / Dimensions": "2000x800x600 mm"
        },
        desc: {
            uz: "Yirik sanoat korxonalari, zavodlar va ko'p qavatli binolar uchun bosh elektr taqsimlash shkabi. Yuqori sifatli mis shinalar va himoya avtomatlari o'rnatilgan.",
            en: "Main distribution cabinet (GRSh) for large industrial enterprises and multi-story buildings. Equipped with high-quality copper busbars and protective breakers.",
            ru: "Главный распределительный щит (ГРЩ) для крупных промышленных предприятий и многоэтажных зданий. Оснащен медными шинами и автоматами защиты."
        }
    },
    {
        id: "p2",
        name: "VRU-400A (Kirish-Taqsimlash Uskunasi)",
        category: "industrial",
        price: 14800000,
        oldPrice: 16900000,
        image: "assets/vru_panel.png",
        rating: 4.8,
        badge_uz: "STANDART",
        badge_en: "POPULAR",
        badge_ru: "ВРУ 400А",
        specs: {
            "Tok kuchi / Rated Current": "400 A",
            "Fazalar soni / Phases": "3-faza (380V)",
            "Himoya darajasi / IP Rating": "IP31 (bino ichi)",
            "Avtomatlar / Breakers": "Chint / Schneider Electric"
        },
        desc: {
            uz: "Turar joy binolari va ofislar uchun kirish-taqsimlash paneli. Elektr hisoblagich ulanish joyi va yuklama kommutatsiyasi mavjud.",
            en: "Entry-distribution unit (VRU) for residential buildings and offices. Includes space for electrical meter and load commutation switchgear.",
            ru: "Вводно-распределительное устройство (ВРУ) для жилых зданий и офисов. Предусмотрено место для счетчика электроэнергии и коммутации нагрузок."
        }
    },
    {
        id: "p3",
        name: "ShUR-Mahalla (Ko'cha Nimstansiya Shiti)",
        category: "metering",
        price: 4200000,
        oldPrice: 4900000,
        image: "assets/neighborhood_box.png",
        rating: 4.7,
        badge_uz: "MAHALLA UCHUN",
        badge_en: "STREET IP65",
        badge_ru: "ШУР УЛИЧНЫЙ",
        specs: {
            "Himoya darajasi / IP Rating": "IP65 (Tashqi muhit)",
            "Korpus / Enclosure": "Zanglamaydigan po'lat 1.5mm",
            "Hisoblagich / Metering": "ASKUE smart hisoblagichbop",
            "Qulflash / Lock": "Vandalga qarshi maxsus qulf"
        },
        desc: {
            uz: "Ko'chada, simyog'ochlarda yoki transformator podstansiyasi yonida o'rnatiladigan mahalla svetini taqsimlash va hisoblash shiti. Har qanday ob-havoga chidamli.",
            en: "Neighborhood power distribution and metering cabinet installed outdoors on poles or near transformers. High weather resistance (IP65).",
            ru: "Уличный распределительный щит учета (ШУР) для установки на столбах или рядом с трансформаторами в жилых кварталах. Всепогодный корпус IP65."
        }
    },
    {
        id: "p4",
        name: "ShK-18 (Uydagi Avtomatlar Qutisi)",
        category: "distribution",
        price: 480000,
        oldPrice: 600000,
        image: "assets/home_panel.png",
        rating: 4.9,
        badge_uz: "XONADON",
        badge_en: "INDOOR",
        badge_ru: "ЩИТОК КВАРТИРНЫЙ",
        specs: {
            "Sig'imi / Capacity": "18 DIN modul",
            "Turi / Mounting": "Devor ichiga o'rnatiladigan (Flush)",
            "Material": "ABS plastik (yonmaydigan)",
            "Himoya darajasi / IP Rating": "IP41"
        },
        desc: {
            uz: "Xonadon ichidagi yoritish, svet va rozetkalarni boshqaruvchi ixcham avtomat qutisi. Zamonaviy dizayn, oson va xavfsiz montaj qilinadi.",
            en: "Compact indoor consumer unit (breaker box) for managing apartment lighting and sockets. Modern design, easy installation.",
            ru: "Компактный квартирный щиток (ШК) на 18 модулей для управления освещением и розетками. Современный дизайн, простой монтаж."
        }
    },
    {
        id: "p5",
        name: "ShU-Nasos (Nasos Avtomatika Shiti)",
        category: "industrial",
        price: 6500000,
        oldPrice: 7500000,
        image: "assets/main_distribution.png",
        rating: 4.6,
        badge_uz: "AVTOMATIKA",
        badge_en: "PUMP CONTROL",
        badge_ru: "ЩИТ УПРАВЛЕНИЯ",
        specs: {
            "Boshqaruv / Control": "Rele va Kontaktorsiz avtomatika",
            "Nasoslar / Motors": "2 ta nasosgacha boshqarish",
            "Datchiklar / Sensors": "Quruq yurish va bosim sensorlari",
            "Himoya / Protection": "Termoreleli dvigatel himoyasi"
        },
        desc: {
            uz: "Suv nasoslari yoki ventilyatorlarni avtomatik yoqish/o'chirish va himoya qilish shiti. Indikator chiroqlari va favqulodda to'xtatish tugmasi mavjud.",
            en: "Pump and fan control panel with automatic start/stop and motor protection. Features running indicators and emergency stop button.",
            ru: "Щит управления насосами (ШУ) для автоматического запуска/останова и защиты электродвигателей. Имеет световую индикацию и кнопку аварийной остановки."
        }
    },
    {
        id: "p6",
        name: "ShR-48 (Qavatlararo Taqsimlash Shiti)",
        category: "distribution",
        price: 1800000,
        oldPrice: 2200000,
        image: "assets/vru_panel.png",
        rating: 4.7,
        badge_uz: "METALL KORPUS",
        badge_en: "METAL SHIELD",
        badge_ru: "ШР 48 МОДУЛЕЙ",
        specs: {
            "Sig'imi / Capacity": "48 DIN modul",
            "Material": "Metall 1.2 mm (polimer bo'yoqli)",
            "Qulf / Lock": "Kalitli metall qulfli",
            "Himoya darajasi / IP Rating": "IP40"
        },
        desc: {
            uz: "Ko'p qavatli binolarda qavatlararo elektr liniyalarini taqsimlash va himoya avtomatlarini o'rnatish uchun metall korpusli mustahkam shit.",
            en: "Distribution panel (ShR) for dividing power lines between floors in multi-story residential or commercial buildings. Robust metal frame.",
            ru: "Распределительный металлический щит (ШР) на 48 модулей для поэтажного распределения силовых линий в многоэтажных зданиях."
        }
    },
    {
        id: "p7",
        name: "ShU-Ko'cha (Ko'cha Yoritish Boshqaruv Shiti)",
        category: "metering",
        price: 3400000,
        oldPrice: 3900000,
        image: "assets/neighborhood_box.png",
        rating: 4.8,
        badge_uz: "FOTO-TAYMER",
        badge_en: "STREET LIGHTS",
        badge_ru: "ЩУО СВЕТ",
        specs: {
            "Nazorat / Control": "Fotosensor va Taymerli boshqaruv",
            "Rejim / Modes": "Avtomatik / Qo'lda boshqarish",
            "Himoya darajasi / IP Rating": "IP54 tashqi himoya",
            "Yuklama / Load": "3x63 A gacha liniyalar"
        },
        desc: {
            uz: "Mahalla ko'chalari va yo'llarini yoritish tizimini taymer yoki yorug'lik datchigi orqali avtomatik yoqib-o'chiradigan maxsus shit.",
            en: "Street lighting control panel that automatically switches lights on/off using timers or ambient light photosensors.",
            ru: "Щит управления уличным освещением (ШУО) с фотореле и таймером для автоматического включения ночного освещения в кварталах."
        }
    },
    {
        id: "p8",
        name: "Avtomat O'chirgich (3-Faza, 250A)",
        category: "components",
        price: 850000,
        oldPrice: 1100000,
        image: "assets/home_panel.png",
        rating: 4.8,
        badge_uz: "BUTLOVCHI",
        badge_en: "BREAKER MCCB",
        badge_ru: "АВТОМАТ 250А",
        specs: {
            "Tok kuchi / Rated Current": "250 A",
            "Faza / Poles": "3 Kutbli (3P)",
            "Ulanish kuchi / Breaking Cap": "36 kA",
            "Turi / Type": "Molded Case Circuit Breaker (MCCB)"
        },
        desc: {
            uz: "Katta elektr shitlari uchun mo'ljallangan, tarmoqni qisqa tutashuv va ortiqcha yuklanishdan himoya qiluvchi kuchli sanoat avtomati.",
            en: "Industrial molded case circuit breaker (MCCB) for heavy panels, protecting the electrical grid from overloads and short circuits.",
            ru: "Промышленный автоматический выключатель (3P, 250А) в литом корпусе для защиты силовых щитов от перегрузок и КЗ."
        }
    }
];

// DOM Elements
const bodyEl = document.body;
const langBtns = document.querySelectorAll(".lang-btn");
const themeToggleBtn = document.getElementById("theme-toggle");
const cartToggleBtn = document.getElementById("cart-toggle-btn");
const cartCloseBtn = document.getElementById("cart-close-btn");
const cartOverlay = document.getElementById("cart-overlay");
const cartDrawer = document.getElementById("cart-drawer");
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryFilterBtns = document.querySelectorAll("#categories-filter .filter-btn");
const sortSelect = document.getElementById("sort-select");

// Cart Elements
const cartItemsContainer = document.getElementById("cart-items");
const cartBadge = document.getElementById("cart-badge");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartDiscountEl = document.getElementById("cart-discount");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// Modals
const detailsModal = document.getElementById("details-modal");
const detailsOverlay = document.getElementById("details-overlay");
const detailsCloseBtn = document.getElementById("details-close-btn");
const detailsContent = document.getElementById("details-modal-content");

const checkoutModal = document.getElementById("checkout-modal");
const checkoutOverlay = document.getElementById("checkout-overlay");
const checkoutCloseBtn = document.getElementById("checkout-close-btn");
const checkoutForm = document.getElementById("checkout-form");
const promoCodeInput = document.getElementById("promo-code");
const applyPromoBtn = document.getElementById("apply-promo-btn");
const promoMessage = document.getElementById("promo-message");
const checkoutSubtotal = document.getElementById("checkout-subtotal");
const checkoutDiscount = document.getElementById("checkout-discount");
const checkoutTotal = document.getElementById("checkout-total");

const successModal = document.getElementById("success-modal");
const successOverlay = document.getElementById("success-overlay");
const successCloseBtn = document.getElementById("success-close-btn");

// Countdown Timer
const timerHours = document.getElementById("timer-hours");
const timerMinutes = document.getElementById("timer-minutes");
const timerSeconds = document.getElementById("timer-seconds");

// ==========================================
// Initialization
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);
    applyTheme(currentTheme);
    renderProducts();
    updateCartUI();
    initCountdown();
    setupEventListeners();
});

// ==========================================
// Setup Listeners
// ==========================================
function setupEventListeners() {
    // Language Switcher
    langBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang");
            langBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            applyLanguage(lang);
        });
    });

    // Theme Toggle
    themeToggleBtn.addEventListener("click", () => {
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
    });

    // Cart Drawer Toggle
    cartToggleBtn.addEventListener("click", toggleCartDrawer);
    cartCloseBtn.addEventListener("click", toggleCartDrawer);
    cartOverlay.addEventListener("click", toggleCartDrawer);

    // Search Filtering
    searchInput.addEventListener("input", () => {
        renderProducts();
    });

    // Category Filtering
    categoryFilterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            categoryFilterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-category");
            renderProducts();
        });
    });

    // Footer link category filter support
    document.querySelectorAll(".category-link").forEach(link => {
        link.addEventListener("click", (e) => {
            const cat = link.getAttribute("data-category");
            const filterBtn = document.querySelector(`.filter-btn[data-category="${cat}"]`);
            if (filterBtn) {
                filterBtn.click();
            }
        });
    });

    // Sorting
    sortSelect.addEventListener("change", () => {
        activeSort = sortSelect.value;
        renderProducts();
    });

    // Details Modal Closing
    detailsCloseBtn.addEventListener("click", () => closeModal(detailsModal));
    detailsOverlay.addEventListener("click", () => closeModal(detailsModal));

    // Checkout Modal Opening & Closing
    checkoutBtn.addEventListener("click", () => {
        toggleCartDrawer();
        openCheckoutModal();
    });
    checkoutCloseBtn.addEventListener("click", () => closeModal(checkoutModal));
    checkoutOverlay.addEventListener("click", () => closeModal(checkoutModal));

    // Promo Code Application
    applyPromoBtn.addEventListener("click", applyPromoCode);

    // Checkout Form Submission
    checkoutForm.addEventListener("submit", handleCheckoutSubmit);

    // Success Modal Closing
    successCloseBtn.addEventListener("click", () => {
        closeModal(successModal);
        resetTrackerState();
    });
    successOverlay.addEventListener("click", () => {
        closeModal(successModal);
        resetTrackerState();
    });
}

// ==========================================
// Theme Logic
// ==========================================
function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem("electroPulse_theme", theme);
    const icon = themeToggleBtn.querySelector("i");

    if (theme === "light") {
        bodyEl.classList.remove("dark-theme");
        bodyEl.classList.add("light-theme");
        icon.className = "fa-solid fa-sun";
    } else {
        bodyEl.classList.remove("light-theme");
        bodyEl.classList.add("dark-theme");
        icon.className = "fa-solid fa-moon";
    }
}

// ==========================================
// Language Translation Logic
// ==========================================
function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("electroPulse_lang", lang);

    // Update active button state on reload
    langBtns.forEach(btn => {
        if (btn.getAttribute("data-lang") === lang) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    // Translate standard elements
    document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // Translate Placeholders
    document.querySelectorAll("[data-translate-placeholder]").forEach(el => {
        const key = el.getAttribute("data-translate-placeholder");
        if (translations[lang][key]) {
            el.setAttribute("placeholder", translations[lang][key]);
        }
    });

    // Translate Titles
    document.querySelectorAll("[data-translate-title]").forEach(el => {
        const key = el.getAttribute("data-translate-title");
        if (translations[lang][key]) {
            el.setAttribute("title", translations[lang][key]);
        }
    });

    // Redraw catalog to show localized names and specifications
    renderProducts();
    updateCartUI();
}

// Format numbers as currency UZS
function formatCurrency(number) {
    const suffix = translations[currentLang].currency;
    return number.toLocaleString('ru-RU') + " " + suffix;
}

// ==========================================
// Product Grid Rendering
// ==========================================
function renderProducts() {
    productGrid.innerHTML = "";
    
    // Filter by search and category
    const query = searchInput.value.toLowerCase().trim();
    let filtered = products.filter(p => {
        const matchesCategory = activeCategory === "all" || p.category === activeCategory;
        const matchesSearch = p.name.toLowerCase().includes(query) || 
                              (p.desc[currentLang] && p.desc[currentLang].toLowerCase().includes(query));
        return matchesCategory && matchesSearch;
    });

    // Sort products
    if (activeSort === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (activeSort === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (activeSort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        productGrid.innerHTML = `
            <div class="cart-empty-state" style="grid-column: 1/-1; padding: 60px 0;">
                <i class="fa-solid fa-magnifying-glass-minus"></i>
                <p>${currentLang === 'uz' ? 'Elektr shitlari topilmadi' : currentLang === 'ru' ? 'Щиты не найдены' : 'No panels found'}</p>
            </div>
        `;
        return;
    }

    filtered.forEach(p => {
        const badge = p[`badge_${currentLang}`];
        const ratingText = `${p.rating} ${translations[currentLang].rating_out_of} 5.0`;
        
        const card = document.createElement("div");
        card.className = "product-card";
        card.setAttribute("data-id", p.id);
        
        // Custom interactive glowing mouse-movement border logic
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });

        card.innerHTML = `
            ${badge ? `<div class="product-card-badge">${badge}</div>` : ''}
            <div class="product-card-img-wrapper" onclick="openDetailsModal('${p.id}')">
                <img src="${p.image}" alt="${p.name}" class="product-card-img">
            </div>
            <div class="product-card-info">
                <span class="product-card-category">${translations[currentLang][`cat_${p.category}`] || p.category}</span>
                <h3 class="product-card-title" onclick="openDetailsModal('${p.id}')">${p.name}</h3>
                <div class="product-card-rating">
                    <i class="fa-solid fa-star"></i>
                    <span>${ratingText}</span>
                </div>
                <div class="product-card-footer">
                    <div class="product-card-price-group">
                        ${p.oldPrice ? `<span class="product-card-old-price">${formatCurrency(p.oldPrice)}</span>` : ''}
                        <span class="product-card-price">${formatCurrency(p.price)}</span>
                    </div>
                    <button class="product-card-add-btn" onclick="addToCart('${p.id}')" title="${translations[currentLang].add_to_cart}">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// ==========================================
// Cart Management System
// ==========================================
function toggleCartDrawer() {
    cartDrawer.classList.toggle("open");
}

// Add Item
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cartItemIndex = cart.findIndex(item => item.id === productId);

    if (cartItemIndex > -1) {
        cart[cartItemIndex].quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showToast(`${product.name} ${translations[currentLang].toast_added}`, "success");
}

function changeQuantity(productId, delta) {
    const cartItemIndex = cart.findIndex(item => item.id === productId);
    if (cartItemIndex === -1) return;

    cart[cartItemIndex].quantity += delta;

    if (cart[cartItemIndex].quantity <= 0) {
        const removedItemName = cart[cartItemIndex].name;
        cart.splice(cartItemIndex, 1);
        showToast(`${removedItemName} ${translations[currentLang].toast_removed}`, "warning");
    }

    saveCart();
    updateCartUI();
}

function removeFromCart(productId) {
    const cartItemIndex = cart.findIndex(item => item.id === productId);
    if (cartItemIndex === -1) return;
    
    const removedItemName = cart[cartItemIndex].name;
    cart.splice(cartItemIndex, 1);
    
    saveCart();
    updateCartUI();
    showToast(`${removedItemName} ${translations[currentLang].toast_removed}`, "warning");
}

function saveCart() {
    localStorage.setItem("electroPulse_cart", JSON.stringify(cart));
}

function updateCartUI() {
    // Update Badge count
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.innerText = totalCount;
    
    // Animate Badge
    cartBadge.style.animation = "none";
    setTimeout(() => {
        cartBadge.style.animation = "popBadge 0.3s forwards";
    }, 10);

    // Populate Cart List
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty-state">
                <i class="fa-solid fa-gears"></i>
                <p>${translations[currentLang].cart_empty}</p>
                <small>${translations[currentLang].cart_empty_desc}</small>
            </div>
        `;
        checkoutBtn.setAttribute("disabled", "true");
    } else {
        checkoutBtn.removeAttribute("disabled");
        cart.forEach(item => {
            const itemElement = document.createElement("div");
            itemElement.className = "cart-item";
            itemElement.innerHTML = `
                <div class="cart-item-img-wrapper">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <span class="cart-item-price">${formatCurrency(item.price)}</span>
                    <div class="cart-item-controls">
                        <div class="quantity-controller">
                            <button class="quantity-btn" onclick="changeQuantity('${item.id}', -1)">
                                <i class="fa-solid fa-minus"></i>
                            </button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="changeQuantity('${item.id}', 1)">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                        </div>
                        <button class="cart-item-remove-btn" onclick="removeFromCart('${item.id}')">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    // Calculations
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let discount = 0;
    
    if (promoApplied) {
        discount = Math.round(subtotal * (promoDiscount / 100));
    }
    
    const total = subtotal - discount;

    // Set side panel values
    cartSubtotalEl.innerText = formatCurrency(subtotal);
    cartDiscountEl.innerText = `-${formatCurrency(discount)}`;
    cartTotalEl.innerText = formatCurrency(total);

    // Set checkout modal values
    checkoutSubtotal.innerText = formatCurrency(subtotal);
    checkoutDiscount.innerText = `-${formatCurrency(discount)}`;
    checkoutTotal.innerText = formatCurrency(total);
}

// ==========================================
// Details Modal
// ==========================================
function openDetailsModal(productId) {
    const p = products.find(prod => prod.id === productId);
    if (!p) return;

    let specsHtml = "";
    for (const [key, val] of Object.entries(p.specs)) {
        specsHtml += `<li><strong>${key}:</strong> <span>${val}</span></li>`;
    }

    detailsContent.innerHTML = `
        <div class="modal-img-column">
            <img src="${p.image}" alt="${p.name}">
        </div>
        <div class="modal-info-column">
            <span class="modal-tag">${translations[currentLang][`cat_${p.category}`] || p.category}</span>
            <h2 class="modal-title">${p.name}</h2>
            <div class="product-card-rating" style="margin-bottom: 20px;">
                <i class="fa-solid fa-star"></i>
                <span style="font-size: 0.95rem; font-weight: 600;">${p.rating} ${translations[currentLang].rating_out_of} 5.0</span>
                <span style="color: var(--success-color); margin-left: 10px; font-size: 0.85rem; font-weight: 700; border: 1px solid var(--success-color); padding: 2px 8px; border-radius: 4px;">
                    <i class="fa-solid fa-check" style="color: var(--success-color); font-size: 0.8rem;"></i> ${translations[currentLang].in_stock}
                </span>
            </div>
            <div class="modal-price-row">
                <span class="modal-price">${formatCurrency(p.price)}</span>
                ${p.oldPrice ? `<span class="modal-old-price">${formatCurrency(p.oldPrice)}</span>` : ''}
            </div>
            <p class="modal-desc">${p.desc[currentLang]}</p>
            <div class="modal-specs-list">
                <h4>${translations[currentLang].specs_title}</h4>
                <ul>
                    ${specsHtml}
                </ul>
            </div>
            <button class="btn btn-primary btn-block btn-lg" onclick="addToCart('${p.id}'); closeModal(detailsModal);">
                <i class="fa-solid fa-file-invoice"></i>
                <span>${translations[currentLang].add_to_cart}</span>
            </button>
        </div>
    `;

    openModal(detailsModal);
}

function openModal(modal) {
    modal.classList.add("open");
}

function closeModal(modal) {
    modal.classList.remove("open");
}

// ==========================================
// Checkout System
// ==========================================
function openCheckoutModal() {
    promoCodeInput.value = promoCodeValue;
    if (promoApplied) {
        promoMessage.className = "promo-message success";
        promoMessage.innerText = `${translations[currentLang].toast_promo_valid} ${promoDiscount}%`;
    } else {
        promoMessage.className = "promo-message";
        promoMessage.innerText = "";
    }
    updateCartUI();
    openModal(checkoutModal);
}

function applyPromoCode() {
    const code = promoCodeInput.value.toUpperCase().trim();
    if (code === "SHIT20") {
        promoApplied = true;
        promoDiscount = 20;
        promoCodeValue = "SHIT20";
        promoMessage.className = "promo-message success";
        promoMessage.innerText = `${translations[currentLang].toast_promo_valid} 20%`;
        showToast(`${translations[currentLang].toast_promo_valid} 20%`, "success");
    } else if (code === "VOLT30") {
        promoApplied = true;
        promoDiscount = 30;
        promoCodeValue = "VOLT30";
        promoMessage.className = "promo-message success";
        promoMessage.innerText = `${translations[currentLang].toast_promo_valid} 30%`;
        showToast(`${translations[currentLang].toast_promo_valid} 30%`, "success");
    } else {
        promoApplied = false;
        promoDiscount = 0;
        promoCodeValue = "";
        promoMessage.className = "promo-message error";
        promoMessage.innerText = translations[currentLang].toast_promo_invalid;
        showToast(translations[currentLang].toast_promo_invalid, "error");
    }
    updateCartUI();
}

let trackingTimer = null;
function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    // Simulate order placement
    showToast(translations[currentLang].toast_order_success, "success");
    closeModal(checkoutModal);
    
    // Open Success Modal with Order Status Tracker
    openModal(successModal);
    
    // Start tracking simulation
    startOrderTrackingSimulation();

    // Reset Cart
    cart = [];
    saveCart();
    updateCartUI();
    checkoutForm.reset();
    promoApplied = false;
    promoDiscount = 0;
    promoCodeValue = "";
}

// Order Status Tracker Simulation (Switchboard assembly tracker)
function startOrderTrackingSimulation() {
    const bar = document.getElementById("tracker-bar");
    const stepPlaced = document.getElementById("step-placed");
    const stepPacking = document.getElementById("step-packing");
    const stepDelivering = document.getElementById("step-delivering");

    // Reset Tracker
    bar.style.width = "15%";
    stepPlaced.className = "tracker-step active";
    stepPacking.className = "tracker-step";
    stepDelivering.className = "tracker-step";

    // Step 2: Assembling (after 5 seconds)
    trackingTimer = setTimeout(() => {
        bar.style.width = "50%";
        stepPlaced.className = "tracker-step completed";
        stepPacking.className = "tracker-step active";
        
        // Step 3: Delivering (after 10 seconds)
        trackingTimer = setTimeout(() => {
            bar.style.width = "100%";
            stepPacking.className = "tracker-step completed";
            stepDelivering.className = "tracker-step active";
        }, 5000);

    }, 5000);
}

function resetTrackerState() {
    if (trackingTimer) {
        clearTimeout(trackingTimer);
    }
}

// ==========================================
// Countdown Timer (Flash Sale)
// ==========================================
function initCountdown() {
    let countdownHours = 2;
    let countdownMinutes = 45;
    let countdownSeconds = 50;

    function updateTimer() {
        countdownSeconds--;
        if (countdownSeconds < 0) {
            countdownSeconds = 59;
            countdownMinutes--;
            if (countdownMinutes < 0) {
                countdownMinutes = 59;
                countdownHours--;
                if (countdownHours < 0) {
                    // Reset timer to simulate 3h sale
                    countdownHours = 3;
                    countdownMinutes = 00;
                    countdownSeconds = 00;
                }
            }
        }

        timerHours.innerText = String(countdownHours).padStart(2, "0");
        timerMinutes.innerText = String(countdownMinutes).padStart(2, "0");
        timerSeconds.innerText = String(countdownSeconds).padStart(2, "0");
    }

    timerHours.innerText = String(countdownHours).padStart(2, "0");
    timerMinutes.innerText = String(countdownMinutes).padStart(2, "0");
    timerSeconds.innerText = String(countdownSeconds).padStart(2, "0");

    setInterval(updateTimer, 1000);
}

// ==========================================
// Toast Alerts Controller
// ==========================================
function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let iconClass = "fa-info-circle";
    if (type === "success") iconClass = "fa-circle-check";
    if (type === "error") iconClass = "fa-circle-xmark";
    if (type === "warning") iconClass = "fa-triangle-exclamation";

    toast.innerHTML = `
        <i class="fa-solid ${iconClass}"></i>
        <div class="toast-body">${message}</div>
    `;

    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add("show");
    }, 10);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3500);
}
