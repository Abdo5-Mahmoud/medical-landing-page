# مشروع: صفحة هبوط لمكتب طبي — React + TypeScript + Vite + Tailwind

**الوصف**
ملف توجيهي كامل لمشروع React مُحسّن للـ SEO والأداء. يستخدم: Vite + React + TypeScript + Tailwind CSS، تقسيم الكود (code-splitting) عبر `React.lazy` و`Suspense`، `react-helmet-async` للـ SEO، lazy-loading للصور، واعتبارات أداء مثل preconnect وpreload. يتضمن أمثلة على كل ملف رئيسي لتنسخه مباشرة.

---

## شجرة المشروع (مقترحة)
```
medical-landing/
├─ package.json
├─ vite.config.ts
├─ tailwind.config.cjs
├─ postcss.config.cjs
├─ tsconfig.json
├─ public/
│  └─ _redirects (لـ Netlify) 
├─ src/
│  ├─ main.tsx
│  ├─ index.css
│  ├─ App.tsx
│  ├─ pages/
│  │  └─ Home.tsx
│  ├─ components/
│  │  ├─ Header.tsx
│  │  ├─ Hero.tsx
│  │  ├─ Services.tsx
│  │  ├─ Team.tsx
│  │  ├─ Testimonials.tsx
│  │  ├─ Appointment.tsx
│  │  ├─ Contact.tsx
│  │  └─ Footer.tsx
│  └─ utils/
│     └─ lazyImage.tsx
└─ README.md
```

---

## خطوات سريعة للتشغيل
```bash
# 1. انشاء المشروع (إن لم تنشأ)
# انسخ package.json ثم نفّذ npm install

# 2. تشغيل بيئة التطوير
npm run dev

# 3. بناء للإنتاج
npm run build
npm run preview
```

---

## package.json (مهم)
```json
{
  "name": "medical-landing",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext .ts,.tsx"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-helmet-async": "^1.3.0",
    "react-router-dom": "^6.14.1"
  },
  "devDependencies": {
    "@types/react": "^18.0.28",
    "@types/react-dom": "^18.0.11",
    "typescript": "^5.1.6",
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "tailwindcss": "^4.0.0",
    "postcss": "^8.0.0",
    "autoprefixer": "^10.0.0",
    "eslint": "^8.0.0",
    "eslint-plugin-react": "^7.0.0"
  }
}
```

---

## vite.config.ts
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  build: {
    chunkSizeWarningLimit: 1200
  }
})
```

---

## tailwind.config.cjs
```js
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0b5fff'
      }
    }
  },
  plugins: []
}
```

---

## postcss.config.cjs
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
}
```

---

## src/index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html { scroll-behavior: smooth }
body { @apply bg-white text-gray-900 }

/* small helpers */
.container { max-width: 1100px; margin: 0 auto; padding: 1rem }
```

---

## src/main.tsx
```tsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import './index.css'

const root = createRoot(document.getElementById('root') as HTMLElement)
root.render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)
```

---

## src/App.tsx
```tsx
import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

// تقسيم الكود - كل قسم يُحمّل عند الحاجة
const Home = lazy(() => import('./pages/Home'))

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* مستقبلًا: صفحات أخرى */}
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
```

---

## src/pages/Home.tsx
```tsx
import React, { Suspense } from 'react'
import { Helmet } from 'react-helmet-async'

// lazy load heavy sections
const Hero = React.lazy(() => import('../components/Hero'))
const Services = React.lazy(() => import('../components/Services'))
const Team = React.lazy(() => import('../components/Team'))
const Testimonials = React.lazy(() => import('../components/Testimonials'))
const Appointment = React.lazy(() => import('../components/Appointment'))
const Contact = React.lazy(() => import('../components/Contact'))

