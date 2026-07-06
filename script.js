// =========================================
// 1. Katta va To'liq Ma'lumotlar Bazasi (PDF asosida)
// =========================================
const proverbsDatabase = [
    // --- BIR XIL MAQOLLAR ---
    { id: 1, uz: "Adabni adabsizdan o'rgan.", tr: "Edebi edebsizden öğren.", category: "bir_xil", top: true, commentary: "Odob qoidalarini unga amal qilmaydigan insonlarning xatolarini ko'rib, ulardan o'zingizga xulosa chiqargan holda o'rganish mumkin.", likes: 124, image: "" },
    { id: 2, uz: "Aqlsiz do'stdan aqlli dushman afzal.", tr: "Akıllı düşman, akılsız dosttan yeğdir.", category: "bir_xil", top: true, commentary: "Aqlsiz inson do'st bo'lsa ham bilmasdan zarar yetkazadi, aqlli dushman esa reja bilan harakat qilgani uchun kutilmagan baxtsizlik keltirmaydi.", likes: 89, image: "" },
    { id: 3, uz: "Arslon qarisa, sichqonning inini poylar.", tr: "Arslan kocayınca sıçan deliği gözetir.", category: "bir_xil", top: false, commentary: "Kuch-quvvat ketgandan so'ng inson ilgari o'zi pisand qilmagan kichik ishlarga yoki odamlarga muhtoj bo'lib qolishi haqida.", likes: 45, image: "https://images.unsplash.com/photo-1470071531523-204f8c594f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" },
    { id: 4, uz: "Arqog'ini ko'rib bo'zini ol, Onasini ko'rib qizini.", tr: "Anasına bak kızını al, kenarına bak bezini al.", category: "bir_xil", top: false, commentary: "", likes: 56, image: "" },
    { id: 5, uz: "Asralgan ko'zga xas tushar.", tr: "Sakınılan göze çöp batar.", category: "bir_xil", top: false, commentary: "", likes: 32, image: "" },
    { id: 6, uz: "Arava sinsa ra'yikorchi koʻpayar.", tr: "Araba devrilince yol gösteren çok olur.", category: "bir_xil", top: false, commentary: "", likes: 18, image: "" },
    { id: 7, uz: "Avval o'yla, keyin soʻyla.", tr: "Önce düşün, sonra söyle.", category: "bir_xil", top: true, commentary: "", likes: 210, image: "" },
    { id: 8, uz: "Aybsiz do'st izlagan do'stsiz qolar.", tr: "Ayıpsız dost arayan, dostsuz kalır.", category: "bir_xil", top: false, commentary: "", likes: 74, image: "" },
    { id: 9, uz: "Aytgan yerga erinma, aytmagan yerda ko'rinma.", tr: "Çağrılan yere erinme, çağrılmayan yere görünme.", category: "bir_xil", top: false, commentary: "", likes: 65, image: "" },
    { id: 10, uz: "Aytilgan so'z kumush boʻlsa, Aytilmagan so'z - oltin.", tr: "Söz gümüşse sükut altındır.", category: "bir_xil", top: true, commentary: "", likes: 340, image: "" },
    { id: 11, uz: "Achchiqni achchiq kesar.", tr: "Acı acıyı bastırır.", category: "bir_xil", top: false, commentary: "", likes: 41, image: "" },
    { id: 12, uz: "Baliq boshidan sasir.", tr: "Balık baştan kokar.", category: "bir_xil", top: true, commentary: "", likes: 112, image: "" },
    { id: 13, uz: "Bemahal qichqirgan xo'rozning boshini kesarlar.", tr: "Vakitsiz öten horozun başını keserler.", category: "bir_xil", top: false, commentary: "", likes: 28, image: "" },
    { id: 14, uz: "Bemor tuzalgisi kelsa, Tabib o'z oyog'i bilan kelar.", tr: "İyi olacak hastanın, doktor ayağına gelir.", category: "bir_xil", top: false, commentary: "", likes: 53, image: "" },
    { id: 15, uz: "Besh barmoq barobar emas.", tr: "Beş parmak bir değil.", category: "bir_xil", top: true, commentary: "", likes: 198, image: "" },
    { id: 16, uz: "Bir gul bilan yoz boʻlmas.", tr: "Bir çiçekle yaz olmaz.", category: "bir_xil", top: false, commentary: "", likes: 47, image: "" },
    { id: 17, uz: "Bir musibat ming nasihatdan yaxshidir.", tr: "Bir musibet bin nasihattan yeğdir.", category: "bir_xil", top: true, commentary: "", likes: 275, image: "" },
    { id: 18, uz: "Bir so'zla, ikki tingla.", tr: "Bir söyle iki dinle.", category: "bir_xil", top: false, commentary: "", likes: 88, image: "" },
    { id: 19, uz: "Bir qarg'a bilan qish kelmas.", tr: "Bir kargay ile kış gelmez.", category: "bir_xil", top: false, commentary: "", likes: 31, image: "" },
    { id: 20, uz: "Bir qo'ltiqqa ikki tarvuz sig'mas.", tr: "Bir koltuğa iki karpuz sığmaz.", category: "bir_xil", top: true, commentary: "", likes: 145, image: "" },
    { id: 21, uz: "Bir qinga ikki qilich sig'mas.", tr: "Bir kına iki kılıç sığmaz.", category: "bir_xil", top: false, commentary: "", likes: 67, image: "" },
    { id: 22, uz: "Birovga choh kavlasang, o'zing yiqilasan.", tr: "El için kuyu kazan kendi evvela düşer.", category: "bir_xil", top: true, commentary: "", likes: 310, image: "" },
    { id: 23, uz: "Bugungi ishni ertaga qoʻyma.", tr: "Bugünün işini yarına bırakma.", category: "bir_xil", top: true, commentary: "", likes: 420, image: "" },
    { id: 24, uz: "Daraxt yaprog'i bilan ko'rkam, Odam - mehnati bilan.", tr: "Ağaç yaprağıyla güzeldir.", category: "bir_xil", top: false, commentary: "", likes: 154, image: "" },
    { id: 25, uz: "Do'st achitib gapirar.", tr: "Dost acı söyler.", category: "bir_xil", top: true, commentary: "", likes: 185, image: "" },
    { id: 26, uz: "Gul tikansiz bo'lmas.", tr: "Gül dikensiz olmaz.", category: "bir_xil", top: false, commentary: "", likes: 130, image: "" },
    { id: 27, uz: "It hurar - karvon oʻtar.", tr: "İt ürür, kervan yürür.", category: "bir_xil", top: true, commentary: "", likes: 500, image: "" },

    // --- O'XSHASH MAQOLLAR ---
    { id: 28, uz: "Adolat qilichi kesgan qo'l og'rimas.", tr: "Şeriatın kestiği parmak acımaz.", category: "oxshash", top: true, commentary: "Haqiqat va adolat bilan berilgan jazo yoki hukmdan hech kim ranjimasligi lozim.", likes: 210, image: "" },
    { id: 29, uz: "Ahmoqqa aql o'rgatmoq, toshga don sepmoq bilan barobar.", tr: "Cahile söz geçirmek, deveye hendek atlatmaktan güçtür.", category: "oxshash", top: false, commentary: "", likes: 88, image: "" },
    { id: 30, uz: "Aql aqldan quvvat oladi.", tr: "Akıl, akıldan üstündür.", category: "oxshash", top: true, commentary: "", likes: 134, image: "" },
    { id: 31, uz: "Aql yoshda emas, boshda.", tr: "Akıl olmayınca ne yapsın sakal.", category: "oxshash", top: true, commentary: "", likes: 320, image: "" },
    { id: 32, uz: "Arpa ekib bug'doy kutma.", tr: "Arpa eken buğday biçmez.", category: "oxshash", top: true, commentary: "", likes: 190, image: "" },
    { id: 33, uz: "Arzon beillat emas, qimmat behikmat emas.", tr: "Ucuzdur vardır illeti, pahalıdır vardır hikmeti.", category: "oxshash", top: false, commentary: "", likes: 81, image: "" },
    { id: 34, uz: "Beayb - Parvardigor.", tr: "Hatasız kul olmaz.", category: "oxshash", top: true, commentary: "", likes: 255, image: "" },
    { id: 35, uz: "Bekor o'tirguncha, bekor ishla.", tr: "Boş gezmekten bedava çalışmak yeğdir.", category: "oxshash", top: false, commentary: "", likes: 62, image: "" },
    { id: 36, uz: "Bir kun tuz berganga qirq kun salom ber.", tr: "Bir fincan kahvenin kırk yıl hatırı var.", category: "oxshash", top: true, commentary: "O'zbek xalqida non-tuz, turk madaniyatida esa qahva mehmondo'stlik ramzidir.", likes: 342, image: "" },
    { id: 37, uz: "Bir qozonda ikki qo'chqorning boshi qaynamas.", tr: "Bir çöplükte iki horoz ötmez.", category: "oxshash", top: true, commentary: "", likes: 315, image: "" },
    { id: 38, uz: "Bugun - sizdan, ertaga bizdan.", tr: "Bugün bana ise yarın sana.", category: "oxshash", top: true, commentary: "", likes: 165, image: "" },
    { id: 39, uz: "Dalidan to'g'ri xabar.", tr: "Deliden al uslu haberi.", category: "oxshash", top: false, commentary: "", likes: 33, image: "" },
    { id: 40, uz: "Egilgan daraxtga suyanma, Seni ham egar.", tr: "Ağaca dayanma kurur, insana dayanma ölür.", category: "oxshash", top: false, commentary: "", likes: 78, image: "" },
    { id: 41, uz: "Mevali daraxtga tosh otiladi.", tr: "Al elmaya taş atan çok olur.", category: "oxshash", top: true, commentary: "", likes: 218, image: "" },
    { id: 42, uz: "Qilmish – qidirmish.", tr: "Etme bulma dünyası.", category: "oxshash", top: true, commentary: "", likes: 290, image: "" },
    { id: 43, uz: "Sabrning tagi sariq oltin.", tr: "Sabrın sonu selâmettir.", category: "oxshash", top: true, commentary: "", likes: 310, image: "" },
    { id: 44, uz: "Temirni qizig'ida bos.", tr: "Yara, sıcakken sarılır.", category: "oxshash", top: false, commentary: "", likes: 88, image: "" },
    { id: 45, uz: "Vaqting bor - naqding bor.", tr: "Vakit, nakittir.", category: "oxshash", top: true, commentary: "", likes: 420, image: "" },
    { id: 46, uz: "Yetti oʻlchab, bir kes.", tr: "Bin ölç, bir kes.", category: "oxshash", top: true, commentary: "", likes: 265, image: "" },
    { id: 47, uz: "Shamol bo'lmasa, daraxtning uchi qimirlamaydi.", tr: "Ateş olmayan yerden duman çıkmaz.", category: "oxshash", top: true, commentary: "", likes: 380, image: "" },
    { id: 48, uz: "Chiqmagan jondan - umid.", tr: "Çıkmadık candan ümit kesilmez.", category: "oxshash", top: true, commentary: "", likes: 295, image: "" },

    // --- O'ZIGA XOS MAQOLLAR ---
    { id: 49, uz: "Ov otganniki emas, olganniki.", tr: "Av vuranın değil alanın.", category: "oziga_xos", top: true, commentary: "", likes: 110, image: "" },
    { id: 50, uz: "Ota o'g'ilga bir bog' beribdi, o'g'il otaga bir shingil uzum bermabdi.", tr: "Baba oğluna bir bağ bağışlamış; oğul babaya bir salkım üzüm vermemiş.", category: "oziga_xos", top: true, commentary: "", likes: 145, image: "" },
    { id: 51, uz: "Meni chaqmagan ilon ming yil yashasin.", tr: "Beni sokmayan yılan bin yıl yaşasın.", category: "oziga_xos", top: true, commentary: "", likes: 175, image: "" },
    { id: 52, uz: "Boqqin qarg'ani, oʻysin ko'zingni.", tr: "Besle kargayı oysun gözünü.", category: "oziga_xos", top: false, commentary: "", likes: 88, image: "" },
    { id: 53, uz: "Bir uyda ikki xotin bo'lsa, u uyda tartib bo'lmas.", tr: "Bir evde dü zen (iki karı) olsa, düzen olmaz.", category: "oziga_xos", top: false, commentary: "", likes: 42, image: "" },
    { id: 54, uz: "Qarz yigitning qamchisidir.", tr: "Borç yiğidin kamçısıdır.", category: "oziga_xos", top: true, commentary: "", likes: 230, image: "" },
    { id: 55, uz: "Bukolmagan qoʻlingni o'p.", tr: "Bükemediğin eli öp.", category: "oziga_xos", top: true, commentary: "", likes: 345, image: "" },
    { id: 56, uz: "Dorboz ipda, baliq tubda kerak.", tr: "Cambaz ipte, balık dipte gerek.", category: "oziga_xos", top: false, commentary: "", likes: 56, image: "" },
    { id: 57, uz: "Dengizga tushgan ilonni quchadi.", tr: "Denize düşen yılana sarılır.", category: "oziga_xos", top: true, commentary: "", likes: 195, image: "" },
    { id: 58, uz: "Rost so'zlagan to'qqiz qishloqdan quvilar.", tr: "Doğru söyleyen dokuz köyden kovulur.", category: "oziga_xos", top: true, commentary: "", likes: 280, image: "" },
    { id: 59, uz: "Boshqalari uchun yig'lagan ko'zsiz qolar.", tr: "El için ağlayan gözden olur.", category: "oziga_xos", top: false, commentary: "", likes: 43, image: "" },
    { id: 60, uz: "Yoshlikda pul qozon, keksayganda os qozon.", tr: "Gençlikte para kazan, kocalıkta kur kazan.", category: "oziga_xos", top: true, commentary: "", likes: 150, image: "" },
    { id: 61, uz: "Sayoq oyoqqa tosh tegadi.", tr: "Gezen ayağa taş değer.", category: "oziga_xos", top: false, commentary: "", likes: 67, image: "" },
    { id: 62, uz: "Xasta bo'lsang men uchun, o'laman sen uchun.", tr: "Hasta ol benim için, öleyim senin için.", category: "oziga_xos", top: false, commentary: "", likes: 112, image: "" },
    { id: 63, uz: "Har qushning go'shti yeyilmaydi.", tr: "Her kuşun eti yenmez.", category: "oziga_xos", top: false, commentary: "", likes: 66, image: "" },
    { id: 64, uz: "Har yigitning bir qatiq ichishi bordir.", tr: "Her yiğidin bir yoğurt yiyişi vardır.", category: "oziga_xos", top: true, commentary: "", likes: 215, image: "" },
    { id: 65, uz: "Islomning besh farzi bor, oltinchisi insof deydilar.", tr: "İslamın şartı beş, altıncısı insaf demişler.", category: "oziga_xos", top: true, commentary: "", likes: 310, image: "" },
    { id: 66, uz: "Qorni ochdan qo'rqma, koʻzi ochdan qo'rq.", tr: "Karnı açtan korkma, gözü açtan kork.", category: "oziga_xos", top: true, commentary: "", likes: 245, image: "" },
    { id: 67, uz: "Ko'rlar yurtida g'ilaylar podshoh bo'lar.", tr: "Körler memleketinde şaşılar padişah olur.", category: "oziga_xos", top: true, commentary: "", likes: 390, image: "" },
    { id: 68, uz: "Mehmon o'nta nasiba bilan keladi, birini yeb, to'qqizini qoldirib ketadi.", tr: "Misafir on kısmetle gelir; birini yer, dokuzunu bırakır.", category: "oziga_xos", top: true, commentary: "", likes: 180, image: "" },
    { id: 69, uz: "Muhr kimda bo'lsa, Sulaymon o'sha.", tr: "Mühür kimde ise Süleyman odur.", category: "oziga_xos", top: true, commentary: "", likes: 265, image: "" },
    { id: 70, uz: "Jahl bilan turgan zarar bilan o'tiradi.", tr: "Öfkeyle kalkan, zararla (ziyanla) oturur.", category: "oziga_xos", top: true, commentary: "", likes: 175, image: "" },
    { id: 71, uz: "Pul so'rama mendan, muzday soviyman sendan.", tr: "Para isteme benden, buz gibi soğurum senden.", category: "oziga_xos", top: false, commentary: "", likes: 112, image: "" },
    { id: 72, uz: "Quyon tog'dan arazlabdi, tog'ning bundan xabari boʻlmabdi.", tr: "Tavşan dağa küsmüş, dağın haberi olmamış.", category: "oziga_xos", top: true, commentary: "", likes: 205, image: "" },
    { id: 73, uz: "Ko'rpa ketdi, janjal bitdi.", tr: "Yorgan gitti, kavga bitti.", category: "oziga_xos", top: true, commentary: "Janjalning asosiy sababi yo'qolgach, kelishmovchilik ham o'z-o'zidan barham topadi.", likes: 310, image: "" },
    { id: 74, uz: "Anqov o'yin buzar, Tentak - uyin.", tr: "Aptal oyunu bozar, deli evini bozar.", category: "oziga_xos", top: false, commentary: "", likes: 78, image: "" },
    { id: 75, uz: "Ko'ngil kirin yetti daryoda yuvsa ham ketmas.", tr: "Gönüldeki kir, yedi ırmakta yıkansan da çıkmaz.", category: "oziga_xos", top: false, commentary: "", likes: 93, image: "" }
];

