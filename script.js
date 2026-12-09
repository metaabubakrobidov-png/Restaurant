
"use strict";

// ============================================
// ROYAL RESTAURANT — COMPLETE JAVASCRIPT
// ============================================

const $ = id => document.getElementById(id);

const STORAGE = {
  cart: "royal_cart",
  orders: "royal_orders",
  bookings: "royal_bookings",
  theme: "royal_theme",
  language: "royal_language"
};

const money = amount =>
  new Intl.NumberFormat(
    currentLanguage === "en" ? "en-US" :
    currentLanguage === "ru" ? "ru-RU" : "uz-UZ"
  ).format(amount) + (
    currentLanguage === "uz" ? " so‘m" :
    currentLanguage === "ru" ? " сум" : " UZS"
  );

function loadData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

let currentLanguage = localStorage.getItem(STORAGE.language) || "uz";
let activeCategory = "all";
let cart = loadData(STORAGE.cart, []);
let reviewIndex = 0;
let toastTimer;

// ============================================
// TRANSLATIONS
// ============================================

const translations = {
  uz: {
    home:"Bosh sahifa",menu:"Menyu",about:"Biz haqimizda",
    gallery:"Galereya",reviews:"Sharhlar",contact:"Aloqa",
    cart:"Savat",
    heroEyebrow:"✦ ROYAL DINING EXPERIENCE ✦",
    heroTitle:'Ta\'mning haqiqiy <em>qirolligi</em>',
    heroDesc:"Har bir taomda san'at, har bir lahzada unutilmas taassurot.",
    viewMenu:"Menyuni ko‘rish",bookTable:"Stol band qilish",
    heroPoint1:"✦ Premium ta'm",heroPoint2:"✦ Nafis muhit",
    heroPoint3:"✦ Mukammal xizmat",
    introEyebrow:"BIZNING FALSAFAMIZ",
    introTitle:"Oddiy ovqatlanish emas,<br><em>bu — san'at.</em>",
    introDesc:"Eng sara mahsulotlar, mohir oshpazlar va betakror muhit bir joyda mujassam.",
    menuEyebrow:"ROYAL TASTE",menuTitle:"Bizning <em>menyu</em>",
    menuDesc:"Har bir taom mehr va mahorat bilan tayyorlanadi.",
    search:"🔍 Taom qidirish...",empty:"Taom topilmadi.",
    aboutEyebrow:"BIZ HAQIMIZDA",
    aboutTitle:"Har bir mehmon — <em>qirol.</em>",
    aboutDesc:"ROYAL RESTAURANT — nafislik, yuqori sifat va unutilmas ta'mlar uyg‘unligi. Biz mehmonlarimizga shunchaki taom emas, balki o‘ziga xos taassurot taqdim etamiz.",
    feature1Title:"Sara mahsulotlar",
    feature1Desc:"Har kuni yangi va sifatli masalliqlar.",
    feature2Title:"Mohir oshpazlar",
    feature2Desc:"Professional oshpazlar jamoasi.",
    feature3Title:"Premium xizmat",
    feature3Desc:"Har bir mehmon uchun alohida e'tibor.",
    visitUs:"Bizga tashrif buyuring",
    stat1:"Mamnun mijozlar",stat2:"Menyu mahsulotlari",
    stat3:"Professional oshpazlar",stat4:"Yillik tajriba",
    galleryEyebrow:"OUR ATMOSPHERE",
    galleryTitle:"Bizning <em>galereya</em>",
    galleryDesc:"ROYAL muhitini his qiling.",
    offersEyebrow:"EXCLUSIVE OFFERS",
    offersTitle:"Maxsus <em>takliflar</em>",
    familyTitle:"Oilaviy qirollik seti",
    familyDesc:"Butun oila uchun mazali va to‘yimli dasturxon.",
    vipTitle:"VIP kechki menyu",
    vipDesc:"O‘zgacha kecha uchun maxsus taomlar.",
    orderNow:"Buyurtma berish",
    reviewsEyebrow:"GUEST REVIEWS",
    reviewsTitle:"Mijozlarimiz <em>fikri</em>",
    bookingEyebrow:"RESERVE YOUR TABLE",
    bookingTitle:"Unutilmas kecha<br><em>sizni kutmoqda.</em>",
    bookingDesc:"O‘zingizga qulay vaqtni tanlang va stolingizni oldindan band qiling.",
    phoneInfo:"☎ +998 90 123 45 67",
    hoursInfo:"◷ Har kuni: 10:00 — 23:00",
    bookingFormTitle:"Stol band qilish",
    nameLabel:"Ism va familiya",
    namePlaceholder:"Ismingiz",
    phoneLabel:"Telefon raqam",
    dateLabel:"Sana",timeLabel:"Vaqt",
    guestsLabel:"Mehmonlar soni",
    guest1:"1 kishi",guest2:"2 kishi",guest3:"3 kishi",
    guest4:"4 kishi",guest5:"5 kishi",guest6:"6 kishi",
    guest8:"8 kishi",guest10:"10 kishi",
    noteLabel:"Qo‘shimcha izoh",
    notePlaceholder:"Maxsus talablaringiz...",
    submitBooking:"Stolni band qilish →",
    bookingNoteInfo:"Demo: bron ma'lumotlari ushbu brauzerda saqlanadi. Haqiqiy tasdiqlash uchun backend kerak.",
    contactEyebrow:"FIND US",
    contactTitle:"Biz bilan <em>bog‘laning</em>",
    addressInfo:"Manzil: Toshkent shahri, markaziy ko‘cha",
    contactPhone:"Telefon: +998 90 123 45 67",
    contactHours:"Ish vaqti: 10:00 — 23:00",
    mapButton:"Xaritada ko‘rish",
    footerSlogan:"Ta'mning haqiqiy qirolligi.",
    copyright:"© 2026 ROYAL RESTAURANT. Barcha huquqlar himoyalangan.",
    cartTitle:"Savatingiz",total:"Jami:",
    checkout:"Buyurtma berish",
    demoCheckout:"Demo buyurtma: haqiqiy yetkazib berish va to‘lov tizimi ulanmagan.",
    all:"Barchasi",national:"Milliy taomlar",
    european:"Yevropa taomlari",fast:"Fast food",
    grill:"Steak va grill",salad:"Salatlar",
    dessert:"Shirinliklar",drink:"Ichimliklar",
    special:"Maxsus taklif",
    add:"Savatga qo‘shish",
    emptyCart:"Savatingiz hozircha bo‘sh",
    emptyCartDesc:"Sevimli taomlaringizni tanlang.",
    remove:"O‘chirish",previous:"Oldingi",next:"Keyingi",
    added:"savatga qo‘shildi!",
    removed:"Mahsulot savatdan o‘chirildi.",
    orderSaved:"Demo buyurtmangiz brauzerda saqlandi!",
    chooseFood:"Avval savatga taom qo‘shing!",
    invalidName:"Ism va familiyani to‘g‘ri kiriting!",
    invalidPhone:"Telefon raqamni tekshiring!",
    invalidDate:"To‘g‘ri sanani tanlang!",
    invalidTime:"Bron vaqti 10:00 dan 22:30 gacha bo‘lishi kerak!",
    bookingSaved:"Bron so‘rovingiz brauzerda saqlandi!",
    imageError:"Rasm hozircha yuklanmadi",
    noResults:"Mos taom topilmadi."
  },

  ru: {
    home:"Главная",menu:"Меню",about:"О нас",
    gallery:"Галерея",reviews:"Отзывы",contact:"Контакты",
    cart:"Корзина",
    heroEyebrow:"✦ ROYAL DINING EXPERIENCE ✦",
    heroTitle:"Настоящее <em>королевство</em> вкуса",
    heroDesc:"Искусство в каждом блюде, незабываемые впечатления в каждом мгновении.",
    viewMenu:"Посмотреть меню",bookTable:"Забронировать стол",
    heroPoint1:"✦ Премиальный вкус",heroPoint2:"✦ Элегантная атмосфера",
    heroPoint3:"✦ Безупречный сервис",
    introEyebrow:"НАША ФИЛОСОФИЯ",
    introTitle:"Это не просто ужин,<br><em>это искусство.</em>",
    introDesc:"Лучшие продукты, талантливые повара и неповторимая атмосфера в одном месте.",
    menuEyebrow:"ROYAL TASTE",menuTitle:"Наше <em>меню</em>",
    menuDesc:"Каждое блюдо приготовлено с любовью и мастерством.",
    search:"🔍 Поиск блюд...",empty:"Блюда не найдены.",
    aboutEyebrow:"О НАС",
    aboutTitle:"Каждый гость — <em>король.</em>",
    aboutDesc:"ROYAL RESTAURANT — сочетание элегантности, высокого качества и незабываемого вкуса. Мы предлагаем гостям не просто еду, а особенные впечатления.",
    feature1Title:"Отборные продукты",
    feature1Desc:"Свежие и качественные ингредиенты каждый день.",
    feature2Title:"Опытные повара",
    feature2Desc:"Команда профессиональных поваров.",
    feature3Title:"Премиальный сервис",
    feature3Desc:"Индивидуальное внимание к каждому гостю.",
    visitUs:"Посетите нас",
    stat1:"Довольных гостей",stat2:"Позиций меню",
    stat3:"Профессиональных поваров",stat4:"Лет опыта",
    galleryEyebrow:"OUR ATMOSPHERE",
    galleryTitle:"Наша <em>галерея</em>",
    galleryDesc:"Почувствуйте атмосферу ROYAL.",
    offersEyebrow:"EXCLUSIVE OFFERS",
    offersTitle:"Специальные <em>предложения</em>",
    familyTitle:"Королевский семейный сет",
    familyDesc:"Вкусный и сытный стол для всей семьи.",
    vipTitle:"Вечернее VIP-меню",
    vipDesc:"Особенные блюда для особенного вечера.",
    orderNow:"Заказать",
    reviewsEyebrow:"GUEST REVIEWS",
    reviewsTitle:"Отзывы <em>гостей</em>",
    bookingEyebrow:"RESERVE YOUR TABLE",
    bookingTitle:"Незабываемый вечер<br><em>ждёт вас.</em>",
    bookingDesc:"Выберите удобное время и забронируйте столик заранее.",
    phoneInfo:"☎ +998 90 123 45 67",
    hoursInfo:"◷ Ежедневно: 10:00 — 23:00",
    bookingFormTitle:"Бронирование столика",
    nameLabel:"Имя и фамилия",
    namePlaceholder:"Ваше имя",
    phoneLabel:"Номер телефона",
    dateLabel:"Дата",timeLabel:"Время",
    guestsLabel:"Количество гостей",
    guest1:"1 человек",guest2:"2 человека",guest3:"3 человека",
    guest4:"4 человека",guest5:"5 человек",guest6:"6 человек",
    guest8:"8 человек",guest10:"10 человек",
    noteLabel:"Дополнительный комментарий",
    notePlaceholder:"Ваши пожелания...",
    submitBooking:"Забронировать стол →",
    bookingNoteInfo:"Демо: данные бронирования сохраняются в браузере. Для реального подтверждения нужен сервер.",
    contactEyebrow:"FIND US",
    contactTitle:"Свяжитесь <em>с нами</em>",
    addressInfo:"Адрес: город Ташкент, центральная улица",
    contactPhone:"Телефон: +998 90 123 45 67",
    contactHours:"Часы работы: 10:00 — 23:00",
    mapButton:"Посмотреть на карте",
    footerSlogan:"Настоящее королевство вкуса.",
    copyright:"© 2026 ROYAL RESTAURANT. Все права защищены.",
    cartTitle:"Ваша корзина",total:"Итого:",
    checkout:"Оформить заказ",
    demoCheckout:"Демо-заказ: реальная доставка и оплата не подключены.",
    all:"Все блюда",national:"Национальные блюда",
    european:"Европейская кухня",fast:"Фастфуд",
    grill:"Стейки и гриль",salad:"Салаты",
    dessert:"Десерты",drink:"Напитки",
    special:"Специальное предложение",
    add:"Добавить в корзину",
    emptyCart:"Ваша корзина пока пуста",
    emptyCartDesc:"Выберите любимые блюда.",
    remove:"Удалить",previous:"Назад",next:"Далее",
    added:"добавлено в корзину!",
    removed:"Блюдо удалено из корзины.",
    orderSaved:"Демо-заказ сохранён в браузере!",
    chooseFood:"Сначала добавьте блюдо в корзину!",
    invalidName:"Введите правильное имя и фамилию!",
    invalidPhone:"Проверьте номер телефона!",
    invalidDate:"Выберите правильную дату!",
    invalidTime:"Бронирование доступно с 10:00 до 22:30!",
    bookingSaved:"Заявка на бронирование сохранена!",
    imageError:"Изображение временно недоступно",
    noResults:"Подходящие блюда не найдены."
  },

  en: {
    home:"Home",menu:"Menu",about:"About us",
    gallery:"Gallery",reviews:"Reviews",contact:"Contact",
    cart:"Cart",
    heroEyebrow:"✦ ROYAL DINING EXPERIENCE ✦",
    heroTitle:"The true <em>kingdom</em> of taste",
    heroDesc:"Art in every dish, unforgettable memories in every moment.",
    viewMenu:"Explore menu",bookTable:"Book a table",
    heroPoint1:"✦ Premium taste",heroPoint2:"✦ Elegant atmosphere",
    heroPoint3:"✦ Excellent service",
    introEyebrow:"OUR PHILOSOPHY",
    introTitle:"More than just dining,<br><em>it's an art.</em>",
    introDesc:"The finest ingredients, talented chefs and a unique atmosphere in one place.",
    menuEyebrow:"ROYAL TASTE",menuTitle:"Our <em>menu</em>",
    menuDesc:"Every dish is prepared with care and expertise.",
    search:"🔍 Search dishes...",empty:"No dishes found.",
    aboutEyebrow:"ABOUT US",
    aboutTitle:"Every guest is <em>royalty.</em>",
    aboutDesc:"ROYAL RESTAURANT is a combination of elegance, exceptional quality and unforgettable flavours. We offer more than food — we create special experiences.",
    feature1Title:"Finest ingredients",
    feature1Desc:"Fresh and quality ingredients every day.",
    feature2Title:"Expert chefs",
    feature2Desc:"A team of professional chefs.",
    feature3Title:"Premium service",
    feature3Desc:"Personal attention to every guest.",
    visitUs:"Visit us",
    stat1:"Happy guests",stat2:"Menu items",
    stat3:"Professional chefs",stat4:"Years of experience",
    galleryEyebrow:"OUR ATMOSPHERE",
    galleryTitle:"Our <em>gallery</em>",
    galleryDesc:"Experience the ROYAL atmosphere.",
    offersEyebrow:"EXCLUSIVE OFFERS",
    offersTitle:"Special <em>offers</em>",
    familyTitle:"Royal family set",
    familyDesc:"A delicious and generous feast for the whole family.",
    vipTitle:"VIP dinner menu",
    vipDesc:"Special dishes for an extraordinary evening.",
    orderNow:"Order now",
    reviewsEyebrow:"GUEST REVIEWS",
    reviewsTitle:"Guest <em>reviews</em>",
    bookingEyebrow:"RESERVE YOUR TABLE",
    bookingTitle:"An unforgettable evening<br><em>awaits you.</em>",
    bookingDesc:"Choose your preferred time and reserve your table in advance.",
    phoneInfo:"☎ +998 90 123 45 67",
    hoursInfo:"◷ Daily: 10:00 AM — 11:00 PM",
    bookingFormTitle:"Reserve a table",
    nameLabel:"Full name",
    namePlaceholder:"Your name",
    phoneLabel:"Phone number",
    dateLabel:"Date",timeLabel:"Time",
    guestsLabel:"Number of guests",
    guest1:"1 guest",guest2:"2 guests",guest3:"3 guests",
    guest4:"4 guests",guest5:"5 guests",guest6:"6 guests",
    guest8:"8 guests",guest10:"10 guests",
    noteLabel:"Additional note",
    notePlaceholder:"Your special requests...",
    submitBooking:"Reserve table →",
    bookingNoteInfo:"Demo: booking details are saved in this browser. A backend is required for real confirmation.",
    contactEyebrow:"FIND US",
    contactTitle:"Get in <em>touch</em>",
    addressInfo:"Address: Central Street, Tashkent",
    contactPhone:"Phone: +998 90 123 45 67",
    contactHours:"Opening hours: 10:00 AM — 11:00 PM",
    mapButton:"View on map",
    footerSlogan:"The true kingdom of taste.",
    copyright:"© 2026 ROYAL RESTAURANT. All rights reserved.",
    cartTitle:"Your cart",total:"Total:",
    checkout:"Place order",
    demoCheckout:"Demo order: real delivery and payment are not connected.",
    all:"All dishes",national:"National cuisine",
    european:"European cuisine",fast:"Fast food",
    grill:"Steak & Grill",salad:"Salads",
    dessert:"Desserts",drink:"Drinks",
    special:"Special offer",
    add:"Add to cart",
    emptyCart:"Your cart is currently empty",
    emptyCartDesc:"Choose your favourite dishes.",
    remove:"Remove",previous:"Previous",next:"Next",
    added:"added to cart!",
    removed:"Item removed from cart.",
    orderSaved:"Demo order saved in your browser!",
    chooseFood:"Please add a dish to your cart first!",
    invalidName:"Please enter your full name!",
    invalidPhone:"Please check your phone number!",
    invalidDate:"Please choose a valid date!",
    invalidTime:"Reservations are available from 10:00 AM to 10:30 PM!",
    bookingSaved:"Your booking request has been saved!",
    imageError:"Image temporarily unavailable",
    noResults:"No matching dishes found."
  }
};

