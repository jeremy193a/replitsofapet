import { Heart, Sparkles, Ruler } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Premium Comfort",
    description: "Orthopedic memory foam provides superior support for your pet's joints and muscles, ensuring restful sleep."
  },
  {
    icon: Sparkles,
    title: "Easy to Clean",
    description: "Machine-washable removable covers make maintenance a breeze. Keep your pet's bed fresh and hygienic."
  },
  {
    icon: Ruler,
    title: "Perfect Size Options",
    description: "Available in Small, Medium, and Large sizes to accommodate pets of all breeds and sizes comfortably."
  }
];

export default function ValueProposition() {
  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="text-center"
              data-testid={`benefit-${index}`}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-primary/10">
                <benefit.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-poppins text-xl md:text-2xl font-semibold mb-3">
                {benefit.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
