import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { themeSurface } from '../utils/themeColor';
import { ALGO_LABS } from './AlgoLabView';
import { BlueprintTapeCorners } from './ThemeDecorations';
import { DSA_TOPICS, TOPIC_WEEKS } from '../data/dsaQuestContent';
import { BUILTIN_PLAYGROUND_PROBLEMS } from '../data/playgroundProblems';
import { MINI_GAMES } from '../games/gameCatalog';
import { IMPLEMENTED_ENGINES } from '../engines/registry';
import { LanguageKey } from '../types/trace';
import { BigOOwl, ByteBot, NodeFox, StackCat } from './CartoonCharacters';
import { TreeTraversalHeroCard } from './TreeTraversalHeroCard';

interface EditorialHomeViewProps {
  language: LanguageKey;
  onLanguageChange: (lang: LanguageKey) => void;
  completedTopics: string[];
  solvedPlaygroundCount: number;
  onOpenTopics: (slug?: string) => void;
  onOpenLab: (slug?: string) => void;
  onOpenPlayground: (slug?: string) => void;
  onOpenStudio: (algorithmId?: string) => void;
  onOpenGames: (slug?: string) => void;
  onOpenPatterns: () => void;
  onOpenOops: () => void;
  onOpenCheatsheet: () => void;
  onOpenArena: () => void;
  totalXp: number;
}

