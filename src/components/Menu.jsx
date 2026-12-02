import product_1 from "../assets/partion-product.webp"
import product_2 from "../assets/chair-product.webp"
import product_3 from "../assets/chair-skin.webp"
import product_4 from "../assets/desk.webp"
import product_5 from "../assets/dimond-desk.png"
import product_6 from "../assets/disk-modern.webp"
import product_7 from "../assets/metal-desk.webp"
import product_8 from "../assets/wall-desk.webp"


export default function Menu() {
    return (
        <section id="menu">
        <div className="pt-24 pb-24 max-w-312.5 m-auto bg-[#fbfbfb]">
            <div className="max-w-312.5 m-auto">
                <div className="text-center">
                <span className="text-[#c7a17a]">المنتجات</span>
                <h2 className="text-4xl items-center">الأكثر مبيعا</h2>
                </div>
            <div className="sm:grid grid-cols-1 md:grid grid-cols-2 gap-20 mt-8 text-center">
                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                        <img src={product_1} alt="partion" className="w-37.5 ml-2.5"  />
                            <div className="ml-5 flex flex-col justify-around items-center">
                                <h3 className="mb-3.75 text-[20px]">برتيشن 6 خلية</h3>
                                <p className="leading-[1.6] text-[15px]">برتيشن مكاتب من خشب ملامين مكون من 6 خلايا عمل بارتفاع 240 سم، بفواصل خصوصية وهيكل معدني قوي. مناسب للشركات والمكاتب الإدارية ومساحات العمل المشتركة.</p>
                            </div>
                    </div>

                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                        <img src={product_2} alt="chair" className="w-37.5 ml-2.5" />
                        <div className="ml-5 flex flex-col justify-around items-center">
                                    <h3 className="mb-3.75 text-[20px]">كرسي 909 بهيدريست</h3>
                                    <p className="leading-[1.6] text-[15px]">كرسي 909 بهيدريست كرسي مدير شبك بتصميم إرجونومي عصري، بظهر عالٍ من الشبك المسامي ومسند رأس قابل للتعديل ومقعد مبطن بفوم عالي الكثافة ومساند ذراعين ثابتة، مع قاعدة كروم بخمس أرجل وعجلات صامتة وعمود رفع لضبط الارتفاع. مناسب للمكاتب والشركات والمكاتب المنزلية.</p>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                    <img src={product_3} alt="chair-skin" className="w-37.5 ml-2.5"  />
                    <div className="ml-5 flex flex-col justify-around items-center">
                        <h3 className="mb-3.75 text-[20px]">كرسي حوض جلد فاخر</h3>
                        <p className="leading-[1.6] text-[15px]">كرسي حوض جلد فاخر بتصميم تنفيذي أنيق، جلد PU عالي الجودة، قاعدة ألمنيوم كروم، رفع وخفض هيدروليك، مناسب للمكاتب التنفيذية والشركات وغرف الاجتماعات.</p>
                    </div>
                    
                    </div>

                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                    <img src={product_4} alt="desk" className="w-37.5 ml-2.5"  />
                    <div className="ml-5 flex flex-col justify-around items-center">
                        <h3 className="mb-3.75 text-[20px]">مكتب 2 متر مودرن</h3>
                        <p className="leading-[1.6] text-[15px]">مكتب مدير مودرن بطول 200 سم من خشب الملامين، بتصميم مستقيم مع سايد جانبي يضم وحدة أدراج وخزنة بدلفتين، ومخرج أسلاك مدمج. مناسب للمكاتب التنفيذية والإدارية.</p>
                    </div>
                    
                    </div>
                    
                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                <img src={product_5} alt="dimond-desk" className="w-37.5 ml-2.5"  />
                <div className="ml-5 flex flex-col justify-around items-center">
                    <h3 className="mb-3.75 text-[20px]">مكتب دايموند ١٢٠ سم</h3>
                    <p className="leading-[1.6] text-[15px]">مكتب موظفين 120 سم بثلاثة أدراج وقفل بالدرج العلوي، بلون بني ورمادي وواجهة هندسية بتصميم دايموند.</p>
                </div>
                </div>

                <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                <img src={product_6} alt="modern-desk" className="w-37.5 ml-2.5"  />
                <div className="ml-5 flex flex-col justify-around items-center">
                    <h3 className="mb-3.75 text-[20px]">مكتب مدير مودرن </h3>
                    <p className="leading-[1.6] text-[15px]">مكتب مدير مودرن مستقيم بطول 160 سم من خشب ملامين، بوحدتين تخزين جانبيتين (3 أدراج + دلفة واحدة) ويأتي مع ترابيزة ضيافة مطابقة للتصميم.</p>
                </div>
                </div>

                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                        <img src={product_7} alt="steel-desk" className="w-37.5 ml-2.5"  />
                        <div className="ml-5 flex flex-col justify-around items-center">
                            <h3 className="mb-3.75 text-[20px]">مكتب معدني بأرفف</h3>
                            <p className="leading-[1.6] text-[15px]">مكتب معدني عصري بسطح خشب ميلامين فاخر وهيكل صلب أسود مطلي بالباودر، مزود برف تخزين سفلي مزدوج. متوفر بـ5 مقاسات من 100 إلى 180 سم.</p>
                        </div>
                    
                    </div>
                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                    <img src={product_8} alt="wall-desk" className="w-37.5 ml-2.5"  />
                    <div className="ml-5 flex flex-col justify-around items-center">
                        <h3 className="mb-3.75 text-[20px]">وحدة مكتب حائط خشب إسباني</h3>
                        <p className="leading-[1.6] text-[15px]">وحدة عمل حائطية (Wall Mounted) لشخص واحد، مصنوعة من خشب إسباني عالي الجودة بمقاس 100 × 60 سم. تصميم مودرن أنيق يوفر مساحة كبيرة على الأرض ومثالي للمساحات الصغيرة والمكاتب المنزلية والشركات.</p>
                    </div>
                    </div>
                </div>
            </div>
        </div>
        </section>
    )
}
