import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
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
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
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

const STORAGE_REELS_KEY = "mukul_reel_games_v2";
const STORAGE_PROPS_KEY = "mukul_reel_props_checked_v2";
const STORAGE_BATCH_KEY = "mukul_reel_batch_template_v2";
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
      {
        property: "og:description",
        content:
          "Interactive reel game planner with previews, Telugu Q&A banks, stickered props, and batch video template.",
      },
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
  "TFI Movie Quiz": "from-amber-500/25 to-rose-500/20 text-amber-200 border-amber-400/30",
  "Telugu Music": "from-fuchsia-500/25 to-pink-500/20 text-pink-200 border-pink-400/30",
  "Physical / Dance": "from-cyan-500/25 to-blue-500/20 text-cyan-200 border-cyan-400/30",
  "Sports / Draft": "from-emerald-500/25 to-teal-500/20 text-emerald-200 border-emerald-400/30",
  Nostalgia: "from-orange-500/25 to-amber-500/20 text-orange-200 border-orange-400/30",
  "Batch Template": "from-violet-500/25 to-indigo-500/20 text-violet-200 border-violet-400/30",
  "Editing Ref": "from-slate-500/25 to-zinc-500/20 text-slate-200 border-slate-400/30",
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
  const [hydrated, setHydrated] = useState(false);

  const [activeTab, setActiveTab] = useState<"library" | "batch">("library");
  const [category, setCategory] = useState<"All" | ReelCategory>("All");
  const [language, setLanguage] = useState<"All" | ReelLanguage>("All");
  const [query, setQuery] = useState("");
  const [modalReelId, setModalReelId] = useState<string | null>(null);
  const [showEmbed, setShowEmbed] = useState(false);

  // Live host Q&A controls
  const [revealAll, setRevealAll] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [editingQaId, setEditingQaId] = useState<string | null>(null);
  const [qaDraft, setQaDraft] = useState({ question: "", answer: "", clue: "" });
  const [newQaOpen, setNewQaOpen] = useState(false);
  const [newQa, setNewQa] = useState({ question: "", answer: "", clue: "" });

  // Add reel modal
  const [addReelOpen, setAddReelOpen] = useState(false);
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

  // Batch edit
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
    } catch {}
  }, [reels, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_BATCH_KEY, JSON.stringify(batchScenes));
    } catch {}
  }, [batchScenes, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_PROPS_KEY, JSON.stringify(checkedProps));
    } catch {}
  }, [checkedProps, hydrated]);

  // Close modal on Escape
  useEffect(() => {
    if (!modalReelId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalReelId(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modalReelId]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2400);
  };

  const filteredReels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reels.filter((r) => {
      if (category !== "All" && r.category !== category) return false;
      if (language !== "All" && r.language !== language) return false;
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
  }, [reels, category, language, query]);

  const activeReel = useMemo(
    () => reels.find((r) => r.id === modalReelId) ?? null,
    [reels, modalReelId]
  );

  const openReelModal = (id: string) => {
    setModalReelId(id);
    setShowEmbed(false);
    setEditingQaId(null);
    setNewQaOpen(false);
    setRevealAll(false);
  };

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
    showToast("New Telugu Q&A added!");
  };

  const copyShootSheet = async (reel: ReelGame) => {
    const text = [
      `🎬 REEL #${reel.order}: ${reel.title} (${reel.teluguTag})`,
      `🌐 Language: ${reel.language} | Category: ${reel.category}`,
      `👥 Players: ${reel.players} | Ref: ${reel.url}`,
      ``,
      `🕹️ HOW TO PLAY:`,
      ...reel.howToPlay.map((step, i) => `${i + 1}. ${step}`),
      ``,
      `🏆 SCORING: ${reel.scoringRule}`,
      ``,
      `🎒 THINGS / PROPS NEEDED:`,
      ...reel.propsNeeded.map((p) => `${getPropSticker(p)} ${p}`),
      ``,
      `❓ TELUGU Q&A / PROMPTS:`,
      ...reel.qaBank.map(
        (qa, i) =>
          `${i + 1}. Q: ${qa.question} | A: ${qa.answer}${qa.clue ? ` (Clue: ${qa.clue})` : ""}`
      ),
      ``,
      `✨ TWIST IDEA: ${reel.twistIdea}`,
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
      `🎬 NEW BATCH VIDEO TEMPLATE (Telugu Squad Reel)`,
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
      summary:
        newReelForm.summary.trim() || "Added from Instagram reference link.",
      howToPlay: ["Add your rules here after watching the reel."],
      scoringRule: "TBD",
      propsNeeded: propsArr.length > 0 ? propsArr : ["Phone + tripod"],
      editingTips: ["Keep hook strong in first 2 seconds."],
      twistIdea: "Add a Telugu movie/song twist for extra laughs!",
      qaBank: [],
    };
    setReels((prev) => [...prev, added]);
    setAddReelOpen(false);
    openReelModal(added.id);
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
    showToast("New reel added to vault!");
  };

  const resetAllData = () => {
    if (!window.confirm("Reset all custom edits, Q&As, and prop checks?")) return;
    setReels(INITIAL_REEL_GAMES);
    setBatchScenes(INITIAL_BATCH_TEMPLATE);
    setCheckedProps({});
    window.localStorage.removeItem(STORAGE_REELS_KEY);
    window.localStorage.removeItem(STORAGE_BATCH_KEY);
    window.localStorage.removeItem(STORAGE_PROPS_KEY);
    showToast("Reset to default 15 reels!");
  };

  const saveBatchScene = () => {
    if (!sceneDraft) return;
    setBatchScenes((prev) =>
      prev.map((s) => (s.id === sceneDraft.id ? sceneDraft : s))
    );
    setEditingSceneId(null);
    setSceneDraft(null);
    showToast("Shot updated!");
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#070913] text-slate-100">
      {/* Ambient Aurora Backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-rose-500/15 blur-[120px]" />
        <div className="absolute right-[-120px] top-[10%] h-[460px] w-[460px] rounded-full bg-amber-500/12 blur-[130px]" />
        <div className="absolute bottom-[-140px] left-[30%] h-[440px] w-[440px] rounded-full bg-cyan-500/12 blur-[130px]" />
      </div>

      {/* Glass Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#070913]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              mukulmbr.in
            </Link>
            <div className="flex items-center gap-2">
              <span className="hidden h-2 w-2 rounded-full bg-gradient-to-r from-rose-400 to-amber-400 sm:inline-block" />
              <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
                Reel Game Lab
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAddReelOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-lg shadow-rose-500/20 transition hover:scale-[1.03] active:scale-95"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Reel
            </button>
            <button
              onClick={resetAllData}
              title="Reset edits to defaults"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-400 transition hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">
        {/* Hero Banner */}
        <section className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                Telugu Batch Creator Vault • Saved Locally
              </div>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Pick a Reel. Grab the Props.{" "}
                <span className="bg-gradient-to-r from-amber-300 via-rose-400 to-cyan-300 bg-clip-text text-transparent">
                  Shoot the Madness.
                </span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-300/90 sm:text-base">
                Visual previews, reel language tags, stickered prop checklists, live-host Telugu
                movie Q&amp;A banks, and a 34-second batch video template — tap any card to open
                the full shoot guide &amp; live Instagram preview.
              </p>
            </div>

            {/* Glass Bento Stat Chips */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:w-[440px] lg:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0d1222]/70 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Film className="h-3.5 w-3.5 text-rose-400" /> Reels
                </div>
                <p className="mt-1 font-display text-2xl font-bold text-white">{reels.length}</p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-[#0d1222]/70 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Clapperboard className="h-3.5 w-3.5 text-emerald-400" /> Games
                </div>
                <p className="mt-1 font-display text-2xl font-bold text-white">{playableCount}</p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-[#0d1222]/70 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" /> TFI Q&amp;As
                </div>
                <p className="mt-1 font-display text-2xl font-bold text-white">{totalQaCount}</p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-[#0d1222]/70 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-cyan-400" /> Batch Shots
                </div>
                <p className="mt-1 font-display text-2xl font-bold text-white">
                  {batchScenes.length}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main View Switcher */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md">
            <button
              onClick={() => setActiveTab("library")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === "library"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              Reel Previews ({reels.length})
            </button>
            <button
              onClick={() => setActiveTab("batch")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === "batch"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Clapperboard className="h-3.5 w-3.5" />
              New Batch Video Template
            </button>
          </div>

          <span className="text-xs text-slate-400">
            Click any reel poster to inspect Q&amp;As, props &amp; IG embed
          </span>
        </div>

        {activeTab === "library" ? (
          <div className="mt-5">
            {/* Search + Filters Glass Bar */}
            <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 backdrop-blur-xl">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="relative w-full md:max-w-md">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search movie (Baahubali, Pokiri), prop (bell, balloon), creator..."
                    className="w-full rounded-xl border border-white/10 bg-[#0b0f1d] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-amber-400/60"
                  />
                </div>

                {/* Language Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                    <Globe className="h-3.5 w-3.5" /> Language:
                  </span>
                  {REEL_LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                        language === lang
                          ? lang === "All"
                            ? "border-white/40 bg-white text-slate-950"
                            : LANG_STYLES[lang]
                          : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                {REEL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                      category === cat
                        ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200"
                        : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Poster Card Bento Grid */}
            {filteredReels.length === 0 ? (
              <div className="mt-8 rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-12 text-center text-sm text-slate-400">
                No reels match your filters. Try clearing the search or switching language.
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredReels.map((r) => {
                  const doneProps = r.propsNeeded.filter(
                    (p) => checkedProps[`${r.id}::${p}`]
                  ).length;
                  const stickers = Array.from(
                    new Set(r.propsNeeded.map((p) => getPropSticker(p)))
                  ).slice(0, 5);

                  return (
                    <motion.button
                      key={r.id}
                      layout
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      onClick={() => openReelModal(r.id)}
                      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0d1222]/85 text-left shadow-xl transition hover:border-amber-400/40 hover:shadow-amber-500/10"
                    >
                      {/* 9:14 Poster Preview */}
                      <div className="relative aspect-[9/14] w-full overflow-hidden bg-slate-900">
                        {r.previewImage ? (
                          <img
                            src={r.previewImage}
                            alt={r.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-rose-900/40 via-slate-900 to-cyan-900/40">
                            <Film className="h-12 w-12 text-white/30" />
                          </div>
                        )}

                        {/* Gradient Scrim */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d1a] via-[#090d1a]/30 to-[#090d1a]/50" />

                        {/* Top Row Badges */}
                        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-black/65 px-2 text-[11px] font-bold text-white backdrop-blur-md">
                              #{r.order}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-bold backdrop-blur-md ${LANG_STYLES[r.language]}`}
                            >
                              {r.language}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-rose-300 backdrop-blur-md">
                            <Heart className="h-2.5 w-2.5 fill-rose-400 text-rose-400" />
                            {formatLikes(r.likes)}
                          </span>
                        </div>

                        {/* Hover Play Cue */}
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/70 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
                            <Play className="h-3.5 w-3.5 fill-white" />
                            Open Guide
                          </span>
                        </div>

                        {/* Bottom Overlay Meta */}
                        <div className="absolute inset-x-3 bottom-3">
                          <span
                            className={`inline-block rounded-full border bg-gradient-to-r px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-md ${CAT_ACCENT[r.category]}`}
                          >
                            {r.category}
                          </span>
                          <h3 className="mt-2 font-display text-base font-bold leading-tight text-white">
                            {r.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-amber-200/85">
                            {r.teluguTag}
                          </p>
                        </div>
                      </div>

                      {/* Footer Strip: Stickers + Stats */}
                      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1">
                            {stickers.map((st, idx) => (
                              <span
                                key={idx}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-sm"
                              >
                                {st}
                              </span>
                            ))}
                          </div>
                          <span className="text-[11px] font-medium text-emerald-300">
                            {doneProps}/{r.propsNeeded.length}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {r.players}
                          </span>
                          <span>
                            {r.qaBank.length} Q&amp;As · {formatDuration(r.durationSec)}
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* Batch Video Template Tab */
          <section className="mt-5 rounded-3xl border border-white/[0.09] bg-[#0d1222]/80 p-5 backdrop-blur-xl sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/15 px-3 py-1 text-[11px] font-bold text-violet-200">
                  🎬 Ready-to-Shoot Blueprint · ~34s Vertical 9:16
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  New Telugu Batch Video Template
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                  Combines the highest-performing beats from your 15 reels: Balloon Jump fail hook
                  (#04), Hostel Montage (#14), Heads-Up / Font Guess laughs (#07 &amp; #11), and
                  the 2AM Blanket Drop (#13). Tap Edit on any shot to customize!
                </p>
              </div>
              <button
                onClick={copyBatchTemplate}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.03]"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Batch Script
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {batchScenes.map((scene, idx) => {
                const isEditing = editingSceneId === scene.id && sceneDraft;
                const propList = scene.props.split(",").map((p) => p.trim()).filter(Boolean);
                return (
                  <div
                    key={scene.id}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition hover:border-white/20"
                  >
                    {isEditing ? (
                      <div className="space-y-2.5">
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            value={sceneDraft.timeRange}
                            onChange={(e) =>
                              setSceneDraft({ ...sceneDraft, timeRange: e.target.value })
                            }
                            className="col-span-1 rounded-lg border border-white/15 bg-[#0b0f1d] px-2.5 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                          />
                          <input
                            value={sceneDraft.title}
                            onChange={(e) =>
                              setSceneDraft({ ...sceneDraft, title: e.target.value })
                            }
                            className="col-span-2 rounded-lg border border-white/15 bg-[#0b0f1d] px-2.5 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                          />
                        </div>
                        <textarea
                          rows={3}
                          value={sceneDraft.visualAction}
                          onChange={(e) =>
                            setSceneDraft({ ...sceneDraft, visualAction: e.target.value })
                          }
                          className="w-full rounded-lg border border-white/15 bg-[#0b0f1d] px-2.5 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                        />
                        <input
                          value={sceneDraft.audioCue}
                          onChange={(e) =>
                            setSceneDraft({ ...sceneDraft, audioCue: e.target.value })
                          }
                          placeholder="Audio cue"
                          className="w-full rounded-lg border border-white/15 bg-[#0b0f1d] px-2.5 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                        />
                        <input
                          value={sceneDraft.props}
                          onChange={(e) =>
                            setSceneDraft({ ...sceneDraft, props: e.target.value })
                          }
                          placeholder="Props needed"
                          className="w-full rounded-lg border border-white/15 bg-[#0b0f1d] px-2.5 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => {
                              setEditingSceneId(null);
                              setSceneDraft(null);
                            }}
                            className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-400"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={saveBatchScene}
                            className="rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950"
                          >
                            Save Shot
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-amber-400 text-xs font-black text-slate-950">
                              {idx + 1}
                            </span>
                            <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-200">
                              {scene.timeRange}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {scene.inspirationRef}
                            </span>
                          </div>
                          <button
                            onClick={() => {
                              setEditingSceneId(scene.id);
                              setSceneDraft({ ...scene });
                            }}
                            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <h3 className="mt-3 font-display text-base font-bold text-white">
                          {scene.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {scene.visualAction}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {propList.map((p, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-200"
                            >
                              <span>{getPropSticker(p)}</span>
                              {p}
                            </span>
                          ))}
                        </div>
                        <p className="mt-3 text-[11px] text-slate-400">
                          <span className="font-semibold text-amber-300">🎵 Audio:</span>{" "}
                          {scene.audioCue}
                        </p>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Spotlight Reel Inspector Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalReelId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#0a0f1e] shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setModalReelId(null)}
                aria-label="Close reel guide"
                className="sticky float-right right-4 top-4 z-20 mr-4 mt-4 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-md transition hover:bg-white hover:text-slate-950"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
                {/* Left Column: Real Preview + Toggleable IG Embed */}
                <div className="lg:col-span-4">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                    {showEmbed ? (
                      <iframe
                        src={`https://www.instagram.com/p/${activeReel.code}/embed/`}
                        className="h-[520px] w-full border-0 bg-white"
                        allow="encrypted-media"
                        title={`Instagram embed for ${activeReel.title}`}
                      />
                    ) : (
                      <div className="relative aspect-[9/15] w-full bg-slate-900">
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
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent" />
                        <span
                          className={`absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-md ${LANG_STYLES[activeReel.language]}`}
                        >
                          🌐 {activeReel.language}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Preview Controls */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setShowEmbed((v) => !v)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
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
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-amber-400 px-3 py-2.5 text-xs font-bold text-slate-950 transition hover:opacity-90"
                    >
                      Open IG
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Quick Stats Grid */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
                      <p className="flex items-center gap-1 text-[10px] text-slate-400">
                        <Users className="h-3 w-3" /> Players
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-white">
                        {activeReel.players}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
                      <p className="flex items-center gap-1 text-[10px] text-slate-400">
                        <Clock className="h-3 w-3" /> Length
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-white">
                        {formatDuration(activeReel.durationSec)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
                      <p className="flex items-center gap-1 text-[10px] text-slate-400">
                        <Heart className="h-3 w-3 text-rose-400" /> Likes
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-white">
                        {formatLikes(activeReel.likes)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
                      <p className="flex items-center gap-1 text-[10px] text-slate-400">
                        <MessageCircle className="h-3 w-3 text-cyan-400" /> Comments
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-white">
                        {formatLikes(activeReel.comments)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Full Guide + Stickers + Editable Q&A */}
                <div className="space-y-5 lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-xs font-bold text-white">
                        Reel #{activeReel.order}
                      </span>
                      <span
                        className={`rounded-full border bg-gradient-to-r px-2.5 py-0.5 text-xs font-semibold ${CAT_ACCENT[activeReel.category]}`}
                      >
                        {activeReel.category}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${LANG_STYLES[activeReel.language]}`}
                      >
                        {activeReel.language}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                      {activeReel.title}
                    </h2>
                    <p className="mt-1 text-sm text-amber-200/85">
                      {activeReel.teluguTag} · by{" "}
                      <span className="font-semibold text-white">{activeReel.creator}</span>
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {activeReel.summary}
                    </p>
                    <div className="mt-4">
                      <button
                        onClick={() => copyShootSheet(activeReel)}
                        className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Copy Shoot Sheet for WhatsApp
                      </button>
                    </div>
                  </div>

                  {/* Things / Props Needed with Stickers */}
                  <section className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-white">
                        🎒 Things / Props Needed
                      </h3>
                      <span className="text-[11px] text-slate-400">Tap to tick off</span>
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {activeReel.propsNeeded.map((prop) => {
                        const checked = !!checkedProps[`${activeReel.id}::${prop}`];
                        const sticker = getPropSticker(prop);
                        return (
                          <button
                            key={prop}
                            onClick={() => toggleProp(activeReel.id, prop)}
                            className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-xs transition ${
                              checked
                                ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200 line-through"
                                : "border-white/10 bg-[#0d1222] text-slate-100 hover:border-amber-400/40"
                            }`}
                          >
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-base">
                              {sticker}
                            </span>
                            <span className="flex-1 leading-snug">{prop}</span>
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
                    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                      <h3 className="font-display text-sm font-bold text-white">
                        🕹️ How to Play
                      </h3>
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
                      <div className="mt-3 rounded-xl bg-[#0d1222] p-2.5 text-xs">
                        <span className="font-semibold text-amber-300">🏆 Scoring: </span>
                        <span className="text-slate-300">{activeReel.scoringRule}</span>
                      </div>
                    </section>

                    <div className="space-y-3">
                      <section className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4">
                        <h3 className="font-display text-sm font-bold text-amber-200">
                          ✨ Telugu Twist Idea
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-amber-50/90">
                          {activeReel.twistIdea}
                        </p>
                      </section>
                      <section className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                        <h3 className="font-display text-sm font-bold text-white">
                          ✂️ Editing Tips
                        </h3>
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

                  {/* Editable Telugu Q&A Bank */}
                  <section className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-bold text-white">
                          ❓ Telugu Q&amp;A / Movie Prompts ({activeReel.qaBank.length})
                        </h3>
                        <p className="text-[11px] text-slate-400">
                          Famous Telugu movies &amp; songs — edit or add your own anytime
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setRevealAll((v) => !v)}
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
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
                          onClick={() => setNewQaOpen((v) => !v)}
                          className="inline-flex items-center gap-1 rounded-full bg-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-cyan-300"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add Q&amp;A
                        </button>
                      </div>
                    </div>

                    {newQaOpen && (
                      <div className="mt-3 space-y-2 rounded-xl border border-cyan-400/40 bg-[#0d1222] p-3.5">
                        <input
                          value={newQa.question}
                          onChange={(e) => setNewQa({ ...newQa, question: e.target.value })}
                          placeholder="Question / Movie clue / Missing lyric..."
                          className="w-full rounded-lg border border-white/15 bg-[#070913] px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
                        />
                        <input
                          value={newQa.answer}
                          onChange={(e) => setNewQa({ ...newQa, answer: e.target.value })}
                          placeholder="Answer (e.g., Baahubali 2, Athadu, Magadheera)"
                          className="w-full rounded-lg border border-white/15 bg-[#070913] px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
                        />
                        <input
                          value={newQa.clue}
                          onChange={(e) => setNewQa({ ...newQa, clue: e.target.value })}
                          placeholder="Optional hint / clue"
                          className="w-full rounded-lg border border-white/15 bg-[#070913] px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setNewQaOpen(false)}
                            className="rounded-lg border border-white/15 px-3 py-1 text-xs text-slate-400"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => addQa(activeReel.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950"
                          >
                            <Check className="h-3.5 w-3.5" /> Save
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="mt-3 space-y-2">
                      {activeReel.qaBank.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-white/15 p-4 text-center text-xs text-slate-400">
                          No Q&amp;As yet. Click Add Q&amp;A to create custom Telugu prompts!
                        </p>
                      ) : (
                        activeReel.qaBank.map((qa, idx) => {
                          const isShown = revealAll || !!revealedIds[qa.id];
                          const isEditing = editingQaId === qa.id;
                          return (
                            <div
                              key={qa.id}
                              className="rounded-xl border border-white/[0.08] bg-[#0d1222]/90 p-3.5"
                            >
                              {isEditing ? (
                                <div className="space-y-2">
                                  <input
                                    value={qaDraft.question}
                                    onChange={(e) =>
                                      setQaDraft({ ...qaDraft, question: e.target.value })
                                    }
                                    className="w-full rounded-lg border border-white/15 bg-[#070913] px-3 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                                  />
                                  <input
                                    value={qaDraft.answer}
                                    onChange={(e) =>
                                      setQaDraft({ ...qaDraft, answer: e.target.value })
                                    }
                                    className="w-full rounded-lg border border-white/15 bg-[#070913] px-3 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                                  />
                                  <input
                                    value={qaDraft.clue}
                                    onChange={(e) =>
                                      setQaDraft({ ...qaDraft, clue: e.target.value })
                                    }
                                    placeholder="Optional clue"
                                    className="w-full rounded-lg border border-white/15 bg-[#070913] px-3 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                                  />
                                  <div className="flex justify-end gap-2">
                                    <button
                                      onClick={() => setEditingQaId(null)}
                                      className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-slate-400"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      onClick={() => saveEditQa(activeReel.id, qa.id)}
                                      className="rounded-lg bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950"
                                    >
                                      Save
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-white">
                                      <span className="mr-1.5 text-amber-300">#{idx + 1}</span>
                                      {qa.question}
                                    </p>
                                    {qa.clue && (
                                      <p className="mt-1 text-[11px] text-slate-400">
                                        💡 Clue: {qa.clue}
                                      </p>
                                    )}
                                    <div className="mt-2">
                                      {isShown ? (
                                        <span className="inline-block rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                                          ✅ {qa.answer}
                                        </span>
                                      ) : (
                                        <button
                                          onClick={() =>
                                            setRevealedIds((p) => ({ ...p, [qa.id]: true }))
                                          }
                                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:bg-white/10 hover:text-white"
                                        >
                                          <Eye className="h-3 w-3" /> Tap to reveal answer
                                        </button>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={() => startEditQa(qa)}
                                      className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                                    >
                                      <Edit3 className="h-3.5 w-3.5" />
                                    </button>
                                    <button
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
                        })
                      )}
                    </div>
                  </section>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Reel Modal */}
      <AnimatePresence>
        {addReelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.form
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onSubmit={handleAddReel}
              className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0d1222] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">
                  Add New Instagram Reel
                </h2>
                <button
                  type="button"
                  onClick={() => setAddReelOpen(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 space-y-3">
                <input
                  required
                  value={newReelForm.title}
                  onChange={(e) => setNewReelForm({ ...newReelForm, title: e.target.value })}
                  placeholder="Game / Reel Title"
                  className="w-full rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                />
                <input
                  required
                  value={newReelForm.url}
                  onChange={(e) => setNewReelForm({ ...newReelForm, url: e.target.value })}
                  placeholder="Instagram URL (https://www.instagram.com/p/...)"
                  className="w-full rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={newReelForm.language}
                    onChange={(e) =>
                      setNewReelForm({
                        ...newReelForm,
                        language: e.target.value as ReelLanguage,
                      })
                    }
                    className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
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
                      setNewReelForm({
                        ...newReelForm,
                        category: e.target.value as ReelCategory,
                      })
                    }
                    className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                  >
                    {REEL_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    value={newReelForm.players}
                    onChange={(e) =>
                      setNewReelForm({ ...newReelForm, players: e.target.value })
                    }
                    placeholder="Players (e.g., 2–4 Friends)"
                    className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                  />
                  <input
                    value={newReelForm.creator}
                    onChange={(e) =>
                      setNewReelForm({ ...newReelForm, creator: e.target.value })
                    }
                    placeholder="Creator name"
                    className="rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                  />
                </div>
                <input
                  value={newReelForm.propsText}
                  onChange={(e) =>
                    setNewReelForm({ ...newReelForm, propsText: e.target.value })
                  }
                  placeholder="Props (comma separated: bell, balloons, snacks...)"
                  className="w-full rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                />
                <textarea
                  rows={2}
                  value={newReelForm.summary}
                  onChange={(e) =>
                    setNewReelForm({ ...newReelForm, summary: e.target.value })
                  }
                  placeholder="Short rules / description"
                  className="w-full rounded-xl border border-white/15 bg-[#070913] px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAddReelOpen(false)}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-rose-500 to-amber-400 px-5 py-2 text-xs font-bold text-slate-950"
                >
                  Save Reel
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-5 right-5 z-50 rounded-full border border-emerald-400/40 bg-[#0d1222]/95 px-4 py-2 text-xs font-semibold text-emerald-300 shadow-2xl backdrop-blur-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
