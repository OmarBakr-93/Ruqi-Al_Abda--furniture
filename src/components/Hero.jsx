import hero from "../assets/roqi-logo.jpg"


export default function Hero() {
    return (
    <section className="pt-4 bg-[#f1f1f1]" id="hero">
        <div className="max-w-7xl mx-auto p-5 mt-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                  <img src={hero} alt="coffee-home" className="w-full block h-screen"/>
                  <div className="">
                    <h3 className="font-bold text-4xl text-[#c7a17a]">اثاث مكتبي احترافي</h3>
                    <h1 className="text-[80px] mt-5 mb-5 loading-5 text-[#333]">مزيج بين الراحة
      والتصاميم العصرية</h1>
                    <p className="text-xl loading-[3px]">الجودة والدقة من اهم اولويات الحلو جروب التي نضمن توافرها لعملائنا على أعلى مستوى بتصميمات عصرية ولهذا السبب نعد من أهم صناع الأثاث المكتبي في المملكة لأننا نسعى لتقديم افضل اثاث مكتبي بأعلى جودة ليتلاْم مع روح مكتبك ويطغى عليه لمساتك الخاصة لتوفير بيئة عمل لا مثيل لها.</p>
                    <a href="#" className="bg-[#c7a17a] text-center inline-block mt-8 text-white pt-3.75 pb-3.75 pr-6.25 pl-6.25 rounded-4xl hover:transition-all hover:bg-[#333] ">اكتشف المزيد</a>
                  </div>
            </div>
        </div>
    </section> 
    )
}
