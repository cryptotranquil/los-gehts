export type LifeItem = {
  id: string;
  title: string;
  de: string;
  deadline?: string;
  detail: string;
};

export type LifeSection = {
  id: string;
  title: string;
  de: string;
  summary: string;
  items: LifeItem[];
};

export const LIFE_SECTIONS: LifeSection[] = [
  {
    id: "first-weeks",
    title: "First Weeks",
    de: "Die ersten Wochen",
    summary: "The paperwork cascade that starts the moment you get your keys.",
    items: [
      {
        id: "anmeldung",
        title: "Register your address (Anmeldung)",
        de: "die Anmeldung",
        deadline: "within 14 days of moving in",
        detail:
          "Book a Termin at the Bürgeramt and register where you live. Bring your passport, rental contract and the Wohnungsgeberbestätigung from your landlord. You'll receive the Meldebescheinigung — the certificate almost every other step will ask for.",
      },
      {
        id: "bank",
        title: "Open a bank account (Girokonto)",
        de: "das Girokonto",
        deadline: "as soon as possible",
        detail:
          "Employers pay salaries into German accounts, and rent is paid by Dauerauftrag (standing order). You need your Meldebescheinigung and passport. Compare fees: many direct banks offer free Girokonten, while some branches charge monthly fees.",
      },
      {
        id: "rundfunkbeitrag",
        title: "Register for the broadcasting fee",
        de: "der Rundfunkbeitrag",
        deadline: "soon after Anmeldung",
        detail:
          "Every household pays a monthly broadcasting contribution (€18.36), regardless of whether you watch TV. After registering your address you'll get a letter with a Beitragsnummer. One fee covers the whole flat — flatmates can share it. Students on BAföG can apply for exemption.",
      },
      {
        id: "handy",
        title: "Get a phone number",
        de: "der Mobilfunkvertrag",
        detail:
          "Prepaid SIMs (9–15 €/month with data) need ID verification; contracts run 24 months. A German number matters: offices, banks and delivery services prefer to call, and many online services verify by SMS.",
      },
    ],
  },
  {
    id: "insurance",
    title: "Health Insurance",
    de: "Die Krankenversicherung",
    summary: "Not optional, not optional to delay — Germany runs on insurance.",
    items: [
      {
        id: "choose-kasse",
        title: "Choose a public health insurer",
        de: "die Krankenkasse",
        deadline: "before your first working day",
        detail:
          "Residents must be insured. Employees typically join a gesetzliche Krankenkasse (TK, AOK, Barmer and others). Benefits are nearly identical by law; compare the Zusatzbeitrag (extra rate), apps and English service. Your employer needs your insurance details for payroll.",
      },
      {
        id: "insurance-card",
        title: "Get your insurance card",
        de: "die Versichertenkarte",
        detail:
          "Your Krankenkasse sends a photo card (eGK). Carry it to doctor appointments — without it you may have to pay upfront and claim back. New patients also fill a one-page form at their first visit.",
      },
      {
        id: "family-insurance",
        title: "Check family coverage",
        de: "die Familienversicherung",
        detail:
          "Spouses and children without their own income are usually insured free through the Familienversicherung. Tell your Krankenkasse about your family status as soon as you arrive.",
      },
    ],
  },
  {
    id: "money-taxes",
    title: "Money & Taxes",
    de: "Geld & Steuern",
    summary: "Why your first payslip looks so dramatic — and what to do about it.",
    items: [
      {
        id: "tax-id",
        title: "Wait for your tax ID",
        de: "die Steuer-ID",
        deadline: "arrives by post ~2–4 weeks after Anmeldung",
        detail:
          "After registering your address, the tax office mails your eleven-digit Steuer-ID. Give it to your employer — without it you're taxed in the punitive class VI until you hand it over. It never changes; keep it for life.",
      },
      {
        id: "tax-class",
        title: "Understand your tax class",
        de: "die Steuerklasse",
        detail:
          "Single employees are usually class I; married couples can split between III/V (higher earner takes III) or both take IV. The class only affects monthly prepayments — the annual Steuererklärung settles the true amount, and many expats get money back by filing.",
      },
      {
        id: "cash-culture",
        title: "Keep some cash",
        de: "Nur Barzahlung",
        detail:
          "Card acceptance has improved massively, but small bakeries, kiosks, some doctors and many Kneipen are still cash-first. Keep €20–50 on you; ATMs of your bank's network are free, others charge fees.",
      },
    ],
  },
  {
    id: "residence",
    title: "Residence & Permits",
    de: "Aufenthalt",
    summary: "Staying longer than 90 days means dealing with the Ausländerbehörde.",
    items: [
      {
        id: "aufenthaltstitel",
        title: "Apply for a residence permit",
        de: "der Aufenthaltstitel",
        deadline: "before your visa expires",
        detail:
          "Non-EU citizens staying long-term need a residence permit from the Ausländerbehörde (foreigners' office). Book early — appointment slots in big cities can take weeks. Bring passport, Anmeldung, proof of insurance, contract or admission letter, and biometric photos.",
      },
      {
        id: "blue-card",
        title: "Know the Blue Card route",
        de: "die Blaue Karte EU",
        detail:
          "Skilled workers with a recognised degree and a job offer above the salary threshold get the EU Blue Card: faster permanent residence (21 months with B1, 27 with A1… check current rules) and easier family reunification.",
      },
      {
        id: "einbuergerung",
        title: "Long-term: permanent residence & citizenship",
        de: "Niederlassungserlaubnis & Einbürgerung",
        detail:
          "The Niederlassungserlaubnis (settlement permit) is permanent and usually needs 5 years, pension contributions and B1 German. Citizenship (Einbürgerung) is possible after 5 years — or 3 with exceptional integration — plus B1 and the naturalisation test. Dual citizenship rules depend on your home country.",
      },
    ],
  },
  {
    id: "work",
    title: "Work & Contracts",
    de: "Arbeit & Verträge",
    summary: "Read before you sign: the four numbers in every German contract.",
    items: [
      {
        id: "contract-numbers",
        title: "Check the four contract numbers",
        de: "der Arbeitsvertrag",
        detail:
          "Before signing, verify: Bruttogehalt (gross salary), Wochenstunden (weekly hours), Probezeit (probation, max 6 months) and Kündigungsfrist (notice period). Everything else — vacation (usually 25–30 days), sick pay, pension — is largely regulated by law.",
      },
      {
        id: "payslip",
        title: "Read your payslip",
        de: "die Gehaltsabrechnung",
        detail:
          "Gross to net in Germany goes through Lohnsteuer (wage tax), plus social contributions: health ~8.5%, pension 9.3%, unemployment 1.3%, nursing ~1.8–2.4% (employee shares). Use the Salary Calculator in Tools to sanity-check any offer.",
      },
      {
        id: "sick-leave",
        title: "Know your sick-leave rules",
        de: "die Krankschreibung",
        detail:
          "Sick? Tell your employer on day one (no reason required), and after 3 days a doctor's note (AU) is usually required — many insurers now transmit it digitally. Continued pay (Entgeltfortzahlung) lasts up to 6 weeks, then Krankengeld kicks in.",
      },
    ],
  },
  {
    id: "housing",
    title: "Housing",
    de: "Wohnen",
    summary: "Finding a flat is a competitive sport — arrive prepared.",
    items: [
      {
        id: "documents-folder",
        title: "Prepare your viewing folder",
        de: "die Bewerbungsmappe",
        detail:
          "In hot markets, landlords choose tenants like employers choose staff. Carry a folder: Schufa credit report (or explanation if new), last three payslips or a blocked-account statement, copy of passport/permit, and a short self-introduction. Submitting it at the viewing wins real flats.",
      },
      {
        id: "kaution",
        title: "Understand the deposit",
        de: "die Kaution",
        detail:
          "Deposits are capped at three months' cold rent and are usually paid in three instalments. The landlord must hold it in a separate interest-bearing account and return it after you move out (minus repairs) — typically within a few months.",
      },
      {
        id: "warm-kalt",
        title: "Warm vs. cold rent",
        de: "Kaltmiete & Nebenkosten",
        detail:
          "Kaltmiete is the bare rent; Nebenkosten (heating, water, rubbish…) are added as a monthly advance, making the Warmmiete. Electricity and internet are usually extra, on your own contracts. Once a year you get a Nebenkostenabrechnung — a settlement that can refund or bill you.",
      },
    ],
  },
];
