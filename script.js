// =========================================================================
// OPTIONAL: PASTE A FORMSPREE / WEB3FORMS ENDPOINT URL BELOW TO AUTO-EMAIL
// UPLOADED PROOF OF PAYMENT FILES SILENTLY TO info@loxtonsignageandbranding.com
// =========================================================================
const POP_WEBHOOK_URL = '';

// =========================================================================
// CHROMADEK BOARD SIGN PORTFOLIO DATA (BEFORE & AFTER)
// Tip: Set beforeImg / afterImg paths (e.g. 'images/chromadek-1-after.jpg')
//      when real site photos are added.
// =========================================================================
const PORTFOLIO_DATA = [
  {
    id: 'chromadek-1',
    title: 'Industrial Perimeter Chromadek Board — Square-Tube Steel Framed',
    categoryLabel: 'UV-Laminated + Steel Frame',
    location: 'Kempton Park, Gauteng',
    dimensions: '3600mm (W) x 1200mm (H)',
    framingSpec: 'Square-Tube Steel Frame + Wall/Fence Anchoring',
    materials: 'Galvanized Chromadek sheet, UV-laminated graphics, square-tube steel frame',
    beforeNote: 'Faded, peeling old board with low visibility along the street boundary.',
    afterNote: 'Rigid square-tube steel-framed Chromadek board with UV-laminated outdoor graphics.',
    beforeImg: '',
    afterImg: '',
    accent: '#F59E0B',
    svgType: 'framed-board'
  },
  {
    id: 'chromadek-2',
    title: 'Commercial Wall Chromadek Board — UV-Laminated Finish',
    categoryLabel: 'UV-Laminated Chromadek',
    location: 'Spartan / Isando, Kempton Park',
    dimensions: '2450mm (W) x 1225mm (H)',
    framingSpec: 'Square-Tube Steel Frame (Perimeter + Bracing)',
    materials: 'Galvanized Chromadek board, UV-laminated print/cut vinyl, square-tube steel backing',
    beforeNote: 'Unbranded exterior wall with poor street presence for passing traffic.',
    afterNote: 'High-contrast Chromadek board sign with UV-laminated finish and steel frame.',
    beforeImg: '',
    afterImg: '',
    accent: '#38BDF8',
    svgType: 'wall-board'
  },
  {
    id: 'chromadek-3',
    title: 'Site & Complex Chromadek Board — Custom Size & Framing',
    categoryLabel: 'Custom Size Chromadek',
    location: 'Gauteng',
    dimensions: '3000mm (W) x 1500mm (H)',
    framingSpec: 'Square-Tube Steel Frame + Site Installation',
    materials: 'Galvanized Chromadek sheet, UV overlaminate, square-tube steel frame',
    beforeNote: 'Temporary or worn site signage needing a durable permanent replacement.',
    afterNote: 'Weather-resistant Chromadek board installed after free site survey & mockup sign-off.',
    beforeImg: '',
    afterImg: '',
    accent: '#F59E0B',
    svgType: 'framed-board'
  }
];

const portfolioViewMode = {};
let lastSubmittedQuote = null;
let lastReferralData = null;
let lastPopData = null;

