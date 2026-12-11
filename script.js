/* YOUTUBE WEB — Complete Vanilla JavaScript Application */

const SAMPLE_STREAMS = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
];

const CATEGORIES = [
  "All", "Music", "Gaming", "Technology", "Education", "Sport",
  "Entertainment", "News", "Travel", "Cars", "Comedy", "Science", "Cooking"
];

const I18N = {
  uz: {
    search_placeholder: "Video yoki kanal qidirish...",
    upload_btn: "Yuklash",
    notifications: "Bildirishnomalar",
    mark_read: "O‘qilgan",
    clear_all: "Tozalash",
    login: "Kirish",
    register: "Ro‘yxatdan o‘tish",
    nav_home: "Bosh sahifa",
    nav_shorts: "Shorts",
    nav_subscriptions: "Obunalar",
    nav_channels: "Kanallar",
    nav_history: "Tarix",
    nav_playlists: "Playlistlar",
    nav_your_videos: "Sizning videolaringiz",
    nav_watch_later: "Keyinroq ko‘rish",
    nav_liked: "Yoqqan videolar",
    nav_downloads: "Yuklab olinganlar",
    nav_profile: "Profil",
    nav_settings: "Sozlamalar",
    nav_help: "Yordam",
    demo_notice: "Frontend Demo Rejim • Ma’lumotlar brauzerda saqlanadi.",
    sort_default: "Tavsiya etilgan",
    sort_views: "Eng ko‘p ko‘rilgan",
    sort_newest: "Eng yangi",
    sort_popular: "Mashhur",
    reset_filters: "Tozalash",
    clear_search: "Qidiruvni tozalash",
    back_home: "Orqaga",
    back: "Orqaga",
    subscribe: "Obuna bo‘lish",
    subscribed: "Obuna bo‘lingan",
    share: "Ulashish",
    save: "Saqlash",
    watch_later_short: "Keyinroq",
    download: "Yuklab olish",
    comments: "Izohlar",
    add_comment: "Izoh yozing...",
    comment_submit: "Yuborish",
    recommended: "Tavsiya etilgan videolar",
    all_channels: "Barcha Kanallar (22 Demo)",
    channel_videos: "Kanal videolari",
    clear_history: "Tarixni tozalash",
    new_playlist: "Yangi playlist",
    setting_theme: "Mavzu (Light / Dark Mode)",
    setting_theme_desc: "Interfeys ranglarini o‘zgartirish",
    switch_theme: "Rejimni almashtirish",
    setting_lang: "Interfeys tili",
    setting_lang_desc: "O‘zbek, English yoki Русский",
    setting_autoplay: "Avtomatik ijro (Autoplay)",
    setting_autoplay_desc: "Video ochilganda avtomatik boshlash",
    setting_reset: "Demo ma’lumotlarni tiklash",
    setting_reset_desc: "Barcha localStorage saqlovlarini boshlang‘ich holatga qaytarish",
    reset_all: "Tiklash",
    upload_modal_title: "Yangi video yuklash (Demo)",
    select_video_file: "Video fayl (MP4/WebM)",
    select_thumb_file: "Thumbnail rasm (ixtiyoriy)",
    video_title_label: "Video nomi *",
    video_desc_label: "Tavsif",
    category_label: "Kategoriya",
    privacy_label: "Maxfiylik",
    tags_label: "Teglar (vergul bilan)",
    publish_btn: "Publish",
    email_or_user: "Email yoki Username",
    password: "Parol",
    login_btn: "Kirish",
    first_name: "Ism *",
    last_name: "Familiya *",
    username: "Username *",
    email: "Email *",
    confirm_password: "Parolni tasdiqlash *",
    avatar_select: "Profil rasmi",
    register_btn: "Ro‘yxatdan o‘tish",
    create_channel: "Kanal yaratish",
    channel_name: "Kanal nomi *",
    channel_avatar: "Kanal rasmi",
    create_channel_btn: "Create Channel",
    save_to_playlist: "Playlistga saqlash",
    new_playlist_name: "Yangi playlist nomi...",
    share_video: "Videoni ulashish",
    copy_link: "Nusxalash",
    views_label: "ko‘rish",
    subs_label: "obunachi",
    empty_list: "Hozircha bu bo‘limda videolar yo‘q.",
    logout: "Chiqish",
    edit_profile: "Profilni tahrirlash"
  },
  en: {
    search_placeholder: "Search videos or channels...",
    upload_btn: "Upload",
    notifications: "Notifications",
    mark_read: "Mark read",
    clear_all: "Clear all",
    login: "Sign In",
    register: "Register",
    nav_home: "Home",
    nav_shorts: "Shorts",
    nav_subscriptions: "Subscriptions",
    nav_channels: "Channels",
    nav_history: "History",
    nav_playlists: "Playlists",
    nav_your_videos: "Your videos",
    nav_watch_later: "Watch later",
    nav_liked: "Liked videos",
    nav_downloads: "Downloads",
    nav_profile: "Profile",
    nav_settings: "Settings",
    nav_help: "Help",
    demo_notice: "Frontend Demo Mode • Data is saved locally in your browser.",
    sort_default: "Recommended",
    sort_views: "Most viewed",
    sort_newest: "Newest first",
    sort_popular: "Popular",
    reset_filters: "Reset",
    clear_search: "Clear search",
    back_home: "Back",
    back: "Back",
    subscribe: "Subscribe",
    subscribed: "Subscribed",
    share: "Share",
    save: "Save",
    watch_later_short: "Watch Later",
    download: "Download",
    comments: "Comments",
    add_comment: "Add a comment...",
    comment_submit: "Comment",
    recommended: "Recommended videos",
    all_channels: "All Channels (22 Demo)",
    channel_videos: "Channel videos",
    clear_history: "Clear history",
    new_playlist: "New playlist",
    setting_theme: "Theme (Light / Dark Mode)",
    setting_theme_desc: "Switch interface appearance",
    switch_theme: "Toggle theme",
    setting_lang: "Interface language",
    setting_lang_desc: "O‘zbek, English or Русский",
    setting_autoplay: "Autoplay",
    setting_autoplay_desc: "Start playing automatically when opened",
    setting_reset: "Reset demo data",
    setting_reset_desc: "Restore all localStorage state to defaults",
    reset_all: "Reset",
    upload_modal_title: "Upload new video (Demo)",
    select_video_file: "Video file (MP4/WebM)",
    select_thumb_file: "Thumbnail image (optional)",
    video_title_label: "Video title *",
    video_desc_label: "Description",
    category_label: "Category",
    privacy_label: "Privacy",
    tags_label: "Tags (comma separated)",
    publish_btn: "Publish",
    email_or_user: "Email or Username",
    password: "Password",
    login_btn: "Sign In",
    first_name: "First name *",
    last_name: "Last name *",
    username: "Username *",
    email: "Email *",
    confirm_password: "Confirm password *",
    avatar_select: "Profile avatar",
    register_btn: "Register",
    create_channel: "Create Channel",
    channel_name: "Channel name *",
    channel_avatar: "Channel avatar",
    create_channel_btn: "Create Channel",
    save_to_playlist: "Save to playlist",
    new_playlist_name: "New playlist name...",
    share_video: "Share video",
    copy_link: "Copy link",
    views_label: "views",
    subs_label: "subscribers",
    empty_list: "No videos in this section yet.",
    logout: "Sign Out",
    edit_profile: "Edit Profile"
  },
  ru: {
    search_placeholder: "Поиск видео или каналов...",
    upload_btn: "Загрузить",
    notifications: "Уведомления",
    mark_read: "Прочитано",
    clear_all: "Очистить",
    login: "Войти",
    register: "Регистрация",
    nav_home: "Главная",
    nav_shorts: "Shorts",
    nav_subscriptions: "Подписки",
    nav_channels: "Каналы",
    nav_history: "История",
    nav_playlists: "Плейлисты",
    nav_your_videos: "Ваши видео",
    nav_watch_later: "Смотреть позже",
    nav_liked: "Понравившиеся",
    nav_downloads: "Скачанные",
    nav_profile: "Профиль",
    nav_settings: "Настройки",
    nav_help: "Справка",
    demo_notice: "Фронтенд демо-режим • Данные сохраняются в браузере.",
    sort_default: "Рекомендуемые",
    sort_views: "По просмотрам",
    sort_newest: "Сначала новые",
    sort_popular: "Популярные",
    reset_filters: "Сбросить",
    clear_search: "Очистить поиск",
    back_home: "Назад",
    back: "Назад",
    subscribe: "Подписаться",
    subscribed: "Вы подписаны",
    share: "Поделиться",
    save: "Сохранить",
    watch_later_short: "Позже",
    download: "Скачать",
    comments: "Комментарии",
    add_comment: "Оставьте комментарий...",
    comment_submit: "Отправить",
    recommended: "Рекомендуемые видео",
    all_channels: "Все каналы (22 Демо)",
    channel_videos: "Видео канала",
    clear_history: "Очистить историю",
    new_playlist: "Новый плейлист",
    setting_theme: "Тема (Светлая / Тёмная)",
    setting_theme_desc: "Изменить цветовую схему интерфейса",
    switch_theme: "Сменить тему",
    setting_lang: "Язык интерфейса",
    setting_lang_desc: "O‘zbek, English или Русский",
    setting_autoplay: "Автовоспроизведение",
    setting_autoplay_desc: "Автоматический запуск видео",
    setting_reset: "Сбросить демо-данные",
    setting_reset_desc: "Вернуть localStorage в исходное состояние",
    reset_all: "Сбросить",
    upload_modal_title: "Загрузить видео (Демо)",
    select_video_file: "Видеофайл (MP4/WebM)",
    select_thumb_file: "Обложка (необязательно)",
    video_title_label: "Название видео *",
    video_desc_label: "Описание",
    category_label: "Категория",
    privacy_label: "Доступ",
    tags_label: "Теги (через запятую)",
    publish_btn: "Опубликовать",
    email_or_user: "Email или логин",
    password: "Пароль",
    login_btn: "Войти",
    first_name: "Имя *",
    last_name: "Фамилия *",
    username: "Username *",
    email: "Email *",
    confirm_password: "Подтвердите пароль *",
    avatar_select: "Аватар профиля",
    register_btn: "Зарегистрироваться",
    create_channel: "Создать канал",
    channel_name: "Название канала *",
    channel_avatar: "Аватар канала",
    create_channel_btn: "Создать канал",
    save_to_playlist: "Сохранить в плейлист",
    new_playlist_name: "Название нового плейлиста...",
    share_video: "Поделиться видео",
    copy_link: "Копировать",
    views_label: "просмотров",
    subs_label: "подписчиков",
    empty_list: "В этом разделе пока нет видео.",
    logout: "Выйти",
    edit_profile: "Редактировать профиль"
  }
};

