"use client";

import { useEffect, useState } from "react";

export interface PlatformPlan {
  id: "starter" | "growth" | "enterprise";
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  monthlySar: number;
  annualSar: number;
  quotaAr: string;
  quotaEn: string;
  featured: boolean;
  active: boolean;
  featuresAr: string[];
  featuresEn: string[];
}

export interface PromoCoupon {
  id: string;
  code: string;
  discountPct: number;
  active: boolean;
  uses: number;
}

export interface WebsiteControlConfig {
  announcementEnabled: boolean;
  announcementAr: string;
  announcementEn: string;

  // Dismissible Promotional / Event Banner or Modal
  promoBannerEnabled: boolean;
  promoBannerMode: "modal" | "banner";
  promoBannerTagAr: string;
  promoBannerTagEn: string;
  promoBannerTitleAr: string;
  promoBannerTitleEn: string;
  promoBannerBodyAr: string;
  promoBannerBodyEn: string;
  promoBannerCtaAr: string;
  promoBannerCtaEn: string;
  promoBannerCtaHref: string;
  promoBannerImage: string;

  heroBadgeAr: string;
  heroBadgeEn: string;
  heroTitleAr: string;
  heroTitleEn: string;
  heroHighlightAr: string;
  heroHighlightEn: string;
  heroSubtitleAr: string;
  heroSubtitleEn: string;
  heroPrimaryCtaAr: string;
  heroPrimaryCtaEn: string;
  heroSecondaryCtaAr: string;
  heroSecondaryCtaEn: string;
  trustLabelAr: string;
  trustLabelEn: string;
  heroImage: string;

  capabilitiesTitleAr: string;
  capabilitiesTitleEn: string;
  capabilitiesSubtitleAr: string;
  capabilitiesSubtitleEn: string;
  inboxImage: string;
  campaignsImage: string;
  automationImage: string;

  showWorkspaceSection: boolean;
  workspaceTitleAr: string;
  workspaceTitleEn: string;
  workspaceSubtitleAr: string;
  workspaceSubtitleEn: string;

  examplesTitleAr: string;
  examplesTitleEn: string;
  examplesSubtitleAr: string;
  examplesSubtitleEn: string;
  examplesImage: string;

  howItWorksTitleAr: string;
  howItWorksTitleEn: string;
  howItWorksSubtitleAr: string;
  howItWorksSubtitleEn: string;
  howItWorksImage: string;

  integrationsTitleAr: string;
  integrationsTitleEn: string;
  integrationsSubtitleAr: string;
  integrationsSubtitleEn: string;
  integrationsImage: string;

  comparisonTitleAr: string;
  comparisonTitleEn: string;
  comparisonSubtitleAr: string;
  comparisonSubtitleEn: string;

  showSandboxSection: boolean;
  sandboxTitleAr: string;
  sandboxTitleEn: string;
  sandboxSubtitleAr: string;
  sandboxSubtitleEn: string;

  pricingTitleAr: string;
  pricingTitleEn: string;
  pricingSubtitleAr: string;
  pricingSubtitleEn: string;

  showFinalCtaSection: boolean;
  finalCtaTitleAr: string;
  finalCtaTitleEn: string;
  finalCtaSubtitleAr: string;
  finalCtaSubtitleEn: string;
  finalCtaBtnAr: string;
  finalCtaBtnEn: string;

  showTestimonialsSection: boolean;
  testimonialsTitleAr: string;
  testimonialsTitleEn: string;
  showFaqSection: boolean;
  faqTitleAr: string;
  faqTitleEn: string;

  showMobileAppsSection: boolean;
  supportEmail: string;
  footerLocationAr: string;
  footerLocationEn: string;
  footerDescriptionAr: string;
  footerDescriptionEn: string;
  footerCopyrightAr: string;
  footerCopyrightEn: string;

  showCapabilitiesSection: boolean;
  showExamplesSection: boolean;
  showHowItWorksSection: boolean;
  showIntegrationsSection: boolean;
  showComparisonSection: boolean;
  showPricingSection: boolean;
  showFloatingAssistant: boolean;
  allowRegistrations: boolean;
}

export interface PlatformConfig {
  plans: PlatformPlan[];
  coupons: PromoCoupon[];
  website: WebsiteControlConfig;
  marketingMarkupPct: number;
  vatPct: number;
  adminAvatar: string;
  superAdminAvatar: string;
  storeLogo: string;
}

