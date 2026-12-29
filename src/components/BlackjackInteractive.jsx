import { useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";

const SUITS = ["♠", "♥", "♦", "♣"];
const RANKS = [
  { r: "A", v: 11 },
  { r: "2", v: 2 },
  { r: "3", v: 3 },
  { r: "4", v: 4 },
  { r: "5", v: 5 },
  { r: "6", v: 6 },
  { r: "7", v: 7 },
  { r: "8", v: 8 },
  { r: "9", v: 9 },
  { r: "10", v: 10 },
  { r: "J", v: 10 },
  { r: "Q", v: 10 },
  { r: "K", v: 10 },
];

function drawCard() {
  const rank = RANKS[Math.floor(Math.random() * RANKS.length)];
  const suit = SUITS[Math.floor(Math.random() * SUITS.length)];
  return { ...rank, suit, red: suit === "♥" || suit === "♦" };
}

function calcScore(hand) {
  let total = hand.reduce((sum, c) => sum + c.v, 0);
  let aces = hand.filter((c) => c.r === "A").length;
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }
  return total;
}

export default function BlackjackInteractive() {
  const initGame = () => {
    const p = [drawCard(), drawCard()];
    const d = [drawCard(), drawCard()];
    const pScore = calcScore(p);
    return {
      player: p,
      dealer: d,
      status: pScore === 21 ? "Blackjack! You win!" : "playing",
    };
  };

  const [game, setGame] = useState(initGame);

  const playerScore = calcScore(game.player);
  const dealerScore = calcScore(game.dealer);
  const isFinished = game.status !== "playing";

  const hit = () => {
    if (isFinished) return;
    const nextPlayer = [...game.player, drawCard()];
    const nextScore = calcScore(nextPlayer);
    setGame({
      ...game,
      player: nextPlayer,
      status: nextScore > 21 ? "Bust! Dealer wins." : nextScore === 21 ? "21! Stand or check dealer." : "playing",
    });
  };

  const stand = () => {
    if (isFinished) return;
    const nextDealer = [...game.dealer];
    while (calcScore(nextDealer) < 17) {
      nextDealer.push(drawCard());
    }
    const dScore = calcScore(nextDealer);
    let status = "Push (Tie).";
    if (dScore > 21) status = "Dealer busts! You win!";
    else if (playerScore > dScore) status = "You win!";
    else if (dScore > playerScore) status = "Dealer wins.";
    setGame({ ...game, dealer: nextDealer, status });
  };

  const reset = () => setGame(initGame());

  return (
    <div className="spotlight-card rounded-3xl p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#a78bfa]" />
          <span className="font-mono-code text-xs uppercase tracking-wider text-white">
            Interactive Blackjack 21 Sandbox
          </span>
        </div>
        <span className="rounded-full border border-[#a78bfa]/40 bg-[#a78bfa]/10 px-3 py-1 font-mono-code text-[11px] text-[#a78bfa]">
          {game.status === "playing" ? "YOUR TURN" : game.status.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Dealer */}
        <div className="rounded-2xl border border-white/8 bg-black/30 p-4">
          <div className="mb-3 flex items-center justify-between font-mono-code text-xs text-zinc-400">
            <span>DEALER</span>
            <span>{isFinished ? `Score: ${dealerScore}` : `Showing: ${game.dealer[0].v}`}</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {game.dealer.map((c, idx) => {
              const hidden = !isFinished && idx === 1;
              return (
                <div
                  key={`${c.r}-${c.suit}-${idx}`}
                  className={`flex h-20 w-14 flex-col justify-between rounded-xl border p-2 font-display text-sm font-bold ${
                    hidden
                      ? "border-white/15 bg-white/[0.04] text-zinc-500 items-center justify-center"
                      : "border-white/20 bg-[#141622] " + (c.red ? "text-rose-400" : "text-white")
                  }`}
                >
                  {hidden ? (
                    <span className="font-mono-code text-xs">?</span>
                  ) : (
                    <>
                      <span>{c.r}</span>
                      <span className="self-center text-base">{c.suit}</span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Player */}
        <div className="rounded-2xl border border-white/8 bg-black/30 p-4">
          <div className="mb-3 flex items-center justify-between font-mono-code text-xs text-zinc-400">
            <span>PLAYER</span>
            <span className="text-[#d4ff33]">Score: {playerScore}</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {game.player.map((c, idx) => (
              <div
                key={`${c.r}-${c.suit}-${idx}`}
                className={`flex h-20 w-14 flex-col justify-between rounded-xl border border-[#d4ff33]/35 bg-[#141622] p-2 font-display text-sm font-bold ${
                  c.red ? "text-rose-400" : "text-white"
                }`}
              >
                <span>{c.r}</span>
                <span className="self-center text-base">{c.suit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={hit}
          disabled={isFinished}
          className="rounded-full bg-[#d4ff33] px-5 py-2 text-xs font-semibold text-[#060608] transition-opacity disabled:opacity-40"
        >
          Hit (Draw Card)
        </button>
        <button
          type="button"
          onClick={stand}
          disabled={isFinished}
          className="rounded-full border border-white/15 bg-white/[0.05] px-5 py-2 text-xs font-semibold text-white transition-opacity hover:border-white/40 disabled:opacity-40"
        >
          Stand
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 font-mono-code text-xs text-zinc-300 hover:border-white/30 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>New Deal</span>
        </button>
      </div>
    </div>
  );
}
