export interface NavItemConfig {
  label: string;
  href: string;
}

export interface GridStation {
  id: string;
  name: string;
  city: string;
  highway: string;
  power: string;
  guns: string;
  address: string;
  mapQuery: string;
  lat: number;
  lng: number;
}

export interface ChargeModeConfig {
  id: "app" | "auto" | "rfid" | "upi";
  tabLabel: string;
  numeral: string;
  title: string;
  description: string;
  footerTag: string;
  footerHighlight: string;
  imageUrl?: string;
}

export interface ServiceItemConfig {
  num: string;
  title: string;
  text: string;
  icon: "Zap" | "Wrench" | "Activity" | "Handshake" | "Truck" | "Smartphone";
  solidIcon: boolean;
}

export interface StationFormatConfig {
  cls: string;
  name: string;
  where: string;
  offers: string;
  pennantColor: string;
  pennantText: string;
}

export interface ChargingStepConfig {
  step: string;
  text: string;
  icon: "MapPin" | "PlugZap" | "Gauge" | "CheckCircle2";
  discBg: string;
  discInk: string;
}

export interface CounterItemConfig {
  label: string;
  target: number;
  suffix: string;
  variant: 1 | 2 | 3 | 4;
}

export interface PromiseItemConfig {
  num: string;
  title: string;
  line: string;
  icon: "MapPin" | "Zap" | "IndianRupee" | "Activity" | "PhoneCall";
  bgColor: string;
  prevBg: string;
  textDark: boolean;
  accentColor: string;
  alignRight: boolean;
  waveVariant: number;
}

export interface SbiHighlightConfig {
  title: string;
  desc: string;
  icon: "Percent" | "IndianRupee" | "Clock" | "ShieldCheck";
  outerBg: string;
  variant: 1 | 2 | 3 | 4;
}

export interface PartnerModelConfig {
  id: string;
  title: string;
  fullName: string;
  whoInvests: string;
  whoOwns: string;
  whoRuns: string;
  investment: string;
  share: string;
  year1Return: string;
  payback: string;
  bestFor: string;
  highlight: boolean;
  variant: 1 | 2 | 3 | 4;
}

export interface PartnerStepConfig {
  step: string;
  title: string;
  desc: string;
  icon: "Phone" | "Building2" | "Wrench" | "CheckCircle2";
  badgeBg: string;
  badgeText: string;
  variant: 1 | 2 | 3 | 4;
}

export interface DocumentItemConfig {
  doc: string;
  purpose: string;
  cat: "KYC" | "Site & Power" | "Bank Loan" | "Agreement";
}

export interface SocialLinkConfig {
  code: "IG" | "IN" | "X" | "YT";
  name: string;
  href: string;
  status: string;
}

export interface AppStoreLinkConfig {
  store: string;
  subtitle: string;
  href: string;
  status: string;
}

