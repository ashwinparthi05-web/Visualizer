import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  Flame,
  FlaskConical,
  Globe,
  Lightbulb,
  Lock,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  Trash2,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { themeSurface } from '../utils/themeColor';
import { RichText } from './RichText';
import {
  BUILTIN_PLAYGROUND_PROBLEMS,
  PLAYGROUND_TOPICS,
  PlaygroundProblem,
  PlaygroundSaveState,
  getPlaygroundTopic,
} from '../data/playgroundProblems';
import { playErrorBuzz, playSuccessFanfare } from '../utils/audio';
import {
  PLAYGROUND_LANG_META,
  PLAYGROUND_LANG_ORDER,
  PlaygroundDifficulty,
  PlaygroundLang,
  PlaygroundRunResult,
  PlaygroundTestCase,
  runPlaygroundTests,
  runSandboxSnippet,
} from '../utils/playgroundRunner';
import { ByteBot, MascotSpeech } from './CartoonCharacters';
import { TreeTraversalHeroCard } from './TreeTraversalHeroCard';

interface PlaygroundViewProps {
  activeProblemSlug: string | null;
  saveState: PlaygroundSaveState;
  embedded?: boolean;
  onSelectProblem: (slug: string | null) => void;
  onSolveProblem: (slug: string, xpReward: number) => void;
  onSaveDraft: (draftKey: string, code: string) => void;
  onAddCustomProblem: (problem: PlaygroundProblem) => void;
  onDeleteCustomProblem: (slug: string) => void;
  onOpenStudio: (algoId: string) => void;
}

const DIFF_BADGE_BG: Record<PlaygroundDifficulty, string> = {
  'Warm-up': '#e7e4f0',
  Easy: '#dcf8e5',
  Medium: '#ddf0ff',
  Hard: '#fff4c2',
  Expert: '#ffe0e0',
};

const SANDBOX_PRESETS: Array<{ label: string; lang: 'typescript' | 'javascript'; code: string }> = [
  {
    label: 'Two Pointers',
    lang: 'typescript',
    code: `function pairSum(nums: number[], target: number): number[] {\n  const s = [...nums].sort((a, b) => a - b);\n  let l = 0, r = s.length - 1;\n  while (l < r) {\n    const sum = s[l] + s[r];\n    if (sum === target) return [s[l], s[r]];\n    if (sum < target) l++; else r--;\n  }\n  return [];\n}\nconsole.log('Result:', pairSum([4, 1, 7, 2, 9], 9));`,
  },
  {
    label: 'BFS Levels',
    lang: 'javascript',
    code: `const adj = { A: ['B','C'], B: ['D'], C: ['D','E'], D: [], E: [] };\nconst q = ['A'], seen = new Set(['A']), order = [];\nwhile (q.length) {\n  const u = q.shift(); order.push(u);\n  for (const v of adj[u]) if (!seen.has(v)) { seen.add(v); q.push(v); }\n}\nconsole.log('BFS Order:', order);`,
  },
  {
    label: 'Coin Change DP',
    lang: 'typescript',
    code: `const coins: number[] = [1, 3, 4], amount = 6;\nconst dp: number[] = new Array<number>(amount + 1).fill(Infinity);\ndp[0] = 0;\nfor (let a = 1; a <= amount; a++)\n  for (const c of coins)\n    if (a >= c) dp[a] = Math.min(dp[a], dp[a - c] + 1);\nconsole.log('dp table:', dp);\nconsole.log('min coins for 6 =', dp[6]);`,
  },
];

const DIFF_ORDER: PlaygroundDifficulty[] = ['Warm-up', 'Easy', 'Medium', 'Hard', 'Expert'];

