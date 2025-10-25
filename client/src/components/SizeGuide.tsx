const sizeData = [
  {
    size: "Small",
    dimensions: '24" × 18" × 6"',
    weight: "Up to 15 lbs",
    ideal: "Chihuahuas, Yorkies, Toy Poodles"
  },
  {
    size: "Medium",
    dimensions: '32" × 24" × 7"',
    weight: "15-40 lbs",
    ideal: "Beagles, Corgis, Bulldogs, Cats"
  },
  {
    size: "Large",
    dimensions: '42" × 32" × 8"',
    weight: "40-80 lbs",
    ideal: "Golden Retrievers, Labs, German Shepherds"
  }
];

export default function SizeGuide() {
  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-poppins text-3xl md:text-4xl font-semibold text-center mb-4">
          Find the Perfect Size
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Choose the right size for your pet's comfort. When in doubt, size up!
        </p>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse" data-testid="size-guide-table">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left p-4 font-poppins font-semibold">Size</th>
                <th className="text-left p-4 font-poppins font-semibold">Dimensions</th>
                <th className="text-left p-4 font-poppins font-semibold">Weight Range</th>
                <th className="text-left p-4 font-poppins font-semibold">Ideal For</th>
              </tr>
            </thead>
            <tbody>
              {sizeData.map((row, index) => (
                <tr 
                  key={index} 
                  className="border-b border-border hover-elevate"
                  data-testid={`size-row-${index}`}
                >
                  <td className="p-4 font-semibold">{row.size}</td>
                  <td className="p-4 text-muted-foreground">{row.dimensions}</td>
                  <td className="p-4 text-muted-foreground">{row.weight}</td>
                  <td className="p-4 text-muted-foreground">{row.ideal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-8 p-6 bg-accent rounded-xl">
          <p className="text-sm">
            <strong>Pro Tip:</strong> Measure your pet from nose to tail while they're lying down, then add 6-8 inches for extra comfort. If your pet is between sizes, we recommend sizing up.
          </p>
        </div>
      </div>
    </section>
  );
}
