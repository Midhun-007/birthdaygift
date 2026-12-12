import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { DAILY_QUESTIONS, SITE_CONFIG } from './content/config';
import { loadProgress, resetProgress, saveProgress } from './utils/storage';
import { getEffectiveNow } from './utils/dateUtils';
import { playPoolVoice, playVoice } from './utils/audio';

import { AmbientBackground } from './components/AmbientBackground';
import { TopBar } from './components/TopBar';
import { VoiceToast } from './components/VoiceToast';
import { GateScreen } from './components/GateScreen';
import { CalendarScreen } from './components/CalendarScreen';
import { DailyPuzzleScreen } from './components/DailyPuzzleScreen';
import { CodebookModal } from './components/CodebookModal';
import { BirthdayUnlockCinematic } from './components/BirthdayUnlockCinematic';
import { BirthdayHomeScreen } from './components/BirthdayHomeScreen';
import { MemoriesScreen } from './components/MemoriesScreen';
import { GamesScreen } from './components/GamesScreen';
import { LoveCipherScreen } from './components/LoveCipherScreen';
import { ChestScreen } from './components/ChestScreen';
import { DevPanelModal } from './components/DevPanelModal';

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [screen, setScreen] = useState(() =>
    loadProgress().gateUnlocked ? 'calendar' : 'gate'
  );
  const [activeDayId, setActiveDayId] = useState(null);
  const [codebookOpen, setCodebookOpen] = useState(false);
  const [devPanelOpen, setDevPanelOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [osReducedMotion, setOsReducedMotion] = useState(false);

  const toastTimerRef = useRef(null);

  // Listen to OS prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setOsReducedMotion(mq.matches);
    const listener = (e) => setOsReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  // Persist progress whenever it changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const effectiveReducedMotion = osReducedMotion || progress.devReducedMotion;
  const effectiveNow = getEffectiveNow(progress.devFakeDate);

  const showVoiceCaption = useCallback((text, key) => {
    if (!text) return;
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    const tone = key && key.toLowerCase().includes('wrong') ? 'wrong' : 'correct';
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const triggerVoice = useCallback(
    (key) => {
      playVoice(key, {
        muted: progress.muted,
        onCaption: showVoiceCaption,
      });
    },
    [progress.muted, showVoiceCaption]
  );

  const triggerPoolVoice = useCallback(
    (poolType) => {
      playPoolVoice(poolType, {
        muted: progress.muted,
        onCaption: showVoiceCaption,
      });
    },
    [progress.muted, showVoiceCaption]
  );

  const updateProgress = (updater) => {
    setProgress((prev) =>
      typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }
    );
  };

  const handleSolvedDay = (dayId, code) => {
    updateProgress((prev) => ({
      ...prev,
      solvedDays: { ...prev.solvedDays, [dayId]: code },
    }));
  };

  const handleOpenBirthday = () => {
    if (!progress.birthdayIntroSeen) {
      setScreen('birthday-cinematic');
    } else {
      setScreen('birthday-home');
    }
  };

  const handleMarkAllSolved = () => {
    const allSolved = {};
    DAILY_QUESTIONS.forEach((q) => {
      allSolved[q.id] = q.code;
    });
    updateProgress({ solvedDays: allSolved });
  };

  const handleResetAll = () => {
    const fresh = resetProgress();
    setProgress(fresh);
    setActiveDayId(null);
    setCodebookOpen(false);
    setDevPanelOpen(false);
    setScreen('gate');
  };

  const solvedCount = Object.keys(progress.solvedDays).length;
  const showTopBar = screen !== 'gate' && screen !== 'birthday-cinematic';

  const pageTransition = effectiveReducedMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.15 } }
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -10 },
        transition: { duration: 0.28, ease: 'easeOut' },
      };

  return (
    <MotionConfig reducedMotion={effectiveReducedMotion ? 'always' : 'user'}>
      <div
        className={`min-h-dvh relative text-cream ${
          effectiveReducedMotion ? 'reduced-motion' : ''
        }`}
      >
        <AmbientBackground reducedMotion={effectiveReducedMotion} />

        {showTopBar && (
          <TopBar
            solvedCount={solvedCount}
            totalPuzzles={DAILY_QUESTIONS.length}
            muted={progress.muted}
            onToggleMute={() => updateProgress((p) => ({ ...p, muted: !p.muted }))}
            onOpenCodebook={() => setCodebookOpen(true)}
            onLogoTapTrigger={() => setDevPanelOpen(true)}
            devFakeDate={progress.devFakeDate}
          />
        )}

        <main className="relative z-10">
          <AnimatePresence mode="wait">
            {screen === 'gate' && (
              <motion.div key="gate" {...pageTransition}>
                <GateScreen
                  onUnlock={() => {
                    updateProgress({ gateUnlocked: true });
                    setScreen('calendar');
                  }}
                  onTriggerVoice={triggerVoice}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}

            {screen === 'calendar' && (
              <motion.div key="calendar" {...pageTransition}>
                <CalendarScreen
                  effectiveNow={effectiveNow}
                  solvedDays={progress.solvedDays}
                  onSelectDay={(id) => {
                    setActiveDayId(id);
                    setScreen('puzzle');
                  }}
                  onOpenBirthday={handleOpenBirthday}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}

            {screen === 'puzzle' && (
              <motion.div key={`puzzle-${activeDayId}`} {...pageTransition}>
                <DailyPuzzleScreen
                  dayId={activeDayId}
                  solvedDays={progress.solvedDays}
                  onSolved={handleSolvedDay}
                  onBack={() => setScreen('calendar')}
                  onTriggerPoolVoice={triggerPoolVoice}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}

            {screen === 'birthday-cinematic' && (
              <motion.div key="birthday-cinematic" {...pageTransition}>
                <BirthdayUnlockCinematic
                  onComplete={() => {
                    updateProgress({ birthdayIntroSeen: true });
                    setScreen('birthday-home');
                  }}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}

            {screen === 'birthday-home' && (
              <motion.div key="birthday-home" {...pageTransition}>
                <BirthdayHomeScreen
                  onBackToCalendar={() => setScreen('calendar')}
                  onOpenSection={(section) => setScreen(section)}
                  scratchSolved={progress.scratchSolved}
                  matchupSolved={progress.matchupSolved}
                  cipherCompleted={progress.cipherCompleted}
                  chestUnlocked={progress.chestUnlocked}
                  solvedCount={solvedCount}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}

            {screen === 'memories' && (
              <motion.div key="memories" {...pageTransition}>
                <MemoriesScreen
                  onBack={() => setScreen('birthday-home')}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}

            {screen === 'games' && (
              <motion.div key="games" {...pageTransition}>
                <GamesScreen
                  onBack={() => setScreen('birthday-home')}
                  scratchSolved={progress.scratchSolved}
                  matchupSolved={progress.matchupSolved}
                  onScratchSolved={() => updateProgress({ scratchSolved: true })}
                  onMatchupSolved={() => updateProgress({ matchupSolved: true })}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}

            {screen === 'cipher' && (
              <motion.div key="cipher" {...pageTransition}>
                <LoveCipherScreen
                  solvedDays={progress.solvedDays}
                  scratchSolved={progress.scratchSolved}
                  cipherPlaced={progress.cipherPlaced}
                  cipherCompleted={progress.cipherCompleted}
                  onPlaceSlot={(slot, keyId) =>
                    updateProgress((p) => ({
                      ...p,
                      cipherPlaced: { ...p.cipherPlaced, [slot]: keyId },
                    }))
                  }
                  onCipherComplete={() =>
                    updateProgress({ cipherCompleted: true })
                  }
                  onBack={() => setScreen('birthday-home')}
                  onTriggerVoice={triggerVoice}
                  muted={progress.muted}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}

            {screen === 'chest' && (
              <motion.div key="chest" {...pageTransition}>
                <ChestScreen
                  chestUnlocked={progress.chestUnlocked}
                  onChestUnlock={() => updateProgress({ chestUnlocked: true })}
                  onBack={() => setScreen('birthday-home')}
                  onTriggerVoice={triggerVoice}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <CodebookModal
          isOpen={codebookOpen}
          onClose={() => setCodebookOpen(false)}
          solvedDays={progress.solvedDays}
          scratchSolved={progress.scratchSolved}
          reducedMotion={effectiveReducedMotion}
        />

        <DevPanelModal
          isOpen={devPanelOpen}
          onClose={() => setDevPanelOpen(false)}
          devFakeDate={progress.devFakeDate}
          devReducedMotion={progress.devReducedMotion}
          onSetFakeDate={(d) => updateProgress({ devFakeDate: d })}
          onMarkAllSolved={handleMarkAllSolved}
          onUnlockScratch={() => updateProgress({ scratchSolved: true })}
          onResetAll={handleResetAll}
          onToggleReducedMotion={() =>
            updateProgress((p) => ({
              ...p,
              devReducedMotion: !p.devReducedMotion,
            }))
          }
        />

        <VoiceToast toast={toast} />
      </div>
    </MotionConfig>
  );
}