// 22 Distinct Demo Channels
const DEFAULT_CHANNELS = [
  { id: "ch1", name: "UzTech Studio", handle: "@uztechstudio", avatar: "images/avatar_1.svg", subs: 420000, desc: "Texnologiya, dasturlash va sun’iy intellekt sharhlari." },
  { id: "ch2", name: "Navo Music HD", handle: "@navomusichd", avatar: "images/avatar_2.svg", subs: 890000, desc: "Eng sara jonli ijrolar, lo-fi va milliy musiqalar." },
  { id: "ch3", name: "CyberArena Gaming", handle: "@cyberarenagaming", avatar: "images/avatar_3.svg", subs: 615000, desc: "Kibersport turnirlari, gameplay va o‘yin tahlillari." },
  { id: "ch4", name: "CodeAcademy UZ", handle: "@codeacademyuz", avatar: "images/avatar_4.svg", subs: 310000, desc: "HTML, CSS, JavaScript va Full-Stack darsliklar." },
  { id: "ch5", name: "ProSport TV", handle: "@prosporttv", avatar: "images/avatar_5.svg", subs: 540000, desc: "Futbol, boks va jahon sport yangiliklari." },
  { id: "ch6", name: "Sayohat Dunyosi", handle: "@sayohatdunyosi", avatar: "images/avatar_6.svg", subs: 275000, desc: "Samarqand, Buxoro va dunyo bo‘ylab sayohat vloglari." },
  { id: "ch7", name: "AutoDrive Lab", handle: "@autodrivelab", avatar: "images/avatar_7.svg", subs: 495000, desc: "Elektromobillar va yangi avlod avtomobillari test-drayvi." },
  { id: "ch8", name: "Oshxona Sirlari", handle: "@oshxonasirlari", avatar: "images/avatar_8.svg", subs: 720000, desc: "Milliy va jahon taomlari retseptlari." },
  { id: "ch9", name: "Koinot va Fan", handle: "@koinotvafan", avatar: "images/avatar_9.svg", subs: 380000, desc: "Astronomiya, fizika va ilmiy kashfiyotlar." },
  { id: "ch10", name: "Kulgu Bekati", handle: "@kulgubekati", avatar: "images/avatar_10.svg", subs: 660000, desc: "Sifatli hazillar, parodiyalar va stand-up." },
  { id: "ch11", name: "Jahon Xabarlari 24", handle: "@jahonxabar24", avatar: "images/avatar_11.svg", subs: 910000, desc: "Tezkor va xolis iqtisodiy hamda texnologik yangiliklar." },
  { id: "ch12", name: "ShowTime Central", handle: "@showtimecentral", avatar: "images/avatar_12.svg", subs: 430000, desc: "Qiziqarli shoular, viktorinalar va podkastlar." },
  { id: "ch13", name: "Frontend Masters", handle: "@frontendmasters", avatar: "images/avatar_13.svg", subs: 290000, desc: "UI/UX dizayn va zamonaviy veb arxitektura." },
  { id: "ch14", name: "Acoustic Vibes", handle: "@acousticvibes", avatar: "images/avatar_14.svg", subs: 185000, desc: "Gitara va pianino uchun instrumental kuylar." },
  { id: "ch15", name: "SpeedRun Pro", handle: "@speedrunpro", avatar: "images/avatar_15.svg", subs: 340000, desc: "Eng murakkab o‘yinlarni rekord vaqtda o‘tish." },
  { id: "ch16", name: "Matematika Oson", handle: "@matematikaoson", avatar: "images/avatar_16.svg", subs: 225000, desc: "Mantiqiy masalalar va oliy matematika darslari." },
  { id: "ch17", name: "Chef Timur", handle: "@cheftimur", avatar: "images/avatar_17.svg", subs: 410000, desc: "Tez tayyor bo‘ladigan foydali nonushta va taomlar." },
  { id: "ch18", name: "Moto & Turbo", handle: "@mototurbo", avatar: "images/avatar_18.svg", subs: 260000, desc: "Avtosport, tyuning va dvigatel texnologiyalari." },
  { id: "ch19", name: "Silk Road Vlog", handle: "@silkroadvlog", avatar: "images/avatar_19.svg", subs: 195000, desc: "Ipak yo‘li shaharlari bo‘ylab tarixiy sayohat." },
  { id: "ch20", name: "BioLab Science", handle: "@biolabscience", avatar: "images/avatar_20.svg", subs: 305000, desc: "Biologiya, ekologiya va zamonaviy laboratoriya tajribalari." },
  { id: "ch21", name: "Fitness Arena", handle: "@fitnessarena", avatar: "images/avatar_21.svg", subs: 470000, desc: "Uyda va zalda samarali mashqlar dasturi." },
  { id: "ch22", name: "Daily Tech Pulse", handle: "@dailytechpulse", avatar: "images/avatar_22.svg", subs: 515000, desc: "Smartfonlar, noutbuklar va gadjetlar taqqoslash." }
];

