import { catalog } from "@/lib/catalog";

export async function POST(req: Request) {
  const { question } = await req.json();

  if (!question) {
    return Response.json({ error: "Question manquante" }, { status: 400 });
  }

  // 1. Chercher un budget dans la question, par exemple 150000
  const numbers = question.replace(/\s/g, "").match(/\d{4,}/g);
  const budget = numbers ? Math.max(...numbers.map(Number)) : null;

  // 2. Noter chaque produit selon les mots de la question
  const words = question
    .toLowerCase()
    .split(/[^a-zàâäéèêëîïôöùûüç0-9]+/)
    .filter((w: string) => w.length > 3);

  const scored = catalog.map((product) => {
    const text = (
      product.name +
      " " +
      product.category +
      " " +
      product.description
    ).toLowerCase();
    let score = 0;
    for (const word of words) {
      score += text.split(word).length - 1;
    }
    return { product, score };
  });

  // 3. Détecter la catégorie demandée
  const q = question.toLowerCase();
  const wantedCategory = q.includes("téléphone") || q.includes("telephone") || q.includes("smartphone")
    ? "Téléphone"
    : q.includes("ordinateur") || q.includes("laptop") || q.includes("pc")
      ? "Ordinateur"
      : null;

  // 4. Garder les produits en stock, dans le budget si budget donné
  let candidates = scored
    .filter((item) => !wantedCategory || item.product.category === wantedCategory)
    .filter((item) => item.product.stock > 0)
    .filter((item) => !budget || item.product.price <= budget)
    .sort((a, b) => b.score - a.score || a.product.price - b.product.price)
    .slice(0, 5);

  // 4. Si le budget est trop bas, proposer les moins chers au-dessus
  let overBudget = false;
  if (candidates.length === 0 && budget) {
    overBudget = true;
    candidates = scored
      .filter((item) => !wantedCategory || item.product.category === wantedCategory)
      .filter((item) => item.product.stock > 0)
      .sort((a, b) => a.product.price - b.product.price)
      .slice(0, 3);
  }

  console.log(
    `Question: ${question} | budget: ${budget ?? "aucun"} | produits: ${candidates.map((c) => c.product.name.trim() + "(" + c.score + ")").join(", ")}`
  );

  const context = candidates
    .map(
      (item) =>
        `- ${item.product.name.trim()} | ${item.product.category} | ${item.product.price} FCFA | stock: ${item.product.stock} | ${item.product.description}`
    )
    .join("\n");

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        max_completion_tokens: 600,
        messages: [
          {
            role: "system",
            content:
              "Tu es le vendeur IA de NovaShop, une boutique au Bénin. Recommande uniquement les produits de la liste fournie, avec leur prix exact en FCFA. N'invente jamais un produit, un prix ou une caractéristique. Si le budget du client est trop bas pour la liste, dis-le honnêtement et propose le produit le moins cher comme alternative. Explique brièvement pourquoi chaque produit convient au besoin. Réponds en français, comme un bon vendeur, sans forcer.",
          },
          {
            role: "user",
            content: `Produits disponibles ${overBudget ? "(au-dessus du budget du client)" : ""} :\n${context}\n\nDemande du client : ${question}`,
          },
        ],
      }),
    }
  );

  if (!response.ok) {
    console.error("Groq:", response.status, await response.text());
    return Response.json({ error: "Erreur IA" }, { status: 500 });
  }

  const data = await response.json();
  return Response.json({
    answer: data.choices[0].message.content,
    sources: candidates.map((item) => item.product.name.trim()),
  });
}