let currentLang = "uz";
let currentCategory = "top";

const UI_TEXT = {
    uz: { sharh: "Sharh:", izoh: "Izoh qoldirish", noResult: "Hozircha bu bo'limda yoki qidiruv bo'yicha maqollar topilmadi." },
    tr: { sharh: "Açıklama:", izoh: "Yorum yap", noResult: "Şu anda bu bölümde veya aramada atasözü bulunamadı." }
};

// =========================================
// 2. YUKLANISH VA CHIZISH
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    renderQuotes();
});

function renderQuotes(customFilteredArray = null) {
    const container = document.getElementById("quotesContainer");
    if(!container) return;
    
    container.innerHTML = "";
    let dataToRender = customFilteredArray;

    if (!dataToRender) {
        dataToRender = proverbsDatabase.filter(item => {
            if (currentCategory === "top") return item.top === true || item.top === 'true';
            return item.category === currentCategory;
        });
    }

    const t = UI_TEXT[currentLang]; 

    if (dataToRender.length === 0) {
        container.innerHTML = `<p style="text-align:center;color:var(--text-muted);margin-top:40px;font-size:1.1rem;">${t.noResult}</p>`;
        return;
    }

    dataToRender.forEach(q => {
        const card = document.createElement("div");
        card.className = "quote-card";
        let imageHtml = q.image ? `<div class="card-banner-img" style="background-image: url('${q.image}')"></div>` : '';

        card.innerHTML = `
            ${imageHtml}
            <div class="quote-content">
                <p class="uz-text">${q.uz}</p>
                <p class="tr-text">${q.tr}</p>
                ${q.commentary ? `<div class="commentary"><strong>${t.sharh}</strong> ${q.commentary}</div>` : ''}
                <div class="actions">
                    <button class="action-btn like-btn" onclick="handleLike(${q.id})">
                        <span class="icon">❤️</span> <span class="count" id="like-count-${q.id}">${q.likes || 0}</span>
                    </button>
                    <button class="action-btn comment-btn" onclick="showFutureAlert()">
                        <span class="icon">💬</span> ${t.izoh}
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// =========================================
// 3. JONLI QIDIRUV VA FILTR
// =========================================
function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    if(!searchInput) return;
    
    const query = searchInput.value.toLowerCase();
    document.querySelectorAll(".categories button").forEach(btn => btn.classList.remove("active"));

    const filtered = proverbsDatabase.filter(item => 
        item.uz.toLowerCase().includes(query) || 
        item.tr.toLowerCase().includes(query) || 
        (item.commentary && item.commentary.toLowerCase().includes(query))
    );

    renderQuotes(filtered);
}

function filterCategory(cat, element) {
    currentCategory = cat;
    
    const searchInput = document.getElementById('searchInput');
    if(searchInput) searchInput.value = ""; 
    
    document.querySelectorAll(".categories button").forEach(btn => btn.classList.remove("active"));
    if (element) element.classList.add("active");
    
    renderQuotes();
}

// =========================================
// 4. LIKELAR VA ALERT (Xabar beruvchi oyna)
// =========================================
function handleLike(id) {
    const quoteIndex = proverbsDatabase.findIndex(q => q.id === id);
    if(quoteIndex > -1) {
        proverbsDatabase[quoteIndex].likes += 1;
        document.getElementById(`like-count-${id}`).innerText = proverbsDatabase[quoteIndex].likes;
    }
}

function showFutureAlert() {
    if(currentLang === 'uz') {
        alert("Tez kunda! Bu funksiya saytning keyingi yangilanishida qo'shiladi.");
    } else {
        alert("Yakında! Bu özellik sitenin bir sonraki güncellemesinde eklenecektir.");
    }
}

// =========================================
// 5. NAVBAR BOSHQARUVI (O'qish, Aloqa va silliq scroll)
// =========================================
function activateNav(element) {
    document.querySelectorAll('.header-nav .nav-item').forEach(el => el.classList.remove('active'));
    if(element) element.classList.add('active');
}

function scrollToRead(element) {
    activateNav(element);
    document.querySelector('.categories').scrollIntoView({behavior: 'smooth'});
}

function scrollToContact(element) {
    activateNav(element);
    document.getElementById('footer-section').scrollIntoView({behavior: 'smooth'});
}

// =========================================
// 6. TILLAR VA MAVZULAR (100% TARJIMA)
// =========================================
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("theme-toggle");
    body.classList.toggle("dark-mode");
    btn.innerText = body.classList.contains("dark-mode") ? "☀️" : "🌙";
}

function toggleLanguage() {
    const body = document.body;
    const btn = document.getElementById("lang-toggle");
    
    body.classList.toggle("tr-theme");
    
    if (body.classList.contains("tr-theme")) {
        currentLang = "tr";
        btn.innerText = "🇺🇿 UZ";
        
        if(document.getElementById("logo-text")) document.getElementById("logo-text").innerText = "UZ-TR Atasözleri";
        if(document.getElementById("nav-read")) document.getElementById("nav-read").innerText = "Oku";
        if(document.getElementById("nav-search")) document.getElementById("nav-search").innerText = "Ara";
        if(document.getElementById("nav-comments")) document.getElementById("nav-comments").innerText = "Yorumlar";
        if(document.getElementById("nav-contact")) document.getElementById("nav-contact").innerText = "İletişim";
        if(document.getElementById("auth-btn-main")) document.getElementById("auth-btn-main").innerText = "Giriş / Kayıt ol";
        
        if(document.getElementById("hero-title")) document.getElementById("hero-title").innerText = "Özbek ve Türk Atasözleri Sınıflandırması";
        if(document.getElementById("hero-desc")) document.getElementById("hero-desc").innerText = "Oynisa Xojiyeva tarafından hazırlanan sözlük temelinde kurulan, iki kardeş halkın asırlık aynı, benzer ve özgün atasözleri koleksiyonu.";
        if(document.getElementById("hero-btn")) document.getElementById("hero-btn").innerText = "Okumaya başla";

        const searchInput = document.getElementById("searchInput");
        if(searchInput) searchInput.placeholder = "Atasözü veya kelime girin...";

        if(document.getElementById("footer-copyright")) document.getElementById("footer-copyright").innerText = "© 2026 UZ-TR Atasözleri. Derleyen ve çeviren: Oynisa Xojiyeva (2025).";
        if(document.getElementById("footer-uni-text")) document.getElementById("footer-uni-text").innerText = "Ali Şir Nevai Taşkent Devlet Özbek Dili ve Edebiyatı Üniversitesi:";
        if(document.getElementById("footer-contact")) document.getElementById("footer-contact").innerText = "Ek öneri ve sorularınız için | Tel: +998 99 115 25 55";
        if(document.getElementById("footer-tg")) document.getElementById("footer-tg").innerText = "Telegram Bot üzerinden takip edin";

        updateCategoryButtons(["🔥 En İyiler", "🔄 Aynı", "✨ Benzer", "🎯 Özgün"]);
    } else {
        currentLang = "uz";
        btn.innerText = "🇹🇷 TR";
        
        if(document.getElementById("logo-text")) document.getElementById("logo-text").innerText = "UZ-TR Maqollar";
        if(document.getElementById("nav-read")) document.getElementById("nav-read").innerText = "O'qish";
        if(document.getElementById("nav-search")) document.getElementById("nav-search").innerText = "Qidirish";
        if(document.getElementById("nav-comments")) document.getElementById("nav-comments").innerText = "Izohlar";
        if(document.getElementById("nav-contact")) document.getElementById("nav-contact").innerText = "Aloqa"; 
        if(document.getElementById("auth-btn-main")) document.getElementById("auth-btn-main").innerText = "Kirish / Ro'yxatdan o'tish";
        
        if(document.getElementById("hero-title")) document.getElementById("hero-title").innerText = "O'zbek va Turk Maqollarining Tasnifi";
        if(document.getElementById("hero-desc")) document.getElementById("hero-desc").innerText = "Oynisa Xojiyeva tomonidan tuzilgan lug'at asosida shakllantirilgan, ikki qardosh xalqning asriy bir xil, o'xshash va o'ziga xos maqollari jamlanmasi.";
        if(document.getElementById("hero-btn")) document.getElementById("hero-btn").innerText = "Mutolaani boshlash";

        const searchInput = document.getElementById("searchInput");
        if(searchInput) searchInput.placeholder = "Maqol yoki so'z kiriting...";

        if(document.getElementById("footer-copyright")) document.getElementById("footer-copyright").innerText = "© 2026 UZ-TR Maqollar. Tuzuvchi va tarjimon: Oynisa Xojiyeva (2025).";
        if(document.getElementById("footer-uni-text")) document.getElementById("footer-uni-text").innerText = "Alisher Navoiy nomidagi Toshkent davlat o'zbek tili va adabiyoti universiteti:";
        if(document.getElementById("footer-contact")) document.getElementById("footer-contact").innerText = "Qo'shimcha taklif va savollar uchun | Tel: +998 99 115 25 55";
        if(document.getElementById("footer-tg")) document.getElementById("footer-tg").innerText = "Telegram Bot orqali kuzating";

        updateCategoryButtons(["🔥 Top Maqollar", "🔄 Bir xil", "✨ O'xshash", "🎯 O'ziga xos"]);
    }
    
    renderQuotes(); 
}

function updateCategoryButtons(labels) {
    const buttons = document.querySelectorAll(".categories button");
    buttons.forEach((btn, idx) => {
        btn.innerHTML = labels[idx];
    });
}