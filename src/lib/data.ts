import type { Content } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  TÜM SİTE İÇERİĞİ BURADA (iki dilli: tr / en).
 *  Bilgilerini güncellemek için yalnızca bu dosyayı düzenlemen yeterli.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const content: Content = {
  // ── Site & SEO ayarları ────────────────────────────────────────────────
  site: {
    url: "https://ozturkkmehmettgtm.github.io",
    name: "Mehmet Öztürk — Portfolyo",
    description: {
      tr: "Mehmet Öztürk: yapay zeka geliştiricisi ve Hacettepe Üniversitesi Fen Bilgisi Öğretmenliği öğrencisi. Derin öğrenme, makine öğrenmesi, büyük dil modelleri ve frontend üzerine çalışıyor.",
      en: "Mehmet Öztürk: AI developer and Science Teacher Education student at Hacettepe University, working on deep learning, machine learning, large language models and frontend development.",
    },
    ogImage: "/og.svg",
    // Arka plan: "paper" (fotoğrafsız kâğıt), "waves", "sunset" veya "sunset2"
    background: "paper",
  },

  // ── Profil ─────────────────────────────────────────────────────────────
  profile: {
    name: "Mehmet Öztürk",
    title: {
      tr: "Yapay Zeka Geliştiricisi",
      en: "AI Developer",
    },
    tagline: {
      tr: "Derin öğrenme, makine öğrenmesi ve büyük dil modelleri üzerine yaklaşık 1,5 yıldır araştırma yapıp projeler geliştiriyorum. Lisans eğitimime Hacettepe Üniversitesi Fen Bilgisi Öğretmenliği bölümünde devam ediyorum.",
      en: "For about 1.5 years I have been researching and building projects in deep learning, machine learning and large language models. I am an undergraduate in Science Teacher Education at Hacettepe University.",
    },
    location: {
      tr: "Ankara, Türkiye",
      en: "Ankara, Türkiye",
    },
    email: "ozturkkmehmett44@gmail.com",
    resumeUrl: "/cv.pdf",
    avatar: "/avatar.jpg",
    socials: [
      {
        label: { tr: "E-posta", en: "Email" },
        href: "mailto:ozturkkmehmett44@gmail.com",
        icon: "mail",
      },
    ],
  },

  // ── Hakkımda ───────────────────────────────────────────────────────────
  about: {
    paragraphs: [
      {
        tr: "Yaklaşık 1,5 yıldır yapay zeka alanında aktif olarak çalışıyorum. Derin öğrenme ve makine öğrenmesi modelleri, doğal dil işleme, büyük dil modelleri (LLM) ve RAG sistemleri üzerine projeler geliştiriyorum. Bu çalışmaları, Hacettepe Üniversitesi Fen Bilgisi Öğretmenliği bölümündeki lisans eğitimimle birlikte yürütüyorum.",
        en: "I have been actively working in artificial intelligence for about 1.5 years, building projects on deep learning and machine learning models, natural language processing, large language models (LLMs) and RAG systems. I carry out this work alongside my undergraduate studies in Science Teacher Education at Hacettepe University.",
      },
      {
        tr: "Uzmanlık alanlarım yapay zeka ve frontend geliştirme; bunların yanında backend, veritabanı ve veri hatları üzerinde de deneyim kazandım. Böylece bir projede veriyi hazırlamaktan modeli geliştirmeye, arayüzü tasarlamaktan yayına almaya kadar her aşamanın sorumluluğunu üstlenebiliyorum.",
        en: "My areas of specialisation are artificial intelligence and frontend development, and I have also gained experience with backend systems, databases and data pipelines. As a result, I can take ownership of every stage of a project: preparing the data, developing the model, designing the interface and deploying it.",
      },
      {
        tr: "Şu anda Ankara Üniversitesi Yapay Zeka Enstitüsü'ndeki derin öğrenme ve makine öğrenmesi projelerinde görev alıyorum. Önümüzdeki dönem aynı enstitüde gönüllü staj yaparak kristal ve kayaçları yapay zeka yöntemleriyle sınıflandırmaya çalışacağım; bu çalışma, fen bilimleri eğitimimi yapay zeka deneyimimle buluşturuyor.",
        en: "I currently take part in deep learning and machine learning projects at Ankara University's Artificial Intelligence Institute. Next term I will join the same institute as a volunteer intern to classify crystals and rocks with AI methods, work that connects my science education with my experience in artificial intelligence.",
      },
    ],
    highlights: [
      {
        value: "1,5",
        label: { tr: "Yıl yapay zeka deneyimi", en: "Years in AI" },
      },
      {
        value: "20+",
        label: { tr: "Görüntü işleme projesi", en: "Image processing projects" },
      },
      {
        value: "10",
        label: { tr: "Makale yayın sürecinde", en: "Papers in progress" },
      },
    ],
  },

  // ── Deneyim ────────────────────────────────────────────────────────────
  experience: [
    {
      role: { tr: "Yapay Zeka Projeleri", en: "AI Projects" },
      company: "Ankara Üniversitesi — Yapay Zeka Enstitüsü",
      start: "2025",
      current: true,
      location: { tr: "Ankara, Türkiye", en: "Ankara, Türkiye" },
      description: {
        tr: "Enstitüde yürütülen derin öğrenme ve makine öğrenmesi projelerinde yer alıyorum.",
        en: "I take part in the deep learning and machine learning projects run at the institute.",
      },
      achievements: [
        {
          tr: "Derin öğrenme ve makine öğrenmesi modellerini geliştirme, eğitme ve değerlendirme.",
          en: "Developing, training and evaluating deep learning and machine learning models.",
        },
        {
          tr: "Görüntü işleme, doğal dil işleme ve büyük dil modellerine (LLM) dayalı uygulamalar geliştirme.",
          en: "Building applications based on image processing, natural language processing and large language models (LLMs).",
        },
        {
          tr: "Regresyon ve sınıflandırma problemleri üzerine akademik makaleler (yayın süreci sürüyor).",
          en: "Academic papers on regression and classification problems (publication in progress).",
        },
      ],
      stack: ["Python", "Derin Öğrenme", "Makine Öğrenmesi", "NLP", "LLM"],
    },
    {
      role: { tr: "Gönüllü Stajyer", en: "Volunteer Intern" },
      company: "Ankara Üniversitesi — Yapay Zeka Enstitüsü",
      start: "2027",
      upcoming: true,
      location: { tr: "Ankara, Türkiye", en: "Ankara, Türkiye" },
      description: {
        tr: "Kristal ve kayaçları derin öğrenme yöntemleriyle sınıflandırmak üzerine çalışacağım.",
        en: "I will work on classifying crystals and rocks with deep learning methods.",
      },
      achievements: [
        {
          tr: "Görüntü tabanlı sınıflandırma modellerini fen bilimleri bilgisiyle bütünleştirme.",
          en: "Combining image-based classification models with knowledge from the natural sciences.",
        },
      ],
      stack: ["Görüntü İşleme", "Derin Öğrenme", "Python"],
    },
  ],

  // ── Eğitim ─────────────────────────────────────────────────────────────
  education: [
    {
      degree: {
        tr: "Fen Bilgisi Öğretmenliği (Lisans)",
        en: "Science Teacher Education (BSc)",
      },
      school: "Hacettepe Üniversitesi",
      current: true,
      location: { tr: "Ankara, Türkiye", en: "Ankara, Türkiye" },
      description: {
        tr: "Lisans öğrenimim sürüyor.",
        en: "Currently enrolled.",
      },
    },
  ],

  // ── Yetkinlikler ───────────────────────────────────────────────────────
  skills: [
    {
      category: { tr: "Yapay Zeka", en: "Artificial Intelligence" },
      items: [
        { tr: "Makine Öğrenmesi", en: "Machine Learning" },
        { tr: "Derin Öğrenme", en: "Deep Learning" },
        { tr: "Doğal Dil İşleme (NLP)", en: "Natural Language Processing (NLP)" },
        { tr: "Görüntü İşleme", en: "Image Processing" },
        { tr: "RAG", en: "RAG" },
        { tr: "Fine-Tuning", en: "Fine-Tuning" },
        { tr: "Knowledge Graph", en: "Knowledge Graph" },
        { tr: "Sınıflandırma ve Regresyon", en: "Classification and Regression" },
      ],
    },
    {
      category: { tr: "Programlama Dilleri", en: "Programming Languages" },
      items: [
        { tr: "Python", en: "Python" },
        { tr: "Go", en: "Go" },
        {
          tr: "TypeScript / JavaScript (projelerde kullandım)",
          en: "TypeScript / JavaScript (used in projects)",
        },
      ],
    },
    {
      category: { tr: "Frontend", en: "Frontend" },
      items: [
        { tr: "Next.js", en: "Next.js" },
        { tr: "React", en: "React" },
        { tr: "TypeScript", en: "TypeScript" },
        { tr: "Tailwind CSS", en: "Tailwind CSS" },
        { tr: "HTML ve CSS", en: "HTML and CSS" },
        { tr: "SEO", en: "SEO" },
      ],
      note: {
        tr: "Projelerimde kullandım.",
        en: "Used in my projects.",
      },
    },
    {
      category: { tr: "Backend ve Veri", en: "Backend and Data" },
      items: [
        { tr: "PostgreSQL", en: "PostgreSQL" },
        { tr: "MongoDB", en: "MongoDB" },
        { tr: "Qdrant", en: "Qdrant" },
        { tr: "FastAPI", en: "FastAPI" },
        { tr: "Docker", en: "Docker" },
      ],
      note: {
        tr: "Projelerimde kullandım.",
        en: "Used in my projects.",
      },
    },
    {
      category: { tr: "Diller", en: "Languages" },
      items: [
        { tr: "Türkçe (Anadil)", en: "Turkish (Native)" },
        { tr: "İngilizce (B1+)", en: "English (B1+)" },
      ],
    },
  ],

  // ── Projeler ───────────────────────────────────────────────────────────
  projects: [
    {
      title: {
        tr: "Erken Evre Akciğer Kanseri Teşhis Sistemi",
        en: "Early-Stage Lung Cancer Diagnosis System",
      },
      description: {
        tr: "Akciğer nodülleri için risk skoru hesaplayan ve hekime açıklanabilir bir rapor sunan klinik karar destek sistemi. Sistem BT görüntülerini ve Türkçe hasta kayıtlarını birlikte ele alır: görüntüler derin öğrenme modelleriyle, klinik metinler NLP ve LLM yöntemleriyle işlenir. Son kararı Jev adlı deterministik karar modeli verir.",
        en: "A clinical decision support system that calculates a risk score for lung nodules and gives physicians an explainable report. It considers CT scans and Turkish patient records together: deep learning models process the images, while NLP and LLM methods handle the clinical text. The final decision comes from Jev, a deterministic decision model.",
      },
      image: "/projects/project-1.svg",
      status: { tr: "Geliştiriliyor", en: "In development" },
      tags: [],
    },
    {
      title: {
        tr: "RAG Sistemi ve Knowledge Graph",
        en: "RAG System and Knowledge Graph",
      },
      description: {
        tr: "Doküman içe aktarma hattı, anlamsal arama ve REST API'den oluşan modüler bir RAG (Retrieval-Augmented Generation) sistemi. Veriler PostgreSQL, MongoDB ve Qdrant'ı birlikte kullanan üç katmanlı bir depolama yapısında saklanıyor. Projenin bilgi grafiği (knowledge graph) bileşenini ben tasarlayıp geliştirdim.",
        en: "A modular RAG (Retrieval-Augmented Generation) system made up of a document ingestion pipeline, semantic search and a REST API. Data is stored in a three-part architecture that combines PostgreSQL, MongoDB and Qdrant. I designed and built the project's knowledge graph component.",
      },
      image: "/projects/project-3.svg",
      tags: [],
    },
    {
      title: { tr: "Jev Fine-Tuning", en: "Jev Fine-Tuning" },
      description: {
        tr: "Jev modelini alana özgü verilerle ince ayardan (fine-tuning) geçirip performansını ölçtüğüm çalışma; erken evre akciğer kanseri teşhis sisteminin bir parçası.",
        en: "Fine-tuning the Jev model on domain-specific data and measuring its performance, as part of the early-stage lung cancer diagnosis system.",
      },
      image: "/projects/project-2.svg",
      tags: [],
    },
    {
      title: { tr: "onlinesirketim", en: "onlinesirketim" },
      description: {
        tr: "Web sitesi tasarımı ve SEO hizmeti veren bir girişimin kurumsal sitesi. Hizmet paketlerinden SEO rehber sayfalarına ve iletişim akışına kadar tasarımı ve geliştirmeyi baştan sona ben yürüttüm. Sitenin SEO performansını takip etmek için ayrıca bir otomasyon aracı yazdım.",
        en: "The corporate website of a start-up offering web design and SEO services. I handled the design and development from start to finish, from the service packages to the SEO guide pages and the contact flow. I also wrote an automation tool to track the site's SEO performance.",
      },
      image: "/projects/project-4.svg",
      status: { tr: "Yayına hazır", en: "Ready for launch" },
      tags: [],
    },
    {
      title: { tr: "Hidayet", en: "Hidayet" },
      description: {
        tr: "İslami ibadetlere ve günlük pratiklere yardımcı olan bir uygulama.",
        en: "An app that helps with Islamic worship and daily practices.",
      },
      image: "/projects/project-1.svg",
      status: { tr: "Yakında", en: "Coming soon" },
      tags: [],
    },
  ],

  // ── Akademik çalışmalar ────────────────────────────────────────────────
  publications: [
    {
      title: {
        tr: "Makine Öğrenmesiyle T1SS / T2SS Protein Sınıflandırması",
        en: "Classifying T1SS / T2SS Proteins with Machine Learning",
      },
      description: {
        tr: "Bakterilerdeki Tip I ve Tip II sekresyon sistemi (T1SS/T2SS) proteinlerini makine öğrenmesi yöntemleriyle pozitif ve negatif olarak ayıran bir araştırma.",
        en: "Research that separates bacterial Type I and Type II secretion system (T1SS/T2SS) proteins into positive and negative classes using machine learning.",
      },
      status: { tr: "Yayına hazırlanıyor", en: "In preparation" },
      authors: { tr: "2. yazar", en: "Second author" },
      date: "2026",
    },
    {
      title: {
        tr: "Regresyon Problemlerinde Derin Öğrenme ve Makine Öğrenmesi",
        en: "Deep Learning and Machine Learning for Regression",
      },
      description: {
        tr: "Bir regresyon problemini derin öğrenme ve klasik makine öğrenmesi modelleriyle ele alıp bu modelleri karşılaştıran makale çalışması.",
        en: "A paper that tackles a regression problem with deep learning and classical machine learning models and compares their results.",
      },
      status: { tr: "Yayına hazırlanıyor", en: "In preparation" },
    },
  ],

  // ── Hobiler ────────────────────────────────────────────────────────────
  hobbies: [
    { tr: "Yüzme", en: "Swimming" },
    { tr: "Boks", en: "Boxing" },
    { tr: "Balık tutma", en: "Fishing" },
  ],
};