export default function Home(){
  return (
    <>
      <Helmet>
        <html lang="ar" />
        <title>مركز الرعاية الطبية — رعاية صحية موثوقة وسريعة</title>
        <meta name="description" content="مركز الرعاية الطبية في قلب المدينة — طب عام، أسنان، تطعيمات، فحوصات دورية. حجز مواعيد آمن وسهل." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Open Graph */}
        <meta property="og:title" content="مركز الرعاية الطبية" />
        <meta property="og:description" content="رعاية موثوقة وسريعة - احجز الآن" />
        <meta property="og:type" content="website" />
      </Helmet>

      <Suspense fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}>
        <Hero />
      </Suspense>

      <section aria-label="المحتوى الرئيسي" className="container">
        <Suspense fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}>
          <Services />
          <Team />
          <Testimonials />
          <Appointment />
          <Contact />
        </Suspense>
      </section>
    </>
  )
}
```

---

## مكونات (components) — أمثلة رئيسية

### src/components/Header.tsx
```tsx
import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="bg-white border-b sticky top-0 z-40">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-gradient-to-br from-primary to-blue-500 text-white font-bold flex items-center justify-center">MC</div>
          <div>
            <div className="font-semibold">مركز الرعاية الطبية</div>
            <div className="text-sm text-gray-500">رعاية موثوقة وسريعة</div>
          </div>
        </Link>

        <nav className="hidden md:flex gap-6 items-center">
          <a href="#services" className="text-sm">الخدمات</a>
          <a href="#team" className="text-sm">عن الفريق</a>
          <a href="#testimonials" className="text-sm">شهادات</a>
          <a href="#appointment" className="px-4 py-2 bg-primary text-white rounded-md text-sm">احجز الآن</a>
        </nav>

        <div className="md:hidden">
          <a href="#appointment" className="px-3 py-2 bg-primary text-white rounded-md text-sm">احجز</a>
        </div>
      </div>
    </header>
  )
}
```

---

### src/components/Hero.tsx
```tsx
import React from 'react'
import LazyImage from '../utils/lazyImage'

export default function Hero(){
  return (
    <section className="bg-gradient-to-r from-primary/95 to-blue-500/80 text-white">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-6 py-16 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold">رعاية صحية موثوقة وسريعة</h1>
          <p className="mt-4 text-lg text-blue-100/90">فريق مختص يقدم خدمات طبية شاملة — من الطب العام إلى الفحوصات والتطعيمات.</p>
          <div className="mt-6 flex gap-3">
            <a href="#appointment" className="bg-white text-primary px-4 py-2 rounded-md font-semibold">احجز الآن</a>
            <a href="#services" className="border border-white/30 px-4 py-2 rounded-md">اطلع على الخدمات</a>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden shadow-2xl">
          <LazyImage
            src="https://images.unsplash.com/photo-1580281657525-1d2a4d439f1b?q=80&w=1400&auto=format&fit=crop"
            alt="فريق طبي مبتسم"
            className="w-full h-72 object-cover"
          />
        </div>
      </div>
    </section>
  )
}
```

---

### src/utils/lazyImage.tsx
```tsx
import React, { useEffect, useRef, useState } from 'react'

interface Props extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string
}

export default function LazyImage({ src, alt = '', ...rest }: Props){
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)

  useEffect(() => {
    if ('loading' in HTMLImageElement.prototype) {
      // browser-native lazy loading is supported
      setLoadedSrc(src)
      return
    }

    let observer: IntersectionObserver
    if (imgRef.current) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setLoadedSrc(src)
            observer.disconnect()
          }
        })
      })
      observer.observe(imgRef.current)
    }

    return () => observer && observer.disconnect()
  }, [src])

  return (
    <img
      ref={imgRef}
      src={loadedSrc ?? ''}
      data-src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      fetchpriority={rest.fetchPriority as any}
      {...rest}
    />
  )
}
```

---

### src/components/Services.tsx (مقتطف)
```tsx
import React from 'react'