// ============================================
// PRODUCT DATABASE — UNIQUE IMAGES
// ============================================

const products = [
  {id:1,cat:"national",price:45000,img:"photo-1512058564366-18510be2db19",
   uz:["Osh","An'anaviy o‘zbekcha to‘y oshi."],
   ru:["Плов","Традиционный узбекский праздничный плов."],
   en:["Uzbek Plov","Traditional Uzbek rice pilaf."]},

  {id:2,cat:"national",price:38000,img:"photo-1563245372-f21724e3856d",
   uz:["Manti","Go‘shtli, bug‘da pishirilgan manti."],
   ru:["Манты","Манты с мясной начинкой на пару."],
   en:["Manti","Steamed dumplings filled with meat."]},

  {id:3,cat:"national",price:42000,img:"photo-1569718212165-3a8278d5f624",
   uz:["Lag‘mon","Qo‘lda tayyorlangan lag‘mon."],
   ru:["Лагман","Лагман с домашней лапшой."],
   en:["Lagman","Handmade noodle soup."]},

  {id:4,cat:"national",price:50000,img:"photo-1555126634-323283e090fa",
   uz:["Norin","An'anaviy norin va mazali go‘sht."],
   ru:["Нарын","Традиционный нарын с мясом."],
   en:["Naryn","Traditional noodle dish with meat."]},

  {id:5,cat:"national",price:55000,img:"photo-1529042410759-befb1204b468",
   uz:["Shashlik","Ko‘mirda pishirilgan shirali go‘sht."],
   ru:["Шашлык","Сочное мясо на углях."],
   en:["Shashlik","Juicy charcoal-grilled meat."]},

  {id:6,cat:"national",price:35000,img:"photo-1585032226651-759b368d7246",
   uz:["Chuchvara","Uy usulida tayyorlangan chuchvara."],
   ru:["Чучвара","Домашние пельмени."],
   en:["Chuchvara","Traditional homemade dumplings."]},

  {id:7,cat:"european",price:85000,img:"photo-1612874742237-6526221588e3",
   uz:["Pasta Carbonara","Qaymoqli sous va italyancha pasta."],
   ru:["Паста Карбонара","Итальянская паста со сливочным соусом."],
   en:["Pasta Carbonara","Italian pasta with creamy sauce."]},

  {id:8,cat:"european",price:78000,img:"photo-1579751626657-72bc17010498",
   uz:["Pizza Margherita","Pomidor, mozzarella va rayhon."],
   ru:["Пицца Маргарита","Помидоры, моцарелла и базилик."],
   en:["Pizza Margherita","Tomato, mozzarella and basil."]},

  {id:9,cat:"european",price:95000,img:"photo-1619895092538-128341789043",
   uz:["Lasagna","Qavatli italyancha lazanya."],
   ru:["Лазанья","Классическая итальянская лазанья."],
   en:["Lasagna","Classic layered Italian lasagna."]},

  {id:10,cat:"european",price:82000,img:"photo-1476124369491-e7addf5db371",
   uz:["Risotto","Qaymoqli guruch va parmesan."],
   ru:["Ризотто","Сливочный рис с пармезаном."],
   en:["Risotto","Creamy rice with parmesan."]},

  {id:11,cat:"fast",price:65000,img:"photo-1568901346375-23c9450c58cd",
   uz:["Royal Burger","Mol go‘shti, pishloq va maxsus sous."],
   ru:["Роял бургер","Говядина, сыр и фирменный соус."],
   en:["Royal Burger","Beef, cheese and signature sauce."]},

  {id:12,cat:"fast",price:55000,img:"photo-1606755962773-d324e0a13086",
   uz:["Chicken Burger","Qarsildoq tovuq va yangi sabzavotlar."],
   ru:["Чикен бургер","Хрустящая курица и свежие овощи."],
   en:["Chicken Burger","Crispy chicken and fresh vegetables."]},

  {id:13,cat:"fast",price:42000,img:"photo-1626700051175-6818013e1d4f",
   uz:["Lavash","Go‘shtli lavash va maxsus sous."],
   ru:["Лаваш","Лаваш с мясом и фирменным соусом."],
   en:["Lavash","Meat lavash with signature sauce."]},

  {id:14,cat:"fast",price:48000,img:"photo-1528735602780-2552fd46c7af",
   uz:["Club Sandwich","Tovuq, pishloq va yangi sabzavotlar."],
   ru:["Клаб-сэндвич","Курица, сыр и свежие овощи."],
   en:["Club Sandwich","Chicken, cheese and fresh vegetables."]},

  {id:15,cat:"grill",price:185000,img:"photo-1600891964092-4316c288032e",
   uz:["Ribeye Steak","Premium mol go‘shtidan ribeye steyk."],
   ru:["Стейк Рибай","Премиальный стейк из говядины."],
   en:["Ribeye Steak","Premium beef ribeye steak."]},

  {id:16,cat:"grill",price:95000,img:"photo-1532550907401-a500c9a57435",
   uz:["Grilled Chicken","Grilda pishirilgan tovuq go‘shti."],
   ru:["Курица гриль","Курица, приготовленная на гриле."],
   en:["Grilled Chicken","Perfectly grilled chicken."]},

  {id:17,cat:"grill",price:160000,img:"photo-1544025162-d76694265947",
   uz:["Lamb Chops","Maxsus ziravorli qo‘y go‘shti."],
   ru:["Бараньи рёбрышки","Баранина с фирменными специями."],
   en:["Lamb Chops","Lamb chops with special spices."]},

  {id:18,cat:"salad",price:55000,img:"photo-1512852939750-1305098529bf",
   uz:["Caesar Salad","Tovuq, salat barglari va parmesan."],
   ru:["Салат Цезарь","Курица, листья салата и пармезан."],
   en:["Caesar Salad","Chicken, lettuce and parmesan."]},

  {id:19,cat:"salad",price:48000,img:"photo-1540420773420-3366772f4999",
   uz:["Greek Salad","Feta pishlog‘i va yangi sabzavotlar."],
   ru:["Греческий салат","Сыр фета и свежие овощи."],
   en:["Greek Salad","Feta cheese and fresh vegetables."]},

  {id:20,cat:"dessert",price:42000,img:"photo-1578985545062-69928b1d9587",
   uz:["Chocolate Cake","Mayin shokoladli tort."],
   ru:["Шоколадный торт","Нежный шоколадный торт."],
   en:["Chocolate Cake","Soft and rich chocolate cake."]},

  {id:21,cat:"dessert",price:45000,img:"photo-1533134242443-d4fd215305ad",
   uz:["Cheesecake","Klassik qaymoqli chizkeyk."],
   ru:["Чизкейк","Классический сливочный чизкейк."],
   en:["Cheesecake","Classic creamy cheesecake."]},

  {id:22,cat:"dessert",price:47000,img:"photo-1571877227200-a0d98ea607e9",
   uz:["Tiramisu","Italyancha qahvali desert."],
   ru:["Тирамису","Итальянский кофейный десерт."],
   en:["Tiramisu","Classic Italian coffee dessert."]},

  {id:23,cat:"special",price:299000,img:"photo-1547592180-85f173990554",
   uz:["Oilaviy Royal Set","Oila uchun maxsus katta dasturxon."],
   ru:["Семейный Royal Set","Большой праздничный набор для семьи."],
   en:["Royal Family Set","A generous special feast for the family."]},

  {id:24,cat:"special",price:450000,img:"photo-1515003197210-e0cd7184f8b5",
   uz:["VIP Royal Set","Maxsus kechalar uchun VIP to‘plam."],
   ru:["VIP Royal Set","Особый набор для VIP-вечера."],
   en:["VIP Royal Set","An exclusive set for special evenings."]},

  {id:25,cat:"drink",price:22000,img:"photo-1513558161293-cdaf765edfd4",
   uz:["Fresh Lemonade","Yangi limonlardan tayyorlangan limonad."],
   ru:["Свежий лимонад","Лимонад из свежих лимонов."],
   en:["Fresh Lemonade","Freshly squeezed lemon lemonade."]},

  {id:26,cat:"drink",price:28000,img:"photo-1600271886742-f049cd451bba",
   uz:["Orange Juice","Tabiiy yangi apelsin sharbati."],
   ru:["Апельсиновый сок","Натуральный свежий апельсиновый сок."],
   en:["Orange Juice","Fresh natural orange juice."]},

  {id:27,cat:"drink",price:25000,img:"photo-1509042239860-f550ce710b93",
   uz:["Coffee","Xushbo‘y issiq qahva."],
   ru:["Кофе","Ароматный горячий кофе."],
   en:["Coffee","Aromatic hot coffee."]},

  {id:28,cat:"drink",price:32000,img:"photo-1502741224143-90386d7f8c82",
   uz:["Berry Smoothie","Mevali va mazali smuzi."],
   ru:["Ягодный смузи","Вкусный ягодный смузи."],
   en:["Berry Smoothie","Delicious fresh berry smoothie."]}
];