export const PlaygroundView: React.FC<PlaygroundViewProps> = ({
  activeProblemSlug,
  saveState,
  embedded = false,
  onSelectProblem,
  onSolveProblem,
  onSaveDraft,
  onAddCustomProblem,
  onDeleteCustomProblem,
  onOpenStudio,
}) => {
  const { isDark } = useTheme();
  const allProblems = useMemo(
    () => [...saveState.customProblems, ...BUILTIN_PLAYGROUND_PROBLEMS],
    [saveState.customProblems]
  );

  const solvedSet = useMemo(() => new Set(saveState.solvedSlugs), [saveState.solvedSlugs]);

  const activeProblem = useMemo(
    () => (activeProblemSlug ? allProblems.find((p) => p.slug === activeProblemSlug) : undefined),
    [activeProblemSlug, allProblems]
  );

  // Hub filters & modals
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [diffFilter, setDiffFilter] = useState<'All' | PlaygroundDifficulty>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sandboxOpen, setSandboxOpen] = useState<boolean>(false);
  const [customOpen, setCustomOpen] = useState<boolean>(false);

  // Quick Sandbox state
  const [sbLang, setSbLang] = useState<'typescript' | 'javascript'>('typescript');
  const [sbCode, setSbCode] = useState<string>(SANDBOX_PRESETS[0].code);
  const [sbResult, setSbResult] = useState<{ logs: string[]; error?: string; durationMs: number } | null>(null);

  // Custom Problem Creator state
  const [cpTitle, setCpTitle] = useState('');
  const [cpTopic, setCpTopic] = useState('arrays');
  const [cpDiff, setCpDiff] = useState<PlaygroundDifficulty>('Easy');
  const [cpFn, setCpFn] = useState('solve');
  const [cpDesc, setCpDesc] = useState('Return the sum of all even numbers in the array.');
  const [cpStarter, setCpStarter] = useState('function solve(nums: number[]): number {\n  return 0;\n}');
  const [cpTests, setCpTests] = useState(
    '[{"args":[[1,2,3,4]],"expected":6},{"args":[[5,7]],"expected":0},{"args":[[2,10,-4]],"expected":8}]'
  );
  const [cpError, setCpError] = useState<string | null>(null);

  // Workbench state
  const [lang, setLang] = useState<PlaygroundLang>('typescript');
  const [leftTab, setLeftTab] = useState<'problem' | 'guide' | 'solutions'>('problem');
  const [bottomTab, setBottomTab] = useState<'tests' | 'custom' | 'console'>('tests');
  const [hintLevel, setHintLevel] = useState<number>(0);
  const [solutionUnlocked, setSolutionUnlocked] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [runResult, setRunResult] = useState<PlaygroundRunResult | null>(null);
  const [customArgsRaw, setCustomArgsRaw] = useState<string>('');
  const [customRunOut, setCustomRunOut] = useState<{ ok: boolean; value: string; ms: number } | null>(null);
  const [justSolved, setJustSolved] = useState<boolean>(false);

  const editorRef = useRef<HTMLTextAreaElement>(null);

  const handleOpenProblem = (slug: string) => {
    setRunResult(null);
    setHintLevel(0);
    setSolutionUnlocked(false);
    setJustSolved(false);
    setLeftTab('problem');
    setBottomTab('tests');
    setCustomRunOut(null);
    const target = allProblems.find((p) => p.slug === slug);
    setCustomArgsRaw(target?.testCases[0] ? JSON.stringify(target.testCases[0].args) : '[]');
    onSelectProblem(slug);
  };

  const handleCopy = (text: string, key: string) => {
    try {
      navigator.clipboard?.writeText(text);
    } catch {
      // ignore
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1500);
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    setCpError(null);
    if (!cpTitle.trim()) { setCpError('Please enter a problem title.'); return; }
    if (!/^[A-Za-z_$][\w$]*$/.test(cpFn.trim())) { setCpError('Function name must be a valid JS/TS identifier.'); return; }
    let parsedTests: Array<{ args: unknown[]; expected: unknown }>;
    try {
      const raw = JSON.parse(cpTests);
      if (!Array.isArray(raw) || raw.length === 0) throw new Error('Provide a non-empty JSON array.');
      parsedTests = raw;
    } catch (err) {
      setCpError(`Invalid test JSON: ${err instanceof Error ? err.message : String(err)}`);
      return;
    }
    const slug =
      'custom-' +
      cpTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') +
      '-' +
      Date.now().toString(36).slice(-4);
    const tcs: PlaygroundTestCase[] = parsedTests.map((t, idx) => ({
      label: `Case ${idx + 1}`,
      args: Array.isArray(t.args) ? t.args : [t.args],
      expected: t.expected,
    }));
    const topic = getPlaygroundTopic(cpTopic);
    const newProb: PlaygroundProblem = {
      slug,
      title: cpTitle.trim(),
      topicId: cpTopic,
      difficulty: cpDiff,
      functionName: cpFn.trim(),
      signatureLabel: `${cpFn.trim()}(...)`,
      timeComplexity: 'Custom',
      spaceComplexity: 'Custom',
      xpReward: 50,
      studioAlgoId: topic?.studioAlgoId ?? 'kadane-max-subarray',
      isCustom: true,
      summary: cpDesc.trim() || 'Custom user problem.',
      constraints: ['User-defined JSON test cases'],
      hints: ['Use console.log() to inspect intermediate values.', 'Match the expected JSON output type exactly.'],
      examples: tcs.slice(0, 2).map((t) => ({ input: JSON.stringify(t.args), output: JSON.stringify(t.expected) })),
      testCases: tcs,
      starterCode: {
        typescript: cpStarter,
        javascript: cpStarter.replace(/:\s*[^=,)]+/g, ''),
        python: `def ${cpFn.trim()}(*args):\n    pass`,
        java: `// Custom Java reference`,
        cpp: `// Custom C++ reference`,
        c: `// Custom C reference`,
      },
      solutionCode: {
        typescript: cpStarter,
        javascript: cpStarter,
        python: `# Write your custom Python solution`,
        java: `// Write your custom Java solution`,
        cpp: `// Write your custom C++ solution`,
        c: `// Write your custom C solution`,
      },
    };
    onAddCustomProblem(newProb);
    setCustomOpen(false);
    setCpTitle('');
    handleOpenProblem(newProb.slug);
  };

  // ==================== WORKBENCH VIEW (/playground/:slug) ====================
  if (activeProblem) {
    const topic = getPlaygroundTopic(activeProblem.topicId);
    const draftKey = `${activeProblem.slug}:${lang}`;
    const code = saveState.codeDrafts[draftKey] ?? activeProblem.starterCode[lang];
    const lineCount = Math.max(12, code.split('\n').length);
    const isSolved = solvedSet.has(activeProblem.slug);
    const pIdx = allProblems.findIndex((p) => p.slug === activeProblem.slug);
    const prevProb = allProblems[(pIdx - 1 + allProblems.length) % allProblems.length];
    const nextProb = allProblems[(pIdx + 1) % allProblems.length];
    const canSeeSolutions = isSolved || solutionUnlocked;

    const handleRunTests = () => {
      const res = runPlaygroundTests(
        code,
        lang,
        activeProblem.functionName,
        activeProblem.testCases,
        activeProblem.unorderedOutput
      );
      setRunResult(res);
      setBottomTab('tests');
      if (!res.executable) return;
      if (res.compileError) {
        playErrorBuzz();
        return;
      }
      if (res.passedCount === res.totalCount && res.totalCount > 0) {
        playSuccessFanfare();
        if (!isSolved) onSolveProblem(activeProblem.slug, activeProblem.xpReward);
        setJustSolved(true);
      } else {
        playErrorBuzz();
      }
    };

    const handleRunCustomInput = () => {
      if (lang !== 'typescript' && lang !== 'javascript') {
        setCustomRunOut({ ok: false, value: 'Switch to TypeScript or JavaScript to run custom inputs.', ms: 0 });
        return;
      }
      try {
        const args = JSON.parse(customArgsRaw || '[]');
        const res = runPlaygroundTests(code, lang, activeProblem.functionName, [
          { label: 'Custom', args: Array.isArray(args) ? args : [args], expected: null },
        ]);
        if (res.compileError) {
          setCustomRunOut({ ok: false, value: res.compileError, ms: 0 });
        } else {
          const r = res.results[0];
          setCustomRunOut({
            ok: !r.error,
            value: r.error ?? JSON.stringify(r.actual),
            ms: r.durationMs,
          });
        }
      } catch (err) {
        setCustomRunOut({ ok: false, value: `Invalid JSON args: ${err instanceof Error ? err.message : String(err)}`, ms: 0 });
      }
    };

    const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRunTests();
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        const el = e.currentTarget;
        const start = el.selectionStart;
        const end = el.selectionEnd;
        const next = code.slice(0, start) + '  ' + code.slice(end);
        onSaveDraft(draftKey, next);
        window.requestAnimationFrame(() => {
          el.selectionStart = el.selectionEnd = start + 2;
        });
      }
    };

    return (
      <div className="flex-1 flex flex-col overflow-hidden min-h-0">
        {/* Contextual Top Bar */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#fffdf7] border-b-[2.5px] border-[#1f1d2b] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <button type="button" onClick={() => onSelectProblem(null)} className="btn btn-sm bg-white">
              <ArrowLeft className="w-3.5 h-3.5" /> problems
            </button>
            {topic && (
              <span className="pill px-2.5 py-0.5 text-[11px] font-mono" style={{ backgroundColor: themeSurface(topic.bg, isDark) }}>
                {topic.icon} {topic.title}
              </span>
            )}
            <span
              className="pill px-2.5 py-0.5 text-[11px] font-mono"
              style={{ backgroundColor: themeSurface(DIFF_BADGE_BG[activeProblem.difficulty], isDark) }}
            >
              {activeProblem.difficulty}
            </span>
            {isSolved && (
              <span className="pill bg-[#8fe3a8] px-2.5 py-0.5 text-[11px] font-mono inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Solved
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenProblem(prevProb.slug)}
              title={`Previous: ${prevProb.title}`}
              className="btn btn-sm bg-white"
            >
              <ArrowLeft className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => handleOpenProblem(nextProb.slug)}
              title={`Next: ${nextProb.title}`}
              className="btn btn-sm bg-white"
            >
              <ArrowRight className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => onOpenStudio(activeProblem.studioAlgoId)}
              className="btn btn-sm bg-[#8ecbff]"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Watch in Studio</span>
            </button>
          </div>
        </div>

        {/* Main Split Workbench */}
        <div className="flex-1 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-4 p-3 sm:p-4 min-h-0">
          {/* Left Pane: Cartoon Problem Card */}
          <div className="lg:col-span-5 card bg-[#fffdf7] flex flex-col overflow-hidden min-h-[380px]">
            <div className="px-4 pt-3 border-b-2 border-[#1f1d2b] flex items-center gap-1.5 bg-white shrink-0">
              {([
                { id: 'problem', label: 'Problem' },
                { id: 'guide', label: 'Concept Guide' },
                { id: 'solutions', label: canSeeSolutions ? 'Solutions' : '🔒 Solutions' },
              ] as Array<{ id: 'problem' | 'guide' | 'solutions'; label: string }>).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLeftTab(t.id)}
                  className={`px-3 py-2 text-xs font-bold rounded-t-lg border-t-2 border-x-2 -mb-[2px] transition-colors ${
                    leftTab === t.id
                      ? 'bg-[#ffd84d] border-[#1f1d2b] text-[#1f1d2b]'
                      : 'bg-transparent border-transparent text-[#4a4760] hover:text-[#1f1d2b]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {leftTab === 'problem' && (
                <>
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h1 className="text-2xl font-bold text-[#1f1d2b] leading-tight">
                        {activeProblem.title}
                      </h1>
                      <span className="pill bg-[#fff4c2] px-2.5 py-0.5 text-[10px] font-mono shrink-0">
                        +{activeProblem.xpReward} XP
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#4a4760]">
                      <span>Time: <b className="text-[#0f8a5f]">{activeProblem.timeComplexity}</b></span>
                      <span>·</span>
                      <span>Space: <b className="text-[#8b3fd9]">{activeProblem.spaceComplexity}</b></span>
                    </div>
                  </div>

                  <p className="text-sm text-[#1f1d2b] leading-relaxed"><RichText text={activeProblem.summary} /></p>

                  <div className="card-flat bg-[#f4f2fb] p-3 text-xs font-mono text-[#1f1d2b] overflow-x-auto">
                    {activeProblem.signatureLabel}
                  </div>

                  <div className="space-y-2.5">
                    <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4a4760]">
                      Examples
                    </h2>
                    {activeProblem.examples.map((ex, i) => (
                      <div key={i} className="card-flat bg-white p-3 space-y-1 text-xs font-mono">
                        <div><span className="text-[#77738c]">Input: </span><b>{ex.input}</b></div>
                        <div><span className="text-[#77738c]">Output: </span><b className="text-[#0f8a5f]">{ex.output}</b></div>
                        {ex.explanation && (
                          <div className="font-sans text-[#4a4760] pt-0.5">{ex.explanation}</div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#4a4760]">
                      Constraints
                    </h2>
                    <ul className="list-disc list-inside text-xs text-[#4a4760] space-y-1">
                      {activeProblem.constraints.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2 border-t-2 border-dashed border-[#d5d0e3]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#4a4760] flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-[#c2410c]" /> Hints ({hintLevel}/{activeProblem.hints.length})
                      </span>
                      {hintLevel < activeProblem.hints.length && (
                        <button
                          type="button"
                          onClick={() => setHintLevel((h) => h + 1)}
                          className="btn btn-sm bg-[#fff4c2]"
                        >
                          Reveal Hint {hintLevel + 1}
                        </button>
                      )}
                    </div>
                    {activeProblem.hints.slice(0, hintLevel).map((h, i) => (
                      <div key={i} className="card-flat bg-[#fff4c2] p-3 text-xs text-[#1f1d2b]">
                        <b>Hint {i + 1}:</b> <RichText text={h} />
                      </div>
                    ))}
                  </div>

                  {activeProblem.isCustom && (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteCustomProblem(activeProblem.slug);
                        onSelectProblem(null);
                      }}
                      className="btn btn-sm bg-[#ffe0e0] text-[#b91c1c]"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete Custom Problem
                    </button>
                  )}
                </>
              )}

              {leftTab === 'guide' && topic && (
                <div className="space-y-4">
                  <div className="card-flat p-4 space-y-1.5" style={{ backgroundColor: themeSurface(topic.bg, isDark) }}>
                    <div className="text-xs font-mono font-bold uppercase text-[#4a4760]">
                      Topic #{topic.order} Concept Guide
                    </div>
                    <h2 className="text-xl font-bold text-[#1f1d2b]">
                      {topic.icon} {topic.title}
                    </h2>
                    <p className="text-sm text-[#1f1d2b] leading-relaxed">{topic.conceptGuide.intuition}</p>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xs font-mono font-bold uppercase text-[#4a4760]">When to Use</h3>
                    <ul className="space-y-1.5">
                      {topic.conceptGuide.whenToUse.map((w) => (
                        <li key={w} className="card-flat bg-white px-3 py-2 text-xs text-[#1f1d2b]">✅ {w}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xs font-mono font-bold uppercase text-[#4a4760]">Core Template</h3>
                    <pre className="rounded-xl bg-[#fffdf7] text-[#1f1d2b] p-3.5 text-[11px] font-mono overflow-x-auto border-2 border-[#1f1d2b]">
                      {topic.conceptGuide.template}
                    </pre>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xs font-mono font-bold uppercase text-[#4a4760]">Common Pitfalls</h3>
                    <ul className="space-y-1.5">
                      {topic.conceptGuide.pitfalls.map((p) => (
                        <li key={p} className="card-flat bg-[#ffe0e0] px-3 py-2 text-xs text-[#1f1d2b]">⚠️ {p}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenStudio(topic.studioAlgoId)}
                    className="btn bg-[#8ecbff] w-full justify-center"
                  >
                    <FlaskConical className="w-4 h-4" /> Open {topic.title} in Visualizer Studio
                  </button>
                </div>
              )}

              {leftTab === 'solutions' && (
                <div className="space-y-4">
                  {!canSeeSolutions ? (
                    <div className="card-flat bg-[#ece6ff] p-6 text-center space-y-3">
                      <Lock className="w-8 h-8 mx-auto text-[#1f1d2b]" />
                      <h3 className="text-lg font-bold text-[#1f1d2b]">Reference Solutions Locked</h3>
                      <p className="text-xs text-[#4a4760] max-w-xs mx-auto">
                        Like DSA Playground, solutions stay hidden until you pass all tests so you
                        get the real “aha!” moment first.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSolutionUnlocked(true)}
                        className="btn btn-sm bg-white mx-auto"
                      >
                        <Eye className="w-3.5 h-3.5" /> Reveal Anyway
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-[#0f8a5f]">
                          {PLAYGROUND_LANG_META[lang].label} Reference Solution
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(activeProblem.solutionCode[lang], `sol-${lang}`)}
                          className="btn btn-sm bg-white"
                        >
                          {copiedKey === `sol-${lang}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedKey === `sol-${lang}` ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="rounded-xl bg-[#fffdf7] text-[#1f1d2b] p-4 text-xs font-mono overflow-x-auto border-2 border-[#1f1d2b] leading-relaxed">
                        {activeProblem.solutionCode[lang]}
                      </pre>
                      {(lang === 'typescript' || lang === 'javascript') && (
                        <button
                          type="button"
                          onClick={() => onSaveDraft(draftKey, activeProblem.solutionCode[lang])}
                          className="btn btn-sm bg-[#dcf8e5]"
                        >
                          Load into Editor
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Pane: Light Comic Paper Code Editor & Live Test Runner */}
          <div className="lg:col-span-7 card overflow-hidden bg-[#fffdf7] text-[#1f1d2b] flex flex-col min-h-[520px]">
            {/* 6-Language Tab Bar */}
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-[#ece6ff] border-b-2 border-[#1f1d2b] overflow-x-auto shrink-0">
              <div className="flex items-center gap-1">
                {PLAYGROUND_LANG_ORDER.map((k) => {
                  const active = lang === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => {
                        setLang(k);
                        setRunResult(null);
                      }}
                      className={`px-3 py-1.5 rounded-[9px] text-[11px] font-mono tracking-[0.06em] border-2 transition-all whitespace-nowrap ${
                        active
                          ? 'bg-[#ffd84d] text-[#1f1d2b] font-bold border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]'
                          : 'bg-white text-[#4a4760] border-transparent hover:border-[#1f1d2b]'
                      }`}
                    >
                      {PLAYGROUND_LANG_META[k].short}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* File Sub-bar */}
            <div className="px-4 py-2 bg-white border-b-2 border-[#e7e4f0] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-3 text-[11px] font-mono text-[#4a4760]">
                <span className="text-[#1f1d2b] font-bold">
                  {activeProblem.slug}.{PLAYGROUND_LANG_META[lang].ext}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[#0f8a5f] font-semibold">
                  <Globe className="w-3 h-3" />
                  {PLAYGROUND_LANG_META[lang].executable ? 'Runs in your browser' : 'Reference view'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onSaveDraft(draftKey, activeProblem.starterCode[lang]);
                    setRunResult(null);
                  }}
                  title="Reset to starter code"
                  className="btn btn-sm bg-white text-[11px] font-mono inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
                <button
                  type="button"
                  onClick={handleRunTests}
                  className="btn btn-sm bg-[#8fe3a8] hover:bg-[#77d893] text-[#1f1d2b] text-[11px] font-mono font-bold inline-flex items-center gap-1.5"
                >
                  <Play className="w-3 h-3 fill-current" /> Run Tests
                  <span className="hidden md:inline opacity-70">(Ctrl+↵)</span>
                </button>
              </div>
            </div>

            {/* Line-Numbered Editor */}
            <div className="flex-1 flex min-h-[210px] overflow-hidden relative bg-[#fffdf7]">
              <div
                aria-hidden="true"
                className="w-11 py-3 pr-2.5 text-right font-mono text-[12px] leading-[1.65] text-[#77738c] select-none bg-[#f4f1fa] border-r-2 border-[#e7e4f0] overflow-hidden shrink-0"
              >
                {Array.from({ length: lineCount }, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <textarea
                ref={editorRef}
                value={code}
                onChange={(e) => onSaveDraft(draftKey, e.target.value)}
                onKeyDown={handleEditorKeyDown}
                spellCheck={false}
                aria-label="Code editor"
                className="flex-1 w-full h-full resize-none bg-transparent text-[#1f1d2b] font-mono text-[12.5px] leading-[1.65] p-3 focus:outline-none overflow-auto whitespace-pre"
              />
            </div>

            {/* Celebration Strip when All Tests Pass */}
            {justSolved && (
              <div className="px-4 py-2.5 bg-[#dcf8e5] border-t-2 border-[#1f1d2b] flex flex-wrap items-center justify-between gap-2 shrink-0">
                <div className="text-xs font-mono font-bold text-[#0f8a5f] inline-flex items-center gap-2">
                  <ByteBot size={28} crowned float={false} />
                  <Sparkles className="w-4 h-4" />
                  All {activeProblem.testCases.length} tests passed! +{activeProblem.xpReward} XP
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenStudio(activeProblem.studioAlgoId)}
                    className="btn btn-sm bg-white text-[11px] font-mono"
                  >
                    Watch in Studio
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenProblem(nextProb.slug)}
                    className="btn btn-sm bg-[#ffd84d] text-[#1f1d2b] text-[11px] font-mono font-bold"
                  >
                    Next Problem →
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Test Cases / Custom Input / Console Drawer */}
            <div className="border-t-2 border-[#1f1d2b] bg-white h-[195px] flex flex-col shrink-0">
              <div className="px-3 py-1.5 border-b border-[#e7e4f0] flex items-center gap-3 text-[11px] font-mono">
                {(['tests', 'custom', 'console'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setBottomTab(t)}
                    className={`pb-0.5 border-b-2 transition-colors ${
                      bottomTab === t
                        ? 'text-[#1f1d2b] font-bold border-[#1f1d2b]'
                        : 'text-[#77738c] border-transparent hover:text-[#1f1d2b]'
                    }`}
                  >
                    {t === 'tests'
                      ? `Test Cases (${activeProblem.testCases.length})`
                      : t === 'custom'
                        ? 'Custom Input'
                        : `Console (${runResult?.logs.length ?? 0})`}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-3 font-mono text-[11px] space-y-2">
                {bottomTab === 'tests' && (
                  <>
                    {!runResult ? (
                      <div className="text-[#4a4760] space-y-1.5">
                        <div>Press <b className="text-[#0f8a5f]">Run Tests</b> (or <kbd className="px-1.5 py-0.5 rounded bg-[#f4f1fa] border border-[#1f1d2b]/30">Ctrl+Enter</kbd>) to execute all {activeProblem.testCases.length} cases live.</div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                          {activeProblem.testCases.slice(0, 4).map((tc, i) => (
                            <div key={i} className="rounded-lg bg-[#fffdf7] border border-[#e7e4f0] px-2.5 py-1.5 truncate text-[#1f1d2b]">
                              <span className="text-[#77738c]">#{i + 1}</span> {tc.label}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : !runResult.executable ? (
                      <div className="p-3 rounded-lg bg-[#fff4c2] border-2 border-[#1f1d2b] text-[#1f1d2b]">
                        {runResult.message}
                      </div>
                    ) : runResult.compileError ? (
                      <div className="p-3 rounded-lg bg-[#ffe0e0] border-2 border-[#b91c1c] text-[#991b1b] whitespace-pre-wrap">
                        {runResult.compileError}
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {runResult.results.map((r, i) => (
                          <div
                            key={i}
                            className={`rounded-lg border-2 border-[#1f1d2b] px-3 py-2 flex flex-col gap-1 ${
                              r.passed
                                ? 'bg-[#dcf8e5]'
                                : 'bg-[#ffe0e0]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className={`inline-flex items-center gap-1.5 font-bold ${r.passed ? 'text-[#0f8a5f]' : 'text-[#b91c1c]'}`}>
                                {r.passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                {r.label}
                              </span>
                              <span className="text-[10px] text-[#4a4760] tabular-nums">{r.durationMs}ms</span>
                            </div>
                            {!r.passed && (
                              <div className="text-[10px] text-[#991b1b] space-y-0.5 pl-5">
                                <div>args: {JSON.stringify(r.args)}</div>
                                <div>expected: {JSON.stringify(r.expected)}</div>
                                <div>got: {r.error ?? JSON.stringify(r.actual)}</div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {bottomTab === 'custom' && (
                  <div className="space-y-2">
                    <div className="text-[#4a4760]">Enter JSON argument array for <b className="text-[#1f1d2b]">{activeProblem.functionName}</b>:</div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={customArgsRaw}
                        onChange={(e) => setCustomArgsRaw(e.target.value)}
                        className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#fffdf7] border-2 border-[#1f1d2b] text-[#1f1d2b] focus:border-[#2563eb] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleRunCustomInput}
                        className="btn btn-sm bg-[#8fe3a8] text-[#1f1d2b] font-bold"
                      >
                        Run
                      </button>
                    </div>
                    {customRunOut && (
                      <div className={`px-3 py-2 rounded-lg border-2 border-[#1f1d2b] ${customRunOut.ok ? 'bg-[#dcf8e5] text-[#0f8a5f]' : 'bg-[#ffe0e0] text-[#991b1b]'}`}>
                        {customRunOut.value} <span className="text-[#4a4760] ml-2">({customRunOut.ms}ms)</span>
                      </div>
                    )}
                  </div>
                )}

                {bottomTab === 'console' && (
                  <div className="space-y-1 text-[#1f1d2b]">
                    {runResult && runResult.logs.length > 0 ? (
                      runResult.logs.map((line, i) => (
                        <div key={i} className="px-2 py-1 rounded bg-[#fffdf7] border border-[#e7e4f0]">&gt; {line}</div>
                      ))
                    ) : (
                      <div className="text-[#77738c]">No console output yet. Use console.log(...) to inspect values.</div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Signature Footer Bar */}
            <div className={`px-4 py-2 border-t-2 border-[#1f1d2b] flex items-center justify-between text-[11px] font-mono shrink-0 ${
              runResult && runResult.executable && !runResult.compileError && runResult.passedCount === runResult.totalCount
                ? 'bg-[#dcf8e5]'
                : 'bg-[#ece6ff]'
            }`}>
              <span className={`inline-flex items-center gap-1.5 font-bold ${runResult && !runResult.compileError && runResult.executable && runResult.passedCount === runResult.totalCount ? 'text-[#0f8a5f]' : 'text-[#1f1d2b]'}`}>
                {runResult && runResult.executable && !runResult.compileError ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {runResult.passedCount} / {runResult.totalCount} tests passed
                  </>
                ) : (
                  <>
                    <Terminal className="w-3.5 h-3.5" />
                    {activeProblem.testCases.length} tests ready
                  </>
                )}
              </span>
              <span className="text-[#4a4760] truncate ml-2 font-semibold">
                {activeProblem.title} · {PLAYGROUND_LANG_META[lang].label}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== HUB VIEW (/playground) ====================
  const activeTopic = selectedTopicId !== 'all' ? getPlaygroundTopic(selectedTopicId) : undefined;
  const filteredProblems = allProblems.filter((p) => {
    if (selectedTopicId !== 'all' && p.topicId !== selectedTopicId) return false;
    if (diffFilter !== 'All' && p.difficulty !== diffFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.topicId.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const diffCounts: Record<PlaygroundDifficulty, number> = {
    'Warm-up': 0, Easy: 0, Medium: 0, Hard: 0, Expert: 0,
  };
  for (const p of allProblems) diffCounts[p.difficulty]++;

  const hubBody = (
    <>
      {!embedded ? (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill bg-[#dcf8e5] px-3 py-1 text-xs font-mono">
                ● FREE IN-BROWSER · NOTHING TO INSTALL
              </span>
              <span className="pill bg-[#fff4c2] px-3 py-1 text-xs font-mono inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#c2410c]" /> {saveState.streak} streak
              </span>
              <span className="pill bg-[#ddf0ff] px-3 py-1 text-xs font-mono inline-flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-[#0f8a5f]" /> {saveState.playgroundXp} XP
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold text-[#1f1d2b] leading-[1.06] tracking-tight">
              Code it.{' '}
              <span className="inline-block bg-[#ffd84d] border-[2.5px] border-[#1f1d2b] shadow-[4px_4px_0_#1f1d2b] rounded-2xl px-3 py-0.5 -rotate-1">
                See it.
              </span>{' '}
              <span className="inline-block bg-[#7DD3C0] border-[2.5px] border-[#1f1d2b] shadow-[4px_4px_0_#1f1d2b] rounded-2xl px-3 py-0.5 rotate-1">
                Master it.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4a4760] max-w-xl leading-relaxed">
              {allProblems.length} curated problems in{' '}
              <b className="text-[#1f1d2b]">21 structured topics</b> — solve in TypeScript,
              JavaScript, Python, Java, C++, or C, run live browser tests, then watch every step
              animate inside our 200-engine Visualizer Studio.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleOpenProblem(BUILTIN_PLAYGROUND_PROBLEMS[0].slug)}
                className="btn bg-[#ffd84d]"
              >
                <Play className="w-4 h-4 fill-current" /> Start Solving →
              </button>
              <button type="button" onClick={() => setSandboxOpen(true)} className="btn bg-[#8ecbff]">
                <Terminal className="w-4 h-4" /> Quick Sandbox
              </button>
              <button type="button" onClick={() => setCustomOpen(true)} className="btn bg-white">
                <Plus className="w-4 h-4" /> Custom Problem
              </button>
            </div>

            <div className="text-xs font-mono font-bold text-[#4a4760]">
              Progress: {saveState.solvedSlugs.length} / {allProblems.length} problems solved
            </div>
          </div>

          <div className="lg:col-span-5">
            <TreeTraversalHeroCard />
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <MascotSpeech
              mascot="stackcat"
              name="StackCat"
              bg="#ece6ff"
              message={`Solve ${allProblems.length} problems in 21 topics right in your browser (TS/JS live test runner) — solutions unlock once you pass!`}
            />
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => handleOpenProblem(BUILTIN_PLAYGROUND_PROBLEMS[0].slug)}
                className="btn btn-sm bg-[#ffd84d]"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Start Solving →
              </button>
              <button type="button" onClick={() => setSandboxOpen(true)} className="btn btn-sm bg-[#8ecbff]">
                <Terminal className="w-3.5 h-3.5" /> Quick Sandbox
              </button>
              <button type="button" onClick={() => setCustomOpen(true)} className="btn btn-sm bg-white">
                <Plus className="w-3.5 h-3.5" /> Custom Problem
              </button>
              <span className="pill bg-[#dcf8e5] px-3 py-1 text-xs font-mono font-bold inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#c2410c]" /> {saveState.streak} streak · {saveState.solvedSlugs.length}/{allProblems.length} solved
              </span>
            </div>
          </div>
          <div className="lg:col-span-5">
            <TreeTraversalHeroCard />
          </div>
        </section>
      )}

        {/* Signature Playground Comparison Split (Light Comic Theme) */}
        <section className="card overflow-hidden bg-[#fffdf7] text-[#1f1d2b] grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 p-6 sm:p-7 bg-[#f6f4fb] border-b-2 md:border-b-0 md:border-r-2 border-[#1f1d2b] space-y-4">
            <div className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#77738c]">
              A Typical Problem Bank
            </div>
            <h2 className="text-2xl font-bold text-[#4a4760]">Thousands of problems</h2>
            <div className="relative space-y-2.5 pt-2">
              {['#37', '#824', '#1611', '#2398', '#3185', '#661'].map((num, i) => (
                <div key={num} className="flex items-center gap-3 text-[11px] font-mono text-[#77738c]">
                  <span className="w-10">{num}</span>
                  <div className="h-[3px] rounded-full bg-[#d5cfe8] flex-1" style={{ maxWidth: `${45 + (i * 19) % 45}%` }} />
                </div>
              ))}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="px-3.5 py-2 rounded-xl bg-white border-2 border-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] text-sm font-hand font-bold text-[#1f1d2b]">
                  Where do I even start?
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-7 border-t-4 md:border-t-0 bg-[#fffdf7] space-y-4">
            <div className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0f8a5f]">
              Algo.Quest Playground
            </div>
            <h2 className="text-2xl font-bold text-[#1f1d2b]">
              {allProblems.length} problems in 21 topics — in learning order
            </h2>
            <div className="space-y-2.5 pt-1">
              {PLAYGROUND_TOPICS.slice(0, 6).map((t) => {
                const items = allProblems.filter((p) => p.topicId === t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTopicId(t.id)}
                    className="w-full flex items-center gap-3 text-left group"
                  >
                    <span className="w-40 text-xs font-bold text-[#1f1d2b] group-hover:text-[#0f8a5f] truncate">
                      {t.title}
                    </span>
                    <div className="flex-1 flex items-center gap-1 h-2.5">
                      {items.map((p) => (
                        <span
                          key={p.slug}
                          className="h-full rounded-sm flex-1 max-w-[36px] border border-[#1f1d2b]"
                          style={{ backgroundColor: themeSurface(DIFF_BADGE_BG[p.difficulty], isDark) }}
                        />
                      ))}
                    </div>
                    <span className="w-6 text-right text-[11px] font-mono font-bold text-[#4a4760] tabular-nums">
                      {items.length}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[10px] font-mono font-semibold text-[#4a4760]">
              <span>+ 15 more topics below</span>
              <div className="flex flex-wrap items-center gap-3">
                {DIFF_ORDER.map((d) => (
                  <span key={d} className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-sm border border-[#1f1d2b]" style={{ backgroundColor: themeSurface(DIFF_BADGE_BG[d], isDark) }} />
                    {diffCounts[d]} {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 21-Topic Learning Order Directory */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="pill bg-[#ece6ff] px-3 py-1 text-[10px] font-mono">
                (01) STRUCTURED CURRICULUM
              </span>
              <h2 className="text-3xl font-bold text-[#1f1d2b] mt-2">
                21 topics in learning order
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#77738c] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter problems..."
                  className="pl-8 pr-3 py-2 rounded-[10px] bg-white border-2 border-[#1f1d2b] text-xs font-mono focus:outline-none"
                />
              </div>
              {(['All', ...DIFF_ORDER] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDiffFilter(d)}
                  className={`btn btn-sm ${diffFilter === d ? 'bg-[#ffd84d]' : 'bg-white'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Topic Chips */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedTopicId('all')}
              className={`pill px-3 py-1.5 text-xs font-mono ${selectedTopicId === 'all' ? 'bg-[#ffd84d]' : 'bg-white hover:bg-[#fff4c2]'}`}
            >
              All 21 Topics ({allProblems.length})
            </button>
            {PLAYGROUND_TOPICS.map((t) => {
              const items = allProblems.filter((p) => p.topicId === t.id);
              const done = items.filter((p) => solvedSet.has(p.slug)).length;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTopicId(t.id)}
                  className={`pill px-3 py-1.5 text-xs transition-colors ${
                    selectedTopicId === t.id ? 'bg-[#8fe3a8] font-bold' : 'bg-white hover:bg-[#fff4c2]'
                  }`}
                >
                  {t.icon} {t.order}. {t.title} ({done}/{items.length})
                </button>
              );
            })}
          </div>

          {/* Active Topic Concept Guide Banner */}
          {activeTopic && (
            <div className="card p-5 bg-[#fffdf7] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-[10px] font-mono font-bold uppercase text-[#77738c]">
                  <BookOpen className="w-3 h-3 inline mr-1" />
                  Topic #{activeTopic.order} Concept Guide · {activeTopic.title}
                </div>
                <p className="text-sm text-[#1f1d2b] leading-relaxed">{activeTopic.conceptGuide.intuition}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeTopic.conceptGuide.whenToUse.map((sig) => (
                    <span key={sig} className="pill px-2.5 py-0.5 text-[10px] font-mono" style={{ backgroundColor: themeSurface(activeTopic.bg, isDark) }}>
                      {sig}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenStudio(activeTopic.studioAlgoId)}
                className="btn btn-sm bg-[#8ecbff] shrink-0"
              >
                <FlaskConical className="w-3.5 h-3.5" /> Open in Studio →
              </button>
            </div>
          )}

          {/* Problem Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
            {filteredProblems.map((p) => {
              const t = getPlaygroundTopic(p.topicId);
              const done = solvedSet.has(p.slug);
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => handleOpenProblem(p.slug)}
                  className="card card-hover text-left p-5 flex flex-col justify-between gap-3"
                  style={{ backgroundColor: done ? themeSurface('#dcf8e5', isDark) : themeSurface(t?.bg ?? '#fffdf7', isDark) }}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="pill bg-white px-2 py-0.5 text-[10px] font-mono">
                        {p.isCustom ? 'Custom' : `${t?.icon ?? ''} ${t?.order ?? ''}. ${t?.title ?? p.topicId}`}
                      </span>
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-[#0f8a5f] shrink-0" />
                      ) : (
                        <span
                          className="pill px-2 py-0.5 text-[10px] font-mono"
                          style={{ backgroundColor: themeSurface(DIFF_BADGE_BG[p.difficulty], isDark) }}
                        >
                          {p.difficulty}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-[#1f1d2b] leading-snug">{p.title}</h3>
                    <p className="text-xs text-[#4a4760] line-clamp-2"><RichText text={p.summary} /></p>
                  </div>

                  <div className="pt-2.5 border-t-2 border-dashed border-[#1f1d2b]/20 flex items-center justify-between text-[11px] font-mono font-bold">
                    <span className="text-[#4a4760]">{p.timeComplexity} · +{p.xpReward} XP</span>
                    <span className="inline-flex items-center gap-1 text-[#1f1d2b]">
                      Solve <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </>
  );

  const modals = (
    <>
      {/* Quick Sandbox Modal */}
      {sandboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1d2b]/45 backdrop-blur-sm p-4">
          <div className="w-full max-w-3xl card overflow-hidden bg-[#fffdf7] text-[#1f1d2b] flex flex-col max-h-[88vh]">
            <div className="px-5 py-3 bg-[#ece6ff] border-b-2 border-[#1f1d2b] flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Terminal className="w-4 h-4 text-[#0f8a5f]" /> Quick Code Sandbox
              </div>
              <button type="button" onClick={() => setSandboxOpen(false)} className="btn btn-sm bg-white p-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-5 py-2.5 bg-white border-b-2 border-[#e7e4f0] flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {SANDBOX_PRESETS.map((pr) => (
                  <button
                    key={pr.label}
                    type="button"
                    onClick={() => { setSbLang(pr.lang); setSbCode(pr.code); setSbResult(null); }}
                    className="btn btn-sm bg-[#fffdf7] hover:bg-[#fff4c2] text-[11px] font-mono"
                  >
                    {pr.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={sbLang}
                  onChange={(e) => setSbLang(e.target.value as 'typescript' | 'javascript')}
                  className="bg-white border-2 border-[#1f1d2b] rounded-lg px-2 py-1 text-[11px] font-mono font-bold text-[#1f1d2b]"
                >
                  <option value="typescript">TypeScript</option>
                  <option value="javascript">JavaScript</option>
                </select>
                <button
                  type="button"
                  onClick={() => setSbResult(runSandboxSnippet(sbCode, sbLang))}
                  className="btn btn-sm bg-[#8fe3a8] text-[#1f1d2b] text-[11px] font-mono font-bold inline-flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-current" /> Run
                </button>
              </div>
            </div>
            <textarea
              value={sbCode}
              onChange={(e) => setSbCode(e.target.value)}
              spellCheck={false}
              className="flex-1 min-h-[220px] p-4 bg-[#fffdf7] text-[#1f1d2b] font-mono text-xs leading-relaxed focus:outline-none resize-none"
            />
            <div className="h-[150px] overflow-y-auto p-4 bg-white border-t-2 border-[#1f1d2b] font-mono text-xs space-y-1">
              {!sbResult ? (
                <div className="text-[#77738c]">Output appears here when you click Run.</div>
              ) : sbResult.error ? (
                <div className="text-[#b91c1c] font-semibold">{sbResult.error}</div>
              ) : sbResult.logs.length === 0 ? (
                <div className="text-[#0f8a5f] font-semibold">Executed cleanly in {sbResult.durationMs}ms (no console output).</div>
              ) : (
                sbResult.logs.map((l, i) => <div key={i} className="text-[#0f8a5f] font-semibold">&gt; {l}</div>)
              )}
            </div>
          </div>
        </div>
      )}

      {/* Custom Problem Creator Modal */}
      {customOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <form
            onSubmit={handleCreateCustom}
            className="w-full max-w-xl card bg-[#fffdf7] p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#1f1d2b]">+ Add Custom Problem</h2>
              <button type="button" onClick={() => setCustomOpen(false)} className="btn btn-sm bg-white p-1.5">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1 text-xs font-bold">
                Title
                <input value={cpTitle} onChange={(e) => setCpTitle(e.target.value)} placeholder="Sum of Evens" className="w-full px-3 py-2 rounded-lg bg-white border-2 border-[#1f1d2b] font-mono text-xs" />
              </label>
              <label className="space-y-1 text-xs font-bold">
                Function Name
                <input value={cpFn} onChange={(e) => setCpFn(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-white border-2 border-[#1f1d2b] font-mono text-xs" />
              </label>
              <label className="space-y-1 text-xs font-bold">
                Topic
                <select value={cpTopic} onChange={(e) => setCpTopic(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-white border-2 border-[#1f1d2b] font-mono text-xs">
                  {PLAYGROUND_TOPICS.map((t) => <option key={t.id} value={t.id}>{t.order}. {t.title}</option>)}
                </select>
              </label>
              <label className="space-y-1 text-xs font-bold">
                Difficulty
                <select value={cpDiff} onChange={(e) => setCpDiff(e.target.value as PlaygroundDifficulty)} className="w-full px-3 py-2 rounded-lg bg-white border-2 border-[#1f1d2b] font-mono text-xs">
                  {DIFF_ORDER.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </label>
            </div>
            <label className="block space-y-1 text-xs font-bold">
              Prompt
              <textarea value={cpDesc} onChange={(e) => setCpDesc(e.target.value)} rows={2} className="w-full px-3 py-2 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs" />
            </label>
            <label className="block space-y-1 text-xs font-bold">
              Starter Code (TypeScript)
              <textarea value={cpStarter} onChange={(e) => setCpStarter(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-lg bg-[#fffdf7] text-[#1f1d2b] border-2 border-[#1f1d2b] font-mono text-xs" />
            </label>
            <label className="block space-y-1 text-xs font-bold">
              Test Cases JSON (`[{`{"args":[...],"expected":...}`}]`)
              <textarea value={cpTests} onChange={(e) => setCpTests(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-lg bg-[#fffdf7] text-[#0f8a5f] border-2 border-[#1f1d2b] font-mono text-[11px]" />
            </label>
            {cpError && <div className="card-flat bg-[#ffe0e0] px-3 py-2 text-xs text-[#b91c1c]">{cpError}</div>}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setCustomOpen(false)} className="btn btn-sm bg-white">Cancel</button>
              <button type="submit" className="btn btn-sm bg-[#8fe3a8]">Save &amp; Solve →</button>
            </div>
          </form>
        </div>
      )}
    </>
  );

  if (embedded) {
    return (
      <div className="space-y-8 animate-fade-in">
        {hubBody}
        {modals}
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">{hubBody}</div>
      {modals}
    </div>
  );
};
