// برومبتات الشيخ - سكريبت الأدمن (مع Firebase)

// بيانات الأدمن
const ADMIN_EMAIL = 'admin';
const ADMIN_PASSWORD = 'admin';

// متغيرات Firestore
let db;
let app;
let prompts = { births: [], deaths: [] };

// ========================================
// تهيئة Firebase
// ========================================
async function initFirebase() {
    try {
        // استيراد Firebase
        const { initializeApp: initApp } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js");
        const { getFirestore, getDocs, collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js");
        
        const firebaseConfig = {
            apiKey: "AIzaSyDD-0GqkMbl9IdVvn-eUJ18FOHHYR14fAw",
            authDomain: "sheikh-prompts-bh.firebaseapp.com",
            projectId: "sheikh-prompts-bh",
            storageBucket: "sheikh-prompts-bh.firebasestorage.app",
            messagingSenderId: "345266716259",
            appId: "1:345266716259:web:621d39b878104ed9a9c256"
        };
        
        app = initApp(firebaseConfig);
        db = getFirestore(app);
        
        console.log("✅ Firebase متصل!");
        return { getFirestore, getDocs, collection, addDoc, updateDoc, deleteDoc, doc };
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
        
        console.log("✅ تم جلب البرومبتات:", prompts);
    } catch (error) {
        console.error("خطأ في جلب البرومبتات:", error);
    }
}

// ========================================
// تسجيل دخول الأدمن
// ========================================
document.addEventListener('DOMContentLoaded', async function() {
    const loginForm = document.getElementById('loginForm');
    
    // تهيئة Firebase أولاً
    const firestore = await initFirebase();
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
                sessionStorage.setItem('adminLoggedIn', 'true');
                window.location.href = 'dashboard.html';
            } else {
                document.getElementById('errorMsg').style.display = 'block';
            }
        });
    }
    
    // التحقق من تسجيل دخول الأدمن
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (window.location.pathname.includes('dashboard.html') && !isLoggedIn) {
        window.location.href = 'admin-login.html';
        return;
    }
    
    // تحميل البرومبتات في لوحة التحكم
    if (document.getElementById('promptsContainer') && firestore) {
        await loadPromptsFromFirebase(firestore);
        renderPrompts();
        
        // تحديث تلقائي عند تغيير البيانات
        onSnapshot(collection(db, "prompts"), () => {
            loadPromptsFromDatabase(firestore);
            renderPrompts();
        });
    }
});

// ========================================
// نموذج إضافة/تعديل برومبت
// ========================================
if (document.getElementById('promptForm')) {
    document.getElementById('promptForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const firestore = await initFirebase();
        if (!db) {
            alert("خطأ في الاتصال بـ Firebase");
            return;
        }
        
        const name = document.getElementById('promptName').value;
        const category = document.getElementById('promptCategory').value;
        const text = document.getElementById('promptText').value;
        const editId = document.getElementById('editId').value;
        
        if (editId) {
            // تحديث برومبت موجود
            const promptDoc = doc(db, "prompts", editId);
            await updateDoc(promptDoc, {
                name: name,
                text: text
            });
        } else {
            // إضافة برومبت جديد
            await addDoc(collection(db, "prompts"), {
                name: name,
                text: text,
                category: category,
                createdAt: new Date().toISOString()
            });
        }
        
        await loadPromptsFromFirebase(firestore);
        renderPrompts();
        resetForm();
        alert("✅ تم الحفظ بنجاح!");
    });
}

// ========================================
// عرض البرومبتات
// ========================================
function renderPrompts() {
    const container = document.getElementById('promptsContainer');
    let allPrompts = [];
    
    if (currentFilter === 'all') {
        allPrompts = [...prompts.births, ...prompts.deaths];
    } else {
        allPrompts = prompts[currentFilter];
    }
    
    if (allPrompts.length === 0) {
        container.innerHTML = '<div class="no-data">لا توجد برومبتات</div>';
        return;
    }
    
    container.innerHTML = allPrompts.map(p => `
        <div class="prompt-item ${p.category || 'births'}">
            <div class="prompt-info">
                <h3>${p.name}</h3>
                <p>${p.text.substring(0, 80)}${p.text.length > 80 ? '...' : ''}</p>
                <span class="category ${p.category || 'births'}">${(p.category || 'births') === 'births' ? 'مواليد' : 'وفيات'}</span>
            </div>
            <div class="prompt-actions">
                <button class="edit-btn" onclick="editPrompt('${p.id}', '${p.category || 'births'}')">
                    <i class="fas fa-edit"></i> تعديل
                </button>
                <button class="delete-btn" onclick="deletePrompt('${p.id}', '${p.category || 'births'}')">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </div>
        </div>
    `).join('');
}

let currentFilter = 'all';

// تصفية البرومبتات
function filterPrompts(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderPrompts();
}

// تعديل بروم��ت
function editPrompt(id, category) {
    const promptArray = prompts[category] || prompts.births;
    const prompt = promptArray.find(p => p.id === id);
    if (prompt) {
        document.getElementById('editId').value = id;
        document.getElementById('promptName').value = prompt.name;
        document.getElementById('promptCategory').value = category;
        document.getElementById('promptText').value = prompt.text;
    }
}

// حذف برومبت
async function deletePrompt(id, category) {
    if (confirm('هل أنت متأكد من حذف هذا البرومبت؟')) {
        const firestore = await initFirebase();
        if (!db) return;
        
        await deleteDoc(doc(db, "prompts", id));
        await loadPromptsFromFirebase(firestore);
        renderPrompts();
        alert("✅ تم الحذف بنجاح!");
    }
}

// إعادة تعيين النموذج
function resetForm() {
    document.getElementById('editId').value = '';
    document.getElementById('promptName').value = '';
    document.getElementById('promptText').value = '';
}

// خروج
function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    window.location.href = 'admin-login.html';
}

// دالة إضافية لجلب البرومبتات
async function loadPromptsFromDatabase(firestore) {
    await loadPromptsFromFirebase(firestore);
}
