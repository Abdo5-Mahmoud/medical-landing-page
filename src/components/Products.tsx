import LazyImage from "../utils/lazyImage";
import Img1 from "../assets/img1.webp";
import Img2 from "../assets/img2.webp";
import Img3 from "../assets/img3.webp";
import Img4 from "../assets/img3.webp";
type Product = {
  id: string;
  title: string;
  desc: string;
  price?: string;
  img: string;
};

const PRODUCTS: Product[] = [
  {
    id: "bp-100",
    title: "جهاز قياس ضغط كهربائي - رقمي",
    desc: "دقة عالية، شاشة LCD، مناسب للعيادات.",
    price: "سعر يبدأ من 1,200 ج.م",
    img: Img1,
  },
  {
    id: "vent-200",
    title: "جهاز تنفّس (Ventilator) محمول",
    desc: "تصميم محمول مع إعدادات متعددة ودعم فني.",
    price: "اتصل للحصول على عرض",
    img: Img2,
  },
  {
    id: "lab-centrifuge",
    title: "مركزيفيوه للاستخدام المختبري",
    desc: "سرعات قابلة للتعديل، أمان عالي، مناسب للمختبرات.",
    price: "سعر حسب المواصفات",
    img: Img3,
  },
  {
    id: "oximeter-01",
    title: "أكسيميتر مؤشر تأكسج الدم",
    desc: "سهل الاستخدام وموثوق للعيادات والمرضى في المنزل.",
    price: "250 ج.م",
    img: Img4,
  },
];

export default function Products() {
  return (
    <section id="products" className="py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">منتجاتنا</h2>
          <p className="text-gray-500 mt-2">
            معدات طبية موثوقة ومضمونة للمؤسسات الصحية.
          </p>
        </div>
        <a href="#order" className="px-4 py-2 bg-primary text-white rounded">
          اطلب عرض سعر شامل
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((p) => (
          <article
            key={p.id}
            className="bg-white border rounded-lg p-4 shadow-sm flex flex-col"
          >
            <div className="w-full h-40 overflow-hidden rounded">
              <LazyImage
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="mt-3 font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-500 mt-1 flex-1">{p.desc}</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm font-medium text-gray-800">{p.price}</div>
              <a
                href="#order"
                className="text-sm px-3 py-1 border rounded hover:shadow"
              >
                اطلب عرض
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