const VIDEO_TOPICS = [
  ["Lo-Fi Coding Beats 2026 — Diqqatni jamlash uchun musiqa", "Music", "ch2", "18:45", 1420000, 2],
  ["Cyberpunk City 4K — Ultra Grafikada Gameplay", "Gaming", "ch3", "24:12", 890000, 4],
  ["JavaScript ES2026 Yangi Imkoniyatlari To‘liq Sharh", "Technology", "ch1", "15:30", 540000, 1],
  ["1 Soatda HTML5 va CSS3 Asoslarini O‘rganamiz", "Education", "ch4", "58:10", 1120000, 7],
  ["Chempionlar Ligasi Finalining Eng Muhim Lahzalari", "Sport", "ch5", "12:08", 2300000, 3],
  ["Samarqand Registon Maydoni — 4K Tungi Sayohat", "Travel", "ch6", "14:22", 670000, 5],
  ["Yangi Elektromobil Test-Drayv: 650 km Masofa Haqiqatmi?", "Cars", "ch7", "19:40", 980000, 6],
  ["Haqiqiy Samarqand Oshini Tayyorlash Sirlari", "Cooking", "ch8", "16:55", 1750000, 10],
  ["Qora Tuynuklar Ichida Nima Bor? Ilmiy Tushuntirish", "Science", "ch9", "21:14", 840000, 8],
  ["Dasturchilar Hayotidan Eng Kulgili Vaziyatlar", "Comedy", "ch10", "09:45", 1310000, 2],
  ["Sun’iy Intellekt 2026: Dunyo Iqtisodiyoti Qanday O‘zgarmoqda?", "News", "ch11", "11:30", 620000, 1],
  ["Katta Viktorina: 100 ta Savolga Kim Javob Beradi?", "Entertainment", "ch12", "32:18", 940000, 9],
  ["Responsive Web Dizayn: Flexbox va CSS Grid Amaliyoti", "Technology", "ch13", "27:05", 430000, 11],
  ["Yomg‘ir Ostida Pianino va Skripka Konserti", "Music", "ch14", "45:00", 790000, 14],
  ["Elden Ring Speedrun — Jahon Rekordi Tahlili", "Gaming", "ch15", "17:49", 510000, 12],
  ["Mantiqiy Masalalar: Miyani Charxlovchi 15 ta Jumboq", "Education", "ch16", "13:20", 390000, 15],
  ["10 Daqiqada Tayyor Bo‘ladigan 5 Xil Mazali Nonushta", "Cooking", "ch17", "10:15", 880000, 4],
  ["Gibrid va Turbo Dvigatellar Taqqoslash", "Cars", "ch18", "22:33", 460000, 16],
  ["Buxoro va Xiva Bo‘ylab 3 Kunlik Sayohat Qo‘llanmasi", "Travel", "ch19", "26:40", 520000, 18],
  ["Kvant Kompyuterlar Qanday Ishlaydi? Oddiy Tilda", "Science", "ch20", "18:02", 710000, 6],
  ["Uyda Jihozlarsiz 20 Daqiqalik Kuchli Mashqlar", "Sport", "ch21", "20:10", 640000, 13],
  ["2026-Yilning Eng Yaxshi Flagman Smartfonlari Reytingi", "Technology", "ch22", "16:48", 1190000, 3],
  ["Simfonik Orkestr — Kino Saundtreklari Jonli Ijroda", "Music", "ch2", "38:15", 950000, 20],
  ["Strategik O‘yinlar Turniri: Final Janglari", "Gaming", "ch3", "41:20", 480000, 19],
  ["Backend vs Frontend: Qaysi Yo‘nalishni Tanlash Kerak?", "Education", "ch4", "14:50", 760000, 5],
  ["Boks Tarixidagi Eng Tezkor Nokautlar Sharhi", "Sport", "ch5", "11:42", 1680000, 22],
  ["Shveytsariya Alplari: Poezdda Unutilmas Sayohat", "Travel", "ch6", "23:11", 1040000, 17],
  ["Avtonom Boshqaruv Tizimlari Qanchalik Xavfsiz?", "Cars", "ch7", "15:19", 370000, 21],
  ["Uy Sharoitida Italiya Pitsasi Tayyorlash", "Cooking", "ch8", "12:44", 910000, 8],
  ["Mars Sayyorasida Hayot Izlarini Qidirish Missiyasi", "Science", "ch9", "25:30", 830000, 14],
  ["Ofisdagi Eng Qiziqarli Hazillar To‘plami", "Comedy", "ch10", "08:55", 1150000, 7],
  ["Global Texnologiya Sammiti: Asosiy Yangiliklar", "News", "ch11", "09:30", 340000, 2],
  ["Mashhur San’atkorlar Bilan Ochiq Suhbat Podkasti", "Entertainment", "ch12", "52:10", 690000, 15],
  ["UI/UX Dizaynda Ranglar Psixologiyasi va Tipografiya", "Technology", "ch13", "19:05", 310000, 24],
  ["Sharqona O‘zbek Kuylari — Zamonaviy Aranjimirovka", "Music", "ch14", "29:40", 1280000, 9],
  ["Open World O‘yinlarda Yashirin Sirlar va Easter Egglar", "Gaming", "ch15", "16:25", 620000, 11],
  ["Ingliz Tilini Tez O‘rganishning 7 Samarali Usuli", "Education", "ch16", "14:12", 1490000, 25],
  ["Shokoladli Desert: Pechsiz 15 Daqiqada Tayyor", "Cooking", "ch17", "07:50", 1020000, 6],
  ["Klassik Retro Avtomobillar Ko‘rgazmasidan Reportaj", "Cars", "ch18", "18:36", 440000, 27],
  ["Chimyonda Qishki Dam Olish va Chang‘i Uchish", "Travel", "ch19", "13:58", 570000, 12],
  ["DNK va Genetika: Kelajak Tibbiyoti Qanday Bo‘ladi?", "Science", "ch20", "22:18", 490000, 28],
  ["Marafonga Tayyorgarlik: Yugurish Texnikasi", "Sport", "ch21", "15:44", 280000, 19],
  ["Noutbuk Tanlashda Nimalarga E’tibor Berish Kerak?", "Technology", "ch22", "17:10", 660000, 10],
  ["Stand-Up Kechasi: Eng Yaxshi Monologlar", "Comedy", "ch10", "24:05", 870000, 16],
  ["Ekologiya va Yashil Energiya Yangiliklari", "News", "ch11", "10:40", 295000, 4],
  ["Sayohat Sumkasiga Nimalar Solish Kerak? Layfxaklar", "Entertainment", "ch12", "11:15", 530000, 23],
  ["Git va GitHub Bilan Professional Jamoaviy Ishlash", "Education", "ch4", "31:20", 470000, 13],
  ["Akustik Gitara Darsi: 0 dan Birinchi Kuygacha", "Music", "ch14", "21:45", 590000, 29],
  ["Simulyator Poygalar: Professional Rul Bilan Sinov", "Gaming", "ch3", "19:30", 410000, 18],
  ["O‘zbek Milliy Shirinliklari Tayyorlash Jarayoni", "Cooking", "ch8", "14:05", 740000, 21],
  ["Quyosh Tizimidagi Eng G‘aroyib Yo‘ldoshlar", "Science", "ch9", "16:50", 680000, 11],
  ["Yilning Eng Kutilgan Sport Musobaqalari Taqvimi", "Sport", "ch5", "09:20", 390000, 3]
];

function buildInitialVideos() {
  return VIDEO_TOPICS.map((item, idx) => {
    const id = "vid_" + (idx + 1);
    const [title, category, channelId, duration, views, daysAgo] = item;
    return {
      id,
      title,
      category,
      channelId,
      duration,
      views,
      daysAgo,
      likes: Math.floor(views * 0.045),
      dislikes: Math.floor(views * 0.002),
      thumbnail: `images/thumb_${idx + 1}.svg`,
      videoUrl: SAMPLE_STREAMS[idx % SAMPLE_STREAMS.length],
      description: `${title} — YOUTUBE WEB platformasidagi ${category} yo‘nalishiga oid maxsus video dastur. Kanalga obuna bo‘ling va fikrlaringizni izohlarda qoldiring.`,
      tags: [category.toLowerCase(), "youtubeweb", "2026", "hd"],
      privacy: "Public",
      isShort: idx % 5 === 0,
      isUserUploaded: false
    };
  });
}

const STORAGE_KEY = "youtube_web_state_v1";

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Storage parse error", e);
    }
  }
  return {
    lang: "uz",
    theme: "light",
    autoplay: true,
    channels: DEFAULT_CHANNELS,
    videos: buildInitialVideos(),
    subscriptions: ["ch1", "ch2", "ch4"],
    likedIds: [],
    dislikedIds: [],
    watchLaterIds: ["vid_3", "vid_8"],
    downloadedIds: ["vid_1"],
    historyIds: ["vid_1", "vid_4"],
    playlists: [
      { id: "pl_1", name: "Sevimli Darsliklar", videoIds: ["vid_3", "vid_4", "vid_13"] },
      { id: "pl_2", name: "Dam olish va Musiqa", videoIds: ["vid_1", "vid_14"] }
    ],
    comments: {
      vid_1: [
        { id: "c1", author: "Azizbek", text: "Juda ajoyib musiqa, kod yozishda zo‘r yordam beradi!", date: "2 soat oldin", replies: ["Rahmat! Yana yangi to‘plamlar chiqaramiz."] }
      ]
    },
    notifications: [
      { id: "n1", text: "UzTech Studio yangi video yukladi: JavaScript ES2026", time: "10 daqiqa oldin", unread: true },
      { id: "n2", text: "CodeAcademy UZ sizning izohingizga javob berdi", time: "1 soat oldin", unread: true },
      { id: "n3", text: "Navo Music HD kanaliga obuna tasdiqlandi", time: "Kecha", unread: true }
    ],
    currentUser: null
  };
}

let state = loadState();
let currentSection = "home";
let selectedCategory = "All";
let searchQuery = "";
let sortMode = "default";
let activeVideoId = null;
let activeChannelId = null;
let currentShortIndex = 0;
let playlistTargetVideoId = null;
let sessionVideoBlobs = {}; // Runtime object URLs for large local video files

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    showToast("Xotira limiti: katta fayl faqat joriy sessiyada saqlandi.");
  }
}

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.uz[key] || key;
}

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(".0", "") + "M";
  if (num >= 1000) return (num / 1000).toFixed(1).replace(".0", "") + "K";
  return String(num);
}

