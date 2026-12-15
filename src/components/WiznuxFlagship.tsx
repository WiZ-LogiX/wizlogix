"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  Command,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import "@/styles/flagship.css";

export type Locale = "en" | "ar";

interface WiznuxFlagshipProps {
  initialLocale?: Locale;
}

type LeakId =
  | "generic_ads"
  | "landing_friction"
  | "junk_leads"
  | "no_repeat"
  | "wa_replies"
  | "inbox_followup"
  | "excel_quoting"
  | "broken_handoffs"
  | "ad_to_revenue"
  | "cheap_messages"
  | "blind_profit"
  | "manual_reports";

const DEFAULT_LEAKS: LeakId[] = [];

const DELIVERABLES = {
  en: [
    { id: "brand", track: 1, label: "Brand Identity / Corporate Profile" },
    { id: "web", track: 1, label: "Conversion Website / Landing Page" },
    { id: "content", track: 1, label: "Content & Video Storytelling / Social Media" },
    { id: "paid", track: 1, label: "Paid Media Management" },
    { id: "wa_crm", track: 2, label: "WhatsApp / CRM Lead Automation" },
    { id: "ops_sop", track: 2, label: "Process Improvement, SOPs & Quoting Redesign" },
    { id: "bi_capi", track: 3, label: "GA4 / Meta CAPI & Executive BI Dashboard" },
    { id: "custom_ops", track: 2, label: "Custom Operational System" },
  ],
  ar: [
    { id: "brand", track: 1, label: "الهوية التجارية / ملف الشركة (Corporate Profile)" },
    { id: "web", track: 1, label: "موقع تحويلي / صفحة هبوط (Conversion Website)" },
    { id: "content", track: 1, label: "المحتوى والسرد المرئي / إدارة السوشيال ميديا" },
    { id: "paid", track: 1, label: "إدارة الإعلانات المدفوعة (Paid Media)" },
    { id: "wa_crm", track: 2, label: "أتمتة التقاط العملاء عبر WhatsApp و CRM" },
    { id: "ops_sop", track: 2, label: "تحسين العمليات، أدلة الـ SOPs وإعادة هندسة التسعير" },
    { id: "bi_capi", track: 3, label: "GA4 / Meta CAPI ولوحة ذكاء أعمال تنفيذية" },
    { id: "custom_ops", track: 2, label: "نظام تشغيلي مخصص" },
  ],
} as const;

