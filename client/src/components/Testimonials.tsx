import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import frenchBulldog from "@assets/generated_images/French_Bulldog_portrait_b8232593.png";
import persianCat from "@assets/generated_images/Persian_cat_portrait_6ceed2d9.png";
import corgi from "@assets/generated_images/Corgi_portrait_6e9b78f0.png";

const testimonials = [
  {
    petImage: frenchBulldog,
    petName: "Max",
    petBreed: "French Bulldog",
    ownerName: "Sarah Johnson",
    quote: "Max absolutely loves his new sofa! He used to struggle with joint pain, but since we got this orthopedic bed, he's been sleeping better than ever."
  },
  {
    petImage: persianCat,
    petName: "Luna",
    petBreed: "Persian Cat",
    ownerName: "Michael Chen",
    quote: "The quality is outstanding. Luna is very picky about where she sleeps, but she took to this sofa immediately. The washable cover is a game-changer!"
  },
  {
    petImage: corgi,
    petName: "Buddy",
    petBreed: "Corgi",
    ownerName: "Emily Rodriguez",
    quote: "Best purchase we've made for Buddy. The medium size is perfect for him, and it looks great in our living room. Highly recommend!"
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-poppins text-3xl md:text-4xl font-semibold text-center mb-4">
          Happy Pets, Happy Owners
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Don't just take our word for it. Here's what pet owners are saying about their experience.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="border-2 border-card-border rounded-xl p-6 hover-elevate"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={testimonial.petImage} alt={testimonial.petName} />
                  <AvatarFallback>{testimonial.petName[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold" data-testid={`pet-name-${index}`}>
                    {testimonial.petName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.petBreed}
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <p className="text-sm font-medium">
                — {testimonial.ownerName}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
