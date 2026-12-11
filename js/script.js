const i18n = {
  en: {
    brand: 'Krishna Studio',
    tagline: 'Cyber Cafe • CSC • Photo Studio',
    navServices: 'Services & Docs',
    navVacancy: 'Sarkari Forms',
    navTools: 'Calculator & KB Tool',
    navPhoto: 'Passport Tool',
    navLocation: 'Location',
    heroBadge: 'Authorized CSC & Digital Seva Hub',
    heroTitle: 'Fast <span class="bg-gradient-to-r from-indigo-600 via-pink-500 to-amber-500 bg-clip-text text-transparent">Cyber Cafe, CSC</span> &amp; Photo Studio.',
    heroDesc: 'Aadhaar & PAN services, government online forms, Income/Caste/Domicile certificates, laser color printing, and 5-minute passport photos — all verified and ready fast.',
    ctaWa: 'Order on WhatsApp (+91 95803 67662)',
    ctaMap: 'Open Shop in Maps',
    stat1: 'Forms Filed',
    stat2: 'Passport Photos',
    stat3: 'CSC Verified',
    vacTag: 'Live Student Alert Board',
    vacTitle: 'Latest Sarkari Forms, Scholarships & Admit Cards',
    vacSub: 'Send documents on WhatsApp — zero-error form filling from home!',
    svcTag: 'Interactive Rate Card',
    svcTitle: 'All Cyber Cafe & CSC Services',
    svcSub: 'Click any service to view required documents checklist & send instant WhatsApp order.',
    calcTitle: 'Real-Time Print & Service Calculator',
    calcSub: 'Select pages, lamination, or PVC cards to calculate your exact total and order on WhatsApp.',
    kbTitle: 'Photo & Signature KB Compressor',
    kbSub: 'Resize Photo (20–50 KB) or Signature (10–20 KB) for SSC, UP Police, OTR & Scholarship portals.',
    photoTitle: 'Passport Photo & Sheet Configurator',
    photoSub: 'Preview your passport photo background color and print sheet size before ordering on WhatsApp.',
    revTitle: 'Trusted by Local Students & Families',
    locTitle: 'Krishna Studio — Shop Location & Timings',
    locDesc: 'Walk in for instant biometric CSC services, Aadhaar/PAN updates, exam form filling, and 5-minute studio passport photos.'
  },
  hi: {
    brand: 'कृष्णा स्टूडियो',
    tagline: 'साइबर कैफे • CSC केंद्र • फोटो स्टूडियो',
    navServices: 'सेवाएं और दस्तावेज़',
    navVacancy: 'सरकारी फॉर्म',
    navTools: 'कैलकुलेटर और KB टूल',
    navPhoto: 'पासपोर्ट फोटो टूल',
    navLocation: 'दुकान लोकेशन',
    heroBadge: 'अधिकृत CSC एवं डिजिटल सेवा केंद्र',
    heroTitle: 'तेज़ <span class="bg-gradient-to-r from-indigo-600 via-pink-500 to-amber-500 bg-clip-text text-transparent">साइबर कैफे, CSC</span> और फोटो स्टूडियो।',
    heroDesc: 'आधार व पैन सेवाएं, सरकारी ऑनलाइन फॉर्म, आय/जाति/निवास प्रमाण पत्र, कलर प्रिंटिंग और 5 मिनट में पासपोर्ट फोटो — सब एक ही छत के नीचे।',
    ctaWa: 'WhatsApp पर ऑर्डर करें (+91 95803 67662)',
    ctaMap: 'Google Maps में लोकेशन देखें',
    stat1: 'फॉर्म भरे गए',
    stat2: 'पासपोर्ट फोटो',
    stat3: 'CSC प्रमाणित',
    vacTag: 'लाइव छात्र अलर्ट बोर्ड',
    vacTitle: 'नवीनतम सरकारी फॉर्म, छात्रवृत्ति और एडमिट कार्ड',
    vacSub: 'घर बैठे WhatsApp पर दस्तावेज़ भेजें — बिना गलती फॉर्म भरवाएं!',
    svcTag: 'लाइव रेट कार्ड',
    svcTitle: 'सभी साइबर कैफे और CSC सेवाएं',
    svcSub: 'ज़रूरी दस्तावेज़ों की लिस्ट देखने और WhatsApp ऑर्डर के लिए किसी भी सेवा पर क्लिक करें।',
    calcTitle: 'रियल-टाइम प्रिंट और सर्विस कैलकुलेटर',
    calcSub: 'पेज, लेमिनेशन या PVC कार्ड चुनें — कुल बिल देखें और सीधे WhatsApp पर ऑर्डर भेजें।',
    kbTitle: 'फोटो और सिग्नेचर KB कंप्रेसर टूल',
    kbSub: 'SSC, UP Police, OTR और छात्रवृत्ति पोर्टल के लिए फोटो (20–50 KB) व साइन (10–20 KB) तैयार करें।',
    photoTitle: 'पासपोर्ट फोटो और शीट कस्टमाइज़र',
    photoSub: 'WhatsApp ऑर्डर से पहले फोटो बैकग्राउंड रंग और शीट पैक लाइव देखें।',
    revTitle: 'छात्रों और परिवारों का भरोसेमंद केंद्र',
    locTitle: 'कृष्णा स्टूडियो — दुकान लोकेशन और समय',
    locDesc: 'तुरंत बायोमेट्रिक CSC सेवाओं, आधार/पैन अपडेट, परीक्षा फॉर्म और 5 मिनट पासपोर्ट फोटो के लिए पधारें।'
  }
};

