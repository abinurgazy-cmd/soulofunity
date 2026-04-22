'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'EN' | 'RU' | 'KZ';

export interface Translations {
  nav_about: string;
  nav_events: string;
  nav_contact: string;
  contact_us: string;
  hero_eyebrow: string;
  hero_headline_1: string;
  hero_headline_2: string;
  hero_headline_3: string;
  hero_description: string;
  hero_join: string;
  hero_impact: string;
  hero_volunteers: string;
  hero_funds: string;
  hero_active: string;
  hero_our_impact: string;
  about_eyebrow: string;
  about_title_1: string;
  about_title_2: string;
  about_p1: string;
  about_p2: string;
  about_feat1_title: string;
  about_feat1_desc: string;
  about_feat2_title: string;
  about_feat2_desc: string;
  about_badge_label: string;
  missions_eyebrow: string;
  missions_title_1: string;
  missions_title_2: string;
  missions_subtitle: string;
  mission1_title: string;
  mission1_desc: string;
  mission1_tag: string;
  mission2_title: string;
  mission2_desc: string;
  mission2_tag: string;
  mission3_title: string;
  mission3_desc: string;
  mission3_tag: string;
  mission4_title: string;
  mission4_desc: string;
  mission4_tag: string;
  stat_volunteers: string;
  stat_missions: string;
  stat_funds: string;
  cta_eyebrow: string;
  cta_title_1: string;
  cta_title_2: string;
  cta_desc: string;
  cta_btn: string;
  cta_trust1: string;
  cta_trust2: string;
  cta_trust3: string;
  footer_about: string;
  footer_events: string;
  footer_privacy: string;
  footer_terms: string;
  footer_copy: string;
}

