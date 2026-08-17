"use client";

import { useEffect, useMemo, useState } from "react";
import { allTopics, topicGroups } from "./topics";
import { materialPacks } from "./materials";
import { topicVocabulary } from "./vocabulary";
import { englishDefinitions, extraVocabulary, topicDialogues } from "./expansion";
import { buildTopicLexicon, type LexiconKind } from "./academic";

type View = "today" | "library" | "vocabulary" | "listening" | "output" | "mistakes";
type LibraryTopic = (typeof allTopics)[number];
type NativeVoice = { name: string; language: string; quality: "premium" | "enhanced" };
type Mistake = { id: string; prompt: string; answer: string; yours: string; reviewed: boolean };
type JournalEntry = { id: string; text: string; date: string };
type StoredState = {
  completed: string[];
  knownWords: string[];
  shadowCount: number;
  listeningIndex: number;
  listeningCorrect: number;
  listeningTotal: number;
  mistakes: Mistake[];
  journal: JournalEntry[];
  favoriteTopics: string[];
  completedTopics: string[];
};

const initialState: StoredState = {
  completed: [], knownWords: [], shadowCount: 0, listeningIndex: 0,
  listeningCorrect: 0, listeningTotal: 0, mistakes: [], journal: [],
  favoriteTopics: [], completedTopics: [],
};

const vocabulary = [
  { word: "improve", ipa: "/ɪmˈpruːv/", meaning: "改善；提高", example: "I want to improve my English a little every day.", cn: "我想每天进步一点点。", note: "常用搭配：improve your English / improve gradually" },
  { word: "notice", ipa: "/ˈnəʊtɪs/", meaning: "注意到", example: "I noticed that she spoke more slowly today.", cn: "我注意到她今天说得更慢。", note: "notice + 名词，或 notice that + 完整句子" },
  { word: "confident", ipa: "/ˈkɒnfɪdənt/", meaning: "自信的", example: "Practice helps me feel more confident.", cn: "练习让我感觉更加自信。", note: "feel confident about something 对某事有信心" },
  { word: "instead", ipa: "/ɪnˈsted/", meaning: "反而；代替", example: "I watched an English video instead of scrolling.", cn: "我看了一个英语视频，而没有刷手机。", note: "instead of + 名词或动词 -ing" },
  { word: "maintain", ipa: "/meɪnˈteɪn/", meaning: "维持；保持", example: "It is easier to maintain a simple routine.", cn: "维持一个简单的习惯更容易。", note: "maintain a routine / balance / relationship" },
];

const listeningItems = [
  { id: "l1", line: "Could I get a small coffee, please?", cn: "请给我一杯小杯咖啡，好吗？", question: "说话的人想要什么？", options: ["一杯小咖啡", "一杯茶", "一份早餐"], answer: "一杯小咖啡" },
  { id: "l2", line: "The meeting has been moved to half past three.", cn: "会议改到三点半了。", question: "会议现在几点开始？", options: ["两点半", "三点", "三点半"], answer: "三点半" },
  { id: "l3", line: "I usually walk home unless it is raining.", cn: "除非下雨，否则我通常走路回家。", question: "什么情况下说话的人不走路回家？", options: ["下雨时", "很晚时", "周末时"], answer: "下雨时" },
];

const tasks = [
  { id: "vocabulary", no: "01", label: "VOCABULARY · 6 MIN", title: "在语境中学 5 个词", desc: "记住例句，而不只是中文意思。", view: "vocabulary" as View },
  { id: "listening", no: "02", label: "LISTENING · 8 MIN", title: "听一段真实对话", desc: "先听大意，再捕捉关键词。", view: "listening" as View },
  { id: "shadowing", no: "03", label: "SHADOWING · 6 MIN", title: "跟读并模仿三遍", desc: "注意重音、连读和节奏。", view: "listening" as View },
  { id: "output", no: "04", label: "OUTPUT · 7 MIN", title: "用英语表达今天", desc: "写下五个简单句子。", view: "output" as View },
  { id: "review", no: "05", label: "REVIEW · 3 MIN", title: "复习今天的错误", desc: "看懂错误，再用正确形式说一遍。", view: "mistakes" as View },
];

let selectedVoiceId = "";
let selectedNativeVoice = "";
let activeNativeAudio: HTMLAudioElement | null = null;
const eloquenceVoiceOrder = [
  ["flo", "en-gb"], ["reed", "en-gb"], ["sandy", "en-gb"], ["shelley", "en-gb"],
  ["flo", "en-us"], ["reed", "en-us"], ["sandy", "en-us"], ["shelley", "en-us"],
  ["eddy", "en-gb"], ["rocko", "en-gb"], ["eddy", "en-us"], ["rocko", "en-us"],
] as const;
const compactVoiceOrder = ["martha", "arthur", "catherine", "gordon", "nicky", "aaron", "daniel", "samantha", "karen", "moira", "tessa", "rishi"];
const premiumVoiceOrder = ["serena", "jamie", "zoe", "ava", "matilda", "karen", "lee", "isha"];
const enhancedVoiceOrder = ["daniel", "kate", "stephanie", "jamie", "fiona", "samantha", "ava", "zoe", "joelle", "susan", "allison", "nathan", "tom", "bruce", "karen", "matilda", "lee", "moira", "isha", "rishi", "tessa"];

function voiceQuality(voice: SpeechSynthesisVoice) {
  const uri = voice.voiceURI.toLowerCase();
  if (uri.includes(".premium.")) return "premium";
  if (uri.includes(".enhanced.")) return "enhanced";
  return "standard";
}

function isEloquenceVoice(voice: SpeechSynthesisVoice) {
  const name = voice.name.toLowerCase();
  return eloquenceVoiceOrder.some(([preferred, lang]) => name.includes(preferred) && voice.lang.toLowerCase() === lang);
}

function voiceRank(voice: SpeechSynthesisVoice) {
  const name = voice.name.toLowerCase();
  const quality = voiceQuality(voice);
  if (quality === "premium") {
    const rank = premiumVoiceOrder.findIndex((preferred) => name.includes(preferred));
    return rank < 0 ? 20 : rank;
  }
  if (quality === "enhanced") {
    const rank = enhancedVoiceOrder.findIndex((preferred) => name.includes(preferred));
    return 30 + (rank < 0 ? 25 : rank);
  }
  const compactRank = compactVoiceOrder.findIndex((preferred) => name.includes(preferred));
  if (compactRank >= 0) return 70 + compactRank;
  const eloquenceRank = eloquenceVoiceOrder.findIndex(([preferred, lang]) => name.includes(preferred) && voice.lang.toLowerCase() === lang);
  return eloquenceRank < 0 ? 999 : 100 + eloquenceRank;
}

