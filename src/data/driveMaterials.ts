import type { LevelId } from "./types";

export type ImportedWord = {
  id: string;
  de: string;
  en: string;
  exampleDe: string;
  exampleEn: string;
  chapterId: string;
  chapterTitle: string;
  level: LevelId;
  source: "Ankommo Drive export";
};

// Starter sample imported from the user's Ankommo Drive export:
// chapters/a1/ch00 (German Alphabet and Umlauts) and ch01 (Nouns & Verbs).
// Keep the source identifiers to make later bulk ingestion straightforward.
export const DRIVE_WORDS: ImportedWord[] = [
  { id: "a1-ch00-richtig", de: "richtig", en: "correct; correctly", exampleDe: "Das ist die richtige Schreibweise.", exampleEn: "That is the correct spelling.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-hoeren", de: "hören", en: "to hear; to listen", exampleDe: "Ich höre das Wort genau.", exampleEn: "I listen to the word carefully.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-sprechen", de: "sprechen", en: "to speak", exampleDe: "Sprechen Sie bitte langsam.", exampleEn: "Please speak slowly.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-stadt", de: "die Stadt", en: "city", exampleDe: "München ist eine deutsche Stadt.", exampleEn: "Munich is a German city.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-name", de: "der Name", en: "name", exampleDe: "Mein Name ist Ali.", exampleEn: "My name is Ali.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-wort", de: "das Wort", en: "word", exampleDe: "Das Wort München hat einen Umlaut.", exampleEn: "The word München has an umlaut.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-langsam", de: "langsam", en: "slow; slowly", exampleDe: "Sprechen Sie bitte langsam.", exampleEn: "Please speak slowly.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-strasse", de: "die Straße", en: "street", exampleDe: "Ich wohne in der Berliner Straße.", exampleEn: "I live on Berliner Straße.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-schreiben", de: "schreiben", en: "to write", exampleDe: "Bitte schreiben Sie Ihre Adresse.", exampleEn: "Please write your address.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-adresse", de: "die Adresse", en: "address", exampleDe: "Bitte schreiben Sie Ihre Adresse.", exampleEn: "Please write your address.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-deutlich", de: "deutlich", en: "clear; clearly", exampleDe: "Bitte buchstabieren Sie deutlich.", exampleEn: "Please spell clearly.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-email", de: "die E-Mail", en: "email", exampleDe: "Schreiben Sie die E-Mail-Adresse langsam.", exampleEn: "Write the email address slowly.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-formular", de: "das Formular", en: "form", exampleDe: "Das Formular braucht Ihren Namen.", exampleEn: "The form needs your name.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-tippen", de: "tippen", en: "to type", exampleDe: "Ich tippe meinen Namen auf der Tastatur.", exampleEn: "I type my name on the keyboard.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-buchstabieren", de: "buchstabieren", en: "to spell", exampleDe: "Können Sie Ihren Namen buchstabieren?", exampleEn: "Can you spell your name?", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch00-tastatur", de: "die Tastatur", en: "keyboard", exampleDe: "Auf der deutschen Tastatur gibt es ü.", exampleEn: "The German keyboard has ü on it.", chapterId: "a1-ch00-german-alphabet-umlauts", chapterTitle: "German Alphabet and Umlauts", level: "A1", source: "Ankommo Drive export" },

  { id: "a1-ch01-machen", de: "machen", en: "to do, to make", exampleDe: "Was machst du heute?", exampleEn: "What are you doing today?", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-kommen", de: "kommen", en: "to come", exampleDe: "Ich komme aus Indien.", exampleEn: "I come from India.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-wasser", de: "das Wasser", en: "water", exampleDe: "Ich trinke viel Wasser.", exampleEn: "I drink a lot of water.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-trinken", de: "trinken", en: "to drink", exampleDe: "Wir trinken Tee.", exampleEn: "We drink tea.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-lernen", de: "lernen", en: "to learn", exampleDe: "Wir lernen Deutsch.", exampleEn: "We learn German.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-kaffee", de: "der Kaffee", en: "coffee", exampleDe: "Am Morgen trinke ich einen Kaffee.", exampleEn: "In the morning I drink a coffee.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-bier", de: "das Bier", en: "beer", exampleDe: "In München trinken die Leute viel Bier.", exampleEn: "In Munich, people drink a lot of beer.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-wohnen", de: "wohnen", en: "to live (to reside)", exampleDe: "Sie wohnt in München.", exampleEn: "She lives in Munich.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-tee", de: "der Tee", en: "tea", exampleDe: "Der Tee ist heiß.", exampleEn: "The tea is hot.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-milch", de: "die Milch", en: "milk", exampleDe: "Ich trinke Milch mit dem Kaffee.", exampleEn: "I drink milk with the coffee.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-kochen", de: "kochen", en: "to cook", exampleDe: "Am Abend kocht er Suppe.", exampleEn: "In the evening he cooks soup.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-brot", de: "das Brot", en: "bread", exampleDe: "Das Brot ist frisch.", exampleEn: "The bread is fresh.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-ei", de: "das Ei", en: "egg", exampleDe: "Zum Frühstück esse ich ein Ei.", exampleEn: "For breakfast I eat an egg.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-kaese", de: "der Käse", en: "cheese", exampleDe: "Der Käse kommt aus Italien.", exampleEn: "The cheese comes from Italy.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-suppe", de: "die Suppe", en: "soup", exampleDe: "Die Suppe schmeckt gut.", exampleEn: "The soup tastes good.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-apfel", de: "der Apfel", en: "apple", exampleDe: "Der Apfel ist rot und süß.", exampleEn: "The apple is red and sweet.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-wurst", de: "die Wurst", en: "sausage", exampleDe: "Die Wurst ist typisch deutsch.", exampleEn: "The sausage is typically German.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-banane", de: "die Banane", en: "banana", exampleDe: "Die Banane ist gelb.", exampleEn: "The banana is yellow.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-sein", de: "sein", en: "to be", exampleDe: "Ich bin Student.", exampleEn: "I am a student.", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
  { id: "a1-ch01-haben", de: "haben", en: "to have", exampleDe: "Ich habe Hunger.", exampleEn: "I am hungry (literally: I have hunger).", chapterId: "a1-ch01-nouns-and-verbs", chapterTitle: "Nouns & Verbs", level: "A1", source: "Ankommo Drive export" },
];

export const DRIVE_CHAPTERS = [
  { id: "a1-ch00-german-alphabet-umlauts", level: "A1" as const, title: "German Alphabet and Umlauts", estimatedMinutes: 75, sourceWordCount: 32, importedWordCount: 16 },
  { id: "a1-ch01-nouns-and-verbs", level: "A1" as const, title: "Nouns & Verbs", estimatedMinutes: 55, sourceWordCount: 20, importedWordCount: 20 },
];

export type ExamRecord = { id: string; name: string; level: LevelId; family: "Goethe / ÖSD" | "telc"; minutes: number; modules: string[]; overview: string };

// Exam metadata read from the seven exam JSONs in Drive. Detailed test banks remain in Drive;
// the local app starts with a six-item A1 listening practice preview.
export const DRIVE_EXAMS: ExamRecord[] = [
  { id: "start-deutsch-1", name: "Start Deutsch 1", level: "A1", family: "Goethe / ÖSD", minutes: 80, modules: ["Listening", "Reading", "Writing", "Speaking"], overview: "Jointly used Goethe/telc A1 format. The Drive exam file describes four modules and an 80-minute test." },
  { id: "goethe-a2", name: "Goethe-Zertifikat A2", level: "A2", family: "Goethe / ÖSD", minutes: 105, modules: ["Reading", "Listening", "Writing", "Speaking"], overview: "Adult Goethe A2 exam overview from the Drive data." },
  { id: "telc-a2", name: "telc Deutsch A2", level: "A2", family: "telc", minutes: 85, modules: ["Listening", "Reading + Writing", "Speaking"], overview: "Start Deutsch 2 format, including paired speaking." },
  { id: "goethe-b1", name: "Goethe-Zertifikat B1", level: "B1", family: "Goethe / ÖSD", minutes: 180, modules: ["Reading", "Listening", "Writing", "Speaking"], overview: "Modular exam: the four skills are assessed as separate modules." },
  { id: "telc-b1", name: "telc Deutsch B1", level: "B1", family: "telc", minutes: 165, modules: ["Reading", "Sprachbausteine", "Listening", "Writing", "Speaking"], overview: "Includes Sprachbausteine; written and oral sections have separate minimums in the source specification." },
  { id: "goethe-b2", name: "Goethe-Zertifikat B2", level: "B2", family: "Goethe / ÖSD", minutes: 195, modules: ["Reading", "Listening", "Writing", "Speaking"], overview: "Modular exam: reading, listening, writing and speaking are assessed separately." },
  { id: "telc-b2", name: "telc Deutsch B2 · Übungstest 01", level: "B2", family: "telc", minutes: 155, modules: ["Reading", "Sprachbausteine", "Listening", "Writing", "Speaking"], overview: "Includes Sprachbausteine and separate written/oral scoring requirements in the source specification." },
];

export const A1_LISTENING_PREVIEW = [
  { prompt: "Welche Hausnummer hat die Frau?", gloss: "What is the woman's house number?", audio: "Entschuldigung, wie ist Ihre Adresse? – Gartenstraße zweiundvierzig. – Vierundzwanzig? – Nein, zweiundvierzig. Zwei und vierzig.", options: ["Nummer 24.", "Nummer 42.", "Nummer 14."], answer: 1 },
  { prompt: "Wann fährt der Bus?", gloss: "When does the bus leave?", audio: "Wann fährt der Bus in die Stadt? – Um Viertel nach acht. – Nicht um halb neun? – Nein, halb neun ist zu spät. Viertel nach acht.", options: ["Viertel nach acht.", "Viertel vor neun.", "Halb neun."], answer: 0 },
  { prompt: "Was kostet das T-Shirt heute?", gloss: "How much is the T-shirt today?", audio: "Was kostet das T-Shirt? Da steht zwanzig Euro fünfzig. – Moment … das ist heute im Angebot. Es kostet nur zwölf Euro fünfzig. – Gut, dann nehme ich es.", options: ["Zwanzig Euro fünfzig.", "Zwei Euro fünfzehn.", "Zwölf Euro fünfzig."], answer: 2 },
  { prompt: "Was trinkt die Frau?", gloss: "What does the woman drink?", audio: "Was möchten Sie trinken? Einen Kaffee? – Haben Sie Milch? – Nein, Milch haben wir leider nicht mehr. – Dann ein Wasser, bitte.", options: ["Kaffee.", "Wasser.", "Milch."], answer: 1 },
  { prompt: "Wie alt ist die Tochter?", gloss: "How old is the daughter?", audio: "Ist Ihre Tochter schon in der Schule? – Nein, noch nicht. Sie ist fünf. – Ach, ich dachte, sie ist schon sechs. – Nächsten Monat! Dann kommt sie in die Schule.", options: ["Sechs Jahre.", "Fünfzehn Jahre.", "Fünf Jahre."], answer: 2 },
  { prompt: "Womit fährt der Mann nach Berlin?", gloss: "How does the man travel to Berlin?", audio: "Fährst du mit dem Auto nach Berlin? – Nein, mein Auto ist kaputt. Ich nehme den Zug. – Nicht den Bus? Der ist billiger. – Nein, der Zug ist schneller.", options: ["Mit dem Zug.", "Mit dem Bus.", "Mit dem Auto."], answer: 0 },
];