export interface ChatbotRuleConfig {
  id: string;
  keywords: string;
  reply: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface SiteContent {
  brand: {
    siteTitle: string;
    siteDescription: string;
    logoDarkUrl: string;
    logoWhiteUrl: string;
    primaryAccent: string;
    deepNavy: string;
    mintAccent: string;
    lightSurface: string;
    skyBlue: string;
  };
  navigation: {
    items: NavItemConfig[];
    chatbotButtonLabel: string;
  };
  home: {
    heroLine1: string;
    heroLine2: string;
    heroLine3: string;
    heroCutout1: string;
    heroCutout2: string;
    heroApplyDesktopLabel: string;
    heroApplyMobileLabel: string;
    heroLink1Label: string;
    heroLink2Label: string;
    heroImageUrl: string;
    whyEvion: {
      heading: string;
      paragraph: string;
      link1Label: string;
      link2Label: string;
      imageUrl: string;
    };
    whatWeDo: {
      heading: string;
      paragraph: string;
      link1Label: string;
      link2Label: string;
      imageUrl: string;
    };
    mosaic: {
      card1Title: string;
      card1Subtitle: string;
      card1ImageUrl: string;
      photo1Url: string;
      photo1Alt: string;
      card2Title: string;
      card2Subtitle: string;
      photo2Url: string;
      photo2Alt: string;
      card3Title: string;
      card3Subtitle: string;
      card4Title: string;
      card4Subtitle: string;
      card4ImageUrl: string;
    };
    findEvion: {
      heading: string;
      partnerButtonLabel: string;
      stations: GridStation[];
    };
    mindsSection: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      titleLine3: string;
      paragraph: string;
      ctaLabel: string;
      bannerImageUrl: string;
      founderImageUrl: string;
    };
    callBanner: {
      heading: string;
      description: string;
      buttonLabel: string;
    };
    becomeFranchise: {
      eyebrow: string;
      heading: string;
      description: string;
      buttonLabel: string;
    };
    waysToCharge: {
      eyebrow: string;
      heading: string;
      modes: ChargeModeConfig[];
    };
  };
  service: {
    heroEyebrow: string;
    heroTitleMain: string;
    heroTitleHighlight: string;
    heroDescription: string;
    heroBackdropImageUrl: string;
    heroChargerImageUrl: string;
    servicesEyebrow: string;
    servicesHeading: string;
    servicesSubtitle: string;
    servicesList: ServiceItemConfig[];
    formatsEyebrow: string;
    formatsHeading: string;
    stationFormats: StationFormatConfig[];
    hardware: {
      fastSpecTag: string;
      fastTitle: string;
      fastSpecs: string[];
      ultraSpecTag: string;
      ultraTitle: string;
      ultraSpecs: string[];
      chargerImageUrl: string;
      seriesCaption: string;
    };
    howItWorks: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      steps: ChargingStepConfig[];
      paymentsEyebrow: string;
      paymentsHeading: string;
      paymentBadges: string[];
    };
  };
  about: {
    heroEyebrow: string;
    heroTitleMain: string;
    heroTitleHighlight: string;
    heroDescription: string;
    heroStat1Value: string;
    heroStat1Label: string;
    heroStat2Value: string;
    heroStat2Label: string;
    heroImageUrl: string;
    heroBookmarkTag: string;
    founder: {
      name: string;
      role: string;
      imageUrl: string;
      photoNote: string;
      linkedinNote: string;
      linkedinHref: string;
      storyEyebrow: string;
      storyHeadingMain: string;
      storyHeadingHighlight: string;
      storyParagraph: string;
      quote: string;
      quoteCite: string;
    };
    atAGlance: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      counters: CounterItemConfig[];
    };
    missionVision: {
      eyebrow: string;
      missionText: string;
      visionEyebrow: string;
      visionText: string;
      brandLineEyebrow: string;
      brandLineMain: string;
      brandLineHighlight: string;
    };
    standFor: {
      eyebrow: string;
      heading: string;
      promises: PromiseItemConfig[];
    };
    ribbons: {
      eyebrow: string;
      line1: string;
      line2: string;
      line3: string;
    };
    copyrightText: string;
  };
  franchise: {
    heroEyebrow: string;
    heroTitleMain: string;
    heroTitleSub: string;
    heroStats: Array<{ val: string; label: string }>;
    sbiMitra: {
      badge: string;
      titleMain: string;
      titleHighlight: string;
      description: string;
      highlights: SbiHighlightConfig[];
      ctaLabel: string;
    };
    modelsEyebrow: string;
    modelsHeading: string;
    models: PartnerModelConfig[];
    evionDoes: string[];
    partnerProvides: string[];
    roiDefaults: {
      ficoCapexBase: number;
      ficoCapexTransformer: number;
      jvInvestorRatio: number;
      ficoProfitShare: number;
      jvProfitShare: number;
      defaultVehiclesPerDay: number;
      defaultKwhPerVehicle: number;
      defaultTariff: number;
      loanInterestRatePct: number;
      assuredFirst12MonthsPct: number;
    };
    footnote: string;
    assuredGuaranteeTitle: string;
    assuredGuaranteeText: string;
    stepsEyebrow: string;
    stepsHeading: string;
    steps: PartnerStepConfig[];
    documents: DocumentItemConfig[];
    applyEyebrow: string;
    applyHeading: string;
    applyDescription: string;
    applyDistricts: string[];
  };
  contact: {
    heroEyebrow: string;
    heroTitleMain: string;
    heroTitleHighlight: string;
    kpi1Value: string;
    kpi1Label: string;
    kpi2Value: string;
    kpi2Label: string;
    channelsEyebrow: string;
    channelsHeading: string;
    channelsSubtext: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    whatsappHref: string;
    emailDisplay: string;
    emailHref: string;
    officeCompany: string;
    officeAddress: string;
    officeNote: string;
    supportTitle: string;
    supportDetail: string;
    mapEmbedUrl: string;
    mapLinkUrl: string;
    socials: SocialLinkConfig[];
    appStores: AppStoreLinkConfig[];
  };
  chatbot: {
    botName: string;
    botSubtitle: string;
    welcomeMessage: string;
    quickPrompts: string[];
    fallbackReply: string;
    rules: ChatbotRuleConfig[];
  };
  footer: {
    companySummary: string;
    networkTitle: string;
    franchiseTitle: string;
    followTitle: string;
    followSubtext: string;
    landCtaLabel: string;
    copyrightText: string;
    legalLinks: Array<{ label: string; href: string }>;
  };
  updatedAt: string;
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brand: {
    siteTitle: "Evion Charging | Fast EV Charging Network & Franchise in Kerala",
    siteDescription:
      "A day's charge in 10 minutes. Kerala's premier electric vehicle charging station network and turnkey franchise partner.",
    logoDarkUrl: "/images/evion-logo.png",
    logoWhiteUrl: "/images/evion-logo-white.png",
    primaryAccent: "#00b4d8",
    deepNavy: "#06283d",
    mintAccent: "#7ee3ce",
    lightSurface: "#f1f6fa",
    skyBlue: "#7ec8e3",
  },
  navigation: {
    items: [
      { label: "Home", href: "/" },
      { label: "What We Do", href: "/service" },
      { label: "About Us", href: "/about" },
      { label: "Franchise", href: "/franchise" },
      { label: "Contact", href: "/contact" },
    ],
    chatbotButtonLabel: "ASK EVION",
  },
  home: {
    heroLine1: "Be a part of India's",
    heroLine2: "fast-growing",
    heroLine3: "EV Charging Network",
    heroCutout1: "HOW WILL",
    heroCutout2: "YOU CHARGE?",
    heroApplyDesktopLabel: "APPLY FOR FRANCHISE",
    heroApplyMobileLabel: "APPLY",
    heroLink1Label: "EXPLORE STATIONS",
    heroLink2Label: "GET INFO",
    heroImageUrl: "/images/hero-station-charger-family-v5.jpg",
    whyEvion: {
      heading: "Why EVION?",
      paragraph:
        "Ranked No. 1 for High-Speed EV Infrastructure and Arterial Network Reliability across Kerala (Clean Mobility Index, 2026), EVION is a place that's big on opportunity and making a difference. There are countless reasons to join the EVION franchise family, and we can't wait to welcome you as a hub partner so you can make meaningful returns and build Kerala's clean energy future.",
      link1Label: "300+ ARTERIAL HIGHWAY BAYS & HUBS",
      link2Label: "180kW DUAL GUN CCS FAST CHARGING",
      imageUrl: "/images/why-evion-india-gate.jpg",
    },
    whatWeDo: {
      heading: "What We Do",
      paragraph:
        "EVION handles every step of a charging station, from finding the site to running it day and night. Partners invest; we do the rest — delivering public DC fast charging up to 120 kW, turnkey station set-up, 24x7 central network operations, fleet plans, and the EVION app.",
      link1Label: "TURNKEY SET-UP & 24x7 OPS",
      link2Label: "120kW DC & FLEET CHARGING",
      imageUrl: "/images/what-we-do-taj-mahal.jpg",
    },
    mosaic: {
      card1Title: "Easy to charge",
      card1Subtitle: "Simple, guided charging from plug-in to payment.",
      card1ImageUrl: "/images/evion-station-cafe-plaza-travelers-desktop-wide.jpg",
      photo1Url: "/images/evion-family-fast-charging-2.jpg",
      photo1Alt: "EV Drivers in Kerala",
      card2Title: "Clear pricing",
      card2Subtitle: "Price per kWh shown before you plug in. No hidden costs.",
      photo2Url: "/images/hero-station-charger-mobile-optimized.jpg",
      photo2Alt: "Kerala EV Highway Superhub Corridor",
      card3Title: "Reliable service",
      card3Subtitle: "Stations monitored 24x7 from our central control room.",
      card4Title: "Real support",
      card4Subtitle: "Real people on call, 24x7.",
      card4ImageUrl: "/images/evion-station-evening-travelers-hero-wide.jpg",
    },
    findEvion: {
      heading: "Find EVION Near You",
      partnerButtonLabel: "Partner Near This Hub",
      stations: [
        {
          id: "kannur",
          name: "Evion Kannur Superhub",
          city: "Kannur",
          highway: "NH-66 Malabar Spine",
          power: "120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-66 Thazhe Chovva, Kannur, Kerala",
          mapQuery: "Kannur, Kerala",
          lat: 11.8745,
          lng: 75.3704,
        },
        {
          id: "kasaragod",
          name: "Evion Kasaragod Hub",
          city: "Kasaragod",
          highway: "NH-66 North Gateway",
          power: "120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-66 Vidyanagar, Kasaragod, Kerala",
          mapQuery: "Kasaragod, Kerala",
          lat: 12.4996,
          lng: 74.9869,
        },
        {
          id: "wayanad",
          name: "Evion Wayanad Gateway",
          city: "Wayanad",
          highway: "NH-766 Foothills",
          power: "120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-766 Kalpetta Bypass, Wayanad, Kerala",
          mapQuery: "Kalpetta, Wayanad, Kerala",
          lat: 11.6103,
          lng: 76.0828,
        },
        {
          id: "kozhikode",
          name: "Evion Malabar Coast Hub",
          city: "Kozhikode",
          highway: "NH-66 Malabar Spine",
          power: "120kW DC",
          guns: "2 / 2 Guns Online",
          address: "Beach Road & Mini Bypass, Kozhikode, Kerala",
          mapQuery: "Kozhikode, Kerala",
          lat: 11.2588,
          lng: 75.7804,
        },
        {
          id: "malappuram",
          name: "Evion Malappuram Hub",
          city: "Malappuram",
          highway: "NH-66 Corridor",
          power: "120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-66 Kottakkal Junction, Malappuram, Kerala",
          mapQuery: "Malappuram, Kerala",
          lat: 11.0046,
          lng: 76.0044,
        },
        {
          id: "palakkad",
          name: "Evion Palakkad Gateway",
          city: "Palakkad",
          highway: "NH-544 Gateway",
          power: "180kW DC",
          guns: "3 / 4 Guns Online",
          address: "NH-544 Chandranagar Bypass, Palakkad, Kerala",
          mapQuery: "Palakkad, Kerala",
          lat: 10.7867,
          lng: 76.6548,
        },
        {
          id: "thrissur",
          name: "Evion Mannuthy Superhub",
          city: "Thrissur",
          highway: "NH-544 Corridor",
          power: "180kW DC",
          guns: "4 / 4 Guns Online",
          address: "Highway Food Street Complex, Mannuthy, Thrissur",
          mapQuery: "Mannuthy, Thrissur, Kerala",
          lat: 10.5303,
          lng: 76.265,
        },
        {
          id: "ernakulam",
          name: "Evion Superhub Edappally",
          city: "Ernakulam",
          highway: "NH-66 / NH-544 Junction",
          power: "180kW DC",
          guns: "3 / 4 Guns Online",
          address: "Near Lulu Mall, Edappally, Kochi, Ernakulam",
          mapQuery: "Edappally, Kochi, Ernakulam, Kerala",
          lat: 10.0261,
          lng: 76.3125,
        },
        {
          id: "idukki",
          name: "Evion Tea Highlands Hub",
          city: "Idukki",
          highway: "NH-85 Hill Corridor",
          power: "60kW DC + 22kW AC",
          guns: "2 / 3 Guns Online",
          address: "Munnar Corridor, Idukki, Kerala",
          mapQuery: "Munnar, Idukki, Kerala",
          lat: 10.0889,
          lng: 77.0595,
        },
        {
          id: "kottayam",
          name: "Evion Kottayam Hub",
          city: "Kottayam",
          highway: "MC Road Spine",
          power: "120kW DC",
          guns: "2 / 2 Guns Online",
          address: "MC Road Nagampadam, Kottayam, Kerala",
          mapQuery: "Kottayam, Kerala",
          lat: 9.5916,
          lng: 76.5222,
        },
        {
          id: "alappuzha",
          name: "Evion Cherthala Waypoint",
          city: "Alappuzha",
          highway: "NH-66 Coastal Route",
          power: "120kW DC",
          guns: "2 / 2 Guns Online",
          address: "NH-66 Cherthala Bypass, Alappuzha, Kerala",
          mapQuery: "Alappuzha, Kerala",
          lat: 9.6836,
          lng: 76.336,
        },
        {
          id: "pathanamthitta",
          name: "Evion Pathanamthitta Hub",
          city: "Pathanamthitta",
          highway: "Central Travancore Route",
          power: "120kW DC",
          guns: "2 / 2 Guns Online",
          address: "TK Road Junction, Pathanamthitta, Kerala",
          mapQuery: "Pathanamthitta, Kerala",
          lat: 9.2648,
          lng: 76.787,
        },
        {
          id: "kollam",
          name: "Evion Kollam Coastal Hub",
          city: "Kollam",
          highway: "NH-66 Bypass",
          power: "120kW DC",
          guns: "2 / 2 Guns Online",
          address: "Chinnakada NH-66 Bypass, Kollam, Kerala",
          mapQuery: "Kollam, Kerala",
          lat: 8.8932,
          lng: 76.6141,
        },
        {
          id: "thiruvananthapuram",
          name: "Evion Flagship Technopark",
          city: "Thiruvananthapuram",
          highway: "NH-66 Bypass",
          power: "180kW DC",
          guns: "3 / 4 Guns Online",
          address: "Opposite Technopark Phase 3 Gate, Thiruvananthapuram",
          mapQuery: "Technopark Phase 3, Thiruvananthapuram, Kerala",
          lat: 8.5499,
          lng: 76.8794,
        },
      ],
    },
    mindsSection: {
      eyebrow: "",
      titleLine1: "THE MINDS",
      titleLine2: "WHO KEEP US",
      titleLine3: "CHARGED",
      paragraph:
        "Pioneering Kerala's electric mobility revolution. Driven by a bold mission to build an uninterrupted high-speed charging spine connecting every highway, district, and community from Kasaragod to Kanyakumari.",
      ctaLabel: "MEET OUR FOUNDER",
      bannerImageUrl: "/images/the-states-network-banner-evion.jpg",
      founderImageUrl: "/images/evion-founder-portrait.jpg",
    },
    callBanner: {
      heading: "EVERY DRIVER ANSWERS THE CALL",
      description:
        "In everything we make, deploy, and power, we are answering a call to unlock zero-emission travel across Kerala.",
      buttonLabel: "PARTNER WITH EVION",
    },
    becomeFranchise: {
      eyebrow: "PARTNER WITH EVION",
      heading: "Become a Franchise",
      description:
        "Own a fast-charging EV hub across Kerala with turnkey setup, 24x7 central monitoring, and flexible FICO, FICO-JV, and I-COCO partnership models.",
      buttonLabel: "EXPLORE FRANCHISE",
    },
    waysToCharge: {
      eyebrow: "EFFORTLESS ACCESS • FOUR WAYS TO START",
      heading: "Plug In. Tap. Or Go.",
      modes: [
        {
          id: "app",
          tabLabel: "01 Mobile App",
          numeral: "01",
          title: "MOBILE APP",
          description: "Select The Charger Connect Your Vehicle. Click Start Charging.",
          footerTag: "Google Play",
          footerHighlight: "App Store",
          imageUrl: "/images/evion-mobile-app-transparent.png",
        },
        {
          id: "auto",
          tabLabel: "02 Auto Charge",
          numeral: "02",
          title: "JUST - PLUG & CHARGE",
          description: "Avoid The Hassle Just Start Charging!",
          footerTag: "Plug In → Auto Auth",
          footerHighlight: "Charge",
        },
        {
          id: "rfid",
          tabLabel: "03 RFID Card",
          numeral: "03",
          title: "RFID CARD",
          description: "Connect Your Vehicle. Tap Your RFID Card To Start.",
          footerTag: "Tap & Go",
          footerHighlight: "• Fleet Ready",
          imageUrl: "/images/evion-rfid-card-transparent.png",
        },
        {
          id: "upi",
          tabLabel: "04 UPI",
          numeral: "04",
          title: "UPI",
          description: "Scan The Charger QR. Pay Instantly Using Any UPI App.",
          footerTag: "Scan & Pay",
          footerHighlight: "• Instant Start",
        },
      ],
    },
  },
  service: {
    heroEyebrow: "03 • WHAT WE DO • EVION SERVICES",
    heroTitleMain: "Turnkey EV charging,",
    heroTitleHighlight: "handled end-to-end.",
    heroDescription:
      "EVION handles every step of a charging station, from finding the site to running it day and night. Partners invest; we do the rest.",
    heroBackdropImageUrl: "/images/evion-station-cafe-plaza-travelers-desktop-wide.jpg",
    heroChargerImageUrl: "/images/evion-dc-dual-gun-charger.png",
    servicesEyebrow: "END-TO-END CAPABILITIES",
    servicesHeading: "Our Services",
    servicesSubtitle:
      "Six core pillars powering every EVION charging hub across Kerala and India.",
    servicesList: [
      {
        num: "01",
        title: "Public DC fast charging",
        text: "Up to 120 kW charging for cars, taxis and fleets at highway, city and destination sites.",
        icon: "Zap",
        solidIcon: true,
      },
      {
        num: "02",
        title: "Turnkey station set-up",
        text: "Site study, design, approvals, installation and commissioning through our charging network partner.",
        icon: "Wrench",
        solidIcon: false,
      },
      {
        num: "03",
        title: "24x7 network operations",
        text: "Our central control room watches every charger, every session and every fault, around the clock.",
        icon: "Activity",
        solidIcon: false,
      },
      {
        num: "04",
        title: "Franchise and investment models",
        text: "Own a station, co-invest with EVION, or invest in an EVION-owned station.",
        icon: "Handshake",
        solidIcon: false,
      },
      {
        num: "05",
        title: "Fleet and corporate charging",
        text: "Charging plans and bulk arrangements for taxi, delivery, logistics and corporate fleets.",
        icon: "Truck",
        solidIcon: false,
      },
      {
        num: "06",
        title: "EVION app",
        text: "Find a station, check availability, start charging and pay in one app.",
        icon: "Smartphone",
        solidIcon: false,
      },
    ],
    formatsEyebrow: "STATION FORMATS",
    formatsHeading: "Five Station Formats",
    stationFormats: [
      {
        cls: "A",
        name: "Evion Hub",
        where: "Large sites on highways and city edges",
        offers: "Charging plus food court, shops, ATM and parking",
        pennantColor: "#00b4d8",
        pennantText: "#ffffff",
      },
      {
        cls: "B",
        name: "Evion Express",
        where: "Roadside, city and highway-edge sites",
        offers: "Fast charging, petrol-pump style, open to all",
        pennantColor: "#06283d",
        pennantText: "#7ee3ce",
      },
      {
        cls: "C",
        name: "Host Premises",
        where: "Malls, hotels, offices, hospitals, apartments",
        offers: "Charging while you dine, shop, stay or work",
        pennantColor: "#7ee3ce",
        pennantText: "#06283d",
      },
      {
        cls: "D",
        name: "Fleet & Depot",
        where: "Taxi, delivery and bus depots",
        offers: "High-power and overnight charging for fleets",
        pennantColor: "#0086a8",
        pennantText: "#ffffff",
      },
      {
        cls: "E",
        name: "Evion Spark",
        where: "Cafes, colleges, markets and high-footfall spots",
        offers: "Dedicated two-wheeler charging on specific spots",
        pennantColor: "#0c2340",
        pennantText: "#ffffff",
      },
    ],
    hardware: {
      fastSpecTag: "",
      fastTitle: "Fast Charging",
      fastSpecs: [
        "30–120 kW DC fast charger",
        "Metering and distribution panels",
        "Canopy",
        "400 sq.ft. bay",
        "CCTV surveillance",
        "EVION branding",
      ],
      ultraSpecTag: "",
      ultraTitle: "Ultra Fast Charging",
      ultraSpecs: [
        "180–360 kW fast charger",
        "Metering and distribution panels",
        "Canopy",
        "1000+ sq.ft. bay",
        "CCTV surveillance",
        "Battery back-up",
        "EVION branding",
      ],
      chargerImageUrl: "/images/evion-dc-dual-gun-charger.png",
      seriesCaption: "EVION DC Hardware Series",
    },
    howItWorks: {
      eyebrow: "DRIVER EXPERIENCE",
      heading: "How charging works",
      subtitle: "Four simple steps from arrival to departure.",
      steps: [
        {
          step: "1",
          text: "Find a station in the EVION app.",
          icon: "MapPin",
          discBg: "#00b4d8",
          discInk: "#ffffff",
        },
        {
          step: "2",
          text: "Plug in and scan or tap Start.",
          icon: "PlugZap",
          discBg: "#06283d",
          discInk: "#7ee3ce",
        },
        {
          step: "3",
          text: "Watch the charge live in the app.",
          icon: "Gauge",
          discBg: "#7ee3ce",
          discInk: "#06283d",
        },
        {
          step: "4",
          text: "Pay in the app and drive on.",
          icon: "CheckCircle2",
          discBg: "#0086a8",
          discInk: "#ffffff",
        },
      ],
      paymentsEyebrow: "COMPATIBILITY & CHECKOUT",
      paymentsHeading: "Accepted connectors and payment methods",
      paymentBadges: ["CCS2", "UPI", "GPay", "PhonePe", "Cards"],
    },
  },
  about: {
    heroEyebrow: "01 • WHO WE ARE • ABOUT EVION",
    heroTitleMain: "Your reliable",
    heroTitleHighlight: "EV charging network.",
    heroDescription:
      "EVION Charging Private Limited is a Kerala-based EV charging company. We design, install, run and monitor DC fast-charging stations, so EV drivers can charge with confidence and partners can own a share of India's charging network. We start in Kerala and grow one city and one corridor at a time.",
    heroStat1Value: "15+",
    heroStat1Label: "Stations • Kerala to India",
    heroStat2Value: "30–360 kW DC",
    heroStat2Label: "Unmanned • Monitored 24x7",
    heroImageUrl: "/images/evion-station-family-hub.jpg",
    heroBookmarkTag: "Charge Ahead, Together.",
    founder: {
      name: "Sayanth Suresh",
      role: "Founder & Managing Director",
      imageUrl: "/images/evion-founder-portrait.jpg",
      photoNote: "",
      linkedinNote: "LinkedIn Profile",
      linkedinHref: "",
      storyEyebrow: "OUR STORY",
      storyHeadingMain: "Franchise discipline, built for",
      storyHeadingHighlight: "EV charging.",
      storyParagraph:
        "EVION was founded by Sayanth Suresh, a mechanical engineer who chose entrepreneurship straight after his degree. He began in retail in 2021 and runs two FirstCry (Brainbees) franchise outlets. Operating those franchises showed him how a well-run partner model can scale, and where EV drivers were being let down. EVION brings that franchise discipline to EV charging.",
      quote: "Building businesses today. Powering India's electric future tomorrow.",
      quoteCite: "— Sayanth Suresh, Founder & Managing Director",
    },
    atAGlance: {
      eyebrow: "COMPANY FACTS STRIP",
      heading: "At a Glance",
      subtitle: "EVION Charging Private Limited • Kerala, India",
      counters: [
        { label: "Team Members", target: 15, suffix: "+", variant: 1 },
        { label: "Districts Covered", target: 5, suffix: "+", variant: 2 },
        { label: "Projects", target: 20, suffix: "+", variant: 3 },
        { label: "Number of Charging Section", target: 100, suffix: "+", variant: 4 },
      ],
    },
    missionVision: {
      eyebrow: "02 • MISSION, VISION AND VALUES",
      missionText:
        "To fuel India's EV growth and stand with the nation's Go Green mission by building a trusted charging network where every investor, landowner and community grows with us.",
      visionEyebrow: "SCALE ROADMAP",
      visionText: "Charge anywhere. Drive everywhere.",
      brandLineEyebrow: "BRAND LINE",
      brandLineMain: "Charge Ahead,",
      brandLineHighlight: "Together.",
    },
    standFor: {
      eyebrow: "OUR FIVE PROMISES",
      heading: "What we stand for",
      promises: [
        {
          num: "01",
          title: "Easy to find",
          line: "Every station verified on Google Maps and in the EVION app.",
          icon: "MapPin",
          bgColor: "#ffffff",
          prevBg: "#ffffff",
          textDark: true,
          accentColor: "#00b4d8",
          alignRight: false,
          waveVariant: 0,
        },
        {
          num: "02",
          title: "Easy to charge",
          line: "Simple, guided charging from plug-in to payment.",
          icon: "Zap",
          bgColor: "#f1f6fa",
          prevBg: "#ffffff",
          textDark: true,
          accentColor: "#00b4d8",
          alignRight: true,
          waveVariant: 1,
        },
        {
          num: "03",
          title: "Clear pricing",
          line: "Price per kWh shown before you plug in. No hidden costs.",
          icon: "IndianRupee",
          bgColor: "#dff4f9",
          prevBg: "#f1f6fa",
          textDark: true,
          accentColor: "#065f73",
          alignRight: false,
          waveVariant: 2,
        },
        {
          num: "04",
          title: "Reliable service",
          line: "Stations monitored 24x7 from our central control room.",
          icon: "Activity",
          bgColor: "#7ee3ce",
          prevBg: "#dff4f9",
          textDark: true,
          accentColor: "#06283d",
          alignRight: true,
          waveVariant: 3,
        },
        {
          num: "05",
          title: "Real support",
          line: "Real people on call, 24x7.",
          icon: "PhoneCall",
          bgColor: "#00b4d8",
          prevBg: "#7ee3ce",
          textDark: false,
          accentColor: "#ffffff",
          alignRight: false,
          waveVariant: 4,
        },
      ],
    },
    ribbons: {
      eyebrow: "CHARGE WHILE YOU...",
      line1: "Charge while you dine.",
      line2: "Charge while you shop.",
      line3: "Charge while you stay.",
    },
    copyrightText: "© 2026 EVION Charging Private Limited. All rights reserved.",
  },
  franchise: {
    heroEyebrow: "PARTNER WITH EVION • FRANCHISE & INVEST",
    heroTitleMain: "Own a share of India's EV charging network.",
    heroTitleSub: "We build it, run it and keep it charging.",
    heroStats: [
      { val: "₹21.66 L", label: "" },
      { val: "10% Min.", label: "Assured Return" },
      { val: "12–16 Wks", label: "Site to Live Hub" },
    ],
    sbiMitra: {
      badge: "SBI EV MITRA SCHEME • ₹25 LAKHS – ₹10 CR",
      titleMain: "Powered by EVION.",
      titleHighlight: "Enabled by SBI's EV Mitra Scheme.",
      description:
        "Whether you're stepping into your first smart investment or looking to expand into future-ready infrastructure, the EVION Franchise program is backed by India's most trusted financial partner, State Bank of India and powered by EVION’s market-leading EV tech ecosystem. From ₹25 Lakhs to ₹10 Cr, you can build your station without breaking the bank.",
      highlights: [
        {
          icon: "Percent",
          title: "6.7%*",
          desc: "Interest rates as low as 6.7%*",
          variant: 1,
          outerBg: "bg-[#00b4d8]",
        },
        {
          icon: "IndianRupee",
          title: "Up to 75%",
          desc: "Finance up to 75% of your total setup cost",
          variant: 2,
          outerBg: "bg-[#06283d]",
        },
        {
          icon: "Clock",
          title: "Up to 7 Years*",
          desc: "Repay with flexible tenure over up to 7 years*",
          variant: 3,
          outerBg: "bg-[#00b4d8]",
        },
        {
          icon: "ShieldCheck",
          title: "Collateral-Free Loans",
          desc: "No personal guarantees required",
          variant: 4,
          outerBg: "bg-[#06283d]",
        },
      ],
      ctaLabel: "Contact Us",
    },
    modelsEyebrow: "CHOOSE YOUR STRUCTURE",
    modelsHeading: "Partner Models & Breakdown",
    models: [
      {
        id: "FICO",
        title: "FICO",
        fullName: "Franchise Invested, Company Operated",
        whoInvests: "Franchisee, 100%",
        whoOwns: "Franchisee",
        whoRuns: "EVION",
        investment: "₹21.66 L (₹28.16 L w/ transformer)",
        share: "80% of station profit",
        year1Return: "11.8%",
        payback: "4 years 9 months",
        bestFor: "Investors with own land or a site",
        highlight: true,
        variant: 1,
      },
      {
        id: "FICO-JV",
        title: "FICO-JV (70:30)",
        fullName: "FICO Joint Venture",
        whoInvests: "Investor 70%, EVION 30%",
        whoOwns: "Investor and EVION",
        whoRuns: "EVION",
        investment: "₹15.16 L (₹19.71 L w/ transformer)",
        share: "56% of station profit",
        year1Return: "13.2%",
        payback: "4 years 7 months",
        bestFor: "Investors who want EVION to co-invest",
        highlight: false,
        variant: 2,
      },
      {
        id: "I-COCO",
        title: "I-COCO",
        fullName: "Invest in Company Owned, Company Operated",
        whoInvests: "Pooled investors",
        whoOwns: "EVION",
        whoRuns: "EVION",
        investment: "As per scheme",
        share: "As per scheme",
        year1Return: "Min. 10% in Year 1",
        payback: "As per scheme",
        bestFor: "Smaller investors; large hubs",
        highlight: false,
        variant: 3,
      },
      {
        id: "COCO",
        title: "COCO",
        fullName: "Company Owned, Company Operated",
        whoInvests: "EVION",
        whoOwns: "EVION",
        whoRuns: "EVION",
        investment: "—",
        share: "—",
        year1Return: "—",
        payback: "—",
        bestFor: "EVION's flagship sites",
        highlight: false,
        variant: 4,
      },
    ],
    evionDoes: [
      "Site study and feasibility",
      "Design and approvals",
      "Installation via network partner",
      "Branding and launch",
      "App listing and payments",
      "24x7 monitoring & fault response",
      "Monthly statement & settlement",
      "Bank finance help (SBI EV Mitra)",
    ],
    partnerProvides: [
      "The capital investment (or co-investment under FICO-JV)",
      "The site or land (or EVION finds a qualified site for you)",
      "Electricity connection in the partner's name where required",
    ],
    roiDefaults: {
      ficoCapexBase: 2166000,
      ficoCapexTransformer: 2816000,
      jvInvestorRatio: 0.7,
      ficoProfitShare: 0.8,
      jvProfitShare: 0.56,
      defaultVehiclesPerDay: 6,
      defaultKwhPerVehicle: 35,
      defaultTariff: 23,
      loanInterestRatePct: 8,
      assuredFirst12MonthsPct: 10,
    },
    footnote:
      "*Standard 120 kW station without transformer, 6 vehicles a day in Year 1, after depreciation, 8% loan interest and 25% tax. 20% of station profit goes to the land owner.",
    assuredGuaranteeTitle: "Assured Return Guarantee:",
    assuredGuaranteeText:
      "EVION assures every FICO, FICO-JV and I-COCO investor a minimum return of 10% of the investment for the first 12 months, or the actual return, whichever is higher (excluding taxes and statutory charges).",
    stepsEyebrow: "12 TO 16 WEEKS AFTER SITE APPROVAL",
    stepsHeading: "How to Become a Partner",
    steps: [
      {
        step: "01",
        title: "Enquire",
        desc: "Fill in the form; our CRM team calls you within 24 hours.",
        icon: "Phone",
        badgeBg: "#00b4d8",
        badgeText: "#ffffff",
        variant: 1,
      },
      {
        step: "02",
        title: "Choose a model",
        desc: "We explain FICO, FICO-JV and I-COCO and share a station proposal.",
        icon: "Building2",
        badgeBg: "#06283d",
        badgeText: "#7ee3ce",
        variant: 2,
      },
      {
        step: "03",
        title: "Build",
        desc: "Design, DISCOM approval, installation and testing by our network partner.",
        icon: "Wrench",
        badgeBg: "#0086a8",
        badgeText: "#ffffff",
        variant: 3,
      },
      {
        step: "04",
        title: "Go live",
        desc: "Launch, app listing and 24x7 monitoring with monthly statement & settlement.",
        icon: "CheckCircle2",
        badgeBg: "#7ee3ce",
        badgeText: "#06283d",
        variant: 4,
      },
    ],
    documents: [
      { doc: "PAN and Aadhaar of the applicant", purpose: "KYC", cat: "KYC" },
      { doc: "Address proof and passport-size photo", purpose: "KYC", cat: "KYC" },
      { doc: "Land ownership deed or registered lease (if you have a site)", purpose: "Site", cat: "Site & Power" },
      { doc: "Latest electricity bill and connection details for the site", purpose: "Power", cat: "Site & Power" },
      { doc: "Site photos and Google Maps location pin", purpose: "Site check", cat: "Site & Power" },
      { doc: "Bank statements, last 6 months", purpose: "Bank loan", cat: "Bank Loan" },
      { doc: "Income tax returns, last 2 to 3 years", purpose: "Bank loan", cat: "Bank Loan" },
      { doc: "GST and business registration (if a firm or company)", purpose: "Agreement", cat: "Agreement" },
    ],
    applyEyebrow: "PARTNER ONBOARDING",
    applyHeading: "Apply to Partner",
    applyDescription:
      "Share your details and site preference. Our franchise specialists score your location and reach out within 24 hours.",
    applyDistricts: [
      "Kochi / Ernakulam",
      "Thiruvananthapuram",
      "Kozhikode",
      "Thrissur",
      "Kollam",
      "Alappuzha",
      "Palakkad",
      "Kannur",
      "Kottayam",
    ],
  },
  contact: {
    heroEyebrow: "CONTACT EVION • SUPPORT & HEAD OFFICE",
    heroTitleMain: "Talk to Our Team.",
    heroTitleHighlight: "24x7 Network Support & Partner Desk.",
    kpi1Value: "24x7 Desk",
    kpi1Label: "24x7 Customer Support",
    kpi2Value: "< 24 Hours",
    kpi2Label: "Franchise Callback SLA",
    channelsEyebrow: "DIRECT CHANNELS",
    channelsHeading: "Reach Us Directly",
    channelsSubtext:
      "Connect with EVION across our 24x7 support desk, franchise advisory team, and official channels.",
    phoneDisplay: "+91 6238-887611",
    phoneHref: "tel:+916238887611",
    whatsappDisplay: "+91 6238-887611",
    whatsappHref: "https://wa.me/916238887611",
    emailDisplay: "Info@evioncharging.com",
    emailHref: "mailto:Info@evioncharging.com",
    officeCompany: "EVION Charging Private Limited",
    officeAddress:
      "5/324, T C Road, Near Reliance Petrol Bunk, Koothuparamba, Kannur, Kerala 670643",
    officeNote: "",
    supportTitle: "24x7 Customer Support",
    supportDetail: "Active Around the Clock (Charger Support)",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=T%20C%20Road,%20Koothuparamba,%20Kannur,%20Kerala%20670643&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapLinkUrl:
      "https://maps.google.com/?q=5%2F324+T+C+Road+Near+Reliance+Petrol+Bunk+Koothuparamba+Kannur+Kerala+670643",
    socials: [
      { code: "IG", name: "Instagram", href: "https://www.instagram.com/evioncharging?avpt=MXI3dnl2bzFmb3N4cQ==", status: "@evioncharging" },
      { code: "IN", name: "LinkedIn", href: "#linkedin", status: "Coming soon" },
      { code: "X", name: "X (Twitter)", href: "#x", status: "Coming soon" },
      { code: "YT", name: "YouTube", href: "#youtube", status: "Coming soon" },
    ],
    appStores: [
      {
        store: "Google Play",
        subtitle: "Android App",
        href: "#play-store",
        status: "Coming soon",
      },
      {
        store: "App Store",
        subtitle: "iOS App",
        href: "#app-store",
        status: "Coming soon",
      },
    ],
  },
  chatbot: {
    botName: "EVION Assistant",
    botSubtitle: "24x7 Instant Franchise & Hub Help",
    welcomeMessage:
      "Hi! I am the EVION Assistant. Ask me about franchise models (FICO, FICO-JV, I-COCO), SBI EV Mitra loans, charger specs, or Kerala hub locations.",
    quickPrompts: [
      "Franchise Models",
      "SBI EV Mitra Loan",
      "Space & Charger kW",
      "How Charging Works",
      "Contact Support",
    ],
    fallbackReply:
      "I can help with EVION Franchise Models (FICO / FICO-JV / I-COCO), SBI EV Mitra loan support, station space & 30–360 kW specs, charging & UPI payments, or 24x7 customer support (+91 6238-887611). Try one of the quick topics below or submit an enquiry!",
    rules: [
      {
        id: "sbi",
        keywords: "sbi,loan,mitra,finance,interest",
        reply:
          "Under SBI's EV Mitra Scheme (₹25 Lakhs – ₹10 Cr), partners can access interest rates as low as 6.7%*, finance up to 75% of setup cost, repay over up to 7 years*, and apply for collateral-free loans with no personal guarantees required.",
        linkLabel: "View SBI EV Mitra Details",
        linkHref: "/franchise#sbi-ev-mitra",
      },
      {
        id: "model",
        keywords: "model,fico,coco,franchise,invest,roi,return,payback",
        reply:
          "EVION offers FICO (100% partner investment, 80% station profit share), FICO-JV (70:30 co-investment, 56% partner share), I-COCO (pooled investors), and COCO. For the first 12 months only, investors receive 10% of investment or actual profit, whichever is higher. You can simulate returns live in our calculator.",
        linkLabel: "Open ROI Calculator",
        linkHref: "/franchise#calculator",
      },
      {
        id: "spec",
        keywords: "space,sq,kw,spec,charger,fast,ultra",
        reply:
          "EVION builds two station hardware tiers: Fast Charging (30–120 kW DC charger in a 400 sq.ft. bay with canopy, metering, CCTV, and branding) and Ultra Fast Charging (180–360 kW charger in a 1000+ sq.ft. bay with battery back-up). Go-live takes 12–16 weeks after site approval.",
        linkLabel: "See Station Hardware",
        linkHref: "/service#standard-station",
      },
      {
        id: "charge",
        keywords: "charge,app,rfid,upi,pay,ccs2",
        reply:
          "Stations support universal CCS2 fast charging across four modes: EVION Mobile App, Auto Charge (Just Plug & Charge), RFID Card, and UPI Scan & Pay. Accepted payment options include UPI, GPay, PhonePe, and Cards.",
        linkLabel: "Explore How Charging Works",
        linkHref: "/service#how-it-works",
      },
      {
        id: "land",
        keywords: "land,site,property",
        reply:
          "Have highway or commercial land? Our network team conducts turnkey site feasibility surveys across Kerala. You can submit your landlord details, location, and 3 site photos via the 'Do you have land ?' option in the footer or apply directly on our Franchise page.",
        linkLabel: "Apply for Site Survey",
        linkHref: "/franchise#apply",
      },
      {
        id: "contact",
        keywords: "contact,phone,call,email,support,location,kannur,koothuparamba,kochi,kerala",
        reply:
          "Reach EVION 24x7 Customer Support at +91 6238-887611 or Info@evioncharging.com. Head office: 5/324, T C Road, Near Reliance Petrol Bunk, Koothuparamba, Kannur, Kerala 670643 — covering all 14 Kerala districts.",
        linkLabel: "Go to Contact Page",
        linkHref: "/contact",
      },
    ],
  },
  footer: {
    companySummary:
      "EVION Charging Private Limited. Powering Kerala's highway EV charging revolution.",
    networkTitle: "Charging Network",
    franchiseTitle: "Franchise Hubs",
    followTitle: "Follow EVION",
    followSubtext: "EVION EV Partner Network",
    landCtaLabel: "Do you have land ?",
    copyrightText: "© 2026 EVION Charging Private Limited. All rights reserved.",
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
      { label: "Cookies Policy", href: "/cookies-policy" },
    ],
  },
  updatedAt: new Date(0).toISOString(),
};

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const URL_KEYS = new Set([
  "href",
  "imageUrl",
  "logoDarkUrl",
  "logoWhiteUrl",
  "heroImageUrl",
  "heroBackdropImageUrl",
  "heroChargerImageUrl",
  "chargerImageUrl",
  "bannerImageUrl",
  "founderImageUrl",
  "card1ImageUrl",
  "card4ImageUrl",
  "photo1Url",
  "photo2Url",
  "linkedinHref",
  "mapEmbedUrl",
  "mapLinkUrl",
  "phoneHref",
  "whatsappHref",
  "emailHref",
  "linkHref",
]);

