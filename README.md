<p align="center">
  <img src="assets/banner.png" alt="DS Finals Prep: exam practice for DS550, DS610 and DS620" width="100%">
</p>

<p align="center">
  <a href="https://ds-finals-prep.pages.dev"><b>ds-finals-prep.pages.dev</b></a>
  &nbsp;·&nbsp; <a href="#english">English</a>
</p>

<div dir="rtl" align="right">

# DS Finals Prep

منصة تدريب صمّمتها وبنيتها للتحضير للاختبارات النهائية في ثلاثة مقررات لعلم البيانات. كل مقرر برج، وكل وحدة طابق يضيء حين تجيب عن 80% من أسئلته إجابة صحيحة.

| المقرر | الموضوع | الوحدات | أسئلة الاختيار من متعدد |
|---|---|---|---|
| **DS550** | تعلّم الآلة | 13 | 516 |
| **DS610** | الإحصاء التطبيقي المتقدم | 13 | 479 |
| **DS620** | التمثيل المرئي للبيانات وسرد القصص بها | 13 | 469 |
| **المجموع** | | **39** | **1,464** |

## ماذا تقدّم المنصة

- **مدينة الاختبار:** تقدّمك يُرسم مدينة من ثلاثة أبراج، فترى في لحظة أين وصلت في كل مقرر.
- **محاكي الاختبار:** اختبار بوقت، والإجابات تظهر بعد التسليم، والدرجة لكل وحدة.
- **مراجعة متباعدة:** صناديق Leitner تعيد السؤال بعد يوم، ثم 3 أيام، ثم 7 و14 و30 يوماً.
- **بطاقات ومسرد بلغتين:** مفاهيم ومقارنات وقوائم وقوانين بالعربية والإنجليزية، مع بحث في الأسئلة والبطاقات والمصطلحات.
- **الأخطاء ونقاط الضعف:** مراجعة ما أخطأت فيه، والتركيز على أضعف الوحدات.
- **أسئلة مقالية:** مع مساحة لكتابة إجابتك، ثم الإجابة النموذجية للمقارنة.
- **تحفيز يومي:** سلسلة أيام متتالية، وهدف لوقت المذاكرة، ولوحة صدارة اختيارية بين الزملاء.
- **تطبيق على الجوال:** يُثبَّت على الشاشة الرئيسية ويعمل دون اتصال.
- **محتوى محمي:** الأسئلة مشفّرة بـ AES-GCM، ولا تُفتح إلا لحساب وافق عليه المالك.

## لقطات

<p align="center">
  <img src="assets/home.jpg" alt="الصفحة الرئيسية لمنصة DS Finals Prep" width="100%">
</p>
<p align="center">
  <img src="assets/hero.png" alt="مدينة الاختبار: برج لكل مقرر" width="68%">
  &nbsp;
  <img src="assets/phone.png" alt="المنصة على الجوال" width="28%">
</p>

## كيف يعمل الدخول

1. يسجّل الزميل الدخول بحساب Google أو بالبريد الإلكتروني.
2. يوافق المالك على الحساب من صفحة إدارة الوصول.
3. يصل مفتاح فك التشفير إلى المتصفح، فتُفتح الأسئلة داخله. لا يُرسل نص الأسئلة مفتوحاً، ولا يوجد المفتاح في أي ملف من هذا المستودع.

## التقنية

- صفحة واحدة بـ HTML وCSS وJavaScript، دون إطار عمل ودون خطوة بناء.
- Web Crypto لفك تشفير AES-GCM داخل المتصفح.
- Firebase Authentication وFirestore للدخول والموافقات ومزامنة التقدّم.
- Service Worker للعمل دون اتصال، وملف manifest للتثبيت كتطبيق.
- الاستضافة على Cloudflare Pages.

```
site/
├── index.html            التطبيق كاملاً
├── config.js             إعدادات الموقع ومواعيد الاختبارات
├── sw.js                 العمل دون اتصال
├── manifest.webmanifest  التثبيت كتطبيق
├── icons/
└── data/
    ├── index.json        فهرس المقررات والوحدات
    ├── c/                بنوك المقررات الثلاثة (مشفّرة)
    └── s/                ملفات الوحدات (مشفّرة)
```

النشر: مشروع Cloudflare Pages، ومجلد الإخراج `site`، بلا أمر بناء.

## ملاحظة

مشروع شخصي مستقل للمذاكرة، وليس تابعاً لأي جامعة أو ناشر. رموز المقررات مذكورة للتعريف فقط.

صمّمها وبناها **أحمد المطيري** · [AhmGh01](https://github.com/AhmGh01)

</div>

---

<a id="english"></a>

## English

**DS Finals Prep** is a study platform I designed and built to prepare for the final exams of three data science courses. Every course is a tower and every module a floor; a floor lights up when you answer 80% of its questions correctly.

| Course | Topic | Modules | MCQs |
|---|---|---|---|
| **DS550** | Machine Learning Algorithms for Data Science | 13 | 516 |
| **DS610** | Advanced Applied Statistics for Data Science | 13 | 479 |
| **DS620** | Data Visualization & Visual Data Storytelling | 13 | 469 |
| **Total** | | **39** | **1,464** |

**Features**

- **Exam city:** your progress drawn as three towers, one per course.
- **Exam simulator:** timed, answers revealed after you submit, scored by module.
- **Spaced repetition:** Leitner boxes at 1, 3, 7, 14 and 30 days.
- **Bilingual flashcards and glossary:** concepts, comparisons, lists and formulas in Arabic and English, with search across questions, cards and terms.
- **Mistakes and weak spots:** review what you got wrong and focus on your weakest modules.
- **Essay questions** with an answer box to compare against the model answer.
- **Daily motivation:** streaks, a study-time goal and an opt-in leaderboard.
- **Installable PWA** that works offline.
- **Protected content:** questions are AES-GCM encrypted and open only for accounts the owner approves. The key is not in this repository.

**Stack:** single-page HTML, CSS and JavaScript (no framework, no build step) · Web Crypto · Firebase Authentication and Firestore · Service Worker · Cloudflare Pages.

**Deploy:** Cloudflare Pages with `site` as the output directory and no build command.

An independent personal study project, not affiliated with any university or publisher. Course codes are used for identification only.

Designed and built by **Ahmed Almutairi** · [AhmGh01](https://github.com/AhmGh01)

© 2026 Ahmed Almutairi. All rights reserved.
