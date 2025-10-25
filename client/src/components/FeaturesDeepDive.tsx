import foamViz from "@assets/generated_images/Foam_layer_visualization_178bf962.png";
import washableCover from "@assets/generated_images/Removable_cover_demonstration_90af078f.png";
import sizeComparison from "@assets/generated_images/Size_comparison_chart_9a73950f.png";
import qualityDetail from "@assets/generated_images/Quality_stitching_detail_40a95525.png";

const features = [
  {
    title: "Orthopedic Foam Support",
    description: "Our premium memory foam technology provides optimal support for your pet's body, reducing pressure on joints and promoting healthy sleep. The multi-layer design ensures durability while maintaining comfort for years to come.",
    image: foamViz,
    imageAlt: "Orthopedic foam layer visualization",
    reverse: false
  },
  {
    title: "Machine-Washable Covers",
    description: "Life with pets can be messy, but cleaning doesn't have to be. Our removable covers zip off easily and are fully machine-washable. Keep your pet's favorite spot fresh, clean, and inviting with minimal effort.",
    image: washableCover,
    imageAlt: "Easy to remove washable cover",
    reverse: true
  },
  {
    title: "Available in Multiple Sizes",
    description: "Whether you have a tiny Chihuahua or a large Golden Retriever, we have the perfect size for your pet. Choose from Small, Medium, or Large to ensure your furry friend has plenty of room to stretch out and relax.",
    image: sizeComparison,
    imageAlt: "Size comparison guide",
    reverse: false
  },
  {
    title: "Premium Quality Construction",
    description: "We believe in making products that last. Double-stitched seams, reinforced corners, and premium materials ensure your investment stands up to daily use. Your pet deserves the best, and we deliver.",
    image: qualityDetail,
    imageAlt: "Quality stitching and construction detail",
    reverse: true
  }
];

export default function FeaturesDeepDive() {
  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto space-y-20">
        {features.map((feature, index) => (
          <div 
            key={index}
            className={`flex flex-col ${feature.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center`}
            data-testid={`feature-${index}`}
          >
            <div className="flex-1">
              <img 
                src={feature.image} 
                alt={feature.imageAlt}
                className="w-full rounded-2xl"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-poppins text-2xl md:text-3xl font-semibold mb-4">
                {feature.title}
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
