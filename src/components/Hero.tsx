import LazyImage from "../utils/lazyImage";
import LogoImg from "../assets/logo.jpg";
export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary/95 to-blue-500/80 text-white px-4">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-6 py-16 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold">
            أجهزة ومستلزمات طبية بجودة مضمونة للعيادات والصيدليات
          </h1>
          <p className="mt-4 text-lg text-blue-100/90">
            نوفّر أجهزة قياس الضغط، أجهرة التنفس، معدات مختبرية، ومستلزمات
            استهلاكية بأسعار تنافسية وخدمة ما بعد البيع.
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href="#order"
              className="bg-white text-primary px-4 py-2 rounded-md font-semibold"
            >
              اطلب عرض سعر
            </a>
            <a
              href="#products"
              className="border border-white/30 px-4 py-2 rounded-md"
            >
              عرض المنتجات
            </a>
          </div>

          <ul className="mt-6 text-sm text-blue-100/90 space-y-2">
            <li>✔ جملة ومفرق</li>
            <li>✔ ضمان وصيانة محلية</li>
            <li>✔ شحن سريع وقطع غيار متوفرة</li>
          </ul>
        </div>

        <div className="rounded-lg overflow-hidden shadow-2xl">
          <LazyImage
            src={LogoImg}
            alt="معدات طبية في عرض"
            className="h-75 w-full object-cover "
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
