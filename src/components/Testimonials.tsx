import personImg from "../assets/personavif.avif";
const TESTS = [
  {
    name: "مستشفى النور",
    text: "تعامل احترافي وتسليم سريع — جودة ممتازة في الأجهزة.",
    img: personImg,
  },
  {
    name: "صيدلية الشفاء",
    text: "أسعار تنافسية ودعم فني سريع عند الحاجة.",
    img: personImg,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12">
      <h3 className="text-2xl font-bold text-center">آراء العملاء</h3>
      <p className="text-center text-gray-500 mt-2">
        تجارب مؤسسات صحية وثبتت الجودة على أرض الواقع.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {TESTS.map((t) => (
          <blockquote key={t.name} className="bg-white border rounded-lg p-4">
            <p className="text-gray-700">“{t.text}”</p>
            <div className="mt-3 flex items-center gap-3">
              <img
                src={t.img}
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-sm text-gray-500">{t.name} — مؤسسة صحية</div>
            </div>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
