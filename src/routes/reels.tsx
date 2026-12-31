import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clapperboard,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  Heart,
  Layers,
  MessageCircle,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Users,
  Clock,
  X,
  ListChecks,
} from "lucide-react";
import {
  INITIAL_BATCH_TEMPLATE,
  INITIAL_REEL_GAMES,
  REEL_CATEGORIES,
  type BatchScene,
  type QAItem,
  type ReelCategory,
  type ReelGame,
} from "../data/reelGames";

const STORAGE_REELS_KEY = "mukul_reel_games_v1";
const STORAGE_PROPS_KEY = "mukul_reel_props_checked_v1";
const STORAGE_BATCH_KEY = "mukul_reel_batch_template_v1";
const SITE_URL = "https://mukulmbr.in";

export const Route = createFileRoute("/reels")({
  head: () => ({
    meta: [
      { title: "Telugu Reel Game Lab — Mukul" },
      {
        name: "description",
        content:
          "Detailed breakdown of 15 Instagram game & batch reels with Telugu movie/song Q&A banks, editable prompts, prop checklists, and a ready-to-shoot batch video template.",
      },
      { property: "og:title", content: "Telugu Reel Game Lab — Mukul" },
      {
        property: "og:description",
        content:
          "Interactive reel game planner with famous Telugu movies & songs, editable Q&A bank, prop checklists, and batch video template.",
      },
      { property: "og:url", content: `${SITE_URL}/reels` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/reels` }],
  }),
  component: ReelGameLab,
});

function formatLikes(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

function formatDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function ReelGameLab() {
  const [reels, setReels] = useState<ReelGame[]>(INITIAL_REEL_GAMES);
  const [batchScenes, setBatchScenes] = useState<BatchScene[]>(INITIAL_BATCH_TEMPLATE);
  const [checkedProps, setCheckedProps] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  const [activeTab, setActiveTab] = useState<"library" | "batch">("library");
  const [category, setCategory] = useState<"All" | ReelCategory>("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(INITIAL_REEL_GAMES[0].id);

  // Live host Q&A controls
  const [revealAll, setRevealAll] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [editingQaId, setEditingQaId] = useState<string | null>(null);
  const [qaDraft, setQaDraft] = useState<{ question: string; answer: string; clue: string }>({
    question: "",
    answer: "",
    clue: "",
  });
  const [newQaOpen, setNewQaOpen] = useState(false);
  const [newQa, setNewQa] = useState({ question: "", answer: "", clue: "" });

  // Add new reel modal
  const [addReelOpen, setAddReelOpen] = useState(false);
  const [newReelForm, setNewReelForm] = useState<{
    title: string;
    url: string;
    creator: string;
    category: ReelCategory;
    players: string;
    propsText: string;
    summary: string;
  }>({
    title: "",
    url: "",
    creator: "",
    category: "TFI Movie Quiz",
    players: "2–4 Friends",
    propsText: "",
    summary: "",
  });

  // Editing batch scene
  const [editingSceneId, setEditingSceneId] = useState<string | null>(null);
  const [sceneDraft, setSceneDraft] = useState<BatchScene | null>(null);

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setReels(loadFromStorage(STORAGE_REELS_KEY, INITIAL_REEL_GAMES));
    setBatchScenes(loadFromStorage(STORAGE_BATCH_KEY, INITIAL_BATCH_TEMPLATE));
    setCheckedProps(loadFromStorage(STORAGE_PROPS_KEY, {}));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_REELS_KEY, JSON.stringify(reels));
    } catch {
      // ignore quota errors
    }
  }, [reels, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_BATCH_KEY, JSON.stringify(batchScenes));
    } catch {
      // ignore
    }
  }, [batchScenes, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_PROPS_KEY, JSON.stringify(checkedProps));
    } catch {
      // ignore
    }
  }, [checkedProps, hydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2400);
  };

  const filteredReels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reels.filter((r) => {
      if (category !== "All" && r.category !== category) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.creator.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.teluguTag.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.propsNeeded.some((p) => p.toLowerCase().includes(q)) ||
        r.qaBank.some(
          (qa) =>
            qa.question.toLowerCase().includes(q) ||
            qa.answer.toLowerCase().includes(q)
        )
      );
    });
  }, [reels, category, query]);

  const selectedReel = useMemo(
    () => reels.find((r) => r.id === selectedId) ?? filteredReels[0] ?? reels[0],
    [reels, selectedId, filteredReels]
  );

  const totalQaCount = useMemo(
    () => reels.reduce((acc, r) => acc + r.qaBank.length, 0),
    [reels]
  );
  const playableCount = useMemo(() => reels.filter((r) => r.isGame).length, [reels]);

  const toggleProp = (reelId: string, prop: string) => {
    const key = `${reelId}::${prop}`;
    setCheckedProps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const startEditQa = (qa: QAItem) => {
    setEditingQaId(qa.id);
    setQaDraft({ question: qa.question, answer: qa.answer, clue: qa.clue ?? "" });
  };

  const saveEditQa = (reelId: string, qaId: string) => {
    if (!qaDraft.question.trim() || !qaDraft.answer.trim()) return;
    setReels((prev) =>
      prev.map((r) =>
        r.id !== reelId
          ? r
          : {
              ...r,
              qaBank: r.qaBank.map((q) =>
                q.id !== qaId
                  ? q
                  : {
                      ...q,
                      question: qaDraft.question.trim(),
                      answer: qaDraft.answer.trim(),
                      clue: qaDraft.clue.trim() || undefined,
                    }
              ),
            }
      )
    );
    setEditingQaId(null);
    showToast("Q&A updated & saved!");
  };

  const deleteQa = (reelId: string, qaId: string) => {
    setReels((prev) =>
      prev.map((r) =>
        r.id !== reelId ? r : { ...r, qaBank: r.qaBank.filter((q) => q.id !== qaId) }
      )
    );
    showToast("Q&A removed");
  };

  const addQa = (reelId: string) => {
    if (!newQa.question.trim() || !newQa.answer.trim()) return;
    const item: QAItem = {
      id: `custom-${Date.now()}`,
      question: newQa.question.trim(),
      answer: newQa.answer.trim(),
      clue: newQa.clue.trim() || undefined,
    };
    setReels((prev) =>
      prev.map((r) => (r.id !== reelId ? r : { ...r, qaBank: [...r.qaBank, item] }))
    );
    setNewQa({ question: "", answer: "", clue: "" });
    setNewQaOpen(false);
    showToast("Added new Telugu Q&A!");
  };

  const copyShootSheet = async (reel: ReelGame) => {
    const text = [
      `REEL #${reel.order}: ${reel.title} (${reel.teluguTag})`,
      `Ref: ${reel.url}`,
      `Type: ${reel.category} | Players: ${reel.players} | Difficulty: ${reel.difficulty}`,
      ``,
      `HOW TO PLAY:`,
      ...reel.howToPlay.map((step, i) => `${i + 1}. ${step}`),
      ``,
      `SCORING: ${reel.scoringRule}`,
      ``,
      `PROPS NEEDED:`,
      ...reel.propsNeeded.map((p) => `- ${p}`),
      ``,
      `TELUGU Q&A / PROMPTS:`,
      ...reel.qaBank.map(
        (qa, i) =>
          `${i + 1}. Q: ${qa.question} | A: ${qa.answer}${qa.clue ? ` (Clue: ${qa.clue})` : ""}`
      ),
      ``,
      `TWIST IDEA: ${reel.twistIdea}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      showToast("Shoot sheet copied for WhatsApp!");
    } catch {
      showToast("Could not copy automatically");
    }
  };

  const copyBatchTemplate = async () => {
    const text = [
      `NEW BATCH VIDEO TEMPLATE (Telugu Squad Reel)`,
      `Total Length: ~34 seconds | Format: 9:16 Vertical`,
      ``,
      ...batchScenes.map(
        (s, i) =>
          `${i + 1}. [${s.timeRange}] ${s.title}\n   Action: ${s.visualAction}\n   Audio: ${s.audioCue}\n   Props: ${s.props}\n   Ref: ${s.inspirationRef}`
      ),
    ].join("\n\n");

    try {
      await navigator.clipboard.writeText(text);
      showToast("Batch video template copied!");
    } catch {
      showToast("Could not copy automatically");
    }
  };

  const handleAddReel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReelForm.title.trim() || !newReelForm.url.trim()) return;
    const match = newReelForm.url.match(/\/p\/([A-Za-z0-9_-]+)/);
    const code = match ? match[1] : `NEW${Date.now()}`;
    const propsArr = newReelForm.propsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const added: ReelGame = {
      id: `custom_${code}_${Date.now()}`,
      order: reels.length + 1,
      code,
      url: newReelForm.url.trim(),
      creator: newReelForm.creator.trim() || "Custom Ref",
      durationSec: 45,
      likes: 0,
      comments: 0,
      title: newReelForm.title.trim(),
      teluguTag: "కొత్త రీల్ ఐడియా",
      category: newReelForm.category,
      isGame: newReelForm.category !== "Batch Template" && newReelForm.category !== "Editing Ref",
      players: newReelForm.players.trim() || "2–4 Friends",
      difficulty: "Easy",
      bestFor: "Custom batch shoot",
      summary: newReelForm.summary.trim() || "Added from Instagram reference link.",
      howToPlay: ["Add your rules here after watching the reel."],
      scoringRule: "TBD",
      propsNeeded: propsArr.length > 0 ? propsArr : ["Phone + tripod"],
      editingTips: ["Keep hook strong in first 2 seconds."],
      twistIdea: "Add a Telugu movie/song twist for extra laughs!",
      qaBank: [],
    };
    setReels((prev) => [...prev, added]);
    setSelectedId(added.id);
    setAddReelOpen(false);
    setNewReelForm({
      title: "",
      url: "",
      creator: "",
      category: "TFI Movie Quiz",
      players: "2–4 Friends",
      propsText: "",
      summary: "",
    });
    showToast("New reel added to planner!");
  };

  const resetAllData = () => {
    if (!window.confirm("Reset all custom edits, Q&As, and prop checks to defaults?")) return;
    setReels(INITIAL_REEL_GAMES);
    setBatchScenes(INITIAL_BATCH_TEMPLATE);
    setCheckedProps({});
    setSelectedId(INITIAL_REEL_GAMES[0].id);
    window.localStorage.removeItem(STORAGE_REELS_KEY);
    window.localStorage.removeItem(STORAGE_BATCH_KEY);
    window.localStorage.removeItem(STORAGE_PROPS_KEY);
    showToast("Reset to default 15 reels!");
  };

  const saveBatchScene = () => {
    if (!sceneDraft) return;
    setBatchScenes((prev) => prev.map((s) => (s.id === sceneDraft.id ? sceneDraft : s)));
    setEditingSceneId(null);
    setSceneDraft(null);
    showToast("Scene updated!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-accent/30 hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              mukulmbr.in
            </Link>
            <div>
              <h1 className="text-base font-bold tracking-tight sm:text-lg">
                Telugu Reel Game Lab
              </h1>
              <p className="hidden text-xs text-muted-foreground sm:block">
                15 analyzed IG reels • Editable TFI Q&A banks • Props • Batch video template
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAddReelOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Reel
            </button>
            <button
              onClick={resetAllData}
              title="Reset edits to defaults"
              className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition hover:bg-accent/30 hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Summary Stats */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-border bg-card/60 p-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Film className="h-4 w-4 text-primary" />
              Analyzed Reels
            </div>
            <p className="mt-1.5 text-2xl font-bold">{reels.length}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card/60 p-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clapperboard className="h-4 w-4 text-emerald-500" />
              Playable Games
            </div>
            <p className="mt-1.5 text-2xl font-bold">{playableCount}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card/60 p-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Sparkles className="h-4 w-4 text-amber-400" />
              Editable Q&A Prompts
            </div>
            <p className="mt-1.5 text-2xl font-bold">{totalQaCount}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card/60 p-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Layers className="h-4 w-4 text-sky-400" />
              Batch Video Shots
            </div>
            <p className="mt-1.5 text-2xl font-bold">{batchScenes.length}</p>
          </div>
        </section>

        {/* Main Tab Switcher */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full border border-border bg-card/60 p-1">
            <button
              onClick={() => setActiveTab("library")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeTab === "library"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              Reels & Games ({reels.length})
            </button>
            <button
              onClick={() => setActiveTab("batch")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeTab === "batch"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Clapperboard className="h-3.5 w-3.5" />
              New Batch Video Template
            </button>
          </div>

          <p className="text-xs text-muted-foreground">
            All edits & prop ticks auto-save locally in your browser.
          </p>
        </div>

        {activeTab === "library" ? (
          <div className="mt-5">
            {/* Search & Category Filters */}
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search games, movies (Baahubali, Pokiri), props..."
                  className="w-full rounded-xl border border-border bg-card/60 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-primary"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {REEL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      category === cat
                        ? "border-primary bg-primary/15 text-foreground"
                        : "border-border bg-card/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Split Master-Detail View */}
            <div className="mt-5 grid gap-5 lg:grid-cols-12">
              {/* Left List */}
              <div className="space-y-2.5 lg:col-span-5 xl:col-span-4 lg:max-h-[78vh] lg:overflow-y-auto lg:pr-1">
                {filteredReels.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    No reels matched your search.
                  </div>
                ) : (
                  filteredReels.map((r) => {
                    const isSelected = selectedReel?.id === r.id;
                    const doneProps = r.propsNeeded.filter(
                      (p) => checkedProps[`${r.id}::${p}`]
                    ).length;
                    return (
                      <button
                        key={r.id}
                        onClick={() => {
                          setSelectedId(r.id);
                          setEditingQaId(null);
                          setNewQaOpen(false);
                        }}
                        className={`w-full rounded-2xl border p-4 text-left transition ${
                          isSelected
                            ? "border-primary bg-primary/10 shadow-sm"
                            : "border-border bg-card/50 hover:border-border/90 hover:bg-card"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-background/80 text-[11px] font-bold">
                              {r.order}
                            </span>
                            <span className="rounded-full border border-border/70 bg-background/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                              {r.category}
                            </span>
                          </div>
                          <span className="text-[11px] text-muted-foreground">
                            {formatDuration(r.durationSec)}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-sm font-semibold leading-snug">
                          {r.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-muted-foreground">{r.teluguTag}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Heart className="h-3 w-3 text-rose-400" />
                            {formatLikes(r.likes)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {r.players}
                          </span>
                          <span>{r.qaBank.length} Q&As</span>
                          {r.propsNeeded.length > 0 && (
                            <span className="text-emerald-400">
                              {doneProps}/{r.propsNeeded.length} props
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Right Detailed Inspector */}
              {selectedReel && (
                <article className="rounded-3xl border border-border bg-card/60 p-5 sm:p-6 lg:col-span-7 xl:col-span-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
                          Reel #{selectedReel.order}
                        </span>
                        <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                          {selectedReel.category}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            selectedReel.isGame
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "bg-amber-500/15 text-amber-400"
                          }`}
                        >
                          {selectedReel.isGame ? "Playable Game" : "Template / Ref"}
                        </span>
                      </div>
                      <h2 className="mt-2.5 text-2xl font-bold tracking-tight">
                        {selectedReel.title}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {selectedReel.teluguTag} • by{" "}
                        <span className="font-medium text-foreground">
                          {selectedReel.creator}
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => copyShootSheet(selectedReel)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-semibold transition hover:bg-accent/30"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Copy Shoot Sheet
                      </button>
                      <a
                        href={selectedReel.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
                      >
                        Open IG Reel
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Quick Metrics Row */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    <div className="rounded-xl bg-background/60 p-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <Users className="h-3.5 w-3.5" /> Players
                      </div>
                      <p className="mt-1 text-xs font-semibold">{selectedReel.players}</p>
                    </div>
                    <div className="rounded-xl bg-background/60 p-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" /> Ref Length
                      </div>
                      <p className="mt-1 text-xs font-semibold">
                        {formatDuration(selectedReel.durationSec)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-background/60 p-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <Heart className="h-3.5 w-3.5 text-rose-400" /> Likes
                      </div>
                      <p className="mt-1 text-xs font-semibold">
                        {formatLikes(selectedReel.likes)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-background/60 p-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <MessageCircle className="h-3.5 w-3.5 text-sky-400" /> Comments
                      </div>
                      <p className="mt-1 text-xs font-semibold">
                        {formatLikes(selectedReel.comments)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                    {selectedReel.summary}
                  </p>

                  {/* Rules & Props */}
                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <section className="rounded-2xl border border-border/70 bg-background/40 p-4">
                      <h3 className="text-sm font-semibold">How to Play</h3>
                      <ol className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
                        {selectedReel.howToPlay.map((step, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                              {i + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-4 rounded-xl bg-card p-3 text-xs">
                        <span className="font-semibold text-foreground">Scoring: </span>
                        <span className="text-muted-foreground">{selectedReel.scoringRule}</span>
                      </div>
                    </section>

                    <section className="rounded-2xl border border-border/70 bg-background/40 p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold">Things / Props Needed</h3>
                        <span className="text-[11px] text-muted-foreground">Tap to tick</span>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {selectedReel.propsNeeded.map((prop) => {
                          const checked = !!checkedProps[`${selectedReel.id}::${prop}`];
                          return (
                            <li key={prop}>
                              <button
                                onClick={() => toggleProp(selectedReel.id, prop)}
                                className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition ${
                                  checked
                                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 line-through"
                                    : "border-border/70 bg-card/70 text-foreground hover:bg-card"
                                }`}
                              >
                                <CheckCircle2
                                  className={`h-4 w-4 shrink-0 ${
                                    checked ? "text-emerald-400" : "text-muted-foreground"
                                  }`}
                                />
                                <span>{prop}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs">
                        <span className="font-semibold text-amber-300">Telugu Twist: </span>
                        <span className="text-foreground/90">{selectedReel.twistIdea}</span>
                      </div>
                    </section>
                  </div>

                  {/* Editing Tips */}
                  <div className="mt-5 rounded-2xl border border-border/70 bg-background/40 p-4">
                    <h3 className="text-sm font-semibold">Editing Tips for Higher Reach</h3>
                    <ul className="mt-2.5 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
                      {selectedReel.editingTips.map((tip, i) => (
                        <li key={i} className="flex gap-2">
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Editable Q&A Bank */}
                  <section className="mt-6 rounded-2xl border border-border bg-background/50 p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold">
                          Telugu Q&A / Movie Prompts ({selectedReel.qaBank.length})
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Famous Telugu movies & songs — click Edit to customize or add your own!
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => setRevealAll((v) => !v)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium transition hover:bg-accent/30"
                        >
                          {revealAll ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" /> Hide Answers
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" /> Show Answers
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => setNewQaOpen((v) => !v)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add Q&A
                        </button>
                      </div>
                    </div>

                    {newQaOpen && (
                      <div className="mt-4 space-y-2.5 rounded-xl border border-primary/40 bg-card p-3.5">
                        <input
                          value={newQa.question}
                          onChange={(e) => setNewQa({ ...newQa, question: e.target.value })}
                          placeholder="Question / Movie clue / Missing lyric..."
                          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary"
                        />
                        <input
                          value={newQa.answer}
                          onChange={(e) => setNewQa({ ...newQa, answer: e.target.value })}
                          placeholder="Answer (e.g., Baahubali 2, Athadu, Magadheera...)"
                          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary"
                        />
                        <input
                          value={newQa.clue}
                          onChange={(e) => setNewQa({ ...newQa, clue: e.target.value })}
                          placeholder="Optional hint / clue"
                          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setNewQaOpen(false)}
                            className="rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => addQa(selectedReel.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                          >
                            <Check className="h-3.5 w-3.5" /> Save Q&A
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="mt-4 space-y-2.5">
                      {selectedReel.qaBank.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                          No questions added yet. Click &ldquo;Add Q&A&rdquo; to create your own!
                        </p>
                      ) : (
                        selectedReel.qaBank.map((qa, idx) => {
                          const isShown = revealAll || !!revealedIds[qa.id];
                          const isEditing = editingQaId === qa.id;
                          return (
                            <div
                              key={qa.id}
                              className="rounded-xl border border-border/80 bg-card/80 p-3.5"
                            >
                              {isEditing ? (
                                <div className="space-y-2">
                                  <input
                                    value={qaDraft.question}
                                    onChange={(e) =>
                                      setQaDraft({ ...qaDraft, question: e.target.value })
                                    }
                                    className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs outline-none focus:border-primary"
                                  />
                                  <input
                                    value={qaDraft.answer}
                                    onChange={(e) =>
                                      setQaDraft({ ...qaDraft, answer: e.target.value })
                                    }
                                    className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs outline-none focus:border-primary"
                                  />
                                  <input
                                    value={qaDraft.clue}
                                    onChange={(e) =>
                                      setQaDraft({ ...qaDraft, clue: e.target.value })
                                    }
                                    placeholder="Optional clue"
                                    className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs outline-none focus:border-primary"
                                  />
                                  <div className="flex justify-end gap-2">
                                    <button
                                      onClick={() => setEditingQaId(null)}
                                      className="rounded-lg border border-border px-2.5 py-1 text-xs text-muted-foreground"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      onClick={() => saveEditQa(selectedReel.id, qa.id)}
                                      className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white"
                                    >
                                      Save
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-foreground">
                                      <span className="mr-1.5 text-primary">#{idx + 1}</span>
                                      {qa.question}
                                    </p>
                                    {qa.clue && (
                                      <p className="mt-1 text-[11px] text-muted-foreground">
                                        Clue: {qa.clue}
                                      </p>
                                    )}
                                    <div className="mt-2">
                                      {isShown ? (
                                        <span className="inline-block rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                                          Answer: {qa.answer}
                                        </span>
                                      ) : (
                                        <button
                                          onClick={() =>
                                            setRevealedIds((p) => ({ ...p, [qa.id]: true }))
                                          }
                                          className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
                                        >
                                          <Eye className="h-3 w-3" /> Tap to reveal answer
                                        </button>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={() => startEditQa(qa)}
                                      title="Edit Q&A"
                                      className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-accent/40 hover:text-foreground"
                                    >
                                      <Edit3 className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      onClick={() => deleteQa(selectedReel.id, qa.id)}
                                      title="Delete Q&A"
                                      className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-rose-500/15 hover:text-rose-400"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  </section>
                </article>
              )}
            </div>
          </div>
        ) : (
          /* New Batch Video Template Tab */
          <section className="mt-5 rounded-3xl border border-border bg-card/60 p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  Ready-to-Shoot Blueprint • ~34s Vertical 9:16
                </span>
                <h2 className="mt-2.5 text-2xl font-bold tracking-tight">
                  New Telugu Batch Video Template
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                  Combines the highest-performing elements from your 15 links: the Balloon Jump fail
                  hook (#04), Batch Hostel Montage (#14), Heads-Up/Font Guess laughs (#07 & #11),
                  and the 2AM Blanket Drop (#13). Click any shot to customize it!
                </p>
              </div>
              <button
                onClick={copyBatchTemplate}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Batch Script
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {batchScenes.map((scene, idx) => {
                const isEditing = editingSceneId === scene.id && sceneDraft;
                return (
                  <div
                    key={scene.id}
                    className="rounded-2xl border border-border bg-background/50 p-4"
                  >
                    {isEditing ? (
                      <div className="space-y-2.5">
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            value={sceneDraft.timeRange}
                            onChange={(e) =>
                              setSceneDraft({ ...sceneDraft, timeRange: e.target.value })
                            }
                            className="col-span-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs outline-none focus:border-primary"
                          />
                          <input
                            value={sceneDraft.title}
                            onChange={(e) =>
                              setSceneDraft({ ...sceneDraft, title: e.target.value })
                            }
                            className="col-span-2 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs outline-none focus:border-primary"
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={sceneDraft.visualAction}
                          onChange={(e) =>
                            setSceneDraft({ ...sceneDraft, visualAction: e.target.value })
                          }
                          className="w-full rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs outline-none focus:border-primary"
                        />
                        <input
                          value={sceneDraft.audioCue}
                          onChange={(e) =>
                            setSceneDraft({ ...sceneDraft, audioCue: e.target.value })
                          }
                          placeholder="Audio cue"
                          className="w-full rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs outline-none focus:border-primary"
                        />
                        <input
                          value={sceneDraft.props}
                          onChange={(e) =>
                            setSceneDraft({ ...sceneDraft, props: e.target.value })
                          }
                          placeholder="Props needed"
                          className="w-full rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs outline-none focus:border-primary"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => {
                              setEditingSceneId(null);
                              setSceneDraft(null);
                            }}
                            className="rounded-lg border border-border px-3 py-1 text-xs text-muted-foreground"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={saveBatchScene}
                            className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white"
                          >
                            Save Shot
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                              {idx + 1}
                            </span>
                            <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[11px] font-medium">
                              {scene.timeRange}
                            </span>
                            <span className="text-[11px] text-muted-foreground">
                              {scene.inspirationRef}
                            </span>
                          </div>
                          <button
                            onClick={() => {
                              setEditingSceneId(scene.id);
                              setSceneDraft({ ...scene });
                            }}
                            className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent/40 hover:text-foreground"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <h3 className="mt-2.5 text-sm font-bold">{scene.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-foreground/85">
                          {scene.visualAction}
                        </p>
                        <div className="mt-3 space-y-1 text-[11px] text-muted-foreground">
                          <p>
                            <span className="font-semibold text-foreground">Audio:</span>{" "}
                            {scene.audioCue}
                          </p>
                          <p>
                            <span className="font-semibold text-foreground">Props:</span>{" "}
                            {scene.props}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Add New Reel Modal */}
      {addReelOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleAddReel}
            className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Add New Instagram Reel</h2>
              <button
                type="button"
                onClick={() => setAddReelOpen(false)}
                className="rounded-full p-1 text-muted-foreground hover:bg-accent/40 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <input
                required
                value={newReelForm.title}
                onChange={(e) => setNewReelForm({ ...newReelForm, title: e.target.value })}
                placeholder="Game / Reel Title (e.g., Telugu Dialogue Finish Challenge)"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <input
                required
                value={newReelForm.url}
                onChange={(e) => setNewReelForm({ ...newReelForm, url: e.target.value })}
                placeholder="Instagram URL (https://www.instagram.com/p/...)"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newReelForm.category}
                  onChange={(e) =>
                    setNewReelForm({
                      ...newReelForm,
                      category: e.target.value as ReelCategory,
                    })
                  }
                  className="rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
                >
                  {REEL_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <input
                  value={newReelForm.players}
                  onChange={(e) =>
                    setNewReelForm({ ...newReelForm, players: e.target.value })
                  }
                  placeholder="Players (e.g., 2–4)"
                  className="rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
                />
              </div>
              <input
                value={newReelForm.creator}
                onChange={(e) =>
                  setNewReelForm({ ...newReelForm, creator: e.target.value })
                }
                placeholder="Creator name (optional)"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <input
                value={newReelForm.propsText}
                onChange={(e) =>
                  setNewReelForm({ ...newReelForm, propsText: e.target.value })
                }
                placeholder="Props needed (comma separated)"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <textarea
                rows={2}
                value={newReelForm.summary}
                onChange={(e) =>
                  setNewReelForm({ ...newReelForm, summary: e.target.value })
                }
                placeholder="Short description / rules"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddReelOpen(false)}
                className="rounded-full border border-border px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-gradient-brand px-5 py-2 text-xs font-semibold text-primary-foreground"
              >
                Save Reel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full border border-emerald-500/40 bg-card px-4 py-2 text-xs font-semibold text-emerald-400 shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