// ============================================
// CATEGORY TRANSLATION
// ============================================

const categoryKeys = [
  "all","national","european","fast",
  "grill","salad","dessert","drink"
];

function getText(key) {
  return translations[currentLanguage][key] ||
         translations.uz[key] || key;
}

function categoryName(cat) {
  return getText(cat);
}

function productName(product) {
  return product[currentLanguage][0];
}

function productDescription(product) {
  return product[currentLanguage][1];
}

// ============================================
// IMAGE SYSTEM — UNIQUE + FALLBACK
// ============================================

const fallbackImages = {
  national:"photo-1547592180-85f173990554",
  european:"photo-1473093295043-cdd812d0e601",
  fast:"photo-1568901346375-23c9450c58cd",
  grill:"photo-1600891964092-4316c288032e",
  salad:"photo-1512621776951-a57141f2eefd",
  dessert:"photo-1578985545062-69928b1d9587",
  drink:"photo-1544145945-f90425340c7e",
  special:"photo-1515003197210-e0cd7184f8b5"
};

function imageUrl(id, width=600) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

function setImageFallback(img, category) {
  if (img.dataset.fallbackUsed === "yes") {
    img.classList.add("image-failed");
    img.removeAttribute("src");
    img.alt = getText("imageError");
    return;
  }

  img.dataset.fallbackUsed = "yes";
  const fallback = fallbackImages[category] || fallbackImages.special;
  img.src = imageUrl(fallback, 600);
}

