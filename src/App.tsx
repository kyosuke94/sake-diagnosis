import { useCallback, useMemo, useState } from "react";

type AxisQuestion = "smv" | "acidity";

type Question = {
  id: number;
  text: string;
  axis: AxisQuestion;
};

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "コーヒーや紅茶を飲むときは、砂糖を入れて甘くするのが好きだ。",
    axis: "smv",
  },
  {
    id: 2,
    text: "料理の味付けは、みりんや砂糖を使った甘辛い味が好きだ。",
    axis: "smv",
  },
  {
    id: 3,
    text: "お酒を飲むとき、甘いカクテルや梅酒を選ぶことが多い。",
    axis: "smv",
  },
  {
    id: 4,
    text: "食後には、ついデザートや甘いものを食べたくなる。",
    axis: "smv",
  },
  {
    id: 5,
    text: "フルーツは、酸味より完熟した甘みの強いものが好きだ。",
    axis: "smv",
  },
  {
    id: 6,
    text: "メイン料理はあっさりしたものより、お肉や揚げ物などガッツリ系が好きだ。",
    axis: "acidity",
  },
  {
    id: 7,
    text: "チーズやバターなど、乳製品の濃厚なコクが好きだ。",
    axis: "acidity",
  },
  {
    id: 8,
    text: "スープはあっさり塩味より、とんこつなどこってり系を選ぶ。",
    axis: "acidity",
  },
  {
    id: 9,
    text: "飲み物は、お茶よりも味の濃いジュースやラテなどをよく飲む。",
    axis: "acidity",
  },
  {
    id: 10,
    text: "ダシやスパイスが効いた、パンチのある料理が好きだ。",
    axis: "acidity",
  },
];

const SCORE_MIN = -5;
const SCORE_MAX = 5;

type ResultType = {
  key: "A" | "B" | "C" | "D";
  title: string;
  subtitle: string;
  description: string;
  accent: "enji" | "ai" | "matcha" | "kincha";
};

function classify(smv: number, acidity: number): ResultType {
  const sweet = smv < 0;
  const rich = acidity >= 0;

  if (sweet && !rich) {
    return {
      key: "A",
      title: "フルーティで軽快タイプ",
      subtitle: "スッキリ甘口",
      description:
        "白ワインのようにスッキリしていて飲みやすい。初心者におすすめ！",
      accent: "matcha",
    };
  }
  if (sweet && rich) {
    return {
      key: "B",
      title: "リッチでジューシータイプ",
      subtitle: "しっかり甘口",
      description:
        "果実のような濃厚な甘みと旨味、甘酸っぱさが口いっぱいに広がる！",
      accent: "enji",
    };
  }
  if (!sweet && !rich) {
    return {
      key: "C",
      title: "キレ味抜群クリアタイプ",
      subtitle: "スッキリ辛口",
      description:
        "水のようにおだやかで料理の邪魔をしない、王道の淡麗辛口！",
      accent: "ai",
    };
  }
  return {
    key: "D",
    title: "芳醇ウマミ爆発タイプ",
    subtitle: "しっかり辛口",
    description:
      "お米本来の深い旨味やコクがあり、飲みごたえ抜群。お燗もおすすめ！",
    accent: "kincha",
  };
}

const accentText: Record<ResultType["accent"], string> = {
  enji: "text-enji",
  ai: "text-ai",
  matcha: "text-matcha",
  kincha: "text-amber-800",
};

const accentBgSoft: Record<ResultType["accent"], string> = {
  enji: "bg-enji/10",
  ai: "bg-ai/10",
  matcha: "bg-matcha/10",
  kincha: "bg-kincha/15",
};