function formatDaysAgo(days) {
  if (state.lang === "en") return days === 1 ? "1 day ago" : `${days} days ago`;
  if (state.lang === "ru") return `${days} дн. назад`;
  return `${days} kun oldin`;
}

function getChannel(id) {
  return state.channels.find((c) => c.id === id) || state.channels[0];
}

function getVideoSrc(video) {
  return sessionVideoBlobs[video.id] || video.videoUrl;
}

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

/* THEME & LANGUAGE */
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("themeIcon").textContent = state.theme === "dark" ? "☀️" : "🌙";
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.getElementById("languageSelect").value = state.lang;
  document.getElementById("settingsLangSelect").value = state.lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key));
  });

  renderCategoryChips();
  renderCurrentSection();
}

/* NAVIGATION */
function switchSection(sectionName) {
  currentSection = sectionName;
  document.querySelectorAll(".page-section").forEach((sec) => sec.classList.add("hidden"));
  const target = document.getElementById(`section-${sectionName}`);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-section") === sectionName);
  });

  if (sectionName !== "watch") {
    const player = document.getElementById("mainVideoPlayer");
    if (player) player.pause();
  }

  document.getElementById("sidebar").classList.remove("mobile-open");
  renderCurrentSection();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCurrentSection() {
  if (currentSection === "home") renderHomeVideos();
  else if (currentSection === "watch" && activeVideoId) openWatchPage(activeVideoId, false);
  else if (currentSection === "shorts") renderShorts();
  else if (currentSection === "subscriptions") renderSubscriptions();
  else if (currentSection === "channels") renderChannelsDirectory();
  else if (currentSection === "channel-detail" && activeChannelId) openChannelDetail(activeChannelId);
  else if (currentSection === "history") renderSimpleVideoGrid("historyGrid", state.historyIds);
  else if (currentSection === "playlists") renderPlaylistsPage();
  else if (currentSection === "your-videos") {
    const ids = state.videos.filter((v) => v.isUserUploaded).map((v) => v.id);
    renderSimpleVideoGrid("yourVideosGrid", ids);
  } else if (currentSection === "watch-later") renderSimpleVideoGrid("watchLaterGrid", state.watchLaterIds);
  else if (currentSection === "liked-videos") renderSimpleVideoGrid("likedVideosGrid", state.likedIds);
  else if (currentSection === "downloads") renderSimpleVideoGrid("downloadsGrid", state.downloadedIds);
  else if (currentSection === "profile") renderProfilePage();
}

/* HOME & FILTERING */
function renderCategoryChips() {
  const row = document.getElementById("categoryChips");
  row.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn" + (selectedCategory === cat ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      selectedCategory = cat;
      renderCategoryChips();
      renderHomeVideos();
    });
    row.appendChild(btn);
  });
}

function getFilteredVideos() {
  let list = state.videos.filter((v) => v.privacy !== "Private" || v.isUserUploaded);

  if (selectedCategory !== "All") {
    list = list.filter((v) => v.category === selectedCategory);
  }

  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase();
    list = list.filter((v) => {
      const ch = getChannel(v.channelId);
      return (
        v.title.toLowerCase().includes(q) ||
        ch.name.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
      );
    });
  }

  if (sortMode === "views") {
    list = [...list].sort((a, b) => b.views - a.views);
  } else if (sortMode === "newest") {
    list = [...list].sort((a, b) => a.daysAgo - b.daysAgo);
  } else if (sortMode === "popular") {
    list = [...list].sort((a, b) => b.likes - a.likes);
  }

  return list;
}

function createVideoCard(video) {
  const channel = getChannel(video.channelId);
  const card = document.createElement("article");
  card.className = "video-card";

  card.innerHTML = `
    <div class="thumb-wrap">
      <img src="${video.thumbnail}" alt="${video.title}" loading="lazy" />
      <span class="duration-badge">${video.duration}</span>
    </div>
    <div class="card-body">
      <img class="card-avatar" src="${channel.avatar}" alt="${channel.name}" />
      <div class="card-info">
        <h3 class="card-title">${video.title}</h3>
        <p class="card-channel">${channel.name}</p>
        <p class="card-meta">${formatNumber(video.views)} ${t("views_label")} • ${formatDaysAgo(video.daysAgo)}</p>
      </div>
      <div class="card-menu-wrap">
        <button type="button" class="card-dots-btn" aria-label="Menu">⋮</button>
        <div class="card-dropdown hidden">
          <button type="button" data-action="watch-later">⏰ ${t("nav_watch_later")}</button>
          <button type="button" data-action="playlist">📑 ${t("save")}</button>
          <button type="button" data-action="download">⬇️ ${t("download")}</button>
          <button type="button" data-action="share">↗ ${t("share")}</button>
        </div>
      </div>
    </div>
  `;

  card.querySelector(".thumb-wrap").addEventListener("click", () => openWatchPage(video.id));
  card.querySelector(".card-title").addEventListener("click", () => openWatchPage(video.id));
  card.querySelector(".card-avatar").addEventListener("click", () => openChannelDetail(channel.id));
  card.querySelector(".card-channel").addEventListener("click", () => openChannelDetail(channel.id));

  const dotsBtn = card.querySelector(".card-dots-btn");
  const dropdown = card.querySelector(".card-dropdown");
  dotsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".card-dropdown").forEach((d) => {
      if (d !== dropdown) d.classList.add("hidden");
    });
    dropdown.classList.toggle("hidden");
  });

  dropdown.querySelector('[data-action="watch-later"]').addEventListener("click", () => {
    toggleWatchLater(video.id);
    dropdown.classList.add("hidden");
  });
  dropdown.querySelector('[data-action="playlist"]').addEventListener("click", () => {
    openSavePlaylistModal(video.id);
    dropdown.classList.add("hidden");
  });
  dropdown.querySelector('[data-action="download"]').addEventListener("click", () => {
    toggleDownload(video.id);
    dropdown.classList.add("hidden");
  });
  dropdown.querySelector('[data-action="share"]').addEventListener("click", () => {
    openShareModal(video.id);
    dropdown.classList.add("hidden");
  });

  return card;
}

function renderHomeVideos() {
  const grid = document.getElementById("videoGrid");
  const statusBar = document.getElementById("searchStatusBar");
  const statusText = document.getElementById("searchStatusText");
  const videos = getFilteredVideos();

  if (searchQuery.trim() !== "" || selectedCategory !== "All") {
    statusBar.classList.remove("hidden");
    statusText.textContent = `${videos.length} ta natija (${selectedCategory}${searchQuery ? ` • "${searchQuery}"` : ""})`;
  } else {
    statusBar.classList.add("hidden");
  }

  grid.innerHTML = "";
  if (videos.length === 0) {
    grid.innerHTML = `<p class="muted-text">${t("empty_list")}</p>`;
    return;
  }

  videos.forEach((v) => grid.appendChild(createVideoCard(v)));
}

function renderSimpleVideoGrid(containerId, videoIds) {
  const grid = document.getElementById(containerId);
  grid.innerHTML = "";
  const items = videoIds
    .map((id) => state.videos.find((v) => v.id === id))
    .filter(Boolean);

  if (items.length === 0) {
    grid.innerHTML = `<p class="muted-text">${t("empty_list")}</p>`;
    return;
  }

  items.forEach((v) => grid.appendChild(createVideoCard(v)));
}

/* WATCH PAGE & CUSTOM VIDEO PLAYER */
function openWatchPage(videoId, incrementView = true) {
  const video = state.videos.find((v) => v.id === videoId);
  if (!video) return;

  activeVideoId = videoId;
  if (incrementView) {
    video.views += 1;
    state.historyIds = [videoId, ...state.historyIds.filter((id) => id !== videoId)].slice(0, 50);
    saveState();
  }

  currentSection = "watch";
  document.querySelectorAll(".page-section").forEach((sec) => sec.classList.add("hidden"));
  document.getElementById("section-watch").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  const player = document.getElementById("mainVideoPlayer");
  player.src = getVideoSrc(video);
  player.playbackRate = Number(document.getElementById("speedSelect").value || 1);
  if (state.autoplay) {
    player.play().catch(() => {});
  }

  const channel = getChannel(video.channelId);
  document.getElementById("watchTitle").textContent = video.title;
  document.getElementById("watchChannelAvatar").src = channel.avatar;
  document.getElementById("watchChannelName").textContent = channel.name;
  document.getElementById("watchChannelSubs").textContent = `${formatNumber(channel.subs)} ${t("subs_label")}`;

  document.getElementById("watchChannelName").onclick = () => openChannelDetail(channel.id);
  document.getElementById("watchChannelAvatar").onclick = () => openChannelDetail(channel.id);

  updateWatchActionStates(video, channel);

  document.getElementById("watchViewsDate").textContent = `${formatNumber(video.views)} ${t("views_label")} • ${formatDaysAgo(video.daysAgo)}`;
  document.getElementById("watchCategoryTag").textContent = video.category;
  document.getElementById("watchDescription").textContent = video.description;

  const tagsRow = document.getElementById("watchTagsList");
  tagsRow.innerHTML = video.tags.map((tag) => `<span class="hash-tag">#${tag}</span>`).join(" ");

  renderComments(video.id);
  renderRecommended(video.id);
}