document.addEventListener("error", event => {
  const img = event.target;

  if (img.tagName !== "IMG") return;
  if (img.dataset.fallbackUsed === "yes") {
    img.classList.add("image-failed");
    return;
  }

  setImageFallback(img, img.dataset.category || "special");
}, true);

// ============================================
// MENU CATEGORIES
// ============================================

function renderCategories() {
  $("categories").innerHTML = categoryKeys.map(key => `
    <button
      class="category ${activeCategory === key ? "active" : ""}"
      data-category="${key}">
      ${getText(key)}
    </button>
  `).join("");
}

$("categories").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  renderCategories();
  renderMenu();
});

// ============================================
// MENU RENDER
// ============================================

function renderMenu() {
  const query = $("searchInput").value.trim().toLocaleLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "all" ||
      product.cat === activeCategory;

    const searchText = [
      ...product.uz,
      ...product.ru,
      ...product.en
    ].join(" ").toLocaleLowerCase();

    return matchesCategory &&
      searchText.includes(query);
  });

  $("menuGrid").innerHTML = filtered.map(product => `
    <article class="food-card">
      <div class="food-image">
        <img
          src="${imageUrl(product.img)}"
          alt="${productName(product)}"
          data-category="${product.cat}"
          loading="lazy">
        <span class="food-tag">${categoryName(product.cat)}</span>
      </div>

      <div class="food-info">
        <h3>${productName(product)}</h3>
        <p>${productDescription(product)}</p>
        <div class="food-rating">★★★★★ <span style="color:var(--muted)">5.0</span></div>
        <div class="food-bottom">
          <span class="food-price">${money(product.price)}</span>
          <button
            class="add-btn"
            data-add="${product.id}"
            aria-label="${getText("add")}">
            +
          </button>
        </div>
      </div>
    </article>
  `).join("");

  $("emptyMessage").hidden = filtered.length > 0;

  if (!filtered.length) {
    $("emptyMessage").textContent = getText("noResults");
  }
}

