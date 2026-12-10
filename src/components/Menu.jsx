import product_1 from "../assets/classic-disk.jpg"
import product_2 from "../assets/wood-disk-2.jpg"
import product_3 from "../assets/white-disk.jpg"
import product_4 from "../assets/wood-disk.jpg"
import product_5 from "../assets/classic-chair-2.jpg"
import product_6 from "../assets/clasic-chair.jpg"
import product_7 from "../assets/black-chair-2.jpg"
import product_8 from "../assets/black-chair.jpg"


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
                        <img src={product_1} alt="classic-disk" className="w-37.5 ml-2.5"  />
                            <div className="ml-5 flex flex-col justify-around items-center">
                                <h3 className="mb-3.75 text-[20px]">مكتب مدير مودرن</h3>
                                <p className="leading-[1.6] text-[15px]">مكتب مدير مودرن مستقيم بطول 160 سم من خشب ملامين، بوحدتين تخزين جانبيتين (3 أدراج + دلفة واحدة) ويأتي مع ترابيزة ضيافة مطابقة للتصميم.</p>
                            </div>
                    </div>

                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                        <img src={product_2} alt="chair" className="w-37.5 ml-2.5" />
                        <div className="ml-5 flex flex-col justify-around items-center">
                                    <h3 className="mb-3.75 text-[20px]">مكتب مودرن</h3>
                                    <p className="leading-[1.6] text-[15px]">مكتب مدير مودرن بطول 200 سم من خشب الملامين، بتصميم مستقيم مع سايد جانبي يضم وحدة أدراج وخزنة بدلفتين، ومخرج أسلاك مدمج. مناسب للمكاتب التنفيذية والإدارية.</p>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                    <img src={product_3} alt="chair-skin" className="w-37.5 ml-2.5"  />
                    <div className="ml-5 flex flex-col justify-around items-center">
                        <h3 className="mb-3.75 text-[20px]">مكتب مودرن ابيض</h3>
                        <p className="leading-[1.6] text-[15px]">مكتب مودرن بمقاسات مختلفة كود 2372 مقاسات(120-140-160-180)</p>
                    </div>
                    
                    </div>

                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                    <img src={product_4} alt="desk" className="w-37.5 ml-2.5"  />
                    <div className="ml-5 flex flex-col justify-around items-center">
                        <h3 className="mb-3.75 text-[20px]">مكتب 2 متر مودرن</h3>
                        <p className="leading-[1.6] text-[15px]">مكتب مودرن مقاسات كود 2418 مقاسات (120-140-160-180)</p>
                    </div>
                    
                    </div>
                    
                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                <img src={product_5} alt="dimond-desk" className="w-37.5 ml-2.5"  />
                <div className="ml-5 flex flex-col justify-around items-center">
                    <h3 className="mb-3.75 text-[20px]">كرسي دوار جلد</h3>
                    <p className="leading-[1.6] text-[15px]">كرسي دوار جلد اسود فخم كود 203</p>
                </div>
                </div>

                <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                <img src={product_6} alt="modern-desk" className="w-37.5 ml-2.5"  />
                <div className="ml-5 flex flex-col justify-around items-center">
                    <h3 className="mb-3.75 text-[20px]">كرسي كلاسك جلد</h3>
                    <p className="leading-[1.6] text-[15px]">كرسي جلد كلاسك دوار فخم</p>
                </div>
                </div>

                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                        <img src={product_7} alt="steel-desk" className="w-37.5 ml-2.5"  />
                        <div className="ml-5 flex flex-col justify-around items-center">
                            <h3 className="mb-3.75 text-[20px]">كرسي دوار شبك</h3>
                            <p className="leading-[1.6] text-[15px]">كرسي دوار شبك اسود كود M1</p>
                        </div>
                    
                    </div>
                    <div className="flex justify-between items-center mt-7.5 mb-7.5 border border-[#ddd] pt-6.25 pb-6.25 pr-5 pl-5">
                    <img src={product_8} alt="wall-desk" className="w-37.5 ml-2.5"  />
                    <div className="ml-5 flex flex-col justify-around items-center">
                        <h3 className="mb-3.75 text-[20px]">كرسي دوار شبك</h3>
                        <p className="leading-[1.6] text-[15px]">كرسي دوار شبك اسود متوفر ألوان بني و أزرق كود 6074</p>
                    </div>
                    </div>
                </div>
            </div>
        </div>
        </section>
    )
}
