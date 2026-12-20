import type { Locale } from "./config";
import type { NavId, ProjectValue } from "@/config/site";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogDescription: string;
    ogAlt: string;
  };
  header: {
    home: string;
    openMenu: string;
    closeMenu: string;
    brief: string;
    discuss: string;
    nav: Record<NavId, string>;
  };
  hero: {
    description: string;
    discuss: string;
    services: string;
    imageAlt: string;
  };
  projects: {
    title: string;
    description: string;
    previous: string;
    next: string;
    previousImage: string;
    nextImage: string;
    imageLabel: string;
    viewCase: string;
    viewAll: string;
    hideAll: string;
    openProject: string;
    category: string;
    items: {
      slug: string;
      title: string;
      description: string;
    }[];
  };
  services: {
    title: string;
    description: string;
    discuss: string;
    items: {
      title: string;
      description: string;
      imageAlt: string;
    }[];
  };
  howIWork: {
    title: string;
    description: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  about: {
    title: string;
    imageAlt: string;
    paragraphs: string[];
    skillsTitle: string;
  };
  contacts: {
    titleLine1: string;
    titleLine2: string;
    description: string;
    name: string;
    namePlaceholder: string;
    phone: string;
    email: string;
    project: string;
    projectPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    success: string;
    error: string;
    sendError: string;
    projectOptions: Record<ProjectValue, string>;
  };
  footer: {
    specialty: string;
  };
  api: {
    missingContact: string;
    invalidData: string;
    mailUnavailable: string;
    sendFailed: string;
    success: string;
    unspecified: string;
    subject: string;
    intro: string;
    name: string;
    phone: string;
    email: string;
    project: string;
    message: string;
  };
};