$("searchInput").addEventListener("input", renderMenu);

// ============================================
// TRANSLATE WHOLE WEBSITE
// ============================================

function translateWebsite() {
  const t = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (t[key] !== undefined) {
      element.innerHTML = t[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (t[key] !== undefined) {
      element.placeholder = t[key];
    }
  });

  $("language").value = currentLanguage;

  renderCategories();
  renderMenu();
  renderCart();
  renderReview();
}

$("language").addEventListener("change", event => {
  currentLanguage = event.target.value;
  localStorage.setItem(STORAGE.language, currentLanguage);
  translateWebsite();
  showToast(
    currentLanguage === "uz" ? "Til o‘zgartirildi!" :
    currentLanguage === "ru" ? "Язык изменён!" :
    "Language changed!"
  );
});

// ============================================
// TOAST
// ============================================

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ============================================
// CART SYSTEM
// ============================================

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id:product.id,
      quantity:1,
      price:product.price
    });
  }

  saveData(STORAGE.cart, cart);
  renderCart();

  showToast(productName(product) + " " + getText("added"));
}

$("menuGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

document.querySelectorAll("[data-offer]").forEach(button => {
  button.addEventListener("click", () => {
    addToCart(Number(button.dataset.offer));
    openCart();
  });
});

function cartProduct(item) {
  return products.find(product => product.id === item.id);
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = cartProduct(item);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  cart = cart.filter(item => cartProduct(item));

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  $("cartCount").textContent = count;
  $("cartTotal").textContent = money(cartTotal());

  if (!cart.length) {
    $("cartItems").innerHTML = `
      <div style="text-align:center;padding:55px 10px">
        <div style="font-size:45px">🛒</div>
        <h3 style="margin:15px">${getText("emptyCart")}</h3>
        <p>${getText("emptyCartDesc")}</p>
      </div>
    `;
    return;
  }

  $("cartItems").innerHTML = cart.map(item => {
    const product = cartProduct(item);

    return `
      <div class="cart-item">
        <img
          src="${imageUrl(product.img,200)}"
          alt="${productName(product)}"
          data-category="${product.cat}">

        <div class="cart-item-info">
          <h4>${productName(product)}</h4>
          <strong>${money(product.price * item.quantity)}</strong>

          <div class="quantity">
            <button data-quantity="${item.id}" data-change="-1">−</button>
            <span>${item.quantity}</span>
            <button data-quantity="${item.id}" data-change="1">+</button>
          </div>
        </div>

        <button class="remove-item" data-remove="${item.id}">
          ✕
        </button>
      </div>
    `;
  }).join("");

  saveData(STORAGE.cart, cart);
}

$("cartItems").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    const id = Number(quantityButton.dataset.quantity);
    const change = Number(quantityButton.dataset.change);

    const item = cart.find(product => product.id === id);

    if (item) {
      item.quantity += change;

      if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
      }

      saveData(STORAGE.cart, cart);
      renderCart();
    }
  }

  if (removeButton) {
    const id = Number(removeButton.dataset.remove);
    cart = cart.filter(product => product.id !== id);

    saveData(STORAGE.cart, cart);
    renderCart();

    showToast(getText("removed"));
  }
});