let lang = 'en';

// Sarkari Vacancy & Student Alert Data
const vacancyData = [
  { badge: 'ACTIVE FORM', color: 'bg-emerald-100 text-emerald-700', title: 'SSC GD / CHSL & CGL OTR', titleHi: 'SSC परीक्षा व OTR रजिस्ट्रेशन', status: 'Online Application Open' },
  { badge: 'SCHOLARSHIP', color: 'bg-amber-100 text-amber-800', title: 'UP Scholarship Fresh & Renewal', titleHi: 'UP छात्रवृत्ति (नया एवं नवीनीकरण)', status: 'Income & Caste Mandatory' },
  { badge: 'STATE EXAM', color: 'bg-indigo-100 text-indigo-700', title: 'UP Police / UPSSSC PET & Mains', titleHi: 'UP पुलिस / UPSSSC ऑनलाइन फॉर्म', status: 'Photo + Sign Resize Ready' },
  { badge: 'ADMIT CARD', color: 'bg-rose-100 text-rose-700', title: 'Railway RRB / CUET / University', titleHi: 'रेलवे RRB / CUET एडमिट कार्ड प्रिंट', status: 'Color Print + Lamination' }
];

function renderVacancies() {
  const box = document.getElementById('vacancy-grid');
  if (!box) return;
  box.innerHTML = vacancyData.map(v => {
    const label = lang === 'hi' ? v.titleHi : v.title;
    const msg = `Hello Krishna Studio! I want to apply / get print for: ${v.title}`;
    return `
      <div class="glass rounded-2xl p-4 flex flex-col justify-between gap-3">
        <div class="space-y-1.5">
          <span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${v.color}">${v.badge}</span>
          <h3 class="font-extrabold text-sm text-slate-900">${label}</h3>
          <p class="text-xs text-slate-500">${v.status}</p>
        </div>
        <a href="https://wa.me/919580367662?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer"
           class="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1">
          ${lang === 'hi' ? 'WhatsApp से भरवाएं →' : 'Apply via Krishna Studio →'}
        </a>
      </div>
    `;
  }).join('');
}