export const DEFAULT_PLATFORM_CONFIG: PlatformConfig = {
  plans: [
    {
      id: "starter",
      nameAr: "انطلاقة المتاجر",
      nameEn: "Store Starter",
      descAr: "مثالية للمتاجر الناشئة وفرق الدعم الصغيرة",
      descEn: "Designed for emerging online stores and lean support desks",
      monthlySar: 189,
      annualSar: 149,
      quotaAr: "حتى 5,000 محادثة شهرياً • 3 موظفين",
      quotaEn: "Up to 5,000 conversations/mo • 3 agents",
      featured: false,
      active: true,
      featuresAr: [
        "صندوق وارد مشترك لـ 3 موظفين",
        "ربط رقم واتساب واحد رسمي",
        "15 قالب رسالة معتمد من ميتا",
        "ربط مباشر مع سلة وزد وشوبيفاي",
      ],
      featuresEn: [
        "Shared team inbox for 3 agents",
        "1 Official Meta-connected WhatsApp number",
        "15 Meta-approved message templates",
        "Native Salla, Zid & Shopify sync",
      ],
    },
    {
      id: "growth",
      nameAr: "نمو الأعمال",
      nameEn: "Growth Engine",
      descAr: "القوة الكاملة للتسويق، الأتمتة، وفرق المبيعات",
      descEn: "Complete automation, broadcast scale & developer API power",
      monthlySar: 489,
      annualSar: 389,
      quotaAr: "حتى 35,000 محادثة شهرياً • 15 موظف",
      quotaEn: "Up to 35,000 conversations/mo • 15 agents",
      featured: true,
      active: true,
      featuresAr: [
        "موظفون حتى 15 عضواً مع توزيع ذكي",
        "منشئ الشات بوت المرئي بدون برمجة",
        "حملات بث غير محدودة وتحليلات قراءة",
        "بوابة REST API و Webhooks بتشفير HMAC",
      ],
      featuresEn: [
        "Up to 15 agents with smart auto-routing",
        "Visual no-code chatbot & flow builder",
        "Unlimited broadcast campaigns & read analytics",
        "REST API + HMAC-SHA256 verified webhooks",
      ],
    },
    {
      id: "enterprise",
      nameAr: "المؤسسات الكبرى",
      nameEn: "Enterprise Cloud",
      descAr: "بنية مخصصة متعددة الفروع مع اتفاقية SLA",
      descEn: "Multi-brand isolation, regional residency & dedicated SLA",
      monthlySar: 1299,
      annualSar: 1039,
      quotaAr: "محادثات مخصصة • أرقام وموظفون غير محدودين",
      quotaEn: "Custom volume • Unlimited numbers & seats",
      featured: false,
      active: true,
      featuresAr: [
        "أرقام WABA متعددة في مساحة واحدة",
        "عزل بيانات ومناطق استضافة إقليمية",
        "مدير حساب تقني ودعم 24/7 باتفاقية SLA",
        "صلاحيات مخصصة وتكامل ERP / CRM متقدم",
      ],
      featuresEn: [
        "Multiple WABA numbers in one workspace",
        "Dedicated regional webhook workers (ME/EU)",
        "24/7 Solutions Engineer & 99.99% SLA",
        "Granular RBAC & custom ERP integrations",
      ],
    },
  ],
  coupons: [
    { id: "cp-1", code: "SAUDI20", discountPct: 20, active: true, uses: 142 },
    { id: "cp-2", code: "SALLA15", discountPct: 15, active: true, uses: 89 },
  ],
  website: {
    announcementEnabled: true,
    announcementAr:
      "عرض الإطلاق السعودي: احصل على ربط مجاني مع سلة وزد + خصم 20% بالاشتراك السنوي (كود SAUDI20)",
    announcementEn:
      "Saudi Launch Offer: Free Salla & Zid onboarding + 20% off annual plans (Code: SAUDI20)",

    promoBannerEnabled: true,
    promoBannerMode: "banner",
    promoBannerTagAr: "عرض موسمي • خصم 20%",
    promoBannerTagEn: "Seasonal Event • 20% OFF",
    promoBannerTitleAr: "أطلق متجرك على واتساب API الرسمي مع تفعيل مجاني لسلة وزد",
    promoBannerTitleEn: "Launch Official WhatsApp Business API with Free Salla & Zid Setup",
    promoBannerBodyAr:
      "استخدم كود SAUDI20 عند الاشتراك السنوي واحصل على ربط فوري لقوالب Meta المعتمدة وتأهيل الفريق مجاناً.",
    promoBannerBodyEn:
      "Apply code SAUDI20 on annual plans for complimentary Meta template approval and team onboarding.",
    promoBannerCtaAr: "احجز العرض الآن",
    promoBannerCtaEn: "Claim Offer Now",
    promoBannerCtaHref: "#sandbox",
    promoBannerImage: "/images/hero-platform.jpg",

    heroBadgeAr: "شريك رسمي لتقنيات Meta Cloud API • توثيق فوري لرقم متجرك",
    heroBadgeEn: "Official Meta Cloud API Architecture • Instant Onboarding",
    heroTitleAr: "حوّل محادثات واتساب إلى",
    heroTitleEn: "Turn Every WhatsApp Thread Into",
    heroHighlightAr: "محرك مبيعات وخدمة عملاء لا يتوقف",
    heroHighlightEn: "High-Velocity Commerce & Support",
    heroSubtitleAr:
      "Store Message يجمع صندوق الفريق الموحد، حملات البث عالية الوصول، تدفقات الشات بوت بدون برمجة، وربط API فائق السرعة في منصة سحابية موثوقة.",
    heroSubtitleEn:
      "Store Message unifies a multi-agent shared inbox, high-deliverability broadcast campaigns, visual no-code chatbots, and enterprise HMAC webhooks in one cloud platform.",
    heroPrimaryCtaAr: "ابدأ التجربة المجانية 14 يوم",
    heroPrimaryCtaEn: "Start 14-Day Free Trial",
    heroSecondaryCtaAr: "شاهد أمثلة حية من أرض الواقع",
    heroSecondaryCtaEn: "Explore Live Scenarios",
    trustLabelAr: "تكامل معتمد مع أبرز منصات التجارة والشحن:",
    trustLabelEn: "Trusted architecture integrated with leading commerce ecosystems:",
    heroImage: "/images/hero-platform.jpg",

    capabilitiesTitleAr: "كل ما يحتاجه فريقك لإدارة واتساب باحترافية حقيقية",
    capabilitiesTitleEn: "Everything your revenue and support teams need on WhatsApp",
    capabilitiesSubtitleAr:
      "بدلاً من تشتيت الرسائل على هواتف الموظفين، يمنحك Store Message مركز قيادة موحد يربط المبيعات، الدعم الفني، والتسويق في قناة واحدة موثقة.",
    capabilitiesSubtitleEn:
      "Move beyond scattered employee phones. Store Message gives your entire organization one verified command center connecting CRM, orders, and automation.",
    inboxImage: "/images/feature-inbox.jpg",
    campaignsImage: "/images/feature-campaigns.jpg",
    automationImage: "/images/feature-automation.jpg",

    showWorkspaceSection: true,
    workspaceTitleAr: "واجهة تحكم مصممة لسرعة فريقك اليومية",
    workspaceTitleEn: "A Command Center Built for High-Velocity Teams",
    workspaceSubtitleAr:
      "استعرض شكل مساحة العمل التي يدير من خلالها فريقك المحادثات، الحملات، والأتمتة بسلاسة تامة.",
    workspaceSubtitleEn:
      "Preview the clean workspace your sales, support, and marketing teams use every day.",

    examplesTitleAr: "شاهد كيف يعمل Store Message في كل قطاع",
    examplesTitleEn: "See Store Message in Action Across Industries",
    examplesSubtitleAr:
      "اضغط على أي قطاع واكتب رسالة داخل شاشة الهاتف التفاعلية لتجربة الرد التلقائي والقوالب.",
    examplesSubtitleEn:
      "Switch industries and interact directly inside the live phone screen to test workflows.",
    examplesImage: "/images/usecase-ecommerce.jpg",

    howItWorksTitleAr: "ثلاث خطوات فقط لتشغيل WhatsApp Business API لمتجرك",
    howItWorksTitleEn: "Launch Official WhatsApp Business API in 3 Simple Steps",
    howItWorksSubtitleAr:
      "تفعيل رسمي معتمد من Meta دون تعقيد تقني أو توقف لرقمك التجاري الحالي.",
    howItWorksSubtitleEn:
      "Official Meta onboarding in minutes with zero downtime on your existing business number.",
    howItWorksImage: "/images/onboarding-steps.jpg",

    integrationsTitleAr: "يتصل بسلاسة مع متجرك، نظام الشحن، و الـ CRM",
    integrationsTitleEn: "Native Connectors for Stores, Couriers & CRMs",
    integrationsSubtitleAr:
      "ربط جاهز بضغطة زر مع سلة وزد وشوبيفاي أو عبر بوابة Webhooks مؤمنة بـ HMAC.",
    integrationsSubtitleEn:
      "Plug-and-play apps for Salla, Zid, and Shopify plus enterprise HMAC signed webhooks.",
    integrationsImage: "/images/integrations-hub.jpg",

    comparisonTitleAr: "الفرق بين تطبيق الجوال التقليدي ومنصة Store Message",
    comparisonTitleEn: "Standard Mobile App vs. Store Message Cloud Platform",
    comparisonSubtitleAr:
      "اكتشف لماذا تنتقل المتاجر والشركات المتنامية إلى البنية الرسمية المعتمدة من Meta.",
    comparisonSubtitleEn:
      "See why high-growth stores migrate from single-phone apps to official Cloud API.",

    showSandboxSection: true,
    sandboxTitleAr: "صمّم باقتك التفاعلية وابدأ تجربتك الآن",
    sandboxTitleEn: "Configure Your Workspace & Launch Free Trial",
    sandboxSubtitleAr:
      "اختر قطاع عملك وحجم المحادثات الشهري لنرشّح لك الباقة الأنسب بالريال السعودي فوراً.",
    sandboxSubtitleEn:
      "Select your industry and monthly message volume for an instant SAR plan recommendation.",

    pricingTitleAr: "باقات واضحة بالريال السعودي تناسب حجم متجرك",
    pricingTitleEn: "Transparent SAR Pricing Built for Growing Commerce",
    pricingSubtitleAr:
      "ابدأ مجاناً ثم اختر الباقة المناسبة دون أي رسوم خفية أو عقود سنوية ملزمة.",
    pricingSubtitleEn:
      "Start with a 14-day trial and scale transparently in SAR with zero hidden markups.",

    showFinalCtaSection: true,
    finalCtaTitleAr: "جاهز لتحويل واتساب إلى أقوى قناة مبيعات لمتجرك؟",
    finalCtaTitleEn: "Ready to Turn WhatsApp Into Your #1 Revenue Engine?",
    finalCtaSubtitleAr:
      "ابدأ خلال دقائق بنفس رقمك الحالي مع صندوق فريق موحد، حملات تسويقية معتمدة، وربط مباشر بمتجرك.",
    finalCtaSubtitleEn:
      "Go live in minutes with your existing number, shared team inbox, Meta-approved broadcasts, and storefront sync.",
    finalCtaBtnAr: "ابدأ تجربتك المجانية الآن",
    finalCtaBtnEn: "Start Your Free Trial",

    showTestimonialsSection: true,
    testimonialsTitleAr: "نتائج حقيقية لمتاجر وشركات في المنطقة",
    testimonialsTitleEn: "Proven Results From Regional Commerce Leaders",
    showFaqSection: true,
    faqTitleAr: "إجابات سريعة على أكثر الأسئلة شيوعاً",
    faqTitleEn: "Answers to Common Onboarding & API Questions",

    showMobileAppsSection: true,
    supportEmail: "support@storemessage.net",
    footerLocationAr: "الرياض، المملكة العربية السعودية",
    footerLocationEn: "Riyadh, Saudi Arabia",
    footerDescriptionAr:
      "منصة Store Message الرائدة لتمكين المتاجر والشركات من أتمتة المبيعات وخدمة العملاء عبر WhatsApp Business API الرسمي.",
    footerDescriptionEn:
      "Store Message empowers modern commerce teams and enterprises to automate revenue, broadcasts, and customer care on the official WhatsApp Business API.",
    footerCopyrightAr: "© 2026 Store Message. جميع الحقوق محفوظة.",
    footerCopyrightEn: "© 2026 Store Message. All rights reserved.",

    showCapabilitiesSection: true,
    showExamplesSection: true,
    showHowItWorksSection: true,
    showIntegrationsSection: true,
    showComparisonSection: true,
    showPricingSection: true,
    showFloatingAssistant: true,
    allowRegistrations: true,
  },
  marketingMarkupPct: 12,
  vatPct: 15,
  adminAvatar: "",
  superAdminAvatar: "",
  storeLogo: "",
};