// ============================================
// OPEN / CLOSE CART
// ============================================

function openCart() {
  $("cartDrawer").classList.add("open");
  $("cartOverlay").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("cartOverlay").classList.remove("show");
  document.body.style.overflow = "";
}

$("openCart").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("cartOverlay").addEventListener("click", closeCart);

// ============================================
// CHECKOUT
// ============================================

$("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast(getText("chooseFood"));
    return;
  }

  const order = {
    id:"ROYAL-" + Date.now(),
    date:new Date().toISOString(),
    items:cart.map(item => ({
      ...item,
      name:productName(cartProduct(item))
    })),
    total:cartTotal(),
    status:"Demo"
  };

  const orders = loadData(STORAGE.orders, []);
  orders.push(order);

  saveData(STORAGE.orders, orders);

  cart = [];
  saveData(STORAGE.cart, cart);

  renderCart();
  closeCart();

  showToast(getText("orderSaved") + " " + order.id);
});

// ============================================
// BOOKING SYSTEM
// ============================================

function localDate() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().split("T")[0];
}

function initializeDate() {
  $("bookingDate").min = localDate();
}

initializeDate();

$("bookingForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("guestName").value.trim();
  const phone = $("guestPhone").value.trim();
  const date = $("bookingDate").value;
  const time = $("bookingTime").value;

  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length < 3) {
    showToast(getText("invalidName"));
    return;
  }

  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    showToast(getText("invalidPhone"));
    return;
  }

  if (!date || date < localDate()) {
    showToast(getText("invalidDate"));
    return;
  }

  if (!time || time < "10:00" || time > "22:30") {
    showToast(getText("invalidTime"));
    return;
  }

  const booking = {
    id:"BOOK-" + Date.now(),
    name,
    phone,
    date,
    time,
    guests:$("guestCount").value,
    note:$("bookingNote").value.trim(),
    createdAt:new Date().toISOString()
  };

  const bookings = loadData(STORAGE.bookings, []);
  bookings.push(booking);

  saveData(STORAGE.bookings, bookings);

  $("bookingForm").reset();
  initializeDate();

  showToast(getText("bookingSaved"));
});