function updateWatchActionStates(video, channel) {
  const subBtn = document.getElementById("watchSubscribeBtn");
  const isSub = state.subscriptions.includes(channel.id);
  subBtn.textContent = isSub ? t("subscribed") : t("subscribe");
  subBtn.classList.toggle("subscribed", isSub);

  const likeBtn = document.getElementById("watchLikeBtn");
  const dislikeBtn = document.getElementById("watchDislikeBtn");
  likeBtn.classList.toggle("active", state.likedIds.includes(video.id));
  dislikeBtn.classList.toggle("active", state.dislikedIds.includes(video.id));

  document.getElementById("watchLikeCount").textContent = formatNumber(video.likes);
  document.getElementById("watchDislikeCount").textContent = formatNumber(video.dislikes);

  document.getElementById("watchLaterToggleBtn").classList.toggle("active", state.watchLaterIds.includes(video.id));
  document.getElementById("watchDownloadBtn").classList.toggle("active", state.downloadedIds.includes(video.id));
}

function formatTime(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function initCustomPlayerControls() {
  const player = document.getElementById("mainVideoPlayer");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const muteBtn = document.getElementById("muteBtn");
  const volumeSlider = document.getElementById("volumeSlider");
  const seekBar = document.getElementById("seekBar");
  const speedSelect = document.getElementById("speedSelect");
  const qualitySelect = document.getElementById("qualitySelect");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const wrapper = document.getElementById("playerWrapper");

  playPauseBtn.addEventListener("click", () => {
    if (player.paused) player.play();
    else player.pause();
  });

  player.addEventListener("play", () => (playPauseBtn.textContent = "⏸"));
  player.addEventListener("pause", () => (playPauseBtn.textContent = "▶"));

  player.addEventListener("timeupdate", () => {
    document.getElementById("currentTimeText").textContent = formatTime(player.currentTime);
    document.getElementById("durationText").textContent = formatTime(player.duration);
    if (player.duration) {
      seekBar.value = (player.currentTime / player.duration) * 100;
    }
  });

  seekBar.addEventListener("input", () => {
    if (player.duration) {
      player.currentTime = (seekBar.value / 100) * player.duration;
    }
  });

  volumeSlider.addEventListener("input", () => {
    player.volume = Number(volumeSlider.value);
    player.muted = player.volume === 0;
    muteBtn.textContent = player.muted ? "🔇" : "🔊";
  });

  muteBtn.addEventListener("click", () => {
    player.muted = !player.muted;
    muteBtn.textContent = player.muted ? "🔇" : "🔊";
  });

  speedSelect.addEventListener("change", () => {
    player.playbackRate = Number(speedSelect.value);
  });

  qualitySelect.addEventListener("change", () => {
    showToast(`Video sifati (Demo): ${qualitySelect.value}`);
  });

  fullscreenBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      wrapper.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });
}

function renderRecommended(excludeId) {
  const listEl = document.getElementById("recommendedList");
  listEl.innerHTML = "";
  const recs = state.videos.filter((v) => v.id !== excludeId).slice(0, 14);
  recs.forEach((v) => {
    const ch = getChannel(v.channelId);
    const item = document.createElement("div");
    item.className = "rec-card";
    item.innerHTML = `
      <img src="${v.thumbnail}" alt="${v.title}" />
      <div class="rec-info">
        <h4>${v.title}</h4>
        <p>${ch.name}</p>
        <p>${formatNumber(v.views)} ${t("views_label")} • ${v.duration}</p>
      </div>
    `;
    item.addEventListener("click", () => openWatchPage(v.id));
    listEl.appendChild(item);
  });
}

/* COMMENTS */
function renderComments(videoId) {
  const list = state.comments[videoId] || [];
  document.getElementById("commentsCount").textContent = list.length;
  const container = document.getElementById("commentsList");
  container.innerHTML = "";

  list.forEach((c) => {
    const div = document.createElement("div");
    div.className = "comment-item";
    div.innerHTML = `
      <div class="comment-head">
        <strong>${c.author}</strong>
        <span class="muted-text">${c.date}</span>
      </div>
      <p>${c.text}</p>
      <div class="comment-actions">
        <button type="button" class="text-btn reply-trigger">Javob berish</button>
        <button type="button" class="text-btn danger-text delete-comment-btn">O‘chirish</button>
      </div>
      <div class="reply-list">
        ${(c.replies || []).map((r) => `<div>↳ <strong>Javob:</strong> ${r}</div>`).join("")}
      </div>
    `;

    div.querySelector(".delete-comment-btn").addEventListener("click", () => {
      state.comments[videoId] = state.comments[videoId].filter((item) => item.id !== c.id);
      saveState();
      renderComments(videoId);
      showToast("Izoh o‘chirildi");
    });

    div.querySelector(".reply-trigger").addEventListener("click", () => {
      const replyText = prompt("Javob matnini kiriting:");
      if (replyText && replyText.trim()) {
        c.replies = c.replies || [];
        c.replies.push(replyText.trim());
        saveState();
        renderComments(videoId);
      }
    });

    container.appendChild(div);
  });
}

/* LIKES, WATCH LATER, DOWNLOADS, PLAYLISTS */
function toggleLike(videoId) {
  const video = state.videos.find((v) => v.id === videoId);
  if (!video) return;

  if (state.likedIds.includes(videoId)) {
    state.likedIds = state.likedIds.filter((id) => id !== videoId);
    video.likes = Math.max(0, video.likes - 1);
  } else {
    state.likedIds.push(videoId);
    video.likes += 1;
    if (state.dislikedIds.includes(videoId)) {
      state.dislikedIds = state.dislikedIds.filter((id) => id !== videoId);
      video.dislikes = Math.max(0, video.dislikes - 1);
    }
  }
  saveState();
  if (activeVideoId === videoId) updateWatchActionStates(video, getChannel(video.channelId));
}

function toggleDislike(videoId) {
  const video = state.videos.find((v) => v.id === videoId);
  if (!video) return;

  if (state.dislikedIds.includes(videoId)) {
    state.dislikedIds = state.dislikedIds.filter((id) => id !== videoId);
    video.dislikes = Math.max(0, video.dislikes - 1);
  } else {
    state.dislikedIds.push(videoId);
    video.dislikes += 1;
    if (state.likedIds.includes(videoId)) {
      state.likedIds = state.likedIds.filter((id) => id !== videoId);
      video.likes = Math.max(0, video.likes - 1);
    }
  }
  saveState();
  if (activeVideoId === videoId) updateWatchActionStates(video, getChannel(video.channelId));
}

function toggleWatchLater(videoId) {
  if (state.watchLaterIds.includes(videoId)) {
    state.watchLaterIds = state.watchLaterIds.filter((id) => id !== videoId);
    showToast("Keyinroq ko‘rishdan olib tashlandi");
  } else {
    state.watchLaterIds.push(videoId);
    showToast("Keyinroq ko‘rishga saqlandi");
  }
  saveState();
  if (activeVideoId === videoId) {
    const v = state.videos.find((item) => item.id === videoId);
    updateWatchActionStates(v, getChannel(v.channelId));
  }
}

function toggleDownload(videoId) {
  if (state.downloadedIds.includes(videoId)) {
    state.downloadedIds = state.downloadedIds.filter((id) => id !== videoId);
    showToast("Yuklab olinganlardan o‘chirildi");
  } else {
    state.downloadedIds.push(videoId);
    showToast("Offline demo ro‘yxatiga yuklab olindi");
  }
  saveState();
  if (activeVideoId === videoId) {
    const v = state.videos.find((item) => item.id === videoId);
    updateWatchActionStates(v, getChannel(v.channelId));
  }
}

function openSavePlaylistModal(videoId) {
  playlistTargetVideoId = videoId;
  renderPlaylistChecklist();
  document.getElementById("savePlaylistModal").classList.remove("hidden");
}