function sanitizeUrlValue(val: string, fallback: string, key = ""): string {
  const trimmed = val.trim();
  if (!trimmed) return "";

  // Strictly restrict mapEmbedUrl to Google Maps HTTPS embed origins (prevents SSRF / arbitrary iframe injection)
  if (key === "mapEmbedUrl") {
    try {
      const parsed = new URL(trimmed);
      if (
        parsed.protocol === "https:" &&
        (parsed.hostname === "maps.google.com" || parsed.hostname === "www.google.com") &&
        parsed.pathname.startsWith("/maps")
      ) {
        return trimmed;
      }
      return fallback;
    } catch {
      return fallback;
    }
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (trimmed.startsWith("#")) return trimmed;
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return fallback;
}

export function deepMergeContent<T>(defaults: T, override: unknown): T {
  if (Array.isArray(defaults)) {
    return (Array.isArray(override) ? override : defaults) as T;
  }
  if (isPlainObject(defaults) && isPlainObject(override)) {
    const out: Record<string, unknown> = { ...defaults };
    for (const key of Object.keys(defaults)) {
      if (UNSAFE_KEYS.has(key)) continue;
      if (Object.prototype.hasOwnProperty.call(override, key)) {
        const merged = deepMergeContent(
          (defaults as Record<string, unknown>)[key],
          override[key]
        );
        if (typeof merged === "string" && URL_KEYS.has(key)) {
          const defVal = (defaults as Record<string, unknown>)[key];
          out[key] = sanitizeUrlValue(
            merged,
            typeof defVal === "string" ? defVal : "",
            key
          );
        } else {
          out[key] = merged;
        }
      }
    }
    return out as T;
  }
  return (override !== undefined && override !== null ? override : defaults) as T;
}
