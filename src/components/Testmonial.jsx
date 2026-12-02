import person_1 from "../assets/person1.jpg"
import person_2 from "../assets/person2.jpg"
import person_3 from "../assets/person3.jpg"

export default function Testmonial() {
    return (
    <section id="testimonial">
        <div className='max-w-7xl mx-auto p-5 mt-8'>
            <div className="flex flex-col items-center mb-20">
                <h2 className="text-3xl text-[#1f2226]">آراء عملائنا</h2>
            </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <div className='bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition'>
                <div className='flex items-center gap-3'>
                    <img className='h-10 object-cover' src={person_1}/>
            
            
                    <div className='flex flex-col '>   
                        <span className='text-gray-600'>ايمن الشاطر</span>
                    </div> 
                </div>
            

                <div className='p-4'>
    
                <p className='mt-2 text-gray-600'>
                أسعار مناسبة ومنتجات متنوعة تلبي احتياجات كل مكتب، والتسليم كان في الموعد المحدد تمامًا.
                </p>  
                </div>
            </div>
            <div className='bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition'>
                <div className='flex items-center gap-3'>
                    <img className='h-10 object-cover' src={person_2}/>
            
            
                    <div className='flex flex-col '>   
                        <span className='text-gray-600'>احمد الخالدي</span>
                    </div> 
                </div>
            

                <div className='p-4'>
    
                <p className="mt-2 text-gray-600">تعاملت مع رقي الأبداع للأثاث المكتبي في تجهيز مكتبي الجديد، وكانت الخدمة احترافية جديًا والجودة ممتازة جدًا.</p>  
                </div>
            </div>
            <div className='bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition'>
                <div className='flex items-center gap-3'>
                    <img className='h-10 object-cover' src={person_3}/>
            
            
                    <div className='flex flex-col '>   
                        <span className='text-gray-600'>ابراهيم الهاشمي</span>
                    </div> 
                </div>
            

                <div className='p-4'>
    
                <p className="mt-2 text-gray-600">خدمة عملاء مميزة وفريق عمل متعاون، أنصح بالتعامل مع الجمل لأي شركة ترغب في تجهيز مكتبها بأعلى مستوى.</p>
                </div>
            </div>
        </div>
        
        </div>
    </section>
    )
}
