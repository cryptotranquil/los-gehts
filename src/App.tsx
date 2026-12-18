import { useState } from "react";
import { ProgressProvider, useStore } from "@/lib/store";
import { Sidebar, Main } from "@/components/Shell";
import type { View } from "@/components/Shell";
import Onboarding from "@/components/Onboarding";
import Dashboard from "@/components/Dashboard";
import CourseMap from "@/components/CourseMap";
import LessonPlayer from "@/components/LessonPlayer";
import Review from "@/components/Review";
import LevelTest from "@/components/LevelTest";
import SalaryCalc from "@/components/SalaryCalc";
import LifeGuide from "@/components/LifeGuide";
import SettingsView from "@/components/SettingsView";
import ExamPrep from "@/components/ExamPrep";

function AppInner() {
  const { progress } = useStore();
  const [view, setView] = useState<View>("dashboard");
  const [lessonId, setLessonId] = useState<string | null>(null);

  if (!progress.onboarded) return <Onboarding />;

  const go = (v: View) => {
    setLessonId(null);
    setView(v);
    window.scrollTo({ top: 0 });
  };

  const openLesson = (id: string) => {
    setLessonId(id);
    setView("lesson");
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <Sidebar view={view} go={go} />
      <Main view={view} go={go}>
        {view === "dashboard" && <Dashboard go={go} openLesson={openLesson} />}
        {view === "course" && <CourseMap openLesson={openLesson} />}
        {view === "review" && <Review go={go} />}
        {view === "exams" && <ExamPrep go={go} />}
        {view === "leveltest" && <LevelTest go={go} />}
        {view === "tools" && <SalaryCalc />}
        {view === "life" && <LifeGuide />}
        {view === "settings" && <SettingsView />}
        {view === "lesson" && !lessonId && <Dashboard go={go} openLesson={openLesson} />}
      </Main>
      {view === "lesson" && lessonId && (
        <LessonPlayer lessonId={lessonId} close={() => go("course")} go={go} openLesson={openLesson} />
      )}
    </>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AppInner />
    </ProgressProvider>
  );
}
