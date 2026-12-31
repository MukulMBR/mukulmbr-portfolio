import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clapperboard,
  Clock,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  Globe,
  Heart,
  Image as ImageIcon,
  Layers,
  MessageCircle,
  Play,
  Plus,
  RotateCcw,
  Search,
  ShoppingBag,
  Shuffle,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { HostModeBar } from "../components/reels/HostTools";
import {
  getPropSticker,
  INITIAL_BATCH_TEMPLATE,
  INITIAL_REEL_GAMES,
  REEL_CATEGORIES,
  REEL_LANGUAGES,
  type BatchScene,
  type QAItem,
  type ReelCategory,
  type ReelGame,
  type ReelLanguage,
} from "../data/reelGames";

const STORAGE_REELS_KEY = "mukul_reel_games_v4";
const STORAGE_PROPS_KEY = "mukul_reel_props_checked_v4";
const STORAGE_BATCH_KEY = "mukul_reel_batch_template_v4";
const STORAGE_PLANNED_KEY = "mukul_reel_planned_ids_v4";
const SITE_URL = "https://mukulmbr.in";

export const Route = createFileRoute("/reels")({
  head: () => ({
    meta: [
      { title: "Telugu Reel Game Lab — Mukul" },
      {
        name: "description",
        content:
          "Visual vault of 15 Instagram game & batch reels with poster previews, language tags, prop stickers, editable Telugu movie Q&A banks, and a batch video template.",
      },
      { property: "og:title", content: "Telugu Reel Game Lab — Mukul" },
      { property: "og:url", content: `${SITE_URL}/reels` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/reels` }],
  }),
  component: ReelGameLab,
});

const LANG_STYLES: Record<ReelLanguage, string> = {
  Telugu: "bg-amber-500/20 text-amber-200 border-amber-400/40",
  Tamil: "bg-rose-500/20 text-rose-200 border-rose-400/40",
  Hindi: "bg-violet-500/20 text-violet-200 border-violet-400/40",
  English: "bg-cyan-500/20 text-cyan-200 border-cyan-400/40",
  Visual: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
};

const CAT_ACCENT: Record<ReelCategory, string> = {
  "TFI Movie Quiz": "bg-amber-500/20 text-amber-200 border-amber-400/35",
  "Telugu Music": "bg-pink-500/20 text-pink-200 border-pink-400/35",
  "Physical / Dance": "bg-cyan-500/20 text-cyan-200 border-cyan-400/35",
  "Sports / Draft": "bg-emerald-500/20 text-emerald-200 border-emerald-400/35",
  Nostalgia: "bg-orange-500/20 text-orange-200 border-orange-400/35",
  "Batch Template": "bg-violet-500/20 text-violet-200 border-violet-400/35",
  "Editing Ref": "bg-slate-500/20 text-slate-200 border-slate-400/35",
};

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
  const [plannedIds, setPlannedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [activeTab, setActiveTab] = useState<"library" | "batch">("library");
  const [category, setCategory] = useState<"All" | ReelCategory>("All");
  const [language, setLanguage] = useState<"All" | ReelLanguage>("All");
  const [zeroPropsOnly, setZeroPropsOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedReelId, setSelectedReelId] = useState<string | null>(null);
  const [showEmbed, setShowEmbed] = useState(false);

  const [shoppingOpen, setShoppingOpen] = useState(false);
  const [spinOpen, setSpinOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [spinPick, setSpinPick] = useState<ReelGame | null>(null);
  const [addReelOpen, setAddReelOpen] = useState(false);

  const [draftPick, setDraftPick] = useState<Record<string, "A" | "B">>({});
  const [revealAll, setRevealAll] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [editingQaId, setEditingQaId] = useState<string | null>(null);
  const [qaDraft, setQaDraft] = useState({ question: "", answer: "", clue: "" });
  const [newQaOpen, setNewQaOpen] = useState(false);
  const [newQa, setNewQa] = useState({ question: "", answer: "", clue: "" });

  const [editingSceneId, setEditingSceneId] = useState<string | null>(null);
  const [sceneDraft, setSceneDraft] = useState<BatchScene | null>(null);

  const [newReelForm, setNewReelForm] = useState<{
    title: string;
    url: string;
    creator: string;
    language: ReelLanguage;
    category: ReelCategory;
    players: string;
    propsText: string;
    summary: string;
  }>({
    title: "",
    url: "",
    creator: "",
    language: "Telugu",
    category: "TFI Movie Quiz",
    players: "2–4 Friends",
    propsText: "",
    summary: "",
  });

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setReels(loadFromStorage(STORAGE_REELS_KEY, INITIAL_REEL_GAMES));
    setBatchScenes(loadFromStorage(STORAGE_BATCH_KEY, INITIAL_BATCH_TEMPLATE));
    setCheckedProps(loadFromStorage(STORAGE_PROPS_KEY, {}));
    setPlannedIds(loadFromStorage(STORAGE_PLANNED_KEY, []));
    setHydrated(true);
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_REELS_KEY, JSON.stringify(reels));
      window.localStorage.setItem(STORAGE_BATCH_KEY, JSON.stringify(batchScenes));
      window.localStorage.setItem(STORAGE_PROPS_KEY, JSON.stringify(checkedProps));
      window.localStorage.setItem(STORAGE_PLANNED_KEY, JSON.stringify(plannedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [reels, batchScenes, checkedProps, plannedIds, hydrated]);

  useEffect(() => {
    if (selectedReelId) {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      });
    }
  }, [selectedReelId]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2200);
  };

  const filteredReels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reels.filter((r) => {
      if (category !== "All" && r.category !== category) return false;
      if (language !== "All" && r.language !== language) return false;
      if (
        zeroPropsOnly &&
        !r.propsNeeded.some(
          (p) => p.toLowerCase().includes("zero") || p.toLowerCase().includes("none")
        )
      ) {
        return false;
      }
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.creator.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.language.toLowerCase().includes(q) ||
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
  }, [reels, category, language, zeroPropsOnly, query]);

  const activeReel = useMemo(
    () => (selectedReelId ? reels.find((r) => r.id === selectedReelId) ?? null : null),
    [reels, selectedReelId]
  );

  const masterShoppingList = useMemo(() => {
    const selected = reels.filter((r) => plannedIds.includes(r.id));
    const map = new Map<string, { prop: string; sticker: string; count: number }>();
    selected.forEach((r) => {
      r.propsNeeded.forEach((p) => {
        const lower = p.toLowerCase();
        if (lower.includes("zero") || lower.includes("none")) return;
        const key = lower.trim();
        const existing = map.get(key);
        if (existing) existing.count += 1;
        else map.set(key, { prop: p, sticker: getPropSticker(p), count: 1 });
      });
    });
    return Array.from(map.values());
  }, [reels, plannedIds]);

  const totalQaCount = useMemo(
    () => reels.reduce((acc, r) => acc + r.qaBank.length, 0),
    [reels]
  );
  const playableCount = useMemo(() => reels.filter((r) => r.isGame).length, [reels]);

  const openReelPage = (id: string) => {
    window.setTimeout(() => {
      setSelectedReelId(id);
      setShowEmbed(false);
      setEditingQaId(null);
      setNewQaOpen(false);
      setRevealAll(false);
      setShoppingOpen(false);
      setSpinOpen(false);
      setAddReelOpen(false);
    }, 0);
  };

  const closeReelPage = () => {
    window.setTimeout(() => {
      setSelectedReelId(null);
    }, 0);
  };

  const toggleProp = (reelId: string, prop: string) => {
    const key = `${reelId}::${prop}`;
    setCheckedProps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const togglePlanned = (id: string) => {
    setPlannedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const assignDraft = (qaId: string, side: "A" | "B") => {
    setDraftPick((prev) => {
      const next = { ...prev };
      if (next[qaId] === side) delete next[qaId];
      else next[qaId] = side;
      return next;
    });
  };

  const runSpinner = () => {
    const pool = filteredReels.filter((r) => r.isGame);
    const list = pool.length > 0 ? pool : reels;
    setSpinOpen(true);
    setShoppingOpen(false);
    setAddReelOpen(false);
    setSpinning(true);
    let ticks = 0;
    const interval = window.setInterval(() => {
      setSpinPick(list[Math.floor(Math.random() * list.length)]);
      ticks += 1;
      if (ticks >= 12) {
        window.clearInterval(interval);
        setSpinning(false);
      }
    }, 85);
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
    showToast("Saved!");
  };

  const deleteQa = (reelId: string, qaId: string) => {
    setReels((prev) =>
      prev.map((r) =>
        r.id !== reelId ? r : { ...r, qaBank: r.qaBank.filter((q) => q.id !== qaId) }
      )
    );
    showToast("Removed");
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
    showToast("Added!");
  };

  const copyShootSheet = async (reel: ReelGame) => {
    const text = [
      `REEL #${reel.order}: ${reel.title} (${reel.teluguTag})`,
      `Language: ${reel.language} | Category: ${reel.category}`,
      `Players: ${reel.players} | Ref: ${reel.url}`,
      ``,
      `HOW TO PLAY:`,
      ...reel.howToPlay.map((step, i) => `${i + 1}. ${step}`),
      ``,
      `SCORING: ${reel.scoringRule}`,
      ``,
      `PROPS NEEDED:`,
      ...reel.propsNeeded.map((p) => `${getPropSticker(p)} ${p}`),
      ``,
      `TELUGU Q&A / PROMPTS:`,
      ...reel.qaBank.map(
        (qa, i) =>
          `${i + 1}. ${qa.question} — ${qa.answer}${qa.clue ? ` (${qa.clue})` : ""}`
      ),
      ``,
      `TWIST: ${reel.twistIdea}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied for WhatsApp!");
    } catch {
      showToast("Copy failed");
    }
  };

  const copyBatchTemplate = async () => {
    const text = [
      `NEW BATCH VIDEO TEMPLATE (~34s Vertical)`,
      ``,
      ...batchScenes.map(
        (s, i) =>
          `${i + 1}. [${s.timeRange}] ${s.title}\n   Action: ${s.visualAction}\n   Audio: ${s.audioCue}\n   Props: ${s.props}`
      ),
    ].join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("Batch script copied!");
    } catch {
      showToast("Copy failed");
    }
  };

  const handleAddReel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReelForm.title.trim() || !newReelForm.url.trim()) return;
    const match = newReelForm.url.match(/\/(?:p|reel)\/([A-Za-z0-9_-]+)/);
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
      language: newReelForm.language,
      creator: newReelForm.creator.trim() || "Custom Ref",
      durationSec: 45,
      likes: 0,
      comments: 0,
      title: newReelForm.title.trim(),
      teluguTag: "కొత్త రీల్ ఐడియా",
      category: newReelForm.category,
      isGame:
        newReelForm.category !== "Batch Template" &&
        newReelForm.category !== "Editing Ref",
      players: newReelForm.players.trim() || "2–4 Friends",
      difficulty: "Easy",
      bestFor: "Custom batch shoot",
      summary: newReelForm.summary.trim() || "Added from Instagram link.",
      howToPlay: ["Add rules after watching the reel."],
      scoringRule: "TBD",
      propsNeeded: propsArr.length > 0 ? propsArr : ["Phone + tripod"],
      editingTips: ["Keep hook strong in first 2 seconds."],
      twistIdea: "Add a Telugu movie/song twist!",
      qaBank: [],
    };
    setReels((prev) => [...prev, added]);
    setAddReelOpen(false);
    setNewReelForm({
      title: "",
      url: "",
      creator: "",
      language: "Telugu",
      category: "TFI Movie Quiz",
      players: "2–4 Friends",
      propsText: "",
      summary: "",
    });
    openReelPage(added.id);
    showToast("Reel added!");
  };

  const resetAllData = () => {
    if (!window.confirm("Reset all custom edits, Q&As, and prop checks?")) return;
    setReels(INITIAL_REEL_GAMES);
    setBatchScenes(INITIAL_BATCH_TEMPLATE);
    setCheckedProps({});
    setPlannedIds([]);
    window.localStorage.removeItem(STORAGE_REELS_KEY);
    window.localStorage.removeItem(STORAGE_BATCH_KEY);
    window.localStorage.removeItem(STORAGE_PROPS_KEY);
    window.localStorage.removeItem(STORAGE_PLANNED_KEY);
    showToast("Reset complete!");
  };

  const saveBatchScene = () => {
    if (!sceneDraft) return;
    setBatchScenes((prev) => prev.map((s) => (s.id === sceneDraft.id ? sceneDraft : s)));
    setEditingSceneId(null);
    setSceneDraft(null);
    showToast("Shot saved!");
  };

  return (
    <div
      className="min-h-screen w-full text-slate-100"
      style={{
        backgroundColor: "#070913",
        backgroundImage:
          "radial-gradient(circle at 12% 8%, rgba(244,63,94,0.14), transparent 34%), radial-gradient(circle at 88% 12%, rgba(251,191,36,0.10), transparent 36%), radial-gradient(circle at 50% 90%, rgba(34,211,238,0.09), transparent 40%)",
      }}
    >
      {/* Lightweight Sticky Top Bar (No GPU backdrop blur stall) */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070913]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">mukulmbr.in</span>
            </Link>
            <span className="font-display text-sm font-bold text-white sm:text-base">
              Reel Game Lab
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={runSpinner}
              className="inline-flex items-center gap-1 rounded-full border border-violet-400/40 bg-violet-500/15 px-2.5 py-1.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/25 sm:px-3"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Spin</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShoppingOpen((v) => !v);
                setAddReelOpen(false);
                setSpinOpen(false);
              }}
              className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 sm:px-3"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {plannedIds.length > 0 && (
                <span className="rounded-full bg-emerald-400 px-1.5 text-[10px] font-black text-slate-950">
                  {plannedIds.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setAddReelOpen((v) => !v);
                setShoppingOpen(false);
                setSpinOpen(false);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Add Reel</span>
            </button>
            <button
              type="button"
              onClick={resetAllData}
              title="Reset"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] p-1.5 text-slate-400 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8">
        {/* Inline Shopping List Panel */}
        {shoppingOpen && (
          <section className="mb-6 rounded-2xl border border-emerald-400/35 bg-[#0d1222] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-white">
                🛒 Batch Shopping List ({plannedIds.length} games planned)
              </h2>
              <button
                type="button"
                onClick={() => setShoppingOpen(false)}
                className="rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {masterShoppingList.length === 0 ? (
              <p className="mt-3 text-xs text-slate-400">
                Tap &ldquo;+ Plan&rdquo; on any reel cards to build a combined shopping list!
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {masterShoppingList.map((item) => (
                    <div
                      key={item.prop}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#070913] px-3 py-2 text-xs"
                    >
                      <span className="flex items-center gap-2">
                        <span>{item.sticker}</span>
                        {item.prop}
                      </span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold">
                        ×{item.count}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const txt = masterShoppingList
                      .map((i) => `${i.sticker} ${i.prop}`)
                      .join("\n");
                    await navigator.clipboard.writeText(`BATCH SHOPPING LIST:\n${txt}`);
                    showToast("Shopping list copied!");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy for WhatsApp
                </button>
              </div>
            )}
          </section>
        )}

        {/* Inline Random Game Spinner Panel */}
        {spinOpen && spinPick && (
          <section className="mb-6 rounded-2xl border border-violet-400/40 bg-[#0d1222] p-5 text-center">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-300">
                {spinning ? "🎲 Spinning..." : "🎉 Tonight's Random Pick!"}
              </p>
              <button
                type="button"
                onClick={() => setSpinOpen(false)}
                className="rounded-full p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:text-left">
              {spinPick.previewImage && (
                <img
                  src={spinPick.previewImage}
                  alt={spinPick.title}
                  className="h-40 w-28 rounded-xl object-cover"
                />
              )}
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  #{spinPick.order} {spinPick.title}
                </h3>
                <p className="text-xs text-amber-200">{spinPick.teluguTag}</p>
                <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                  <button
                    type="button"
                    onClick={runSpinner}
                    className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white"
                  >
                    🎲 Spin Again
                  </button>
                  <button
                    type="button"
                    onClick={() => openReelPage(spinPick.id)}
                    className="rounded-full bg-gradient-to-r from-rose-500 to-amber-400 px-5 py-2 text-xs font-bold text-slate-950"
                  >
                    Open Guide
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Inline Add Reel Form */}
        {addReelOpen && (
          <form
            onSubmit={handleAddReel}
            className="mb-6 rounded-2xl border border-amber-400/35 bg-[#0d1222] p-4 sm:p-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-white">
                Add New Instagram Reel
              </h2>
              <button
                type="button"
                onClick={() => setAddReelOpen(false)}
                className="rounded-full p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <input
                required
                value={newReelForm.title}
                onChange={(e) => setNewReelForm({ ...newReelForm, title: e.target.value })}
                placeholder="Game / Reel Title"
                className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
              />
              <input
                required
                value={newReelForm.url}
                onChange={(e) => setNewReelForm({ ...newReelForm, url: e.target.value })}
                placeholder="Instagram URL (https://www.instagram.com/p/...)"
                className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
              />
              <select
                value={newReelForm.language}
                onChange={(e) =>
                  setNewReelForm({ ...newReelForm, language: e.target.value as ReelLanguage })
                }
                className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-xs text-white outline-none"
              >
                {REEL_LANGUAGES.filter((l) => l !== "All").map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
              <select
                value={newReelForm.category}
                onChange={(e) =>
                  setNewReelForm({ ...newReelForm, category: e.target.value as ReelCategory })
                }
                className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-xs text-white outline-none"
              >
                {REEL_CATEGORIES.filter((c) => c !== "All").map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                value={newReelForm.propsText}
                onChange={(e) => setNewReelForm({ ...newReelForm, propsText: e.target.value })}
                placeholder="Props (comma separated: bell, balloons...)"
                className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-xs text-white outline-none"
              />
              <input
                value={newReelForm.players}
                onChange={(e) => setNewReelForm({ ...newReelForm, players: e.target.value })}
                placeholder="Players (e.g., 2–4 Friends)"
                className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-xs text-white outline-none"
              />
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddReelOpen(false)}
                className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-rose-500 to-amber-400 px-5 py-1.5 text-xs font-bold text-slate-950"
              >
                Save Reel
              </button>
            </div>
          </form>
        )}

        {/* MAIN CONTENT: Either Full-Page Reel Detail OR Gallery */}
        {activeReel ? (
          <div key={`detail-${activeReel.id}`}>
          <article className="space-y-5 pb-16">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0d1222] p-3">
              <button
                type="button"
                onClick={closeReelPage}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white hover:text-slate-950"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Reels
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => togglePlanned(activeReel.id)}
                  className={`rounded-full border px-3 py-2 text-xs font-bold ${
                    plannedIds.includes(activeReel.id)
                      ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                      : "border-white/15 bg-white/5 text-slate-200"
                  }`}
                >
                  {plannedIds.includes(activeReel.id) ? "✓ In List" : "+ Plan"}
                </button>
                <button
                  type="button"
                  onClick={() => copyShootSheet(activeReel)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy Sheet
                </button>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left: Poster + Optional Embed */}
              <div className="lg:col-span-4">
                <div className="mx-auto max-w-[300px] overflow-hidden rounded-2xl border border-white/10 bg-black lg:max-w-none">
                  {showEmbed ? (
                    <iframe
                      src={`https://www.instagram.com/p/${activeReel.code}/embed/`}
                      className="h-[460px] w-full border-0 bg-white sm:h-[520px]"
                      allow="encrypted-media"
                      title={`Instagram embed for ${activeReel.title}`}
                    />
                  ) : (
                    <div className="relative aspect-[9/14] w-full bg-slate-900">
                      {activeReel.previewImage ? (
                        <img
                          src={activeReel.previewImage}
                          alt={activeReel.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-slate-500">
                          <Film className="h-12 w-12" />
                        </div>
                      )}
                      <span
                        className={`absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${LANG_STYLES[activeReel.language]}`}
                      >
                        {activeReel.language}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mx-auto mt-3 grid max-w-[300px] grid-cols-2 gap-2 lg:max-w-none">
                  <button
                    type="button"
                    onClick={() => setShowEmbed((v) => !v)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#0d1222] px-3 py-2.5 text-xs font-semibold text-white"
                  >
                    {showEmbed ? (
                      <>
                        <ImageIcon className="h-3.5 w-3.5" /> Poster
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" /> Watch Embed
                      </>
                    )}
                  </button>
                  <a
                    href={activeReel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-amber-400 px-3 py-2.5 text-xs font-bold text-slate-950"
                  >
                    Open IG <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-white/10 bg-[#0d1222] p-3">
                    <p className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Users className="h-3 w-3" /> Players
                    </p>
                    <p className="mt-0.5 text-xs font-semibold">{activeReel.players}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0d1222] p-3">
                    <p className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Clock className="h-3 w-3" /> Length
                    </p>
                    <p className="mt-0.5 text-xs font-semibold">
                      {formatDuration(activeReel.durationSec)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0d1222] p-3">
                    <p className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Heart className="h-3 w-3 text-rose-400" /> Likes
                    </p>
                    <p className="mt-0.5 text-xs font-semibold">
                      {formatLikes(activeReel.likes)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0d1222] p-3">
                    <p className="flex items-center gap-1 text-[10px] text-slate-400">
                      <MessageCircle className="h-3 w-3 text-cyan-400" /> Comments
                    </p>
                    <p className="mt-0.5 text-xs font-semibold">
                      {formatLikes(activeReel.comments)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: All Details */}
              <div className="space-y-5 lg:col-span-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs font-bold">
                      Reel #{activeReel.order}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${CAT_ACCENT[activeReel.category]}`}
                    >
                      {activeReel.category}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${LANG_STYLES[activeReel.language]}`}
                    >
                      {activeReel.language}
                    </span>
                  </div>
                  <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    {activeReel.title}
                  </h1>
                  <p className="mt-1 text-sm text-amber-200/85">
                    {activeReel.teluguTag} · by {activeReel.creator}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {activeReel.summary}
                  </p>
                </div>

                {activeReel.isGame && <HostModeBar />}

                {/* Props Checklist with Stickers */}
                <section className="rounded-2xl border border-white/10 bg-[#0d1222] p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-sm font-bold text-white">
                      🎒 Things / Props Needed
                    </h2>
                    <span className="text-[11px] text-slate-400">Tap to tick</span>
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {activeReel.propsNeeded.map((prop) => {
                      const checked = !!checkedProps[`${activeReel.id}::${prop}`];
                      return (
                        <button
                          type="button"
                          key={prop}
                          onClick={() => toggleProp(activeReel.id, prop)}
                          className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-xs ${
                            checked
                              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200 line-through"
                              : "border-white/10 bg-[#070913] text-slate-100"
                          }`}
                        >
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/5 text-base">
                            {getPropSticker(prop)}
                          </span>
                          <span className="flex-1">{prop}</span>
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              checked ? "text-emerald-400" : "text-slate-600"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Rules & Twist */}
                <div className="grid gap-4 md:grid-cols-2">
                  <section className="rounded-2xl border border-white/10 bg-[#0d1222] p-4">
                    <h2 className="font-display text-sm font-bold text-white">
                      🕹️ How to Play
                    </h2>
                    <ol className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                      {activeReel.howToPlay.map((step, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-[10px] font-bold text-cyan-200">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <div className="mt-3 rounded-xl bg-[#070913] p-2.5 text-xs">
                      <span className="font-semibold text-amber-300">🏆 Scoring: </span>
                      <span className="text-slate-300">{activeReel.scoringRule}</span>
                    </div>
                  </section>

                  <div className="space-y-3">
                    <section className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4">
                      <h2 className="font-display text-sm font-bold text-amber-200">
                        ✨ Telugu Twist Idea
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-amber-50/90">
                        {activeReel.twistIdea}
                      </p>
                    </section>
                    <section className="rounded-2xl border border-white/10 bg-[#0d1222] p-4">
                      <h2 className="font-display text-sm font-bold text-white">
                        ✂️ Editing Tips
                      </h2>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                        {activeReel.editingTips.map((tip, i) => (
                          <li key={i} className="flex gap-2">
                            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>
                </div>

                {/* Q&A / Draft Pool / Unreleased TFI / Old TV Ads */}
                <section className="rounded-2xl border border-white/10 bg-[#0d1222] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display text-sm font-bold text-white">
                        {activeReel.code === "DhNTbRlphxs"
                          ? `🏏 Latest T20 & All-Time India Draft Pool (${activeReel.qaBank.length})`
                          : activeReel.code === "DeT_Y1WvH-P"
                          ? `🔥 Unreleased Hyped TFI Movies (${activeReel.qaBank.length})`
                          : activeReel.code === "DhIc82vh78G"
                          ? `📺 Classic TV Ads + Watch Links (${activeReel.qaBank.length})`
                          : `❓ Telugu Q&A / Movie Prompts (${activeReel.qaBank.length})`}
                      </h2>
                      <p className="text-[11px] text-slate-400">
                        {activeReel.code === "DhNTbRlphxs"
                          ? "Tap Side A or Side B to draft your Playing XI"
                          : activeReel.code === "DeT_Y1WvH-P"
                          ? "Budget: 40 pts per side · Max 4 movies each"
                          : "Edit or add your own Telugu movies & songs anytime"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setRevealAll((v) => !v)}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200"
                      >
                        {revealAll ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" /> Hide
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" /> Reveal All
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewQaOpen((v) => !v)}
                        className="inline-flex items-center gap-1 rounded-full bg-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </button>
                    </div>
                  </div>

                  {(activeReel.code === "DhNTbRlphxs" ||
                    activeReel.code === "DeT_Y1WvH-P") && (() => {
                    const aItems = activeReel.qaBank.filter((q) => draftPick[q.id] === "A");
                    const bItems = activeReel.qaBank.filter((q) => draftPick[q.id] === "B");
                    const isBudget = activeReel.code === "DeT_Y1WvH-P";
                    const spentA = aItems.reduce((s, q) => s + (q.cost ?? 0), 0);
                    const spentB = bItems.reduce((s, q) => s + (q.cost ?? 0), 0);
                    return (
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs">
                          <div className="flex items-center justify-between font-bold text-amber-200">
                            <span>Side A ({aItems.length}{isBudget ? "/4" : "/11"})</span>
                            {isBudget && <span>Budget: {40 - spentA} pts</span>}
                          </div>
                          <p className="mt-1 text-[11px] text-amber-100/80">
                            {aItems.length > 0
                              ? aItems.map((x) => x.question).join(", ")
                              : "No picks yet"}
                          </p>
                        </div>
                        <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-3 text-xs">
                          <div className="flex items-center justify-between font-bold text-cyan-200">
                            <span>Side B ({bItems.length}{isBudget ? "/4" : "/11"})</span>
                            {isBudget && <span>Budget: {40 - spentB} pts</span>}
                          </div>
                          <p className="mt-1 text-[11px] text-cyan-100/80">
                            {bItems.length > 0
                              ? bItems.map((x) => x.question).join(", ")
                              : "No picks yet"}
                          </p>
                        </div>
                      </div>
                    );
                  })()}

                  {newQaOpen && (
                    <div className="mt-3 space-y-2 rounded-xl border border-cyan-400/40 bg-[#070913] p-3.5">
                      <input
                        value={newQa.question}
                        onChange={(e) => setNewQa({ ...newQa, question: e.target.value })}
                        placeholder="Question / Movie / Player..."
                        className="w-full rounded-lg border border-white/15 bg-[#0d1222] px-3 py-2 text-xs text-white outline-none"
                      />
                      <input
                        value={newQa.answer}
                        onChange={(e) => setNewQa({ ...newQa, answer: e.target.value })}
                        placeholder="Answer / Director / Role"
                        className="w-full rounded-lg border border-white/15 bg-[#0d1222] px-3 py-2 text-xs text-white outline-none"
                      />
                      <input
                        value={newQa.clue}
                        onChange={(e) => setNewQa({ ...newQa, clue: e.target.value })}
                        placeholder="Optional clue"
                        className="w-full rounded-lg border border-white/15 bg-[#0d1222] px-3 py-2 text-xs text-white outline-none"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setNewQaOpen(false)}
                          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-300"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => addQa(activeReel.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950"
                        >
                          <Check className="h-3.5 w-3.5" /> Save
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-3 space-y-2">
                    {activeReel.qaBank.map((qa, idx) => {
                      const isShown =
                        revealAll ||
                        !!revealedIds[qa.id] ||
                        activeReel.code === "DhNTbRlphxs" ||
                        activeReel.code === "DeT_Y1WvH-P";
                      const isEditing = editingQaId === qa.id;
                      return (
                        <div
                          key={qa.id}
                          className="rounded-xl border border-white/10 bg-[#070913] p-3.5"
                        >
                          {isEditing ? (
                            <div className="space-y-2">
                              <input
                                value={qaDraft.question}
                                onChange={(e) =>
                                  setQaDraft({ ...qaDraft, question: e.target.value })
                                }
                                className="w-full rounded-lg border border-white/15 bg-[#0d1222] px-3 py-2 text-xs text-white outline-none"
                              />
                              <input
                                value={qaDraft.answer}
                                onChange={(e) =>
                                  setQaDraft({ ...qaDraft, answer: e.target.value })
                                }
                                className="w-full rounded-lg border border-white/15 bg-[#0d1222] px-3 py-2 text-xs text-white outline-none"
                              />
                              <input
                                value={qaDraft.clue}
                                onChange={(e) =>
                                  setQaDraft({ ...qaDraft, clue: e.target.value })
                                }
                                placeholder="Optional clue"
                                className="w-full rounded-lg border border-white/15 bg-[#0d1222] px-3 py-2 text-xs text-white outline-none"
                              />
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setEditingQaId(null)}
                                  className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-300"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() => saveEditQa(activeReel.id, qa.id)}
                                  className="rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950"
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-semibold text-white">
                                  <span className="mr-1.5 text-amber-300">#{idx + 1}</span>
                                  {qa.question}
                                  {qa.group && (
                                    <span className="ml-2 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300">
                                      {qa.group}
                                    </span>
                                  )}
                                  {typeof qa.cost === "number" && (
                                    <span className="ml-1.5 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold text-amber-200">
                                      {qa.cost} pts
                                    </span>
                                  )}
                                </p>
                                {qa.clue && (
                                  <p className="mt-1 text-[11px] text-slate-400">
                                    💡 {qa.clue}
                                  </p>
                                )}
                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                  {isShown ? (
                                    <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                                      ✅ {qa.answer}
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setRevealedIds((p) => ({ ...p, [qa.id]: true }))
                                      }
                                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300"
                                    >
                                      <Eye className="h-3 w-3" /> Reveal
                                    </button>
                                  )}
                                  {qa.mediaUrl && (
                                    <a
                                      href={qa.mediaUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1 rounded-lg border border-rose-400/35 bg-rose-500/15 px-2.5 py-1 text-[11px] font-semibold text-rose-200"
                                    >
                                      <Play className="h-3 w-3 fill-rose-200" />
                                      {qa.mediaLabel ?? "Watch Ad"}
                                    </a>
                                  )}
                                  {(activeReel.code === "DhNTbRlphxs" ||
                                    activeReel.code === "DeT_Y1WvH-P") && (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => assignDraft(qa.id, "A")}
                                        className={`rounded-lg border px-2 py-1 text-[10px] font-bold ${
                                          draftPick[qa.id] === "A"
                                            ? "border-amber-400 bg-amber-400 text-slate-950"
                                            : "border-amber-400/30 text-amber-200"
                                        }`}
                                      >
                                        {draftPick[qa.id] === "A" ? "✓ Side A" : "+ Side A"}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => assignDraft(qa.id, "B")}
                                        className={`rounded-lg border px-2 py-1 text-[10px] font-bold ${
                                          draftPick[qa.id] === "B"
                                            ? "border-cyan-400 bg-cyan-400 text-slate-950"
                                            : "border-cyan-400/30 text-cyan-200"
                                        }`}
                                      >
                                        {draftPick[qa.id] === "B" ? "✓ Side B" : "+ Side B"}
                                      </button>
                                    </>
                                  )}
                                </div>
                              </div>
                              <div className="flex shrink-0 items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => startEditQa(qa)}
                                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                                >
                                  <Edit3 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteQa(activeReel.id, qa.id)}
                                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/20 hover:text-rose-300"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>
          </article>
          </div>
        ) : (
          /* GALLERY / BATCH TEMPLATE VIEW */
          <div key="gallery-view">
            <section className="rounded-3xl border border-white/10 bg-[#0d1222]/90 p-5 sm:p-7">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
                    <Sparkles className="h-3.5 w-3.5" />
                    Telugu Batch Creator Vault
                  </span>
                  <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-4xl">
                    Pick a Reel. Grab the Props.{" "}
                    <span className="text-amber-300">Shoot the Madness.</span>
                  </h1>
                  <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                    Tap any card to open its full-page shoot guide, prop stickers, Host Mode
                    timer/buzzer, and editable Telugu movie Q&amp;As.
                  </p>
                </div>
                <div className="grid grid-cols-4 gap-2 lg:w-[400px] lg:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-[#070913] p-2.5 sm:p-3">
                    <p className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Film className="h-3 w-3 text-rose-400" /> Reels
                    </p>
                    <p className="font-display text-lg font-bold sm:text-2xl">{reels.length}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#070913] p-2.5 sm:p-3">
                    <p className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Clapperboard className="h-3 w-3 text-emerald-400" /> Games
                    </p>
                    <p className="font-display text-lg font-bold sm:text-2xl">{playableCount}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#070913] p-2.5 sm:p-3">
                    <p className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Sparkles className="h-3 w-3 text-amber-400" /> Q&amp;As
                    </p>
                    <p className="font-display text-lg font-bold sm:text-2xl">{totalQaCount}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#070913] p-2.5 sm:p-3">
                    <p className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Layers className="h-3 w-3 text-cyan-400" /> Shots
                    </p>
                    <p className="font-display text-lg font-bold sm:text-2xl">{batchScenes.length}</p>
                  </div>
                </div>
              </div>
            </section>

            <div className="mt-5 inline-flex rounded-full border border-white/10 bg-[#0d1222] p-1">
              <button
                type="button"
                onClick={() => setActiveTab("library")}
                className={`rounded-full px-4 py-2 text-xs font-semibold ${
                  activeTab === "library" ? "bg-white text-slate-950" : "text-slate-300"
                }`}
              >
                Reel Previews ({reels.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("batch")}
                className={`rounded-full px-4 py-2 text-xs font-semibold ${
                  activeTab === "batch" ? "bg-white text-slate-950" : "text-slate-300"
                }`}
              >
                Batch Template
              </button>
            </div>

            {activeTab === "library" ? (
              <div className="mt-4">
                <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d1222] p-3.5 sm:p-4">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search movie, game, prop, creator..."
                      className="w-full rounded-xl border border-white/10 bg-[#070913] py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-amber-400/60"
                    />
                  </div>
                  <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:pb-0">
                    <span className="mr-1 inline-flex shrink-0 items-center gap-1 text-[11px] text-slate-400">
                      <Globe className="h-3.5 w-3.5" />
                    </span>
                    {REEL_LANGUAGES.map((lang) => (
                      <button
                        type="button"
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                          language === lang
                            ? lang === "All"
                              ? "border-white bg-white text-slate-950"
                              : LANG_STYLES[lang]
                            : "border-white/10 text-slate-400"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-white/10 pt-2.5 pb-1 [scrollbar-width:none] sm:flex-wrap sm:pb-0">
                    <button
                      type="button"
                      onClick={() => setZeroPropsOnly((v) => !v)}
                      className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold ${
                        zeroPropsOnly
                          ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                          : "border-emerald-400/30 text-emerald-300"
                      }`}
                    >
                      ✨ Zero Props
                    </button>
                    {REEL_CATEGORIES.map((cat) => (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium ${
                          category === cat
                            ? "border-cyan-400 bg-cyan-400/15 text-cyan-200"
                            : "border-white/10 text-slate-400"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2-Column Mobile / 4-Column Desktop Poster Grid */}
                <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredReels.map((r) => {
                    const doneProps = r.propsNeeded.filter(
                      (p) => checkedProps[`${r.id}::${p}`]
                    ).length;
                    const stickers = Array.from(
                      new Set(r.propsNeeded.map((p) => getPropSticker(p)))
                    ).slice(0, 4);
                    return (
                      <div
                        key={r.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => openReelPage(r.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") openReelPage(r.id);
                        }}
                        className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1222] text-left transition hover:border-amber-400/50 sm:rounded-3xl"
                      >
                        <div className="relative aspect-[9/14] w-full overflow-hidden bg-slate-900">
                          {r.previewImage ? (
                            <img
                              src={r.previewImage}
                              alt={r.title}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <Film className="h-10 w-10 text-white/30" />
                            </div>
                          )}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d1a] via-[#090d1a]/25 to-[#090d1a]/50" />
                          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-1 sm:inset-x-3 sm:top-3">
                            <div className="flex flex-wrap gap-1">
                              <span className="rounded-full bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                #{r.order}
                              </span>
                              <span
                                className={`rounded-full border px-1.5 py-0.5 text-[9px] font-bold sm:text-[10px] ${LANG_STYLES[r.language]}`}
                              >
                                {r.language}
                              </span>
                            </div>
                            <span className="rounded-full bg-black/75 px-1.5 py-0.5 text-[9px] font-semibold text-rose-300 sm:text-[10px]">
                              ♥ {formatLikes(r.likes)}
                            </span>
                          </div>
                          <div className="absolute inset-x-2 bottom-2 sm:inset-x-3 sm:bottom-3">
                            <span
                              className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-semibold sm:text-[10px] ${CAT_ACCENT[r.category]}`}
                            >
                              {r.category}
                            </span>
                            <h3 className="mt-1.5 font-display text-xs font-bold leading-tight text-white sm:text-sm">
                              {r.title}
                            </h3>
                            <p className="mt-0.5 hidden text-[11px] text-amber-200/85 sm:block">
                              {r.teluguTag}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-2 p-2.5 sm:p-3.5">
                          <div className="flex items-center justify-between">
                            <div className="flex gap-1">
                              {stickers.map((st, i) => (
                                <span
                                  key={i}
                                  className="grid h-6 w-6 place-items-center rounded-md bg-white/5 text-xs sm:h-7 sm:w-7 sm:text-sm"
                                >
                                  {st}
                                </span>
                              ))}
                            </div>
                            <span className="text-[10px] font-medium text-emerald-300">
                              {doneProps}/{r.propsNeeded.length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-slate-400">
                            <span className="truncate">{r.players}</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePlanned(r.id);
                              }}
                              className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                                plannedIds.includes(r.id)
                                  ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                                  : "border-white/15 bg-white/5 text-slate-300"
                              }`}
                            >
                              {plannedIds.includes(r.id) ? "✓" : "+ Plan"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <section className="mt-4 rounded-3xl border border-white/10 bg-[#0d1222] p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                      New Telugu Batch Video Template (~34s)
                    </h2>
                    <p className="mt-1 text-xs text-slate-300">
                      Combines Balloon Jump (#04), Hostel Montage (#14), Heads-Up/Font (#07 &amp;
                      #11), and 2AM Blanket Drop (#13).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={copyBatchTemplate}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950"
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy Script
                  </button>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {batchScenes.map((scene, idx) => {
                    const isEditing = editingSceneId === scene.id && sceneDraft;
                    return (
                      <div
                        key={scene.id}
                        className="rounded-2xl border border-white/10 bg-[#070913] p-4"
                      >
                        {isEditing ? (
                          <div className="space-y-2">
                            <input
                              value={sceneDraft.timeRange}
                              onChange={(e) =>
                                setSceneDraft({ ...sceneDraft, timeRange: e.target.value })
                              }
                              className="w-full rounded-lg border border-white/15 bg-[#0d1222] px-3 py-1.5 text-xs text-white"
                            />
                            <input
                              value={sceneDraft.title}
                              onChange={(e) =>
                                setSceneDraft({ ...sceneDraft, title: e.target.value })
                              }
                              className="w-full rounded-lg border border-white/15 bg-[#0d1222] px-3 py-1.5 text-xs text-white"
                            />
                            <textarea
                              rows={2}
                              value={sceneDraft.visualAction}
                              onChange={(e) =>
                                setSceneDraft({ ...sceneDraft, visualAction: e.target.value })
                              }
                              className="w-full rounded-lg border border-white/15 bg-[#0d1222] px-3 py-1.5 text-xs text-white"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingSceneId(null);
                                  setSceneDraft(null);
                                }}
                                className="rounded-lg border border-white/15 px-3 py-1 text-xs text-slate-300"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={saveBatchScene}
                                className="rounded-lg bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center justify-between">
                              <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-cyan-200">
                                {idx + 1}. {scene.timeRange}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingSceneId(scene.id);
                                  setSceneDraft({ ...scene });
                                }}
                                className="rounded-lg p-1 text-slate-400 hover:text-white"
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <h3 className="mt-2 font-display text-sm font-bold text-white">
                              {scene.title}
                            </h3>
                            <p className="mt-1 text-xs text-slate-300">{scene.visualAction}</p>
                            <p className="mt-2 text-[11px] text-amber-200/80">
                              🎵 {scene.audioCue}
                            </p>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full border border-emerald-400/40 bg-[#0d1222] px-4 py-2 text-xs font-bold text-emerald-300 shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
