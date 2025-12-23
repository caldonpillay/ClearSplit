import { useState } from "react";
import Header from "@/components/Header";
import SplitTypeCard from "@/components/SplitTypeCard";
import RestaurantSplitter from "@/components/RestaurantSplitter";
import ExpenseSplitter from "@/components/ExpenseSplitter";
import { UtensilsCrossed, Home, Zap, Plane } from "lucide-react";

type SplitType = "restaurant" | "utilities" | "holiday" | null;

const Index = () => {
  const [selectedType, setSelectedType] = useState<SplitType>(null);

  const splitTypes = [
    {
      id: "restaurant" as const,
      icon: UtensilsCrossed,
      title: "Restaurant Bill",
      description: "Split your meal with tip calculator",
    },
    {
      id: "utilities" as const,
      icon: Zap,
      title: "Utilities & Bills",
      description: "Split electricity, water, internet bills",
    },
    {
      id: "holiday" as const,
      icon: Plane,
      title: "Holiday Expenses",
      description: "Track and split vacation costs",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-2xl mx-auto px-4 pb-12">
        <section className="text-center mb-8 animate-fade-up" style={{ animationDelay: "100ms" }}>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Split bills fairly & easily
          </h2>
          <p className="text-muted-foreground">
            Choose what you want to split and we'll handle the math
          </p>
        </section>

        <section className="grid gap-3 mb-8">
          {splitTypes.map((type, index) => (
            <SplitTypeCard
              key={type.id}
              icon={type.icon}
              title={type.title}
              description={type.description}
              isActive={selectedType === type.id}
              onClick={() => setSelectedType(type.id)}
              delay={150 + index * 50}
            />
          ))}
        </section>

        {selectedType === "restaurant" && <RestaurantSplitter />}
        {(selectedType === "utilities" || selectedType === "holiday") && (
          <ExpenseSplitter />
        )}

        {!selectedType && (
          <section className="text-center py-12 animate-fade-up" style={{ animationDelay: "350ms" }}>
            <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
              <Home className="w-10 h-10 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">
              Select a category above to start splitting
            </p>
          </section>
        )}
      </main>
    </div>
  );
};

export default Index;