const COPY = {
  en: {
    brandSub: "BUSINESS SOLUTIONS",
    nav: [
      { id: "problem", label: "The Problem" },
      { id: "tracks", label: "3-Track System" },
      { id: "pulse", label: "Leak Check" },
      { id: "how", label: "How We Work" },
      { id: "founders", label: "Founders" },
    ],
    bookAudit: "Book the 45-minute audit",
    hero: {
      eyebrow: "GROWTH, OPERATIONS AND DATA FOR OWNER-RUN BUSINESSES",
      h1Line1: "Agencies sell clicks. Developers sell code.",
      h1Line2: "Neither owns your margin.",
      sub: "Missed WhatsApp enquiries. Quotes rebuilt by hand in Excel. Reports that arrive after the money has gone. WIZNUX puts a number on what those leaks cost you a month, then fixes only what the number justifies.",
      ctaPrimary: "Get the free teardown",
      ctaSecondary: "Book the 45-minute audit",
      replyTime: "We answer within four working hours, Sunday to Thursday, 9am to 6pm Cairo. Anything that arrives outside those hours is answered the next working morning.",
      icp: "For businesses that outgrew WhatsApp and Excel, and have no patience for slow, complex systems.",
      icpGeo: "In Egypt, the GCC, and Jordan.",
      services: [
        "4-Pillar Business Audit",
        "Offer & BD Strategy",
        "Brand Identity & B2B Profiles",
        "Conversion Websites",
        "Bilingual Video & Content",
        "Paid Media & Social",
        "WhatsApp & CRM Automation",
        "Sales Pipeline & Follow-Up",
        "Operations & SOPs",
        "Quote-to-Delivery Systems",
        "Custom Operational Software",
        "GA4 & GTM Tracking",
        "Server-Side Meta CAPI",
        "CPQL & Margin Attribution",
        "Sales Rep Scorecards",
        "Power BI & Looker Dashboards",
      ],
      kpis: [
        { val: "45", unit: "MIN", desc: "Audit with both founders" },
        { val: "35", unit: "CHECKS", desc: "10 async, 25 live" },
        { val: "02", unit: "PAGES", desc: "Cash Leak Scorecard" },
        { val: "01", unit: "INVOICE", desc: "One partner, one scope" },
      ],
      readDiag: "Read the diagnosis",
    },
    problem: {
      eyebrow: "THE PROBLEM WE SOLVE",
      title: "Three things fail quietly.",
      sub: "They fail inside most owner-run businesses, and each one is billed monthly by a different supplier who never sees the other two.",
      cards: [
        {
          idx: "01",
          tag: "TRACK 01 · ACQUISITION",
          title: "Marketing that does not convert",
          body: "You pay for traffic. It lands on a slow page, a generic offer, and a high-friction path. Spend goes up. Serious conversations do not.",
          punch: "YOU BUY TRAFFIC. NOBODY MEASURES MARGIN.",
        },
        {
          idx: "02",
          tag: "TRACK 02 · OPERATIONS",
          title: "WhatsApp and Excel doing the job of a system",
          body: "Enquiries wait overnight. Quotes are rebuilt by hand after every change. Work stalls between sales and delivery. Every revision costs margin.",
          punch: "THE BUSINESS RUNS ON THE FOUNDER'S MEMORY.",
        },
        {
          idx: "03",
          tag: "TRACK 03 · DATA",
          title: "Decisions made blind",
          body: "Cost per message looks good. Cost per paying client is unknown. Nobody can say what a project actually earned.",
          punch: "THE REPORT ARRIVES WEEKS AFTER THE MONEY LEFT.",
        },
      ],
      cta: "See how the three connect",
    },
    tracks: {
      eyebrow: "CORE SERVICES",
      title: "One sequence. Start with the diagnosis.",
      sub: "Every engagement begins by measuring where you leak. Then we build only the tracks you need, under one WIZNUX invoice.",
      step00: {
        eyebrow: "STEP 00 · ENTRY",
        title: "4-Pillar Business Audit",
        body: "Before we propose anything we measure, and the measurement ends in one number: what the leaks cost you a month, with the arithmetic behind it. The scope is written against that number.",
        checks: [
          { idx: "01", text: "45-minute audit with both founders" },
          { idx: "02", text: "10 async pre-checks" },
          { idx: "03", text: "25 live operating checks" },
          { idx: "04", text: "2-page Cash Leak Scorecard and roadmap" },
        ],
        cta: "Book the 45-minute audit",
      },
      items: [
        {
          num: 1 as const,
          code: "TRACK 01",
          stage: "ATTRACT AND CONVERT",
          lead: "Nux · Growth & Brand",
          title: "Growth, Brand and Demand",
          summary: "Turn ad spend and positioning into conversations with serious buyers.",
          bullets: [
            "Offer and business-development strategy",
            "Brand identity and B2B company profiles",
            "Websites built to convert",
            "Bilingual video and content",
            "Social and paid media",
            "Search, answer and AI-engine visibility (SEO, GEO, AEO)",
          ],
          cta: "Scope Track 01",
        },
        {
          num: 2 as const,
          code: "TRACK 02",
          stage: "CAPTURE AND OPERATE",
          lead: "Wiz · Systems & Data",
          title: "Systems, Automation and Operations",
          summary: "Close the gap between an enquiry arriving, an accurate quote going out, and cash coming in.",
          bullets: [
            "WhatsApp and CRM lead-capture automation",
            "Sales pipeline and follow-up workflows",
            "Process and handoff procedures (SOPs)",
            "Quote-to-delivery redesign",
            "Custom operational software",
          ],
          cta: "Scope Track 02",
        },
        {
          num: 3 as const,
          code: "TRACK 03",
          stage: "MEASURE AND SCALE",
          lead: "Wiz · Systems & Data",
          title: "Data, Attribution and Owner Visibility",
          summary: "See your true cost per qualified lead, each rep's results, and live margin in one view.",
          bullets: [
            "GA4 and GTM conversion tracking",
            "Server-side Meta CAPI attribution",
            "True cost per qualified lead (CPQL)",
            "Per-rep sales scorecards",
            "Power BI and Looker owner dashboards",
          ],
          cta: "Scope Track 03",
        },
      ],
    },
    pulse: {
      eyebrow: "30-SECOND LEAK CHECK",
      title: "Where Is Revenue Leaking Right Now?",
      sub: "Toggle every symptom you recognize from your week. Your selection attaches straight to your brief with nothing stored on this site.",
      selectHint: "Select every symptom that sounds like your week.",
      reset: "Reset",
      countLabel: "SYMPTOMS NAMED",
      notChecked: "NOT CHECKED",
      trackOf: "/ 4",
      countOf: "/ 12",
      msgNone: "Select any symptoms you recognize from your week. We will attach them to your brief.",
      msgGrowth: "Start with offer positioning and conversion paths. Better follow-up cannot fix a weak offer.",
      msgOps: "Start with operations and capture. Scaling ads into a leaking inbox burns spend.",
      msgData: "Start with number visibility. Scaling without knowing which campaigns bring profit is guesswork.",
      msgMixed: "Leaks span connected tracks. Step 00 isolates which one to fix first.",
      recPrefix: "Recommended start:",
      cta: "Attach Selection to Brief",
      note: "Attaches your selected symptoms to the brief below. Nothing is sent or stored until you press Send.",
      groups: [
        {
          track: 1,
          label: "TRACK 01 · GROWTH",
          items: [
            { id: "generic_ads" as LeakId, text: "Ads blending in with every competitor" },
            { id: "landing_friction" as LeakId, text: "Slow or confusing pages losing ready buyers" },
            { id: "junk_leads" as LeakId, text: "High volume of price-shoppers wasting rep time" },
            { id: "no_repeat" as LeakId, text: "No structured repeat, upsell, or referral system" },
          ],
        },
        {
          track: 2,
          label: "TRACK 02 · OPERATIONS",
          items: [
            { id: "wa_replies" as LeakId, text: "Slow daytime or missed after-hours WhatsApp replies" },
            { id: "inbox_followup" as LeakId, text: "Shared inbox chaos with no follow-up discipline" },
            { id: "excel_quoting" as LeakId, text: "Manual Excel quoting causing errors & delays" },
            { id: "broken_handoffs" as LeakId, text: "Broken handoffs between sales & delivery teams" },
          ],
        },
        {
          track: 3,
          label: "TRACK 03 · VISIBILITY",
          items: [
            { id: "ad_to_revenue" as LeakId, text: "Can't tell which ads bring real paying clients" },
            { id: "cheap_messages" as LeakId, text: "Paying for cheap messages that rarely close" },
            { id: "blind_profit" as LeakId, text: "No live view of true net profit per project or order" },
            { id: "manual_reports" as LeakId, text: "Chasing reports across scattered files & team memory" },
          ],
        },
      ],
    },
    sectors: {
      eyebrow: "SECTORS WE DIAGNOSE",
      title: "Where These Leaks Show Up Across MENA.",
      sub: "Same 4-pillar diagnosis, different operational leak. Here is what we uncover and fix most often.",
      leakLbl: "LEAKS WE FIND",
      fixLbl: "THE WIZNUX FIX",
      cta: "Scope Your Sector",
      items: [
        {
          idx: "01",
          name: "Medical clinics",
          leaks: ["After-hours enquiry drop-off", "Reception bottlenecks", "No line from ad to attended visit"],
          fix: "Automated first response, one owner for the booking path, and attribution from campaign to attended visit.",
        },
        {
          idx: "02",
          name: "Contracting and interior design",
          leaks: ["Quotes rebuilt by hand", "Margin lost after the quote is signed", "Handoffs between sales and site"],
          fix: "One quoting system, a margin floor at approval, and a signed handoff before work starts.",
        },
        {
          idx: "03",
          name: "Furniture and kitchens",
          leaks: ["More WhatsApp enquiries than anyone can answer", "Measurements and revisions lost in chat", "No tracking from deposit to delivery"],
          fix: "Every enquiry captured with an owner, revisions kept on one record, and deposit to delivery tracked in one place.",
        },
        {
          idx: "04",
          name: "Travel and tourism",
          leaks: ["Enquiries spread across channels", "Follow-up left to memory", "No live view of bookings per campaign"],
          fix: "One demand ledger across channels, follow-up that does not depend on memory, and bookings read against the campaign that produced them.",
        },
        {
          idx: "05",
          name: "Fitness and nutrition",
          leaks: ["Trial enquiries that never convert", "Renewals nobody chases", "No view of revenue per member"],
          fix: "A trial path with an owner and a response time, renewals chased by the system, and revenue per member on one page.",
        },
      ],
    },
    how: {
      title: "One sequence. Five steps. It starts with a number.",
      sub: "Every engagement starts by putting a number on the leak. Nothing is built until the number justifies it, and everything after the teardown is paid before work starts.",
      steps: [
        {
          tag: "STEP 0 · TEARDOWN",
          title: "The free teardown",
          body: "Send one URL. We read the page the way a first-time visitor does, and send back what it leaks and what we would fix first. Free, three minutes of our time, no call.",
          cta: "Send one URL",
        },
        {
          tag: "STEP 1 · AUDIT",
          title: "The 45-minute audit, 7,500 EGP",
          body: "Both founders, 35 checks across demand, response, operations and data, and one number at the end: what the leaks cost you a month, and the arithmetic behind it. 7,500 EGP, credited in full against a sprint booked within 14 days.",
        },
        {
          tag: "STEP 2 · SPRINT",
          title: "The sprint, 25,000 to 35,000 EGP",
          body: "The first leak, fixed and running, in ten working days. We fix the first leak the audit ranked, hand it over working, and wire the monthly scorecard that proves it moved.",
        },
        {
          tag: "STEP 3 · BUILD",
          title: "The rest, one track at a time",
          body: "Only the tracks the number justifies: growth and demand, systems and operations, data and attribution. Scoped after the audit, never before.",
        },
        {
          tag: "STEP 4 · MONTHLY",
          title: "The monthly number",
          body: "One monthly line keeps it running and puts one page of numbers in front of you on the first business day.",
        },
      ],
    },
    founders: {
      eyebrow: "DIRECT FOUNDER EXECUTION",
      title: "Two founders. No juniors, no handoffs.",
      sub: "You work directly with both founders across growth, operations, and data. Every brief is read by the people who do the work, under one unified invoice.",
      wiz: {
        badge: "Systems & Data",
        archetype: "FOUNDER",
        name: "Wiz",
        role: "Systems, operations and data",
        track: "TRACK 02 & 03 LEAD",
        bio: "Enterprise workforce-management discipline applied to owner-run businesses: process engineering, WhatsApp and CRM automation, server-side attribution, and executive BI that holds up to an audit.",
        pills: [
          "Enterprise WFM discipline",
          "Process engineering",
          "WhatsApp & CRM automation",
          "Executive BI dashboards",
        ],
      },
      nux: {
        badge: "Growth & Brand",
        archetype: "FOUNDER",
        name: "Nux",
        role: "Growth, brand and demand",
        track: "TRACK 01 LEAD",
        bio: "Marketing and business-development strategist. Commercial positioning, bilingual video, and demand systems built for serious buyers.",
        pills: [
          "5 MENA markets",
          "Bilingual video",
          "B2B commercial positioning",
        ],
      },
    },
    intake: {
      eyebrow: "START YOUR BRIEF",
      title: "Ready to see where your business is losing cash?",
      sub: "Two minutes now can save a lot of spending in the dark. Every brief goes straight to the founders who will do the work.",
      talkTitle: "Prefer to reach out directly?",
      talkBody: "Message the founders on WhatsApp or Email, or call us directly.",
      waBtn: "WhatsApp",
      emailBtn: "Email",
      callBtn: "Call",
      stepTag: "STEP 01 OF 01 · EXECUTIVE BRIEF",
      disclosure: "This prepares a ready-to-send message for WhatsApp or Email. Press Send there. Nothing is stored on this site.",
      nameLbl: "Full Name",
      namePh: "Your full name",
      companyLbl: "Company / Brand Name",
      companyPh: "Company or brand",
      marketLbl: "Primary Market",
      marketPh: "Select a market",
      markets: ["Egypt", "Saudi Arabia / UAE / GCC", "Jordan / Regional"],
      waLbl: "WhatsApp Number",
      siteLbl: "Website",
      sitePh: "yourdomain.com",
      modeLbl: "How would you like to start?",
      auditTitle: "Business audit",
      auditBadge: "RECOMMENDED",
      auditSub: "We measure the leaks first, then write the scope.",
      directTitle: "Specific service",
      directBadge: "FAST-TRACK",
      directSub: "You know the deliverable. Tell us which.",
      teardownTitle: "Free teardown",
      teardownBadge: "STEP 0",
      teardownSub: "It is free. A founder reads it, not a template. It is not a proposal, and no price comes with it. What comes after it does have a price: the 45-minute audit is 7,500 EGP, credited in full against a sprint booked within 14 days.",
      delivLbl: "Select the deliverables you need",
      delivHint: "Select all that apply.",
      pulseAttached: "Leak check attached:",
      submit: "Prepare Brief to Send",
      submittedTitle: "Your brief is ready.",
      submittedBody: "Choose WhatsApp or Email below and press Send to deliver your brief to the founders, or call us directly.",
      openWa: "Send Brief via WhatsApp",
      privacy: "Your brief stays with the founders. No lists, no resale.",
      replyTime: "We answer within four working hours, Sunday to Thursday, 9am to 6pm Cairo. Anything that arrives outside those hours is answered the next working morning.",
      policy: "Every proposal is scoped after diagnosis. Two entry prices are fixed and published: the audit at 7,500 EGP, credited in full against a sprint booked within 14 days, and the sprint at 25,000 to 35,000 EGP. Everything after that is scoped from what the audit found. One WIZNUX invoice. Work in the GCC is quoted here in Egyptian pounds and invoiced in local currency at the rate on the day the proposal is dated.",
    },
    footer: {
      desc: "Service-first growth, operations, and data partner for owner-run businesses across MENA. One diagnosis, one scope, one invoice.",
      sectionsTitle: "Sections",
      sectorsLink: "Sectors",
      contactTitle: "Contact",
      markets: "Egypt · Saudi Arabia · UAE · Kuwait · Oman · Jordan",
      copyright: "© 2026 WIZNUX Business Solutions. All rights reserved.",
    },
    palette: {
      title: "Search WIZNUX",
      placeholder: "Search WIZNUX sections, actions, or switch language...",
      empty: "No matching command.",
      esc: "ESC",
    },
  },
  ar: {
    brandSub: "حلول الأعمال",
    nav: [
      { id: "problem", label: "المشكلة" },
      { id: "tracks", label: "المسارات الثلاثة" },
      { id: "pulse", label: "فحص التسرب" },
      { id: "how", label: "كيف نعمل" },
      { id: "founders", label: "المؤسسان" },
    ],
    bookAudit: "احجز جلسة الـ45 دقيقة",
    hero: {
      eyebrow: "النمو والعمليات والبيانات للشركات التي يديرها أصحابها",
      h1Line1: "وكالات التسويق تبيع النقرات. المبرمجون يبيعون الكود.",
      h1Line2: "ولا أحد يحمي هامش ربحك.",
      sub: "استفسارات WhatsApp تضيع. عروض أسعار تعاد كتابتها يدويًا على Excel. تقارير تصل بعد أن يكون المال قد خرج. تضع WIZNUX رقمًا لما تكلفك إياه هذه التسريبات شهريًا، ثم تعالج فقط ما يبرره الرقم.",
      ctaPrimary: "احصل على التشخيص المجاني",
      ctaSecondary: "احجز جلسة الـ45 دقيقة",
      replyTime: "نرد خلال أربع ساعات عمل، من الأحد إلى الخميس، من 9 صباحاً إلى 6 مساءً بتوقيت القاهرة. وما يصل خارج هذه الساعات نرد عليه في صباح يوم العمل التالي.",
      icp: "للشركات التي تجاوزت مرحلة WhatsApp و Excel، ولا تحتمل بطء وتعقيد الأنظمة الضخمة.",
      icpGeo: "في مصر والخليج والأردن.",
      services: [
        "التشخيص الرباعي للأعمال",
        "استراتيجية العرض وتطوير الأعمال",
        "هوية العلامة وملفات B2B",
        "مواقع مبنية للتحويل",
        "محتوى وفيديو بلغتين",
        "الإعلانات المدفوعة والسوشيال",
        "أتمتة WhatsApp و CRM",
        "مسار المبيعات والمتابعة",
        "تحسين العمليات وإجراءات SOPs",
        "أنظمة التسعير للتسليم",
        "برمجيات تشغيل مخصصة",
        "تتبع GA4 و GTM",
        "إسناد Meta CAPI من الخادم",
        "قياس تكلفة العميل والهامش",
        "بطاقات أداء المناديب",
        "لوحات Power BI و Looker",
      ],
      kpis: [
        { val: "45", unit: "دقيقة", desc: "جلسة تشخيص مع المؤسسين" },
        { val: "35", unit: "فحصاً", desc: "10 مسبقة و25 مباشرة" },
        { val: "02", unit: "صفحتان", desc: "بطاقة تسرب الإيراد" },
        { val: "01", unit: "فاتورة", desc: "شريك واحد، نطاق واحد" },
      ],
      readDiag: "اقرأ التشخيص",
    },
    problem: {
      eyebrow: "المشكلة التي نحلها",
      title: "ثلاثة أنظمة تتعطل بصمت.",
      sub: "تتعطل داخل أغلب الشركات التي يديرها أصحابها، ولكل منها مورد مختلف يحاسبك شهرياً ولا يرى ما يفعله الآخران.",
      cards: [
        {
          idx: "01",
          tag: "المسار 01 · الاكتساب",
          title: "تسويق لا يتحول إلى مبيعات",
          body: "تدفع مقابل الزيارات فتصل إلى صفحة بطيئة، وعرض عام، ومسار مليء بالاحتكاك. يرتفع الإنفاق، ولا ترتفع المحادثات الجادة.",
          punch: "تشتري الزيارات، ولا أحد يقيس الهامش.",
        },
        {
          idx: "02",
          tag: "المسار 02 · التشغيل",
          title: "WhatsApp و Excel يؤديان عمل نظام كامل",
          body: "استفسارات تنتظر حتى الصباح. عروض أسعار تعاد كتابتها يدوياً مع كل تعديل. وعمل يتعثر بين المبيعات والتنفيذ. كل تعديل يأكل من الهامش.",
          punch: "الشركة تعمل بذاكرة المؤسس.",
        },
        {
          idx: "03",
          tag: "المسار 03 · البيانات",
          title: "قرارات بلا رؤية",
          body: "تكلفة الرسالة تبدو جيدة، لكن تكلفة العميل الذي يدفع فعلياً مجهولة. ولا أحد يعرف بدقة كم ربح كل مشروع.",
          punch: "التقرير يصل بعد أسابيع من خروج المال.",
        },
      ],
      cta: "شاهد كيف تترابط الثلاثة",
    },
    tracks: {
      eyebrow: "الخدمات الأساسية",
      title: "تسلسل واحد. نبدأ بالتشخيص.",
      sub: "كل تعاون يبدأ بقياس مواضع التسرب. بعدها نبني المسارات التي تحتاجها فقط، تحت فاتورة WIZNUX واحدة.",
      step00: {
        eyebrow: "الخطوة 00 · البداية",
        title: "التشخيص الرباعي للأعمال",
        body: "قبل أن نقترح أي شيء نقيس، وينتهي القياس برقم واحد: كم تكلفك التسريبات شهريًا، مع الحساب الذي وراءه. ويُكتب النطاق على أساس هذا الرقم.",
        checks: [
          { idx: "01", text: "جلسة تشخيص من 45 دقيقة مع المؤسسين" },
          { idx: "02", text: "10 فحوصات مسبقة غير متزامنة" },
          { idx: "03", text: "25 فحصاً تشغيلياً مباشراً" },
          { idx: "04", text: "بطاقة تسرب الإيراد من صفحتين وخارطة طريق" },
        ],
        cta: "احجز جلسة الـ45 دقيقة",
      },
      items: [
        {
          num: 1 as const,
          code: "المسار 01",
          stage: "جذب وتحويل",
          lead: "Nux · النمو والهوية",
          title: "النمو والهوية وبناء الطلب",
          summary: "نحول الإنفاق الإعلاني والتموضع إلى محادثات مع مشترين جادين.",
          bullets: [
            "استراتيجية العرض وتطوير الأعمال",
            "هوية العلامة وملفات الشركات B2B",
            "مواقع مبنية لتحقيق التحويل",
            "محتوى وفيديو بلغتين",
            "السوشيال ميديا والإعلانات المدفوعة",
            "الظهور في البحث والإجابات ومحركات الذكاء الاصطناعي (SEO, GEO, AEO)",
          ],
          cta: "حدد نطاق المسار 01",
        },
        {
          num: 2 as const,
          code: "المسار 02",
          stage: "التقاط وتشغيل",
          lead: "Wiz · الأنظمة والبيانات",
          title: "الأنظمة والأتمتة والتشغيل",
          summary: "نسد الفجوة بين وصول الاستفسار وخروج عرض سعر دقيق وتحصيل المال.",
          bullets: [
            "أتمتة التقاط العملاء والرد عليهم عبر WhatsApp و CRM",
            "مسار المبيعات وسير المتابعة الآلي",
            "تحسين العمليات وإجراءات التسليم (SOPs)",
            "إعادة تصميم المسار من التسعير إلى التسليم",
            "برمجيات تشغيل مخصصة",
          ],
          cta: "حدد نطاق المسار 02",
        },
        {
          num: 3 as const,
          code: "المسار 03",
          stage: "قياس وتوسع",
          lead: "Wiz · الأنظمة والبيانات",
          title: "البيانات والتتبع ورؤية المالك",
          summary: "ترى تكلفة العميل المؤهل الحقيقية، ونتائج كل مندوب، وهامشك الحالي في شاشة واحدة.",
          bullets: [
            "تتبع التحويلات عبر GA4 و GTM",
            "إسناد Meta CAPI من جهة الخادم",
            "التكلفة الحقيقية للعميل المؤهل (CPQL)",
            "بطاقات أداء لكل مندوب مبيعات",
            "لوحات تحكم تنفيذية عبر Power BI و Looker",
          ],
          cta: "حدد نطاق المسار 03",
        },
      ],
    },
    pulse: {
      eyebrow: "فحص التسرب في 30 ثانية",
      title: "أين يتسرب الإيراد الآن؟",
      sub: "اختر كل عرض تلمسه في أسبوعك. يُرفق اختيارك بملخصك مباشرة، ولا يُحفظ شيء على هذا الموقع.",
      selectHint: "اختر كل عرض يشبه أسبوع عملك.",
      reset: "إعادة ضبط",
      countLabel: "أعراض محددة",
      notChecked: "لم يُفحص",
      trackOf: "من 4",
      countOf: "من 12",
      msgNone: "اختر أي أعراض تلمسها في أسبوع عملك، وسنرفقها بملخصك تلقائياً.",
      msgGrowth: "ابدأ بالتموضع ومسار التحويل أولاً. أفضل نظام متابعة لا يعوض عرضاً ضعيفاً.",
      msgOps: "ابدأ بالتشغيل والاستقبال أولاً. زيادة الإعلانات على مسار متسرب تحرق الميزانية.",
      msgData: "ابدأ بوضوح الأرقام أولاً. التوسع دون معرفة الحملات التي تحقق ربحاً فعلياً هو مخاطرة عمياء.",
      msgMixed: "التسرب يمتد عبر عدة مسارات مترابطة. الخطوة 00 تحدد أين نبدأ أولاً.",
      recPrefix: "نقطة البداية الموصى بها:",
      cta: "أرفق اختيارك بالملخص",
      note: "تُرفق أعراضك المختارة بالملخص أدناه. لا يُرسل أو يُحفظ شيء قبل أن تضغط إرسال بنفسك.",
      groups: [
        {
          track: 1,
          label: "المسار 01 · النمو والطلب",
          items: [
            { id: "generic_ads" as LeakId, text: "إعلاناتك تشبه المنافسين ولا تميّز عرضك" },
            { id: "landing_friction" as LeakId, text: "صفحات بطيئة أو معقّدة تضيّع العملاء الجاهزين" },
            { id: "junk_leads" as LeakId, text: "رسائل كثيرة غير جادة تستهلك وقت فريق المبيعات" },
            { id: "no_repeat" as LeakId, text: "لا يوجد نظام واضح لإعادة الشراء أو الترشيحات" },
          ],
        },
        {
          track: 2,
          label: "المسار 02 · التشغيل والأنظمة",
          items: [
            { id: "wa_replies" as LeakId, text: "بطء الرد نهاراً أو ضياع رسائل WhatsApp ليلاً" },
            { id: "inbox_followup" as LeakId, text: "فوضى رسائل مشتركة وغياب المتابعة المنتظمة للعملاء" },
            { id: "excel_quoting" as LeakId, text: "تسعير يدوي على Excel يسبب أخطاء وتأخيراً" },
            { id: "broken_handoffs" as LeakId, text: "تسليم غير منضبط بين المبيعات والتنفيذ يعيد العمل" },
          ],
        },
        {
          track: 3,
          label: "المسار 03 · الرؤية والأرقام",
          items: [
            { id: "ad_to_revenue" as LeakId, text: "لا تعرف بدقة أي إعلان يجلب عملاء فعليين يدفعون" },
            { id: "cheap_messages" as LeakId, text: "تدفع مقابل رسائل رخيصة لكنها نادراً ما تتحول لمبيعات" },
            { id: "blind_profit" as LeakId, text: "لا توجد رؤية لحظية لصافي الربح الحقيقي لكل عميل أو مشروع" },
            { id: "manual_reports" as LeakId, text: "تجميع التقارير يدوياً من ملفات متفرقة وذاكرة الفريق" },
          ],
        },
      ],
    },
    sectors: {
      eyebrow: "القطاعات التي نشخصها",
      title: "أين تظهر هذه التسريبات في أسواق المنطقة.",
      sub: "التشخيص الرباعي واحد، والتسريب يختلف باختلاف القطاع. إليك أكثر ما نكشفه ونعالجه.",
      leakLbl: "التسربات التي نجدها",
      fixLbl: "حل WIZNUX",
      cta: "حدّد نطاق قطاعك",
      items: [
        {
          idx: "01",
          name: "العيادات والمراكز الطبية",
          leaks: ["تسرّب الاستفسارات بعد ساعات العمل", "اختناق الاستقبال", "لا خط يربط الإعلان بالزيارة الفعلية"],
          fix: "استجابة أولى مؤتمتة، ومالك واحد لمسار الحجز، وربط من الحملة حتى الزيارة الفعلية.",
        },
        {
          idx: "02",
          name: "المقاولات والتصميم الداخلي",
          leaks: ["عروض أسعار تعاد كتابتها يدويًا", "هامش يُفقد بعد توقيع العرض", "تسليم غير موثّق بين المبيعات والموقع"],
          fix: "منظومة تسعير واحدة، وحد أدنى للهامش عند الاعتماد، وتسليم موقّع قبل بدء التنفيذ.",
        },
        {
          idx: "03",
          name: "الأثاث والمطابخ",
          leaks: ["استفسارات WhatsApp أكثر مما يستطيع أحد الرد عليه", "مقاسات وتعديلات تضيع في المحادثات", "لا تتبع من العربون حتى التسليم"],
          fix: "كل استفسار يُلتقط وله مالك، والتعديلات على سجل واحد، والعربون حتى التسليم متتبع في مكان واحد.",
        },
        {
          idx: "04",
          name: "السفر والسياحة",
          leaks: ["استفسارات موزعة على قنوات", "متابعة متروكة للذاكرة", "لا رؤية حية للحجوزات لكل حملة"],
          fix: "سجل طلب واحد عبر القنوات، ومتابعة لا تعتمد على الذاكرة، وحجوزات تُقرأ مقابل الحملة التي أنتجتها.",
        },
        {
          idx: "05",
          name: "اللياقة والتغذية",
          leaks: ["استفسارات تجربة لا تتحول", "تجديدات لا يتابعها أحد", "لا رؤية للإيراد لكل مشترك"],
          fix: "مسار تجربة له مالك ووقت استجابة، وتجديدات يتابعها النظام، وإيراد لكل مشترك في صفحة واحدة.",
        },
      ],
    },
    how: {
      title: "تسلسل واحد. خمس خطوات. يبدأ برقم.",
      sub: "كل تعاون يبدأ بوضع رقم على التسريب. لا نبني شيئًا قبل أن يبرر الرقم ذلك، وكل ما يأتي بعد التشخيص المجاني يُدفع قبل بدء العمل.",
      steps: [
        {
          tag: "الخطوة 0",
          title: "تشخيص مجاني لصفحة واحدة",
          body: "أرسل رابطًا واحدًا. نقرأ الصفحة كما يراها زائر لأول مرة، ونعيد إليك ما يتسرّب منها وما نصلحه أولًا. مجانًا، وثلاث دقائق من وقتنا، وبلا مكالمة.",
          cta: "أرسل رابطًا واحدًا",
        },
        {
          tag: "الخطوة 1",
          title: "جلسة الـ45 دقيقة، 7,500 جنيه مصري",
          body: "المؤسسان معًا، 35 فحصًا عبر الطلب والاستجابة والتشغيل والبيانات، ورقم واحد في النهاية: كم تكلفك التسريبات شهريًا، والحساب الذي وراءه. 7,500 جنيه مصري، تُخصم بالكامل من سبرنت تحجزه خلال 14 يومًا.",
        },
        {
          tag: "الخطوة 2",
          title: "السبرنت، من 25,000 إلى 35,000 جنيه مصري",
          body: "أول تسريب، نصلحه ونشغّله خلال عشرة أيام عمل. نصلح أول تسريب رتّبه التشخيص، ونسلّمه يعمل، ونربط بطاقة الأرقام الشهرية التي تثبت أنه تحرّك.",
        },
        {
          tag: "الخطوة 3",
          title: "الباقي، مسار واحد في كل مرة",
          body: "فقط المسارات التي يبررها الرقم: النمو والطلب، الأنظمة والتشغيل، البيانات والإسناد. يُحدد نطاقها بعد التشخيص، لا قبله.",
        },
        {
          tag: "الخطوة 4",
          title: "الرقم الشهري",
          body: "سطر شهري واحد يُبقي المنظومة تعمل، ويضع أمامك صفحة أرقام في أول يوم عمل من كل شهر.",
        },
      ],
    },
    founders: {
      eyebrow: "تنفيذ مباشر من المؤسسين",
      title: "مؤسسان. بلا مبتدئين وبلا حلقات وسيطة.",
      sub: "تعمل معنا مباشرة عبر النمو والتشغيل والبيانات. كل ملخص يقرؤه من سينفذ العمل بنفسه، وتحت فاتورة واحدة.",
      wiz: {
        badge: "الأنظمة والبيانات",
        archetype: "مؤسس شريك",
        name: "Wiz",
        role: "الأنظمة والعمليات والبيانات",
        track: "قائد المسارين 02 و 03",
        bio: "انضباط إدارة القوى العاملة المؤسسية مطبّق على الشركات التي يديرها أصحابها: هندسة العمليات، وأتمتة WhatsApp و CRM، والإسناد من جهة الخادم، ولوحات BI تنفيذية تصمد أمام التدقيق.",
        pills: [
          "صرامة Enterprise WFM",
          "هندسة العمليات",
          "أتمتة WhatsApp و CRM",
          "لوحات BI تنفيذية",
        ],
      },
      nux: {
        badge: "النمو والهوية",
        archetype: "مؤسس شريك",
        name: "Nux",
        role: "النمو والهوية وبناء الطلب",
        track: "قائد المسار 01",
        bio: "استراتيجية تسويق وتطوير أعمال. تموضع تجاري، وفيديو بلغتين، وأنظمة طلب مبنية لصناع القرار.",
        pills: [
          "5 أسواق في المنطقة",
          "فيديو بلغتين",
          "تموضع تجاري B2B",
        ],
      },
    },
    intake: {
      eyebrow: "ابدأ ملخصك",
      title: "جاهز لترى أين تفقد شركتك سيولتها؟",
      sub: "دقيقتان الآن قد توفران الكثير من الإنفاق في الظلام. كل ملخص يصل مباشرة إلى المؤسسين اللذين سينفذان العمل.",
      talkTitle: "تفضل التواصل مباشرة؟",
      talkBody: "تواصل مع المؤسسين عبر WhatsApp أو البريد الإلكتروني، أو اتصل بنا مباشرة.",
      waBtn: "واتساب",
      emailBtn: "إيميل",
      callBtn: "اتصال",
      stepTag: "الخطوة 01 من 01 · ملخص تنفيذي",
      disclosure: "يجهّز النموذج رسالة جاهزة للإرسال عبر WhatsApp أو البريد الإلكتروني. اضغط إرسال هناك. لا يُحفظ شيء على هذا الموقع.",
      nameLbl: "الاسم الكامل",
      namePh: "اكتب اسمك الكامل",
      companyLbl: "اسم الشركة / العلامة التجارية",
      companyPh: "اسم الشركة أو العلامة",
      marketLbl: "السوق الرئيسي",
      marketPh: "اختر السوق",
      markets: ["مصر", "السعودية / الإمارات / الخليج", "الأردن / إقليمي"],
      waLbl: "رقم الواتساب (WhatsApp)",
      siteLbl: "الموقع الإلكتروني",
      sitePh: "yourdomain.com",
      modeLbl: "كيف تفضّل أن تبدأ؟",
      auditTitle: "تشخيص الأعمال",
      auditBadge: "موصى به",
      auditSub: "نقيس التسرب أولاً، ثم نكتب النطاق بناءً على الأدلة.",
      directTitle: "خدمة محددة",
      directBadge: "مسار سريع",
      directSub: "تعرف المخرج المطلوب. أخبرنا به.",
      teardownTitle: "تشخيص مجاني",
      teardownBadge: "الخطوة 0",
      teardownSub: "الفحص مجاني. يقرأه أحد المؤسسين، لا قالب جاهز. وهو ليس عرضًا، ولا يأتي معه أي تسعير. أما ما يأتي بعده فله سعر: جلسة الـ45 دقيقة بـ 7,500 جنيه مصري، تُخصم بالكامل من سبرنت تحجزه خلال 14 يومًا.",
      delivLbl: "حدّد المخرجات التي تحتاجها",
      delivHint: "اختر كل ما ينطبق.",
      pulseAttached: "فحص التسرب المرفق:",
      submit: "تجهيز الملخص للإرسال",
      submittedTitle: "ملخصك جاهز.",
      submittedBody: "اختر WhatsApp أو البريد الإلكتروني أدناه واضغط إرسال ليصل ملخصك إلى المؤسسين، أو اتصل بنا مباشرة.",
      openWa: "إرسال الملخص عبر WhatsApp",
      privacy: "ملخصك يبقى مع المؤسسين. لا قوائم بريدية ولا إعادة بيع.",
      replyTime: "نرد خلال أربع ساعات عمل، من الأحد إلى الخميس، من 9 صباحاً إلى 6 مساءً بتوقيت القاهرة. وما يصل خارج هذه الساعات نرد عليه في صباح يوم العمل التالي.",
      policy: "كل عرض يُكتب لشركتك بعد التشخيص. سعران معلنان وثابتان للدخول: التشخيص بـ 7,500 جنيه مصري تُخصم بالكامل من سبرنت تحجزه خلال 14 يومًا، والسبرنت من 25,000 إلى 35,000 جنيه مصري. وكل ما بعد ذلك يُحدد نطاقه من نتائج التشخيص. فاتورة WIZNUX واحدة. والعمل في الخليج يُعرض هنا بالجنيه المصري ويُفوتر بالعملة المحلية بسعر يوم تاريخ العرض.",
    },
    footer: {
      desc: "شريك يبدأ بالخدمة في النمو والتشغيل والبيانات للشركات التي يديرها أصحابها في المنطقة. تشخيص واحد، نطاق واحد، فاتورة واحدة.",
      sectionsTitle: "الأقسام",
      sectorsLink: "القطاعات",
      contactTitle: "تواصل",
      markets: "مصر · السعودية · الإمارات · الكويت · عُمان · الأردن",
      copyright: "© 2026 WIZNUX لحلول الأعمال. جميع الحقوق محفوظة.",
    },
    palette: {
      title: "ابحث في WIZNUX",
      placeholder: "ابحث في أقسام WIZNUX أو بدّل اللغة...",
      empty: "لا توجد نتائج مطابقة.",
      esc: "ESC",
    },
  },
} as const;