// ============================================
// DARK / LIGHT MODE
// ============================================

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");

  $("themeBtn").textContent =
    theme === "light" ? "☾" : "☼";

  localStorage.setItem(STORAGE.theme, theme);
}

applyTheme(localStorage.getItem(STORAGE.theme) || "dark");

$("themeBtn").addEventListener("click", () => {
  const next = document.body.classList.contains("light")
    ? "dark"
    : "light";

  applyTheme(next);
});

// ============================================
// MOBILE NAVIGATION
// ============================================

$("hamburger").addEventListener("click", () => {
  $("nav").classList.toggle("open");

  $("hamburger").textContent =
    $("nav").classList.contains("open") ? "✕" : "☰";
});

$("nav").querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    $("nav").classList.remove("open");
    $("hamburger").textContent = "☰";
  });
});

// ============================================
// GALLERY LIGHTBOX
// ============================================

document.querySelector(".gallery-grid").addEventListener("click", event => {
  const img = event.target.closest("img");
  if (!img || !img.src) return;

  $("lightboxImage").src = img.src;
  $("lightboxImage").alt = img.alt;
  $("lightbox").classList.add("show");
});

function closeLightbox() {
  $("lightbox").classList.remove("show");
  $("lightboxImage").src = "";
}

$("closeLightbox").addEventListener("click", closeLightbox);

$("lightbox").addEventListener("click", event => {
  if (event.target === $("lightbox")) closeLightbox();
});

