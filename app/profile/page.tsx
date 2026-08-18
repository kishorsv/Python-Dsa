"use client";

import { useMemo } from "react";
import { useApp } from "@/lib/store";
import { BADGES, levelFromXp, levelTitle } from "@/lib/gamification";
import { Card, Chip, ProgressBar, ProgressRing, SectionLabel, Reveal, Button } from "@/components/ui";
import { Heatmap } from "@/components/charts";
import { addDays, todayKey } from "@/lib/utils";
import { BadgeCheck, CalendarDays, Flame, LogOut, Trophy, Zap } from "lucide-react";
import { useState } from "react";

export default function ProfilePage() {
  const { session, progress, summary, actions } = useApp();
  const [showAssessment, setShowAssessment] = useState(false);
  if (!session) return null;

  const level = levelFromXp(summary.xp);
  const earned = new Set(progress.badges);

  const heatmapWeeks = useMemo(() => {
    const today = todayKey();
    const weeks: (number | null)[][] = [];
    // last ~16 weeks
    const start = new Date(today + "T00:00:00Z");
    start.setUTCDate(start.getUTCDate() - 16 * 7);
    const day = new Date(start);
    // pad to Monday
    const dow = day.getUTCDay();
    for (let w = 0; w < 16; w++) {
      const week: (number | null)[] = [];
      for (let d = 0; d < 7; d++) {
        const key = day.toISOString().slice(0, 10);
        if (key > today) {
          week.push(null);
        } else {
          week.push(progress.dailyLog[key]?.xp ?? 0);
        }
        day.setUTCDate(day.getUTCDate() + 1);
      }
      weeks.push(week);
    }
    return weeks;
  }, [progress.dailyLog]);

  return (
    <div className="mx-auto max-w-4xl">
      <Reveal>
        <Card className="overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-accent-600 via-violet-600 to-violet-700" />
          <div className="px-6 pb-6">
            <div className="-mt-10 flex flex-wrap items-end gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-accent-500 to-violet-600 text-3xl font-bold text-white dark:border-ink-850">
                {session.name.slice(0, 1).toUpperCase()}
              </div>
              <div className="pb-1">
                <h1 className="text-xl font-bold tracking-tight text-ink-900 dark:text-white">{session.name}</h1>
                <p className="text-[13px] text-ink-400">{session.email} · {session.provider === "google" ? "Google account" : "Email account"}</p>
              </div>
              <div className="ml-auto flex gap-2 pb-1">
                <Button size="sm" variant="secondary" onClick={() => setShowAssessment(true)}>Edit assessment</Button>
                <Button size="sm" variant="ghost" onClick={actions.signOut}><LogOut size={14} /> Sign out</Button>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Card className="flex items-center gap-3 p-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500/10 text-accent-500"><Trophy size={17} /></div>
                <div><p className="text-lg font-bold text-ink-900 dark:text-white">Level {level.level}</p><p className="text-[11px] text-ink-400">{levelTitle(level.level)}</p></div>
              </Card>
              <Card className="flex items-center gap-3 p-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-warning-500/10 text-warning-500"><Zap size={17} /></div>
                <div><p className="text-lg font-bold text-ink-900 dark:text-white">{summary.xp.toLocaleString()}</p><p className="text-[11px] text-ink-400">XP</p></div>
              </Card>
              <Card className="flex items-center gap-3 p-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-error-500/10 text-error-500"><Flame size={17} /></div>
                <div><p className="text-lg font-bold text-ink-900 dark:text-white">{summary.streak}d</p><p className="text-[11px] text-ink-400">streak</p></div>
              </Card>
              <Card className="flex items-center gap-3 p-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-success-500/10 text-success-500"><BadgeCheck size={17} /></div>
                <div><p className="text-lg font-bold text-ink-900 dark:text-white">{progress.badges.length}</p><p className="text-[11px] text-ink-400">badges</p></div>
              </Card>
            </div>
            <div className="mt-4">
              <div className="mb-1.5 flex justify-between text-[12.5px]">
                <span className="font-semibold text-ink-600 dark:text-ink-200">Level {level.level}</span>
                <span className="text-ink-400">{level.into}/{level.needed} XP to level {level.level + 1}</span>
              </div>
              <ProgressBar value={(level.into / level.needed) * 100} />
            </div>
          </div>
        </Card>
      </Reveal>

      <Reveal delay={60}>
        <Card className="mt-4 p-6">
          <p className="mb-3 flex items-center gap-2 font-bold text-ink-900 dark:text-white"><CalendarDays size={16} className="text-accent-500" /> Learning calendar</p>
          <div className="overflow-x-auto pb-1">
            <Heatmap weeks={heatmapWeeks} today={todayKey()} />
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-ink-400">
            <span>Less</span>
            {[0.2, 0.4, 0.6, 0.8, 1].map((o) => (
              <span key={o} className="h-2.5 w-2.5 rounded-[3px] bg-accent-500" style={{ opacity: o }} />
            ))}
            <span>More</span>
          </div>
        </Card>
      </Reveal>

      <Reveal delay={100}>
        <Card className="mt-4 p-6">
          <p className="mb-1 flex items-center gap-2 font-bold text-ink-900 dark:text-white"><Trophy size={16} className="text-warning-500" /> Achievements</p>
          <p className="mb-4 text-[12.5px] text-ink-400">{earned.size}/{BADGES.length} unlocked</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {BADGES.map((b) => {
              const unlocked = earned.has(b.id);
              return (
                <div key={b.id} className={`rounded-2xl border p-4 text-center transition-all ${unlocked ? "border-accent-500/30 bg-accent-500/5" : "border-ink-200 dark:border-ink-700 opacity-45 grayscale"}`}>
                  <span className="text-3xl">{b.emoji}</span>
                  <p className="mt-2 text-[13px] font-bold text-ink-900 dark:text-white">{b.name}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-ink-400">{b.description}</p>
                  {unlocked && <Chip tone="success" className="mt-2">Unlocked</Chip>}
                </div>
              );
            })}
          </div>
        </Card>
      </Reveal>

      {showAssessment && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={() => setShowAssessment(false)} />
          <Card className="relative w-full max-w-md p-6">
            <SectionLabel>Your assessment</SectionLabel>
            <div className="mt-3 flex flex-col gap-2.5 text-[13.5px]">
              <div className="flex justify-between"><span className="text-ink-400">Python level</span><Chip tone="accent">{progress.assessment?.python ?? "beginner"}</Chip></div>
              <div className="flex justify-between"><span className="text-ink-400">DSA level</span><Chip tone="accent">{progress.assessment?.dsa ?? "beginner"}</Chip></div>
              <div className="flex justify-between"><span className="text-ink-400">Target timeline</span><Chip>{progress.assessment?.timeline ?? "6 months"}</Chip></div>
              <div className="flex justify-between"><span className="text-ink-400">Preferred difficulty</span><Chip tone="warning">{progress.assessment?.preferredDifficulty ?? "easy"}</Chip></div>
              <div className="flex justify-between"><span className="text-ink-400">Known topics</span><span className="text-ink-500">{progress.assessment?.knownTopics.length ?? 0}</span></div>
            </div>
            <Button className="mt-4 w-full" variant="secondary" onClick={() => setShowAssessment(false)}>Close</Button>
          </Card>
        </div>
      )}
    </div>
  );
}