const uk: Dictionary = {
  meta: {
    title: "Tetiana Shudria | UI/UX Designer",
    description:
      "Тетяна Шудрія — UI/UX Design. Створюю дизайн сайтів, вебінтерфейсів і мобільних застосунків. Поєдную продуману структуру, зручність взаємодії та виразний візуальний стиль.",
    ogDescription:
      "Тетяна Шудрія — UI/UX-дизайнерка. Дизайн сайтів, вебінтерфейсів і мобільних застосунків із продуманою структурою та виразним візуальним стилем.",
    ogAlt: "Портфоліо Тетяни Шудрії — UI/UX дизайнерка",
  },
  header: {
    home: "На головну",
    openMenu: "Відкрити меню",
    closeMenu: "Закрити меню",
    brief: "ЗАПОВНИТИ БРИФ",
    discuss: "ОБГОВОРИТИ ПРОЄКТ",
    nav: {
      projects: "Проєкти",
      services: "Послуги",
      about: "Про мене",
      contacts: "Контакти",
    },
  },
  hero: {
    description:
      "Створюю дизайн сайтів, вебінтерфейсів і мобільних застосунків. Поєдную продуману структуру, зручність взаємодії та виразний візуальний стиль.",
    discuss: "ОБГОВОРИТИ ПРОЄКТ",
    services: "ПЕРЕГЛЯНУТИ ПОСЛУГИ",
    imageAlt: "Тетяна Шудрія",
  },
  projects: {
    title: "Вибрані проєкти",
    description:
      "Кожен проєкт — це окрема ідея, пошук рішень і робота над користувацьким досвідом. У цій добірці — сайти та цифрові інтерфейси, створені з увагою до деталей, зручності й візуальної цілісності.",
    previous: "Попередній проєкт",
    next: "Наступний проєкт",
    previousImage: "Попереднє зображення",
    nextImage: "Наступне зображення",
    imageLabel: "зображення",
    viewCase: "ПЕРЕГЛЯНУТИ КЕЙС",
    viewAll: "ПЕРЕГЛЯНУТИ ВСІ",
    hideAll: "ЗГОРНУТИ",
    openProject: "Відкрити проєкт",
    category: "Website Design",
    items: [
      {
        slug: "vona",
        title: "VONA",
        description:
          "Дизайн сайту для косметолога з акцентом на естетику, довіру та індивідуальний підхід.",
      },
      {
        slug: "velika-krucha",
        title: "Готель «Велика Круча»",
        description:
          "Оновлення сайту для створення сучасного та зручного інтерфейсу, що підкреслює унікальність комплексу, його історичну й культурну цінність та відкриває нові можливості для взаємодії з аудиторією.",
      },
      {
        slug: "pyriatyn",
        title: "Готель «Пирятин»",
        description:
          "Редизайн сайту готелю «Пирятин» — проєкт зі створення сучасного та зручного вебінтерфейсу, який поєднує елегантну естетику, атмосферу затишку та просту навігацію.",
      },
    ],
  },
  services: {
    title: "Мої послуги",
    description:
      "Допомагаю втілювати цифрові проєкти в продуманий дизайн — від структури та логіки до готового інтерфейсу",
    discuss: "ОБГОВОРИТИ ПРОЄКТ",
    items: [
      {
        title: "Дизайн лендингу",
        description:
          "Для презентації одного продукту, послуги або спеціальної пропозиції на одній сторінці.",
        imageAlt: "Дизайн лендингу",
      },
      {
        title: "Дизайн онлайн-сервісів",
        description:
          "Для платформ, де користувачі реєструються, керують своїми даними, замовленнями та іншими функціями.",
        imageAlt: "Дизайн онлайн-сервісу",
      },
      {
        title: "Редизайн сайту",
        description:
          "Для оновлення застарілого дизайну, покращення структури та зручності наявного сайту.",
        imageAlt: "Редизайн сайту",
      },
      {
        title: "Дизайн мобільного застосунку",
        description: "Для цифрових продуктів, якими користуються зі смартфона.",
        imageAlt: "Дизайн мобільного застосунку",
      },
    ],
  },
  howIWork: {
    title: "Як я працюю",
    description:
      "Чотири кроки від першої розмови до готових макетів. Ви завжди бачите, на якому етапі проєкт.",
    steps: [
      {
        number: "01",
        title: "Бриф і цілі",
        description:
          "З’ясовую задачу, аудиторію та головну дію, яку має зробити відвідувач.",
      },
      {
        number: "02",
        title: "Структура й логіка",
        description:
          "Продумую структуру сторінок, послідовність блоків та зручну навігацію.",
      },
      {
        number: "03",
        title: "Візуальна концепція",
        description:
          "Підбираю кольори, типографіку та візуальні рішення відповідно до вашого бренду.",
      },
      {
        number: "04",
        title: "Готові макети",
        description:
          "Опрацьовую деталі, адаптивні версії та готую макети до передачі в розробку.",
      },
    ],
  },
  about: {
    title: "Про мене",
    imageAlt: "Тетяна — UI/UX дизайнерка",
    paragraphs: [
      "Привіт! Я Тетяна — UI/UX-дизайнерка, якій подобається перетворювати складні ідеї на зрозумілі та продумані інтерфейси.",
      "У дизайні для мене важливий баланс між естетикою та функціональністю. Люблю працювати зі структурою, типографікою, кольором і деталями, щоб кожен елемент мав своє місце та призначення.",
      "Мені близький уважний і послідовний підхід до роботи, відкритість до нових ідей та постійне навчання. Вірю, що хороший дизайн починається з розуміння людей, для яких він створюється.",
    ],
    skillsTitle: "МОЇ НАВИЧКИ:",
  },
  contacts: {
    titleLine1: "МАЄТЕ ПРОЄКТ?",
    titleLine2: "ОБГОВОРИМО!",
    description:
      "Розкажіть, який дизайн вам потрібен: сайт, вебінтерфейс чи мобільний застосунок. Я ознайомлюся з вашим запитом і відповім, щоб обговорити деталі співпраці.",
    name: "Ім’я*",
    namePlaceholder: "Прізвище Ім’я",
    phone: "Номер телефону*",
    email: "Email",
    project: "Тип проєкту",
    projectPlaceholder: "Оберіть варіант",
    message: "Повідомлення",
    messagePlaceholder: "Розкажіть про проєкт...",
    submit: "НАДІСЛАТИ",
    success: "Заявку успішно надіслано!",
    error: "Сталася помилка. Спробуйте ще раз.",
    sendError: "Не вдалося надіслати заявку.",
    projectOptions: {
      website: "Лендинг",
      "web-interface": "Багатосторінковий сайт",
      "mobile-app": "Мобільний сайт",
      other: "Інше",
    },
  },
  footer: {
    specialty: "UI/UX DESIGNER",
  },
  api: {
    missingContact: "Вкажіть ім'я та номер телефону.",
    invalidData: "Перевірте правильність введених даних.",
    mailUnavailable: "Поштовий сервіс не налаштований.",
    sendFailed: "Не вдалося надіслати заявку. Спробуйте ще раз.",
    success: "Заявку успішно надіслано!",
    unspecified: "Не вказано",
    subject: "Нова заявка з портфоліо",
    intro: "Нова заявка з сайту портфоліо.",
    name: "Ім'я",
    phone: "Номер телефону",
    email: "Email",
    project: "Тип проєкту",
    message: "Повідомлення",
  },
};

