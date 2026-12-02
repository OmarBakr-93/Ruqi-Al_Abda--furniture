

export default function Contact() {
    return (
    <section id="contact" className="bg-[#f1f1f1]">
        <div className='max-w-7xl mx-auto p-5 mt-8'>
            <div className="flex flex-col items-center">
            <span className="text-[18px] text-blue-500">تواصل معنا</span>
            <h2 className="text-[40px] text-2xl">موقعنا</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <div className="flex-1 flex items-center justify-center bg-gray-50 p-8">
                <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6">
                <h3 className="text-2xl text-gray-600 mb-10">تواصل معنا عن طريق الايميل</h3>
                <form className="flex flex-col gap-4">
                <input type="text" name="name" placeholder="Your Name" id="name" className="border p-3 rounded focus:ring focus:ring-blue-300" />
                <input type="email" name="email" placeholder="Your Email" id="email" className="border p-3 rounded focus:ring focus:ring-blue-300" />
                <textarea name="message" id="message" rows="6" placeholder="Your Message" className="border p-3 rounded focus:ring focus:ring-blue-300" />
                <button type="submit" className="text-white bg-black py-3 rounded-lg hover:shadow-xl transition hover:bg-[#c7a17a]">ارسال</button>
                </form>
                </div>
            </div>
            <div className="mx-auto">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14324.195943552138!2d32.729851899345334!3d26.16253407263005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x144ec9bbaf2ad475%3A0x6178877d4da69752!2sMOODS%20Restaurant%20%26%20Cafe!5e0!3m2!1sar!2seg!4v1741458298626!5m2!1sar!2seg" width="600" height="450" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
            </div>
        </div>
    </section>
    )
}