const serviceData = [
  { id: 1, cat: 'csc', title: 'PAN Card (New / Correction)', titleHi: 'पैन कार्ड (नया / सुधार)', fee: '₹150', time: 'Same Day Filing', tag: 'CSC Portal', docs: ['Aadhaar Card', '2 Passport Photos', 'Signature on White Paper'] },
  { id: 2, cat: 'csc', title: 'Income, Caste & Domicile', titleHi: 'आय, जाति एवं निवास प्रमाण पत्र', fee: '₹100', time: '7–10 Days', tag: 'e-District', docs: ['Aadhaar Card', 'Ration Card / Parivar Register', 'Self Declaration Form', 'Passport Photo'] },
  { id: 3, cat: 'forms', title: 'Govt Job & Exam Forms', titleHi: 'सरकारी नौकरी और परीक्षा फॉर्म', fee: '₹80 + Govt Fee', time: '15 Mins', tag: 'Zero Error', docs: ['10th / 12th Marksheet', 'Aadhaar Card', 'Photo & Signature', 'Active Mobile / Email'] },
  { id: 4, cat: 'print', title: 'PVC Smart ID Card Print', titleHi: 'PVC स्मार्ट कार्ड प्रिंट', fee: '₹50', time: '5 Mins', tag: 'Waterproof', docs: ['PDF / Aadhaar / Ayushman / E-Shram File'] },
  { id: 5, cat: 'print', title: 'Laser Print, Scan & Lamination', titleHi: 'लेज़र प्रिंट, स्कैन और लेमिनेशन', fee: '₹3 / page', time: 'Instant', tag: '1200 DPI', docs: ['Send PDF or Image on WhatsApp'] },
  { id: 6, cat: 'studio', title: 'Passport & Visa Photo Pack', titleHi: 'पासपोर्ट और वीज़ा फोटो पैक', fee: '₹60 / 8 pcs', time: '5 Mins', tag: 'Studio Light', docs: ['Walk-in Shoot or Send Selfie on WhatsApp'] }
];

let activeFilter = 'all';
function renderServices() {
  const list = activeFilter === 'all' ? serviceData : serviceData.filter(s => s.cat === activeFilter);
  document.getElementById('svc-grid').innerHTML = list.map(s => `
    <article class="tilt-card glass rounded-3xl p-6 flex flex-col justify-between gap-4">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700">${s.tag}</span>
          <span class="text-sm font-black text-pink-600">${s.fee}</span>
        </div>
        <h3 class="text-lg font-extrabold text-slate-900">${lang === 'hi' ? s.titleHi : s.title}</h3>
        <p class="text-xs text-slate-500 mt-1">Turnaround: <strong class="text-emerald-600">${s.time}</strong></p>
        <p class="text-xs text-slate-600 mt-2">Docs: ${s.docs.slice(0, 2).join(', ')}...</p>
      </div>
      <button type="button" data-id="${s.id}" class="open-doc-btn w-full py-2.5 rounded-xl bg-slate-950 hover:bg-indigo-600 text-white font-bold text-xs transition">
        ${lang === 'hi' ? 'दस्तावेज़ देखें और ऑर्डर करें' : 'Check Docs & Order'}
      </button>
    </article>
  `).join('');

  document.querySelectorAll('.open-doc-btn').forEach(btn => {
    btn.addEventListener('click', () => openDocModal(Number(btn.dataset.id)));
  });
}

function openDocModal(id) {
  const s = serviceData.find(x => x.id === id);
  if (!s) return;
  document.getElementById('dm-tag').textContent = s.tag;
  document.getElementById('dm-title').textContent = lang === 'hi' ? s.titleHi : s.title;
  document.getElementById('dm-fee').textContent = s.fee;
  document.getElementById('dm-time').textContent = s.time;
  document.getElementById('dm-list').innerHTML = s.docs.map(d => `
    <label class="flex items-center gap-2.5 text-sm text-slate-700 bg-slate-50 px-3 py-2 rounded-xl cursor-pointer">
      <input type="checkbox" checked class="doc-chk accent-indigo-600 w-4 h-4" value="${d}" />
      <span>${d}</span>
    </label>
  `).join('');

  const updateDocWa = () => {
    const checked = Array.from(document.querySelectorAll('.doc-chk:checked')).map(c => c.value);
    const msg = `Hello Krishna Studio! I need: ${s.title} (${s.fee}).\nDocuments ready: ${checked.join(', ') || 'Will share at shop'}`;
    document.getElementById('dm-wa').href = `https://wa.me/919580367662?text=${encodeURIComponent(msg)}`;
  };
  document.querySelectorAll('.doc-chk').forEach(c => c.addEventListener('change', updateDocWa));
  updateDocWa();
  document.getElementById('doc-modal').classList.remove('hidden');
  document.getElementById('doc-modal').classList.add('flex');
}

