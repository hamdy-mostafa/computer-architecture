الكمبيوتر آركيتكشر، من الصفر — موقع ثابت (static site)

عشر محاضرات + صفحة الـ100 سؤال + مراجعة ليلة الامتحان.
ارفع محتويات الفولدر زي ما هي على أي هوست. مفيش build ولا سيرفر ولا إعداد.
الملف اللي بيفتح هو index.html. كل اللينكات نسبية، والملفات كلها جوه assets/.

Computer Architecture study site - plain static build.
10 lecture pages, a page with all 100 exam questions, and the exam-eve review page.
Upload the contents of this folder as-is to any static host (GitHub Pages, Netlify,
Cloudflare Pages). No build step, no server, no configuration. Entry point: index.html.

— PWA layer (added on top of the static build) —
manifest.webmanifest + sw.js + icons/ make the site installable and readable
offline: after one online visit the 13 pages, the stylesheet and the 8 fonts
are cached. sw.js carries a VERSION ('ca-v2'); bump it whenever any page or
asset changes, or phones keep serving the old copy.
