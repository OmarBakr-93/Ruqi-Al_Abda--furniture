import about from "../assets/about.webp"

export default function About() {
    return (
        <section className="pt-4 bg-[#f1f1f1]" id="about">
      <div className="max-w-7xl mx-auto p-5 mt-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <img src={about} alt="ruqi-about" />
          <div className="about-content">
            <h2 className="mb-2.5 text-[#c7a17a] text-4xl"><span className="text-primary">رقي الأبداع</span> للأثاث المكتبي</h2>
            <p className="mb-2.5 text-[#333] text-lg">نصمم وننفذ حلول أثاث مكتبي عملية وأنيقة تعكس احترافية شركتك، بخامات عالية الجودة وإمكانية تنفيذ المقاسات الخاصة.</p>
            <div className="mt-8 mb-8">
              <h3 className="mb-4 text-[#c7a17a] text-4xl">لماذا تختار رقي الأبداع للأثاث المكتبي؟</h3>
              <p className="mb-2.5 text-[#333] text-lg">نجمع بين الجودة والتصميم العملي لنقدم أثاثًا مكتبيًا يدوم طويلاً ويناسب طبيعة عملك. </p>
            </div>
            <div className="mt-8 mb-8">
              <h3 className="text-[#c7a17a] text-4xl mb-4">خبرتنا في تصنيع الأثاث المكتبي</h3>
              <p className="mb-2.5 text-[#333] text-lg">في مؤسسة رقي الأبداع للأثاث المكتبي، نجمع بين الخبرة والحرفية لتصنيع أثاث مكتبي متين وعملي، مع إمكانية تنفيذ التصاميم بمقاسات خاصة تناسب مساحة عملك.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    )
}
