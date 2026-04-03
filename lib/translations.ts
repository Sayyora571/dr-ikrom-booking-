export type Lang = "uz" | "ru";

export const t = {
  uz: {
    // ── Navbar ──────────────────────────────────────────────
    nav: {
      specialty: "Ortoped Jarroh",
      services: "Xizmatlar",
      about: "Biz haqimizda",
      testimonials: "Sharhlar",
      contact: "Aloqa",
      book: "Uchrashuv belgilash",
    },

    // ── Hero ─────────────────────────────────────────────────
    hero: {
      badge: "✦ Sertifikatlangan Ortoped Jarroh",
      title1: "Mutaxassis",
      title2: "Ortopedik",
      title3: "Yordam va Jarrohlik",
      subtitle:
        "Dr. Allaberdiyev Ikrom bilan harakatchanligingizni tiklang. Suyak jarrohligi, bo'g'im salomatligi va travma davolashga ixtisoslashgan. Og'riqsiz hayot sari birinchi qadamingizni qo'ying.",
      cta: "Uchrashuv belgilash",
      learnMore: "Batafsil",
      trust1: "Sertifikatlangan",
      trust2: "15+ Yil Tajriba",
      trust3: "Kun-da Konsultatsiya",
      stat1: "Bemor Davolangan",
      stat2: "Muvaffaqiyat Darajasi",
      stat3: "Yil Tajriba",
      stat4: "Operatsiya Bajarilgan",
      docTitle: "MD, FACS — Ortopediya Jarrohligi",
      nextSlot: "Keyingi Bo'sh Vaqt",
      nextSlotVal: "Ertaga, 9:00",
      rating: "Reyting",
      ratingText: "4.9 / 5 (320 sharh)",
    },

    // ── About ─────────────────────────────────────────────────
    about: {
      sectionTag: "Doktor Haqida",
      title: "Sog'ligingizni Tiklashga Bag'ishlangan",
      p1: "Dr. Allaberdiyev Ikrom — murakkab suyak jarrohligi, bo'g'imlarni saqlash va muskuloskelet travmalarini davolashga ixtisoslashgan yetakchi ortoped jarroh. 15 yildan ortiq klinik va jarrohlik tajribasi bilan u ilg'or dalillarga asoslangan usullarni mehribon, bemor birinchi yondashuv bilan birlashtiradi.",
      p2: "Bemorlarning faol, og'riqsiz hayotga qaytishlariga yordam berishga bag'ishlangan Dr. Ikrom har bir bemorning o'ziga xos ehtiyojlarini tushunish uchun vaqt ajratadi va uzoq muddatli natijalarga erishtiruvchi individual davolanish rejalarini tuzadi.",
      creds: [
        "Samarqand Davlat Tibbiyot Universiteti, MD",
        "15+ yil klinik va jarrohlik tajribasi",
        "500+ muvaffaqiyatli ortopedik operatsiya bajarilgan",
        "2,500+ bemor muvaffaqiyatli davolangan",
        "Bo'g'im almashtirish operatsiyalarida 98% muvaffaqiyat darajasi",
      ],
      stat1Label: "Yil Tajriba",
      stat2Label: "Bemor Davolangan",
      stat3Label: "Muvaffaqiyat",
      ratingLabel: "Reyting",
    },

    // ── Services ──────────────────────────────────────────────
    services: {
      sectionTag: "Biz Davolaymiz",
      title: "Keng Qamrovli Ortopedik Xizmatlar",
      subtitle:
        "Murakkab jarrohlik aralashuvlaridan profilaktik yordamgacha — ehtiyojlaringizga moslashtirilgan to'liq ortopedik davolash spektrini taqdim etamiz.",
      cta: "Konsultatsiya Belgilash",
      items: [
        {
          subtitle: "Tizza va Son",
          title: "Bo'g'im Almashtirish",
          description:
            "Surunkali og'riqni bartaraf etish va harakatchanlikni tiklash uchun minimally invasiv usullar yordamida zamonaviy tizza va son almashtirish operatsiyalari.",
        },
        {
          subtitle: "Umurtqa Parvarishi",
          title: "Umurtqa va Orqa Davolash",
          description:
            "Jarrohlik va jarrohlik bo'lmagan usullar orqali grij, umurtqa stenozi va surunkali bel og'rig'ini keng qamrovli tashxislash va davolash.",
        },
        {
          subtitle: "Shikastlanish va Tiklanish",
          title: "Sport Tibbiyoti",
          description:
            "ACL yirtilishi, rotatorsiz manchet shikastlanishi, menisk zararlanishi va boshqa sport bilan bog'liq muskuloskelet holatlari uchun mutaxassis yordam.",
        },
        {
          subtitle: "Shoshilinch va Rejalashtirilgan",
          title: "Suyak Sinishi va Travma",
          description:
            "Optimal tiklanish uchun ilg'or fiksatsiya usullari yordamida murakkab suyak sinishlari va travma shikastlanishlarini aniq barqarorlashtirish va tiklash.",
        },
        {
          subtitle: "Minimally Invasiv",
          title: "Artroskopik Jarrohlik",
          description:
            "Tiz, yelka va to'piq kabi bo'g'imlar uchun tezroq tiklanish muddati bilan minimally invasiv artroskopik jarrohlik amaliyotlari.",
        },
        {
          subtitle: "Tiklanish Rejasi",
          title: "Operatsiyadan Keyin Reabilitatsiya",
          description:
            "Operatsiyadan so'ng eng yaxshi natijani ta'minlash uchun shaxsiylashtirilgan tiklanish rejalari va reabilitatsiya bo'yicha ko'rsatmalar.",
        },
      ],
    },

    // ── Testimonials ──────────────────────────────────────────
    testimonials: {
      sectionTag: "Bemor Hikoyalari",
      title: "Haqiqiy Natijalar. O'zgargan Hayotlar.",
      subtitle:
        "Dr. Ikromga o'z sog'lig'ini ishonib topshirgan va sevgan hayotlariga qaytgan bemorlardan eshiting.",
      reviews: [
        {
          name: "Margareta Sulaymonova",
          age: 62,
          procedure: "Tizza Bo'g'imini Almashtirish",
          text: "Yillar davomida tizzadagi kuchli og'riqdan keyin jarrohlik yordam bera olishiga shubha qilardim. Dr. Ikrom har bir bosqichni ravshanlik va mehribonlik bilan tushuntirdi, natijalar esa barcha kutganlarimdan oshib ketdi. Endi nevaralari bilan sayrga chiqyapman — buning iloji yo'q deb o'ylardim.",
          date: "Mart 2024",
        },
        {
          name: "Karlos Ramirez",
          age: 34,
          procedure: "ACL Rekonstruksiyasi",
          text: "Futbol o'yinida ACL'ni yirtib oldim va juda xafa bo'ldim. Dr. Ikromning tajribasi va jamoaning qo'llab-quvvatlashi og'ir vaziyatni boshqarish mumkin qildi. Operatsiyadan 6 oy o'tib, yana musobaqalarda o'ynayapman. Ular bergan reabilitatsiya ko'rsatmalari haqiqatan ham jahon darajasida edi.",
          date: "Yanvar 2024",
        },
        {
          name: "Patrisiya Nguen",
          age: 55,
          procedure: "Son Bo'g'imini Almashtirish",
          text: "Birinchi konsultatsiyadan boshlab Dr. Allaberdiyev Ikrom meni eshitilgan va tushunilgan his qildirdi. Son almashtirish operatsiyasi muammosiz o'tdi va operatsiyadan keyingi parvarishlash rejasi juda mukammal edi. Ikki hafta ichida erkin yurayotgan edim. Uni hech kimga ko'proq tavsiya qila olmayman.",
          date: "Noyabr 2023",
        },
      ],
      stat1: "O'rtacha Reyting",
      stat2: "Tasdiqlangan Sharh",
      stat3: "Tavsiya Qilishadi",
      stat4: "Qoniqish Kafolati",
    },

    // ── FAQ ────────────────────────────────────────────────────
    faq: {
      sectionTag: "Ko'p So'raladigan Savollar",
      title: "Savol-Javoblar",
      subtitle:
        "Uchrashuv belgilashdan oldin savollaringiz bormi? Eng ko'p beriladigan savollarga javoblar.",
      items: [
        {
          q: "Dr. Ikrom bilan qanday uchrashuv belgilash mumkin?",
          a: "\"Uchrashuv belgilash\" tugmasini bosib onlayn tizimimiz orqali bevosita uchrashuv belgilashingiz mumkin. Kerakli xizmatni tanlang, qulay sana va vaqtni belgilang, shaxsiy ma'lumotlaringizni kiriting. So'rovingiz qayta ishlanganidan so'ng elektron pochtangizga tasdiqlash keladi.",
        },
        {
          q: "Birinchi konsultatsiyaga nima olib kelish kerak?",
          a: "Iltimos, shaxsiy hujjat, tibbiy sug'urta kartasi, holatingizga oid oldingi rentgen yoki MRT tasvirlari, joriy dori-darmon ro'yxati va shifokoringizdan yo'llanma maktubini olib keling. Hujjatlarni to'ldirish uchun 15 daqiqa oldin kelish tavsiya etiladi.",
        },
        {
          q: "Dr. Ikrom sug'urtani qabul qiladimi?",
          a: "Ha. Biz aksariyat yirik sug'urta provayderlari bilan ishlaymiz. Uchrashuvdan oldin qoplamaliqni tasdiqlash uchun ofisimizga qo'ng'iroq qilishingiz yoki sug'urta provayderingiz bilan bog'lanishingizni tavsiya qilamiz.",
        },
        {
          q: "Bo'g'im almashtirish operatsiyasidan keyin tiklanish muddati qancha?",
          a: "Tiklanish muddatlari operatsiya turiga va individual sog'liq omillariga bog'liq. Tizza yoki son almashtirishdan o'tgan aksariyat bemorlar operatsiyadan bir kun o'tgach yordamchi vosita bilan yurishni boshlaydi va 6 hafta ichida kundalik yengil faoliyatga qaytadi. To'liq tiklanish odatda 3–6 oy davom etadi.",
        },
        {
          q: "Dr. Ikromdan ikkinchi fikr olish mumkinmi?",
          a: "Albatta. Dr. Ikrom ikkinchi fikr izlayotgan bemorlarni mamnuniyat bilan qabul qiladi. \"Dastlabki Konsultatsiya\" uchrashuvi belgilang va barcha tegishli tasvir hisobotlari hamda tibbiy hujjatlarni olib keling.",
        },
        {
          q: "Masofaviy yoki virtual konsultatsiyalar mavjudmi?",
          a: "Ha. Tasvirlar allaqachon olingan takroriy uchrashuvlar, operatsiyadan keyingi nazorat va dastlabki baholashlar uchun virtual konsultatsiyalar taklif qilamiz. Uchrashuv belgilashda xizmat turi sifatida \"Teletibbiyot\"ni tanlang.",
        },
        {
          q: "Uchrashuv oldidan og'riqni qanday boshqarish mumkin?",
          a: "Uchrashuvni kutayotganda: shikastlangan joyni dam oldirib qo'ying, bir necha marotaba 15–20 daqiqa muz bosing, shishganda oyoq-qo'lni ko'taring va ko'rsatmalarga ko'ra dori-darmon qabul qiling. Agar og'riq kuchli bo'lsa yoki to'satdan harakat qila olmasangiz, darhol tez tibbiy yordam chaqiring.",
        },
      ],
      cta: {
        title: "Boshqa Savollaringiz Bormi?",
        subtitle:
          "Jamoamiz qo'shimcha savollaringizga javob berishdan mamnun. Konsultatsiya belgilang yoki to'g'ridan-to'g'ri murojaat qiling.",
        btn1: "Konsultatsiya Belgilash",
        btn2: "Qo'ng'iroq: +998 55 702 10 63",
      },
    },

    // ── Footer ────────────────────────────────────────────────
    footer: {
      tagline: "Ilg'or ortopedik yordam orqali harakatchanlikni tiklash va hayot sifatini yaxshilashga bag'ishlangan.",
      quickLinks: "Tezkor Havolalar",
      contact: "Aloqa",
      phone: "+998 55 702 10 63",
      email: "dr.ikrom@zarmetpratiksha.uz",
      address: "Isayev ko'ch. 16, 140100, Samarqand, O'zbekiston",
      rights: "Barcha huquqlar himoyalangan.",
      specialty: "Zarmet Pratiksha — Ortopediya Jarrohligi",
    },

    // ── Booking page ──────────────────────────────────────────
    bookPage: {
      sectionTag: "Uchrashuv Belgilash",
      title: "Uchrashuvingizni Belgilang",
      subtitle:
        "Dr. Allaberdiyev Ikrom bilan konsultatsiya uchun uchrashuvni belgilash uchun quyidagi bosqichlarni bajaring.",
    },

    // ── BookingWizard ─────────────────────────────────────────
    wizard: {
      steps: ["Xizmat", "Sana va Vaqt", "Ma'lumotlar", "Tasdiqlash"],
    },

    // ── StepService ───────────────────────────────────────────
    stepService: {
      title: "Xizmat Tanlang",
      subtitle: "Tashrif sababini tanlang.",
      next: "Davom etish",
      error: "Iltimos, xizmatni tanlang",
      services: [
        {
          label: "Dastlabki Konsultatsiya",
          description: "Ortopedik holatingizni baholash va davolash variantlarini muhokama qilish uchun birinchi tashrif.",
          duration: "45–60 daq",
        },
        {
          label: "Takroriy Tashrif",
          description: "Oldingi konsultatsiya yoki joriy davolash rejasidan keyin tekshiruv.",
          duration: "20–30 daq",
        },
        {
          label: "Operatsiyaga Tayyorgarlik",
          description: "Rejalashtirilgan operatsiyadan oldin preoperativ baholash va tayyorgarlik.",
          duration: "60–90 daq",
        },
        {
          label: "Ikkinchi Fikr",
          description: "Mavjud tashxis yoki davolash rejangizni mutaxassis ortopedik ko'rib chiqishi.",
          duration: "45–60 daq",
        },
      ],
    },

    // ── StepDateTime ──────────────────────────────────────────
    stepDateTime: {
      title: "Sana va Vaqt Tanlang",
      subtitle: "Mavjud uchrashuv uyasini tanlang.",
      morning: "Ertalab",
      afternoon: "Tushdan keyin",
      back: "Orqaga",
      next: "Davom etish",
      dateFirst: "Avval sanani tanlang.",
      dateError: "Iltimos, sanani tanlang",
      slotError: "Iltimos, vaqt uyasini tanlang",
      monthNames: [
        "Yanvar","Fevral","Mart","Aprel","May","Iyun",
        "Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr",
      ],
    },

    // ── StepPatientDetails ────────────────────────────────────
    stepPatient: {
      title: "Ma'lumotlaringiz",
      subtitle: "Iltimos, shaxsiy va aloqa ma'lumotlaringizni kiriting.",
      firstName: "Ism",
      lastName: "Familiya",
      email: "Elektron Pochta",
      phone: "Telefon Raqami",
      dob: "Tug'ilgan Kun",
      notes: "Holatingizni Tasvirlab Bering",
      notesOptional: "(ixtiyoriy)",
      notesPlaceholder:
        "Og'riq, shikastlanish yoki tashrif sababini qisqacha tavsiflang. Tegishli tarix yoki oldingi davolashlarni ham yozing...",
      back: "Orqaga",
      next: "Uchrashuvni Ko'rib Chiqish",
      required: "Majburiy",
    },

    // ── StepConfirmation ──────────────────────────────────────
    stepConfirm: {
      title: "Uchrashuvingizni Ko'rib Chiqing",
      subtitle: "Yuborishdan oldin bron tafsilotlarini tasdiqlang.",
      apptSection: "Uchrashuv Tafsilotlari",
      patientSection: "Bemor Ma'lumotlari",
      serviceLabel: "Xizmat",
      dateLabel: "Sana",
      timeLabel: "Vaqt",
      nameLabel: "To'liq Ism",
      emailLabel: "Elektron Pochta",
      phoneLabel: "Telefon",
      notesLabel: "Izohlar",
      disclaimer: "Yuborish orqali siz Dr. Ikrom jamoasining uchrashuvni tasdiqlash yoki qayta belgilash uchun siz bilan bog'lanishiga rozilik bildirasiz.",
      back: "Orqaga",
      submit: "Bronni Tasdiqlash",
      submitting: "Yuborilmoqda...",
    },

    // ── StepSuccess ───────────────────────────────────────────
    stepSuccess: {
      title: "Uchrashuv So'rovi Qabul Qilindi!",
      subtitle: "Rahmat, **{name}**. Uchrashuv so'rovingiz qabul qilindi. Jamoamiz 1 ish soati ichida **{email}** manziliga elektron pochta orqali tasdiqlaydi.",
      summaryTitle: "Bron Xulosasi",
      backHome: "Bosh Sahifaga Qaytish",
      bookAnother: "Yana Uchrashuv Belgilash",
    },

    // ── Auth (login / register) ───────────────────────────────
    auth: {
      loginTab: "Kirish",
      registerTab: "Ro'yxatdan O'tish",
      pageTitle: "Xush Kelibsiz",
      pageSubtitle: "Uchrashuv belgilash uchun tizimga kiring yoki ro'yxatdan o'ting",
      email: "Elektron Pochta",
      password: "Parol",
      firstName: "Ism",
      lastName: "Familiya",
      phone: "Telefon Raqami",
      confirmPassword: "Parolni Tasdiqlash",
      loginBtn: "Kirish",
      registerBtn: "Ro'yxatdan O'tish",
      noAccount: "Hisobingiz yo'qmi?",
      hasAccount: "Allaqachon hisobingiz bormi?",
      signUpLink: "Ro'yxatdan o'ting",
      signInLink: "Kiring",
      errors: {
        not_found: "Bu elektron pochta bilan hisob topilmadi.",
        wrong_password: "Parol noto'g'ri. Qayta urinib ko'ring.",
        exists: "Bu elektron pochta allaqachon ro'yxatdan o'tgan.",
        mismatch: "Parollar mos kelmadi.",
        short_password: "Parol kamida 6 ta belgidan iborat bo'lishi kerak.",
      },
      adminRedirect: "Admin paneliga yo'naltirilmoqda...",
      requiredField: "Majburiy maydon",
      orContinueAs: "yoki",
      backToHome: "Bosh sahifaga qaytish",
    },

    // ── Service labels (shared) ───────────────────────────────
    serviceLabels: {
      "initial-consultation": "Dastlabki Konsultatsiya",
      "follow-up": "Takroriy Tashrif",
      "surgery-prep": "Operatsiyaga Tayyorgarlik",
      "second-opinion": "Ikkinchi Fikr",
    },
  },

  // ════════════════════════════════════════════════════════════
  ru: {
    nav: {
      specialty: "Хирург-ортопед",
      services: "Услуги",
      about: "О враче",
      testimonials: "Отзывы",
      contact: "Контакты",
      book: "Записаться на приём",
    },

    hero: {
      badge: "✦ Сертифицированный хирург-ортопед",
      title1: "Экспертная",
      title2: "Ортопедическая",
      title3: "Помощь и Хирургия",
      subtitle:
        "Восстановите подвижность с доктором Аллабердиевым Икромом. Специализация: хирургия костей, здоровье суставов и лечение травм. Начните путь к жизни без боли.",
      cta: "Записаться на приём",
      learnMore: "Подробнее",
      trust1: "Сертифицирован",
      trust2: "15+ лет опыта",
      trust3: "Консультации в день обращения",
      stat1: "Пролечено пациентов",
      stat2: "Успешных случаев",
      stat3: "Лет опыта",
      stat4: "Операций проведено",
      docTitle: "MD, FACS — Ортопедическая хирургия",
      nextSlot: "Ближайшее окно",
      nextSlotVal: "Завтра, 9:00",
      rating: "Рейтинг",
      ratingText: "4.9 / 5 (320 отзывов)",
    },

    about: {
      sectionTag: "О Докторе",
      title: "Посвящён Вашему Восстановлению и Здоровью",
      p1: "Доктор Аллабердиев Икром — ведущий хирург-ортопед, специализирующийся на сложных операциях на костях, сохранении суставов и травмах опорно-двигательного аппарата. Обладая более чем 15-летним клиническим и хирургическим опытом, он сочетает передовые методы доказательной медицины с чутким подходом, ставящим пациента на первое место.",
      p2: "Доктор Икром стремится помочь пациентам вернуться к активной, безболезненной жизни. Он уделяет время пониманию уникальных потребностей каждого пациента и разрабатывает индивидуальные планы лечения, обеспечивающие долгосрочные результаты.",
      creds: [
        "Самаркандский государственный медицинский университет, MD",
        "15+ лет клинического и хирургического опыта",
        "500+ успешных ортопедических операций",
        "2 500+ пациентов успешно пролечено",
        "98% успешных результатов при эндопротезировании суставов",
      ],
      stat1Label: "Лет опыта",
      stat2Label: "Пациентов",
      stat3Label: "Успех",
      ratingLabel: "Рейтинг",
    },

    services: {
      sectionTag: "Что Мы Лечим",
      title: "Комплексные Ортопедические Услуги",
      subtitle:
        "От сложных хирургических вмешательств до профилактической помощи — полный спектр ортопедического лечения, адаптированного к вашим потребностям.",
      cta: "Записаться на консультацию",
      items: [
        {
          subtitle: "Колено и Тазобедренный Сустав",
          title: "Эндопротезирование Суставов",
          description:
            "Современные операции по замене коленного и тазобедренного суставов с применением малоинвазивных методик для восстановления подвижности и устранения хронической боли.",
        },
        {
          subtitle: "Лечение Позвоночника",
          title: "Позвоночник и Спина",
          description:
            "Комплексная диагностика и лечение грыжи межпозвонковых дисков, стеноза позвоночника и хронических болей в спине хирургическими и консервативными методами.",
        },
        {
          subtitle: "Травмы и Восстановление",
          title: "Спортивная Медицина",
          description:
            "Квалифицированная помощь при разрыве ПКС, повреждениях ротаторной манжеты, травмах мениска и других спортивных повреждениях опорно-двигательного аппарата.",
        },
        {
          subtitle: "Экстренная и Плановая Помощь",
          title: "Переломы и Травмы",
          description:
            "Точная стабилизация и восстановление сложных переломов и травм с использованием передовых методов фиксации для оптимального заживления.",
        },
        {
          subtitle: "Малоинвазивная Хирургия",
          title: "Артроскопическая Хирургия",
          description:
            "Малоинвазивные артроскопические операции на суставах — коленном, плечевом, голеностопном — с более коротким периодом восстановления.",
        },
        {
          subtitle: "План Восстановления",
          title: "Послеоперационная Реабилитация",
          description:
            "Индивидуальные планы послеоперационного восстановления и рекомендации по реабилитации для достижения наилучшего результата.",
        },
      ],
    },

    testimonials: {
      sectionTag: "Истории Пациентов",
      title: "Реальные Результаты. Изменённые Жизни.",
      subtitle:
        "Послушайте пациентов, доверивших своё здоровье доктору Икрому и вернувшихся к любимой жизни.",
      reviews: [
        {
          name: "Маргарита Сулейманова",
          age: 62,
          procedure: "Эндопротезирование Коленного Сустава",
          text: "После многолетних мучительных болей в колене я сомневалась, что операция поможет. Доктор Икром объяснял каждый шаг ясно и с сочувствием, а результаты превзошли все ожидания. Я снова хожу в походы с внуками — то, что казалось невозможным.",
          date: "Март 2024",
        },
        {
          name: "Карлос Рамирес",
          age: 34,
          procedure: "Реконструкция ПКС",
          text: "Я порвал ПКС во время футбольного матча и был в отчаянии. Профессионализм доктора Икрома и поддержка всей команды сделали этот тяжёлый период управляемым. Через шесть месяцев после операции я снова играю в соревнованиях. Рекомендации по реабилитации были поистине высочайшего уровня.",
          date: "Январь 2024",
        },
        {
          name: "Патрисия Нгуен",
          age: 55,
          procedure: "Эндопротезирование Тазобедренного Сустава",
          text: "С первой консультации доктор Аллабердиев Икром дал мне почувствовать, что меня слышат и понимают. Операция прошла безупречно, а план послеоперационного ухода был невероятно детальным. Я уже через две недели ходила без боли. Не могу рекомендовать его достаточно высоко.",
          date: "Ноябрь 2023",
        },
      ],
      stat1: "Средний Рейтинг",
      stat2: "Подтверждённых Отзывов",
      stat3: "Рекомендуют",
      stat4: "Гарантия Удовлетворённости",
    },

    faq: {
      sectionTag: "Часто Задаваемые Вопросы",
      title: "Вопросы и Ответы",
      subtitle:
        "Есть вопросы перед записью? Здесь ответы на самые распространённые из них.",
      items: [
        {
          q: "Как записаться к доктору Икрому?",
          a: "Вы можете записаться через нашу онлайн-систему, нажав «Записаться на приём». Выберите нужную услугу, удобные дату и время, заполните личные данные. После обработки запроса вы получите подтверждение на электронную почту.",
        },
        {
          q: "Что нужно взять на первую консультацию?",
          a: "Пожалуйста, возьмите удостоверение личности, страховой полис, рентгеновские снимки или МРТ по вашему состоянию, список текущих лекарств и направление от лечащего врача при наличии. Рекомендуем прийти за 15 минут до приёма для заполнения анкеты.",
        },
        {
          q: "Принимает ли доктор Икром страховку?",
          a: "Да. Мы работаем с большинством крупных страховых компаний. Рекомендуем перед визитом уточнить условия покрытия у своего страховщика.",
        },
        {
          q: "Каков срок восстановления после эндопротезирования сустава?",
          a: "Сроки восстановления зависят от вида операции и индивидуальных особенностей здоровья. Большинство пациентов после замены коленного или тазобедренного сустава начинают ходить с поддержкой уже на следующий день, а через 6 недель возвращаются к лёгким ежедневным делам. Полное восстановление занимает 3–6 месяцев.",
        },
        {
          q: "Можно ли получить второе мнение у доктора Икрома?",
          a: "Конечно. Доктор Икром приветствует пациентов, желающих получить второе мнение. Запишитесь на «Первичную консультацию» и принесите все снимки и медицинские документы.",
        },
        {
          q: "Доступны ли телемедицина или виртуальные консультации?",
          a: "Да. Мы предлагаем виртуальные консультации для повторных визитов, послеоперационных осмотров и первичных оценок при наличии готовых снимков. При записи выберите «Телемедицина».",
        },
        {
          q: "Как справляться с болью до приёма?",
          a: "До визита: дайте пострадавшей зоне отдых, прикладывайте лёд на 15–20 минут несколько раз в день, держите конечность в приподнятом положении при отёке, принимайте обезболивающие по инструкции. При сильной боли или внезапной потере подвижности немедленно вызовите скорую.",
        },
      ],
      cta: {
        title: "Остались Вопросы?",
        subtitle:
          "Наша команда с удовольствием ответит на дополнительные вопросы. Запишитесь на консультацию или свяжитесь с нами напрямую.",
        btn1: "Записаться на консультацию",
        btn2: "Позвонить: +998 55 702 10 63",
      },
    },

    footer: {
      tagline: "Посвящён восстановлению подвижности и улучшению качества жизни с помощью передовой ортопедической помощи.",
      quickLinks: "Быстрые Ссылки",
      contact: "Контакты",
      phone: "+998 55 702 10 63",
      email: "dr.ikrom@zarmetpratiksha.uz",
      address: "ул. Исаева 16, 140100, Самарканд, Узбекистан",
      rights: "Все права защищены.",
      specialty: "Zarmet Pratiksha — Ортопедическая хирургия",
    },

    bookPage: {
      sectionTag: "Запись на Приём",
      title: "Запишитесь на Приём",
      subtitle:
        "Выполните следующие шаги, чтобы записаться на консультацию к доктору Аллабердиеву Икрому.",
    },

    wizard: {
      steps: ["Услуга", "Дата и время", "Данные", "Подтверждение"],
    },

    stepService: {
      title: "Выберите Услугу",
      subtitle: "Укажите причину визита.",
      next: "Продолжить",
      error: "Пожалуйста, выберите услугу",
      services: [
        {
          label: "Первичная консультация",
          description: "Первый визит для оценки ортопедического состояния и обсуждения вариантов лечения.",
          duration: "45–60 мин",
        },
        {
          label: "Повторный визит",
          description: "Осмотр после предыдущей консультации или в ходе текущего плана лечения.",
          duration: "20–30 мин",
        },
        {
          label: "Подготовка к операции",
          description: "Предоперационная оценка и подготовка перед запланированной операцией.",
          duration: "60–90 мин",
        },
        {
          label: "Второе мнение",
          description: "Экспертный ортопедический анализ вашего диагноза или плана лечения.",
          duration: "45–60 мин",
        },
      ],
    },

    stepDateTime: {
      title: "Выберите Дату и Время",
      subtitle: "Выберите доступный временной слот.",
      morning: "Утро",
      afternoon: "День",
      back: "Назад",
      next: "Продолжить",
      dateFirst: "Сначала выберите дату.",
      dateError: "Пожалуйста, выберите дату",
      slotError: "Пожалуйста, выберите время",
      monthNames: [
        "Январь","Февраль","Март","Апрель","Май","Июнь",
        "Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь",
      ],
    },

    stepPatient: {
      title: "Ваши Данные",
      subtitle: "Пожалуйста, заполните личную и контактную информацию.",
      firstName: "Имя",
      lastName: "Фамилия",
      email: "Электронная Почта",
      phone: "Номер Телефона",
      dob: "Дата Рождения",
      notes: "Опишите Ваше Состояние",
      notesOptional: "(необязательно)",
      notesPlaceholder:
        "Кратко опишите боль, травму или причину обращения. Укажите историю болезни или предыдущее лечение...",
      back: "Назад",
      next: "Проверить Запись",
      required: "Обязательно",
    },

    stepConfirm: {
      title: "Проверьте Вашу Запись",
      subtitle: "Пожалуйста, подтвердите детали записи перед отправкой.",
      apptSection: "Детали Записи",
      patientSection: "Данные Пациента",
      serviceLabel: "Услуга",
      dateLabel: "Дата",
      timeLabel: "Время",
      nameLabel: "Полное Имя",
      emailLabel: "Эл. Почта",
      phoneLabel: "Телефон",
      notesLabel: "Примечания",
      disclaimer: "Отправляя заявку, вы соглашаетесь на то, что команда доктора Икрома может связаться с вами для подтверждения или переноса записи.",
      back: "Назад",
      submit: "Подтвердить Запись",
      submitting: "Отправка...",
    },

    stepSuccess: {
      title: "Заявка на Приём Получена!",
      subtitle: "Спасибо, **{name}**. Ваша заявка на приём получена. Наша команда подтвердит запись на **{email}** в течение 1 рабочего часа.",
      summaryTitle: "Сводка Записи",
      backHome: "Вернуться на Главную",
      bookAnother: "Записаться Снова",
    },

    auth: {
      loginTab: "Войти",
      registerTab: "Регистрация",
      pageTitle: "Добро Пожаловать",
      pageSubtitle: "Войдите или зарегистрируйтесь, чтобы записаться на приём",
      email: "Электронная Почта",
      password: "Пароль",
      firstName: "Имя",
      lastName: "Фамилия",
      phone: "Номер Телефона",
      confirmPassword: "Подтвердите Пароль",
      loginBtn: "Войти",
      registerBtn: "Зарегистрироваться",
      noAccount: "Нет аккаунта?",
      hasAccount: "Уже есть аккаунт?",
      signUpLink: "Зарегистрироваться",
      signInLink: "Войти",
      errors: {
        not_found: "Аккаунт с этим email не найден.",
        wrong_password: "Неверный пароль. Попробуйте снова.",
        exists: "Этот email уже зарегистрирован.",
        mismatch: "Пароли не совпадают.",
        short_password: "Пароль должен содержать не менее 6 символов.",
      },
      adminRedirect: "Перенаправление в панель администратора...",
      requiredField: "Обязательное поле",
      orContinueAs: "или",
      backToHome: "Вернуться на главную",
    },

    serviceLabels: {
      "initial-consultation": "Первичная консультация",
      "follow-up": "Повторный визит",
      "surgery-prep": "Подготовка к операции",
      "second-opinion": "Второе мнение",
    },
  },
};

