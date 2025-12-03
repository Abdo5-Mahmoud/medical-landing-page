import { Suspense } from "react";
import "./App.css";
import Footer from "./components/Footer";
import Home from "./pages/Home";
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <Suspense
          fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}
        >
          <Home />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