document.getElementById('close-doc-modal').addEventListener('click', () => {
  document.getElementById('doc-modal').classList.add('hidden');
  document.getElementById('doc-modal').classList.remove('flex');
});

// Real-Time Print & Service Fee Calculator
function updatePrintCalc() {
  const bw = Math.max(0, Number(document.getElementById('calc-bw').value) || 0);
  const color = Math.max(0, Number(document.getElementById('calc-color').value) || 0);
  const lam = Math.max(0, Number(document.getElementById('calc-lam').value) || 0);
  const pvc = Math.max(0, Number(document.getElementById('calc-pvc').value) || 0);
  const bind = Math.max(0, Number(document.getElementById('calc-bind').value) || 0);

  const total = bw * 3 + color * 10 + lam * 20 + pvc * 50 + bind * 40;
  document.getElementById('calc-total').textContent = `₹${total}`;

  const items = [];
  if (bw) items.push(`B&W Print: ${bw} pages (₹${bw * 3})`);
  if (color) items.push(`Color Print: ${color} pages (₹${color * 10})`);
  if (lam) items.push(`Lamination: ${lam} sheets (₹${lam * 20})`);
  if (pvc) items.push(`PVC Smart Card: ${pvc} pcs (₹${pvc * 50})`);
  if (bind) items.push(`Spiral Binding: ${bind} pcs (₹${bind * 40})`);

  const msg = `Hello Krishna Studio! Print & Service Order:\n${items.join('\n') || 'Custom Print Inquiry'}\nEstimated Total: ₹${total}`;
  document.getElementById('calc-wa-btn').href = `https://wa.me/919580367662?text=${encodeURIComponent(msg)}`;
}
document.querySelectorAll('.calc-input').forEach(inp => inp.addEventListener('input', updatePrintCalc));

// Free Image Size / KB Compressor Tool
let kbTarget = 45, kbW = 350, kbH = 450;
document.querySelectorAll('.kb-preset').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.kb-preset').forEach(b => {
      b.className = 'kb-preset px-3.5 py-2.5 rounded-xl glass text-slate-800 text-xs font-bold text-left border border-slate-200';
    });
    btn.className = 'kb-preset px-3.5 py-2.5 rounded-xl bg-slate-950 text-white text-xs font-bold text-left';
    kbTarget = Number(btn.dataset.target);
    kbW = Number(btn.dataset.w);
    kbH = Number(btn.dataset.h);
  });
});

const kbInput = document.getElementById('kb-file-input');
if (kbInput) {
  kbInput.addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const origKB = (file.size / 1024).toFixed(1);
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = kbW;
        canvas.height = kbH;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, kbW, kbH);
        ctx.drawImage(img, 0, 0, kbW, kbH);

        let quality = 0.88;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while ((dataUrl.length * 0.75) / 1024 > kbTarget && quality > 0.2) {
          quality -= 0.08;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        const newKB = ((dataUrl.length * 0.75) / 1024).toFixed(1);
        document.getElementById('kb-orig-size').textContent = `${origKB} KB`;
        document.getElementById('kb-new-size').textContent = `${newKB} KB`;
        document.getElementById('kb-preview-img').src = dataUrl;
        document.getElementById('kb-download-btn').href = dataUrl;
        document.getElementById('kb-result-box').classList.remove('hidden');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// Language Toggle
document.getElementById('lang-toggle').addEventListener('click', () => {
  lang = lang === 'en' ? 'hi' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) el.innerHTML = i18n[lang][key];
  });
  renderVacancies();
  renderServices();
});