const en: Dictionary = {
  meta: {
    title: "Tetiana Shudria | UI/UX Designer",
    description:
      "Tetiana Shudria is a UI/UX designer creating websites, web interfaces, and mobile apps with thoughtful structure, comfortable interaction, and a distinctive visual style.",
    ogDescription:
      "Portfolio of Tetiana Shudria, UI/UX designer. Website, web interface, and mobile app design with clear structure and a distinctive visual style.",
    ogAlt: "Tetiana Shudria portfolio — UI/UX designer",
  },
  header: {
    home: "Back to home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    brief: "FILL IN THE BRIEF",
    discuss: "DISCUSS THE PROJECT",
    nav: {
      projects: "Projects",
      services: "Services",
      about: "About",
      contacts: "Contacts",
    },
  },
  hero: {
    description:
      "I design websites, web interfaces, and mobile apps. I combine thoughtful structure, comfortable interaction, and a distinctive visual style.",
    discuss: "DISCUSS THE PROJECT",
    services: "VIEW SERVICES",
    imageAlt: "Tetiana Shudria",
  },
  projects: {
    title: "Selected projects",
    description:
      "Each project is a separate idea, a search for the right solution, and careful work on the user experience. This selection brings together websites and digital interfaces made with attention to detail, ease of use, and visual coherence.",
    previous: "Previous project",
    next: "Next project",
    previousImage: "Previous image",
    nextImage: "Next image",
    imageLabel: "image",
    viewCase: "VIEW CASE",
    viewAll: "VIEW ALL",
    hideAll: "SHOW LESS",
    openProject: "Open project",
    category: "Website Design",
    items: [
      {
        slug: "vona",
        title: "VONA",
        description:
          "Website design for a cosmetologist, with a focus on aesthetics, trust, and a personal approach.",
      },
      {
        slug: "velika-krucha",
        title: "Velyka Krucha Hotel",
        description:
          "A website update created to give the hotel a contemporary, comfortable interface that highlights the uniqueness of the complex, its historical and cultural value, and new ways to connect with guests.",
      },
      {
        slug: "pyriatyn",
        title: "Pyriatyn Hotel",
        description:
          "A redesign of the Pyriatyn Hotel website — a contemporary, easy-to-use interface that combines elegant aesthetics, a sense of comfort, and simple navigation.",
      },
    ],
  },
  services: {
    title: "My services",
    description:
      "I help turn digital projects into considered design — from structure and logic to a finished interface.",
    discuss: "DISCUSS THE PROJECT",
    items: [
      {
        title: "Landing page design",
        description:
          "For presenting a single product, service, or special offer on one page.",
        imageAlt: "Landing page design",
      },
      {
        title: "Online service design",
        description:
          "For platforms where people sign in, manage their data, orders, and other features.",
        imageAlt: "Online service design",
      },
      {
        title: "Website redesign",
        description:
          "For refreshing outdated design and improving the structure and usability of an existing website.",
        imageAlt: "Website redesign",
      },
      {
        title: "Mobile app design",
        description: "For digital products people use on a smartphone.",
        imageAlt: "Mobile app design",
      },
    ],
  },
  howIWork: {
    title: "How I work",
    description:
      "Four steps from the first conversation to finished mockups. You always know which stage the project is in.",
    steps: [
      {
        number: "01",
        title: "Brief and goals",
        description:
          "I clarify the task, the audience, and the main action a visitor should take.",
      },
      {
        number: "02",
        title: "Structure and logic",
        description:
          "I plan the page structure, the sequence of sections, and comfortable navigation.",
      },
      {
        number: "03",
        title: "Visual concept",
        description:
          "I choose colour, typography, and visual decisions that fit your brand.",
      },
      {
        number: "04",
        title: "Finished mockups",
        description:
          "I refine the details, prepare responsive versions, and hand the mockups over for development.",
      },
    ],
  },
  about: {
    title: "About me",
    imageAlt: "Tetiana — UI/UX designer",
    paragraphs: [
      "Hello! I’m Tetiana, a UI/UX designer who enjoys turning complex ideas into clear, considered interfaces.",
      "In design, I care about the balance between aesthetics and function. I like working with structure, typography, colour, and detail so that every element has its place and purpose.",
      "I work attentively and consistently, stay open to new ideas, and keep learning. I believe good design begins with understanding the people it is made for.",
    ],
    skillsTitle: "MY SKILLS:",
  },
  contacts: {
    titleLine1: "HAVE A PROJECT?",
    titleLine2: "LET’S TALK!",
    description:
      "Tell me what you need: a website, a web interface, or a mobile app. I will review your request and get back to you to discuss the details of working together.",
    name: "Name*",
    namePlaceholder: "Last name First name",
    phone: "Phone number*",
    email: "Email",
    project: "Project type",
    projectPlaceholder: "Choose an option",
    message: "Message",
    messagePlaceholder: "Tell me about the project...",
    submit: "SEND",
    success: "Your request has been sent.",
    error: "Something went wrong. Please try again.",
    sendError: "Could not send the request.",
    projectOptions: {
      website: "Landing page",
      "web-interface": "Multi-page website",
      "mobile-app": "Mobile website",
      other: "Other",
    },
  },
  footer: {
    specialty: "UI/UX DESIGNER",
  },
  api: {
    missingContact: "Please enter your name and phone number.",
    invalidData: "Please check the details you entered.",
    mailUnavailable: "The mail service is not configured.",
    sendFailed: "Could not send the request. Please try again.",
    success: "Your request has been sent.",
    unspecified: "Not specified",
    subject: "New portfolio enquiry",
    intro: "A new enquiry from the portfolio website.",
    name: "Name",
    phone: "Phone number",
    email: "Email",
    project: "Project type",
    message: "Message",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { uk, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
