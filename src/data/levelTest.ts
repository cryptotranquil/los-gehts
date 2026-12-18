import type { LevelId } from "./types";

export type TestQuestion = {
  id: string;
  level: LevelId;
  question: string;
  options: string[];
  answer: number;
  explain: string;
};

export const LEVEL_TEST: TestQuestion[] = [
  {
    id: "t1",
    level: "A1",
    question: "___ Wohnung ist klein, aber gemütlich.",
    options: ["Der", "Die", "Das", "Den"],
    answer: 1,
    explain: "die Wohnung — nouns ending in -ung are feminine.",
  },
  {
    id: "t2",
    level: "A1",
    question: "Complete: „Ich ___ aus Malawi und ___ in Berlin.“",
    options: ["bin … wohne", "komme … wohne", "bin … komme", "wohne … bin"],
    answer: 1,
    explain: "Ich komme aus … (origin) + ich wohne in … (residence). \"Ich bin aus\" is possible colloquially, but the second gap rules it out.",
  },
  {
    id: "t3",
    level: "A1",
    question: "Ich habe ___ Bruder. (a brother — masculine accusative)",
    options: ["ein", "einen", "eine", "einem"],
    answer: 1,
    explain: "haben + accusative: der Bruder → einen Bruder.",
  },
  {
    id: "t4",
    level: "A2",
    question: "Gestern ___ wir ins Kino gegangen.",
    options: ["haben", "sind", "waren", "werden"],
    answer: 1,
    explain: "gehen is a movement verb → Perfekt with sein: sind gegangen.",
  },
  {
    id: "t5",
    level: "A2",
    question: "Ich fahre ___ Bus zur Arbeit.",
    options: ["mit dem", "mit den", "mit der", "mit des"],
    answer: 0,
    explain: "mit + dative: der Bus → mit dem Bus.",
  },
  {
    id: "t6",
    level: "A2",
    question: "Ich lerne Deutsch, ___ ich in München arbeite.",
    options: ["denn", "weil", "wenn", "dass"],
    answer: 1,
    explain: "weil sends the verb (arbeite) to the end — the subordinate \"because\".",
  },
  {
    id: "t7",
    level: "B1",
    question: "Es wäre nett, wenn Sie mir ___ könnten.",
    options: ["helfen", "geholfen", "halfen", "hilfst"],
    answer: 0,
    explain: "After a modal-like könnten the plain infinitive comes last: helfen.",
  },
  {
    id: "t8",
    level: "B1",
    question: "Der Kollege, ___ ich gefragt habe, war im Urlaub.",
    options: ["der", "den", "dem", "dessen"],
    answer: 1,
    explain: "Relative pronoun in accusative (object of gefragt): der Kollege → den.",
  },
  {
    id: "t9",
    level: "B2",
    question: "___ es regnete, fand das Konzert draußen statt.",
    options: ["Trotzdem", "Obwohl", "Während", "Wegen"],
    answer: 1,
    explain: "The verb (regnete) sits at the clause end → obwohl. (Trotzdem would need verb-second; wegen takes a noun.)",
  },
  {
    id: "t10",
    level: "B2",
    question: "Der Antrag ___ bereits geprüft worden.",
    options: ["ist", "wird", "hat", "wurde"],
    answer: 0,
    explain: "Passive Perfekt: ist + Partizip + worden.",
  },
];

export function recommendLevel(correctByLevel: Record<LevelId, { right: number; total: number }>): LevelId {
  const order: LevelId[] = ["A1", "A2", "B1", "B2"];
  let recommended: LevelId = "A1";
  for (const lvl of order) {
    const { right, total } = correctByLevel[lvl];
    if (total === 0) continue;
    if (right / total >= 0.66) recommended = lvl;
    else break;
  }
  return recommended;
}
