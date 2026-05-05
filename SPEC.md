# برومبتات الشيخ - تصميم إعلانات المأتم

## 1. Project Overview

**Project Name**: برومبتات الشيخ
**Project Type**: Static Website (Single Page Application)
**Core Functionality**: A website that provides ready-made AI prompts for designing Shia religious event announcements (births and deaths/ma'atam)
**Target Users**: Shia community members who want to create professional announcements using AI tools like ChatGPT or Gemini

---

## 2. UI/UX Specification

### 2.1 Layout Structure

**Header**:
- Logo/Title: "برومبتات الشيخ"
- Subtitle: "صمم إعلانك بذكاء الاصطناعي"

**Main Content**:
- Two tab buttons: "المواليد" and "الوفيات"
- Grid of design cards (3 columns desktop, 2 tablet, 1 mobile)

**WhatsApp Button**:
- Floating button in top-right corner

**Footer**:
- Contact information

### 2.2 Responsive Breakpoints

- **Desktop**: > 1024px (3 columns)
- **Tablet**: 768px - 1024px (2 columns)
- **Mobile**: < 768px (1 column)

### 2.3 Visual Design

**Births Section Theme**:
- Primary: `#1a5f2a` (Islamic Green)
- Secondary: `#d4af37` (Gold)
- Background: Light cream `#f9f6ed`
- Accent: `#2d7d46`

**Deaths Section Theme**:
- Primary: `#1a1a1a` (Black)
- Secondary: `#8b0000` (Dark Red)
- Background: `#1a1a1a` (Dark)
- Accent: `#b22222`

**Typography**:
- Title Font: "Cairo" (Google Fonts)
- Body Font: "Tajawal" (Google Fonts)
- Heading Size: 2.5rem
- Subheading: 1.5rem
- Body: 1rem
- Card Title: 1.2rem

**Spacing System**:
- Section padding: 3rem
- Card padding: 1.5rem
- Grid gap: 1.5rem
- Component margin: 1rem

**Visual Effects**:
- Card hover: translateY(-5px) + box-shadow
- Button hover: brightness increase
- Smooth transitions: 0.3s ease
- Copy success: toast notification

### 2.4 Components

**Tab Buttons**:
- Active state: filled background
- Inactive state: outlined
- Hover: subtle glow

**Design Cards**:
- Image placeholder (gradient)
- Title
- Copy Prompt button
- States: default, hover, copied

**Toast Notification**:
- "تم نسخ البرومبت"
- Appears on successful copy
- Auto-hide after 2 seconds

**WhatsApp Button**:
- Fixed position
- Green color
- Icon + text

---

## 3. Functionality Specification

### 3.1 Core Features

1. **Tab Navigation**
   - Two tabs: "المواليد" and "الوفيات"
   - Click to switch between sections
   - Active tab highlighted

2. **Design Display**
   - Grid of 6 cards per section
   - Each card shows:
     - Design preview (colored gradient placeholder)
     - Design name
     - Copy button

3. **Copy Prompt**
   - Click "نسخ البرومبت" button
   - Prompt text copied to clipboard
   - Toast notification appears: "تم نسخ البرومبت"
   - Button text changes briefly

4. **WhatsApp Contact**
   - Click button opens WhatsApp
   - URL: https://wa.me/97338800533

### 3.2 Prompts Content

**المواليد (Births) Designs**:

1. مولد الإمام علي
   - Prompt: "تصميم إعلان مولدPrince Imam Ali بأسلوب إسلامي فاخر، ألوان ذهبية وخضراء، الخط عربي واضح، زخاتات إسلامية، خلفية ذهبية متدرجة"

2. مولد السيدة فاطمة
   - Prompt: "تصميم إعلان مولدLady Fatimah بأسلوب إسلامي أنيق، ألوان وردية وذهبية، الخط عربي واضح، زخات إسلامية دقيقة، خلفية وردية متدرجة"

3. مولد أمير المؤمنين
   - Prompt: "تصميم إعلان مولدأمير المؤمنين Imam Ali بأسلوب إسلامي ملكي، ألوان خضراء وذهبية، الخط عربي فاخر، زخات إسلامية, خلفية خضراء متدرجة"

4. احتفال ديني
   - Prompt: "تصميم إعلان احتفال ديني بأسلوب إسلامي مبهج،ألوان أخضر وذهبي، الخط عربي جميل، زخاتات احتفالية، خلفية متدرجة"

5. مولد النبي
   - Prompt: "تصميم إعلان مولد النبي محمد بأسلوب إسلامي ضيائي، ألوان ذهبية وخضراء داكنة، الخط عربي النسخ، زخات نورانية، خلفية ذهبية متدرجة"

6. ليلة المعراج
   - Prompt: "تصميم إعلان ليلة المعراج بأسلوب إسلامي روحي، ألوان زرقاء وذهبية، الخط عربي جميل، زخاتالنور، خلفية متدرجة"

**الوفيات (Deaths) Designs**:

1. استشهاد الإمام الحسين
   - Prompt: "تصميم إعلان استشهاد Imam Hussein بأسلوب حزين إسلامي، ألوان سوداء وحمراء، الخط العربي الفارسي،زخات كربلاء, خلفية سوداء متدرجة"

2. معركة كربلاء
   - Prompt: "تصميم إعلان ذكرى معركة كربلاء بأسلوب إسلامي حزين، ألوان سوداء وحمراء داكنة، الخط العربي,زخات إسلامية, خلفية سوداء"

3. مجلس حسيني
   - Prompt: "تصميم إعلان مجلس حسيني بأسلوب إسلامي التقليدي، ألوان سوداء وذهبية، الخط العربي الواضح،زخات إسلامية, خلفية سوداء متدرجة"

4. رحيل عالم ديني
   - Prompt: "تصميم إعلان رحيل عالم ديني بأسلوب إسلاميوقور، ألوان سوداء,dark green, الخط العربي,زخات إسلامية, خلفية سوداء"

5. الذكرى السنوية
   - Prompt: "تصميم إعلان ذكرى سنوية لأحد العلماء بأسلوب إسلاميوقور، ألوان سوداء وبيضاء، الخط العربي,kufi زخات, خلفية رمادية داكنة"

6. شهادة腾
   - Prompt: "تصميم إعلان شهادة martyr بأسلوب إسلامي بطولي، ألوان حمراء وسوداء، الخط العربيالعريض،زخات إسلامية, خلفية متدرجة"

### 3.3 User Interactions

1. **Tab Click** → Switch active section
2. **Card Hover** → Visual feedback
3. **Copy Button Click** → Copy to clipboard + show toast
4. **WhatsApp Button Click** → Open WhatsApp

### 3.4 Edge Cases

- Clipboard API fallback for older browsers
- Touch device support for copy function

---

## 4. Acceptance Criteria

### Visual Checkpoints:
- [ ] Header displays correctly with title
- [ ] Tabs switch between sections
- [ ] Cards display in grid (3/2/1 columns based on screen)
- [ ] Colors match specification for each section
- [ ] Fonts load correctly (Cairo + Tajawal)
- [ ] WhatsApp button visible and functional
- [ ] Footer displays contact info

### Functional Checkpoints:
- [ ] Tab switching works correctly
- [ ] Copy button copies prompt to clipboard
- [ ] Toast notification appears and disappears
- [ ] WhatsApp link opens correctly
- [ ] Responsive design works at all breakpoints

---

## 5. Technical Implementation

**Files**:
- `index.html` - Main HTML structure
- `styles.css` - All styling
- `script.js` - Interactive functionality

**External Resources**:
- Google Fonts: Cairo, Tajawal
- Font Awesome (for icons)
- WhatsApp icon

**Browser Support**:
- Chrome, Firefox, Safari, Edge (latest versions)
