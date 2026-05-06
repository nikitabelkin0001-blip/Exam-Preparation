export default function HomePage() {
  return (
    <div className="grid grid-cols-5 gap-4">
      <div className="p-4 bg-contain bg-center bg-no-repeat bg-[url('../public/CardBackground.jpg')]">
        <p className="summerSale text-xs">SUMMER SALE</p>
        <p className="text-green-500 percentages text-2xl center mb-2 font-bold">75% off</p>
        <a className="text-green-500 border-3 border-white rounded-full bg-white">Shop Now &rarr;</a>
      </div>
    </div>
  );
}