function renderPlaylistChecklist() {
  const box = document.getElementById("playlistChecklist");
  box.innerHTML = "";
  state.playlists.forEach((pl) => {
    const checked = pl.videoIds.includes(playlistTargetVideoId);
    const label = document.createElement("label");
    label.className = "playlist-check-item";
    label.innerHTML = `<input type="checkbox" ${checked ? "checked" : ""} /> <span>${pl.name} (${pl.videoIds.length})</span>`;
    label.querySelector("input").addEventListener("change", (e) => {
      if (e.target.checked) {
        if (!pl.videoIds.includes(playlistTargetVideoId)) pl.videoIds.push(playlistTargetVideoId);
      } else {
        pl.videoIds = pl.videoIds.filter((id) => id !== playlistTargetVideoId);
      }
      saveState();
      showToast("Playlist yangilandi");
    });
    box.appendChild(label);
  });
}

function renderPlaylistsPage() {
  const container = document.getElementById("playlistsContainer");
  container.innerHTML = "";
  state.playlists.forEach((pl) => {
    const box = document.createElement("div");
    box.className = "playlist-box";
    box.innerHTML = `
      <div class="playlist-box-head">
        <strong>${pl.name} (${pl.videoIds.length})</strong>
        <div>
          <button type="button" class="text-btn rename-pl-btn">✏️</button>
          <button type="button" class="text-btn danger-text delete-pl-btn">🗑️</button>
        </div>
      </div>
      <div class="pl-videos"></div>
    `;

    box.querySelector(".rename-pl-btn").addEventListener("click", () => {
      const nextName = prompt("Yangi playlist nomi:", pl.name);
      if (nextName && nextName.trim()) {
        pl.name = nextName.trim();
        saveState();
        renderPlaylistsPage();
      }
    });

    box.querySelector(".delete-pl-btn").addEventListener("click", () => {
      state.playlists = state.playlists.filter((p) => p.id !== pl.id);
      saveState();
      renderPlaylistsPage();
    });

    const listEl = box.querySelector(".pl-videos");
    if (pl.videoIds.length === 0) {
      listEl.innerHTML = `<p class="muted-text">${t("empty_list")}</p>`;
    } else {
      pl.videoIds.forEach((vidId) => {
        const v = state.videos.find((item) => item.id === vidId);
        if (!v) return;
        const row = document.createElement("div");
        row.className = "playlist-video-row";
        row.innerHTML = `
          <span class="clickable-channel">${v.title}</span>
          <button type="button" class="text-btn danger-text">✕</button>
        `;
        row.querySelector("span").addEventListener("click", () => openWatchPage(v.id));
        row.querySelector("button").addEventListener("click", () => {
          pl.videoIds = pl.videoIds.filter((id) => id !== vidId);
          saveState();
          renderPlaylistsPage();
        });
        listEl.appendChild(row);
      });
    }

    container.appendChild(box);
  });
}

/* SHORTS */
function renderShorts() {
  const shorts = state.videos.filter((v) => v.isShort);
  if (shorts.length === 0) return;
  if (currentShortIndex >= shorts.length) currentShortIndex = 0;
  if (currentShortIndex < 0) currentShortIndex = shorts.length - 1;

  const video = shorts[currentShortIndex];
  const channel = getChannel(video.channelId);
  const isLiked = state.likedIds.includes(video.id);
  const isSub = state.subscriptions.includes(channel.id);

  const stage = document.getElementById("shortsStage");
  stage.innerHTML = `
    <video src="${getVideoSrc(video)}" autoplay loop muted playsinline></video>
    <div class="shorts-overlay">
      <div class="shorts-meta">
        <div class="watch-channel-info">
          <img src="${channel.avatar}" alt="${channel.name}" style="width:34px;height:34px" />
          <strong>${channel.handle}</strong>
        </div>
        <h3>${video.title}</h3>
        <button type="button" id="shortSubBtn" class="subscribe-btn ${isSub ? "subscribed" : ""}">
          ${isSub ? t("subscribed") : t("subscribe")}
        </button>
      </div>
      <div class="shorts-side-actions">
        <button type="button" id="shortLikeBtn" class="short-action-btn">
          <span class="short-action-icon">${isLiked ? "❤️" : "👍"}</span>
          <span>${formatNumber(video.likes)}</span>
        </button>
        <button type="button" id="shortCommentBtn" class="short-action-btn">
          <span class="short-action-icon">💬</span>
          <span>${(state.comments[video.id] || []).length}</span>
        </button>
        <button type="button" id="shortShareBtn" class="short-action-btn">
          <span class="short-action-icon">↗</span>
          <span>${t("share")}</span>
        </button>
      </div>
    </div>
  `;

  stage.querySelector("#shortSubBtn").addEventListener("click", () => {
    toggleSubscription(channel.id);
    renderShorts();
  });
  stage.querySelector("#shortLikeBtn").addEventListener("click", () => {
    toggleLike(video.id);
    renderShorts();
  });
  stage.querySelector("#shortCommentBtn").addEventListener("click", () => openWatchPage(video.id));
  stage.querySelector("#shortShareBtn").addEventListener("click", () => openShareModal(video.id));
}

/* CHANNELS & SUBSCRIPTIONS */
function toggleSubscription(channelId) {
  const ch = getChannel(channelId);
  if (state.subscriptions.includes(channelId)) {
    state.subscriptions = state.subscriptions.filter((id) => id !== channelId);
    ch.subs = Math.max(0, ch.subs - 1);
    showToast(`${ch.name} obunasi bekor qilindi`);
  } else {
    state.subscriptions.push(channelId);
    ch.subs += 1;
    state.notifications.unshift({
      id: "n_" + Date.now(),
      text: `${ch.name} kanaliga obuna bo‘ldingiz`,
      time: "Hozirgina",
      unread: true
    });
    updateNotificationBadge();
    showToast(`${ch.name} kanaliga obuna bo‘ldingiz`);
  }
  saveState();
  if (activeVideoId) {
    const v = state.videos.find((item) => item.id === activeVideoId);
    if (v && v.channelId === channelId) updateWatchActionStates(v, ch);
  }
}

function renderSubscriptions() {
  const strip = document.getElementById("subscribedChannelsStrip");
  const grid = document.getElementById("subscriptionsVideosGrid");
  strip.innerHTML = "";

  state.subscriptions.forEach((chId) => {
    const ch = getChannel(chId);
    const el = document.createElement("div");
    el.className = "strip-channel-item";
    el.innerHTML = `<img src="${ch.avatar}" alt="${ch.name}" /><span>${ch.name}</span>`;
    el.addEventListener("click", () => openChannelDetail(ch.id));
    strip.appendChild(el);
  });

  const subVideos = state.videos.filter((v) => state.subscriptions.includes(v.channelId));
  grid.innerHTML = "";
  if (subVideos.length === 0) {
    grid.innerHTML = `<p class="muted-text">${t("empty_list")}</p>`;
    return;
  }
  subVideos.forEach((v) => grid.appendChild(createVideoCard(v)));
}

function renderChannelsDirectory() {
  const grid = document.getElementById("channelsDirectoryGrid");
  grid.innerHTML = "";
  state.channels.forEach((ch) => {
    const count = state.videos.filter((v) => v.channelId === ch.id).length;
    const isSub = state.subscriptions.includes(ch.id);
    const card = document.createElement("div");
    card.className = "channel-card";
    card.innerHTML = `
      <img src="${ch.avatar}" alt="${ch.name}" class="clickable-channel" />
      <h3 class="clickable-channel">${ch.name}</h3>
      <span class="muted-text">${ch.handle} • ${formatNumber(ch.subs)} ${t("subs_label")} • ${count} video</span>
      <p class="muted-text">${ch.desc}</p>
      <button type="button" class="subscribe-btn ${isSub ? "subscribed" : ""}">
        ${isSub ? t("subscribed") : t("subscribe")}
      </button>
    `;
    card.querySelectorAll(".clickable-channel").forEach((el) =>
      el.addEventListener("click", () => openChannelDetail(ch.id))
    );
    card.querySelector(".subscribe-btn").addEventListener("click", () => {
      toggleSubscription(ch.id);
      renderChannelsDirectory();
    });
    grid.appendChild(card);
  });
}

function openChannelDetail(channelId) {
  activeChannelId = channelId;
  currentSection = "channel-detail";
  document.querySelectorAll(".page-section").forEach((sec) => sec.classList.add("hidden"));
  document.getElementById("section-channel-detail").classList.remove("hidden");

  const ch = getChannel(channelId);
  const chVideos = state.videos.filter((v) => v.channelId === channelId);
  const isSub = state.subscriptions.includes(ch.id);

  const header = document.getElementById("channelDetailHeader");
  header.innerHTML = `
    <img src="${ch.avatar}" alt="${ch.name}" />
    <h2>${ch.name}</h2>
    <p class="muted-text">${ch.handle} • ${formatNumber(ch.subs)} ${t("subs_label")} • ${chVideos.length} video</p>
    <p>${ch.desc}</p>
    <button type="button" id="detailSubBtn" class="subscribe-btn ${isSub ? "subscribed" : ""}">
      ${isSub ? t("subscribed") : t("subscribe")}
    </button>
  `;
  header.querySelector("#detailSubBtn").addEventListener("click", () => {
    toggleSubscription(ch.id);
    openChannelDetail(ch.id);
  });

  const grid = document.getElementById("channelDetailVideos");
  grid.innerHTML = "";
  chVideos.forEach((v) => grid.appendChild(createVideoCard(v)));
}

