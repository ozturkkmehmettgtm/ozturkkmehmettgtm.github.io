"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Locale, Localized } from "@/lib/types";

/**
 * Hafif, bağımlılıksız iki dilli (i18n) çözüm.
 *
 * next-intl gibi routing tabanlı çözümlerin aksine tek sayfa + tek URL ile
 * çalışır; dil tercihi `localStorage`'da saklanır ve tüm metinler istemci
 * tarafında anında değişir. Statik export ile tam uyumludur.
 *
 * Varsayılan (SSR / ilk boyama) dili "tr"dir; böylece HTML içeriği arama
 * motorları için Türkçe olarak mevcut olur. Kullanıcının kayıtlı tercihi
 * "en" ise sayfa yüklendikten hemen sonra İngilizceye geçilir.
 */

const STORAGE_KEY = "lang";
const DEFAULT_LOCALE: Locale = "tr";

interface LanguageContextValue {
  lang: Locale;
  setLang: (lang: Locale) => void;
  toggle: () => void;
  /** İki dilli bir metni aktif dile göre çözer. */
  t: (value: Localized) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(DEFAULT_LOCALE);

  // İlk render sonrası kayıtlı tercihi veya tarayıcı dilini uygula.
  useEffect(() => {
    let initial: Locale = DEFAULT_LOCALE;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "tr" || stored === "en") {
        initial = stored;
      } else if (navigator.language?.toLowerCase().startsWith("en")) {
        initial = "en";
      }
    } catch {
      /* localStorage erişilemezse varsayılanı kullan */
    }
    setLangState(initial);
    document.documentElement.lang = initial;
  }, []);

  const setLang = useCallback((next: Locale) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* sessizce geç */
    }
  }, []);

  const toggle = useCallback(() => {
    setLangState((prev) => {
      const next: Locale = prev === "tr" ? "en" : "tr";
      document.documentElement.lang = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* sessizce geç */
      }
      return next;
    });
  }, []);

  const t = useCallback((value: Localized) => value[lang], [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage, LanguageProvider içinde kullanılmalıdır.");
  }
  return ctx;
}

/**
 * Arayüz (UI) metinleri — CV içeriği değil, sabit etiketler burada.
 * Yeni bir metin gerektiğinde her iki dile de ekle.
 */
export const ui = {
  nav: {
    about: { tr: "Hakkımda", en: "About" },
    experience: { tr: "Deneyim", en: "Experience" },
    education: { tr: "Eğitim", en: "Education" },
    skills: { tr: "Yetkinlikler", en: "Skills" },
    projects: { tr: "Projeler", en: "Projects" },
    publications: { tr: "Yayınlar", en: "Publications" },
    contact: { tr: "İletişim", en: "Contact" },
  },
  hero: {
    downloadCv: { tr: "Özgeçmişi İndir", en: "Download CV" },
  },
  sections: {
    about: {
      title: { tr: "Hakkımda", en: "About" },
    },
    experience: {
      title: { tr: "Deneyim", en: "Experience" },
      description: {
        tr: "Sürdürdüğüm ve başlayacağım görevler.",
        en: "Roles I hold now and roles ahead.",
      },
    },
    education: {
      title: { tr: "Eğitim", en: "Education" },
    },
    skills: {
      title: { tr: "Yetkinlikler", en: "Skills" },
      description: {
        tr: "Projelerimde başvurduğum teknolojiler ve yöntemler.",
        en: "Technologies and methods I rely on in my projects.",
      },
    },
    projects: {
      title: { tr: "Projeler", en: "Projects" },
      description: {
        tr: "Yapay zeka, web geliştirme ve dil modelleri üzerine yürüttüğüm işler.",
        en: "Work in artificial intelligence, web development and language models.",
      },
    },
    publications: {
      title: { tr: "Akademik Çalışmalar", en: "Academic Work" },
      description: {
        tr: "Yayın süreci süren ve katkı verdiğim araştırmalar.",
        en: "Research I contributed to that is still in the publication process.",
      },
    },
    hobbies: {
      title: { tr: "Hobiler", en: "Hobbies" },
    },
    contact: {
      title: { tr: "İletişim", en: "Contact" },
      description: {
        tr: "Bir proje, iş birliği ya da akademik çalışma fikriniz varsa aşağıdaki kanallardan bana ulaşabilirsiniz.",
        en: "If you have a project, collaboration or research idea, you can reach me through the channels below.",
      },
    },
  },
  contact: {
    emailLabel: { tr: "E-posta", en: "Email" },
    locationLabel: { tr: "Konum", en: "Location" },
    nameField: { tr: "Ad Soyad", en: "Full name" },
    namePlaceholder: { tr: "Adınız ve soyadınız", en: "Your full name" },
    emailField: { tr: "E-posta", en: "Email" },
    emailPlaceholder: { tr: "ornek@eposta.com", en: "you@example.com" },
    messageField: { tr: "Mesaj", en: "Message" },
    messagePlaceholder: {
      tr: "Mesajınızı buraya yazabilirsiniz.",
      en: "Write your message here.",
    },
    submit: { tr: "Mesajı Gönder", en: "Send Message" },
    sentPrefix: {
      tr: "E-posta uygulamanız açılmıştır. Açılmadığı takdirde doğrudan",
      en: "Your email application has been opened. If it did not open, please write directly to",
    },
    sentSuffix: {
      tr: "adresine yazabilirsiniz.",
      en: ".",
    },
    subject: { tr: "Web sitesi üzerinden iletişim", en: "Contact via website" },
  },
  misc: {
    present: { tr: "Günümüz", en: "Present" },
    upcoming: { tr: "Planlanan", en: "Upcoming" },
    ongoing: { tr: "Devam ediyor", en: "Ongoing" },
    viewSource: { tr: "Kaynak kodu", en: "Source code" },
    liveDemo: { tr: "Canlı sürüm", en: "Live version" },
    backToTop: { tr: "Sayfa başına dön", en: "Back to top" },
    switchLang: { tr: "Switch to English", en: "Türkçe'ye geç" },
    skipToContent: { tr: "İçeriğe atla", en: "Skip to content" },
    sectionNav: { tr: "Bölümler", en: "Sections" },
    rights: { tr: "Tüm hakları saklıdır.", en: "All rights reserved." },
    socialPrompt: {
      tr: "Diğer kanallar",
      en: "Other channels",
    },
  },
} as const;