function TasteMatrix({ smv, acidity }: { smv: number; acidity: number }) {
  const pad = 48;
  const size = 280;
  const inner = size - pad * 2;
  const cx = pad + ((smv - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)) * inner;
  const cy = pad + (1 - (acidity - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)) * inner;

  return (
    <figure className="w-full max-w-md mx-auto">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-auto drop-shadow-soft"
        role="img"
        aria-label="日本酒度と酸度の2軸マトリックス上の位置"
      >
        <defs>
          <linearGradient id="quadA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A6B54" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#4A6B54" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="quadB" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A63D40" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#A63D40" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="quadC" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E3A5F" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#1E3A5F" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="quadD" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C4A574" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#C4A574" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        <rect
          x={pad}
          y={pad}
          width={inner / 2}
          height={inner / 2}
          fill="url(#quadA)"
        />
        <rect
          x={pad + inner / 2}
          y={pad}
          width={inner / 2}
          height={inner / 2}
          fill="url(#quadB)"
        />
        <rect
          x={pad}
          y={pad + inner / 2}
          width={inner / 2}
          height={inner / 2}
          fill="url(#quadC)"
        />
        <rect
          x={pad + inner / 2}
          y={pad + inner / 2}
          width={inner / 2}
          height={inner / 2}
          fill="url(#quadD)"
        />

        <rect
          x={pad}
          y={pad}
          width={inner}
          height={inner}
          fill="none"
          stroke="#2C2825"
          strokeWidth={1.2}
          strokeOpacity={0.35}
          rx={4}
        />

        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <g key={t}>
            <line
              x1={pad + t * inner}
              y1={pad}
              x2={pad + t * inner}
              y2={pad + inner}
              stroke="#2C2825"
              strokeOpacity={0.08}
              strokeWidth={1}
            />
            <line
              x1={pad}
              y1={pad + t * inner}
              x2={pad + inner}
              y2={pad + t * inner}
              stroke="#2C2825"
              strokeOpacity={0.08}
              strokeWidth={1}
            />
          </g>
        ))}

        <line
          x1={pad + inner / 2}
          y1={pad}
          x2={pad + inner / 2}
          y2={pad + inner}
          stroke="#1E3A5F"
          strokeOpacity={0.35}
          strokeWidth={1.5}
        />
        <line
          x1={pad}
          y1={pad + inner / 2}
          x2={pad + inner}
          y2={pad + inner / 2}
          stroke="#1E3A5F"
          strokeOpacity={0.35}
          strokeWidth={1.5}
        />

        <text
          x={pad + inner / 2}
          y={pad - 18}
          textAnchor="middle"
          className="fill-sumi text-[11px] font-sans"
          style={{ fontSize: 11 }}
        >
          酸度（濃醇）
        </text>
        <text
          x={pad + inner / 2}
          y={pad + inner + 28}
          textAnchor="middle"
          className="fill-sumi text-[11px] font-sans"
          style={{ fontSize: 11 }}
        >
          酸度（淡麗）
        </text>
        <text
          x={pad - 8}
          y={pad + inner / 2}
          textAnchor="end"
          dominantBaseline="middle"
          className="fill-sumi"
          style={{ fontSize: 11 }}
        >
          甘口
        </text>
        <text
          x={pad + inner + 8}
          y={pad + inner / 2}
          textAnchor="start"
          dominantBaseline="middle"
          className="fill-sumi"
          style={{ fontSize: 11 }}
        >
          辛口
        </text>

        <text
          x={pad + 6}
          y={pad + 14}
          className="fill-matcha/80"
          style={{ fontSize: 9 }}
        >
          A スッキリ甘口
        </text>
        <text
          x={pad + inner - 6}
          y={pad + 14}
          textAnchor="end"
          className="fill-enji/80"
          style={{ fontSize: 9 }}
        >
          B しっかり甘口
        </text>
        <text
          x={pad + 6}
          y={pad + inner - 4}
          className="fill-ai/80"
          style={{ fontSize: 9 }}
        >
          C スッキリ辛口
        </text>
        <text
          x={pad + inner - 6}
          y={pad + inner - 4}
          textAnchor="end"
          className="fill-amber-900/70"
          style={{ fontSize: 9 }}
        >
          D しっかり辛口
        </text>

        <circle
          cx={cx}
          cy={cy}
          r={14}
          fill="#F9F8F6"
          stroke="#A63D40"
          strokeWidth={2.5}
          className="animate-pulseSoft"
        />
        <circle cx={cx} cy={cy} r={5} fill="#1E3A5F" />
      </svg>
      <figcaption className="mt-3 text-center text-sm text-sumi/65 font-sans leading-relaxed">
        横軸は日本酒度（甘口〜辛口）、縦軸は酸度に基づく味わいのボリューム感（淡麗〜濃醇）のイメージです。
      </figcaption>
    </figure>
  );
}

type Screen = "start" | "quiz" | "result";

