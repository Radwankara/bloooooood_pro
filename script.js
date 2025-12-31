// --- 1. قاعدة البيانات والمتغيرات ---
const db = {
    donors: [
        { id: 1, name: "أحمد محمد علي", blood: "A+", city: "القاهرة", phone: "01001234567", lastDonation: "2023-11-01", verified: true },
        { id: 2, name: "سارة إبراهيم", blood: "O-", city: "الجيزة", phone: "01119876543", lastDonation: "2024-01-15", verified: true },
        { id: 3, name: "محمود حسن", blood: "B+", city: "الإسكندرية", phone: "01223334444", lastDonation: "2023-09-20", verified: false },
        { id: 4, name: "كريم عبد الله", blood: "AB+", city: "المنصورة", phone: "01555556666", lastDonation: "2023-12-10", verified: true },
        { id: 5, name: "منى زكي", blood: "A-", city: "القاهرة", phone: "01009998887", lastDonation: "2024-02-01", verified: false },
        { id: 6, name: "يوسف عمر", blood: "O+", city: "أسيوط", phone: "01221112223", lastDonation: "2023-10-30", verified: true }
    ]
};

const cities = ["القاهرة", "الجيزة", "الإسكندرية", "المنصورة", "أسيوط", "طنطا", "بورسعيد", "الإسماعيلية", "سوهاج", "أسوان"];
const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// --- 2. الأدوات المساعدة ---
window.toggleMobileMenu = () => {
    document.getElementById('mobile-menu').classList.toggle('hidden');
};

window.showToast = (msg, type = 'success') => {
    const container = document.getElementById('toast-container');
    const div = document.createElement('div');
    const bg = type === 'success' ? 'bg-emerald-600' : 'bg-red-600';
    const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';

    div.className = `${bg} text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 animate__animated animate__fadeInUp min-w-[300px] pointer-events-auto border border-white/10 backdrop-blur-md`;
    div.innerHTML = `
        <div class="bg-white/20 p-2 rounded-full"><i class="fa-solid ${icon} text-xl"></i></div>
        <div>
            <h4 class="font-bold text-sm opacity-90">${type === 'success' ? 'تمت العملية' : 'تنبيه'}</h4>
            <p class="font-bold text-base">${msg}</p>
        </div>
    `;
    container.appendChild(div);
    setTimeout(() => {
        div.classList.replace('animate__fadeInUp', 'animate__fadeOutDown');
        setTimeout(() => div.remove(), 500);
    }, 4000);
};

