import React, { useMemo, useState } from "react";
import ArticleCard from "./ArticleCard";
import ArticleModal from "./ArticleModal";

const createReadTimeLabel = (content) => {
  const text = content
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .join(" ")
    .trim();
  const wordCount = text.length > 0 ? text.split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.round(wordCount / 220));
  return `${minutes} min czytania`;
};

const articles = [
  {
    id: "ai-visibility",
    title: "AI i cyfrowa widoczność jako nowe serce logistyki",
    description:
      "Dowiedz się, jak platformy sieciowe OneNetworks łączą partnerów łańcucha dostaw w czasie rzeczywistym i eliminują opóźnienia informacyjne.",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
    date: "2024-06-18",
    author: "Karolina Nowak",
    content: [
      "W erze szybkości i złożoności logistyki sieciowej, każdy brak informacji oznacza kosztowną zwłokę. Sztuczna inteligencja w OneNetworks przejmuje rolę nawigatora, analizując dane w czasie rzeczywistym i rekomendując najlepsze decyzje operacyjne.",
      "Platforma zapewnia pojedyncze źródło prawdy dla wszystkich partnerów w łańcuchu dostaw. Dzięki temu zespoły operacyjne widzą ten sam obraz sytuacji, niezależnie od systemów, które na co dzień wykorzystują.",
      "Dla operatorów logistycznych oznacza to możliwość precyzyjnego zarządzania zdolnościami transportowymi, dynamicznego planowania tras oraz natychmiastowego reagowania na zakłócenia.",
      "Przyszłość logistyki to inteligentne sieci współpracy, a OneNetworks staje się ich centralnym węzłem, łącząc ludzi, systemy i dane w jeden, spójny ekosystem.",
    ],
  },
  {
    id: "carbon-intelligence",
    title: "Carbon Intelligence: jak dane środowiskowe zmieniają decyzje",
    description:
      "Śledzenie emisji w czasie rzeczywistym staje się nowym standardem. Sprawdź, jak przedsiębiorstwa redukują ślad węglowy dzięki analityce OneNetworks.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
    date: "2024-05-09",
    author: "Marek Zieliński",
    content: [
      "Wyzwania klimatyczne nie są już daleką perspektywą – ich skutki odczuwamy w logistyce każdego dnia. Carbon Intelligence w OneNetworks agreguje dane środowiskowe w jednym miejscu, umożliwiając ich analizę i szybkie reagowanie.",
      "Zaawansowane modele predykcyjne pozwalają symulować wpływ decyzji transportowych na emisje CO₂. Firmy mogą planować alternatywne scenariusze i wybierać te, które równoważą koszt, czas i zrównoważenie.",
      "Dzięki transparentności danych partnerzy biznesowi budują zaufanie i mogą raportować postępy w zakresie ESG na poziomie całej sieci dostaw.",
    ],
  },
  {
    id: "last-mile",
    title: "Ostatnia mila w sieciach miejskich: integracja danych i usług",
    description:
      "Dowiedz się, w jaki sposób OneNetworks synchronizuje operatorów miejskich, flotę i magazyny mikro-fulfillment.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    date: "2024-04-24",
    author: "Anna Świątek",
    content: [
      "Ostatnia mila to obszar, w którym oczekiwania klientów spotykają się z realiami miejskiej infrastruktury. OneNetworks łączy dane z systemów flotowych, IoT oraz zamówień w jednym panelu kontrolnym.",
      "Kurrierzy mogą w czasie rzeczywistym optymalizować kolejność dostaw, a operatorzy monitorują obciążenie magazynów i punktów odbioru.",
      "Zintegrowana analiza danych pozwala przewidywać piki zamówień, rekomendować dodatkowe zasoby i informować klientów o statusie z dokładnością co do minuty.",
    ],
  },
];

const PortalView = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const articlesWithReadTime = useMemo(
    () =>
      articles.map((article) => ({
        ...article,
        readTimeLabel: createReadTimeLabel(article.content),
      })),
    []
  );

  const handleOpenArticle = (article) => {
    setSelectedArticle(article);
  };

  const handleCloseArticle = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-16 pt-12 text-slate-100">
        <header className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">OneNetworks Portal</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">
            Zintegrowana redakcja sieciowa
          </h1>
          <p className="mx-auto max-w-2xl text-base text-slate-300">
            Odkrywaj historie z łańcuchów dostaw, analizy danych w czasie rzeczywistym oraz transformację cyfrową partnerstw logistycznych.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articlesWithReadTime.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onSelect={handleOpenArticle}
            />
          ))}
        </section>
      </div>

      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          isOpen={Boolean(selectedArticle)}
          onClose={handleCloseArticle}
        />
      )}
    </div>
  );
};

export default PortalView;