function renderFormattedText(text: string) {
  // Longest / multi-word phrases first: "Power BI" must win over a bare "BI",
  // and Arabic-joined pairs stay whole so bidi never splits them
  // (which flipped "Power BI" into "BI Power" in /ar).
  const regex =
    /(\(CPQL\)|\(SOPs\)|\(Enterprise WFM\)|WhatsApp و Excel|WhatsApp و CRM|Power BI و Looker|GA4 و GTM|Enterprise WFM|Power BI|Looker|Meta CAPI|CAPI|WhatsApp|GA4|GTM|CRM|CPQL|ROAS|SOPs|B2B|2-page|server-side|54\+|WIZNUX|Wiz|Nux|\bBI\b)/g;
  const parts = text.split(regex);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} dir="ltr" className="inline-block whitespace-nowrap">
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

function renderPulseText(text: string) {
  const parts = text.split(/(WhatsApp|Excel)/g);
  return parts.map((part, i) =>
    part === "WhatsApp" || part === "Excel" ? (
      <span key={i} dir="ltr" className="inline-block whitespace-nowrap">
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export default function WiznuxFlagship({ initialLocale = "en" }: WiznuxFlagshipProps) {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [hoveredTrack, setHoveredTrack] = useState<number | null>(null);

  // Leak check: starts empty, nothing preselected before the visitor clicks
  const [selectedLeaks, setSelectedLeaks] = useState<LeakId[]>(DEFAULT_LEAKS);

  // Conversion Gate: defaults to Full 4-Pillar Business Audit
  const [entryMode, setEntryMode] = useState<"audit" | "direct" | "teardown">("audit");
  const [selectedDeliverables, setSelectedDeliverables] = useState<string[]>([]);
  const [attachedPulse, setAttachedPulse] = useState<string[]>([]);
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [market, setMarket] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [site, setSite] = useState("");
  const [submittedLinks, setSubmittedLinks] = useState<{ wa: string; email: string } | null>(null);

  const isAr = locale === "ar";
  const t = COPY[locale];
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  // The route owns the locale: back/forward and direct links re-sync the copy
  useEffect(() => {
    setLocale(initialLocale);
  }, [initialLocale]);

  // Sync HTML dir/lang + localStorage
  useEffect(() => {
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem("wiznux_locale", locale);
    } catch {
      // ignore storage errors
    }
  }, [locale, isAr]);

  // 60fps Scroll Progress Hairline
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollPct(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // 60fps Pointer-Tracking Sheen Glow
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let pending: { el: HTMLElement; x: number; y: number } | null = null;
    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest(".wz-sheen-dark, .wz-sheen-light") as HTMLElement | null;
      if (!card) return;
      pending = { el: card, x: e.clientX, y: e.clientY };
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!pending) return;
        const rect = pending.el.getBoundingClientRect();
        pending.el.style.setProperty("--mx", `${pending.x - rect.left}px`);
        pending.el.style.setProperty("--my", `${pending.y - rect.top}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Cmd+K / Ctrl+K Command Palette Shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const switchLocale = (next: Locale) => {
    if (next === locale) return;
    setMobileMenuOpen(false);
    setCmdOpen(false);
    setLocale(next);
    try {
      window.localStorage.setItem("wiznux_locale", next);
    } catch {
      // ignore
    }
    const hash = typeof window === "undefined" ? "" : window.location.hash;
    router.push(`/${next}${hash}`, { scroll: false });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setCmdOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const goToIntake = (mode: "audit" | "direct", trackNum?: number) => {
    setEntryMode(mode);
    setSubmittedLinks(null);
    if (mode === "direct" && trackNum) {
      const ids = DELIVERABLES[locale].filter((d) => d.track === trackNum).map((d) => d.id);
      setSelectedDeliverables(ids);
    }
    scrollToSection("intake");
  };

  const toggleLeak = (id: LeakId) => {
    setSelectedLeaks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleDeliverable = (id: string) => {
    setSelectedDeliverables((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Leak check: factual counts only, no health score or grade
  const leakCount = selectedLeaks.length;

  const trackScores = t.pulse.groups.map((group) => {
    const count = group.items.filter((item) => selectedLeaks.includes(item.id)).length;
    return { track: group.track, count };
  });

  const trackNames: Record<number, string> = isAr
    ? { 1: "المسار 01 (النمو)", 2: "المسار 02 (التشغيل)", 3: "المسار 03 (الرؤية)" }
    : { 1: "Track 01 (Growth)", 2: "Track 02 (Operations)", 3: "Track 03 (Visibility)" };

  const recommendedSequence =
    trackScores
      .filter((track) => track.count > 0)
      .sort((a, b) => b.count - a.count || a.track - b.track)
      .map((track) => trackNames[track.track])
      .join(" → ");

  const diagnosis = (() => {
    if (leakCount === 0) return t.pulse.msgNone;
    const maxCount = Math.max(...trackScores.map((track) => track.count));
    const leaders = trackScores.filter((track) => track.count === maxCount);
    if (leaders.length !== 1) return t.pulse.msgMixed;
    if (leaders[0].track === 1) return t.pulse.msgGrowth;
    if (leaders[0].track === 2) return t.pulse.msgOps;
    return t.pulse.msgData;
  })();

  const sendPulseToIntake = () => {
    const allItems: { id: LeakId; text: string }[] = [];
    for (const group of t.pulse.groups) allItems.push(...group.items);
    const texts = allItems.filter((item) => selectedLeaks.includes(item.id)).map((i) => i.text);
    setAttachedPulse(texts);
    setEntryMode("audit");
    scrollToSection("intake");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenDeliverables = DELIVERABLES[locale]
      .filter((d) => selectedDeliverables.includes(d.id))
      .map((d) => d.label);

    const lines = [
      `WIZNUX Executive Brief (${locale.toUpperCase()})`,
      `Name: ${fullName || "-"}`,
      `Company: ${company || "-"}`,
      `Market: ${market || "-"}`,
      `WhatsApp: ${whatsapp || "-"}`,
      `Website: ${site || "-"}`,
      `Path: ${
        entryMode === "audit"
          ? "Business audit"
          : entryMode === "direct"
            ? "Specific service"
            : isAr
              ? "تشخيص مجاني"
              : "Free teardown"
      }`,
      chosenDeliverables.length > 0 ? `Deliverables: ${chosenDeliverables.join(", ")}` : "",
      attachedPulse.length > 0
        ? `Leak check (${attachedPulse.length} of 12): ${attachedPulse.join(" | ")}`
        : "",
    ].filter(Boolean);

    const body = lines.join("\n");
    const subject = `WIZNUX Executive Brief | ${company || fullName || "New Inquiry"}`;
    setSubmittedLinks({
      wa: `https://wa.me/201119854494?text=${encodeURIComponent(body)}`,
      email: `mailto:hello@wiznux.xyz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    });
  };

  const cmdActions = useMemo(() => {
    const base = [
      ...t.nav.map((n) => ({
        label: n.label,
        hint: `#${n.id}`,
        run: () => scrollToSection(n.id),
      })),
      {
        label: t.footer.sectorsLink,
        hint: "#sectors",
        run: () => scrollToSection("sectors"),
      },
      {
        label: t.hero.ctaPrimary,
        hint: "Step 0",
        run: () => {
          setCmdOpen(false);
          router.push(`/${locale}/audit`);
        },
      },
      {
        label: t.hero.ctaSecondary,
        hint: "#intake",
        run: () => goToIntake("audit"),
      },
      {
        label: isAr ? "Switch to English (EN)" : "التبديل إلى العربية (AR)",
        hint: isAr ? "EN" : "عربي",
        run: () => {
          setCmdOpen(false);
          switchLocale(isAr ? "en" : "ar");
        },
      },
      {
        label: t.intake.waBtn,
        hint: "WhatsApp",
        run: () => {
          setCmdOpen(false);
          window.open("https://wa.me/201119854494", "_blank", "noopener,noreferrer");
        },
      },
    ];
    if (!cmdQuery.trim()) return base;
    const q = cmdQuery.toLowerCase();
    return base.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [t, cmdQuery, isAr, locale, router]);

  // SVG Ring Math (radius = 42 -> circumference = 263.89). Arc fills as symptoms are named.
  const ringCircumference = 2 * Math.PI * 42;
  const ringOffset = ringCircumference * (1 - leakCount / 12);

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen bg-[#09090B] text-white selection:bg-white selection:text-[#09090B]"
    >
      {/* FROZEN TOPBAR (FIXED) + 2PX SCROLL PROGRESS */}
      <header className="fixed print:static top-0 inset-x-0 z-50 h-16 bg-[#09090B] border-b border-zinc-800/90 break-inside-avoid">
        <div
          className="absolute top-0 start-0 h-[2px] bg-white z-[60] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Lockup: WIZNUX on top, BUSINESS SOLUTIONS / حلول الأعمال underneath (no duplicate WIZNUX) */}
          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="flex items-center gap-3 text-start group focus:outline-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/White Version symbol.png"
              alt="WIZNUX"
              className="h-7 md:h-8 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="flex flex-col leading-none">
              <span
                dir="ltr"
                className="font-bold text-sm sm:text-base tracking-[0.14em] text-white"
              >
                WIZNUX
              </span>
              <span className="text-[11px] text-zinc-300 uppercase tracking-[0.16em] mt-1 whitespace-nowrap">
                {t.brandSub}
              </span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm text-zinc-200">
            {t.nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="whitespace-nowrap hover:text-white transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Command Palette"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-zinc-700 bg-zinc-900 text-xs text-zinc-200 hover:border-zinc-500 hover:text-white transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span dir="ltr" className="wz-ltr-mono text-[11px]">
                ⌘K
              </span>
            </button>

            <div className="inline-flex items-center rounded-md border border-zinc-700 bg-zinc-900 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => switchLocale("en")}
                className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                  locale === "en" ? "bg-white text-[#09090B] font-semibold" : "text-zinc-300 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => switchLocale("ar")}
                className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                  locale === "ar" ? "bg-white text-[#09090B] font-semibold" : "text-zinc-300 hover:text-white"
                }`}
              >
                عربي
              </button>
            </div>

            <button
              type="button"
              onClick={() => goToIntake("audit")}
              className="hidden sm:inline-flex items-center whitespace-nowrap px-4 py-2 rounded-md bg-white text-[#09090B] text-xs font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              {t.bookAudit}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-md border border-zinc-800 text-zinc-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#09090B] border-b border-zinc-800 px-6 py-4 space-y-3">
            {t.nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-start py-1.5 text-sm text-zinc-200 hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <Link
              href={`/${locale}/audit`}
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center mt-2 py-2.5 rounded-md bg-white text-[#09090B] text-sm font-semibold"
            >
              {t.hero.ctaPrimary}
            </Link>
          </div>
        )}
      </header>

      <main className="pt-16">
        {/* SECTION 01 // OBSIDIAN HERO WITH UNCLIPPED HEADLINE-ALIGNED LOGO SHADOW */}
        <section
          id="top"
          className="relative wz-obsidian-grid border-b border-zinc-800/80 overflow-hidden"
        >
          {/* Mobile-only ambient logo shadow floating behind the Hero headline */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/White Version symbol.png"
            alt=""
            aria-hidden="true"
            className="lg:hidden wz-hero-watermark-mobile absolute top-14 inset-x-0 mx-auto w-[76vw] max-w-[300px] h-auto object-contain opacity-[0.09] z-0 pointer-events-none select-none"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 pt-14 pb-12 lg:pt-20 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
              <div className="lg:col-span-7 relative z-10">
                <div className="inline-flex items-center gap-2.5 text-xs text-zinc-400 uppercase tracking-[0.16em] mb-6">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span>{t.hero.eyebrow}</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white">
                  <span className="block">{t.hero.h1Line1}</span>
                  <span className="block text-zinc-200 mt-1.5">{t.hero.h1Line2}</span>
                </h1>

                <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                  {renderFormattedText(t.hero.sub)}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={`/${locale}/audit`}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 transition-all cursor-pointer"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <DirArrow className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => goToIntake("audit")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-zinc-700 bg-[#141418] text-white text-sm font-medium hover:border-white transition-all cursor-pointer"
                  >
                    <span>{t.hero.ctaSecondary}</span>
                  </button>
                </div>

                <p className="mt-3 max-w-2xl text-xs text-zinc-400 leading-relaxed tracking-wide">
                  {t.hero.replyTime}
                </p>

                <div className="mt-4 max-w-2xl">
                  <p className="text-xs sm:text-sm text-zinc-100 font-medium leading-relaxed">
                    {renderFormattedText(t.hero.icp)}
                  </p>
                  {t.hero.icpGeo ? (
                    <p className="text-xs text-zinc-400 mt-1 tracking-wide">{t.hero.icpGeo}</p>
                  ) : null}
                </div>
              </div>

              {/* Desktop logo stage — fills the open space beside the headline */}
              <div className="hidden lg:flex lg:col-span-5 items-center justify-center relative min-h-[320px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/White Version symbol.png"
                  alt=""
                  aria-hidden="true"
                  className="wz-hero-watermark w-[340px] xl:w-[420px] max-w-full h-auto object-contain opacity-[0.13] pointer-events-none select-none"
                />
              </div>
            </div>

            {/* Services Marquee Strip */}
            <div className="mt-12 border-y border-zinc-800/90 py-3 overflow-hidden">
              <div className="wz-marquee-track gap-8 text-xs text-zinc-400 uppercase tracking-[0.18em]">
                {[
                  ...t.hero.services,
                  ...t.hero.services,
                  ...t.hero.services,
                  ...t.hero.services,
                ].map((s, idx) => (
                  <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                    <span className="whitespace-nowrap">{renderFormattedText(s)}</span>
                    <span className="text-zinc-700">/</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Locked 4-Column Architectural KPI Strip */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 border border-zinc-800 bg-[#111114] divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-zinc-800">
              {t.hero.kpis.map((kpi, i) => (
                <div key={i} className="p-5 sm:p-6">
                  <div className="flex items-baseline gap-2">
                    <span dir="ltr" className="wz-ltr-mono text-2xl sm:text-3xl font-bold text-white">
                      {kpi.val}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
                      {kpi.unit}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-400">{kpi.desc}</p>
                </div>
              ))}
            </div>

            {/* Read Diagnosis */}
            <div className="mt-6 flex flex-wrap items-center justify-end gap-4 text-xs text-zinc-400">
              <button
                type="button"
                onClick={() => scrollToSection("problem")}
                className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                <span>{t.hero.readDiag}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 02 // THE PROBLEM WE SOLVE (OBSIDIAN) */}
        <section
          id="problem"
          className="scroll-mt-20 bg-[#09090B] border-b border-zinc-800/80 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.16em] text-zinc-400 mb-3">
                {t.problem.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                {t.problem.title}
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">{t.problem.sub}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.problem.cards.map((card) => (
                <article
                  key={card.idx}
                  className="wz-sheen-dark rounded-lg border border-zinc-800 hover:border-zinc-500 bg-[#141418] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span dir="ltr" className="wz-ltr-mono text-xs text-zinc-400">
                        {card.idx}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.12em] text-zinc-400 border border-zinc-800 px-2.5 py-0.5 rounded">
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {renderFormattedText(card.title)}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {renderFormattedText(card.body)}
                    </p>
                  </div>
                  <div className="relative z-10 mt-6 pt-4 border-t border-zinc-800">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-200">
                      {card.punch}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => scrollToSection("tracks")}
                className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-white transition-colors cursor-pointer"
              >
                <span>{t.problem.cta}</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 03 // CORE SERVICES — HIGH-CONTRAST ELEVATED OBSIDIAN 3-TRACK PIPELINE */}
        <section
          id="tracks"
          className="scroll-mt-20 wz-obsidian-grid border-b border-zinc-800/80 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.16em] text-zinc-300 mb-3">
                {t.tracks.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white opacity-100 leading-tight">
                {t.tracks.title}
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">{t.tracks.sub}</p>
            </div>

            {/* Tier 1: Elevated Step 00 Entry Banner */}
            <div className="mt-10 wz-sheen-dark rounded-lg border border-zinc-700/90 border-t-zinc-500/80 bg-[#141418] p-6 sm:p-8">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 mb-3">
                    <span className="w-1.5 h-1.5 bg-white inline-block" />
                    {t.tracks.step00.eyebrow}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {t.tracks.step00.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {t.tracks.step00.body}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 border border-zinc-700/80 bg-[#09090B] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-zinc-800">
                    {t.tracks.step00.checks.map((c, idx) => (
                      <div
                        key={c.idx}
                        className={`p-4 ${idx >= 2 ? "sm:border-t sm:border-zinc-800" : ""}`}
                      >
                        <div dir="ltr" className="wz-ltr-mono text-[11px] text-zinc-400">
                          {c.idx}
                        </div>
                        <div className="mt-1 text-sm font-medium text-white">{c.text}</div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => goToIntake("audit")}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    <span>{t.tracks.step00.cta}</span>
                    <DirArrow className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Animated SVG Signal Conduit Connecting Step 00 -> Track 01 / 02 / 03 */}
            <div className="hidden lg:block w-full h-16 relative" aria-hidden="true">
              <svg viewBox="0 0 1200 64" fill="none" className="w-full h-full">
                {/* Base visible conduits */}
                <path
                  d="M600 0 V24 H200 V64"
                  stroke={hoveredTrack === (isAr ? 3 : 1) ? "#FFFFFF" : "rgba(255,255,255,0.24)"}
                  strokeWidth={hoveredTrack === (isAr ? 3 : 1) ? "2" : "1.5"}
                />
                <path
                  d="M600 0 V64"
                  stroke={hoveredTrack === 2 ? "#FFFFFF" : "rgba(255,255,255,0.24)"}
                  strokeWidth={hoveredTrack === 2 ? "2" : "1.5"}
                />
                <path
                  d="M600 0 V24 H1000 V64"
                  stroke={hoveredTrack === (isAr ? 1 : 3) ? "#FFFFFF" : "rgba(255,255,255,0.24)"}
                  strokeWidth={hoveredTrack === (isAr ? 1 : 3) ? "2" : "1.5"}
                />
                {/* Crisp Animated White Signal Pulses */}
                <path
                  d="M600 0 V24 H200 V64"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="wz-signal-pulse"
                />
                <path
                  d="M600 0 V64"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="wz-signal-pulse wz-signal-pulse-delay-1"
                />
                <path
                  d="M600 0 V24 H1000 V64"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="wz-signal-pulse wz-signal-pulse-delay-2"
                />
              </svg>
            </div>

            {/* Tier 2: 3 Always-Visible Elevated Track Columns */}
            <div className="mt-6 lg:mt-0 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {t.tracks.items.map((trk) => (
                <article
                  key={trk.num}
                  onMouseEnter={() => setHoveredTrack(trk.num)}
                  onMouseLeave={() => setHoveredTrack(null)}
                  className="wz-sheen-dark rounded-lg border border-zinc-700/80 border-t-zinc-500/80 hover:border-zinc-400 bg-[#141418] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-zinc-800">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                        {trk.code}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.1em] px-2.5 py-0.5 rounded border border-zinc-700 text-zinc-200 bg-[#09090B]">
                        {trk.stage}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-zinc-400">{renderFormattedText(trk.lead)}</p>
                    <h3 className="mt-1.5 text-xl font-bold text-white">{trk.title}</h3>
                    <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">{trk.summary}</p>

                    <ul className="mt-6 space-y-3">
                      {trk.bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />
                          <span>{renderFormattedText(b)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-8 pt-5 border-t border-zinc-800">
                    <button
                      type="button"
                      onClick={() => goToIntake("direct", trk.num)}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-md border border-zinc-700 bg-[#09090B] text-white text-sm font-medium hover:bg-white hover:text-[#09090B] hover:border-white transition-all cursor-pointer"
                    >
                      <span>{trk.cta}</span>
                      <DirArrow className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 04 // PAPER WHITE CONTRAST BAND: 30-SECOND LEAK PULSE + 5-SECTOR BENTO */}
        <section
          id="pulse"
          className="scroll-mt-20 bg-white text-[#09090B] border-b border-zinc-200 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            {/* Part A: Full-Width 3-Card Leak Pulse + Docked Obsidian Telemetry */}
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.16em] text-zinc-500 mb-3">
                {t.pulse.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#09090B] leading-tight">
                {t.pulse.title}
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed">{t.pulse.sub}</p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-zinc-200">
              <span className="text-sm font-semibold text-[#09090B]">{t.pulse.selectHint}</span>
              <button
                type="button"
                onClick={() => setSelectedLeaks([])}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-[#09090B] transition-colors cursor-pointer self-start sm:self-auto min-h-[44px] sm:min-h-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.pulse.reset}</span>
              </button>
            </div>

            {/* Tier 1: 3 dedicated track cards, 4 pinpoints each */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {t.pulse.groups.map((grp) => {
                const trackCount = trackScores.find((score) => score.track === grp.track)?.count ?? 0;
                const leaking = trackCount > 0;
                return (
                  <div
                    key={grp.track}
                    className={`rounded-xl border transition-all duration-300 bg-white overflow-hidden ${
                      leaking ? "border-[#09090B] shadow-sm" : "border-zinc-200"
                    }`}
                  >
                    <div className="p-5 border-b border-zinc-100 bg-[#FAFAFA]">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                          {grp.label}
                        </p>
                        <span
                          dir={isAr ? "rtl" : "ltr"}
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                            isAr ? "" : "wz-ltr-mono"
                          } ${leaking ? "bg-[#09090B] text-white" : "bg-zinc-100 text-zinc-600"}`}
                        >
                          {trackCount} {t.pulse.trackOf}
                        </span>
                      </div>
                      <div className="mt-3 h-[3px] w-full rounded-full bg-zinc-200 overflow-hidden">
                        <div
                          className="h-full bg-[#09090B] transition-all duration-500 ease-out"
                          style={{ width: `${(trackCount / 4) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="p-3 space-y-2">
                      {grp.items.map((item) => {
                        const active = selectedLeaks.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleLeak(item.id)}
                            className={`w-full text-start p-3 rounded-lg border text-sm leading-snug flex items-start gap-2.5 transition-all cursor-pointer ${
                              active
                                ? "bg-[#09090B] text-white border-[#09090B]"
                                : "bg-white text-[#09090B] border-zinc-200 hover:border-[#09090B]"
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded border shrink-0 mt-0.5 flex items-center justify-center ${
                                active
                                  ? "bg-white border-white text-[#09090B]"
                                  : "border-zinc-300 bg-white"
                              }`}
                            >
                              {active && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span>{renderPulseText(item.text)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tier 2: Docked obsidian operating telemetry bar */}
            <div className="mt-5 rounded-xl bg-[#09090B] text-white p-6 sm:p-7 border border-zinc-800">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-3 flex items-center gap-5">
                  <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle
                        cx="60"
                        cy="60"
                        r="42"
                        fill="none"
                        stroke="#27272A"
                        strokeWidth="8"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="42"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="transition-all duration-500 ease-out"
                      />
                    </svg>
                    <span
                      dir={isAr ? "rtl" : "ltr"}
                      className={`absolute inset-0 flex items-center justify-center text-base font-bold text-white ${
                        isAr ? "" : "wz-ltr-mono"
                      }`}
                    >
                      {isAr ? (
                        <span className="inline-flex items-center gap-1">
                          <span>{leakCount}</span>
                          <span>{t.pulse.countOf}</span>
                        </span>
                      ) : (
                        <span>
                          {leakCount} {t.pulse.countOf}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                      {t.pulse.countLabel}
                    </span>
                    {leakCount === 0 && (
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 rounded border border-zinc-700 bg-[#141418] text-white">
                        {t.pulse.notChecked}
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-1.5">
                  <p className="text-sm text-zinc-200 leading-relaxed">{diagnosis}</p>
                  {leakCount > 0 && (
                    <p className="text-xs text-zinc-400">
                      <span>{t.pulse.recPrefix} </span>
                      <span className="text-white font-medium">{recommendedSequence}</span>
                    </p>
                  )}
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={sendPulseToIntake}
                    className="inline-flex items-center justify-center gap-2 bg-white text-[#09090B] hover:bg-zinc-200 font-semibold px-5 py-3 rounded-md text-sm transition-colors cursor-pointer"
                  >
                    <span>{t.pulse.cta}</span>
                    <DirArrow className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-zinc-400 lg:text-end leading-relaxed max-w-[22rem]">
                    {t.pulse.note}
                  </p>
                </div>
              </div>
            </div>

            {/* Part B: 5-Sector Bento Grid (3 + 2 on Desktop) */}
            <div id="sectors" className="scroll-mt-24 mt-20">
              <div className="max-w-3xl">
                <p className="text-xs uppercase tracking-[0.16em] text-zinc-500 mb-3">
                  {t.sectors.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#09090B] leading-tight">
                  {t.sectors.title}
                </h2>
                <p className="mt-3 text-base text-zinc-600 leading-relaxed">{t.sectors.sub}</p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
                {t.sectors.items.map((sec, idx) => (
                  <article
                    key={sec.idx}
                    className={`wz-sheen-light rounded-lg border border-zinc-200 hover:border-[#09090B] bg-white p-6 flex flex-col justify-between ${
                      idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span dir="ltr" className="wz-ltr-mono text-xs text-zinc-600">
                          {sec.idx}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#09090B]">{sec.name}</h3>

                      <div className="mt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-600 mb-2">
                          {t.sectors.leakLbl}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {sec.leaks.map((lk, li) => (
                            <span
                              key={li}
                              className="text-xs px-2.5 py-1 rounded border border-zinc-200 bg-[#FAFAFA] text-zinc-700"
                            >
                              {renderFormattedText(lk)}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-zinc-100">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-600 mb-1.5">
                          {t.sectors.fixLbl}
                        </p>
                        <p className="text-sm text-zinc-700 leading-relaxed">
                          {renderFormattedText(sec.fix)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => goToIntake("audit")}
                      className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090B] hover:opacity-75 transition-opacity cursor-pointer"
                    >
                      <span>{t.sectors.cta}</span>
                      <DirArrow className="w-3.5 h-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05 // THE ENGAGEMENT SEQUENCE (FIVE STEPS ON OBSIDIAN, STEP 0 FREE → /audit) */}
        <section
          id="how"
          className="scroll-mt-20 bg-[#09090B] border-b border-zinc-800/80 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                {t.how.title}
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">{t.how.sub}</p>
            </div>

            <ol className="mt-12 border-t border-zinc-800">
              {t.how.steps.map((step) => (
                <li
                  key={step.tag}
                  className="grid grid-cols-1 gap-3 border-b border-zinc-800 py-8 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-10 sm:py-9"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    {step.tag}
                  </p>
                  <div className="max-w-3xl">
                    <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                      {renderFormattedText(step.body)}
                    </p>
                    {"cta" in step && (
                      <Link
                        href={`/${locale}/audit`}
                        className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] transition-colors"
                      >
                        <span>{step.cta}</span>
                        <DirArrow className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SECTION 06 // DUAL-FOUNDER AUTHORITY (BOTH CARDS OBSIDIAN: WIZ = WOLF, NUX = BUTTERFLY) */}
        <section
          id="founders"
          className="scroll-mt-20 wz-obsidian-grid border-b border-zinc-800/80 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.16em] text-zinc-400 mb-3">
                {t.founders.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                {t.founders.title}
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                {renderFormattedText(t.founders.sub)}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[t.founders.wiz, t.founders.nux].map((f) => (
                <article
                  key={f.name}
                  className="wz-sheen-dark rounded-xl border border-zinc-800 hover:border-zinc-500 bg-[#141418] p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 pb-5 border-b border-zinc-800">
                      <span className="inline-flex items-center px-3 py-1 rounded bg-[#09090B] border border-zinc-700 text-xs font-bold text-white">
                        {f.badge}
                      </span>
                      <span className="text-xs uppercase tracking-[0.12em] text-zinc-400">
                        {f.track}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white">{f.name}</h3>
                        <p className="text-sm text-zinc-400 mt-0.5">{f.role}</p>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded border border-zinc-700 text-zinc-200">
                        {f.archetype}
                      </span>
                    </div>

                    <p className="mt-5 text-sm text-zinc-300 leading-relaxed">
                      {renderFormattedText(f.bio)}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-5 border-t border-zinc-800 flex flex-wrap gap-2">
                    {f.pills.map((pill, pi) => (
                      <span
                        key={pi}
                        className="text-xs px-3 py-1.5 rounded border border-zinc-800 bg-[#09090B] text-zinc-200"
                      >
                        {renderFormattedText(pill)}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 07 // EXECUTIVE CONVERSION GATE (CRISP PAPER WHITE) */}
        <section
          id="intake"
          className="scroll-mt-20 bg-white text-[#09090B] border-b border-zinc-200 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-zinc-500 mb-3">
                  {t.intake.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#09090B] leading-tight">
                  {t.intake.title}
                </h2>
                <p className="mt-4 text-base text-zinc-600 leading-relaxed">{t.intake.sub}</p>
              </div>

              {/* Single Direct WhatsApp Card */}
              <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-6 space-y-3">
                <h3 className="text-sm font-bold text-[#09090B]">{t.intake.talkTitle}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{t.intake.talkBody}</p>
                <div className="pt-2 space-y-2">
                  <div className="grid grid-cols-3 gap-2">
                    <a
                      href="https://wa.me/201119854494"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors bg-[#09090B] text-white hover:bg-zinc-800"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.intake.waBtn}</span>
                    </a>
                    <a
                      href="mailto:hello@wiznux.xyz?subject=WIZNUX%20Inquiry"
                      className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors border border-zinc-300 bg-white text-[#09090B] hover:border-[#09090B] hover:bg-[#09090B] hover:text-white"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.intake.emailBtn}</span>
                    </a>
                    <a
                      href="tel:+201119854494"
                      className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors border border-zinc-300 bg-white text-[#09090B] hover:border-[#09090B] hover:bg-[#09090B] hover:text-white"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.intake.callBtn}</span>
                    </a>
                  </div>
                </div>
              </div>

              <p className="text-xs text-zinc-500 leading-relaxed border-t border-zinc-200 pt-4">
                {t.intake.policy}
              </p>
              <p className="text-xs text-zinc-500 leading-relaxed mt-2">
                {t.intake.replyTime}
              </p>
            </div>

            {/* Right 7 Cols: Executive Intake Form Card */}
            <div className="lg:col-span-7 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm">
              {/* Header with Real Black Symbol Logo */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-zinc-200">
                <span className="text-xs font-medium text-zinc-500">{t.intake.stepTag}</span>
                <div className="inline-flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/Black Version Symbol.png"
                    alt="WIZNUX"
                    className="h-5 w-auto object-contain"
                  />
                  <span dir="ltr" className="font-bold text-xs tracking-[0.14em] text-[#09090B]">
                    WIZNUX
                  </span>
                </div>
              </div>

              {attachedPulse.length > 0 && (
                <div className="mt-5 p-4 rounded-lg border border-zinc-200 bg-[#FAFAFA] text-xs space-y-1.5">
                  <div className="flex items-center justify-between font-semibold text-[#09090B]">
                    <span>
                      {t.intake.pulseAttached} ({attachedPulse.length} {t.pulse.countOf})
                    </span>
                    <button
                      type="button"
                      onClick={() => setAttachedPulse([])}
                      className="text-zinc-600 hover:text-[#09090B] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-zinc-600 leading-relaxed">{attachedPulse.join(" · ")}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                      {t.intake.nameLbl}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.intake.namePh}
                      className="w-full px-3.5 py-2.5 rounded-md border border-zinc-300 bg-white text-sm text-[#09090B] focus:outline-none focus:border-[#09090B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                      {t.intake.companyLbl}
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.intake.companyPh}
                      className="w-full px-3.5 py-2.5 rounded-md border border-zinc-300 bg-white text-sm text-[#09090B] focus:outline-none focus:border-[#09090B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                      {t.intake.marketLbl}
                    </label>
                    <select
                      required
                      value={market}
                      onChange={(e) => setMarket(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-zinc-300 bg-white text-sm text-[#09090B] focus:outline-none focus:border-[#09090B]"
                    >
                      <option value="">{t.intake.marketPh}</option>
                      {t.intake.markets.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                      {t.intake.waLbl}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+20 100 000 0000"
                      className="w-full px-3.5 py-2.5 rounded-md border border-zinc-300 bg-white text-sm text-[#09090B] focus:outline-none focus:border-[#09090B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                    {t.intake.siteLbl}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={site}
                    onChange={(e) => setSite(e.target.value)}
                    placeholder={t.intake.sitePh}
                    className="w-full px-3.5 py-2.5 rounded-md border border-zinc-300 bg-white text-sm text-[#09090B] focus:outline-none focus:border-[#09090B]"
                  />
                </div>

                {/* Hybrid Mode Toggle */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-2">
                    {t.intake.modeLbl}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setEntryMode("audit")}
                      className={`text-start p-4 rounded-lg border transition-all cursor-pointer ${
                        entryMode === "audit"
                          ? "bg-[#09090B] text-white border-[#09090B]"
                          : "bg-white text-[#09090B] border-zinc-200 hover:border-[#09090B]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{t.intake.auditTitle}</span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                            entryMode === "audit"
                              ? "bg-white text-[#09090B]"
                              : "bg-zinc-100 text-zinc-700"
                          }`}
                        >
                          {t.intake.auditBadge}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          entryMode === "audit" ? "text-zinc-300" : "text-zinc-500"
                        }`}
                      >
                        {t.intake.auditSub}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setEntryMode("direct")}
                      className={`text-start p-4 rounded-lg border transition-all cursor-pointer ${
                        entryMode === "direct"
                          ? "bg-[#09090B] text-white border-[#09090B]"
                          : "bg-white text-[#09090B] border-zinc-200 hover:border-[#09090B]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{t.intake.directTitle}</span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                            entryMode === "direct"
                              ? "bg-white text-[#09090B]"
                              : "bg-zinc-100 text-zinc-700"
                          }`}
                        >
                          {t.intake.directBadge}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          entryMode === "direct" ? "text-zinc-300" : "text-zinc-500"
                        }`}
                      >
                        {t.intake.directSub}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setEntryMode("teardown")}
                      className={`text-start p-4 rounded-lg border transition-all cursor-pointer ${
                        entryMode === "teardown"
                          ? "bg-[#09090B] text-white border-[#09090B]"
                          : "bg-white text-[#09090B] border-zinc-200 hover:border-[#09090B]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{t.intake.teardownTitle}</span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                            entryMode === "teardown"
                              ? "bg-white text-[#09090B]"
                              : "bg-zinc-100 text-zinc-700"
                          }`}
                        >
                          {t.intake.teardownBadge}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          entryMode === "teardown" ? "text-zinc-300" : "text-zinc-500"
                        }`}
                      >
                        {t.intake.teardownSub}
                      </p>
                    </button>
                  </div>
                </div>

                {/* Conditional Deliverable Checklist (Zero Horizontal Overflow) */}
                {entryMode === "direct" && (
                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-zinc-700">
                        {t.intake.delivLbl}
                      </span>
                      <span className="text-xs text-zinc-600">{t.intake.delivHint}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {DELIVERABLES[locale].map((d) => {
                        const checked = selectedDeliverables.includes(d.id);
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => toggleDeliverable(d.id)}
                            className={`min-w-0 w-full text-start p-3 rounded-lg border flex items-start gap-2.5 text-sm leading-snug whitespace-normal break-words transition-all cursor-pointer ${
                              checked
                                ? "bg-[#09090B] text-white border-[#09090B]"
                                : "bg-[#FAFAFA] text-[#09090B] border-zinc-200 hover:border-[#09090B]"
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded border shrink-0 mt-0.5 flex items-center justify-center ${
                                checked
                                  ? "bg-white border-white text-[#09090B]"
                                  : "border-zinc-300 bg-white"
                              }`}
                            >
                              {checked && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className="min-w-0 break-words">
                              {renderFormattedText(d.label)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {submittedLinks ? (
                  <div className="p-5 rounded-lg bg-[#09090B] text-white space-y-3">
                    <h4 className="text-sm font-bold">{t.intake.submittedTitle}</h4>
                    <p className="text-xs text-zinc-300">{t.intake.submittedBody}</p>
                    <div className="grid grid-cols-3 gap-2">
                      <a
                        href={submittedLinks.wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors bg-white text-[#09090B] hover:bg-zinc-200"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.intake.waBtn}</span>
                      </a>
                      <a
                        href={submittedLinks.email}
                        className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors border border-zinc-600 bg-transparent text-white hover:bg-white hover:text-[#09090B] hover:border-white"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.intake.emailBtn}</span>
                      </a>
                      <a
                        href="tel:+201119854494"
                        className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors border border-zinc-600 bg-transparent text-white hover:bg-white hover:text-[#09090B] hover:border-white"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.intake.callBtn}</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#09090B] text-white text-sm font-semibold hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <span>{t.intake.submit}</span>
                    <DirArrow className="w-4 h-4" />
                  </button>
                )}

                <p className="text-xs text-zinc-500 text-center leading-relaxed">{t.intake.disclosure}</p>
                <p className="text-xs text-zinc-500 text-center">{t.intake.privacy}</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* OBSIDIAN FOOTER */}
      <footer className="bg-[#09090B] text-white py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-800">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/White Version symbol.png"
                  alt="WIZNUX"
                  className="h-8 w-auto object-contain"
                />
                <span className="flex flex-col leading-none">
                  <span dir="ltr" className="font-bold text-base tracking-[0.14em] text-white">
                    WIZNUX
                  </span>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-[0.16em] mt-1">
                    {t.brandSub}
                  </span>
                </span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-md">{t.footer.desc}</p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-3">
                {t.footer.sectionsTitle}
              </p>
              {t.nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="block text-sm text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollToSection("sectors")}
                className="block text-sm text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                {t.footer.sectorsLink}
              </button>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-3">
                {t.footer.contactTitle}
              </p>
              <a
                href="https://wa.me/201119854494"
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="block wz-ltr-mono text-sm text-zinc-200 hover:text-white"
              >
                WhatsApp · +20 111 985 4494
              </a>
              <a
                href="mailto:hello@wiznux.xyz"
                dir="ltr"
                className="block wz-ltr-mono text-sm text-zinc-200 hover:text-white"
              >
                hello@wiznux.xyz
              </a>
              <p className="text-xs text-zinc-400 pt-2">{t.footer.markets}</p>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
            <span>{t.footer.copyright}</span>
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => switchLocale("en")}
                className={locale === "en" ? "text-white font-semibold" : "hover:text-white cursor-pointer"}
              >
                EN
              </button>
              <span>|</span>
              <button
                type="button"
                onClick={() => switchLocale("ar")}
                className={locale === "ar" ? "text-white font-semibold" : "hover:text-white cursor-pointer"}
              >
                عربي
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* CMD+K COMMAND PALETTE MODAL */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-zinc-700 bg-[#141418] text-white shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 pt-3 pb-0.5 text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              <h2 className="text-[11px] font-semibold">{t.palette.title}</h2>
            </div>
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800">
              <Command className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                aria-label={t.palette.title}
                placeholder={t.palette.placeholder}
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="text-[11px] wz-ltr-mono px-2 py-0.5 rounded border border-zinc-700 text-zinc-400 hover:text-white"
              >
                {t.palette.esc}
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {cmdActions.length === 0 ? (
                <p className="p-4 text-center text-xs text-zinc-400">{t.palette.empty}</p>
              ) : (
                cmdActions.map((act, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={act.run}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-md text-sm text-zinc-200 hover:bg-white hover:text-[#09090B] transition-colors cursor-pointer"
                  >
                    <span>{act.label}</span>
                    <span dir="ltr" className="wz-ltr-mono text-[11px] opacity-60">
                      {act.hint}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
