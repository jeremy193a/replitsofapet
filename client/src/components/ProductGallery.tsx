import studioShot from "@assets/generated_images/Pet_sofa_studio_shot_1b2bb816.png";
import fabricDetail from "@assets/generated_images/Fabric_texture_close-up_a97f8123.png";
import catAction from "@assets/generated_images/Cat_using_pet_sofa_15125077.png";
import roomContext from "@assets/generated_images/Pet_sofa_in_room_fad3bdce.png";

const galleryImages = [
  { src: studioShot, alt: "Premium pet sofa - studio shot" },
  { src: fabricDetail, alt: "Soft fabric texture detail" },
  { src: catAction, alt: "Cat enjoying the pet sofa" },
  { src: roomContext, alt: "Pet sofa in modern living room" }
];

export default function ProductGallery() {
  return (
    <section className="py-16 md:py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-poppins text-3xl md:text-4xl font-semibold text-center mb-12">
          Designed with Care, Built to Last
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index} 
              className="rounded-2xl overflow-hidden hover-elevate"
              data-testid={`gallery-image-${index}`}
            >
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-64 md:h-80 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
