export interface Dictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    brandName: string;
    brandTagline: string;
  };
  common: {
    langSwitchLabel: string;
    targetLocale: "ar" | "en";
    targetLocaleName: string;
    portals: {
      website: string;
      admin: string;
      superAdmin: string;
    };
    actions: {
      startTrial: string;
      bookDemo: string;
      exploreAdmin: string;
      exploreSuperAdmin: string;
      saveChanges: string;
      cancel: string;
      create: string;
      searchPlaceholder: string;
      copy: string;
      copied: string;
      exportCsv: string;
      refresh: string;
      viewAll: string;
      applyFilter: string;
      reset: string;
      close: string;
    };
    status: {
      active: string;
      pending: string;
      approved: string;
      suspended: string;
      draft: string;
      connected: string;
      healthy: string;
      degraded: string;
      completed: string;
      scheduled: string;
      highQuality: string;
    };
  };
  website: {
    nav: {
      features: string;
      examples: string;
      howItWorks: string;
      integrations: string;
      pricing: string;
      signIn: string;
      startFree: string;
    };
    hero: {
      badge: string;
      titleLine1: string;
      titleHighlight: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      trustLabel: string;
      metrics: Array<{ value: string; label: string }>;
      livePreview: {
        headerTitle: string;
        headerStatus: string;
        incomingMsg: string;
        botReply: string;
        orderCardTitle: string;
        orderCardMeta: string;
        actionBtn1: string;
        actionBtn2: string;
        latencyBadge: string;
      };
    };
    bento: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tabs: Array<{
        id: string;
        title: string;
        badge: string;
        description: string;
        bullets: string[];
        statValue: string;
        statLabel: string;
        image: string;
      }>;
    };
    examples: {
      eyebrow: string;
      title: string;
      subtitle: string;
      scenarios: Array<{
        id: string;
        tabLabel: string;
        industryTag: string;
        headline: string;
        summary: string;
        impactStat: string;
        impactLabel: string;
        image: string;
        chatTitle: string;
        chatSubtitle: string;
        messages: Array<{
          from: "customer" | "bot";
          text: string;
          time: string;
          cardTitle?: string;
          cardMeta?: string;
          buttons?: string[];
        }>;
      }>;
    };
    howItWorks: {
      eyebrow: string;
      title: string;
      subtitle: string;
      image: string;
      steps: Array<{
        number: string;
        title: string;
        description: string;
        duration: string;
      }>;
    };
    integrations: {
      eyebrow: string;
      title: string;
      subtitle: string;
      image: string;
      connectors: Array<{
        name: string;
        category: string;
        badge: string;
      }>;
      payloadTitle: string;
      payloadSubtitle: string;
    };
    comparison: {
      eyebrow: string;
      title: string;
      subtitle: string;
      legacyTitle: string;
      legacyBadge: string;
      legacyPoints: string[];
      modernTitle: string;
      modernBadge: string;
      modernPoints: string[];
    };
    sandboxForm: {
      eyebrow: string;
      title: string;
      subtitle: string;
      fields: {
        fullName: string;
        fullNamePlaceholder: string;
        companyName: string;
        companyPlaceholder: string;
        workEmail: string;
        emailPlaceholder: string;
        phone: string;
        phonePlaceholder: string;
        industry: string;
        industryPlaceholder: string;
        monthlyVolume: string;
        integrationStack: string;
        integrationPlaceholder: string;
        wabaStatus: string;
        notes: string;
        notesPlaceholder: string;
        agreeTerms: string;
      };
      industries: Array<{ value: string; label: string; badge: string }>;
      integrations: Array<{ value: string; label: string; desc: string }>;
      wabaOptions: Array<{ value: string; label: string }>;
      volumeSliderLabel: string;
      estimatedSavingsLabel: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
      previewCardTitle: string;
      previewCardSub: string;
      openWorkspaceCta: string;
    };
    pricing: {
      eyebrow: string;
      title: string;
      subtitle: string;
      monthly: string;
      annual: string;
      saveBadge: string;
      perMonth: string;
      popularBadge: string;
      tiers: Array<{
        id: string;
        name: string;
        description: string;
        monthlyPrice: string;
        annualPrice: string;
        quota: string;
        cta: string;
        featured?: boolean;
        features: string[];
      }>;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      items: Array<{
        quote: string;
        author: string;
        role: string;
        company: string;
        metric: string;
      }>;
    };
    faq: {
      eyebrow: string;
      title: string;
      items: Array<{ q: string; a: string }>;
    };
    footer: {
      description: string;
      columns: Array<{
        title: string;
        links: Array<{ label: string; href: string }>;
      }>;
      copyright: string;
      metaPartnerBadge: string;
    };
  };
  admin: {
    brandSub: string;
    workspaceLabel: string;
    wabaNumber: string;
    nav: {
      overview: string;
      inbox: string;
      campaigns: string;
      templates: string;
      flows: string;
      developers: string;
      settings: string;
    };
    overview: {
      title: string;
      subtitle: string;
      rangeSelectLabel: string;
      ranges: Array<{ value: string; label: string }>;
      kpis: Array<{
        label: string;
        value: string;
        delta: string;
        positive: boolean;
      }>;
      chartTitle: string;
      chartSubtitle: string;
      recentWebhooksTitle: string;
      quickActionsTitle: string;
    };
    inbox: {
      title: string;
      filterAll: string;
      filterMine: string;
      filterUnassigned: string;
      filterResolved: string;
      assignAgentLabel: string;
      statusLabel: string;
      replyPlaceholder: string;
      internalNoteToggle: string;
      sendBtn: string;
      quickRepliesTitle: string;
      crmProfileTitle: string;
      tagsLabel: string;
      ordersLabel: string;
      channelLabel: string;
    };
    campaigns: {
      title: string;
      subtitle: string;
      newCampaignBtn: string;
      tableHeaders: {
        name: string;
        segment: string;
        template: string;
        delivered: string;
        readRate: string;
        status: string;
      };
      modal: {
        title: string;
        campaignName: string;
        campaignNamePlaceholder: string;
        audienceSelect: string;
        templateSelect: string;
        scheduleType: string;
        sendNow: string;
        scheduleLater: string;
        variablePreview: string;
        launchBtn: string;
        createdToast: string;
      };
    };
    templates: {
      title: string;
      subtitle: string;
      studioTitle: string;
      nameLabel: string;
      categoryLabel: string;
      languageLabel: string;
      headerTypeLabel: string;
      bodyLabel: string;
      footerLabel: string;
      buttonLabel: string;
      submitMetaBtn: string;
      submittedToast: string;
    };
    flows: {
      title: string;
      subtitle: string;
      createFlowBtn: string;
      simulateBtn: string;
      activeLabel: string;
      nodesTitle: string;
    };
    developers: {
      title: string;
      subtitle: string;
      apiKeysTitle: string;
      webhookTitle: string;
      webhookUrlLabel: string;
      webhookSecretLabel: string;
      eventsLabel: string;
      testWebhookBtn: string;
      hmacNote: string;
      snippetTitle: string;
    };
    settings: {
      title: string;
      subtitle: string;
      profileTitle: string;
      businessName: string;
      businessCategory: string;
      businessDesc: string;
      awayMode: string;
      awayMessage: string;
      embeddedSignupTitle: string;
      embeddedSignupDesc: string;
      verifiedBadge: string;
    };
  };
  superAdmin: {
    brandSub: string;
    clearanceBadge: string;
    nav: {
      overview: string;
      tenants: string;
      gateways: string;
      plans: string;
      audit: string;
    };
    overview: {
      title: string;
      subtitle: string;
      kpis: Array<{
        label: string;
        value: string;
        delta: string;
        accent: "emerald" | "amber" | "sky" | "violet";
      }>;
      throughputTitle: string;
      regionsTitle: string;
      alertsTitle: string;
    };
    tenants: {
      title: string;
      subtitle: string;
      provisionBtn: string;
      filterPlan: string;
      filterStatus: string;
      tableHeaders: {
        store: string;
        wabaId: string;
        plan: string;
        usage: string;
        quality: string;
        status: string;
        actions: string;
      };
      modal: {
        title: string;
        storeName: string;
        ownerEmail: string;
        phoneCode: string;
        planTier: string;
        monthlyLimit: string;
        metaRegion: string;
        createTenantBtn: string;
      };
    };
    gateways: {
      title: string;
      subtitle: string;
      globalThrottleLabel: string;
      retryPolicyLabel: string;
      metaAppIdLabel: string;
      verifyTokenLabel: string;
    };
    plans: {
      title: string;
      subtitle: string;
      markupLabel: string;
      currencyLabel: string;
      savePricingBtn: string;
    };
    audit: {
      title: string;
      subtitle: string;
      severityFilter: string;
    };
  };
}
