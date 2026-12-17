"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import enMessages from "../../messages/en.json";
import arMessages from "../../messages/ar.json";
import { fill } from "@/i18n/messages";
import { LanguageSwitch } from "@/components/wz/LanguageSwitch";
import { WolfEmblem } from "@/components/wz/WolfEmblem";

export type Locale = "en" | "ar";

const LEGAL_UPDATED_AT = "2026-12-17";

const SUMMARY_FORMS: Record<Locale, Record<string, string>> = {
  en: { ...enMessages.intake.errors.summaryFields },
  ar: { ...arMessages.intake.errors.summaryFields },
};

function summarizeFields(locale: Locale, count: number) {
  const forms = SUMMARY_FORMS[locale];
  const rule = new Intl.PluralRules(locale).select(count);
  const exact = ({ 2: forms.two, 3: forms.three, 4: forms.four } as Record<number, string | undefined>)[count];
  const template = exact ?? forms[rule] ?? forms.other;
  const value = new Intl.NumberFormat(locale, { useGrouping: false, numberingSystem: "latn" }).format(count);
  return template.replace("{count}", value);
}

const RLI = "\u2067";
const LRI = "\u2066";
const PDI = "\u2069";
const isolateLtr = (value: string) => `${LRI}${value}${PDI}`;

interface WiznuxFlagshipProps {
  initialLocale?: Locale;
  page?: "home" | "audit" | "teardown" | "notfound" | "privacy" | "terms";
}

type GapId =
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