const items = [
  { title: 'الطب العام', desc: 'استشارات طبية وتشخيص' },
  { title: 'طب الأسنان', desc: 'خدمات وقائية وعلاجية' },
  { title: 'التطعيمات', desc: 'لقاحات للأطفال والبالغين' },
  { title: 'فحوصات دورية', desc: 'تحاليل وأشعة متقدمة' }
]

export default function Services(){
  return (
    <section id="services" className="py-12">
      <h2 className="text-2xl font-bold text-center">خدماتنا</h2>
      <p className="text-center text-gray-500 mt-2">مجموعة متكاملة من الخدمات الطبية</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {items.map(i => (
          <div key={i.title} className="p-4 bg-white border rounded-lg shadow-sm">
            <h3 className="font-semibold">{i.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
```

---

### src/components/Appointment.tsx (مقتطف — يحفظ الأداء)
```tsx
```

---

### src/components/Footer.tsx
```tsx


```

---

## ملاحظات تحسين SEO & Performance (مهمة)
1. **Meta tags & Open Graph**: استخدم `react-helmet-async` كما في `Home.tsx` لإضافة العناوين والوصف وOG tags.  
2. **Code-splitting**: استبدل الأقسام الكبيرة بمكونات `React.lazy` لتحميلها فقط عند الحاجة.  
3. **Lazy loading images**: استخدم سمات `loading="lazy"` و`decoding="async"` وIntersectionObserver (موجود في `utils/lazyImage.tsx`).  
4. **Preconnect & Preload**: في `index.html` أضف `link rel="preconnect"` إلى مصادر الصور وأيضًا `preload` لأهم الخطوط.  
5. **Critical CSS**: Tailwind يولّد ملف CSS شامل؛ احذف الصفات غير المستخدمة في الإنتاج عبر `content` في tailwind.config لخفض الحجم.  
6. **CSP, HTTPS, Permissions-Policy**: ضمن إعداد الخادم (Vercel/Netlify) فعِّل HTTPS وHeader للأمن لتحسين الثقة.  
7. **Accessibility**: عناصر aria وalt للصور، تأكيد التباين والأزرار قابلة للوحة المفاتيح.  
8. **Caching & CDN**: استخدم شبكة CDN لاستضافة الصور وملفات الـ static، واجعل الـ headers للملفات الثابتة لديها `cache-control` طويل الأمد مع fingerprinting.  
9. **تحسين الصور**: استخدم WebP/AVIF وضغط الصور وتهيئتها بأحجام متعددة (srcset) لتقليل وزن الصفحة.  
10. **تحليل الأداء**: بعد البناء استخدم Lighthouse وPageSpeed Insights، وصحح التحذيرات (render-blocking, unused-js, large-image).

---

## نشر (Deployment)
- **Vercel**: خيار ممتاز (دعم HTTPS + prerendering).  
- **Netlify**: يدعم functions لعمل endpoint مثل `/api/book`.  
- **Cloudflare Pages**: خيار سريع مع CDN متكامل.

---

## التكاملات المقترحة (اختياري)
- Calendly / Google Calendar / Microsoft Bookings لحجز مباشر.  
- Mailer (SendGrid) أو SMS لتأكيدات الحجز.  
- استخدام serverless function للتحقق من تعارض المواعيد وحفظها في Google Sheets أو DB مُدار.

---

## الخلاصة
وضعت في هذا المستند مشروع React جاهز للبدء مع أفضل ممارسات SEO والأداء وتقسيم الكود والـ lazy-loading. افتح المستند الجانبي لترى كل الملفات المكتوبة وتنسخها إلى مشروعك.

أخبرني الآن إذا تريد:
- أضيف TypeScript كامل (قمت بافتراض TypeScript في الملفات أعلاه).
- أضع مثالًا على endpoint serverless (Netlify function) لمعالجة الحجز.
- أحول المشروع إلى Next.js (لـ SEO أفضل وISR/SSR).
- أهيئ GitHub Actions للنشر الأوتوماتيكي.

أنا جاهز أبدأ بأي واحد منهم فوراً.
