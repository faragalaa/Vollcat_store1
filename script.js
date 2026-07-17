// 🔑 الرقم السري الافتراضي لفتح لوحة التحكم
const ADMIN_PASSWORD = "123"; 

// 📦 مصفوفة المنتجات الأساسية لمتجر Vollcat
let products = [
    {
        id: 1,
        title: "تيشرت أوفر سايز قطن مميز",
        price: "350 ج.م",
        category: "oversized",
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "تيشرت بكسرات تصميم حصري",
        price: "420 ج.م",
        category: "pleated",
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "تيشرت كاجوال مطبوع",
        price: "380 ج.م",
        category: "oversized",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "طقم ملابس بكسرات قطعتين",
        price: "750 ج.م",
        category: "pleated",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop"
    }
];

// تحميل المنتجات المخزنة مسبقاً من المتصفح إن وجدت
if (localStorage.getItem('vollcat_products')) {
    products = JSON.parse(localStorage.getItem('vollcat_products'));
}

// دالة بناء وعرض المنتجات ديناميكياً
function displayProducts(productsToRender) {
    const container = document.getElementById('products-container');
    container.innerHTML = "";
    
    productsToRender.forEach(prod => {
        const cardHTML = `
            <div class="product-card" data-category="${prod.category}" onclick="openCheckout('${prod.title}', '${prod.price}')">
                <div class="product-img-holder" style="background-image: url('${prod.image}');">
                    <button class="delete-btn-admin hidden" onclick="event.stopPropagation(); deleteProduct(${prod.id})" style="position:absolute; top:10px; left:10px; background:#ff2a2a; border:none; color:white; padding:6px 10px; border-radius:8px; font-weight:bold; font-size:0.75rem; cursor:pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">حذف ❌</button>
                </div>
                <div class="product-details">
                    <h3 class="prod-title">${prod.title}</h3>
                    <div class="prod-price">${prod.price}</div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
    
    // إظهار أزرار الحذف إذا كان المشرف مسجل دخوله حالياً
    if(sessionStorage.getItem('isAdminLoggedIn') === 'true') {
        document.querySelectorAll('.delete-btn-admin').forEach(btn => btn.classList.remove('hidden'));
    }
}

// عرض المنتجات وتفعيل الميزات عند فتح الصفحة
window.onload = function() {
    displayProducts(products);
    startUrgencyTimer();
    setInterval(triggerLivePurchaseNotification, 45000); // إشعار شراء تفاعلي كل 45 ثانية
};

// ⏱️ ميزة العداد التنازلي للشحن المجاني
function startUrgencyTimer() {
    let hours = 2;
    let minutes = 45;
    let seconds = 10;
    
    setInterval(() => {
        if (seconds > 0) {
            seconds--;
        } else {
            seconds = 59;
            if (minutes > 0) {
                minutes--;
            } else {
                minutes = 59;
                if (hours > 0) {
                    hours--;
                }
            }
        }
        const hStr = hours < 10 ? '0' + hours : hours;
        const mStr = minutes < 10 ? '0' + minutes : minutes;
        const sStr = seconds < 10 ? '0' + seconds : seconds;
        document.getElementById('countdown-timer').innerText = `${hStr}:${mStr}:${sStr}`;
    }, 1000);
}

// 📢 ميزة إشعارات الشراء المباشرة والوهمية (تفاعلية لزيادة الثقة)
const names = ["أحمد", "محمد", "ياسين", "عبد الله", "مصطفى", "زياد", "كريم"];
const cities = ["الإسكندرية", "البحيرة", "الشرقية", "القاهرة", "الجيزة", "المنصورة", "طنطا"];
const items = ["تيشرت بكسرات أسود", "تيشرت أوفر سايز مميز", "طقم ملابس بكسرات كامل", "تيشرت كاجوال مطبوع"];

function triggerLivePurchaseNotification() {
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    const randomItem = items[Math.floor(Math.random() * items.length)];
    
    const toast = document.getElementById('live-purchase-notification');
    document.getElementById('toast-text').innerText = `قام ${randomName} من ${randomCity} بشراء ${randomItem} قبل قليل 🎉`;
    
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 6000); // يختفي بعد 6 ثواني
}

// 🔍 ميزة البحث السريع عن المنتجات
function toggleSearchBar() {
    const bar = document.getElementById('search-bar-container');
    bar.classList.toggle('hidden');
}

function handleSearch() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = products.filter(p => p.title.toLowerCase().includes(query));
    displayProducts(filtered);
}

// فتح لوحة تحكم المشرف بالباسوورد
function openAdminPanel() {
    if (sessionStorage.getItem('isAdminLoggedIn') === 'true') {
        document.getElementById('admin-panel').classList.remove('hidden');
    } else {
        const password = prompt("أدخل الرقم السري للمشرف لفتح لوحة التحكم:");
        if (password === ADMIN_PASSWORD) {
            sessionStorage.setItem('isAdminLoggedIn', 'true');
            document.getElementById('admin-panel').classList.remove('hidden');
            displayProducts(products); // لتنشيط ظهور أزرار الحذف فوراً
        } else if (password !== null) {
            alert("رقم سري خاطئ! حاول مجدداً يا بطل.");
        }
    }
}

function closeAdminPanel() {
    document.getElementById('admin-panel').classList.add('hidden');
}

// إضافة منتج جديد
function addNewProduct() {
    const title = document.getElementById('new-prod-title').value;
    const price = document.getElementById('new-prod-price').value;
    const img = document.getElementById('new-prod-img').value;
    const cat = document.getElementById('new-prod-cat').value;
    
    if(!title || !price || !img) {
        alert("تأكد من كتابة كل تفاصيل المنتج (الاسم، السعر، رابط الصورة)!");
        return;
    }
    
    const newProduct = {
        id: Date.now(),
        title: title,
        price: price,
        category: cat,
        image: img
    };
    
    products.push(newProduct);
    localStorage.setItem('vollcat_products', JSON.stringify(products));
    displayProducts(products);
    
    // تفريغ الحقول بعد الإضافة
    document.getElementById('new-prod-title').value = "";
    document.getElementById('new-prod-price').value = "";
    document.getElementById('new-prod-img').value = "";
    
    alert("تمت إضافة الموديل للموقع بنجاح! 🎉");
}

// حذف منتج
function deleteProduct(id) {
    if(confirm("هل أنت متأكد من رغبتك في حذف هذا الموديل؟")) {
        products = products.filter(p => p.id !== id);
        localStorage.setItem('vollcat_products', JSON.stringify(products));
        displayProducts(products);
    }
}

// نسخ مصفوفة الكود المحدث لحفظها بملف Acode ورفعها على GitHub
function exportCodeForAcode() {
    const generatedCode = `let products = ${JSON.stringify(products, null, 4)};`;
    
    navigator.clipboard.writeText(generatedCode).then(() => {
        alert("📋 تم نسخ مصفوفة المنتجات الجديدة بنجاح!\n\nافتح الآن تطبيق Acode ثم ملف script.js، واستبدل كود المنتجات القديم (من السطر 5 إلى 35 تقريباً) بهذا الكود الجديد، ثم ارفعه لـ GitHub Pages ليراه كل زبائنك بشكل دائم!");
    }).catch(err => {
        alert("حدث خطأ في النسخ التلقائي، يرجى نسخ الكود يدوياً.");
    });
}

// تصفية المنتجات حسب الأقسام
function filterProducts(category) {
    const chips = document.querySelectorAll('.cat-chip');
    chips.forEach(chip => chip.classList.remove('active'));
    event.target.classList.add('active');

    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// فتح نافذة شراء المنتج
let selectedProductName = "";
let selectedProductPrice = "";
let currentSize = "S";
let currentColor = "أسود";
let finalPriceToSend = "";

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCheckout(name, price) {
    selectedProductName = name;
    selectedProductPrice = price;
    finalPriceToSend = price;
    
    document.getElementById('selected-product-name').innerText = name;
    document.getElementById('selected-product-price').innerText = price;
    document.getElementById('selected-product-price').classList.remove('original-slashed');
    document.getElementById('discounted-price').classList.add('hidden');
    document.getElementById('coupon-code').value = "";
    document.getElementById('coupon-message').innerText = "";
    
    document.getElementById('checkout-section').classList.remove('hidden');
    document.body.style.overflow = "hidden";
}

function closeCheckout() {
    document.getElementById('checkout-section').classList.add('hidden');
    document.body.style.overflow = "auto";
}

// 📏 تشغيل حاسبة المقاسات التفاعلية للزبون
function toggleSizeCalculator() {
    const calc = document.getElementById('size-calc-inputs');
    calc.classList.toggle('hidden');
}

function calculateMySize() {
    const weight = parseInt(document.getElementById('calc-weight').value);
    const height = parseInt(document.getElementById('calc-height').value);
    const resultText = document.getElementById('size-calc-result');
    
    if(!weight || !height) {
        resultText.innerText = "اكتب طولك ووزنك مظبوط الأول يا بطل! 😅";
        return;
    }
    
    let suggestedSize = "L";
    if (weight < 60) {
        suggestedSize = "S";
    } else if (weight >= 60 && weight < 73) {
        suggestedSize = "M";
    } else if (weight >= 73 && weight < 85) {
        suggestedSize = "L";
    } else if (weight >= 85 && weight < 95) {
        suggestedSize = "XL";
    } else {
        suggestedSize = "XXL";
    }
    
    resultText.innerText = `💡 مقاسك المقترح في تشكيلة Vollcat هو: ${suggestedSize}`;
    
    // تحديد المقاس تلقائياً في خيارات الفورمة للزبون
    const buttons = document.querySelectorAll('#sizes-container .option-button');
    buttons.forEach(btn => {
        if(btn.innerText === suggestedSize) {
            selectSize(btn, suggestedSize);
        }
    });
}

function selectSize(buttonElement, size) {
    const parent = buttonElement.parentElement;
    parent.querySelectorAll('.option-button').forEach(btn => btn.classList.remove('selected'));
    buttonElement.classList.add('selected');
    currentSize = size;
}

function selectColor(buttonElement, color) {
    const parent = buttonElement.parentElement;
    parent.querySelectorAll('.option-button').forEach(btn => btn.classList.remove('selected'));
    buttonElement.classList.add('selected');
    currentColor = color;
}

// 🎟️ تشغيل كود الخصم (كوبون) وتحديث السعر
function applyCoupon() {
    const code = document.getElementById('coupon-code').value.trim().toUpperCase();
    const msg = document.getElementById('coupon-message');
    const priceDisplay = document.getElementById('selected-product-price');
    const discountDisplay = document.getElementById('discounted-price');
    
    // استخراج الرقم من سعر المنتج الأصلي (مثلاً: 350 ج.م -> 350)
    const originalPriceNum = parseInt(selectedProductPrice.replace(/[^0-9]/g, ''));
    
    if (code === "VOLLCAT10" || code === "FARAG10") {
        const discountedValue = Math.round(originalPriceNum * 0.9); // خصم 10%
        priceDisplay.classList.add('original-slashed');
        discountDisplay.innerText = `${discountedValue} ج.م (تطبيق خصم 10%!)`;
        discountDisplay.classList.remove('hidden');
        finalPriceToSend = `${discountedValue} ج.م (باستخدام كوبون الخصم: ${code})`;
        msg.style.color = "var(--neon-yellow)";
        msg.innerText = "تم تطبيق الخصم بنجاح يا وحش! 🎉";
    } else {
        msg.style.color = "red";
        msg.innerText = "الكود ده مش شغال أو منتهي الصلاحية! ❌";
    }
}

// إرسال الطلب عبر واتساب للزبون
function sendOrderToWhatsApp() {
    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;
    const address = document.getElementById('customer-address').value;
    
    if(!name.trim() || !phone.trim() || !address.trim()) {
        alert("من فضلك أكمل كتابة الاسم والهاتف والعنوان لشحن القطعة!");
        return;
    }
    
    // 🔴 استبدل الرقم التالي برقم موبايلك الحقيقي لاستقبال الأوردرات
    const myPhone = "01038869600"; 
    
    const message = `⚡ طلب جديد من VOLLCAT STORE ⚡\n` +
                    `=========================\n` +
                    `👕 القطعة المطلوبة: ${selectedProductName}\n` +
                    `💰 السعر النهائي: ${finalPriceToSend}\n\n` +
                    `📐 المقاس: ${currentSize}\n` +
                    `🎨 اللون المختار: ${currentColor}\n` +
                    `=========================\n` +
                    `👤 اسم المستلم: ${name}\n` +
                    `📞 الهاتف: ${phone}\n` +
                    `📍 عنوان الشحن: ${address}\n\n` +
                    `📌 نرجو تأكيد الطلب من طرفكم وبدء التجهيز!`;
                    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${myPhone}?text=${encodedMessage}`, '_blank');
}