function accentLabel(lang: string) {
  const normalized = lang.toLowerCase();
  if (normalized === "en-gb") return "英式";
  if (normalized === "en-us") return "美式";
  if (normalized === "en-au") return "澳式";
  if (normalized === "en-ie") return "爱尔兰";
  if (normalized === "en-za") return "南非";
  if (normalized === "en-in") return "印度";
  return lang;
}

function voiceLabel(voice: SpeechSynthesisVoice) {
  const name = voice.name.toLowerCase();
  const shortName = voice.name.split(" (")[0].split("（")[0];
  if (voiceQuality(voice) === "premium") return `Premium · ${shortName}（${accentLabel(voice.lang)}）`;
  if (voiceQuality(voice) === "enhanced") return `Enhanced · ${shortName}（${accentLabel(voice.lang)}）`;
  if (isEloquenceVoice(voice)) return `角色音色 · ${shortName}（${accentLabel(voice.lang)}）`;
  if (["martha", "arthur", "catherine", "gordon", "nicky", "aaron"].some((item) => name.includes(item))) return `Siri Compact · ${shortName}（${accentLabel(voice.lang)}）`;
  if (name.includes("daniel") || name.includes("samantha")) return `经典 Compact · ${shortName}（${accentLabel(voice.lang)}）`;
  if (["karen", "moira", "tessa", "rishi"].some((item) => name.includes(item))) return `口音训练 · ${shortName}（${accentLabel(voice.lang)}）`;
  return `${voice.name} · ${voice.lang}`;
}

function pickBestVoice(voices: SpeechSynthesisVoice[]) {
  const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith("en"));
  return [...english].sort((a, b) => voiceRank(a) - voiceRank(b))[0] ?? voices[0];
}

function speak(text: string, rate = 0.92) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  if (selectedNativeVoice) {
    window.speechSynthesis.cancel();
    activeNativeAudio?.pause();
    const query = new URLSearchParams({ text, voice: selectedNativeVoice, rate: String(rate) });
    activeNativeAudio = new Audio(`http://127.0.0.1:3199/speak?${query}`);
    void activeNativeAudio.play();
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-GB";
  utterance.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  utterance.voice = voices.find((voice) => voice.voiceURI === selectedVoiceId) ?? pickBestVoice(voices) ?? null;
  if (utterance.voice) utterance.lang = utterance.voice.lang;
  window.speechSynthesis.speak(utterance);
}

const answerConnectors = ["from my perspective", "personally", "for example", "to begin with", "in addition", "however", "nevertheless", "as a result", "this is because", "on the other hand", "in conclusion", "overall", "provided that"];

