import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

function playTone(
  freqs: number[],
  duration = 0.25,
  type: OscillatorType = "sine",
  gainValue = 0.18
) {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(gainValue, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + idx * 0.08 + duration
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + duration);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), (duration + 0.5) * 1000);
  } catch {
    // ignore audio failures on restricted browsers
  }
}

export function playDing() {
  playTone([880, 1320], 0.35, "sine", 0.2);
}

export function playBuzzer() {
  playTone([180, 145], 0.32, "sawtooth", 0.14);
}

export function playTimeUp() {
  playTone([520, 420, 320], 0.25, "square", 0.12);
}

export function HostModeBar() {
  const [teamAName, setTeamAName] = useState("Team A");
  const [teamBName, setTeamBName] = useState("Team B");
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [preset, setPreset] = useState(15);
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [running, setRunning] = useState(false);
  const endBeeped = useRef(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (!endBeeped.current) {
            endBeeped.current = true;
            playTimeUp();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const resetTimer = (val = preset) => {
    setRunning(false);
    endBeeped.current = false;
    setPreset(val);
    setSecondsLeft(val);
  };

  return (
    <section className="rounded-2xl border border-cyan-400/25 bg-gradient-to-r from-cyan-500/10 via-[#0d1222] to-rose-500/10 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-xs font-bold uppercase tracking-wider text-cyan-200">
          🎮 Live Game Host Mode (Phone Controller)
        </h3>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={playDing}
            className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/30 active:scale-95"
          >
            🔔 Ding
          </button>
          <button
            type="button"
            onClick={playBuzzer}
            className="rounded-full border border-rose-400/40 bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-200 transition hover:bg-rose-500/30 active:scale-95"
          >
            ❌ Buzz
          </button>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-12">
        {/* Timer */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#070913]/80 px-3 py-2 sm:col-span-5">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              Timer
            </p>
            <p
              className={`font-mono text-2xl font-black leading-none ${
                secondsLeft === 0
                  ? "text-rose-400"
                  : secondsLeft <= 5
                  ? "text-amber-300"
                  : "text-white"
              }`}
            >
              {String(secondsLeft).padStart(2, "0")}s
            </p>
          </div>
          <div className="flex items-center gap-1">
            {[15, 30].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => resetTimer(v)}
                className={`rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                  preset === v
                    ? "bg-cyan-400 text-slate-950"
                    : "bg-white/5 text-slate-400 hover:text-white"
                }`}
              >
                {v}s
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) {
                  endBeeped.current = false;
                  setSecondsLeft(preset);
                }
                setRunning((r) => !r);
              }}
              aria-label={running ? "Pause timer" : "Start timer"}
              className="grid h-8 w-8 place-items-center rounded-lg bg-white text-slate-950 transition hover:opacity-90"
            >
              {running ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => resetTimer(preset)}
              aria-label="Reset timer"
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-slate-300 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Scoreboard */}
        <div className="grid grid-cols-2 gap-2 sm:col-span-7">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-400/25 bg-[#070913]/80 px-2.5 py-2">
            <input
              value={teamAName}
              onChange={(e) => setTeamAName(e.target.value)}
              className="w-16 bg-transparent text-[11px] font-semibold text-amber-200 outline-none sm:w-20"
            />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScoreA((s) => Math.max(0, s - 1))}
                className="h-6 w-6 rounded-md bg-white/10 text-xs font-bold text-white hover:bg-white/20"
              >
                -
              </button>
              <span className="min-w-5 text-center font-mono text-base font-black text-white">
                {scoreA}
              </span>
              <button
                type="button"
                onClick={() => {
                  setScoreA((s) => s + 1);
                  playDing();
                }}
                className="h-6 w-6 rounded-md bg-amber-400 text-xs font-black text-slate-950 hover:bg-amber-300"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-cyan-400/25 bg-[#070913]/80 px-2.5 py-2">
            <input
              value={teamBName}
              onChange={(e) => setTeamBName(e.target.value)}
              className="w-16 bg-transparent text-[11px] font-semibold text-cyan-200 outline-none sm:w-20"
            />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScoreB((s) => Math.max(0, s - 1))}
                className="h-6 w-6 rounded-md bg-white/10 text-xs font-bold text-white hover:bg-white/20"
              >
                -
              </button>
              <span className="min-w-5 text-center font-mono text-base font-black text-white">
                {scoreB}
              </span>
              <button
                type="button"
                onClick={() => {
                  setScoreB((s) => s + 1);
                  playDing();
                }}
                className="h-6 w-6 rounded-md bg-cyan-400 text-xs font-black text-slate-950 hover:bg-cyan-300"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