const STORAGE_KEY = "store_message_platform_config_v2";
const EVENT_NAME = "store-message-platform-config-updated";

export function savePlatformConfig(config: PlatformConfig) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: config }));
  } catch {
    // ignore quota errors
  }
}

export function resetPlatformConfig(): PlatformConfig {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(
      new CustomEvent(EVENT_NAME, { detail: DEFAULT_PLATFORM_CONFIG })
    );
  }
  return DEFAULT_PLATFORM_CONFIG;
}

export function usePlatformConfig(): [
  PlatformConfig,
  (next: PlatformConfig) => void,
] {
  const [config, setConfig] = useState<PlatformConfig>(DEFAULT_PLATFORM_CONFIG);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PlatformConfig>;
        if (parsed?.plans?.length) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setConfig({
            ...DEFAULT_PLATFORM_CONFIG,
            ...parsed,
            website: {
              ...DEFAULT_PLATFORM_CONFIG.website,
              ...(parsed.website ?? {}),
            },
          });
        }
      }
    } catch {
      // ignore invalid JSON
    }

    const onUpdate = (e: Event) => {
      const detail = (e as CustomEvent<PlatformConfig>).detail;
      if (detail) setConfig(detail);
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setConfig(JSON.parse(e.newValue) as PlatformConfig);
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener(EVENT_NAME, onUpdate);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(EVENT_NAME, onUpdate);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const updateConfig = (next: PlatformConfig) => {
    setConfig(next);
    savePlatformConfig(next);
  };

  return [config, updateConfig];
}
