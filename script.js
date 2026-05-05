/**
 * برومبتات الشيخ - السكريبت الرئيسي (مع Firebase)
 */

let db;
let prompts = { births: [], deaths: [] };

// ========================================
// تهيئة Firebase
// ========================================
async function initFirebase() {
    try {
        const { initializeApp: initApp } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js");
        const { getFirestore, getDocs, collection, onSnapshot } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js");
        
        const firebaseConfig = {
            apiKey: "AIzaSyDD-0GqkMbl9IdVvn-eUJ18FOHHYR14fAw",
            authDomain: "sheikh-prompts-bh.firebaseapp.com",
            projectId: "sheikh-prompts-bh",
            storageBucket: "sheikh-prompts-bh.firebasestorage.app",
            messagingSenderId: "345266716259",
            appId: "1:345266716259:web:621d39b878104ed9a9c256"
        };
        
        const app = initApp(firebaseConfig);
        db = getFirestore(app);
        
        console.log("✅ Firebase متصل!");
        return { getFirestore, getDocs, collection, onSnapshot };
    } catch (error) {
        console.error("❌ خطأ في Firebase:", error);
        return null;
    }
}

// ========================================
// جلب البرومبتات من Firebase
// ========================================
async function loadPromptsFromFirebase(firestore) {
    if (!db) return;
    
    try {
        const promptsRef = collection(db, "prompts");
        const snapshot = await getDocs(promptsRef);
        
        prompts.births = [];
        prompts.deaths = [];
        
        snapshot.forEach(docSnap => {
            const data = docSnap.data();
            const promptData = { id: docSnap.id, name: data.name, text: data.text, category: data.category };
            
            if (data.category === "births") {
                prompts.births.push(promptData);
            } else {
                prompts.deaths.push(promptData);
            }
        });
        
        console.log("✅ تم جلب البرومبتات من Firebase:", prompts);
        
        // عرض البرومبتات
        renderBirthsCards();
        renderDeathsCards();
    } catch (error) {
        console.error("خطأ في جلب البرومبتات:", error);
    }
}

// ========================================
// عرض بطاقات المواليد
// ========================================
function renderBirthsCards() {
    const container = document.getElementById('births');
    if (!container) return;
    
    const grid = container.querySelector('.cards-grid');
    if (!grid) return;
    
    if (prompts.births.length === 0) {
        grid.innerHTML = '<div class="no-data">لا توجد برومبتات للمواليد</div>';
        return;
    }
    
    grid.innerHTML = prompts.births.map(p => `
        <div class="card">
            <div class="card-preview green-gold">
                <i class="fas fa-star-and-crescent"></i>
            </div>
            <h3 class="card-title">${p.name}</h3>
            <button class="copy-btn" data-prompt="${p.text}">
                <i class="fas fa-copy"></i>
                <span>نسخ البرومبت</span>
            </button>
        </div>
    `).join('');
    
    // إعادة إضافة مستمعي الأحداث
    attachCopyListeners();
}

// ========================================
// عرض ��طاقات الوفيات
// ========================================
function renderDeathsCards() {
    const container = document.getElementById('deaths');
    if (!container) return;
    
    const grid = container.querySelector('.cards-grid');
    if (!grid) return;
    
    if (prompts.deaths.length === 0) {
        grid.innerHTML = '<div class="no-data">لا توجد برومبتات للوفيات</div>';
        return;
    }
    
    grid.innerHTML = prompts.deaths.map(p => `
        <div class="card">
            <div class="card-preview black-red">
                <i class="fas fa-flag"></i>
            </div>
            <h3 class="card-title">${p.name}</h3>
            <button class="copy-btn" data-prompt="${p.text}">
                <i class="fas fa-copy"></i>
                <span>نسخ البرومبت</span>
            </button>
        </div>
    `).join('');
    
    // إعادة إضافة مستمعي الأحداث
    attachCopyListeners();
}

// ========================================
// نسخ البرومبت
// ========================================
function attachCopyListeners() {
    const copyBtns = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toast');
    
    copyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const prompt = this.getAttribute('data-prompt');
            const originalText = this.innerHTML;
            
            // نسخ إلى الحافظة
            navigator.clipboard.writeText(prompt).then(() => {
                // عرض الإشعار
                toast.classList.add('show');
                
                // تغيير نص الزر
                this.innerHTML = '<i class="fas fa-check"></i><span>تم النسخ!</span>';
                this.style.background = '#25D366';
                
                // إعادة تعيين بعد 2 ثانية
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = '';
                    toast.classList.remove('show');
                }, 2000);
            });
        });
    });
}

// ========================================
// تبديل التبويبات
// ========================================
document.addEventListener('DOMContentLoaded', async function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const toast = document.getElementById('toast');
    
    // تهيئة Firebase وجلب البرومبتات
    const firestore = await initFirebase();
    if (firestore) {
        await loadPromptsFromFirebase(firestore);
        
        // الاستماع للتغييرات في الوقت الفعلي
        onSnapshot(collection(db, "prompts"), () => {
            loadPromptsFromFirebase(firestore);
        });
    }
    
    // تبديل التبويبات
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // إزالة التنشيط من جميع الأزرار
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // تنشيط الزر المحدد
            this.classList.add('active');
            
            // إخفاء جميع المحتويات
            tabContents.forEach(content => content.classList.remove('active'));
            
            // إظهار المحتوى المحدد
            document.getElementById(tabId).classList.add('active');
        });
    });
});

// ========================================
// WhatsApp
// ========================================
const whatsappBtn = document.querySelector('.whatsapp-btn');
if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function() {
        console.log('WhatsApp تم النقر على زر');
    });
}