/* NOTIFICATIONS */
function updateNotificationBadge() {
  const unreadCount = state.notifications.filter((n) => n.unread).length;
  const badge = document.getElementById("notifBadge");
  badge.textContent = unreadCount;
  badge.classList.toggle("hidden", unreadCount === 0);
}

function renderNotifications() {
  const list = document.getElementById("notifList");
  list.innerHTML = "";
  if (state.notifications.length === 0) {
    list.innerHTML = `<div class="notif-item muted-text">${t("empty_list")}</div>`;
    return;
  }
  state.notifications.forEach((n) => {
    const item = document.createElement("div");
    item.className = "notif-item" + (n.unread ? " unread" : "");
    item.innerHTML = `<div>${n.text}</div><small class="muted-text">${n.time}</small>`;
    item.addEventListener("click", () => {
      n.unread = false;
      saveState();
      updateNotificationBadge();
      renderNotifications();
    });
    list.appendChild(item);
  });
}

/* SHARE MODAL */
function openShareModal(videoId) {
  const url = `${window.location.origin}${window.location.pathname}#watch=${videoId}`;
  document.getElementById("shareUrlInput").value = url;
  document.getElementById("shareModal").classList.remove("hidden");
}

/* AUTH & PROFILE */
function updateAuthUI() {
  const authGroup = document.getElementById("authButtonsGroup");
  const userMenu = document.getElementById("userProfileMenu");
  if (state.currentUser) {
    authGroup.classList.add("hidden");
    userMenu.classList.remove("hidden");
    document.getElementById("headerUserAvatar").src = state.currentUser.avatar;
  } else {
    authGroup.classList.remove("hidden");
    userMenu.classList.add("hidden");
  }
}

function renderProfilePage() {
  const container = document.getElementById("profileContainer");
  if (!state.currentUser) {
    container.innerHTML = `
      <div class="profile-card">
        <h2>${t("nav_profile")}</h2>
        <p class="muted-text" style="margin: 10px 0 16px;">Profil va kanal yaratish uchun tizimga kiring yoki ro‘yxatdan o‘ting.</p>
        <div class="auth-buttons">
          <button type="button" id="profLoginBtn" class="btn-outline">${t("login")}</button>
          <button type="button" id="profRegBtn" class="btn-primary">${t("register")}</button>
        </div>
      </div>
    `;
    container.querySelector("#profLoginBtn").addEventListener("click", () => document.getElementById("loginModal").classList.remove("hidden"));
    container.querySelector("#profRegBtn").addEventListener("click", () => document.getElementById("registerModal").classList.remove("hidden"));
    return;
  }

  const u = state.currentUser;
  const userVideosCount = state.videos.filter((v) => v.isUserUploaded).length;
  container.innerHTML = `
    <div class="profile-card">
      <div class="watch-channel-info" style="margin-bottom: 16px;">
        <img src="${u.avatar}" alt="${u.firstName}" style="width:72px;height:72px;" />
        <div>
          <h2>${u.firstName} ${u.lastName}</h2>
          <p class="muted-text">@${u.username} • ${u.email}</p>
          <p class="muted-text">Obunalar: ${state.subscriptions.length} • Yoqqan: ${state.likedIds.length} • Yuklangan: ${userVideosCount} • Playlistlar: ${state.playlists.length}</p>
        </div>
      </div>
      <div class="watch-action-buttons">
        <button type="button" id="openCreateChBtn" class="btn-primary">+ ${t("create_channel")}</button>
        <button type="button" id="editProfNameBtn" class="btn-secondary">${t("edit_profile")}</button>
        <button type="button" id="logoutBtn" class="btn-danger">${t("logout")}</button>
      </div>
    </div>
  `;

  container.querySelector("#openCreateChBtn").addEventListener("click", () => {
    document.getElementById("createChannelModal").classList.remove("hidden");
  });

  container.querySelector("#editProfNameBtn").addEventListener("click", () => {
    const newFirst = prompt("Yangi ism:", u.firstName);
    if (newFirst && newFirst.trim()) {
      u.firstName = newFirst.trim();
      saveState();
      renderProfilePage();
      showToast("Profil yangilandi");
    }
  });

  container.querySelector("#logoutBtn").addEventListener("click", () => {
    state.currentUser = null;
    saveState();
    updateAuthUI();
    renderProfilePage();
    showToast("Tizimdan chiqildi");
  });
}

