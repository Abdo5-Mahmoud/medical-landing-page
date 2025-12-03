import personImg from "../assets/personavif.avif";
import LazyImage from "../utils/lazyImage";

const SUPPLIERS = [
  {
    name: "Global Med Supplies",
    desc: "مورد رئيسي لمعدات المستشفيات",
    img: personImg,
  },
  {
    name: "PharmaTech",
    desc: "معدات مختبرية وتوريدات صيدلية",
    img: personImg,
  },
  {
    name: "CarePlus",
    desc: "أجهزة تنفس ومستلزمات رعاية حرجة",
    img: personImg,
  },
];

export default function Suppliers() {
  return (
    <section id="suppliers" className="py-12 bg-gray-50">
      <div>
        <h3 className="text-2xl font-bold text-center">شركاؤنا والموردون</h3>
        <p className="text-center text-gray-500 mt-2">
          نتعاون مع أفضل المصنعين لضمان جودة المنتجات وخدمة ما بعد البيع.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {SUPPLIERS.map((s) => (
          <div
            key={s.name}
            className="bg-white border rounded-lg p-4 flex items-center gap-4"
          >
            <LazyImage
              src={s.img}
              alt={s.name}
              className="w-16 h-16 rounded object-cover"
            />
            <div>
              <div className="font-semibold">{s.name}</div>
              <div className="text-sm text-gray-500">{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