// ============================================
// REVIEWS — 5 LANGUAGES SETS
// ============================================

const reviews = {
  uz:[
    ["Azizbek Karimov","Doimiy mijoz","Ajoyib restoran! Taomlarning sifati, xizmat va interyer juda yuqori darajada. Oilam bilan yana kelamiz."],
    ["Madina Rahimova","Mehmon","Bu yerda juda chiroyli muhit bor. Ayniqsa desertlar va professional xizmat menga juda yoqdi."],
    ["Jasur Abdullayev","Mehmon","Steyk juda mazali edi. Taomlar chiroyli bezatilgan, xodimlar esa juda xushmuomala."],
    ["Dilnoza Ismoilova","Doimiy mijoz","Tug‘ilgan kunimizni shu yerda nishonladik. Hammasi a'lo darajada tashkil etildi."],
    ["Sardor Aliyev","Mehmon","Premium muhit, mazali taomlar va yaxshi xizmat. ROYAL RESTAURANT tavsiya qilaman!"]
  ],
  ru:[
    ["Азизбек Каримов","Постоянный гость","Прекрасный ресторан! Отличное качество блюд, обслуживание и интерьер. Обязательно придём снова."],
    ["Мадина Рахимова","Гость","Здесь очень красивая атмосфера. Особенно понравились десерты и профессиональное обслуживание."],
    ["Жасур Абдуллаев","Гость","Стейк был очень вкусным. Блюда красиво оформлены, персонал очень вежливый."],
    ["Дильноза Исмаилова","Постоянный гость","Отмечали здесь день рождения. Всё было организовано на высшем уровне."],
    ["Сардор Алиев","Гость","Премиальная атмосфера, вкусная еда и отличный сервис. Рекомендую ROYAL RESTAURANT!"]
  ],
  en:[
    ["Azizbek Karimov","Regular guest","Amazing restaurant! Excellent food quality, service and interior. We will definitely come again."],
    ["Madina Rahimova","Guest","The atmosphere is beautiful. I especially enjoyed the desserts and professional service."],
    ["Jasur Abdullayev","Guest","The steak was delicious. The dishes were beautifully presented and the staff were very friendly."],
    ["Dilnoza Ismoilova","Regular guest","We celebrated a birthday here. Everything was organized perfectly."],
    ["Sardor Aliyev","Guest","Premium atmosphere, delicious food and great service. I recommend ROYAL RESTAURANT!"]
  ]
};

function renderReview() {
  const list = reviews[currentLanguage];
  const review = list[reviewIndex];

  $("reviewName").textContent = review[0];
  $("reviewRole").textContent = review[1];
  $("reviewText").textContent = "“" + review[2] + "”";

  $("reviewDots").innerHTML = list.map((_, index) => `
    <span
      class="${index === reviewIndex ? "active" : ""}"
      data-review="${index}"
      aria-label="Review ${index + 1}">
    </span>
  `).join("");
}

function nextReview() {
  reviewIndex = (reviewIndex + 1) % reviews[currentLanguage].length;
  renderReview();
}

function prevReview() {
  reviewIndex =
    (reviewIndex - 1 + reviews[currentLanguage].length) %
    reviews[currentLanguage].length;

  renderReview();
}

$("nextReview").addEventListener("click", nextReview);
$("prevReview").addEventListener("click", prevReview);

$("reviewDots").addEventListener("click", event => {
  const dot = event.target.closest("[data-review]");
  if (!dot) return;

  reviewIndex = Number(dot.dataset.review);
  renderReview();
});

// ============================================
// AUTOMATIC REVIEW SLIDER
// ============================================

let reviewInterval = setInterval(nextReview, 6000);

$("reviews").addEventListener("mouseenter", () => {
  clearInterval(reviewInterval);
});

$("reviews").addEventListener("mouseleave", () => {
  clearInterval(reviewInterval);
  reviewInterval = setInterval(nextReview, 6000);
});

// ============================================
// ANIMATED STATISTICS
// ============================================

let statsStarted = false;

function animateStats() {
  if (statsStarted) return;
  statsStarted = true;

  document.querySelectorAll("[data-count]").forEach(element => {
    const target = Number(element.dataset.count);
    const duration = 1600;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      element.textContent = Math.floor(target * eased).toLocaleString(
        currentLanguage === "en" ? "en-US" :
        currentLanguage === "ru" ? "ru-RU" : "uz-UZ"
      );

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      animateStats();
      observer.disconnect();
    }
  }, {threshold:0.25});

  observer.observe(document.querySelector(".stats"));
} else {
  animateStats();
}

// ============================================
// SCROLL AND BACK TO TOP
// ============================================

window.addEventListener("scroll", () => {
  $("backTop").classList.toggle("show", window.scrollY > 500);
});

$("backTop").addEventListener("click", () => {
  window.scrollTo({top:0,behavior:"smooth"});
});

// ============================================
// KEYBOARD
// ============================================

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeLightbox();
    $("nav").classList.remove("open");
    $("hamburger").textContent = "☰";
  }
});

// ============================================
// INITIALIZATION
// ============================================

translateWebsite();
renderCategories();
renderMenu();
renderCart();
renderReview();

window.addEventListener("load", () => {
  setTimeout(() => {
    $("loader").classList.add("hide");
  }, 500);
});