function renderProjectVisual(proj, mode = 'after') {
  const imgUrl = mode === 'before' ? proj.beforeImg : proj.afterImg;
  if (imgUrl) {
    return `<img src="${imgUrl}" alt="${proj.title} (${mode.toUpperCase()})" class="w-full h-full object-cover" />`;
  }

  if (mode === 'before') {
    return `<svg viewBox="0 0 320 160" class="w-full h-full" fill="none">
      <rect width="320" height="160" fill="#111827"/>
      <line x1="0" y1="138" x2="320" y2="138" stroke="#374151" stroke-width="2"/>
      <rect x="36" y="28" width="248" height="110" rx="4" fill="#1F2937" stroke="#374151" stroke-width="1.5" stroke-dasharray="4 4"/>
      <rect x="74" y="54" width="172" height="32" rx="3" fill="#111827" stroke="#4B5563" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="160" y="73" text-anchor="middle" fill="#9CA3AF" font-family="monospace" font-size="9">EXISTING / PRE-SURVEY SITE</text>
      <text x="160" y="114" text-anchor="middle" fill="#6B7280" font-family="monospace" font-size="8">FREE SITE SURVEY & MOCKUP</text>
    </svg>`;
  }

  return `<svg viewBox="0 0 320 160" class="w-full h-full" fill="none">
    <rect width="320" height="160" fill="#0B1120"/>
    <line x1="0" y1="138" x2="320" y2="138" stroke="#1E293B" stroke-width="2"/>
    <rect x="42" y="34" width="236" height="92" rx="4" fill="#1E293B" stroke="${proj.accent}" stroke-width="2.5"/>
    <rect x="52" y="44" width="216" height="72" rx="2" fill="#0F172A" stroke="#38BDF8" stroke-width="1.2"/>
    <rect x="72" y="66" width="124" height="14" rx="2" fill="#F8FAFC"/>
    <rect x="72" y="88" width="84" height="8" rx="2" fill="${proj.accent}"/>
    <text x="234" y="82" text-anchor="middle" fill="#38BDF8" font-family="monospace" font-size="8" font-weight="bold">CHROMADEK</text>
  </svg>`;
}

function toggleProjectBeforeAfter(event, projectId, mode) {
  event.stopPropagation();
  portfolioViewMode[projectId] = mode;
  renderPortfolio();
}

