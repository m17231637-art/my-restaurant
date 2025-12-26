document.addEventListener('DOMContentLoaded', () => {
    const orderForm = document.getElementById('orderForm');

    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // 1. جلب القيم من المدخلات
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            // 2. رقم هاتفك (اكتبه بالصيغة الدولية بدون أصفار أو علامة +)
            // مثال للعراق: 9647xxxxxxxx
            const myWhatsappNumber = "9647813710126"; 

            // 3. تجهيز نص الرسالة (استخدم %0A للسطر الجديد)
            const text = "طلب جديد من الموقع 🍴" + "%0A%0A" +
                         "*الاسم:* " + name + "%0A" +
                         "*رقم الهاتف:* " + phone + "%0A" +
                         "*الطلب:* " + "%0A" + message;

            // 4. إنشاء رابط الواتساب
            const whatsappUrl = `https://wa.me/${myWhatsappNumber}?text=${encodeURIComponent(text)}`;

            // 5. فتح الرابط في نافذة جديدة
            window.open(whatsappUrl, '_blank');

            // إعادة ضبط النموذج بعد الإرسال
            orderForm.reset();
        });
    }

    // تأثير بسيط عند التمرير للـ Navbar
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        } else {
            nav.style.boxShadow = 'none';
        }
    });
});