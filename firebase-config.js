// ========================================
// ========================================
// برومبتات الشيخ - Firebase Configuration
// ========================================

// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

// ============================================================================
// Firebase Configuration - Sheikh Prompts BH
// ============================================================================
const firebaseConfig = {
    apiKey: "AIzaSyDD-0GqkMbl9IdVvn-eUJ18FOHHYR14fAw",
    authDomain: "sheikh-prompts-bh.firebaseapp.com",
    projectId: "sheikh-prompts-bh",
    storageBucket: "sheikh-prompts-bh.firebasestorage.app",
    messagingSenderId: "345266716259",
    appId: "1:345266716259:web:621d39b878104ed9a9c256"
};

// Initialize Firebase
let db;
try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    console.log("✅ Firebase متصل بنجاح!");
} catch (error) {
    console.error("❌ خطأ في الاتصال بـ Firebase:", error);
}

// ========================================
// Functions للتعامل مع Firestore
// ========================================

// جلب جميع البرومبتات
async function getAllPrompts() {
    if (!db) return null;
    
    try {
        const promptsRef = collection(db, "prompts");
        const snapshot = await getDocs(promptsRef);
        
        const prompts = { births: [], deaths: [] };
        
        snapshot.forEach(doc => {
            const data = doc.data();
            if (data.category === "births") {
                prompts.births.push({ id: doc.id, ...data });
            } else {
                prompts.deaths.push({ id: doc.id, ...data });
            }
        });
        
        return prompts;
    } catch (error) {
        console.error("خطأ في جلب البرومبتات:", error);
        return null;
    }
}

// إضافة برومبت جديد
async function addPrompt(name, text, category) {
    if (!db) return null;
    
    try {
        const promptsRef = collection(db, "prompts");
        const docRef = await addDoc(promptsRef, {
            name: name,
            text: text,
            category: category,
            createdAt: new Date().toISOString()
        });
        return docRef.id;
    } catch (error) {
        console.error("خطأ في إضافة البرومبت:", error);
        return null;
    }
}

// تحديث برومبت
async function updatePrompt(id, name, text) {
    if (!db) return null;
    
    try {
        const promptDoc = doc(db, "prompts", id);
        await updateDoc(promptDoc, {
            name: name,
            text: text
        });
        return true;
    } catch (error) {
        console.error("خطأ في تحديث البرومبت:", error);
        return null;
    }
}

// حذف برومبت
async function deletePrompt(id) {
    if (!db) return null;
    
    try {
        const promptDoc = doc(db, "prompts", id);
        await deleteDoc(promptDoc);
        return true;
    } catch (error) {
        console.error("خطأ في حذف البرومبت:", error);
        return null;
    }
}

// ========================================
// للتخزين المحلي (Fallback)
// ========================================
function loadFromLocalStorage() {
    const stored = localStorage.getItem('sheikhPrompts');
    return stored ? JSON.parse(stored) : null;
}

function saveToLocalStorage(data) {
    localStorage.setItem('sheikhPrompts', JSON.stringify(data));
}