/* EVENT BINDINGS */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  updateAuthUI();
  updateNotificationBadge();
  initCustomPlayerControls();

  // Populate upload categories
  const upCat = document.getElementById("uploadCategorySelect");
  CATEGORIES.filter((c) => c !== "All").forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    upCat.appendChild(opt);
  });

  applyTranslations();

  // Sidebar toggle
  document.getElementById("menuToggleBtn").addEventListener("click", () => {
    const sb = document.getElementById("sidebar");
    const mc = document.getElementById("mainContent") || document.querySelector(".main-content");
    if (window.innerWidth <= 900) {
      sb.classList.toggle("mobile-open");
    } else {
      sb.classList.toggle("collapsed");
      mc.classList.toggle("expanded");
    }
  });

  // Left navbar clicks
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.getAttribute("data-section")));
  });

  document.querySelectorAll("[data-footer-nav]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      switchSection(a.getAttribute("data-footer-nav"));
    });
  });

  document.getElementById("logoLink").addEventListener("click", (e) => {
    e.preventDefault();
    selectedCategory = "All";
    searchQuery = "";
    document.getElementById("searchInput").value = "";
    switchSection("home");
  });

  // Search & Filter
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    clearSearchBtn.classList.toggle("hidden", searchQuery === "");
    if (currentSection !== "home") switchSection("home");
    else renderHomeVideos();
  });

  document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    searchQuery = searchInput.value;
    switchSection("home");
  });

  function clearSearchAll() {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderHomeVideos();
  }

  clearSearchBtn.addEventListener("click", clearSearchAll);
  document.getElementById("clearSearchBannerBtn").addEventListener("click", clearSearchAll);

  document.getElementById("voiceSearchBtn").addEventListener("click", () => {
    showToast("Mikrofon (Demo): 'JavaScript' bo‘yicha qidirilmoqda...");
    searchInput.value = "JavaScript";
    searchQuery = "JavaScript";
    clearSearchBtn.classList.remove("hidden");
    switchSection("home");
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderHomeVideos();
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    selectedCategory = "All";
    sortMode = "default";
    document.getElementById("sortSelect").value = "default";
    clearSearchAll();
    renderCategoryChips();
  });

  // Theme & Language
  function toggleThemeMode() {
    state.theme = state.theme === "light" ? "dark" : "light";
    saveState();
    applyTheme();
  }

  document.getElementById("themeToggleBtn").addEventListener("click", toggleThemeMode);
  document.getElementById("settingsThemeBtn").addEventListener("click", toggleThemeMode);

  document.getElementById("languageSelect").addEventListener("change", (e) => {
    state.lang = e.target.value;
    saveState();
    applyTranslations();
  });

  document.getElementById("settingsLangSelect").addEventListener("change", (e) => {
    state.lang = e.target.value;
    saveState();
    applyTranslations();
  });

  document.getElementById("autoplayToggle").addEventListener("change", (e) => {
    state.autoplay = e.target.checked;
    saveState();
  });

  document.getElementById("resetDemoDataBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  });

  // Notifications
  const notifDropdown = document.getElementById("notifDropdown");
  document.getElementById("notifBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    renderNotifications();
    notifDropdown.classList.toggle("hidden");
  });

  document.getElementById("markAllReadBtn").addEventListener("click", () => {
    state.notifications.forEach((n) => (n.unread = false));
    saveState();
    updateNotificationBadge();
    renderNotifications();
  });

  document.getElementById("clearNotifBtn").addEventListener("click", () => {
    state.notifications = [];
    saveState();
    updateNotificationBadge();
    renderNotifications();
  });

  // Watch Page Buttons
  document.getElementById("backToHomeBtn").addEventListener("click", () => switchSection("home"));
  document.getElementById("backFromChannelBtn").addEventListener("click", () => switchSection("channels"));

  document.getElementById("watchSubscribeBtn").addEventListener("click", () => {
    const v = state.videos.find((item) => item.id === activeVideoId);
    if (v) toggleSubscription(v.channelId);
  });

  document.getElementById("watchLikeBtn").addEventListener("click", () => {
    if (activeVideoId) toggleLike(activeVideoId);
  });

  document.getElementById("watchDislikeBtn").addEventListener("click", () => {
    if (activeVideoId) toggleDislike(activeVideoId);
  });

  document.getElementById("watchShareBtn").addEventListener("click", () => {
    if (activeVideoId) openShareModal(activeVideoId);
  });

  document.getElementById("watchSaveBtn").addEventListener("click", () => {
    if (activeVideoId) openSavePlaylistModal(activeVideoId);
  });

  document.getElementById("watchLaterToggleBtn").addEventListener("click", () => {
    if (activeVideoId) toggleWatchLater(activeVideoId);
  });

  document.getElementById("watchDownloadBtn").addEventListener("click", () => {
    if (activeVideoId) toggleDownload(activeVideoId);
  });

  // Comment submit
  document.getElementById("commentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("commentInput");
    const text = input.value.trim();
    if (!text || !activeVideoId) return;

    const author = state.currentUser ? `${state.currentUser.firstName} (@${state.currentUser.username})` : "Mehmon Foydalanuvchi";
    state.comments[activeVideoId] = state.comments[activeVideoId] || [];
    state.comments[activeVideoId].unshift({
      id: "c_" + Date.now(),
      author,
      text,
      date: "Hozirgina",
      replies: []
    });
    saveState();
    input.value = "";
    renderComments(activeVideoId);
    showToast("Izoh qo‘shildi");
  });

  // Shorts navigation
  document.getElementById("prevShortBtn").addEventListener("click", () => {
    currentShortIndex -= 1;
    renderShorts();
  });
  document.getElementById("nextShortBtn").addEventListener("click", () => {
    currentShortIndex += 1;
    renderShorts();
  });

  // History & Playlists
  document.getElementById("clearHistoryBtn").addEventListener("click", () => {
    state.historyIds = [];
    saveState();
    renderSimpleVideoGrid("historyGrid", []);
    showToast("Tarix tozalandi");
  });

  document.getElementById("createPlaylistBtn").addEventListener("click", () => {
    const name = prompt("Yangi playlist nomi:");
    if (name && name.trim()) {
      state.playlists.push({ id: "pl_" + Date.now(), name: name.trim(), videoIds: [] });
      saveState();
      renderPlaylistsPage();
    }
  });

  document.getElementById("quickPlaylistForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("quickPlaylistName");
    if (input.value.trim()) {
      state.playlists.push({
        id: "pl_" + Date.now(),
        name: input.value.trim(),
        videoIds: playlistTargetVideoId ? [playlistTargetVideoId] : []
      });
      input.value = "";
      saveState();
      renderPlaylistChecklist();
    }
  });

  // Share copy
  document.getElementById("copyShareUrlBtn").addEventListener("click", () => {
    const val = document.getElementById("shareUrlInput").value;
    navigator.clipboard?.writeText(val).catch(() => {});
    showToast("Havola nusxalandi!");
  });

  document.querySelectorAll(".share-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      showToast(`${chip.getAttribute("data-share-net")} orqali ulashish havolasi tayyorlandi`);
    });
  });

  // Upload Video Modal
  const openUpload = () => document.getElementById("uploadModal").classList.remove("hidden");
  document.getElementById("openUploadBtn").addEventListener("click", openUpload);
  document.getElementById("uploadFromYourVideosBtn").addEventListener("click", openUpload);

  document.getElementById("uploadVideoForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("uploadTitleInput").value.trim();
    const desc = document.getElementById("uploadDescInput").value.trim();
    const category = document.getElementById("uploadCategorySelect").value;
    const privacy = document.getElementById("uploadPrivacySelect").value;
    const tagsRaw = document.getElementById("uploadTagsInput").value;
    const videoFile = document.getElementById("uploadVideoFile").files[0];
    const thumbFile = document.getElementById("uploadThumbFile").files[0];
    const errEl = document.getElementById("uploadErrorMsg");

    if (!title) {
      errEl.textContent = "Video nomini kiriting.";
      return;
    }

    const newId = "vid_user_" + Date.now();
    let videoUrl = SAMPLE_STREAMS[0];
    if (videoFile) {
      sessionVideoBlobs[newId] = URL.createObjectURL(videoFile);
      videoUrl = sessionVideoBlobs[newId];
    }

    const finalizeVideo = (thumbUrl) => {
      const channelId = (state.currentUser && state.currentUser.channelId) || "ch1";
      const newVideo = {
        id: newId,
        title,
        category,
        channelId,
        duration: "03:45",
        views: 1,
        daysAgo: 0,
        likes: 1,
        dislikes: 0,
        thumbnail: thumbUrl,
        videoUrl,
        description: desc || title,
        tags: tagsRaw ? tagsRaw.split(",").map((s) => s.trim()).filter(Boolean) : [category.toLowerCase()],
        privacy,
        isShort: false,
        isUserUploaded: true
      };

      state.videos.unshift(newVideo);
      state.notifications.unshift({
        id: "n_" + Date.now(),
        text: `Video muvaffaqiyatli yuklandi: ${title}`,
        time: "Hozirgina",
        unread: true
      });
      saveState();
      updateNotificationBadge();
      document.getElementById("uploadModal").classList.add("hidden");
      e.target.reset();
      errEl.textContent = "";
      showToast("Video muvaffaqiyatli nashr qilindi!");
      switchSection("your-videos");
    };

    if (thumbFile) {
      const reader = new FileReader();
      reader.onload = () => finalizeVideo(reader.result);
      reader.readAsDataURL(thumbFile);
    } else {
      finalizeVideo("images/thumb_1.svg");
    }
  });

  // Auth Modals
  document.getElementById("openLoginBtn").addEventListener("click", () => document.getElementById("loginModal").classList.remove("hidden"));
  document.getElementById("openRegisterBtn").addEventListener("click", () => document.getElementById("registerModal").classList.remove("hidden"));
  document.getElementById("profileAvatarBtn").addEventListener("click", () => switchSection("profile"));

  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const firstName = document.getElementById("regFirstName").value.trim();
    const lastName = document.getElementById("regLastName").value.trim();
    const username = document.getElementById("regUsername").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const pass = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirmPassword").value;
    const avatar = document.getElementById("regAvatarSelect").value;
    const err = document.getElementById("registerErrorMsg");

    if (pass !== confirm) {
      err.textContent = "Parollar bir-biriga mos kelmadi!";
      return;
    }

    state.currentUser = { firstName, lastName, username, email, password: pass, avatar, channelId: null };
    saveState();
    updateAuthUI();
    document.getElementById("registerModal").classList.add("hidden");
    err.textContent = "";
    showToast(`Xush kelibsiz, ${firstName}!`);
  });

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const idVal = document.getElementById("loginIdentifier").value.trim();
    const pass = document.getElementById("loginPassword").value;
    const err = document.getElementById("loginErrorMsg");

    if (idVal.length < 2 || pass.length < 4) {
      err.textContent = "Login yoki parol noto‘g‘ri (kamida 4 belgi).";
      return;
    }

    state.currentUser = {
      firstName: idVal.split("@")[0],
      lastName: "User",
      username: idVal.split("@")[0],
      email: idVal.includes("@") ? idVal : `${idVal}@demo.uz`,
      avatar: "images/avatar_1.svg",
      channelId: null
    };
    saveState();
    updateAuthUI();
    document.getElementById("loginModal").classList.add("hidden");
    err.textContent = "";
    showToast("Tizimga muvaffaqiyatli kirdingiz!");
  });

  // Create Channel Modal
  document.getElementById("createChannelForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newChannelName").value.trim();
    let handle = document.getElementById("newChannelHandle").value.trim();
    if (!handle.startsWith("@")) handle = "@" + handle;
    const avatar = document.getElementById("newChannelAvatar").value;
    const desc = document.getElementById("newChannelDesc").value.trim() || "Yangi mualliflik kanali.";

    const newChId = "ch_user_" + Date.now();
    state.channels.unshift({ id: newChId, name, handle, avatar, subs: 1, desc });
    if (state.currentUser) state.currentUser.channelId = newChId;
    saveState();
    document.getElementById("createChannelModal").classList.add("hidden");
    e.target.reset();
    showToast(`"${name}" kanali yaratildi!`);
    openChannelDetail(newChId);
  });

  // Close modals
  document.querySelectorAll(".close-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-close-modal");
      document.getElementById(id).classList.add("hidden");
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".card-dropdown").forEach((d) => d.classList.add("hidden"));
    notifDropdown.classList.add("hidden");
  });
});