// Category Filters
document.querySelectorAll('.svc-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.svc-tab').forEach(b => {
      b.className = 'svc-tab px-4 py-2 rounded-xl text-xs font-bold glass text-slate-700 hover:bg-white transition';
    });
    btn.className = 'svc-tab px-4 py-2 rounded-xl text-xs font-bold bg-slate-950 text-white transition';
    activeFilter = btn.dataset.cat;
    renderServices();
  });
});

// Passport Photo Sheet Previewer
const defaultPassportImg = "assets/images/passport-photo-sample.png";
let currentPassportImg = defaultPassportImg;
let pBg = '#ffffff', pBgName = 'Pure White', pCount = 8, pPrice = 60;

function renderPhotoSheet() {
  const grid = document.getElementById('photo-sheet-grid');
  const displayCount = Math.min(pCount, 12);
  grid.innerHTML = Array.from({ length: displayCount }).map(() => `
    <div class="aspect-[35/45] rounded-lg border-2 border-white/80 flex items-end justify-center overflow-hidden shadow" style="background:${pBg}">
      <img src="${currentPassportImg}" alt="Passport Photo Preview" class="w-full h-full object-cover object-top" />
    </div>
  `).join('');
  document.getElementById('sheet-label').textContent = `Live ${pCount}-Photo Sheet Preview (35×45mm)`;
  document.getElementById('bg-label').textContent = `BG: ${pBgName}`;
  document.getElementById('photo-total').textContent = `₹${pPrice}`;
  const msg = `Hello Krishna Studio! Passport Photo Order: ${pCount} Photos Pack (₹${pPrice}) | Background: ${pBgName}`;
  document.getElementById('photo-wa-btn').href = `https://wa.me/919580367662?text=${encodeURIComponent(msg)}`;
}

document.querySelectorAll('.bg-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.bg-opt').forEach(b => b.classList.remove('border-2', 'border-slate-950'));
    btn.classList.add('border-2', 'border-slate-950');
    pBg = btn.dataset.bg;
    pBgName = btn.dataset.name;
    renderPhotoSheet();
  });
});

document.querySelectorAll('.pack-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pack-opt').forEach(b => {
      b.className = 'pack-opt px-4 py-2 rounded-xl glass text-slate-700 text-xs font-bold';
    });
    btn.className = 'pack-opt px-4 py-2 rounded-xl bg-slate-950 text-white text-xs font-bold';
    pCount = Number(btn.dataset.count);
    pPrice = Number(btn.dataset.price);
    renderPhotoSheet();
  });
});

// UPI QR Modal
document.getElementById('open-qr-btn').addEventListener('click', () => {
  document.getElementById('qr-modal').classList.remove('hidden');
  document.getElementById('qr-modal').classList.add('flex');
});
document.getElementById('close-qr').addEventListener('click', () => {
  document.getElementById('qr-modal').classList.add('hidden');
  document.getElementById('qr-modal').classList.remove('flex');
});

// Live Shop Open/Closed Status (9 AM - 9 PM)
const hr = new Date().getHours();
const isOpen = hr >= 9 && hr < 21;
document.getElementById('shop-status-dot').className = `w-2 h-2 rounded-full ${isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`;
document.getElementById('shop-status-text').textContent = isOpen
  ? 'Open Now • 9:00 AM – 9:00 PM (Mon–Sun)'
  : 'Closed Now • WhatsApp Orders Open 24/7';

// Smooth Scroll & GSAP
if (typeof Lenis !== 'undefined') {
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
}
if (typeof gsap !== 'undefined') {
  gsap.from('.hero-anim > *', { y: 20, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' });
}

const customInput = document.getElementById('custom-photo-input');
if (customInput) {
  customInput.addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      currentPassportImg = ev.target.result;
      renderPhotoSheet();
    };
    reader.readAsDataURL(file);
  });
}
const resetBtn = document.getElementById('reset-photo-btn');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    currentPassportImg = defaultPassportImg;
    renderPhotoSheet();
  });
}

renderVacancies();
renderServices();
updatePrintCalc();
renderPhotoSheet();
