import logo from "../assets/roqi-logo.jpg"

export default function Footer() {
    return (
//         <footer id="footer">
//     <div class="footer-top">
//       <div class="container">
//         <div class="row">

//           <div class="col">
//             <h3>عنا</h3>
//             <p>مؤسسة رقي الأبداع للأثاث المكتبي متخصص في تصنيع وتجهيز المكاتب والشركات بأحدث تصميمات الأثاث المكتبي، مع جودة تصنيع عالية وإمكانية تنفيذ المقاسات الخاصة.</p>
//             <ul>
//               <li><i class="fa-solid fa-location-dot"></i> العنوان : Qena Egypt</li>
//               <li><i class="fa-solid fa-envelope"></i> Email : omarbakrabdallah.181993@gmail.com</li>
//               <li><i class="fa-solid fa-phone"></i> Phone : 0123456789</li>
//             </ul>
//           </div>

//           <div class="col">
//             <h3>Quick Links</h3>
//             <ul>
//               <li><a href="#home"></a>Home</li>
//               <li><a href="#about"></a>About</li>
//               <li><a href="#menu"></a>Menu</li>
//               <li><a href="#testimonials"></a>Testimonials</li>
//               <li><a href="#contact"></a>Contact</li>
//             </ul>
//           </div>

//           <div class="col">
//             <h3>Follow Us On</h3>
//             <ul>
//               <li><a href="#"><i class="fa-brands fa-facebook"></i> Facebook</a></li>
//               <li><a href="#"><i class="fa-brands fa-instagram"></i> Instagram</a></li>
//               <li><a href="#"><i class="fa-brands fa-tiktok"></i> Tiktok</a></li>
              
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//     <div class="copyright">
//       <p>&copy; All Rights Reserved | Created by <strong class="text-primary">Omar Bakr Abdallah</strong></p>
//     </div>
//   </footer>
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
                    <li><a href="#" className="hover:underline transition">Facebook</a></li>
                    <li><a href="#" className="hover:underline transition">YouTube</a></li>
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