function HighlightedAnswer({ text, topicTerms, phrases }: { text: string; topicTerms: string[]; phrases: string[] }) {
  const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const phraseSet = new Set(phrases.map((item) => item.toLowerCase()));
  const topicSet = new Set(topicTerms.map((item) => item.toLowerCase()));
  const connectorSet = new Set(answerConnectors);
  const candidates = Array.from(new Set([...phrases, ...topicTerms, ...answerConnectors])).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!candidates.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${candidates.map(escape).join("|")})`, "gi"));
  return <>{parts.map((part, index) => {
    const key = part.toLowerCase();
    const kind = phraseSet.has(key) ? "phrase" : topicSet.has(key) ? "topic" : connectorSet.has(key) ? "connector" : "";
    return kind ? <mark className={`answer-highlight ${kind}`} key={`${part}-${index}`}>{part}</mark> : <span key={`${part}-${index}`}>{part}</span>;
  })}</>;
}

export default function Home() {
  const [view, setView] = useState<View>("today");
  const [state, setState] = useState<StoredState>(initialState);
  const [wordIndex, setWordIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);
  const [libraryQuery, setLibraryQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState<LibraryTopic | null>(null);
  const [topicTab, setTopicTab] = useState<"learn" | "answers" | "practice">("learn");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceId, setVoiceId] = useState("");
  const [voiceReloadToken, setVoiceReloadToken] = useState(0);
  const [nativeVoices, setNativeVoices] = useState<NativeVoice[]>([]);
  const [lexiconQuery, setLexiconQuery] = useState("");
  const [lexiconFilter, setLexiconFilter] = useState<"all" | LexiconKind>("all");
  const [lexiconLimit, setLexiconLimit] = useState(36);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("everyday-english-progress");
      if (saved) setState({ ...initialState, ...JSON.parse(saved) });
    } catch { /* 浏览器不允许本机存储时，应用仍可使用 */ }
  }, []);

  useEffect(() => {
    try { localStorage.setItem("everyday-english-progress", JSON.stringify(state)); } catch { /* ignore */ }
  }, [state]);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const loadVoices = () => {
      const allEnglish = window.speechSynthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith("en"));
      const recommended = allEnglish.filter((voice) => voiceRank(voice) < 999);
      const english = (recommended.length ? recommended : allEnglish).sort((a, b) => voiceRank(a) - voiceRank(b));
      setVoices(english);
      setVoiceId((current) => {
        if (current.startsWith("native:")) return current;
        if (current && english.some((voice) => voice.voiceURI === current)) return current;
        const saved = localStorage.getItem("everyday-english-voice-v5");
        const savedVoice = saved && recommended.some((voice) => voice.voiceURI === saved) ? english.find((voice) => voice.voiceURI === saved) : undefined;
        const best = savedVoice ?? pickBestVoice(english);
        selectedVoiceId = best?.voiceURI ?? "";
        return best?.voiceURI ?? "";
      });
    };
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
  }, [voiceReloadToken]);

  useEffect(() => {
    let cancelled = false;
    fetch("http://127.0.0.1:3199/voices")
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((payload: { voices: NativeVoice[] }) => {
        if (cancelled) return;
        setNativeVoices(payload.voices);
        if (!payload.voices.length) return;
        setVoiceId((current) => {
          const saved = localStorage.getItem("everyday-english-voice-v5");
          const savedName = saved?.startsWith("native:") ? saved.slice(7) : "";
          const chosen = payload.voices.find((voice) => voice.name === savedName) ?? payload.voices[0];
          return current.startsWith("native:") && payload.voices.some((voice) => `native:${voice.name}` === current) ? current : `native:${chosen.name}`;
        });
      })
      .catch(() => { if (!cancelled) setNativeVoices([]); });
    return () => { cancelled = true; };
  }, [voiceReloadToken]);

  useEffect(() => {
    selectedVoiceId = voiceId;
    selectedNativeVoice = voiceId.startsWith("native:") ? voiceId.slice(7) : "";
    if (voiceId) localStorage.setItem("everyday-english-voice-v5", voiceId);
  }, [voiceId]);

  useEffect(() => {
    setLexiconQuery("");
    setLexiconFilter("all");
    setLexiconLimit(36);
  }, [selectedTopic?.id]);

  const completedCount = state.completed.length;
  const completion = completedCount / tasks.length * 100;
  const currentWord = vocabulary[wordIndex];
  const listening = listeningItems[state.listeningIndex % listeningItems.length];
  const activeMistakes = state.mistakes.filter((item) => !item.reviewed);
  const accuracy = state.listeningTotal ? Math.round(state.listeningCorrect / state.listeningTotal * 100) : 0;
  const sentenceCount = useMemo(() => draft.split(/[.!?。！？]+/).filter((part) => part.trim().length > 1).length, [draft]);
  const topicPack = selectedTopic ? materialPacks[selectedTopic.groupId] : null;
  const detailedVocabulary = selectedTopic ? topicVocabulary[selectedTopic.groupId] ?? [] : [];
  const definitions = selectedTopic ? englishDefinitions[selectedTopic.groupId] ?? [] : [];
  const extraWords = selectedTopic ? extraVocabulary[selectedTopic.groupId] ?? [] : [];
  const dialogue = selectedTopic ? topicDialogues[selectedTopic.groupId] : null;
  const fullLexicon = selectedTopic && topicPack ? buildTopicLexicon({ keywords: selectedTopic.keywords, core: detailedVocabulary, related: extraWords, collocations: topicPack.vocabulary }) : [];
  const filteredLexicon = fullLexicon.filter((item) => {
    const matchesFilter = lexiconFilter === "all" || item.kind === lexiconFilter;
    const query = lexiconQuery.trim().toLowerCase();
    return matchesFilter && (!query || `${item.term} ${item.cn} ${item.definition ?? ""}`.toLowerCase().includes(query));
  });
  const answerTopicTerms = selectedTopic ? [...selectedTopic.keywords, ...detailedVocabulary.map((item) => item.word), ...extraWords.map(([term]) => term)] : [];
  const answerPhrases = topicPack ? [...topicPack.vocabulary.map(([term]) => term), "individual responsibility", "public support", "informed choices", "social effects", "long-term well-being", "shared responsibility", "sustainable outcomes", "well-designed public support"] : [];
  const exampleSentences = selectedTopic && topicPack ? [
    ...detailedVocabulary.map((item, index) => ({ label: `核心词 ${String(index + 1).padStart(2, "0")}`, en: item.example, cn: `含核心词：${item.word}（${item.cn}）` })),
    ...topicPack.ideas.map((idea, index) => ({ label: `观点句 ${String(index + 1).padStart(2, "0")}`, en: idea.en, cn: idea.cn })),
    { label: "引入话题", en: `The issue of ${selectedTopic.keywords[0]} has become increasingly important in modern life.`, cn: `${selectedTopic.keywords[0]} 这一议题在现代生活中变得越来越重要。` },
    { label: "补充对比", en: `While ${selectedTopic.keywords[1]} offers clear benefits, it may also create new challenges.`, cn: `${selectedTopic.keywords[1]} 虽有明显好处，也可能带来新的挑战。` },
    { label: "提出方案", en: `A balanced approach should take ${selectedTopic.keywords[2]} into account.`, cn: `平衡的方案应当把 ${selectedTopic.keywords[2]} 考虑在内。` },
  ] : [];
  const part1Answers = selectedTopic ? [
    { question: `Is ${selectedTopic.title.toLowerCase()} important in your life?`, answer: `Personally, I think ${selectedTopic.keywords[0]} plays an important role in my daily life. This is because it affects both my decisions and the way I interact with other people. For example, even a small improvement can make everyday experiences more positive.` },
    { question: `Has your view of ${selectedTopic.title.toLowerCase()} changed?`, answer: `Yes, definitely. I used to focus mainly on ${selectedTopic.keywords[1]}, whereas I now pay much more attention to ${selectedTopic.keywords[2]}. As a result, my view has become more balanced and practical.` },
    { question: `Would you like to learn more about this topic?`, answer: `I would. From my perspective, a better understanding of ${selectedTopic.keywords[0]} could help me make more informed choices. In addition, it is a subject that affects people of different ages and backgrounds.` },
  ] : [];
  const part3Answers = selectedTopic && topicPack ? topicPack.ideas.map((idea, index) => ({
    question: [
      `Why is ${selectedTopic.title.toLowerCase()} important to society?`,
      `What problems are commonly associated with ${selectedTopic.title.toLowerCase()}?`,
      `How might this topic change in the future?`,
    ][index],
    answer: `${index === 0 ? "To begin with" : index === 1 ? "However" : "From my perspective"}, ${idea.en} This is because individual choices often produce wider social effects. For example, changes in ${selectedTopic.keywords[index]} may influence both access to opportunities and people's long-term well-being.`,
  })) : [];
  const essayParagraphs = selectedTopic && topicPack ? [
    { label: "INTRODUCTION", text: `The issue of ${selectedTopic.keywords[0]} has attracted considerable public attention. While some people emphasise individual responsibility, others believe that institutions should take the lead. From my perspective, the most effective approach is to combine personal action with well-designed public support.` },
    { label: "BODY 1", text: `To begin with, ${topicPack.ideas[0].en} ${topicPack.paragraph} For example, targeted support can remove practical barriers while still encouraging individuals to make responsible choices.` },
    { label: "BODY 2", text: `However, ${topicPack.ideas[1].en} In addition, policies that ignore ${selectedTopic.keywords[1]} may create unintended consequences. A balanced strategy should therefore consider ${selectedTopic.keywords[2]}, provide reliable information, and evaluate results over the long term.` },
    { label: "CONCLUSION", text: `In conclusion, neither individuals nor institutions can address this issue alone. Overall, shared responsibility is more likely to produce fair and sustainable outcomes, provided that policies remain practical, transparent, and responsive to evidence.` },
  ] : [];
  const filteredTopics = useMemo(() => {
    const query = libraryQuery.trim().toLowerCase();
    return allTopics.filter((topic) => {
      const inGroup = activeGroup === "all" || (activeGroup === "favorites" ? state.favoriteTopics.includes(topic.id) : topic.groupId === activeGroup);
      const matches = !query || `${topic.title} ${topic.cn} ${topic.keywords.join(" ")} ${topic.groupTitle}`.toLowerCase().includes(query);
      return inGroup && matches;
    });
  }, [activeGroup, libraryQuery, state.favoriteTopics]);

  const toggleFavorite = (id: string) => {
    setState((current) => ({ ...current, favoriteTopics: current.favoriteTopics.includes(id) ? current.favoriteTopics.filter((item) => item !== id) : [...current.favoriteTopics, id] }));
  };

  const toggleTopicComplete = (id: string) => {
    setState((current) => ({ ...current, completedTopics: current.completedTopics.includes(id) ? current.completedTopics.filter((item) => item !== id) : [...current.completedTopics, id] }));
  };

  const markCompleted = (id: string) => {
    setState((current) => current.completed.includes(id) ? current : { ...current, completed: [...current.completed, id] });
  };

  const openTask = (target: View) => { setView(target); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const nextTask = () => {
    const next = tasks.find((task) => !state.completed.includes(task.id));
    openTask(next?.view ?? "today");
  };

  const rateWord = (known: boolean) => {
    const word = currentWord.word;
    setState((current) => {
      const knownWords = known
        ? Array.from(new Set([...current.knownWords, word]))
        : current.knownWords.filter((item) => item !== word);
      const completed = knownWords.length >= 4 && !current.completed.includes("vocabulary")
        ? [...current.completed, "vocabulary"] : current.completed;
      return { ...current, knownWords, completed };
    });
    setWordIndex((current) => (current + 1) % vocabulary.length);
    setRevealed(false);
  };

  const submitListening = (choice: string) => {
    if (selectedAnswer) return;
    setSelectedAnswer(choice);
    const correct = choice === listening.answer;
    setState((current) => {
      const mistake: Mistake = { id: `${listening.id}-${Date.now()}`, prompt: listening.line, answer: listening.answer, yours: choice, reviewed: false };
      const completed = !current.completed.includes("listening") ? [...current.completed, "listening"] : current.completed;
      return {
        ...current, completed, listeningTotal: current.listeningTotal + 1,
        listeningCorrect: current.listeningCorrect + (correct ? 1 : 0),
        mistakes: correct ? current.mistakes : [mistake, ...current.mistakes],
      };
    });
  };

  const nextListening = () => {
    setState((current) => ({ ...current, listeningIndex: (current.listeningIndex + 1) % listeningItems.length }));
    setSelectedAnswer(null);
  };

  const addShadow = () => {
    setState((current) => {
      const count = Math.min(3, current.shadowCount + 1);
      const completed = count >= 3 && !current.completed.includes("shadowing") ? [...current.completed, "shadowing"] : current.completed;
      return { ...current, shadowCount: count, completed };
    });
  };

  const saveOutput = () => {
    if (!draft.trim()) return;
    const entry: JournalEntry = { id: String(Date.now()), text: draft.trim(), date: new Date().toLocaleDateString("zh-CN") };
    setState((current) => ({
      ...current, journal: [entry, ...current.journal].slice(0, 12),
      completed: current.completed.includes("output") ? current.completed : [...current.completed, "output"],
    }));
    setDraft(""); setSavedNotice(true); window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const reviewMistake = (id: string) => {
    setState((current) => {
      const mistakes = current.mistakes.map((item) => item.id === id ? { ...item, reviewed: true } : item);
      const allReviewed = mistakes.every((item) => item.reviewed);
      const completed = allReviewed && !current.completed.includes("review") ? [...current.completed, "review"] : current.completed;
      return { ...current, mistakes, completed };
    });
  };

  const finishEmptyReview = () => markCompleted("review");

  const resetToday = () => {
    if (!window.confirm("确定清空今天的学习记录吗？")) return;
    setState(initialState); setView("today"); setDraft(""); setSelectedAnswer(null);
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setView("today")} aria-label="Everyday English 首页"><span>E</span><div>Everyday English<small>每天进步一点点</small></div></button>
        <nav aria-label="学习导航">
          <button className={view === "today" ? "active" : ""} onClick={() => setView("today")}><i>⌂</i>今日学习</button>
          <button className={view === "library" ? "active" : ""} onClick={() => { setView("library"); setSelectedTopic(null); }}><i>▦</i>雅思素材库</button>
          <button className={view === "vocabulary" ? "active" : ""} onClick={() => setView("vocabulary")}><i>Aa</i>词汇卡片</button>
          <button className={view === "listening" ? "active" : ""} onClick={() => setView("listening")}><i>◉</i>听读跟练</button>
          <button className={view === "output" ? "active" : ""} onClick={() => setView("output")}><i>✎</i>表达练习</button>
          <button className={view === "mistakes" ? "active" : ""} onClick={() => setView("mistakes")}><i>↻</i>错题本{activeMistakes.length > 0 && <b>{activeMistakes.length}</b>}</button>
        </nav>
        <div className="voice-panel"><div className="voice-panel-title"><label htmlFor="voice-select">本机原生音源</label><button onClick={() => setVoiceReloadToken((current) => current + 1)}>↻ 重新扫描</button></div><select id="voice-select" value={voiceId} onChange={(event) => { selectedVoiceId = event.target.value; selectedNativeVoice = event.target.value.startsWith("native:") ? event.target.value.slice(7) : ""; setVoiceId(event.target.value); window.setTimeout(() => speak("I enjoy learning English because it helps me understand different people and cultures."), 50); }}><optgroup label="Premium 高级音源">{nativeVoices.filter((voice) => voice.quality === "premium").map((voice) => <option key={voice.name} value={`native:${voice.name}`}>Premium · {voice.name.replace(" (Premium)", "")}（{accentLabel(voice.language)}）</option>)}</optgroup><optgroup label="Enhanced 增强音源">{nativeVoices.filter((voice) => voice.quality === "enhanced").map((voice) => <option key={voice.name} value={`native:${voice.name}`}>Enhanced · {voice.name.replace(" (Enhanced)", "")}（{accentLabel(voice.language)}）</option>)}</optgroup><optgroup label="网页Compact备用音源">{voices.filter((voice) => voiceQuality(voice) === "standard" && !isEloquenceVoice(voice)).map((voice) => <option key={voice.voiceURI} value={voice.voiceURI}>{voiceLabel(voice)}</option>)}</optgroup></select><small>{nativeVoices.length ? `原生连接成功：${nativeVoices.filter((voice) => voice.quality === "premium").length} 个Premium、${nativeVoices.filter((voice) => voice.quality === "enhanced").length} 个Enhanced` : "原生音源服务未连接；请双击启动器重新打开"}</small></div>
        <div className="streak"><span>今日进度</span><b>{completedCount}<small> / 5 项</small></b><div className="mini-track"><i style={{ width: `${completion}%` }} /></div><p>保持节奏，比追求完美更重要。</p></div>
      </aside>

      <section className="main-panel">
        {view === "today" && (
          <>
            <header className="page-header"><div><p>今天 · 你的 30 分钟学习计划</p><h1>{completedCount === 5 ? "做得很好，今天的学习完成了。" : "你好，今天也学一点英语。"}</h1></div><div className="avatar">You</div></header>
            <section className="hero-card">
              <div><span className="eyebrow">TODAY&apos;S FOCUS</span><h2>{completedCount === 5 ? "小步坚持，正在变成真正的能力" : "30 分钟，完成一次学习闭环"}</h2><p>输入、模仿、输出、纠错。每一步都很小，但每一步都算数。</p><button onClick={nextTask}>{completedCount === 5 ? "回顾学习记录" : "继续今日学习"}<span>→</span></button></div>
              <div className="ring" style={{ background: `conic-gradient(#e7c677 0 ${completion}%, rgba(255,255,255,.13) ${completion}% 100%)` }}><div><strong>{completedCount}</strong><span>/ 5 项</span></div></div>
            </section>
            <div className="section-title"><div><span>今日计划</span><h2>一步一步来</h2></div><small>已完成 {completedCount} 项 · 预计 30 分钟</small></div>
            <section className="task-grid">
              {tasks.map((task) => {
                const done = state.completed.includes(task.id);
                return <article className={done ? "done" : ""} key={task.id}><span className="task-no">{done ? "✓" : task.no}</span><div><small>{task.label}</small><h3>{task.title}</h3><p>{done ? "今天已经完成，可以再次练习。" : task.desc}</p></div><button onClick={() => openTask(task.view)} aria-label={`开始${task.title}`}>→</button></article>;
              })}
            </section>
            <section className="summary-strip"><div><small>词汇掌握</small><b>{state.knownWords.length}<span> / 5</span></b></div><div><small>听力正确率</small><b>{accuracy}<span>%</span></b></div><div><small>已写表达</small><b>{state.journal.length}<span> 篇</span></b></div><button onClick={resetToday}>清空今日记录</button></section>
          </>
        )}

        {view === "library" && (
          <section className="library-page">
            {selectedTopic ? (
              <>
                <button className="library-back" onClick={() => setSelectedTopic(null)}>← 返回素材库</button>
                <section className="topic-detail-hero">
                  <div><span>{selectedTopic.groupTitle} · IELTS TOPIC</span><h1>{selectedTopic.title}</h1><p>{selectedTopic.cn}</p><div>{selectedTopic.keywords.map((keyword) => <i key={keyword}>{keyword}</i>)}</div></div>
                  <button className={state.favoriteTopics.includes(selectedTopic.id) ? "saved" : ""} onClick={() => toggleFavorite(selectedTopic.id)}>{state.favoriteTopics.includes(selectedTopic.id) ? "★ 已收藏" : "☆ 收藏 Topic"}</button>
                </section>
                <nav className="material-tabs" aria-label="Topic素材分类"><button className={topicTab === "learn" ? "active" : ""} onClick={() => setTopicTab("learn")}><span>01</span>学习素材</button><button className={topicTab === "answers" ? "active" : ""} onClick={() => setTopicTab("answers")}><span>02</span>参考解答</button><button className={topicTab === "practice" ? "active" : ""} onClick={() => setTopicTab("practice")}><span>03</span>练习题</button></nav>
                {topicPack && topicTab === "learn" && <>
                  <div className="topic-detail-intro material-overview"><div><b>{fullLexicon.length}</b><span>词汇与表达</span></div><p>每个Topic现有200+词汇资源：核心词做深度学习，学术词和Topic表达用于检索扩充；另外包含12条例句和一段完整场景对话。</p></div>
                  <section className="material-section"><div className="material-title"><div><span>CORE DICTIONARY · BRITISH IPA</span><h2>核心单词双语详解</h2></div><small>{detailedVocabulary.length}个词 · 中英释义 · 可听例句</small></div><div className="word-dictionary">{detailedVocabulary.map((item, index) => <article key={item.word}><div className="dictionary-head"><div><h3>{item.word}</h3><p>{item.ipa} <span>{item.pos}</span></p></div><button onClick={() => speak(item.word)} aria-label={`播放 ${item.word}`}>▶</button></div><div className="dictionary-meaning"><span>中文</span><strong>{item.cn}</strong><p>{item.note}</p></div><div className="dictionary-definition"><span>ENGLISH DEFINITION</span><p>{definitions[index]}</p><button onClick={() => speak(definitions[index], .88)} aria-label={`播放 ${item.word} 英文释义`}>▶</button></div><blockquote>{item.example}</blockquote><button className="example-audio" onClick={() => speak(item.example, .88)}>▶ 播放例句</button></article>)}</div></section>
                  <section className="material-section"><div className="material-title"><div><span>EXTENDED VOCABULARY</span><h2>相关词汇扩展</h2></div><small>{extraWords.length}个补充词 · 点击听发音</small></div><div className="extended-vocabulary">{extraWords.map(([word, cn], index) => <button key={word} onClick={() => speak(word)}><span>{String(index + 1).padStart(2,"0")}</span><div><b>{word}</b><em>{cn}</em></div><i>▶</i></button>)}</div></section>
                  <section className="material-section lexicon-section"><div className="material-title"><div><span>COMPLETE TOPIC LEXICON</span><h2>完整Topic词汇库</h2></div><small>{filteredLexicon.length} / {fullLexicon.length} 条</small></div><div className="lexicon-toolbar"><label><span>⌕</span><input value={lexiconQuery} onChange={(event) => { setLexiconQuery(event.target.value); setLexiconLimit(36); }} placeholder="搜索英文、中文或释义" aria-label="搜索Topic词汇" /></label><div>{(["all","core","related","collocation","academic","topic"] as const).map((kind) => <button className={lexiconFilter === kind ? "active" : ""} onClick={() => { setLexiconFilter(kind); setLexiconLimit(36); }} key={kind}>{({ all:"全部", core:"核心词", related:"相关词", collocation:"高频搭配", academic:"学术通用", topic:"Topic表达" })[kind]}</button>)}</div></div><div className="lexicon-grid">{filteredLexicon.slice(0, lexiconLimit).map((item, index) => <article key={`${item.kind}-${item.term}-${index}`}><div><span className={`lexicon-kind ${item.kind}`}>{({ core:"核心", related:"相关", collocation:"搭配", academic:"学术", topic:"Topic" })[item.kind]}</span><button onClick={() => speak(item.term)} aria-label={`播放 ${item.term}`}>▶</button></div><h3>{item.term}</h3><p>{item.pos && <b>{item.pos}</b>}{item.cn}</p>{item.definition && <small>{item.definition}</small>}</article>)}</div>{lexiconLimit < filteredLexicon.length && <button className="load-more" onClick={() => setLexiconLimit((current) => current + 48)}>继续显示 · 还剩 {filteredLexicon.length - lexiconLimit} 条</button>}</section>
                  <section className="material-section"><div className="material-title"><div><span>COLLOCATIONS & TOPIC LANGUAGE</span><h2>高频搭配与Topic关键词</h2></div><small>9组表达 · 点击播放</small></div><div className="vocab-bank">{selectedTopic.keywords.map((term) => <button key={term} onClick={() => speak(term)}><span>Topic keyword</span><b>{term}</b><em>当前Topic核心表达</em><i>▶</i></button>)}{topicPack.vocabulary.map(([term, cn]) => <button key={term} onClick={() => speak(term)}><span>Reusable phrase</span><b>{term}</b><em>{cn}</em><i>▶</i></button>)}</div></section>
                  {dialogue && <section className="material-section"><div className="material-title"><div><span>REAL-LIFE DIALOGUE</span><h2>双语场景对话</h2></div><small>6轮对话 · 逐句听读</small></div><article className="dialogue-card"><header><div><span>SCENE</span><h3>{dialogue.title}</h3><p>{dialogue.setting}</p></div><button onClick={() => speak(dialogue.lines.map((line) => line.en).join(" "), .9)}>▶ 播放完整对话</button></header><div>{dialogue.lines.map((line, index) => <div className="dialogue-line" key={`${line.speaker}-${index}`}><span className="dialogue-avatar">{line.speaker.slice(0,1)}</span><div><b>{line.speaker}</b><p>{line.en}</p><small>{line.cn}</small></div><button onClick={() => speak(line.en, .9)} aria-label={`播放第${index + 1}句`}>▶</button></div>)}</div></article></section>}
                  <section className="material-section"><div className="material-title"><div><span>IDEA BANK</span><h2>双语观点素材</h2></div><small>可以用于口语Part 3和写作</small></div><div className="idea-bank">{topicPack.ideas.map((idea, index) => <article key={idea.title}><span>{String(index + 1).padStart(2,"0")}</span><div><h3>{idea.title}</h3><p>{idea.cn}</p><blockquote>{idea.en}</blockquote><button onClick={() => speak(idea.en)}>▶ 听英文观点</button></div></article>)}</div></section>
                  <section className="material-section"><div className="material-title"><div><span>EXAMPLE SENTENCE LIBRARY</span><h2>英文例句库</h2></div><small>{exampleSentences.length}条例句 · 双语理解 · 逐句播放</small></div><div className="example-library">{exampleSentences.map((sentence, index) => <article key={`${sentence.label}-${index}`}><div><span>{sentence.label}</span><button onClick={() => speak(sentence.en, .88)} aria-label={`播放例句${index + 1}`}>▶</button></div><p>{sentence.en}</p><small>{sentence.cn}</small></article>)}</div></section>
                </>}
                {topicPack && topicTab === "answers" && <>
                  <div className="topic-detail-intro"><div><b>8</b><span>参考解答组</span></div><p>覆盖口语Part 1、Part 2、Part 3和完整写作结构。黄色是Topic词汇，绿色是高频短语，紫色是逻辑连接词。</p></div>
                  <div className="answer-legend"><span><i className="topic" />Topic词汇</span><span><i className="phrase" />高频短语</span><span><i className="connector" />逻辑连接词</span></div>
                  <section className="material-section"><div className="material-title"><div><span>SPEAKING · PART 1</span><h2>个人问答参考</h2></div><small>3题 · 每题20–30秒</small></div><div className="short-answer-grid">{part1Answers.map((item, index) => <article key={item.question}><header><span>P1 · 0{index + 1}</span><button onClick={() => speak(item.answer, .9)}>▶</button></header><h3>{item.question}</h3><p><HighlightedAnswer text={item.answer} topicTerms={answerTopicTerms} phrases={answerPhrases} /></p></article>)}</div></section>
                  <section className="material-section"><div className="material-title"><div><span>SPEAKING · PART 2</span><h2>完整个人陈述</h2></div><small>目标1–2分钟</small></div><article className="model-answer featured-answer"><div className="answer-head"><span>FULL MODEL ANSWER</span><button onClick={() => speak(topicPack.speaking, .88)}>▶ 播放完整答案</button></div><p><HighlightedAnswer text={topicPack.speaking} topicTerms={answerTopicTerms} phrases={answerPhrases} /></p><div className="answer-notes"><span><b>结构</b>背景 → 具体经历 → 感受 → 反思</span><span><b>建议</b>替换人物、时间和细节，变成自己的答案</span></div></article></section>
                  <section className="material-section"><div className="material-title"><div><span>SPEAKING · PART 3</span><h2>深度讨论参考</h2></div><small>3题 · 原因、例子与影响</small></div><div className="discussion-answers">{part3Answers.map((item, index) => <article key={item.question}><span>DISCUSSION {String(index + 1).padStart(2,"0")}</span><h3>{item.question}</h3><p><HighlightedAnswer text={item.answer} topicTerms={answerTopicTerms} phrases={answerPhrases} /></p><button onClick={() => speak(item.answer, .88)}>▶ 听参考回答</button></article>)}</div></section>
                  <section className="material-section"><div className="material-title"><div><span>WRITING · TASK 2</span><h2>完整四段式写作参考</h2></div><small>引言 · 两个主体段 · 结论</small></div><article className="essay-answer"><header><div><span>MODEL ESSAY</span><h3>{selectedTopic.title}: individual and institutional responsibility</h3></div><button onClick={() => speak(essayParagraphs.map((item) => item.text).join(" "), .88)}>▶ 播放全文</button></header><div>{essayParagraphs.map((paragraph) => <section key={paragraph.label}><span>{paragraph.label}</span><p><HighlightedAnswer text={paragraph.text} topicTerms={answerTopicTerms} phrases={answerPhrases} /></p></section>)}</div><footer><b>写作提纲</b>{topicPack.outline.map((point) => <span key={point}>{point}</span>)}</footer></article></section>
                  <section className="language-patterns"><div className="material-title"><div><span>ANSWER TOOLKIT</span><h2>解答结构模板</h2></div></div><div><article><span>给出观点</span><p>From my perspective, the main issue is not whether ..., but how ...</p></article><article><span>解释原因</span><p>This is largely because ..., which means that ...</p></article><article><span>承认另一面</span><p>Admittedly, ...; nevertheless, this does not mean that ...</p></article><article><span>提出方案</span><p>A more practical approach would be to ..., while also ...</p></article></div></section>
                </>}
                {topicTab === "practice" && <>
                  <div className="topic-detail-intro"><div><b>4</b><span>考试任务</span></div><p>学完前面的表达和参考解答后，再尝试独立作答。不要照抄范文。</p></div>
                  <section className="practice-map">
                    <article><span className="practice-tag p1">SPEAKING · PART 1</span><small>个人问答 · 20–30秒</small><h2>How important is {selectedTopic.title.toLowerCase()} in your daily life?</h2><p>用“直接回答 + 原因 + 具体例子”组织三句话。</p><button onClick={() => speak(`How important is ${selectedTopic.title.toLowerCase()} in your daily life?`)}>▶ 听题目</button></article>
                    <article><span className="practice-tag p2">SPEAKING · PART 2</span><small>个人陈述 · 1–2分钟</small><h2>Describe an experience related to {selectedTopic.title.toLowerCase()} that you remember well.</h2><p>说明发生了什么、时间地点、涉及的人，以及它为何难忘。</p><button onClick={() => speak(`Describe an experience related to ${selectedTopic.title.toLowerCase()} that you remember well.`)}>▶ 听题目</button></article>
                    <article><span className="practice-tag p3">SPEAKING · PART 3</span><small>深度讨论 · 40–60秒</small><h2>How has {selectedTopic.title.toLowerCase()} changed in your country in recent years?</h2><p>从个人、社会和未来三个角度比较，并尝试说明因果。</p><button onClick={() => speak(`How has ${selectedTopic.title.toLowerCase()} changed in your country in recent years?`)}>▶ 听题目</button></article>
                    <article><span className="practice-tag writing">WRITING · TASK 2</span><small>议论文 · 至少250词</small><h2>Some people believe that {selectedTopic.keywords[0]} should be mainly the responsibility of individuals, while others think institutions should take the lead.</h2><p>Discuss both views and give your own opinion.</p><button onClick={() => { setDraft(`Topic: ${selectedTopic.title}\n\n`); setView("output"); }}>开始列观点 →</button></article>
                  </section>
                </>}
                <section className="topic-actions"><div><span>本 Topic 的重点表达</span><b>{selectedTopic.keywords.join(" · ")}</b></div><button className={state.completedTopics.includes(selectedTopic.id) ? "done" : ""} onClick={() => toggleTopicComplete(selectedTopic.id)}>{state.completedTopics.includes(selectedTopic.id) ? "✓ 已完成本 Topic" : "标记本 Topic 已完成"}</button></section>
              </>
            ) : (
              <>
                <header className="library-head"><div><span className="eyebrow dark">IELTS TOPIC LIBRARY · 本地素材</span><h1>从熟悉生活，走向深度表达</h1><p>18个主题馆、72个核心Topic。每个Topic贯通口语Part 1–3和写作Task 2。</p></div><div className="library-stats"><div><b>18</b><span>主题馆</span></div><div><b>72</b><span>Topics</span></div><div><b>{state.completedTopics.length}</b><span>已完成</span></div></div></header>
                <div className="library-tools"><label><span>⌕</span><input value={libraryQuery} onChange={(event) => setLibraryQuery(event.target.value)} placeholder="搜索 Topic、中文或关键词" aria-label="搜索雅思Topic" /></label><button className={activeGroup === "favorites" ? "active" : ""} onClick={() => setActiveGroup(activeGroup === "favorites" ? "all" : "favorites")}>★ 我的收藏 {state.favoriteTopics.length}</button></div>
                <div className="library-layout">
                  <aside className="group-list"><button className={activeGroup === "all" ? "active" : ""} onClick={() => setActiveGroup("all")}><span>ALL</span><b>全部主题</b><em>72</em></button>{topicGroups.map((group) => <button key={group.id} className={activeGroup === group.id ? "active" : ""} onClick={() => setActiveGroup(group.id)}><span>{group.number}</span><b>{group.cn}</b><em>4</em></button>)}</aside>
                  <div className="topic-results">
                    <div className="result-head"><div><span>{activeGroup === "all" ? "全部素材" : activeGroup === "favorites" ? "我的收藏" : topicGroups.find((group) => group.id === activeGroup)?.cn}</span><h2>{filteredTopics.length} 个 Topic</h2></div><small>点击卡片查看完整题型</small></div>
                    {filteredTopics.length ? <div className="topic-grid">{filteredTopics.map((topic, index) => <article key={topic.id} className={state.completedTopics.includes(topic.id) ? "completed" : ""}><div className="topic-card-top"><span>{String(index + 1).padStart(2,"0")}</span><button onClick={() => toggleFavorite(topic.id)} aria-label={`收藏 ${topic.title}`}>{state.favoriteTopics.includes(topic.id) ? "★" : "☆"}</button></div><small>{topic.groupTitle}</small><h3>{topic.title}</h3><p>{topic.cn}</p><div>{topic.keywords.slice(0,2).map((keyword) => <i key={keyword}>{keyword}</i>)}</div><button className="open-topic" onClick={() => { setSelectedTopic(topic); setTopicTab("learn"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{state.completedTopics.includes(topic.id) ? "再次学习" : "进入学习"}<span>→</span></button></article>)}</div> : <div className="library-empty"><span>⌕</span><h3>没有找到相关Topic</h3><p>换一个关键词，或查看全部主题。</p><button onClick={() => { setLibraryQuery(""); setActiveGroup("all"); }}>查看全部</button></div>}
                  </div>
                </div>
              </>
            )}
          </section>
        )}

        {view === "vocabulary" && (
          <section className="study-page">
            <header className="study-head"><div><span className="eyebrow dark">VOCABULARY · 约 6 分钟</span><h1>在句子里记住单词</h1><p>先理解例句，再决定自己是否真的记住了。</p></div><div className="step-count">{wordIndex + 1}<span> / {vocabulary.length}</span></div></header>
            <div className={`word-card ${revealed ? "revealed" : ""}`}>
              <div className="word-top"><button className="sound-button" onClick={() => speak(currentWord.word)} aria-label="播放单词发音">▶</button><span>{state.knownWords.includes(currentWord.word) ? "✓ 已记住" : "今日词汇"}</span></div>
              <h2>{currentWord.word}</h2><p className="ipa">{currentWord.ipa}</p>
              <div className="example"><button onClick={() => speak(currentWord.example, .9)} aria-label="播放例句">▶</button><div><p>{currentWord.example}</p>{revealed && <span>{currentWord.cn}</span>}</div></div>
              {!revealed ? <button className="reveal-button" onClick={() => setRevealed(true)}>显示中文与用法</button> : <div className="meaning"><b>{currentWord.meaning}</b><p>{currentWord.note}</p></div>}
            </div>
            <div className="rating"><p>你能不看中文理解这个词吗？</p><div><button className="again" onClick={() => rateWord(false)}>还需复习</button><button className="known" onClick={() => rateWord(true)}>记住了 ✓</button></div></div>
            <div className="dots" aria-label="词汇进度">{vocabulary.map((word, index) => <button key={word.word} onClick={() => { setWordIndex(index); setRevealed(false); }} className={`${index === wordIndex ? "active" : ""} ${state.knownWords.includes(word.word) ? "known" : ""}`} aria-label={`查看 ${word.word}`} />)}</div>
          </section>
        )}

        {view === "listening" && (
          <section className="study-page wide">
            <header className="study-head"><div><span className="eyebrow dark">LISTEN & SHADOW · 约 14 分钟</span><h1>先听懂，再模仿节奏</h1><p>不要急着看文字。先闭上眼睛听两遍，再回答问题。</p></div><div className="accuracy"><small>今日正确率</small><b>{accuracy}%</b></div></header>
            <div className="listen-layout">
              <article className="listen-card">
                <span className="card-label">第一步 · 听力理解</span>
                <button className="listen-orb" onClick={() => speak(listening.line)}><i>▶</i><span>播放英语</span></button>
                <p className="listen-tip">可以反复播放；尽量不要逐字翻译。</p>
                <div className="question"><h3>{listening.question}</h3><div>{listening.options.map((option) => { const status = selectedAnswer ? option === listening.answer ? "correct" : option === selectedAnswer ? "wrong" : "" : ""; return <button key={option} className={status} onClick={() => submitListening(option)}>{option}</button>; })}</div></div>
                {selectedAnswer && <div className={`listen-feedback ${selectedAnswer === listening.answer ? "correct" : "wrong"}`}><b>{selectedAnswer === listening.answer ? "听对了！" : `正确答案：${listening.answer}`}</b><p>{listening.line}<span>{listening.cn}</span></p></div>}
                <button className="next-line" onClick={nextListening}>{selectedAnswer ? "下一段听力 →" : "换一段"}</button>
              </article>
              <article className="shadow-card">
                <span className="card-label">第二步 · 跟读模仿</span><h2>{listening.line}</h2><p>{listening.cn}</p>
                <div className="rhythm"><span>语音节奏</span><div>{listening.line.split(" ").map((word, index) => <i key={`${word}-${index}`} style={{ height: `${12 + ((index * 7) % 22)}px` }} />)}</div></div>
                <button className="play-slow" onClick={() => speak(listening.line, .76)}>▶ 慢速播放</button>
                <div className="repeats"><span>跟读完成后，点亮一次</span><div>{[1,2,3].map((count) => <button key={count} className={state.shadowCount >= count ? "done" : ""} onClick={addShadow}>{state.shadowCount >= count ? "✓" : count}</button>)}</div></div>
                {state.shadowCount >= 3 && <p className="complete-note">完成三遍跟读。试着脱离文字再说一次。</p>}
              </article>
            </div>
          </section>
        )}

        {view === "output" && (
          <section className="study-page wide">
            <header className="study-head"><div><span className="eyebrow dark">OUTPUT · 约 7 分钟</span><h1>用五句话表达今天</h1><p>简单、清楚、真实就够了。表达比完美更重要。</p></div><div className="step-count">{sentenceCount}<span> / 5 句</span></div></header>
            <div className="output-layout">
              <aside className="prompt-card"><span>今日主题</span><h2>How was your day?</h2><p>今天过得怎么样？</p><ul><li><b>Today I...</b><span>今天我……</span></li><li><b>I felt... because...</b><span>我感觉……因为……</span></li><li><b>One thing I noticed was...</b><span>我注意到的一件事是……</span></li><li><b>Tomorrow, I want to...</b><span>明天我想……</span></li></ul><button onClick={() => speak("Today I had a busy but meaningful day. I felt tired because I had a lot to do. One thing I noticed was that I could focus better in the morning. I learned five new English words. Tomorrow, I want to practice again.")}>▶ 听一段示范</button></aside>
              <div className="writing-card"><div className="writing-top"><span>MY ENGLISH JOURNAL</span><small>{draft.trim().split(/\s+/).filter(Boolean).length} words · {sentenceCount} sentences</small></div><textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={"Today I...\nI felt... because...\nOne thing I noticed was...\nI learned...\nTomorrow, I want to..."} aria-label="英语表达输入框" /><div className="writing-actions"><span>{sentenceCount >= 5 ? "✓ 已写满五句话" : `再写 ${Math.max(0, 5 - sentenceCount)} 句就完成了`}</span><button disabled={!draft.trim()} onClick={saveOutput}>保存今天的表达</button></div>{savedNotice && <div className="saved-notice">✓ 已保存到学习记录</div>}</div>
            </div>
            {state.journal.length > 0 && <section className="journal-history"><div className="section-title compact"><div><span>最近记录</span><h2>你的英语正在积累</h2></div></div>{state.journal.slice(0,3).map((entry) => <article key={entry.id}><time>{entry.date}</time><p>{entry.text}</p><button onClick={() => speak(entry.text)} aria-label="播放这篇表达">▶</button></article>)}</section>}
          </section>
        )}

        {view === "mistakes" && (
          <section className="study-page">
            <header className="study-head"><div><span className="eyebrow dark">REVIEW · 约 3 分钟</span><h1>把错误变成下一次的正确</h1><p>重新听一遍，理解答案，然后大声说出完整句子。</p></div><div className="step-count">{activeMistakes.length}<span> 待复习</span></div></header>
            {activeMistakes.length ? <div className="mistake-list">{activeMistakes.map((item, index) => <article key={item.id}><span className="mistake-no">{String(index + 1).padStart(2,"0")}</span><div><small>听力理解</small><h3>{item.prompt}</h3><p>你的答案：<del>{item.yours}</del></p><p>正确答案：<b>{item.answer}</b></p><button className="replay" onClick={() => speak(item.prompt)} aria-label="重听原句">▶ 重听原句</button></div><button className="reviewed-button" onClick={() => reviewMistake(item.id)}>我理解了 ✓</button></article>)}</div> : <div className="empty-state"><span>✓</span><h2>现在没有待复习的错误</h2><p>做错并不可怕。新的错题会自动出现在这里。</p><button onClick={finishEmptyReview}>{state.completed.includes("review") ? "今日复习已完成" : "完成今日复习"}</button></div>}
            {state.mistakes.some((item) => item.reviewed) && <div className="reviewed-summary">今天已经理解 {state.mistakes.filter((item) => item.reviewed).length} 个错误。</div>}
          </section>
        )}
      </section>
    </main>
  );
}
