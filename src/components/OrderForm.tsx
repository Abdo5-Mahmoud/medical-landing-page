import React, { useState } from "react";

export default function OrderForm() {
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");

    try {
      // TODO: استبدل endpoint فعلياً (Netlify/Vercel function أو API)
      await fetch("/api/order", { method: "POST", body: form });
      setStatus("success");
      e.currentTarget.reset();
    } catch (err) {
      console.log(err);

      setStatus("error");
    }
  }

  return (
    <section id="order" className="py-12 bg-blue-50">
      <div className="max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold text-center">
          اطلب عرض سعر / استفسار تجاري
        </h3>
        <p className="text-center text-gray-600 mt-2">
          املأ النموذج أدناه وسنتواصل معك خلال 24 ساعة عمل.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 bg-white p-4 rounded shadow"
        >
          <label htmlFor="company" className="hidden"></label>
          <input
            id="company"
            name="company"
            placeholder="اسم المنشأة (عيادة/صيدلية)"
            required
            className="p-2 border rounded"
            autoComplete="true"
          />
          <label htmlFor="contactName" className="hidden"></label>
          <input
            id="contactName"
            name="contactName"
            placeholder="اسم المسؤول"
            required
            className="p-2 border rounded"
            autoComplete="true"
          />
          <label htmlFor="email" className="hidden"></label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="البريد الإلكتروني"
            required
            className="p-2 border rounded"
            autoComplete="true"
          />
          <label htmlFor="phone" className="hidden"></label>
          <input
            id="phone"
            name="phone"
            placeholder="رقم الهاتف"
            required
            className="p-2 border rounded"
            autoComplete="true"
          />
          <textarea
            id="details"
            name="details"
            placeholder="تفاصيل الطلب (كمية، موديلات، موعد التسليم)"
            className="md:col-span-2 p-2 border rounded"
            rows={4}
            autoComplete="true"
          />
          <div className="md:col-span-2 text-right">
            <button className="px-4 py-2 bg-primary text-white rounded">
              أرسل الطلب
            </button>
            {status === "sending" && (
              <span className="mr-3 text-sm text-blue-600">
                جارٍ الإرسال...
              </span>
            )}
            {status === "success" && (
              <span className="mr-3 text-sm text-green-600">
                تم استلام الطلب — سنتواصل قريباً.
              </span>
            )}
            {status === "error" && (
              <span className="mr-3 text-sm text-red-600">
                حدث خطأ، حاول لاحقًا.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