const translations: Record<Language, Translations> = {
  EN: {
    nav_about: 'About',
    nav_events: 'Missions',
    nav_contact: 'Contact',
    contact_us: 'Contact Us',
    hero_eyebrow: 'Active Philanthropy',
    hero_headline_1: 'Changing the',
    hero_headline_2: 'World',
    hero_headline_3: 'Together',
    hero_description: 'Empowering communities through impactful global events. Join our mission to build a more sustainable and compassionate modern world.',
    hero_join: 'Join Us',
    hero_impact: 'Our Impact',
    hero_volunteers: 'Volunteers',
    hero_funds: 'Funds Raised',
    hero_active: 'Active Now',
    hero_our_impact: 'Our Impact',
    about_eyebrow: 'About Us',
    about_title_1: 'Teen-Founded,',
    about_title_2: 'Globally Driven',
    about_p1: 'SoulofUnity was founded by teenagers who believed that age is no barrier to making a real difference. Born from a shared passion for justice and compassion, our organization proves that young people can lead meaningful change on a global scale.',
    about_p2: 'Our youth-led volunteer network spans social welfare, education, and community empowerment. We publish transparent impact reports so every stakeholder can see exactly where their contribution lands.',
    about_feat1_title: 'Youth Leadership',
    about_feat1_desc: 'Founded and led by teens, our organization empowers young changemakers to drive real-world impact.',
    about_feat2_title: 'Measurable Impact',
    about_feat2_desc: 'Transparent reporting on all mission outcomes — every dollar and hour tracked and published.',
    about_badge_label: 'Teen Founded',
    missions_eyebrow: 'Our Missions',
    missions_title_1: 'What We',
    missions_title_2: 'Stand For',
    missions_subtitle: 'Four core pillars that guide every action we take — from local communities to global stages.',
    mission1_title: 'Communication & Outreach',
    mission1_desc: 'Building bridges between communities through open dialogue, storytelling, and digital platforms. We amplify voices that deserve to be heard and foster genuine human connection across borders.',
    mission1_tag: 'Core Mission',
    mission2_title: 'Community Support',
    mission2_desc: 'Direct assistance to marginalized communities — providing resources, mentorship, and safe spaces that help individuals rebuild their lives and find their voice.',
    mission2_tag: 'People',
    mission3_title: 'Education & Skills',
    mission3_desc: 'Empowering youth and adults with modern skills — digital literacy, financial awareness, and leadership training that opens doors to new opportunities.',
    mission3_tag: 'Growth',
    mission4_title: 'Social Welfare',
    mission4_desc: 'Direct support to marginalized communities through food programs, mental health awareness, and access to essential resources that restore dignity and hope.',
    mission4_tag: 'People',
    stat_volunteers: 'Volunteers',
    stat_missions: 'Mission Pillars',
    stat_funds: 'Funds Raised',
    cta_eyebrow: 'Get Involved',
    cta_title_1: 'Ready to make a',
    cta_title_2: 'difference?',
    cta_desc: 'Join our active community of volunteers. Start a conversation with our mission coordinators today.',
    cta_btn: 'Chat on WhatsApp',
    cta_trust1: '100% Transparent',
    cta_trust2: 'Verified Nonprofit',
    cta_trust3: 'Global Impact',
    footer_about: 'About Us',
    footer_events: 'Missions',
    footer_privacy: 'Privacy Policy',
    footer_terms: 'Terms of Service',
    footer_copy: '© 2026 SoulofUnity',
  },
  RU: {
    nav_about: 'О нас',
    nav_events: 'Миссии',
    nav_contact: 'Контакты',
    contact_us: 'Связаться',
    hero_eyebrow: 'Активная Благотворительность',
    hero_headline_1: 'Меняем',
    hero_headline_2: 'Мир',
    hero_headline_3: 'Вместе',
    hero_description: 'Поддерживаем сообщества через масштабные глобальные события. Присоединяйтесь к нашей миссии по созданию более устойчивого и сострадательного мира.',
    hero_join: 'Присоединиться',
    hero_impact: 'Наш Вклад',
    hero_volunteers: 'Волонтёров',
    hero_funds: 'Собрано Средств',
    hero_active: 'Активны Сейчас',
    hero_our_impact: 'Наш Вклад',
    about_eyebrow: 'О нас',
    about_title_1: 'Основана Подростками,',
    about_title_2: 'Движима Миром',
    about_p1: 'SoulofUnity была основана подростками, которые верили, что возраст — не преграда для реальных перемен. Рождённая из общей страсти к справедливости и состраданию, наша организация доказывает, что молодые люди могут вести значимые изменения в глобальном масштабе.',
    about_p2: 'Наша молодёжная волонтёрская сеть охватывает социальное благополучие, образование и развитие сообществ. Мы публикуем прозрачные отчёты о результатах, чтобы каждый участник видел, куда идёт его вклад.',
    about_feat1_title: 'Молодёжное Лидерство',
    about_feat1_desc: 'Основанная и управляемая подростками, наша организация вдохновляет молодых лидеров на реальные изменения.',
    about_feat2_title: 'Измеримый Результат',
    about_feat2_desc: 'Прозрачная отчётность по всем миссиям — каждый доллар и час отслеживается и публикуется.',
    about_badge_label: 'Основана Подростками',
    missions_eyebrow: 'Наши Миссии',
    missions_title_1: 'За что мы',
    missions_title_2: 'Стоим',
    missions_subtitle: 'Четыре основных направления, которые определяют каждое наше действие — от местных сообществ до мировой арены.',
    mission1_title: 'Коммуникация и Охват',
    mission1_desc: 'Строим мосты между сообществами через открытый диалог, сторителлинг и цифровые платформы. Мы усиливаем голоса, которые заслуживают быть услышанными.',
    mission1_tag: 'Основная Миссия',
    mission2_title: 'Поддержка Сообщества',
    mission2_desc: 'Прямая помощь маргинализированным сообществам — ресурсы, наставничество и безопасные пространства, которые помогают людям восстановить жизнь и обрести голос.',
    mission2_tag: 'Люди',
    mission3_title: 'Образование и Навыки',
    mission3_desc: 'Обучение молодёжи и взрослых современным навыкам — цифровая грамотность, финансовая осведомлённость и лидерство.',
    mission3_tag: 'Развитие',
    mission4_title: 'Социальное Благополучие',
    mission4_desc: 'Прямая поддержка маргинализированных сообществ через продовольственные программы, психическое здоровье и доступ к основным ресурсам.',
    mission4_tag: 'Люди',
    stat_volunteers: 'Волонтёров',
    stat_missions: 'Направления Миссий',
    stat_funds: 'Собрано Средств',
    cta_eyebrow: 'Участвуй',
    cta_title_1: 'Готов изменить',
    cta_title_2: 'мир?',
    cta_desc: 'Присоединяйтесь к нашему активному сообществу волонтёров. Начните разговор с нашими координаторами миссии сегодня.',
    cta_btn: 'Написать в WhatsApp',
    cta_trust1: '100% Прозрачность',
    cta_trust2: 'Проверенная НКО',
    cta_trust3: 'Глобальный Вклад',
    footer_about: 'О нас',
    footer_events: 'Миссии',
    footer_privacy: 'Политика Конфиденциальности',
    footer_terms: 'Условия Использования',
    footer_copy: '© 2026 SoulofUnity',
  },
  KZ: {
    nav_about: 'Біз туралы',
    nav_events: 'Миссиялар',
    nav_contact: 'Байланыс',
    contact_us: 'Байланысу',
    hero_eyebrow: 'Белсенді Қайырымдылық',
    hero_headline_1: 'Әлемді',
    hero_headline_2: 'Бірге',
    hero_headline_3: 'Өзгертеміз',
    hero_description: 'Жаһандық іс-шаралар арқылы қоғамдастықтарды нығайтамыз. Тұрақты және мейірімді әлем құру миссиямызға қосылыңыз.',
    hero_join: 'Қосылу',
    hero_impact: 'Біздің Үлес',
    hero_volunteers: 'Волонтер',
    hero_funds: 'Жиналған Қаражат',
    hero_active: 'Қазір Белсенді',
    hero_our_impact: 'Біздің Үлес',
    about_eyebrow: 'Біз туралы',
    about_title_1: 'Жасөспірімдер Құрған,',
    about_title_2: 'Жаһандық Бастама',
    about_p1: 'SoulofUnity жасөспірімдер тарапынан құрылды — олар жастың нақты өзгеріс жасауға кедергі емес екенін дәлелдеді. Әділдік пен мейірімге деген ортақ құштарлықтан туған ұйымымыз жастардың жаһандық деңгейде маңызды өзгерістерге жетекшілік ете алатынын көрсетеді.',
    about_p2: 'Жастар басқаратын волонтерлік желіміз қоршаған ортаны қорғауды, әлеуметтік қамқорлықты, білім беруді және қоғамдастықты дамытуды қамтиды. Біз барлық мүдделі тараптар өз үлестерінің қайда жұмсалатынын нақты көре алуы үшін мөлдір есептер жариялаймыз.',
    about_feat1_title: 'Жастар Көшбасшылығы',
    about_feat1_desc: 'Жасөспірімдер негіздеген және басқаратын ұйымымыз жас өзгерткіштерді нақты нәтижелерге жетелейді.',
    about_feat2_title: 'Өлшенетін Нәтиже',
    about_feat2_desc: 'Барлық миссиялар бойынша мөлдір есептілік — әрбір доллар мен сағат бақыланады және жарияланады.',
    about_badge_label: 'Жасөспірімдер Құрған',
    missions_eyebrow: 'Біздің Миссиялар',
    missions_title_1: 'Біз нені',
    missions_title_2: 'Қолдаймыз',
    missions_subtitle: 'Жергілікті қоғамдастықтардан жаһандық сахнаға дейін — әрбір іс-қимылымызды бағыттайтын төрт негізгі бағыт.',
    mission1_title: 'Коммуникация және Тарату',
    mission1_desc: 'Ашық диалог, сторителлинг және цифрлық платформалар арқылы қоғамдастықтар арасында көпір салу. Естілуге лайық дауыстарды күшейтеміз.',
    mission1_tag: 'Негізгі Миссия',
    mission2_title: 'Экологиялық Іс-қимыл',
    mission2_desc: 'Орман өсіру, қалаларды жасылдандыру және қалдықтарды азайту бағдарламалары табиғи экожүйелерді қалпына келтіреді.',
    mission2_tag: 'Планета',
    mission3_title: 'Білім және Дағдылар',
    mission3_desc: 'Жастар мен ересектерді заманауи дағдылармен — цифрлық сауаттылық, қаржылық хабардарлық және көшбасшылықпен қаруландыру.',
    mission3_tag: 'Даму',
    mission4_title: 'Әлеуметтік Қамқорлық',
    mission4_desc: 'Тамақ бағдарламалары, психикалық денсаулық және негізгі ресурстарға қол жеткізу арқылы маргиналданған қоғамдастықтарға тікелей қолдау.',
    mission4_tag: 'Адамдар',
    stat_volunteers: 'Волонтер',
    stat_missions: 'Миссия Бағыттары',
    stat_funds: 'Жиналған Қаражат',
    cta_eyebrow: 'Қатысу',
    cta_title_1: 'Өзгеріс жасауға',
    cta_title_2: 'дайынсыз ба?',
    cta_desc: 'Белсенді волонтерлер қауымдастығымызға қосылыңыз. Бүгін миссия үйлестірушілерімізбен сөйлесіңіз.',
    cta_btn: 'WhatsApp-та жазу',
    cta_trust1: '100% Мөлдір',
    cta_trust2: 'Тексерілген ҮЕҰ',
    cta_trust3: 'Жаһандық Үлес',
    footer_about: 'Біз туралы',
    footer_events: 'Миссиялар',
    footer_privacy: 'Құпиялылық Саясаты',
    footer_terms: 'Пайдалану Шарттары',
    footer_copy: '© 2026 SoulofUnity',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'EN',
  setLanguage: () => {},
  t: translations.EN,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('EN');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