export const EditorialHomeView: React.FC<EditorialHomeViewProps> = ({
  completedTopics,
  solvedPlaygroundCount,
  onOpenTopics,
  onOpenLab,
  onOpenPlayground,
  onOpenStudio,
  onOpenGames,
  onOpenPatterns,
  onOpenOops,
  onOpenCheatsheet,
  onOpenArena,
  totalXp,
}) => {
  const { isDark } = useTheme();
  const doneSet = useMemo(() => new Set(completedTopics), [completedTopics]);
  const featuredGames = useMemo(() => MINI_GAMES.slice(0, 10), []);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* ===== HERO ===== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="pill bg-[#fff4c2] px-3 py-1 text-xs font-mono">
                ✨ 5 languages · Cartoon analogies · Zero boring slides
              </span>
              {totalXp > 0 && (
                <span className="pill bg-[#8fe3a8] px-3 py-1 text-xs font-mono tabular-nums">
                  🏆 {totalXp} XP
                </span>
              )}
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold text-[#1f1d2b] leading-[1.06] tracking-tight">
              Learn DSA by{' '}
              <span className="inline-block bg-[#ffd84d] border-[2.5px] border-[#1f1d2b] shadow-[4px_4px_0_#1f1d2b] rounded-2xl px-3 py-0.5 -rotate-1">
                watching,
              </span>{' '}
              <span className="inline-block bg-[#8ecbff] border-[2.5px] border-[#1f1d2b] shadow-[4px_4px_0_#1f1d2b] rounded-2xl px-3 py-0.5 rotate-1">
                racing
              </span>{' '}
              &amp;{' '}
              <span className="inline-block bg-[#8fe3a8] border-[2.5px] border-[#1f1d2b] shadow-[4px_4px_0_#1f1d2b] rounded-2xl px-3 py-0.5 -rotate-1">
                playing.
              </span>
            </h1>

            <p className="text-lg text-[#4a4760] max-w-xl leading-relaxed">
              Run brute force, HashMap and two-pointer solutions on the same input, step through{' '}
              <b className="text-[#1f1d2b]">{IMPLEMENTED_ENGINES.length} visualizer engines</b> in
              5 languages, and master algorithms across{' '}
              <b className="text-[#1f1d2b]">{MINI_GAMES.length} playable games</b> + 10 canvas
              adventure worlds.
            </p>

            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => onOpenGames()} className="btn bg-[#ffd84d]">
                🎮 Open Play Hub ({MINI_GAMES.length} Games + Code)
              </button>
              <button type="button" onClick={() => onOpenLab('two-sum')} className="btn bg-[#8ecbff]">
                🧪 Two Sum, 3 ways
              </button>
              <button type="button" onClick={() => onOpenTopics()} className="btn bg-[#ece6ff]">
                📚 22 Topics
              </button>
              <button type="button" onClick={() => onOpenStudio()} className="btn bg-white">
                🔬 200 Studio Engines
              </button>
            </div>

            {/* Playful Mascot Crew Strip */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <div className="inline-flex items-end gap-4 pr-2">
                <ByteBot size={60} crowned={totalXp >= 150} />
                <NodeFox size={58} />
                <StackCat size={58} />
                <BigOOwl size={58} />
              </div>
              <div className="text-xs font-mono font-bold text-[#4a4760]">
                Meet <b className="text-[#1f1d2b]">ByteBot, NodeFox, StackCat &amp; Big-O Owl</b> — hover or click your study crew!
              </div>
            </div>

            {/* Stat Strip */}
            <div className="flex flex-wrap gap-2.5 pt-1 text-xs font-mono font-bold">
              <span className="pill bg-white px-3 py-1">21-topic playground</span>
              <span className="pill bg-white px-3 py-1">22 topics</span>
              <span className="pill bg-white px-3 py-1">6 racing labs</span>
              <span className="pill bg-white px-3 py-1">{IMPLEMENTED_ENGINES.length} studio engines</span>
              <span className="pill bg-white px-3 py-1">{MINI_GAMES.length} games</span>
            </div>
          </div>

          {/* Right Tilted Cartoon Complexity Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="card p-5 bg-[#ffe0e0] rotate-[-1.5deg] card-hover">
              <div className="flex items-center justify-between font-mono text-sm font-bold">
                <span>for i… for j…</span>
                <span className="pill bg-white px-2.5 py-0.5 text-xs">O(n²) 🐌</span>
              </div>
              <p className="text-xs text-[#4a4760] mt-1">Brute force checks every single pair.</p>
            </div>

            <div className="card p-5 bg-[#dcf8e5] rotate-[1.4deg] card-hover ml-4">
              <div className="flex items-center justify-between font-mono text-sm font-bold">
                <span>seen.get(target − x)</span>
                <span className="pill bg-white px-2.5 py-0.5 text-xs">O(n) ⚡</span>
              </div>
              <p className="text-xs text-[#4a4760] mt-1">HashMap trades O(n) space for instant lookups.</p>
            </div>

            <div className="card p-5 bg-[#ddf0ff] rotate-[-1deg] card-hover">
              <div className="flex items-center justify-between font-mono text-sm font-bold">
                <span>lo + (hi − lo) / 2</span>
                <span className="pill bg-white px-2.5 py-0.5 text-xs">O(log n) 🚀</span>
              </div>
              <p className="text-xs text-[#4a4760] mt-1">Halves the search space every iteration.</p>
            </div>

            <div className="card p-5 bg-[#ece6ff] rotate-[1.2deg] card-hover ml-3">
              <div className="flex items-center justify-between font-mono text-sm font-bold">
                <span>dp[i] = dp[i−1] + dp[i−2]</span>
                <span className="pill bg-white px-2.5 py-0.5 text-xs">DP 🧠</span>
              </div>
              <p className="text-xs text-[#4a4760] mt-1">Remembers sub-answers instead of repeating work.</p>
            </div>
          </div>
        </section>

        {/* ===== DSA PLAYGROUND HYBRID SHOWCASE ===== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 card relative p-6 sm:p-8 bg-[#dcf8e5] space-y-4">
            <BlueprintTapeCorners />
            <span className="pill bg-white px-3 py-1 text-xs font-mono">
              💻 DSA PLAYGROUND · {solvedPlaygroundCount}/{BUILTIN_PLAYGROUND_PROBLEMS.length} SOLVED
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1f1d2b] leading-tight">
              Code it. See it. Master it.
            </h2>
            <p className="text-base text-[#4a4760] leading-relaxed">
              Our unique hybrid pairs the playful cartoon learning studio with a sleek{' '}
              <b className="text-[#1f1d2b]">dark in-browser coding workbench</b>: 21 topics in
              learning order, 6-language tabs (TS, JS, Python, Java, C++, C), live browser test
              execution, spoiler-protected solutions, Quick Sandbox, and Custom Problems.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button type="button" onClick={() => onOpenPlayground()} className="btn bg-[#ffd84d]">
                Open Playground →
              </button>
              <button
                type="button"
                onClick={() => onOpenPlayground('pair-with-target-sum')}
                className="btn bg-white"
              >
                Try Pair With Target Sum
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <TreeTraversalHeroCard />
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1f1d2b]">
            🗺️ How DSA Quest × ALGOVISTA works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: '📚', title: '1. Understand', bg: '#fff4c2', desc: 'A cartoon analogy, the concept, when to use it, and Java / C++ / Python code.', onClick: () => onOpenTopics() },
              { icon: '🎬', title: '2. Watch', bg: '#ddf0ff', desc: 'Step through all 200 engines with exact 5-language code line highlighting.', onClick: () => onOpenStudio() },
              { icon: '📈', title: '3. Measure', bg: '#dcf8e5', desc: 'Race brute force vs optimal on growing inputs and see real operation counts.', onClick: () => onOpenLab() },
              { icon: '🎮', title: '4. Play', bg: '#ffe1ee', desc: `${MINI_GAMES.length} playable games (including 10 Game of DSA canvas worlds) turning patterns into muscle memory.`, onClick: () => onOpenGames() },
            ].map((s) => (
              <button
                key={s.title}
                type="button"
                onClick={s.onClick}
                className="card card-hover p-5 text-left space-y-2"
                style={{ backgroundColor: themeSurface(s.bg, isDark) }}
              >
                <div className="text-3xl">{s.icon}</div>
                <h3 className="text-xl font-bold text-[#1f1d2b]">{s.title}</h3>
                <p className="text-sm text-[#4a4760] leading-relaxed">{s.desc}</p>
              </button>
            ))}
          </div>
        </section>

        {/* ===== SAME PROBLEM, DIFFERENT ALGORITHMS (6 LABS) ===== */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f1d2b]">
              🧪 Same problem, different algorithms
            </h2>
            <button type="button" onClick={() => onOpenLab()} className="btn btn-sm bg-white">
              all 6 labs <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALGO_LABS.map((lab) => (
              <button
                key={lab.slug}
                type="button"
                onClick={() => onOpenLab(lab.slug)}
                className="card card-hover p-5 text-left space-y-3"
                style={{ backgroundColor: themeSurface(lab.bg, isDark) }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{lab.icon}</span>
                  <span className="pill bg-white px-2.5 py-0.5 text-[10px] font-mono">{lab.difficulty}</span>
                </div>
                <div className="text-xl font-bold text-[#1f1d2b]">{lab.title}</div>
                <div className="space-y-1.5">
                  {lab.approaches.map((a) => (
                    <div key={a.name} className="flex items-center justify-between text-xs bg-white/85 border border-[#1f1d2b] rounded-lg px-2.5 py-1">
                      <span className="truncate font-medium">{a.name}</span>
                      <span className="font-mono font-bold ml-2 shrink-0">{a.bigO}</span>
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ===== WHICH ALGO? BANNER ===== */}
        <section className="card p-6 sm:p-8 bg-[#ece6ff] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f1d2b]">
              🧭 “Which algorithm do I use here?”
            </h2>
            <p className="text-base text-[#4a4760]">
              Sorted → binary search or two pointers. Contiguous → sliding window. Number of ways →
              DP. Grid → BFS/DFS. Answer two quick questions and jump straight to the right lever.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button type="button" onClick={onOpenPatterns} className="btn bg-[#ffd84d]">
              Open Pattern Finder
            </button>
            <button type="button" onClick={() => onOpenGames('pattern-detective')} className="btn bg-white">
              🕵️ Pattern Detective
            </button>
          </div>
        </section>

        {/* ===== GAMES SHOWCASE ===== */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f1d2b]">
              🎮 Fun games, real skills
            </h2>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => onOpenGames()} className="btn btn-sm bg-[#ffd84d]">
                all {MINI_GAMES.length} games <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button type="button" onClick={onOpenArena} className="btn btn-sm bg-[#8ecbff]">
                ⚔️ 10 Adventure Worlds
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {featuredGames.map((g) => (
              <button
                key={g.slug}
                type="button"
                onClick={() => onOpenGames(g.slug)}
                className="card-flat card-hover p-4 bg-white text-left space-y-2"
              >
                <div className="text-2xl">{g.icon}</div>
                <div className="font-bold text-sm text-[#1f1d2b] leading-tight">{g.title}</div>
                <div className="text-[11px] font-mono text-[#77738c]">{g.skill}</div>
              </button>
            ))}
          </div>
        </section>

        {/* ===== 6-WEEK ROADMAP (22 TOPICS) ===== */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f1d2b]">
              🛣️ The 6-week roadmap
            </h2>
            <span className="pill bg-[#8fe3a8] px-3 py-1 text-xs font-mono">
              {doneSet.size} / {DSA_TOPICS.length} done
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TOPIC_WEEKS.map((week) => {
              const items = DSA_TOPICS.filter((t) => t.week === week);
              return (
                <div key={week} className="card p-5 bg-[#fffdf7] space-y-3">
                  <div className="text-base font-bold text-[#1f1d2b]">{week}</div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((t) => (
                      <button
                        key={t.slug}
                        type="button"
                        onClick={() => onOpenTopics(t.slug)}
                        className={`px-2.5 py-1.5 rounded-[10px] border-2 border-[#1f1d2b] text-xs font-semibold transition-transform hover:-translate-y-0.5 ${
                          doneSet.has(t.slug) ? 'bg-[#8fe3a8]' : 'bg-white hover:bg-[#fff4c2]'
                        }`}
                      >
                        {t.icon} {t.title}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===== EXTRA RESOURCES STRIP ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button type="button" onClick={onOpenOops} className="card card-hover p-5 bg-[#ffe8d6] text-left flex items-center gap-4">
            <span className="text-4xl">🧱</span>
            <div>
              <div className="font-bold text-lg text-[#1f1d2b]">OOPs for DSA Interviews</div>
              <div className="text-sm text-[#4a4760]">4 pillars with cartoon analogies in Java, C++ &amp; Python.</div>
            </div>
          </button>
          <button type="button" onClick={onOpenCheatsheet} className="card card-hover p-5 bg-[#dcf8e5] text-left flex items-center gap-4">
            <span className="text-4xl">📝</span>
            <div>
              <div className="font-bold text-lg text-[#1f1d2b]">Fridge-Door Cheatsheet</div>
              <div className="text-sm text-[#4a4760]">Big-O curve, Java ↔ C++ ↔ Python ↔ Rust collections &amp; sorting facts.</div>
            </div>
          </button>
        </div>

        {/* ===== FOOTER ===== */}
        <footer className="card p-6 bg-[#fff4c2] text-center space-y-3 mb-6">
          <div className="flex items-end justify-center gap-5 pt-3">
            <ByteBot size={48} float={false} crowned={totalXp >= 150} />
            <NodeFox size={46} float={false} />
            <StackCat size={46} float={false} />
            <BigOOwl size={46} float={false} />
          </div>
          <p className="font-hand text-2xl text-[#1f1d2b]">
            “Consistency is the real algorithm. Brute force first, then optimize. Think out loud, and have fun!” 🚀
          </p>
          <p className="text-xs font-mono text-[#4a4760]">
            ALGOVISTA × DSA Quest — 22 topics · 6 racing labs · 200 visualizers · {MINI_GAMES.length} playable games (10 Game of DSA canvas worlds)
          </p>
        </footer>
      </div>
    </div>
  );
};
