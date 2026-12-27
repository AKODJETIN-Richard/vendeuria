"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Message = {
  role: "client" | "assistant";
  text: string;
  sources?: string[];
};

const suggestions = [
  "Je cherche un téléphone pour les photos, maximum 150000 FCFA",
  "Un ordinateur pour étudiant, budget 250000 FCFA",
  "Vous avez un ventilateur rechargeable ?",
  "Je veux un téléphone à 50000 FCFA maximum",
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Bonjour et bienvenue chez **NovaShop**. Dites-moi ce que vous cherchez et votre budget, je vous recommande les produits disponibles en stock.",
    },
  ]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  async function ask(text: string) {
    const q = text.trim();
    if (!q || loading) return;

    setMessages((prev) => [...prev, { role: "client", text: q }]);
    setQuestion("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q }),
    });
    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: data.answer ?? data.error ?? "Erreur inconnue",
        sources: data.sources ?? [],
      },
    ]);
    setLoading(false);
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col p-6">
      <h1 className="text-3xl font-bold">VendeurIA</h1>
      <p className="mt-1 text-gray-600">
        Assistant de vente NovaShop. Il recommande uniquement les produits du
        catalogue, en stock, dans votre budget.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => ask(s)}
            className="rounded-full border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-6 flex-1 space-y-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.role === "client"
                ? "ml-auto w-fit max-w-[85%] rounded-2xl bg-black px-4 py-3 text-white"
                : "mr-auto w-fit max-w-[85%] rounded-2xl bg-gray-100 px-4 py-3"
            }
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.text}</ReactMarkdown>
            {m.sources && m.sources.length > 0 && (
              <p className="mt-2 text-xs text-gray-500">
                Produits considérés : {m.sources.join(", ")}
              </p>
            )}
          </div>
        ))}
        {loading && <p className="text-gray-500">Le vendeur réfléchit...</p>}
      </div>

      <form
        className="mt-6 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          ask(question);
        }}
      >
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Que cherchez-vous ? Quel budget ?"
          className="flex-1 rounded-xl border border-gray-300 px-4 py-3"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-black px-5 py-3 font-semibold text-white disabled:opacity-50"
        >
          Envoyer
        </button>
      </form>
    </main>
  );
}
