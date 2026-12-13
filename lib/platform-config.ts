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
  heroBadgeAr: string;
  heroBadgeEn: string;
  heroTitleAr: string;
  heroTitleEn: string;
  heroHighlightAr: string;
  heroHighlightEn: string;
  heroSubtitleAr: string;
  heroSubtitleEn: string;
  heroImage: string;
  capabilitiesTitleAr: string;
  capabilitiesTitleEn: string;
  capabilitiesSubtitleAr: string;
  capabilitiesSubtitleEn: string;
  inboxImage: string;
  campaignsImage: string;
  automationImage: string;
  examplesTitleAr: string;
  examplesTitleEn: string;
  examplesImage: string;
  howItWorksTitleAr: string;
  howItWorksTitleEn: string;
  howItWorksImage: string;
  integrationsTitleAr: string;
  integrationsTitleEn: string;
  integrationsImage: string;
  comparisonTitleAr: string;
  comparisonTitleEn: string;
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
    examplesTitleAr: "شاهد كيف يعمل Store Message في كل قطاع",
    examplesTitleEn: "See Store Message in Action Across Industries",
    examplesImage: "/images/usecase-ecommerce.jpg",
    howItWorksTitleAr: "ثلاث خطوات فقط لتشغيل WhatsApp Business API لمتجرك",
    howItWorksTitleEn: "Launch Official WhatsApp Business API in 3 Simple Steps",
    howItWorksImage: "/images/onboarding-steps.jpg",
    integrationsTitleAr: "يتصل بسلاسة مع متجرك، نظام الشحن، و الـ CRM",
    integrationsTitleEn: "Native Connectors for Stores, Couriers & CRMs",
    integrationsImage: "/images/integrations-hub.jpg",
    comparisonTitleAr: "الفرق بين تطبيق الجوال التقليدي ومنصة Store Message",
    comparisonTitleEn: "Standard Mobile App vs. Store Message Cloud Platform",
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