// --- 3. قوالب الصفحات (Views) ---
const views = {
    home: () => `
        <header class="relative min-h-[85vh] flex items-center overflow-hidden bg-slate-900">
            <div class="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1920" class="w-full h-full object-cover opacity-40" alt="Blood Donation">
                <div class="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
            </div>
            <div class="container mx-auto px-6 z-10 pt-10">
                <div class="max-w-3xl animate__animated animate__fadeInRight">
                    <div class="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/30 rounded-full px-4 py-1 text-red-400 font-bold text-sm mb-6 backdrop-blur-md">
                        <span class="w-2 h-2 bg-red-500 rounded-full animate-ping"></span> بوابة التبرع الرسمية
                    </div>
                    <h1 class="text-5xl md:text-7xl font-black text-white leading-tight mb-6">قطرة دم واحدة <br><span class="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">تمنح حياة جديدة</span></h1>
                    <p class="text-xl text-slate-300 mb-10 max-w-2xl">انضم لأكثر من 5000 متبرع وساهم في إنقاذ الأرواح. منصتنا تربطك بمن يحتاجك في ثوانٍ.</p>
                    <div class="flex flex-col sm:flex-row gap-5">
                        <button onclick="safeNavigate('register')" class="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-glow transition transform hover:-translate-y-1 flex justify-center items-center gap-3">تبرع الآن <i class="fa-solid fa-arrow-left"></i></button>
                        <button onclick="safeNavigate('search')" class="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 px-10 py-4 rounded-full font-bold text-lg transition flex justify-center items-center gap-3"><i class="fa-solid fa-search"></i> ابحث عن فصيلة</button>
                    </div>
                </div>
            </div>
            <div class="hidden lg:block absolute left-20 bottom-20 animate-float">
                <div class="glass-dark p-6 rounded-2xl shadow-2xl max-w-xs">
                    <div class="flex items-center gap-4"><div class="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 text-xl"><i class="fa-solid fa-check"></i></div><div><p class="text-slate-400 text-sm">تم إنقاذ</p><p class="text-white font-bold text-2xl">0 حالة</p></div></div>
                </div>
            </div>
        </header>
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6">
                <div class="text-center mb-16"><h2 class="text-4xl font-bold text-slate-900 mb-4">لماذا تختار بنك الدم؟</h2><div class="w-20 h-1.5 bg-red-500 mx-auto rounded-full"></div></div>
                <div class="grid md:grid-cols-3 gap-10">
                    <div class="bg-slate-50 p-8 rounded-3xl border border-slate-100 group hover:-translate-y-2 transition duration-300">
                        <div class="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 text-3xl mb-6 group-hover:bg-red-600 group-hover:text-white transition"><i class="fa-solid fa-bolt"></i></div>
                        <h3 class="text-2xl font-bold text-slate-800 mb-3">سرعة الوصول</h3>
                        <p class="text-slate-600">نظام ذكي يربطك بأقرب متبرع في منطقتك في ثوانٍ.</p>
                    </div>
                    <div class="bg-slate-50 p-8 rounded-3xl border border-slate-100 group hover:-translate-y-2 transition duration-300">
                        <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-3xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition"><i class="fa-solid fa-shield-halved"></i></div>
                        <h3 class="text-2xl font-bold text-slate-800 mb-3">بيانات موثقة</h3>
                        <p class="text-slate-600">نتحقق من بيانات المتبرعين لضمان الجدية والأمان.</p>
                    </div>
                    <div class="bg-slate-50 p-8 rounded-3xl border border-slate-100 group hover:-translate-y-2 transition duration-300">
                        <div class="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 text-3xl mb-6 group-hover:bg-emerald-600 group-hover:text-white transition"><i class="fa-solid fa-hand-holding-heart"></i></div>
                        <h3 class="text-2xl font-bold text-slate-800 mb-3">مجتمع متكافل</h3>
                        <p class="text-slate-600">نبني شبكة ضخمة من المتطوعين لنكون عوناً للجميع.</p>
                    </div>
                </div>
            </div>
        </section>
    `,

    register: () => `
        <section class="min-h-screen py-16 bg-slate-50 flex items-center justify-center">
            <div class="container mx-auto px-4 max-w-4xl animate__animated animate__fadeInUp">
                <div class="bg-white rounded-3xl shadow-card overflow-hidden flex flex-col md:flex-row">
                    <div class="hidden md:block w-1/3 bg-slate-900 relative">
                        <img src="https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1000" class="absolute inset-0 w-full h-full object-cover opacity-50">
                        <div class="absolute inset-0 bg-gradient-to-b from-red-600/80 to-slate-900/90"></div>
                        <div class="relative z-10 p-8 h-full flex flex-col justify-end text-white">
                            <h3 class="text-2xl font-bold mb-2">كل تبرع قصة</h3>
                            <p class="text-slate-200 text-sm">أنت تعطي أملاً جديداً لعائلة كاملة.</p>
                        </div>
                    </div>
                    <div class="w-full md:w-2/3 p-8 md:p-12">
                        <h2 class="text-3xl font-bold text-slate-800 mb-8">تسجيل متبرع جديد</h2>
                        <form onsubmit="handleRegister(event)" class="space-y-6">
                            <div class="grid md:grid-cols-2 gap-5">
                                <input type="text" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none" placeholder="الاسم رباعي">
                                <input type="text" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none text-left" style="direction:ltr" placeholder="Username (EN)">
                            </div>
                            <div class="grid md:grid-cols-2 gap-5">
                                <input type="password" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none text-left" style="direction:ltr" placeholder="Password">
                                <select id="regBloodType" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none">
                                    <option value="">اختر الفصيلة</option>
                                    ${bloodTypes.map(t => `<option value="${t}">${t}</option>`).join('')}
                                </select>
                            </div>
                            <div class="grid md:grid-cols-2 gap-5">
                                <select id="regCity" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none">
                                    <option value="">اختر مدينتك</option>
                                    ${cities.map(c => `<option value="${c}">${c}</option>`).join('')}
                                </select>
                                <input type="tel" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none text-left font-mono" placeholder="01xxxxxxxxx" style="direction:ltr">
                            </div>
                            <button type="submit" class="w-full bg-slate-900 hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg transition transform hover:-translate-y-1">إتمام التسجيل</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    `,

    search: () => `
        <section class="min-h-screen py-16 bg-slate-50">
            <div class="container mx-auto px-4">
                <div class="text-center mb-12 animate__animated animate__fadeInDown">
                    <h2 class="text-4xl font-bold text-slate-900 mb-4">البحث عن الأبطال</h2>
                    <p class="text-slate-500 text-lg">ابحث في قاعدة بيانات المتبرعين المتاحة حالياً</p>
                </div>
                <div class="bg-white p-6 rounded-3xl shadow-card max-w-5xl mx-auto mb-12 grid md:grid-cols-3 gap-6 items-end animate__animated animate__fadeInUp">
                    <div>
                        <label class="block text-sm font-bold text-slate-700 mb-2">فصيلة الدم</label>
                        <select id="searchBloodType" class="w-full px-5 py-3 rounded-xl bg-slate-50 border outline-none">
                            <option value="all">جميع الفصائل</option>
                            ${bloodTypes.map(t => `<option value="${t}">${t}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-slate-700 mb-2">المدينة</label>
                        <select id="searchCity" class="w-full px-5 py-3 rounded-xl bg-slate-50 border outline-none">
                            <option value="all">جميع المدن</option>
                            ${cities.map(c => `<option value="${c}">${c}</option>`).join('')}
                        </select>
                    </div>
                    <button onclick="handleSearch()" class="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl shadow-lg transition h-[52px]">بحث</button>
                </div>
                <div id="searchResults" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"></div>
            </div>
        </section>
    `,

    about: () => `
        <section class="py-20 bg-white text-center min-h-screen flex flex-col justify-center">
            <div class="container mx-auto px-4 max-w-4xl animate__animated animate__fadeIn">
                <div class="inline-block bg-red-50 text-red-600 px-4 py-1 rounded-full font-bold text-sm mb-6">قصتنا</div>
                <h2 class="text-5xl font-black text-slate-900 mb-8">نحن نبني جسراً من <span class="text-red-600">الأمل</span></h2>
                <p class="text-xl text-slate-600 leading-loose mb-12">تأسس بنك الدم المصري بهدف واحد: ضمان ألا يفقد مريض حياته بسبب نقص في أكياس الدم.</p>
                <div class="grid md:grid-cols-3 gap-8 text-left">
                    <div class="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                        <h3 class="text-4xl font-black text-slate-900 mb-2">0</h3>
                        <p class="text-slate-500 font-bold">متبرع مسجل</p>
                    </div>
                    <div class="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                        <h3 class="text-4xl font-black text-slate-900 mb-2">24/7</h3>
                        <p class="text-slate-500 font-bold">دعم مستمر</p>
                    </div>
                </div>
            </div>
        </section>
    `,

    volunteer: () => `
        <section class="min-h-screen flex items-center justify-center bg-slate-50 py-10">
            <div class="container mx-auto px-4">
                 <div class="max-w-4xl mx-auto bg-white rounded-3xl shadow-card overflow-hidden flex flex-col md:flex-row animate__animated animate__zoomIn">
                    <div class="md:w-1/2 p-10 flex flex-col justify-center">
                        <h2 class="text-3xl font-bold text-slate-900 mb-4">انضم لفريق الأبطال</h2>
                        <form onsubmit="handleVolunteer(event)" class="space-y-4">
                            <input type="text" placeholder="الاسم بالكامل" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none">
                            <input type="email" placeholder="البريد الإلكتروني" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none">
                            <button class="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition">إرسال الطلب</button>
                        </form>
                    </div>
                    <div class="md:w-1/2 bg-red-600 p-10 text-white flex flex-col justify-center items-center text-center">
                        <i class="fa-solid fa-hand-holding-heart text-6xl mb-6 animate-float"></i>
                        <h3 class="text-2xl font-bold mb-2">مجالات التطوع</h3>
                        <ul class="text-red-100 space-y-2 text-sm">
                            <li>تنظيم حملات التبرع الميدانية</li>
                            <li>إدارة صفحات التواصل الاجتماعي</li>
                        </ul>
                    </div>
                 </div>
            </div>
        </section>
    `,

    login: () => `
        <section class="min-h-screen flex items-center justify-center bg-slate-50 py-10">
             <div class="w-full max-w-md bg-white p-8 rounded-3xl shadow-card text-center animate__animated animate__fadeInUp">
                <h2 class="text-2xl font-bold text-slate-900 mb-6">تسجيل الدخول</h2>
                <form onsubmit="event.preventDefault(); showToast('تم الدخول بنجاح'); safeNavigate('home');" class="space-y-4">
                    <input type="text" placeholder="username" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 text-left">
                    <input type="password" placeholder="password" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 text-left">
                    <button class="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl shadow-lg">دخول</button>
                </form>
             </div>
        </section>
    `
};

// --- 4. دوال التحكم ---
window.safeNavigate = (route) => {
    const root = document.getElementById('app-root');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    root.innerHTML = views[route] ? views[route]() : views['home']();
    if (route === 'search') setTimeout(handleSearch, 100);
};

window.handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.querySelector('input[placeholder="الاسم رباعي"]').value;
    const blood = document.getElementById('regBloodType').value;
    const city = document.getElementById('regCity').value;
    const phone = form.querySelector('input[type="tel"]').value;

    db.donors.unshift({ id: Date.now(), name, blood, city, phone, lastDonation: new Date().toISOString().split('T')[0], verified: true });
    showToast(`أهلاً بك يا بطل! تم تسجيل ${name} بنجاح`);
    setTimeout(() => safeNavigate('search'), 1500);
};

window.handleSearch = () => {
    const type = document.getElementById('searchBloodType').value;
    const city = document.getElementById('searchCity').value;
    const container = document.getElementById('searchResults');
    if (!container) return;

    const results = db.donors.filter(d => (type === 'all' || d.blood === type) && (city === 'all' || d.city === city));
    
    container.innerHTML = results.length ? results.map(d => `
        <div class="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-card transition group relative overflow-hidden">
            <div class="absolute top-0 right-0 w-2 h-full ${d.verified ? 'bg-emerald-500' : 'bg-slate-300'}"></div>
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h3 class="font-bold text-lg">${d.name} ${d.verified ? '<i class="fa-solid fa-circle-check text-emerald-500 text-xs"></i>' : ''}</h3>
                    <p class="text-slate-500 text-sm"><i class="fa-solid fa-location-dot text-red-500"></i> ${d.city}</p>
                </div>
                <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 text-white flex items-center justify-center font-black text-xl shadow-lg">${d.blood}</div>
            </div>
            <div class="border-t border-slate-100 pt-4 mt-2">
                <p class="text-xs text-slate-400 mb-4">آخر تبرع: ${d.lastDonation}</p>
                <a href="tel:${d.phone}" class="w-full bg-red-600 hover:bg-red-700 text-white block text-center py-3 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2">
                    <i class="fa-solid fa-phone"></i> اتصل
                </a>
            </div>
        </div>
    `).join('') : '<div class="col-span-full text-center py-16 bg-white rounded-3xl border border-dashed"><h3 class="text-xl font-bold text-slate-600">لا يوجد نتائج</h3></div>';
};

window.handleVolunteer = (e) => {
    e.preventDefault();
    showToast('شكراً لمبادرتك! سنتواصل معك قريباً');
    e.target.reset();
};

window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('shadow-md', window.scrollY > 10);
});

// بدء التشغيل
safeNavigate('home');