"use client";

import { useEffect, useRef, useState } from "react";

// Cmaj7, Am7, Fmaj7, G6
const chords = [
  [130.81, 196, 246.94, 329.63],
  [110, 164.81, 196, 261.63],
  [87.31, 174.61, 220, 329.63],
  [98, 196, 246.94, 293.66],
];
const VOLUME = 0.12; // kam ya zyada awaaz ke liye ye number badlein

export default function Music() {
  const [on, setOn] = useState(false);
  const audio = useRef<{ ctx: AudioContext; timer: number } | null>(null);

  const stop = () => {
    if (!audio.current) return;
    clearInterval(audio.current.timer);
    audio.current.ctx.close();
    audio.current = null;
  };

  const start = () => {
    const ctx = new AudioContext();
    const master = ctx.createGain();
    const soft = ctx.createBiquadFilter();
    soft.type = "lowpass";
    soft.frequency.value = 1400;
    master.gain.value = VOLUME;
    master.connect(soft).connect(ctx.destination);

    const tone = (freq: number, at: number, length: number, level: number, attack: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(level, at + attack);
      gain.gain.linearRampToValueAtTime(0, at + length);
      osc.connect(gain).connect(master);
      osc.start(at);
      osc.stop(at + length);
    };

    let step = 0;
    const play = () => {
      const chord = chords[step++ % chords.length];
      const now = ctx.currentTime + 0.05;
      chord.forEach((f) => tone(f, now, 9, 0.18, 2.5));           // narm pad
      [1, 3, 2, 3].forEach((n, i) => tone(chord[n] * 2, now + i * 2, 1.8, 0.09, 0.03)); // halki ghanti
    };
    play();
    audio.current = { ctx, timer: window.setInterval(play, 8000) };
  };

  const toggle = () => {
    if (on) stop();
    else start();
    setOn(!on);
  };

  useEffect(() => stop, []);

  return (
    <button onClick={toggle} aria-pressed={on}
      className="fixed bottom-4 right-4 z-[65] flex items-center gap-3 border border-obsidian bg-alabaster px-4 py-3 font-mono text-xs uppercase">
      <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} className={`h-full w-0.5 origin-bottom bg-bronze ${on ? "animate-pulse" : "scale-y-25"}`}
            style={{ animationDelay: `${i * 200}ms` }} />
        ))}
      </span>
      Sound {on ? "on" : "off"}
    </button>
  );
}