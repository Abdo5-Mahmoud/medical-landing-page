import React, { Suspense } from "react";
import { Helmet } from "react-helmet-async";

const Hero = React.lazy(() => import("../components/Hero"));
const Products = React.lazy(() => import("../components/Products"));
const Suppliers = React.lazy(() => import("../components/Suppliers"));
const Testimonials = React.lazy(() => import("../components/Testimonials"));
const OrderForm = React.lazy(() => import("../components/OrderForm"));
const Contact = React.lazy(() => import("../components/Contact"));

export default function Home() {
  return (
    <>
      <Helmet>
        <html lang="ar" />
        <title>متجر الأجهزة الطبية — معدات للعيادات والصيدليات</title>
        <meta
          name="description"
          content="نوفّر أجهزة ومستلزمات طبية بجودة عالية وبأسعار تنافسية للمستشفيات، العيادات، والصيدليات. اطلب عرض سعر بالجملة الآن."
        />
        <meta property="og:title" content="متجر الأجهزة الطبية" />
        <meta
          property="og:description"
          content="معدات طبية، صيانة، ضمان، وخدمات ما بعد البيع."
        />
      </Helmet>
      <div className="max-w-6xl mx-auto px-4">
        <Suspense
          fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}
        >
          <Hero />
        </Suspense>

        <section aria-label="المحتوى الرئيسي" className="container">
          <Suspense
            fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}
          >
            <Products />
            <Suppliers />
            <Testimonials />
            <OrderForm />
            <Contact />
          </Suspense>
        </section>
      </div>
    </>
  );
}
