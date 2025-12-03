export default function Contact() {
  return (
    <section id="contact" className="py-12">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div>
          <h4 className="text-xl font-bold">تواصل معنا للمبيعات والدعم</h4>
          <p className="text-gray-600 mt-2">
            فريق المبيعات:{" "}
            <a href="tel:+201234567890" className="text-primary">
              +20 123 456 7890
            </a>
          </p>
          <p className="text-gray-600 mt-1">
            البريد:{" "}
            <a
              href="mailto:sales@medicalstore.example"
              className="text-primary"
            >
              sales@medicalstore.example
            </a>
          </p>

          <div className="mt-4 flex gap-3">
            <a href="#" className="px-3 py-2 border rounded">
              تحميل الكتالوج (PDF)
            </a>
            <a href="#" className="px-3 py-2 border rounded">
              شروط البيع بالجملة
            </a>
          </div>

          <p className="text-sm text-gray-500 mt-4">
            مواعيد العمل: 9 ص - 6 م · شحن وتوصيل لكل المدن
          </p>
        </div>

        <div>
          <div className="map w-full h-64 border rounded overflow-hidden">
            {/* <iframe
              id="location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d..."
              className="w-full h-full border-none"
              // style={{ width: "100%", height: "100%", border: 0 }}
              loading="lazy"
              title="موقع الشركة"
              referrerPolicy="no-referrer-when-downgrade"
            /> */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110502.61185084385!2d31.340866204835024!3d30.059611342983867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fa60b21beeb%3A0x79dfb296e8423bba!2z2KfZhNmC2KfZh9ix2KnYjCDZhdit2KfZgdi42Kkg2KfZhNmC2KfZh9ix2KnigKw!5e0!3m2!1sar!2seg!4v1764784234670!5m2!1sar!2seg"
              className="w-full h-full border-none"
              width="600"
              height="450"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
