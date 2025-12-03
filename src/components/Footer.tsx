export default function Footer(){
  return (
    <footer className="bg-white border-t py-6">
      <div className="container text-sm text-gray-500 flex flex-col md:flex-row justify-between gap-2">
        <div>© {new Date().getFullYear()} مركز الرعاية الطبية — جميع الحقوق محفوظة</div>
        <div className="flex gap-4">
          <a href="/privacy">سياسة الخصوصية</a>
          <a href="/terms">الشروط</a>
        </div>
      </div>
    </footer>
  )
}