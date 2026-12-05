import logo from "../assets/roqi-logo.jpg"
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
    return (

    <footer className="px-6 md:px-16 lg:px-24 xl:px-32">
    <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
        <div>
            <img className="w-34 md:w-32" src={logo} alt="dummyLogoColored" />
            <p className="max-w-102.5 mt-6">مؤسسة رقي الأبداع للأثاث المكتبي متخصص في تصنيع وتجهيز المكاتب والشركات بأحدث تصميمات الأثاث المكتبي، مع جودة تصنيع عالية وإمكانية تنفيذ المقاسات الخاصة.</p>
        </div>
        
        <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
            <div>
                <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">العنوان</h3>
                <ul className="text-sm space-y-1">
                    <li>المملكة العربية السعودية</li>
                    <li>الدمام</li>
                    <li>شارع الملك خالد</li>
                    <li>امام فندق الحمرا</li>

                </ul>
            </div>
            
            <div>
                <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">روابط سريعة</h3>
                <ul className="text-sm space-y-1">
                    <li><a href="#hero" className="hover:underline transition">الرئيسية</a></li>
                    <li><a href="#about" className="hover:underline transition">عنا</a></li>
                    <li><a href="#menu" className="hover:underline transition">المنتجات</a></li>
                    <li><a href="#contact" className="hover:underline transition">تواصل معنا</a></li>

                </ul>
            </div>
            
            <div>
                <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">ابحث عنا</h3>
                <ul className="text-sm space-y-1">
                    <li><a href="#" className="hover:underline transition">Instagram</a></li>
                    <li><a href="#" className="hover:underline transition">Twitter</a></li>
                    <li><a href="https://www.facebook.com/profile.php?id=61577049592619" className="hover:underline transition">Facebook</a></li>
                    <li><button className="bg-green-600 text-white px-4 py-2 rounded-lg">
                        <h2 className="inline-block">3121 380 58 996+</h2>
                        <FaWhatsapp className="inline-block ml-2 w-10 h-10" />
                    </button></li>
                </ul>
            </div>
        </div>
    </div>
    <p className="py-4 text-center text-sm md:text-base text-gray-500/80">
        Copyright 2026 © Omar Bakr.
      </p>
</footer>
    )
}