// ── Admin panel translations (bilingual) ──────────────────────────
export const adminT = {
  uz: {
    login: {
      title: "Admin Paneli",
      subtitle: "Davom etish uchun tizimga kiring",
      emailLabel: "Elektron Pochta",
      emailPlaceholder: "admin@zarmetpratiksha.uz",
      passwordLabel: "Parol",
      passwordPlaceholder: "Parolni kiriting",
      submit: "Kirish",
      error: "Email yoki parol noto'g'ri.",
      hint: "Parolni eslamayapsizmi?",
    },
    sidebar: {
      brand: "Admin Panel",
      dashboard: "Bosh sahifa",
      availability: "Mavjudlik",
      appointments: "Uchrashuvlar",
      settings: "Sozlamalar",
      logout: "Chiqish",
      doctor: "Dr. Allaberdiyev Ikrom",
      role: "Ortoped Jarroh",
    },
    dashboard: {
      title: "Bosh Sahifa",
      subtitle: "Bugungi holat va statistika",
      todayAppts: "Bugungi Uchrashuvlar",
      pendingAppts: "Kutilmoqda",
      totalAppts: "Jami Uchrashuvlar",
      availableDays: "Belgilangan Kunlar",
      recentTitle: "So'nggi So'rovlar",
      noAppts: "Hali uchrashuv so'rovlari yo'q.",
      viewAll: "Hammasini Ko'rish",
      status: {
        pending: "Kutilmoqda",
        confirmed: "Tasdiqlangan",
        cancelled: "Bekor qilingan",
      },
    },
    availability: {
      title: "Mavjudlikni Boshqarish",
      subtitle: "Bemorlar uchun qaysi kun va vaqtlarda qabul qilishingizni belgilang",
      selectDate: "Sana Tanlang",
      selectedDate: "Tanlangan Sana",
      noneSelected: "Sana tanlanmagan",
      servicesTitle: "Mavjud Xizmatlar",
      slotsTitle: "Mavjud Vaqt Uvalari",
      morning: "Ertalab",
      afternoon: "Tushdan Keyin",
      saveBtn: "Saqlash",
      clearBtn: "Tozalash",
      saved: "Saqlandi!",
      cleared: "Tozalandi!",
      allServices: "Barcha xizmatlar",
      managedDates: "Boshqarilgan Sanalar",
      noManagedDates: "Hali hech qanday sana belgilanmagan.",
      deleteDate: "O'chirish",
      services: {
        "initial-consultation": "Dastlabki Konsultatsiya",
        "follow-up": "Takroriy Tashrif",
        "surgery-prep": "Operatsiyaga Tayyorgarlik",
        "second-opinion": "Ikkinchi Fikr",
      },
    },
    appointments: {
      title: "Uchrashuvlar",
      subtitle: "Barcha uchrashuv so'rovlari",
      searchPlaceholder: "Bemor yoki xizmat bo'yicha qidirish...",
      filterAll: "Barchasi",
      filterPending: "Kutilmoqda",
      filterConfirmed: "Tasdiqlangan",
      filterCancelled: "Bekor qilingan",
      noResults: "Uchrashuv topilmadi.",
      cols: {
        patient: "Bemor",
        service: "Xizmat",
        dateTime: "Sana & Vaqt",
        contact: "Aloqa",
        status: "Holat",
        actions: "Amal",
      },
      confirm: "Tasdiqlash",
      cancel: "Bekor qilish",
      pending: "Kutilmoqda",
      confirmed: "Tasdiqlangan",
      cancelled: "Bekor qilingan",
      noAppts: "Hali uchrashuv so'rovlari yo'q.",
      clearAll: "Hammasini Tozalash",
    },
    settings: {
      title: "Sozlamalar",
      subtitle: "Parol va klinika ma'lumotlarini boshqarish",
      changePassword: "Parolni O'zgartirish",
      currentPassword: "Joriy Parol",
      newPassword: "Yangi Parol",
      confirmPassword: "Yangi Parolni Tasdiqlash",
      savePassword: "Saqlash",
      passwordSaved: "Parol muvaffaqiyatli o'zgartirildi!",
      wrongCurrent: "Joriy parol noto'g'ri.",
      mismatch: "Yangi parollar mos kelmadi.",
    },
  },
  ru: {
    login: {
      title: "Панель Администратора",
      subtitle: "Войдите, чтобы продолжить",
      emailLabel: "Электронная Почта",
      emailPlaceholder: "admin@zarmetpratiksha.uz",
      passwordLabel: "Пароль",
      passwordPlaceholder: "Введите пароль",
      submit: "Войти",
      error: "Неверный email или пароль.",
      hint: "Забыли пароль?",
    },
    sidebar: {
      brand: "Панель Управления",
      dashboard: "Главная",
      availability: "Расписание",
      appointments: "Приёмы",
      settings: "Настройки",
      logout: "Выйти",
      doctor: "Dr. Аллабердиев Икром",
      role: "Хирург-ортопед",
    },
    dashboard: {
      title: "Главная",
      subtitle: "Статистика и обзор на сегодня",
      todayAppts: "Приёмы Сегодня",
      pendingAppts: "Ожидают",
      totalAppts: "Всего Приёмов",
      availableDays: "Настроенных Дней",
      recentTitle: "Последние Заявки",
      noAppts: "Заявок на приём пока нет.",
      viewAll: "Показать Все",
      status: {
        pending: "Ожидает",
        confirmed: "Подтверждён",
        cancelled: "Отменён",
      },
    },
    availability: {
      title: "Управление Расписанием",
      subtitle: "Укажите, когда и для каких услуг вы принимаете пациентов",
      selectDate: "Выберите Дату",
      selectedDate: "Выбранная Дата",
      noneSelected: "Дата не выбрана",
      servicesTitle: "Доступные Услуги",
      slotsTitle: "Доступные Временные Слоты",
      morning: "Утро",
      afternoon: "День",
      saveBtn: "Сохранить",
      clearBtn: "Очистить",
      saved: "Сохранено!",
      cleared: "Очищено!",
      allServices: "Все услуги",
      managedDates: "Настроенные Даты",
      noManagedDates: "Даты ещё не настроены.",
      deleteDate: "Удалить",
      services: {
        "initial-consultation": "Первичная консультация",
        "follow-up": "Повторный визит",
        "surgery-prep": "Подготовка к операции",
        "second-opinion": "Второе мнение",
      },
    },
    appointments: {
      title: "Приёмы",
      subtitle: "Все заявки на приём",
      searchPlaceholder: "Поиск по пациенту или услуге...",
      filterAll: "Все",
      filterPending: "Ожидают",
      filterConfirmed: "Подтверждены",
      filterCancelled: "Отменены",
      noResults: "Приёмы не найдены.",
      cols: {
        patient: "Пациент",
        service: "Услуга",
        dateTime: "Дата и время",
        contact: "Контакт",
        status: "Статус",
        actions: "Действия",
      },
      confirm: "Подтвердить",
      cancel: "Отменить",
      pending: "Ожидает",
      confirmed: "Подтверждён",
      cancelled: "Отменён",
      noAppts: "Заявок на приём пока нет.",
      clearAll: "Очистить все",
    },
    settings: {
      title: "Настройки",
      subtitle: "Управление паролем и данными клиники",
      changePassword: "Изменить Пароль",
      currentPassword: "Текущий пароль",
      newPassword: "Новый пароль",
      confirmPassword: "Подтвердите новый пароль",
      savePassword: "Сохранить",
      passwordSaved: "Пароль успешно изменён!",
      wrongCurrent: "Текущий пароль неверен.",
      mismatch: "Новые пароли не совпадают.",
    },
  },
};