const DEFAULT_GAPS: GapId[] = [];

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
    teardown: enMessages.teardown,
    brandSub: "BUSINESS SOLUTIONS",
    nav: [
      { id: "problem", label: "The Problem" },
      { id: "tracks", label: "3-Track System" },
      { id: "pulse", label: "Gap Check" },
      { id: "sectors", label: "Sectors" },
      { id: "how", label: "How We Work" },
      { id: "founders", label: "Founders" },
    ],
    bookAudit: "Book the 45-minute audit",
    booking: {
      h1: "Book the 45-minute audit",
    },
    hero: {
      eyebrow: "GROWTH, OPERATIONS AND DATA FOR OWNER-RUN BUSINESSES",
      h1Line1: "Agencies sell clicks. Developers sell code.",
      h1Line2: "Neither owns your margin.",
      sub: "Missed WhatsApp enquiries. Quotes rebuilt by hand in Excel. Reports that arrive after the money has gone. WIZNUX puts a number on what those gaps cost you a month, then fixes only what the number justifies.",
      ctaPrimary: "Get the free teardown",
      ctaSecondary: "Book the 45-minute audit",
      replyTime: "We answer within four working hours, Sunday to Thursday, 9am to 6pm Cairo. Anything that arrives outside those hours is answered the next working morning.",
      icp: "For businesses that outgrew WhatsApp and Excel, and have no patience for slow, complex systems.",
      icpGeo: "In Egypt, the GCC, and Jordan.",
      services: enMessages.hero.services,
      kpis: [
        { val: "45", unit: "MIN", desc: "Audit with both founders" },
        { val: "35", unit: "CHECKS", desc: "10 before the call, 25 with us on the call" },
        { val: "02", unit: "PAGES", desc: "Your gap scorecard" },
        { val: "01", unit: "INVOICE", desc: "One partner, one scope" },
      ],
      readDiag: "See what fails quietly",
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
      title: "One sequence. Start with the free teardown.",
      sub: "Every engagement begins by measuring where the gaps are. Then we build only the tracks you need, under one WIZNUX invoice.",
      step00: {
        eyebrow: "STEP 00 · ENTRY",
        title: "The 45-minute audit",
        body: "Before we propose anything we measure, and the measurement ends in one number: what the gaps cost you a month, with the arithmetic behind it. The scope is written against that number.",
        checks: [
          { idx: "01", text: "45-minute audit with both founders" },
          { idx: "02", text: "10 checks before the call" },
          { idx: "03", text: "25 checks with us on the call" },
          { idx: "04", text: "2-page Cash Gap Scorecard and roadmap" },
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
          cta: enMessages.tracks.items[0].scope,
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
          cta: enMessages.tracks.items[1].scope,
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
          cta: enMessages.tracks.items[2].scope,
        },
      ],
    },
    pulse: {
      eyebrow: "30-SECOND GAP CHECK",
      title: "Where Are the Gaps in Your Revenue Right Now?",
      sub: "Toggle every symptom you recognize from your week. Your selection attaches straight to your brief with nothing stored on this site.",
      selectHint: "Select every symptom that sounds like your week.",
      reset: "Reset",
      countLabel: enMessages.pulse.selectedLabel,
      trackOf: "/ 4",
      countOf: enMessages.pulse.ringUnit,
      msgNone: "Select any symptoms you recognize from your week. We will attach them to your brief.",
      msgGrowth: "Start with offer positioning and conversion paths. Better follow-up cannot fix a weak offer.",
      msgOps: "Start with operations and capture. Scaling ads into an inbox that loses enquiries burns spend.",
      msgData: "Start with number visibility. Scaling without knowing which campaigns bring profit is guesswork.",
      msgMixed: "Gaps span connected tracks. Step 00 isolates which one to fix first.",
      recPrefix: "Recommended start:",
      groups: [
        {
          track: 1,
          label: "TRACK 01 · GROWTH",
          items: [
            { id: "generic_ads" as GapId, text: "Ads blending in with every competitor" },
            { id: "landing_friction" as GapId, text: "Slow or confusing pages losing ready buyers" },
            { id: "junk_leads" as GapId, text: "High volume of price-shoppers wasting rep time" },
            { id: "no_repeat" as GapId, text: "No structured repeat, upsell, or referral system" },
          ],
        },
        {
          track: 2,
          label: "TRACK 02 · OPERATIONS",
          items: [
            { id: "wa_replies" as GapId, text: "Slow daytime or missed after-hours WhatsApp replies" },
            { id: "inbox_followup" as GapId, text: "Shared inbox chaos with no follow-up discipline" },
            { id: "excel_quoting" as GapId, text: "Manual Excel quoting causing errors & delays" },
            { id: "broken_handoffs" as GapId, text: "Broken handoffs between sales & delivery teams" },
          ],
        },
        {
          track: 3,
          label: "TRACK 03 · VISIBILITY",
          items: [
            { id: "ad_to_revenue" as GapId, text: "Can't tell which ads bring real paying clients" },
            { id: "cheap_messages" as GapId, text: "Paying for cheap messages that rarely close" },
            { id: "blind_profit" as GapId, text: "No live view of true net profit per project or order" },
            { id: "manual_reports" as GapId, text: "Chasing reports across scattered files & team memory" },
          ],
        },
      ],
    },
    sectors: {
      eyebrow: "SECTORS WE DIAGNOSE",
      title: "Five Sectors. One Gap, Five Patterns.",
      sub: "Same measurement, different operational gap. Here is what we uncover and fix most often.",
      gapLbl: "GAPS WE FIND",
      fixLbl: "THE WIZNUX FIX",
      cta: enMessages.sectors.cta,
      items: [
        {
          idx: "01",
          name: "Medical clinics",
          gaps: ["After-hours enquiry drop-off", "Reception bottlenecks", "No line from ad to attended visit"],
          fix: "Automated first response, one owner for the booking path, and attribution from campaign to attended visit.",
        },
        {
          idx: "02",
          name: "Contracting and interior design",
          gaps: ["Quotes rebuilt by hand", "Margin lost after the quote is signed", "Handoffs between sales and site"],
          fix: "One quoting system, a margin floor at approval, and a signed handoff before work starts.",
        },
        {
          idx: "03",
          name: "Furniture and kitchens",
          gaps: ["More WhatsApp enquiries than anyone can answer", "Measurements and revisions lost in chat", "No tracking from deposit to delivery"],
          fix: "Every enquiry captured with an owner, revisions kept on one record, and deposit to delivery tracked in one place.",
        },
        {
          idx: "04",
          name: "Travel and tourism",
          gaps: ["Enquiries spread across channels", "Follow-up left to memory", "No live view of bookings per campaign"],
          fix: "One demand ledger across channels, follow-up that does not depend on memory, and bookings read against the campaign that produced them.",
        },
        {
          idx: "05",
          name: "Fitness and nutrition",
          gaps: ["Trial enquiries that never convert", "Renewals nobody chases", "No view of revenue per member"],
          fix: "A trial path with an owner and a response time, renewals chased by the system, and revenue per member on one page.",
        },
      ],
    },
    how: {
      title: "One sequence. Five steps. It starts with the teardown.",
      sub: "Every engagement starts by putting a number on the gap. Nothing is built until the number justifies it, and everything after the teardown is paid before work starts.",
      steps: [
        {
          tag: "STEP 0 · TEARDOWN",
          title: "The free teardown",
          body: "Send your site address. We read the page the way a first-time visitor does, and send back what it is missing and what we would fix first. Free, three minutes of our time, no call.",
          cta: enMessages.how.step0Cta,
        },
        {
          tag: "STEP 1 · AUDIT",
          title: "The 45-minute audit",
          body: "Both founders, 35 checks across demand, response, operations and data, and one number at the end: what the gaps cost you a month, and the arithmetic behind it. The audit and the sprint are quoted in the proposal.",
        },
        {
          tag: "STEP 2 · SPRINT",
          title: "The sprint, priced from what the audit found",
          body: "The first gap, fixed and running, in ten working days. We fix the first gap the audit ranked, hand it over working, and wire the monthly scorecard that proves it moved.",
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
        bio: enMessages.founders.wiz.bio,
        pills: [...enMessages.founders.wiz.pills],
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
      stepTag: enMessages.intake.step,
      disclosure: "This prepares a ready-to-send message for WhatsApp or Email. Press Send there. Nothing is stored on this site.",
      nameLbl: "Full Name",
      namePh: "Your full name",
      companyLbl: "Company / Brand Name",
      companyPh: "Company or brand",
      marketLbl: "Primary Market",
      marketPh: "Select a market",
      markets: ["Egypt", "Saudi Arabia / UAE / GCC", "Jordan / Regional"],
      waLbl: "WhatsApp Number",
      siteLbl: "Your website URL",
      siteLblTeardown: "Your website URL",
      siteErr: enMessages.intake.errors.websiteRequired,
      fieldMsgs: {
        fullName: enMessages.intake.errors.fields.fullName,
        company: enMessages.intake.errors.fields.company,
        market: enMessages.intake.errors.fields.market,
        whatsapp: enMessages.intake.errors.fields.whatsapp,
      },
      sitePh: "yourdomain.com",
      modeLbl: "How would you like to start?",
      auditTitle: "The 45-minute audit",
      auditBadge: "RECOMMENDED",
      auditSub: "We measure the gaps first, then write the scope.",
      directTitle: "Specific service",
      directBadge: "FAST-TRACK",
      directSub: "You know the deliverable. Tell us which.",
      teardownTitle: "The free teardown",
      teardownBadge: "STEP 0",
      teardownSub: enMessages.intake.teardownSub,
      delivLbl: "Select the deliverables you need",
      delivHint: "Select all that apply.",
      pulseAttached: "Gap check attached:",
      submit: enMessages.intake.submit,
      submittedTitle: "Your brief is ready.",
      submittedBody: "Choose WhatsApp or Email below and press Send to deliver your brief to the founders, or call us directly.",
      openWa: "Send Brief via WhatsApp",
      privacy: "Your brief stays with the founders. No lists, no resale.",
      replyTime: "We answer within four working hours, Sunday to Thursday, 9am to 6pm Cairo. Anything that arrives outside those hours is answered the next working morning.",
      policy: "Every proposal is scoped after the 45-minute audit. The 45-minute audit and the sprint are quoted in the proposal. Everything after that is scoped from what the 45-minute audit found. One WIZNUX invoice. Work in the GCC is invoiced in local currency at the rate on the day the proposal is dated.",
    },
    notfound: enMessages.notfound,
    legal: enMessages.legal,
    footer: {
      desc: "Service-first growth, operations, and data partner for owner-run businesses across MENA. One 45-minute audit, one scope, one invoice.",
      sectionsTitle: "Sections",
      contactTitle: "Contact",
      markets: "Egypt, the GCC, and Jordan",
      copyright: "© 2026 WIZNUX Business Solutions. All rights reserved.",
      legalNav: enMessages.foot.legalNav,
      privacy: enMessages.foot.privacy,
      terms: enMessages.foot.terms,
    },
    palette: {
      title: "Search WIZNUX",
      placeholder: "Search WIZNUX sections, actions, or switch language...",
      empty: "No matching command.",
      esc: "ESC",
    },
  },
  ar: {
    teardown: arMessages.teardown,
    brandSub: "حلول الأعمال",
    nav: [
      { id: "problem", label: "المشكلة" },
      { id: "tracks", label: "المسارات الثلاثة" },
      { id: "pulse", label: "فحص الثغرات" },
      { id: "sectors", label: "القطاعات" },
      { id: "how", label: "كيف نعمل" },
      { id: "founders", label: "المؤسسان" },
    ],
    bookAudit: "احجز تدقيق 45 دقيقة",
    booking: {
      h1: "احجز تدقيق 45 دقيقة",
    },
    hero: {
      eyebrow: "النمو والعمليات والبيانات للشركات التي يديرها أصحابها",
      h1Line1: "وكالات التسويق تبيع النقرات. المبرمجون يبيعون الكود.",
      h1Line2: "ولا أحد يحمي هامش ربحك.",
      sub: "استفسارات WhatsApp تضيع. عروض أسعار تعاد كتابتها يدويًا على Excel. تقارير تصل بعد أن يكون المال قد خرج. تضع WIZNUX رقمًا لما تكلفك إياه هذه الثغرات شهريًا، ثم تعالج فقط ما يبرره الرقم.",
      ctaPrimary: "احصل على الفحص المجاني",
      ctaSecondary: "احجز تدقيق 45 دقيقة",
      replyTime: "نرد خلال أربع ساعات عمل، من الأحد إلى الخميس، من 9 صباحًا إلى 6 مساءً بتوقيت القاهرة. وما يصل خارج هذه الساعات نرد عليه في صباح يوم العمل التالي.",
      icp: "للشركات التي تجاوزت مرحلة WhatsApp و Excel، ولا تحتمل بطء وتعقيد الأنظمة الضخمة.",
      icpGeo: "في مصر والخليج والأردن.",
      services: arMessages.hero.services,
      kpis: [
        { val: "45", unit: "دقيقة", desc: "جلسة الـ45 دقيقة مع المؤسسين" },
        { val: "35", unit: "فحصًا", desc: "10 قبل الجلسة و25 معنا في الجلسة" },
        { val: "02", unit: "صفحتان", desc: "بطاقة قياس الثغرات" },
        { val: "01", unit: "فاتورة", desc: "شريك واحد، نطاق واحد" },
      ],
      readDiag: "شاهد ما يتعطل بصمت",
    },
    problem: {
      eyebrow: "المشكلة التي نحلها",
      title: "ثلاثة أنظمة تتعطل بصمت.",
      sub: "تتعطل داخل أغلب الشركات التي يديرها أصحابها، ولكل منها مورد مختلف يحاسبك شهريًا ولا يرى ما يفعله الآخران.",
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
          title: "WhatsApp و Excel يقومان بدور نظام كامل",
          body: "استفسارات تنتظر حتى الصباح. عروض أسعار تعاد كتابتها يدويًا مع كل تعديل. وعمل يتعثر بين المبيعات والتنفيذ. كل تعديل يأكل من الهامش.",
          punch: "الشركة تعمل بذاكرة المؤسس.",
        },
        {
          idx: "03",
          tag: "المسار 03 · البيانات",
          title: "قرارات بلا رؤية",
          body: "تكلفة الرسالة تبدو جيدة، لكن تكلفة العميل الذي يدفع فعليًا مجهولة. ولا أحد يعرف بدقة كم ربح كل مشروع.",
          punch: "التقرير يصل بعد أسابيع من خروج المال.",
        },
      ],
      cta: "شاهد كيف تترابط الثلاثة",
    },
    tracks: {
      eyebrow: "الخدمات الأساسية",
      title: "تسلسل واحد. نبدأ بالفحص المجاني.",
      sub: "كل تعاون يبدأ بقياس مواضع الثغرات. بعدها نبني المسارات التي تحتاجها فقط، تحت فاتورة WIZNUX واحدة.",
      step00: {
        eyebrow: "الخطوة 00 · البداية",
        title: "جلسة الـ45 دقيقة",
        body: "قبل أن نقترح أي شيء نقيس، وينتهي القياس برقم واحد: كم تكلفك الثغرات شهريًا، مع الحساب الكامن وراءه. ويُكتب النطاق على أساس هذا الرقم.",
        checks: [
          { idx: "01", text: "جلسة الـ45 دقيقة مع المؤسسين" },
          { idx: "02", text: "10 فحوصات قبل الجلسة" },
          { idx: "03", text: "25 فحصًا معنا في الجلسة" },
          { idx: "04", text: "بطاقة ثغرات الإيراد من صفحتين وخارطة طريق" },
        ],
        cta: "احجز تدقيق 45 دقيقة",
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
          cta: arMessages.tracks.items[0].scope,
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
          cta: arMessages.tracks.items[1].scope,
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
          cta: arMessages.tracks.items[2].scope,
        },
      ],
    },
    pulse: {
      eyebrow: "فحص الثغرات في 30 ثانية",
      title: "أين ثغرات الإيراد الآن؟",
      sub: "اختر كل عَرَض تلمسه في أسبوعك. يُرفق اختيارك بملخصك مباشرة، ولا يُحفظ شيء على هذا الموقع.",
      selectHint: "اختر كل عَرَض يشبه أسبوع عملك.",
      reset: "إعادة ضبط",
      countLabel: arMessages.pulse.selectedLabel,
      trackOf: "من 4",
      countOf: arMessages.pulse.ringUnit,
      msgNone: "اختر أي أعراض تلمسها في أسبوع عملك، وسنرفقها بملخصك تلقائيًا.",
      msgGrowth: "ابدأ بالتموضع ومسار التحويل أولًا. أفضل نظام متابعة لا يعوض عرضًا ضعيفًا.",
      msgOps: "ابدأ بالتشغيل والاستقبال أولًا. زيادة الإعلانات على مسار تفقد استفساراته تحرق الميزانية.",
      msgData: "ابدأ بوضوح الأرقام أولًا. التوسع دون معرفة الحملات التي تحقق ربحًا فعليًا هو مخاطرة عمياء.",
      msgMixed: "الثغرات تمتد عبر عدة مسارات مترابطة. الخطوة 00 تحدد أين نبدأ أولًا.",
      recPrefix: "نقطة البداية الموصى بها:",
      groups: [
        {
          track: 1,
          label: "المسار 01 · النمو والطلب",
          items: [
            { id: "generic_ads" as GapId, text: "إعلاناتك تشبه المنافسين ولا تميّز عرضك" },
            { id: "landing_friction" as GapId, text: "صفحات بطيئة أو معقّدة تضيّع العملاء الجاهزين" },
            { id: "junk_leads" as GapId, text: "رسائل كثيرة من باحثي سعر تستهلك وقت فريق المبيعات" },
            { id: "no_repeat" as GapId, text: "لا يوجد نظام واضح لإعادة الشراء أو الترشيحات" },
          ],
        },
        {
          track: 2,
          label: "المسار 02 · التشغيل والأنظمة",
          items: [
            { id: "wa_replies" as GapId, text: "بطء الرد نهارًا أو ضياع رسائل WhatsApp ليلًا" },
            { id: "inbox_followup" as GapId, text: "فوضى رسائل مشتركة وغياب المتابعة المنتظمة للعملاء" },
            { id: "excel_quoting" as GapId, text: "تسعير يدوي على Excel يسبب أخطاء وتأخيرًا" },
            { id: "broken_handoffs" as GapId, text: "تسليم غير منضبط بين المبيعات والتنفيذ يعيد العمل" },
          ],
        },
        {
          track: 3,
          label: "المسار 03 · الرؤية والأرقام",
          items: [
            { id: "ad_to_revenue" as GapId, text: "لا تعرف بدقة أي إعلان يجلب عملاء فعليين يدفعون" },
            { id: "cheap_messages" as GapId, text: "تدفع مقابل رسائل رخيصة لكنها نادرًا ما تتحول لمبيعات" },
            { id: "blind_profit" as GapId, text: "لا توجد رؤية لحظية لصافي الربح الحقيقي لكل عميل أو مشروع" },
            { id: "manual_reports" as GapId, text: "تجميع التقارير يدويًا من ملفات متفرقة وذاكرة الفريق" },
          ],
        },
      ],
    },
    sectors: {
      eyebrow: "القطاعات التي نخدمها",
      title: "خمس قطاعات. ثغرة واحدة بخمسة أنماط.",
      sub: "القياس واحد، والثغرة تختلف باختلاف القطاع. إليك أكثر ما نكشفه ونعالجه.",
      gapLbl: "الثغرات التي نجدها",
      fixLbl: "حل WIZNUX",
      cta: arMessages.sectors.cta,
      items: [
        {
          idx: "01",
          name: "العيادات والمراكز الطبية",
          gaps: ["ثغرة الاستفسارات بعد ساعات العمل", "اختناق الاستقبال", "لا خط يربط الإعلان بالزيارة الفعلية"],
          fix: "استجابة أولى مؤتمتة، ومالك واحد لمسار الحجز، وربط من الحملة حتى الزيارة الفعلية.",
        },
        {
          idx: "02",
          name: "المقاولات والتصميم الداخلي",
          gaps: ["عروض أسعار تعاد كتابتها يدويًا", "هامش يُفقد بعد توقيع العرض", "تسليم غير موثّق بين المبيعات والموقع"],
          fix: "منظومة تسعير واحدة، وحد أدنى للهامش عند الاعتماد، وتسليم موقّع قبل بدء التنفيذ.",
        },
        {
          idx: "03",
          name: "الأثاث والمطابخ",
          gaps: ["استفسارات WhatsApp أكثر مما يستطيع أحد الرد عليه", "مقاسات وتعديلات تضيع في المحادثات", "لا يوجد تتبّع من العربون حتى التسليم"],
          fix: "كل استفسار يُلتقط وله مالك، والتعديلات محفوظة على سجل واحد، ويُتتبَّع العربون حتى التسليم في مكان واحد.",
        },
        {
          idx: "04",
          name: "السفر والسياحة",
          gaps: ["استفسارات موزعة على قنوات", "متابعة متروكة للذاكرة", "لا رؤية حية للحجوزات لكل حملة"],
          fix: "سجل طلب واحد عبر القنوات، ومتابعة لا تعتمد على الذاكرة، وحجوزات تُقرأ مقابل الحملة التي أنتجتها.",
        },
        {
          idx: "05",
          name: "اللياقة والتغذية",
          gaps: ["استفسارات التجربة لا تتحول إلى مشتركين", "تجديدات لا يتابعها أحد", "لا رؤية للإيراد لكل مشترك"],
          fix: "مسار التجربة له مالك ووقت استجابة، وتجديدات يتابعها النظام، وإيراد لكل مشترك في صفحة واحدة.",
        },
      ],
    },
    how: {
      title: "تسلسل واحد. خمس خطوات. يبدأ بالفحص المجاني.",
      sub: "كل تعاون يبدأ بوضع رقم على الثغرة. لا نبني شيئًا قبل أن يبرر الرقم ذلك، وكل ما يأتي بعد الفحص المجاني يُدفع قبل بدء العمل.",
      steps: [
        {
          tag: "الخطوة 0",
          title: "الفحص المجاني",
          body: "أرسل رابط موقعك. نقرأ الصفحة كما يراها زائر لأول مرة، ونعيد إليك ما ينقصها وما نصلحه أولًا. مجانًا، وثلاث دقائق من وقتنا، وبلا مكالمة.",
          cta: arMessages.how.step0Cta,
        },
        {
          tag: "الخطوة 1",
          title: "جلسة الـ45 دقيقة",
          body: "المؤسسان معًا، 35 فحصًا عبر الطلب والاستجابة والتشغيل والبيانات، ورقم واحد في النهاية: كم تكلفك الثغرات شهريًا، والحساب الكامن وراءه. وتُحدَّد تكلفة جلسة الـ45 دقيقة والتنفيذ في العرض.",
        },
        {
          tag: "الخطوة 2",
          title: "التنفيذ، وتُحدَّد تكلفته بناءً على نتائج جلسة الـ45 دقيقة",
          body: "أول ثغرة، نصلحها ونشغّلها خلال عشرة أيام عمل. نصلح أول ثغرة رتّبته جلسة الـ45 دقيقة، ونسلّمه يعمل، ونربط بطاقة الأرقام الشهرية التي تثبت أنه تحرّك.",
        },
        {
          tag: "الخطوة 3",
          title: "الباقي، مسار واحد في كل مرة",
          body: "فقط المسارات التي يبررها الرقم: النمو والطلب، الأنظمة والتشغيل، البيانات والإسناد. يُحدد نطاقها بعد جلسة الـ45 دقيقة، لا قبله.",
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
      sub: "تعمل مباشرة مع المؤسسَين عبر النمو والتشغيل والبيانات. كل ملخص يقرؤه من سينفذ العمل بنفسه، وتحت فاتورة واحدة.",
      wiz: {
        badge: "الأنظمة والبيانات",
        archetype: "مؤسس شريك",
        name: "Wiz",
        role: "الأنظمة والعمليات والبيانات",
        track: "قائد المسارين 02 و 03",
        bio: arMessages.founders.wiz.bio,
        pills: [...arMessages.founders.wiz.pills],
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
      eyebrow: arMessages.intake.eyebrow,
      title: "جاهز لترى أين تفقد شركتك سيولتها؟",
      sub: "دقيقتان الآن قد توفران الكثير من الإنفاق في الظلام. كل ملخص يصل مباشرة إلى المؤسسين اللذين سينفذان العمل.",
      talkTitle: "تفضل التواصل مباشرة؟",
      talkBody: "تواصل مع المؤسسين عبر WhatsApp أو البريد الإلكتروني، أو اتصل بنا مباشرة.",
      waBtn: "واتساب",
      emailBtn: "إيميل",
      callBtn: "اتصال",
      stepTag: arMessages.intake.step,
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
      siteLblTeardown: "رابط موقعك",
      siteErr: arMessages.intake.errors.websiteRequired,
      fieldMsgs: {
        fullName: arMessages.intake.errors.fields.fullName,
        company: arMessages.intake.errors.fields.company,
        market: arMessages.intake.errors.fields.market,
        whatsapp: arMessages.intake.errors.fields.whatsapp,
      },
      sitePh: "yourdomain.com",
      modeLbl: "كيف تفضّل أن تبدأ؟",
      auditTitle: "جلسة الـ45 دقيقة",
      auditBadge: "موصى به",
      auditSub: "نقيس الثغرات أولًا، ثم نكتب النطاق بناءً على الأدلة.",
      directTitle: "خدمة محددة",
      directBadge: "مسار سريع",
      directSub: "تعرف المخرج المطلوب. أخبرنا به.",
      teardownTitle: "الفحص المجاني",
      teardownBadge: "الخطوة 0",
      teardownSub: arMessages.intake.teardownSub,
      delivLbl: "حدّد المخرجات التي تحتاجها",
      delivHint: "اختر كل ما ينطبق.",
      pulseAttached: "فحص الثغرات المرفق:",
      submit: arMessages.intake.submit,
      submittedTitle: "ملخصك جاهز.",
      submittedBody: "اختر WhatsApp أو البريد الإلكتروني أدناه واضغط إرسال ليصل ملخصك إلى المؤسسين، أو اتصل بنا مباشرة.",
      openWa: "إرسال الملخص عبر WhatsApp",
      privacy: "لا نشارك ملخصك مع أي جهة، ولا نستخدمه في قوائم تسويقية.",
      replyTime: "نرد خلال أربع ساعات عمل، من الأحد إلى الخميس، من 9 صباحًا إلى 6 مساءً بتوقيت القاهرة. وما يصل خارج هذه الساعات نرد عليه في صباح يوم العمل التالي.",
      policy: "كل عرض يُكتب لشركتك بعد جلسة الـ45 دقيقة. تُحدَّد تكلفة جلسة الـ45 دقيقة والتنفيذ في العرض نفسه. وكل ما بعد ذلك يُحدد نطاقه من نتائج جلسة الـ45 دقيقة. فاتورة WIZNUX واحدة. والعمل في الخليج يُفوتر بالعملة المحلية بسعر يوم تاريخ العرض.",
    },
    notfound: arMessages.notfound,
    legal: arMessages.legal,
    footer: {
      desc: "شريك يضع الخدمة أولًا في النمو والتشغيل والبيانات للشركات التي يديرها أصحابها في المنطقة. جلسة واحدة، نطاق واحد، فاتورة واحدة.",
      sectionsTitle: "الأقسام",
      contactTitle: "تواصل",
      markets: "مصر، والخليج، والأردن",
      copyright: "© 2026 WIZNUX لحلول الأعمال. جميع الحقوق محفوظة.",
      legalNav: arMessages.foot.legalNav,
      privacy: arMessages.foot.privacy,
      terms: arMessages.foot.terms,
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
    /(\(CPQL\)|\(SOPs\)|WhatsApp و Excel|WhatsApp و CRM|Power BI و Looker|GA4 و GTM|Power BI|Looker|Meta CAPI|CAPI|WhatsApp|GA4|GTM|CRM|CPQL|ROAS|SOPs|B2B|2-page|server-side|54\+|WIZNUX|Wiz|Nux|\bBI\b)/g;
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

export default function WiznuxFlagship({ initialLocale = "en", page = "home" }: WiznuxFlagshipProps) {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);
  const [activeSection, setActiveSection] = useState("");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [hoveredTrack, setHoveredTrack] = useState<number | null>(null);

  // Gap check: starts empty, nothing preselected before the visitor clicks
  const [selectedGaps, setSelectedGaps] = useState<GapId[]>(DEFAULT_GAPS);

  // Conversion Gate: defaults to The 45-minute audit
  const [entryMode, setEntryMode] = useState<"audit" | "direct" | "teardown">("audit");
  const [selectedDeliverables, setSelectedDeliverables] = useState<string[]>([]);
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [market, setMarket] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [site, setSite] = useState("");
  const [submittedLinks, setSubmittedLinks] = useState<{ wa: string; email: string } | null>(null);
  type FieldKey = "fullName" | "company" | "market" | "whatsapp" | "site";
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const fieldIds: Record<FieldKey, string> = {
    fullName: "intake-name",
    company: "intake-company",
    market: "intake-market",
    whatsapp: "intake-whatsapp",
    site: "intake-site",
  };
  const requiredOrder: FieldKey[] = ["fullName", "company", "market", "whatsapp", "site"];
  const clearFieldError = (field: FieldKey) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const isAr = locale === "ar";
  const t = COPY[locale];
  const legalUpdated = new Intl.DateTimeFormat(isAr ? "ar-EG" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    numberingSystem: "latn",
    timeZone: "UTC",
  }).format(new Date(`${LEGAL_UPDATED_AT}T00:00:00Z`));
  const renderLegalText = (text: string) => {
    const contactClass =
      "inline-block whitespace-nowrap underline underline-offset-4 decoration-zinc-600 transition-colors hover:text-white hover:decoration-white";
    return text.split(/(\{email\}|\{phone\})/g).map((part, index) => {
      if (part === "{email}") {
        return (
          <a
            key={index}
            href={`mailto:${t.legal.contact.email}`}
            dir="ltr"
            className={contactClass}
          >
            {t.legal.contact.email}
          </a>
        );
      }
      if (part === "{phone}") {
        return (
          <a
            key={index}
            href={`tel:${t.legal.contact.phone.replace(/\s+/g, "")}`}
            dir="ltr"
            className={contactClass}
          >
            {t.legal.contact.phone}
          </a>
        );
      }
      return <React.Fragment key={index}>{renderFormattedText(part)}</React.Fragment>;
    });
  };
  const fieldLabel: Record<FieldKey, string> = {
    fullName: t.intake.nameLbl,
    company: t.intake.companyLbl,
    market: t.intake.marketLbl,
    whatsapp: t.intake.waLbl,
    site: entryMode === "teardown" ? t.intake.siteLblTeardown : t.intake.siteLbl,
  };
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  // The route owns the locale: back/forward and direct links re-sync the copy
  useEffect(() => {
    setLocale(initialLocale);
  }, [initialLocale]);

  // ?intent= picks the entry card as a real form value: teardown -> free teardown,
  // service -> specific service, audit or anything else -> the 45-minute audit (the default)
  useEffect(() => {
    const intent = new URLSearchParams(window.location.search).get("intent");
    if (!intent) return;
    if (intent === "teardown") setEntryMode("teardown");
    else if (intent === "service") setEntryMode("direct");
    else setEntryMode("audit");
    // The intent is consumed once the mode is set: the URL keeps only #intake.
    const url = new URL(window.location.href);
    url.search = "";
    window.history.replaceState(null, "", `${url.pathname}${url.hash}`);
  }, []);

  const intakeHref = (intent: "audit" | "teardown") =>
    page === "home" ? `/${locale}#intake` : `/${locale}?intent=${intent}#intake`;
  const pickIntake = (intent: "audit" | "teardown") => {
    if (page === "home") setEntryMode(intent);
  };

  useEffect(() => {
    if (entryMode === "teardown") return;
    setFieldErrors((prev) => {
      if (!prev.site) return prev;
      const next = { ...prev };
      delete next.site;
      return next;
    });
  }, [entryMode]);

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
    const container = scrollRef.current;
    if (!container) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = container.scrollHeight - container.clientHeight;
        setScrollPct(max > 0 ? Math.min(100, Math.max(0, (container.scrollTop / max) * 100)) : 0);
      });
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      container.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const hash = window.location.hash.slice(1);
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ block: "start", behavior: "auto" });
      });
    } else {
      container.scrollTo({ top: 0 });
    }
  }, [page]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const ids = t.nav.map((item) => item.id);
    const updateActive = () => {
      const line = container.getBoundingClientRect().top + 100 + 16;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el || el.hidden) continue;
        if (el.getBoundingClientRect().top <= line) current = id;
      }
      setActiveSection(current);
    };
    updateActive();
    container.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      container.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [t.nav, page, locale]);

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
        closeMobileMenu();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMobileMenu]);

  // Lock page scroll while the mobile menu covers the viewport, using the same
  // scrollbar-gutter compensation as the preloader; restore on close.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const root = document.documentElement;
    const bodyEl = document.body;
    const mainEl = scrollRef.current;
    const prev = {
      htmlOverflowY: root.style.overflowY,
      htmlGutter: root.style.scrollbarGutter,
      bodyPosition: bodyEl.style.position,
      bodyTop: bodyEl.style.top,
      bodyInsetInline: bodyEl.style.insetInline,
      mainOverflowY: mainEl ? mainEl.style.overflowY : "",
    };
    const lockedScrollY = window.scrollY;
    const lockedMainTop = mainEl ? mainEl.scrollTop : 0;
    root.style.overflowY = "scroll";
    root.style.scrollbarGutter = "stable";
    bodyEl.style.position = "fixed";
    bodyEl.style.top = `-${lockedScrollY}px`;
    bodyEl.style.insetInline = "0";
    if (mainEl) mainEl.style.overflowY = "hidden";
    return () => {
      root.style.overflowY = prev.htmlOverflowY;
      root.style.scrollbarGutter = prev.htmlGutter;
      bodyEl.style.position = prev.bodyPosition;
      bodyEl.style.top = prev.bodyTop;
      bodyEl.style.insetInline = prev.bodyInsetInline;
      if (mainEl) {
        mainEl.style.overflowY = prev.mainOverflowY;
        mainEl.scrollTop = lockedMainTop;
      }
      window.scrollTo({ top: lockedScrollY, behavior: "instant" });
    };
  }, [mobileMenuOpen]);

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
    const route =
      page === "notfound"
        ? window.location.pathname.replace(/^\/(en|ar)(?=\/|$)/, "")
        : page === "audit"
          ? "/audit"
          : page === "teardown"
            ? "/teardown"
            : page === "privacy"
              ? "/privacy"
              : page === "terms"
                ? "/terms"
                : hash;
    router.push(`/${next}${route}`, { scroll: false });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setCmdOpen(false);
    if (page !== "home") {
      router.push(id === "top" ? `/${locale}` : `/${locale}#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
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

  const toggleGap = (id: GapId) => {
    setSelectedGaps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleDeliverable = (id: string) => {
    setSelectedDeliverables((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Gap check: factual counts only, no health score or grade
  const gapCount = selectedGaps.length;
  /* The brief carries the pulse selection directly: it follows the toggles
     with no separate attach step. */
  const attachedPulse: string[] = t.pulse.groups
    .flatMap((group): Array<{ id: GapId; text: string }> => [...group.items])
    .filter((item) => selectedGaps.includes(item.id))
    .map((item) => item.text);

  const trackScores = t.pulse.groups.map((group) => {
    const count = group.items.filter((item) => selectedGaps.includes(item.id)).length;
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
    if (gapCount === 0) return t.pulse.msgNone;
    const maxCount = Math.max(...trackScores.map((track) => track.count));
    const leaders = trackScores.filter((track) => track.count === maxCount);
    if (leaders.length !== 1) return t.pulse.msgMixed;
    if (leaders[0].track === 1) return t.pulse.msgGrowth;
    if (leaders[0].track === 2) return t.pulse.msgOps;
    return t.pulse.msgData;
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    if (!fullName.trim()) nextErrors.fullName = t.intake.fieldMsgs.fullName;
    if (!company.trim()) nextErrors.company = t.intake.fieldMsgs.company;
    if (!market.trim()) nextErrors.market = t.intake.fieldMsgs.market;
    if (!whatsapp.trim()) nextErrors.whatsapp = t.intake.fieldMsgs.whatsapp;
    if (entryMode === "teardown" && !site.trim()) nextErrors.site = t.intake.siteErr;
    setFieldErrors(nextErrors);
    const firstInvalid = requiredOrder.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const el = document.getElementById(fieldIds[firstInvalid]);
      if (el) {
        const container = scrollRef.current;
        if (container) {
          const top = el.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - 16;
          container.scrollTo({ top, behavior: "smooth" });
        }
        el.focus({ preventScroll: true });
      }
      return;
    }
    const chosenDeliverables = DELIVERABLES[locale]
      .filter((d) => selectedDeliverables.includes(d.id))
      .map((d) => d.label);

    const brief = isAr ? arMessages.intake.brief : enMessages.intake.brief;
    const startValue =
      entryMode === "audit"
        ? brief.startAudit
        : entryMode === "direct"
          ? brief.startDirect
          : brief.startTeardown;
    const ltrValue = (value: string) => (isAr ? isolateLtr(value) : value);
    const websiteValue = site ? ltrValue(site) : brief.websiteEmpty;
    const lines = [
      brief.title,
      `${brief.name} ${fullName || "-"}`,
      `${brief.company} ${company || "-"}`,
      `${brief.market} ${market || "-"}`,
      `${brief.whatsApp} ${ltrValue(whatsapp || "-")}`,
      `${brief.website} ${websiteValue}`,
      `${brief.start} ${startValue}`,
      chosenDeliverables.length > 0
        ? `${brief.deliverables} ${chosenDeliverables.join(isAr ? "، " : ", ")}`
        : "",
      attachedPulse.length > 0
        ? `${brief.pulse} (${attachedPulse.length} ${brief.of} 12): ${attachedPulse.join(" | ")}`
        : "",
    ].filter(Boolean);

    const rawBody = lines.join("\n");
    const body = isAr ? `${RLI}${rawBody}${PDI}` : rawBody;
    const subject = `${brief.subject} | ${company || fullName || brief.newInquiry}`;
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
        label: t.hero.ctaPrimary,
        hint: `?intent=teardown`,
        run: () => {
          setCmdOpen(false);
          if (page === "home") {
            setEntryMode("teardown");
            router.push(`/${locale}#intake`);
          } else {
            router.push(`/${locale}?intent=teardown#intake`);
          }
        },
      },
      {
        label: t.hero.ctaSecondary,
        hint: "#intake",
        run: () => {
          setCmdOpen(false);
          setEntryMode("audit");
          router.push(`/${locale}#intake`);
        },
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
  const ringOffset = ringCircumference * (1 - gapCount / 12);

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="h-screen overflow-hidden flex flex-col bg-[#09090B] text-white selection:bg-white selection:text-[#09090B]"
    >
      {/* FROZEN TOPBAR (FIXED) + 2PX SCROLL PROGRESS */}
      <header className="relative shrink-0 z-50 h-16 bg-[#09090B] border-b border-zinc-800/90 break-inside-avoid">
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
              alt=""
              aria-hidden="true"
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
            {t.nav.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/${locale}#${item.id}`}
                  aria-current={active ? "true" : undefined}
                  className={`relative whitespace-nowrap transition-colors ${
                    active
                      ? "text-white after:absolute after:start-0 after:end-0 after:-bottom-2 after:h-px after:bg-white"
                      : "text-zinc-200 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label={locale === "ar" ? "بحث" : "Search"}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-zinc-700 bg-zinc-900 text-xs text-zinc-200 hover:border-zinc-500 hover:text-white transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span dir="ltr" className="wz-ltr-mono text-[11px]">
                ⌘K
              </span>
            </button>

            <LanguageSwitch locale={locale} onSwitch={switchLocale} />

            <Link
              href={intakeHref("audit")}
              onClick={() => pickIntake("audit")}
              className="hidden sm:inline-flex items-center whitespace-nowrap px-4 py-2 rounded-md bg-white text-[#09090B] text-xs font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              {t.bookAudit}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-md border border-zinc-800 text-zinc-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="lg:hidden fixed inset-0 z-[70] bg-[#09090B] flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-end px-5 sm:px-6 py-4 border-b border-zinc-800">
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="p-2 rounded-md border border-zinc-800 text-zinc-200 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              {t.nav.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`/${locale}#${item.id}`}
                    aria-current={active ? "true" : undefined}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      window.history.pushState(null, "", `/${locale}#${item.id}`);
                      closeMobileMenu();
                      requestAnimationFrame(() => {
                        document
                          .getElementById(item.id)
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      });
                    }}
                    className={`block w-full text-start py-1.5 text-sm transition-colors ${
                      active ? "text-white font-semibold" : "text-zinc-200 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <Link
                href={intakeHref("audit")}
                onClick={() => {
                  closeMobileMenu();
                  pickIntake("audit");
                }}
                className="block w-full text-center py-2.5 rounded-md border border-zinc-700 text-sm font-semibold text-white"
              >
                {t.bookAudit}
              </Link>
              <Link
                href={intakeHref("teardown")}
                onClick={() => {
                  closeMobileMenu();
                  pickIntake("teardown");
                }}
                className="block w-full text-center mt-2 py-2.5 rounded-md bg-white text-[#09090B] text-sm font-semibold"
              >
                {t.hero.ctaPrimary}
              </Link>
              <div className="pt-4">
                <LanguageSwitch locale={locale} onSwitch={switchLocale} />
              </div>
            </div>
          </div>
        )}
      </header>

      <main
        ref={scrollRef}
        id="main"
        aria-hidden={mobileMenuOpen ? true : undefined}
        className={`flex-1 min-h-0 overflow-y-auto scroll-smooth ${mobileMenuOpen ? "invisible" : ""}`}
      >
        {page === "audit" && (
          <section data-tone="dark" className="bg-[#09090B] text-white border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] max-w-3xl">
                {t.booking.h1}
              </h1>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-zinc-800 border border-zinc-800 rounded-card overflow-hidden max-w-4xl">
                {t.tracks.step00.checks.map((c) => (
                  <li key={c.idx} className="bg-[#09090B] p-5 flex items-start gap-3">
                    <span dir="ltr" className="wz-ltr-mono font-mono text-2xs text-zinc-400 pt-0.5">
                      {c.idx}
                    </span>
                    <span className="text-sm sm:text-base text-zinc-100 leading-relaxed">{c.text}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}?intent=audit#intake`}
                className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 transition-all cursor-pointer"
              >
                <span>{t.bookAudit}</span>
                <DirArrow className="w-4 h-4" />
              </Link>
            </div>
          </section>
        )}
        {page === "teardown" && (
          <>
            {/* TEARDOWN HERO: the offer and its one action */}
            <section data-tone="dark" className="bg-[#09090B] text-white border-b border-zinc-800">
              <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-9 pb-12 lg:pt-12 lg:pb-16">
                <div className="max-w-3xl">
                  <p className="flex items-center gap-2.5 font-mono text-2xs uppercase tracking-[0.16em] text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                    {t.teardown.eyebrow}
                  </p>
                  <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]">
                    <span className="block">{t.teardown.h1Line1}</span>{" "}
                    <span className="block text-zinc-400 mt-1">{t.teardown.h1Line2}</span>
                  </h1>
                  <p className="mt-6 max-w-xl text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {t.teardown.intro}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/${locale}?intent=teardown#intake`}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 transition-all cursor-pointer"
                    >
                      <span>{t.teardown.cta}</span>
                      <DirArrow className="w-4 h-4" />
                    </Link>
                  </div>
                  <p className="mt-6 max-w-xl text-sm text-zinc-200 leading-relaxed">
                    {t.teardown.REPLY_WINDOW}
                  </p>
                  <p className="mt-3 max-w-xl text-xs text-zinc-400 leading-relaxed">{t.hero.replyTime}</p>                </div>
              </div>
            </section>

            {/* WHAT COMES BACK */}
            <section data-tone="dark" className="bg-[#09090B] text-white border-b border-zinc-800">
              <div className="max-w-7xl mx-auto px-5 sm:px-6 py-14 lg:py-20">
                <p className="font-mono text-2xs uppercase tracking-[0.16em] text-zinc-400">
                  {t.teardown.what.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  {t.teardown.what.title}
                </h2>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
                  {t.teardown.what.items.map((item) => (
                    <article
                      key={item.num}
                      className="p-6 rounded-lg border border-zinc-800 bg-[#0F0F11] flex flex-col"
                    >
                      <span dir="ltr" className="wz-ltr-mono font-mono text-2xs text-zinc-400">
                        {item.num}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{item.body}</p>
                    </article>
                  ))}
                </div>
                <figure className="mt-10 max-w-3xl rounded-lg border border-zinc-800 bg-[#0F0F11] p-6">
                  <figcaption className="font-mono text-2xs uppercase tracking-[0.16em] text-zinc-400">
                    {t.teardown.what.sample.label}
                  </figcaption>
                  <blockquote className="mt-4 space-y-3 text-sm sm:text-base text-zinc-100 leading-relaxed">
                    <p>{t.teardown.what.sample.line1}</p>
                    <p>{t.teardown.what.sample.line2}</p>
                  </blockquote>
                </figure>
              </div>
            </section>

            {/* HOW IT WORKS */}
            <section data-tone="dark" className="bg-[#09090B] text-white border-b border-zinc-800">
              <div className="max-w-7xl mx-auto px-5 sm:px-6 py-14 lg:py-20">
                <p className="font-mono text-2xs uppercase tracking-[0.16em] text-zinc-400">
                  {t.teardown.how.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  {t.teardown.how.title}
                </h2>
                <ol className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
                  {t.teardown.how.steps.map((step) => (
                    <li key={step.num} className="p-6 rounded-lg border border-zinc-800 bg-[#0F0F11]">
                      <span dir="ltr" className="wz-ltr-mono font-mono text-2xs text-zinc-400">
                        {step.num}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-bold">{step.title}</h3>
                      <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{step.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* FINAL CTA: the same offer, bottom of the page */}
            <section data-tone="dark" className="bg-[#09090B] text-white">
              <div className="max-w-7xl mx-auto px-5 sm:px-6 py-14 lg:py-20 text-center">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight max-w-2xl mx-auto">
                  {t.teardown.honest.title}
                </h2>
                <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {t.teardown.honest.body}
                </p>
                <Link
                  href={`/${locale}?intent=teardown#intake`}
                  className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 transition-all cursor-pointer"
                >
                  <span>{t.teardown.cta}</span>
                  <DirArrow className="w-4 h-4" />
                </Link>
              </div>
            </section>
          </>
        )}
        {(page === "privacy" || page === "terms") && (
          <section data-tone="dark" className="bg-[#09090B] text-white border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-20">
              <div className="max-w-[72ch]">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]">
                  {t.legal[page].h1}
                </h1>
                <p className="mt-3 font-mono text-2xs uppercase tracking-[0.16em] text-zinc-400">
                  {fill(t.legal.updated, { date: legalUpdated })}
                </p>
                <div className="mt-10 space-y-8">
                  {t.legal[page].sections.map((s) => (
                    <div key={s.h}>
                      <h2 className="font-display text-lg sm:text-xl font-semibold text-white">{s.h}</h2>
                      <p className="mt-2 text-sm sm:text-base text-zinc-300 leading-relaxed">
                        {renderLegalText(s.p)}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  href={`/${locale}`}
                  className="mt-10 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 transition-all cursor-pointer"
                >
                  <span>{t.legal.back}</span>
                  <DirArrow className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
        {page === "notfound" && (
          <section className="bg-[#09090B] text-white border-b border-zinc-800 min-h-[60vh] flex items-center">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 lg:py-24 w-full">
              <WolfEmblem className="h-10 w-auto text-white" />
              <p className="mt-8 font-mono text-2xs uppercase tracking-[0.16em] text-zinc-400">
                {t.notfound.code}
              </p>
              <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-[20ch]">
                {t.notfound.h1}
              </h1>
              <p className="mt-5 max-w-xl text-sm sm:text-base text-zinc-300 leading-relaxed">
                {t.notfound.body}
              </p>
              <Link
                href={`/${locale}`}
                className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 transition-all cursor-pointer"
              >
                <span>{t.notfound.back}</span>
                <DirArrow className="w-4 h-4" />
              </Link>
            </div>
          </section>
        )}
        {/* SECTION 01 // OBSIDIAN HERO WITH UNCLIPPED HEADLINE-ALIGNED LOGO SHADOW */}
        <section
          hidden={page !== "home"}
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

                <h1
                  className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white ${
                    isAr ? "leading-[1.6] tracking-normal" : "tracking-tight leading-[1.3]"
                  }`}
                >
                  <span className="block">{t.hero.h1Line1}</span>{" "}
                  <span className={`block text-zinc-200 ${isAr ? "mt-3" : "mt-2"}`}>{t.hero.h1Line2}</span>
                </h1>

                <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                  {renderFormattedText(t.hero.sub)}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={intakeHref("teardown")}
                    onClick={() => pickIntake("teardown")}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 transition-all cursor-pointer"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <DirArrow className="w-4 h-4" />
                  </Link>
                  <Link
                    href={intakeHref("audit")}
                    onClick={() => pickIntake("audit")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-zinc-700 bg-[#141418] text-white text-sm font-medium hover:border-white transition-all cursor-pointer"
                  >
                    <span>{t.hero.ctaSecondary}</span>
                  </Link>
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
            <div
              tabIndex={0}
              className="wz-services-marquee mt-12 border-y border-zinc-800/90 py-3 text-xs text-zinc-400 uppercase tracking-[0.18em]"
            >
              <div className="wz-services-marquee-track">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1 ? "true" : undefined}
                    className="wz-services-marquee-copy flex shrink-0 items-center gap-x-2 pe-2"
                  >
                    {t.hero.services.map((s, idx) => (
                      <span key={idx} className="inline-flex items-center gap-2 whitespace-nowrap">
                        <span className="whitespace-nowrap">{renderFormattedText(s)}</span>
                        <span className="text-zinc-700">/</span>
                      </span>
                    ))}
                  </div>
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
          hidden={page !== "home"}
          id="problem"
          className="scroll-mt-[100px] bg-[#09090B] border-b border-zinc-800/80 py-16 lg:py-24"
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
          hidden={page !== "home"}
          id="tracks"
          className="scroll-mt-[100px] wz-obsidian-grid border-b border-zinc-800/80 py-16 lg:py-24"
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

                  <Link
                    href={intakeHref("audit")}
                    onClick={() => pickIntake("audit")}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-white text-[#09090B] text-sm font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    <span>{t.tracks.step00.cta}</span>
                    <DirArrow className="w-4 h-4" />
                  </Link>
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

        {/* SECTION 04 // PAPER WHITE CONTRAST BAND: 30-SECOND GAP PULSE + 5-SECTOR BENTO */}
        <section
          hidden={page !== "home"}
          id="pulse"
          className="scroll-mt-[100px] bg-white text-[#09090B] border-b border-zinc-200 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            {/* Part A: Full-Width 3-Card Gap Pulse + Docked Obsidian Telemetry */}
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
                onClick={() => setSelectedGaps([])}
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
                const hasGaps = trackCount > 0;
                return (
                  <div
                    key={grp.track}
                    className={`rounded-xl border transition-all duration-300 bg-white overflow-hidden ${
                      hasGaps ? "border-[#09090B] shadow-sm" : "border-zinc-200"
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
                          } ${hasGaps ? "bg-[#09090B] text-white" : "bg-zinc-100 text-zinc-600"}`}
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
                        const active = selectedGaps.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleGap(item.id)}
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
                      <span>
                        {gapCount} {t.pulse.countOf}
                      </span>
                    </span>
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <span className="block text-[10px] tracking-[0.14em] text-zinc-400">
                      {t.pulse.countLabel}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-9 space-y-1.5">
                  <p className="text-sm text-zinc-200 leading-relaxed">{diagnosis}</p>
                  {gapCount > 0 && (
                    <p className="text-xs text-zinc-400">
                      <span>{t.pulse.recPrefix} </span>
                      <span className="text-white font-medium">{recommendedSequence}</span>
                    </p>
                  )}
                </div>

              </div>
            </div>

            {/* Part B: 5-Sector Bento Grid (3 + 2 on Desktop) */}
            <div id="sectors" className="scroll-mt-[100px] mt-20">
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
                          {t.sectors.gapLbl}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {sec.gaps.map((lk, li) => (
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
          hidden={page !== "home"}
          id="how"
          className="scroll-mt-[100px] bg-[#09090B] border-b border-zinc-800/80 py-16 lg:py-24"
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
                        href={intakeHref("teardown")}
                        onClick={() => pickIntake("teardown")}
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
          hidden={page !== "home"}
          id="founders"
          className="scroll-mt-[100px] wz-obsidian-grid border-b border-zinc-800/80 py-16 lg:py-24"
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
        {page === "home" && (
        <section
          id="intake"
          className="bg-white text-[#09090B] border-b border-zinc-200 py-16 lg:py-24"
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
                    alt=""
                    aria-hidden="true"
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
                      onClick={() => setSelectedGaps([])}
                      className="text-zinc-600 hover:text-[#09090B] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-zinc-600 leading-relaxed">{attachedPulse.join(" · ")}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={fieldIds.fullName} className={`block text-xs font-semibold mb-1.5 ${fieldErrors.fullName ? "text-red-600" : "text-zinc-700"}`}>
                      {t.intake.nameLbl}
                    </label>
                    <input
                      id={fieldIds.fullName}
                      type="text"
                      required
                      aria-invalid={fieldErrors.fullName ? true : undefined}
                      aria-describedby={fieldErrors.fullName ? `${fieldIds.fullName}-error` : undefined}
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        clearFieldError("fullName");
                      }}
                      placeholder={t.intake.namePh}
                      className={`w-full px-3.5 py-2.5 rounded-md border bg-white text-sm text-[#09090B] focus:outline-none ${
                        fieldErrors.fullName
                          ? "border-red-600 focus:border-red-600"
                          : "border-zinc-300 focus:border-[#09090B]"
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p id={`${fieldIds.fullName}-error`} className="mt-1.5 text-xs text-red-600">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor={fieldIds.company} className={`block text-xs font-semibold mb-1.5 ${fieldErrors.company ? "text-red-600" : "text-zinc-700"}`}>
                      {t.intake.companyLbl}
                    </label>
                    <input
                      id={fieldIds.company}
                      type="text"
                      required
                      aria-invalid={fieldErrors.company ? true : undefined}
                      aria-describedby={fieldErrors.company ? `${fieldIds.company}-error` : undefined}
                      value={company}
                      onChange={(e) => {
                        setCompany(e.target.value);
                        clearFieldError("company");
                      }}
                      placeholder={t.intake.companyPh}
                      className={`w-full px-3.5 py-2.5 rounded-md border bg-white text-sm text-[#09090B] focus:outline-none ${
                        fieldErrors.company
                          ? "border-red-600 focus:border-red-600"
                          : "border-zinc-300 focus:border-[#09090B]"
                      }`}
                    />
                    {fieldErrors.company && (
                      <p id={`${fieldIds.company}-error`} className="mt-1.5 text-xs text-red-600">
                        {fieldErrors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={fieldIds.market} className={`block text-xs font-semibold mb-1.5 ${fieldErrors.market ? "text-red-600" : "text-zinc-700"}`}>
                      {t.intake.marketLbl}
                    </label>
                    <select
                      id={fieldIds.market}
                      required
                      aria-invalid={fieldErrors.market ? true : undefined}
                      aria-describedby={fieldErrors.market ? `${fieldIds.market}-error` : undefined}
                      value={market}
                      onChange={(e) => {
                        setMarket(e.target.value);
                        clearFieldError("market");
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-md border bg-white text-sm text-[#09090B] focus:outline-none ${
                        fieldErrors.market
                          ? "border-red-600 focus:border-red-600"
                          : "border-zinc-300 focus:border-[#09090B]"
                      }`}
                    >
                      <option value="">{t.intake.marketPh}</option>
                      {t.intake.markets.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.market && (
                      <p id={`${fieldIds.market}-error`} className="mt-1.5 text-xs text-red-600">
                        {fieldErrors.market}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor={fieldIds.whatsapp} className={`block text-xs font-semibold mb-1.5 ${fieldErrors.whatsapp ? "text-red-600" : "text-zinc-700"}`}>
                      {t.intake.waLbl}
                    </label>
                    <input
                      id={fieldIds.whatsapp}
                      type="tel"
                      dir="ltr"
                      required
                      aria-invalid={fieldErrors.whatsapp ? true : undefined}
                      aria-describedby={fieldErrors.whatsapp ? `${fieldIds.whatsapp}-error` : undefined}
                      value={whatsapp}
                      onChange={(e) => {
                        setWhatsapp(e.target.value);
                        clearFieldError("whatsapp");
                      }}
                      placeholder="+20 100 000 0000"
                      className={`w-full px-3.5 py-2.5 rounded-md border bg-white text-sm text-[#09090B] focus:outline-none ${
                        fieldErrors.whatsapp
                          ? "border-red-600 focus:border-red-600"
                          : "border-zinc-300 focus:border-[#09090B]"
                      }`}
                    />
                    {fieldErrors.whatsapp && (
                      <p id={`${fieldIds.whatsapp}-error`} className="mt-1.5 text-xs text-red-600">
                        {fieldErrors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor={fieldIds.site} className={`block text-xs font-semibold mb-1.5 ${fieldErrors.site ? "text-red-600" : "text-zinc-700"}`}>
                    {entryMode === "teardown" ? t.intake.siteLblTeardown : t.intake.siteLbl}
                    {entryMode === "teardown" && (
                      <span className="text-red-600 ms-0.5" aria-hidden="true">
                        *
                      </span>
                    )}
                  </label>
                  <input
                    id={fieldIds.site}
                    type="text"
                    dir="ltr"
                    required={entryMode === "teardown"}
                    aria-required={entryMode === "teardown" || undefined}
                    aria-invalid={fieldErrors.site ? true : undefined}
                    aria-describedby={fieldErrors.site ? `${fieldIds.site}-error` : undefined}
                    value={site}
                    onChange={(e) => {
                      setSite(e.target.value);
                      clearFieldError("site");
                    }}
                    placeholder={t.intake.sitePh}
                    className={`w-full px-3.5 py-2.5 rounded-md border bg-white text-sm text-[#09090B] focus:outline-none ${
                      fieldErrors.site
                        ? "border-red-600 focus:border-red-600"
                        : "border-zinc-300 focus:border-[#09090B]"
                    }`}
                  />
                  {fieldErrors.site && (
                    <p id={`${fieldIds.site}-error`} className="mt-1.5 text-xs text-red-600">
                      {fieldErrors.site}
                    </p>
                  )}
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

                {(() => {
                  const errorKeys = requiredOrder.filter((field) => fieldErrors[field]);
                  if (errorKeys.length === 0 || submittedLinks) return null;
                  const list = errorKeys.map((field) => fieldLabel[field]).join(locale === "ar" ? "، " : ", ");
                  const summary =
                    errorKeys.length === 1
                      ? fieldErrors[errorKeys[0]]
                      : `${summarizeFields(locale, errorKeys.length).replace(/\.$/, ":")} ${list}.`;
                  return (
                    <p role="alert" id="intake-error-summary" className="text-xs font-semibold text-red-600 text-start">
                      {summary}
                    </p>
                  );
                })()}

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
                  <div className="flex items-stretch gap-2">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#09090B] text-white text-sm font-semibold hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <span>{t.intake.submit}</span>
                      <DirArrow className="w-4 h-4" />
                    </button>
                    <button
                      type="submit"
                      aria-label={isAr ? "إرسال" : "Send"}
                      title={isAr ? "إرسال" : "Send"}
                      className="inline-flex items-center justify-center w-12 shrink-0 rounded-md bg-[#09090B] text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <DirArrow className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <p className="text-xs text-zinc-500 text-center leading-relaxed">{t.intake.disclosure}</p>
                <p className="text-xs text-zinc-500 text-center">{t.intake.privacy}</p>
              </form>
            </div>
          </div>
        </section>
        )}
      {/* OBSIDIAN FOOTER */}
      <footer
        aria-hidden={mobileMenuOpen ? true : undefined}
        className={`bg-[#09090B] text-white py-14 ${mobileMenuOpen ? "invisible" : ""}`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-800">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/White Version symbol.png"
                  alt=""
                  aria-hidden="true"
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

          <div className="pt-6 space-y-4 text-xs text-zinc-400">
            <nav
              aria-label={t.footer.legalNav}
              className="flex flex-wrap items-center gap-x-5 gap-y-1"
            >
              <Link
                href={`/${locale}/privacy`}
                className="text-zinc-400 transition-colors hover:text-white"
              >
                {t.footer.privacy}
              </Link>
              <Link
                href={`/${locale}/terms`}
                className="text-zinc-400 transition-colors hover:text-white"
              >
                {t.footer.terms}
              </Link>
            </nav>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span>{t.footer.copyright}</span>
              <LanguageSwitch locale={locale} onSwitch={switchLocale} />
            </div>
          </div>
        </div>
      </footer>
      </main>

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