export default function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [step, setStep] = useState(0);
  const [smv, setSmv] = useState(0);
  const [acidity, setAcidity] = useState(0);

  const total = QUESTIONS.length;
  const progress = screen === "quiz" ? ((step + 1) / total) * 100 : 0;
  const current = QUESTIONS[step];

  const result = useMemo(() => classify(smv, acidity), [smv, acidity]);

  const reset = useCallback(() => {
    setScreen("start");
    setStep(0);
    setSmv(0);
    setAcidity(0);
  }, []);

  const start = useCallback(() => {
    setScreen("quiz");
    setStep(0);
    setSmv(0);
    setAcidity(0);
  }, []);

  const answer = useCallback(
    (yes: boolean) => {
      const q = QUESTIONS[step];
      if (q.axis === "smv") {
        setSmv((s) => s + (yes ? -1 : 1));
      } else {
        setAcidity((a) => a + (yes ? 1 : -1));
      }
      if (step >= total - 1) {
        setScreen("result");
      } else {
        setStep((s) => s + 1);
      }
    },
    [step, total]
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 sm:py-14">
      <div className="w-full max-w-lg">
        {screen === "start" && (
          <div
            key="start"
            className="text-center space-y-10 animate-fade-up opacity-0 [animation-fill-mode:forwards]"
          >
            <div className="space-y-4">
              <p className="font-sans text-sm tracking-[0.2em] text-ai/80 uppercase">
                Sake Taste Profile
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-sumi leading-snug">
                日本酒好み診断
              </h1>
              <p className="font-sans text-sumi/70 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
                10の質問に答えて、あなたに合いそうな日本酒の味わいタイプを診断します。
              </p>
            </div>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={start}
                className="group relative font-sans font-medium text-washi bg-ai px-10 py-3.5 rounded-full shadow-soft hover:bg-ai/90 transition-all duration-300 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-enji focus-visible:ring-offset-2 focus-visible:ring-offset-washi"
              >
                <span className="relative z-10">診断を始める</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-enji/0 via-enji/10 to-enji/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-sumi/45 font-sans">
              <span className="h-px w-8 bg-enji/30" />
              所要時間 約1分
              <span className="h-px w-8 bg-enji/30" />
            </div>
          </div>
        )}

        {screen === "quiz" && current && (
          <div
            key={step}
            className="animate-fade-up opacity-0 [animation-fill-mode:forwards]"
          >
            <div className="mb-8">
              <div className="flex justify-between text-xs font-sans text-sumi/55 mb-2">
                <span>
                  質問 {step + 1} / {total}
                </span>
                <span>{current.axis === "smv" ? "日本酒度" : "酸度"}</span>
              </div>
              <div className="h-2 rounded-full bg-sumi/10 overflow-hidden border border-sumi/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-matcha via-ai to-enji transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-white/70 backdrop-blur-sm border border-sumi/12 shadow-card p-8 sm:p-10 space-y-8 ring-1 ring-ai/10">
              <p className="font-serif text-lg sm:text-xl leading-relaxed text-sumi text-left">
                {current.text}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => answer(true)}
                  className="flex-1 font-sans font-medium py-3.5 rounded-xl border-2 border-matcha/40 text-matcha bg-matcha/5 hover:bg-matcha/15 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-matcha"
                >
                  はい
                </button>
                <button
                  type="button"
                  onClick={() => answer(false)}
                  className="flex-1 font-sans font-medium py-3.5 rounded-xl border-2 border-ai/35 text-ai bg-ai/5 hover:bg-ai/12 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ai"
                >
                  いいえ
                </button>
              </div>
            </div>
          </div>
        )}

        {screen === "result" && (
          <div
            key="result"
            className="space-y-10 animate-fade-up opacity-0 [animation-fill-mode:forwards]"
          >
            <div className="text-center space-y-2">
              <p className="font-sans text-sm text-sumi/55">診断結果</p>
              <h2
                className={`font-serif text-2xl sm:text-3xl font-bold ${accentText[result.accent]}`}
              >
                {result.title}
              </h2>
              <p className="font-sans text-enji/90 font-medium">
                {result.subtitle}
              </p>
            </div>

            <div
              className={`rounded-2xl border shadow-card p-6 sm:p-8 ${accentBgSoft[result.accent]} border-sumi/10`}
            >
              <p className="font-sans text-sumi/85 leading-relaxed text-center">
                {result.description}
              </p>
            </div>

            <div className="rounded-2xl bg-white/75 border border-sumi/10 shadow-soft p-6 sm:p-8">
              <h3 className="font-serif text-center text-lg text-sumi mb-6">
                味わいマップ
              </h3>
              <TasteMatrix smv={smv} acidity={acidity} />
              <div className="mt-6 flex justify-center gap-6 text-xs font-sans text-sumi/55 flex-wrap">
                <span>日本酒度スコア: {smv}</span>
                <span>酸度スコア: {acidity}</span>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={reset}
                className="font-sans text-sm text-ai underline underline-offset-4 decoration-ai/30 hover:decoration-ai transition-colors"
              >
                もう一度診断する
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