// Multi-Page View Router
function navigateTo(viewId) {
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.add('hidden'));
  const target = document.getElementById(`view-${viewId}`);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-link').forEach(btn => {
    if (btn.dataset.nav === viewId) {
      btn.classList.add('text-white', 'bg-slate-800');
      btn.classList.remove('text-slate-300');
    } else {
      btn.classList.remove('text-white', 'bg-slate-800');
      btn.classList.add('text-slate-300');
    }
  });

  document.querySelectorAll('.nav-link-mobile').forEach(btn => {
    if (btn.dataset.nav === viewId) {
      btn.classList.add('text-white', 'bg-slate-800');
      btn.classList.remove('text-slate-300');
    } else {
      btn.classList.remove('text-white', 'bg-slate-800');
      btn.classList.add('text-slate-300');
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  menu.classList.toggle('hidden');
  iconOpen.classList.toggle('hidden');
  iconClose.classList.toggle('hidden');
}

// Render Portfolio with Interactive Before / After Toggle
function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  if (grid) {
    grid.innerHTML = PORTFOLIO_DATA.map(proj => {
      const mode = portfolioViewMode[proj.id] || 'after';
      const activeNote = mode === 'before' ? proj.beforeNote : proj.afterNote;
      return `
        <div onclick="openProjectModal('${proj.id}')" class="cursor-pointer group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-brand-amber hover:shadow-xl transition-all flex flex-col justify-between">
          <div>
            <div class="h-48 bg-slate-950 relative overflow-hidden border-b border-slate-800">
              ${renderProjectVisual(proj, mode)}
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-700 text-brand-cyan font-mono text-[10px] font-semibold">
                ${proj.categoryLabel}
              </span>
              <div class="absolute bottom-3 right-3 flex rounded-lg overflow-hidden border border-slate-700 bg-slate-950/90 shadow-lg">
                <button onclick="toggleProjectBeforeAfter(event, '${proj.id}', 'before')" class="px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${mode === 'before' ? 'bg-slate-200 text-slate-950' : 'text-slate-300 hover:text-white'}">
                  BEFORE
                </button>
                <button onclick="toggleProjectBeforeAfter(event, '${proj.id}', 'after')" class="px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${mode === 'after' ? 'bg-brand-amber text-brand-dark' : 'text-slate-300 hover:text-white'}">
                  AFTER
                </button>
              </div>
            </div>
            <div class="p-6">
              <div class="font-mono text-[11px] text-slate-400">${proj.location} • ${proj.dimensions}</div>
              <h3 class="font-display font-bold text-lg text-slate-900 mt-1 group-hover:text-brand-amber transition-colors">${proj.title}</h3>
              <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                <strong class="font-mono text-[11px] uppercase ${mode === 'before' ? 'text-slate-500' : 'text-amber-600'}">${mode}:</strong> ${activeNote}
              </p>
            </div>
          </div>
          <div class="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-display font-bold text-slate-800">
            <span>Compare Side-by-Side & Specs</span>
            <span class="text-brand-amber group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      `;
    }).join('');
  }

  const homeFeatured = document.getElementById('home-featured-projects');
  if (homeFeatured) {
    homeFeatured.innerHTML = PORTFOLIO_DATA.map(proj => `
      <div onclick="openProjectModal('${proj.id}')" class="cursor-pointer group rounded-2xl bg-slate-800/70 border border-slate-700/80 overflow-hidden hover:border-brand-amber transition-all flex flex-col justify-between">
        <div>
          <div class="h-40 bg-slate-950 relative overflow-hidden border-b border-slate-800">
            ${renderProjectVisual(proj, 'after')}
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-700 text-brand-amber font-mono text-[10px]">
              CHROMADEK BEFORE & AFTER
            </span>
          </div>
          <div class="p-5">
            <div class="font-mono text-[11px] text-slate-400">${proj.location} • ${proj.dimensions}</div>
            <h3 class="font-display font-bold text-base text-white mt-1 group-hover:text-brand-amber transition-colors">${proj.title}</h3>
            <p class="text-xs text-slate-300 mt-2 leading-relaxed">${proj.afterNote}</p>
          </div>
        </div>
        <div class="px-5 py-3 border-t border-slate-700/60 flex items-center justify-between text-xs font-mono text-brand-cyan">
          <span>COMPARE BEFORE & AFTER</span>
          <span>→</span>
        </div>
      </div>
    `).join('');
  }
}

// Side-by-Side Before & After Project Detail Modal
function openProjectModal(projectId) {
  const proj = PORTFOLIO_DATA.find(p => p.id === projectId);
  if (!proj) return;

  const header = document.getElementById('modal-visual-header');
  header.innerHTML = `
    <div class="flex justify-between items-start gap-4">
      <div>
        <span class="px-3 py-1 rounded-lg bg-brand-amber text-brand-dark font-mono text-xs font-bold">${proj.categoryLabel}</span>
        <div class="font-mono text-xs text-brand-cyan mt-2">${proj.location} • ${proj.dimensions}</div>
        <h3 class="font-display font-extrabold text-xl sm:text-2xl text-white mt-0.5">${proj.title}</h3>
      </div>
      <button onclick="closeProjectModal()" class="w-9 h-9 rounded-lg bg-slate-800 text-white hover:bg-slate-700 flex items-center justify-center font-bold shrink-0">×</button>
    </div>
  `;

  const body = document.getElementById('modal-body-content');
  body.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="rounded-2xl border border-slate-200 overflow-hidden bg-slate-950">
        <div class="px-3 py-1.5 bg-slate-800 text-slate-200 font-mono text-[10px] font-bold">BEFORE INSTALLATION</div>
        <div class="h-36">${renderProjectVisual(proj, 'before')}</div>
        <p class="p-3 bg-slate-50 text-xs text-slate-600">${proj.beforeNote}</p>
      </div>
      <div class="rounded-2xl border border-amber-300 overflow-hidden bg-slate-950">
        <div class="px-3 py-1.5 bg-brand-amber text-brand-dark font-mono text-[10px] font-bold">AFTER INSTALLATION</div>
        <div class="h-36">${renderProjectVisual(proj, 'after')}</div>
        <p class="p-3 bg-amber-50/50 text-xs text-slate-800 font-medium">${proj.afterNote}</p>
      </div>
    </div>
    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 mt-4 space-y-1">
      <div class="font-mono text-[10px] text-slate-400 uppercase">Chromadek & Framing Spec</div>
      <div class="text-xs font-semibold text-slate-800">${proj.materials}</div>
      <div class="text-xs text-slate-600">Framing / Mounting: ${proj.framingSpec}</div>
    </div>
  `;

  const quoteBtn = document.getElementById('modal-quote-btn');
  quoteBtn.onclick = () => {
    closeProjectModal();
    navigateTo('quote');
  };

  document.getElementById('project-modal').classList.remove('hidden');
}

function closeProjectModal() {
  document.getElementById('project-modal').classList.add('hidden');
}

// Handle Chromadek Quote Request Submission (Size & Framing Fields)
function handleQuoteSubmit(e) {
  e.preventDefault();
  const errorBox = document.getElementById('quote-error-box');
  errorBox.classList.add('hidden');

  const widthMm    = document.getElementById('q-width-mm').value.trim();
  const heightMm   = document.getElementById('q-height-mm').value.trim();
  const qty        = document.getElementById('q-quantity').value.trim() || '1';
  const framing    = document.getElementById('q-framing').value;
  const mounting   = document.getElementById('q-mounting').value;
  const notes      = document.getElementById('q-notes').value.trim() || 'None provided';
  const name       = document.getElementById('q-name').value.trim();
  const company    = document.getElementById('q-company').value.trim() || 'Not specified';
  const phone      = document.getElementById('q-phone').value.trim();
  const email      = document.getElementById('q-email').value.trim();
  const location   = document.getElementById('q-location').value.trim();
  const referredBy = document.getElementById('q-referred-by').value.trim() || 'Direct / Website';

  if (!widthMm || !heightMm || !name || !phone || !email || !location) {
    errorBox.textContent = 'Please fill in Board Width, Board Height, Name, Phone/WhatsApp, Email, and Site Suburb/Area.';
    errorBox.classList.remove('hidden');
    return;
  }

  const refNum = 'LX-' + new Date().getFullYear() + '-' + Math.floor(100 + Math.random() * 900);

  lastSubmittedQuote = {
    refNum,
    widthMm,
    heightMm,
    qty,
    framing,
    mounting,
    notes,
    name,
    company,
    phone,
    email,
    location,
    referredBy
  };

  document.getElementById('conf-ref').textContent = `REFERENCE: ${refNum}`;
  document.getElementById('conf-summary-details').innerHTML = `
    <div class="flex justify-between border-b border-slate-200 pb-2">
      <span class="text-slate-500">Service:</span>
      <span class="font-bold text-slate-900">Chromadek Board Signs</span>
    </div>
    <div class="flex justify-between border-b border-slate-200 pb-2">
      <span class="text-slate-500">Board Size & Qty:</span>
      <span class="font-mono font-semibold text-slate-900">${widthMm}mm (W) × ${heightMm}mm (H) • Qty: ${qty}</span>
    </div>
    <div class="flex justify-between border-b border-slate-200 pb-2">
      <span class="text-slate-500">Framing Option:</span>
      <span class="font-semibold text-slate-900">${framing}</span>
    </div>
    <div class="flex justify-between border-b border-slate-200 pb-2">
      <span class="text-slate-500">Mounting / Install:</span>
      <span class="font-semibold text-slate-900">${mounting}</span>
    </div>
    <div class="flex justify-between border-b border-slate-200 pb-2">
      <span class="text-slate-500">Client / Company:</span>
      <span class="font-semibold text-slate-900">${name} (${company})</span>
    </div>
    <div class="flex justify-between border-b border-slate-200 pb-2">
      <span class="text-slate-500">Site Location:</span>
      <span class="font-semibold text-slate-900">${location}</span>
    </div>
    <div class="flex justify-between pt-1">
      <span class="text-slate-500">Referred By / Source:</span>
      <span class="font-semibold text-slate-800">${referredBy}</span>
    </div>
  `;

  document.getElementById('quote-form').classList.add('hidden');
  document.getElementById('quote-confirmation').classList.remove('hidden');
}

function resetQuoteForm() {
  document.getElementById('quote-confirmation').classList.add('hidden');
  document.getElementById('quote-form').classList.remove('hidden');
}

function buildFormattedQuoteMessage(q) {
  return `CHROMADEK QUOTE REQUEST — LOXTON SIGNAGE & BRANDING (${q.refNum})
--------------------------------------------------
• Service: Chromadek Board Signs
• Board Size: ${q.widthMm}mm (W) x ${q.heightMm}mm (H)
• Quantity: ${q.qty}
• Framing Option: ${q.framing}
• Mounting / Install: ${q.mounting}

CLIENT & SITE DETAILS:
• Client: ${q.name} (${q.company})
• Phone: ${q.phone}
• Email: ${q.email}
• Site Location: ${q.location}
• Referred By / Source: ${q.referredBy}

NOTES:
${q.notes}`;
}

// Referral Form Handlers
function handleReferralSubmit(e) {
  e.preventDefault();
  lastReferralData = {
    yourName: document.getElementById('ref-your-name').value.trim(),
    yourCompany: document.getElementById('ref-your-company').value.trim(),
    yourPhone: document.getElementById('ref-your-phone').value.trim(),
    yourEmail: document.getElementById('ref-your-email').value.trim(),
    leadCompany: document.getElementById('ref-lead-company').value.trim(),
    leadContact: document.getElementById('ref-lead-contact').value.trim(),
    leadPhone: document.getElementById('ref-lead-phone').value.trim(),
    leadService: document.getElementById('ref-lead-service').value.trim() || 'Chromadek Board Signs'
  };
  document.getElementById('referral-confirmation').classList.remove('hidden');
}

function buildReferralMessage(r) {
  return `BUSINESS REFERRAL REGISTRATION (5%–10% REWARD)
--------------------------------------------------
REFERRING COMPANY:
• Name: ${r.yourName}
• Company: ${r.yourCompany}
• Phone: ${r.yourPhone}
• Email: ${r.yourEmail}

REFERRED BUSINESS LEAD:
• Company: ${r.leadCompany}
• Contact Person: ${r.leadContact}
• Contact Phone: ${r.leadPhone}
• Chromadek Specs Needed: ${r.leadService}`;
}

function sendReferralWhatsApp() {
  if (!lastReferralData) return;
  const msg = buildReferralMessage(lastReferralData);
  window.open(`https://wa.me/27609759061?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

function sendReferralEmail() {
  if (!lastReferralData) return;
  const subject = `Business Referral: ${lastReferralData.leadCompany} (Referred by ${lastReferralData.yourCompany})`;
  const body = buildReferralMessage(lastReferralData);
  window.location.href = `mailto:info@loxtonsignageandbranding.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Proof of Payment (POP) Handlers
async function handlePopSubmit(e) {
  e.preventDefault();
  const fileInput = document.getElementById('pop-file');
  const file = fileInput.files[0];
  lastPopData = {
    ref: document.getElementById('pop-ref').value.trim(),
    amount: document.getElementById('pop-amount').value.trim(),
    client: document.getElementById('pop-client').value.trim(),
    email: document.getElementById('pop-email').value.trim(),
    fileName: file ? file.name : 'POP Attachment'
  };

  if (POP_WEBHOOK_URL && file) {
    try {
      const btn = document.getElementById('pop-submit-btn');
      btn.textContent = 'Uploading Proof of Payment...';
      btn.disabled = true;
      const formData = new FormData();
      formData.append('reference', lastPopData.ref);
      formData.append('amount', lastPopData.amount);
      formData.append('client', lastPopData.client);
      formData.append('email', lastPopData.email);
      formData.append('attachment', file);
      await fetch(POP_WEBHOOK_URL, { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } });
      document.getElementById('pop-conf-title').textContent = '✓ Proof of Payment Automatically Emailed';
      document.getElementById('pop-conf-desc').innerHTML = `Your file <strong>${lastPopData.fileName}</strong> for <strong>${lastPopData.ref}</strong> has been transmitted to <strong>info@loxtonsignageandbranding.com</strong>.`;
      btn.textContent = 'Submit Proof of Payment to info@loxtonsignageandbranding.com →';
      btn.disabled = false;
    } catch (err) {
      console.error(err);
    }
  }

  document.getElementById('pop-confirmation').classList.remove('hidden');
}

function sendPopViaEmail() {
  if (!lastPopData) return;
  const subject = `Proof of Payment — Ref: ${lastPopData.ref} (${lastPopData.client})`;
  const body = `PROOF OF PAYMENT SUBMISSION — LOXTON SIGNAGE & BRANDING
--------------------------------------------------
• Quote / Invoice Ref: ${lastPopData.ref}
• Client / Company: ${lastPopData.client}
• Amount Paid: ${lastPopData.amount}
• Client Email: ${lastPopData.email}
• Selected POP File: ${lastPopData.fileName}

(Please ensure the bank Proof of Payment PDF/screenshot is attached to this email before sending.)`;
  window.location.href = `mailto:info@loxtonsignageandbranding.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function sendPopViaWhatsApp() {
  if (!lastPopData) return;
  const msg = `Hi Loxton Signage & Branding, I have submitted Proof of Payment for Ref: ${lastPopData.ref} (${lastPopData.client}) — Amount: ${lastPopData.amount}.`;
  window.open(`https://wa.me/27609759061?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

// Copy T&Cs Portfolio Clause to Clipboard
function copyTcsClause() {
  const clauseText = document.getElementById('tcs-photo-clause').innerText.trim();
  navigator.clipboard.writeText(clauseText).then(() => {
    alert('Before & After Portfolio T&C clause copied to your clipboard!');
  });
}

// WhatsApp Integration Helpers
function openWhatsAppChat() {
  const phone = '27609759061';
  const text = encodeURIComponent('Hi Loxton Signage and Branding, I would like to request a quote for Chromadek board signs.');
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener');
}

function sendQuoteViaWhatsApp() {
  if (!lastSubmittedQuote) return openWhatsAppChat();
  const phone = '27609759061';
  const msg = buildFormattedQuoteMessage(lastSubmittedQuote);
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

function sendQuoteViaEmail() {
  if (!lastSubmittedQuote) return;
  const to = 'info@loxtonsignageandbranding.com';
  const subject = `Chromadek Quote Request (${lastSubmittedQuote.refNum}) — ${lastSubmittedQuote.name}`;
  const body = buildFormattedQuoteMessage(lastSubmittedQuote);
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Detect Social Media UTM Parameters & Hash Deep Links
function handleSocialAndHashRouting() {
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get('utm_source');
  const refParam = params.get('ref');

  if (utmSource) {
    const cleanSource = utmSource.charAt(0).toUpperCase() + utmSource.slice(1);
    const banner = document.getElementById('utm-welcome-bar');
    const bannerText = document.getElementById('utm-welcome-text');
    const refInput = document.getElementById('q-referred-by');
    if (banner && bannerText) {
      bannerText.textContent = `Welcome from ${cleanSource}! Request a Chromadek board sign quote below.`;
      banner.classList.remove('hidden');
    }
    if (refInput && !refInput.value) {
      refInput.value = cleanSource;
    }
  }

  if (refParam) {
    const refInput = document.getElementById('q-referred-by');
    if (refInput) refInput.value = `Referred by: ${refParam}`;
  }

  const hash = window.location.hash.replace('#', '');
  if (['home', 'portfolio', 'referrals', 'pop', 'about', 'quote'].includes(hash)) {
    navigateTo(hash);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio();
  handleSocialAndHashRouting();
});
