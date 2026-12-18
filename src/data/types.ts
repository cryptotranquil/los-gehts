export type Article = "der" | "die" | "das";

export type Vocab = {
  de: string;
  en: string;
  article?: Article;
  example?: { de: string; en: string };
};

export type Block =
  | { kind: "text"; heading: string; body: string }
  | { kind: "list"; heading: string; intro?: string; items: string[] }
  | { kind: "examples"; heading: string; intro?: string; items: { de: string; en: string }[] }
  | {
      kind: "table";
      heading: string;
      intro?: string;
      headers: string[];
      rows: string[][];
      caption?: string;
    }
  | { kind: "tip"; text: string };

export type Exercise =
  | {
      kind: "choice";
      prompt: string;
      question: string;
      options: string[];
      answer: number;
      explain: string;
    }
  | {
      kind: "listen";
      audio: string;
      prompt: string;
      options: string[];
      answer: number;
      explain: string;
    }
  | {
      kind: "order";
      prompt: string;
      translation?: string;
      words: string[];
      answer: string[];
      distractors?: string[];
      explain: string;
    }
  | {
      kind: "type";
      prompt: string;
      sentence: string; // contains ___ for the gap
      answer: string[]; // accepted answers (normalized: lowercase, ß=ss, ä=ae...)
      hint?: string;
      explain: string;
    }
  | {
      kind: "match";
      prompt: string;
      pairs: { a: string; b: string }[]; // a = German, b = English
    };

export type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  minutes: number;
  xp: number;
  blocks: Block[];
  vocab: Vocab[];
  exercises: Exercise[];
};

export type Unit = {
  id: string;
  title: string;
  subtitle: string;
  lessons: Lesson[];
};

export type LevelId = "A1" | "A2" | "B1" | "B2";

export type Level = {
  id: LevelId;
  name: string;
  tagline: string;
  color: string;
  soft: string;
  units: Unit[];
};
