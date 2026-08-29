(function(){
  const APP_STORAGE_DATA_KEY = "site-data-v177";
  const PRODUCT_IMAGE_VERSION = "177";
  const APP_STORAGE_LANG_KEY = "site-lang";

  const urlParams = new URLSearchParams(location.search);
  const page = (document.body.getAttribute("data-page") || "").toLowerCase();

  const T = {
    en: {
      nav: { home: "Home", products: "Products", about: "About Us", contact: "Contact" },
      common: { getQuote: "Get a Quote", enquiry: "Enquiry", requestQuote: "Request Quote", send: "Send Inquiry", learnMore: "Learn More", viewProducts: "View Products" },
      home: {
        advantagesTitle: "Why Choose Us",
        advantagesDesc: "Creating High-Quality Products",
        categoriesTitle: "Product Categories",
        whyTitle: "Walk into Us",
        whySubtitle: "No Matter What You Want. We Can Offer the Right Products",
        testimonialsTitle: "Customer Testimonials",
        suggestionsTitle: "Our Recommendations",
        suggestionsDesc: "Popular selections our B2B clients order most often—pick a path that fits your business.",
        viewOptions: "View Options",
        quoteTitle: "Ready to Start Your Project?",
        quoteDesc: "Get a free quote within 12 hours. Our team is ready to support your OEM/ODM and bulk tool orders.",
        quoteFormTitle: "Get a Free Quote",
        quoteFormDesc: "Fill in the form and we will reply within 12 hours.",
        chatWhatsApp: "Chat on WhatsApp",
        sendInquiry: "Send Inquiry"
      },
      products: { title: "Products", filterByCategory: "Category", searchPlaceholder: "Search models/specs...", inquire: "Inquire" },
      about: { title: "About Our Factory", journey: "Company Journey", gallery: "Factory Real Photos", qc: "Quality Control", certifications: "Certifications", capabilities: "OEM/ODM Capability" },
      contact: { title: "Contact Us", promise: "We respond within 12 hours.", formTitle: "Inquiry Form", attachmentTip: "Please attach relevant files (optional). Note: front-end cannot upload files to the server in this demo—send the attachment via email/WhatsApp after submitting.", map: "Our Location", onlineChat: "Online Chat" },
      modal: { title: "Get a Quote", name: "Name", company: "Company", email: "Email", phone: "WhatsApp / Phone", product: "Product", message: "Message", whatsappHint: "We will open WhatsApp with your message." , submit: "Send via WhatsApp", cancel: "Cancel" },
      chat: { title: "Online Chat", quickReplies: ["Interested in OEM/ODM", "Need quotation & MOQ", "Request test report", "Where can I get catalog?"] }
    },
    ar: {
      nav: { home: "الرئيسية", products: "المنتجات", about: "من نحن", contact: "التواصل" },
      common: { getQuote: "اطلب عرض سعر", enquiry: "استفسار", requestQuote: "اطلب عرض سعر", send: "إرسال الاستفسار", learnMore: "اعرف المزيد", viewProducts: "عرض المنتجات" },
      home: {
        advantagesTitle: "3 أسباب تجعل المشترين يثقون بنا",
        advantagesDesc: "خبرة وشهادات وتخصيص—جاهزة لثبات الطلبات التجارية.",
        categoriesTitle: "فئات المنتجات",
        whyTitle: "لماذا تختار مصنعنا",
        testimonialsTitle: "آراء العملاء",
        suggestionsTitle: "توصياتنا",
        suggestionsDesc: "اختيارات شائعة يطلبها عملاؤنا التجاريون باستمرار.",
        viewOptions: "عرض الخيارات"
      },
      products: { title: "المنتجات", filterByCategory: "التصنيف", searchPlaceholder: "ابحث عن الموديل/المواصفات...", inquire: "استفسر" },
      about: { title: "حول مصنعنا", journey: "مسيرة الشركة", gallery: "صور واقعية للمصنع", qc: "مراقبة الجودة", certifications: "الشهادات", capabilities: "إمكانيات OEM/ODM" },
      contact: { title: "تواصل معنا", promise: "سنرد خلال 12 ساعة.", formTitle: "نموذج الاستفسار", attachmentTip: "يرجى إرفاق ملفات ذات صلة (اختياري). ملاحظة: الواجهة لا ترفع الملفات إلى السيرفر في هذا النموذج—أرسل المرفقات عبر البريد/واتساب بعد الإرسال.", map: "موقعنا", onlineChat: "الدردشة المباشرة" },
      modal: { title: "اطلب عرض سعر", name: "الاسم", company: "الشركة", email: "البريد الإلكتروني", phone: "واتساب / هاتف", product: "المنتج", message: "الرسالة", whatsappHint: "سنفتح WhatsApp برسالتك." , submit: "إرسال عبر WhatsApp", cancel: "إلغاء" },
      chat: { title: "الدردشة المباشرة", quickReplies: ["مهتم بخدمة OEM/ODM", "أحتاج عرض سعر وMOQ", "طلب تقرير اختبار", "أين يمكنني الحصول على الكتالوج؟"] }
    }
  };

  const safeText = (s) => String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  function setDir(lang){
    document.documentElement.dir = "ltr";
  }

  function getLang(){
    return "en";
  }

  function setLang(lang){
    localStorage.setItem(APP_STORAGE_LANG_KEY, "en");
    setDir("en");
  }

  function pick(obj, lang){
    if(!obj) return "";
    return obj[lang] || obj.en || "";
  }

  function placeholderSvg(title){
    const t = encodeURIComponent(title || "Product");
    // Minimal placeholder as data URI
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#ff8a2a" stop-opacity="0.22"/><stop offset="1" stop-color="#061a33" stop-opacity="1"/></linearGradient></defs><rect width="1200" height="720" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="34" fill="rgba(255,255,255,0.85)">${t}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function contactIconSvg(type){
    const icons = {
      whatsapp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
      email: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"/></svg>`,
      phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.85 21 3 13.15 3 3a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/></svg>`,
      instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm-5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zM18 6.8a1.2 1.2 0 1 1-1.2 1.2A1.2 1.2 0 0 1 18 6.8z"/></svg>`,
      facebook: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5V6.7c0-.8.6-1 1-1h2.5V2h-3.4C12.8 2 11 3.8 11 6.2V8.5H8v3.1h3v7.4h3v-7.4h2.6l.4-3.1H14z"/></svg>`
    };
    return icons[type] || "";
  }

  function renderContactLinks(company){
    const social = company.social || {};
    const items = [
      { type: "whatsapp", href: social.whatsapp, label: "WhatsApp", text: social.whatsapp || company.whatsappPhone || company.phone || "" },
      { type: "email", href: company.email ? `mailto:${company.email}` : "#", label: "Email", text: company.email || "" },
      { type: "phone", href: company.phone ? `tel:${company.phone}` : "#", label: "Phone", text: company.phone || "" },
      { type: "instagram", href: social.instagram || "#", label: "Instagram", text: social.instagram || "" },
      { type: "facebook", href: social.facebook || "#", label: "Facebook", text: social.facebook || "" }
    ].filter((item)=> item.text);

    return `
      <div class="contact-links">
        ${items.map((item)=> `
          <div class="contact-link-item">
            <span class="contact-link-icon" aria-hidden="true">${contactIconSvg(item.type)}</span>
            <a class="contact-link-text muted" href="${safeText(item.href)}" ${item.type === "email" || item.type === "phone" ? "" : 'target="_blank" rel="noopener"'} aria-label="${item.label}">${safeText(item.text)}</a>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderFooterSocialLinks(company){
    const social = company.social || {};
    const items = [
      { type: "whatsapp", href: social.whatsapp, label: "WhatsApp" },
      { type: "email", href: company.email ? `mailto:${company.email}` : "#", label: "Email" },
      { type: "phone", href: company.phone ? `tel:${company.phone}` : "#", label: "Phone" },
      { type: "instagram", href: social.instagram, label: "Instagram" },
      { type: "facebook", href: social.facebook, label: "Facebook" }
    ].filter((item)=> item.href && item.href !== "#");

    return `
      <div class="footer-social-links">
        ${items.map((item)=> `
          <a class="footer-social-link" href="${safeText(item.href)}" target="_blank" rel="noopener" aria-label="${item.label}">
            ${contactIconSvg(item.type)}
          </a>
        `).join("")}
      </div>
    `;
  }

  async function loadData(){
    try{
      const res = await fetch("./data/site-data.json", { cache: "no-store" });
      if(!res.ok) throw new Error("JSON fetch failed (" + res.status + ")");
      const j = await res.json();
      if(!j?.siteContent?.products) throw new Error("Invalid site data");
      try{
        Object.keys(localStorage).forEach((k)=> {
          if(/^site-data-v\d+$/.test(k) && k !== APP_STORAGE_DATA_KEY){
            localStorage.removeItem(k);
          }
        });
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(j));
      }catch(_){
        // Ignore quota / private-mode write failures; page can still render.
      }
      return j;
    }catch(err){
      const raw = localStorage.getItem(APP_STORAGE_DATA_KEY);
      if(raw){
        try{
          const cached = JSON.parse(raw);
          if(cached?.siteContent?.products) return cached;
        }catch(_){
          localStorage.removeItem(APP_STORAGE_DATA_KEY);
        }
      }
      throw err;
    }
  }

  function createTopbar(brandName, activeKey, onGetQuote){
    const lang = getLang();
    const nav = T[lang].nav;
    const wrap = document.createElement("div");
    wrap.className = "topbar";
    wrap.innerHTML = `
      <div class="container topbar-inner">
        <a class="brand" href="index.html" aria-label="${safeText(brandName)}">
          <img class="logo" src="./assets/images/LOGO.png" alt="${safeText(brandName)}" width="66" height="48">
        </a>
        <nav class="nav" aria-label="Primary navigation">
          <a href="index.html" data-nav="home" class="${activeKey==='home'?'active':''}">${nav.home}</a>
          <a href="products.html" data-nav="products" class="${activeKey==='products'?'active':''}">${nav.products}</a>
          <a href="about.html" data-nav="about" class="${activeKey==='about'?'active':''}">${nav.about}</a>
          <a href="contact.html" data-nav="contact" class="${activeKey==='contact'?'active':''}">${nav.contact}</a>
        </nav>
        <div class="right-tools">
          <button class="cta" type="button" id="getQuoteBtn">${T[lang].common.getQuote}</button>
        </div>
      </div>
    `;

    wrap.querySelector("#getQuoteBtn").addEventListener("click", onGetQuote);
    return wrap;
  }

  function inquiryModalTemplate(lang){
    const tt = T[lang].modal;
    return `
      <div class="modal-backdrop" id="inquiryBackdrop" aria-hidden="true">
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="inquiryTitle">
          <div class="modal-head">
            <b id="inquiryTitle">${tt.title}</b>
            <button class="modal-close" type="button" id="inquiryClose" aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            <div class="grid-2" style="grid-template-columns: 1fr 1fr; gap: 12px;">
              <div class="field">
                <label>${tt.name}</label>
                <input id="inquiryName" placeholder="John" />
              </div>
              <div class="field">
                <label>${tt.company}</label>
                <input id="inquiryCompany" placeholder="Company Ltd." />
              </div>
              <div class="field">
                <label>${tt.email}</label>
                <input id="inquiryEmail" placeholder="name@example.com" />
              </div>
              <div class="field">
                <label>${tt.phone}</label>
                <input id="inquiryPhone" placeholder="+15551234567" />
              </div>
              <div class="field" style="grid-column: 1 / -1;">
                <label>${tt.product}</label>
                <input id="inquiryProduct" placeholder="" />
              </div>
              <div class="field" style="grid-column: 1 / -1;">
                <label>${tt.message}</label>
                <textarea id="inquiryMessage" placeholder="Please quote price, MOQ, lead time, and available accessories."></textarea>
              </div>
            </div>
            <div class="mini-note" style="margin-top: 10px;">${tt.whatsappHint}</div>
            <div class="form-actions" style="margin-top: 12px;">
              <button class="btn btn-accent" type="button" id="inquirySubmit">${tt.submit}</button>
              <button class="btn" type="button" id="inquiryCancel">${tt.cancel}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function openInquiryModal(opts){
    // opts: { defaultProduct, defaultMessage }
    const lang = getLang();
    const backdrop = document.getElementById("inquiryBackdrop");
    if(!backdrop){
      document.body.insertAdjacentHTML("beforeend", inquiryModalTemplate(lang));
    }
    const backdropEl = document.getElementById("inquiryBackdrop");
    backdropEl.classList.add("open");
    backdropEl.setAttribute("aria-hidden", "false");
    const productInput = document.getElementById("inquiryProduct");
    const msgInput = document.getElementById("inquiryMessage");
    if(productInput) productInput.value = opts?.defaultProduct || "";
    if(msgInput) msgInput.value = opts?.defaultMessage || "";
  }

  function closeInquiryModal(){
    const backdropEl = document.getElementById("inquiryBackdrop");
    if(backdropEl){
      backdropEl.classList.remove("open");
      backdropEl.setAttribute("aria-hidden", "true");
    }
  }

  function initInquiryModalHandlers(company){
    if(document.getElementById("inquiryBackdrop")){
      // Ensure handlers exist (avoid duplicate bindings on reload)
      const submitBtn = document.getElementById("inquirySubmit");
      if(submitBtn && submitBtn.dataset.bound === "1") return;
    }
    document.body.insertAdjacentHTML("beforeend", inquiryModalTemplate(getLang()));
    const lang = getLang();
    const tt = T[lang].modal;
    const backdropEl = document.getElementById("inquiryBackdrop");
    const closeBtn = document.getElementById("inquiryClose");
    const cancelBtn = document.getElementById("inquiryCancel");
    const submitBtn = document.getElementById("inquirySubmit");
    submitBtn.dataset.bound = "1";

    const stop = (ev)=> ev.stopPropagation();
    backdropEl.addEventListener("click", ()=> closeInquiryModal());
    document.querySelector(".modal").addEventListener("click", stop);
    closeBtn.addEventListener("click", ()=> closeInquiryModal());
    cancelBtn.addEventListener("click", ()=> closeInquiryModal());

    submitBtn.addEventListener("click", ()=> {
      const name = (document.getElementById("inquiryName").value || "").trim();
      const companyName = (document.getElementById("inquiryCompany").value || "").trim();
      const email = (document.getElementById("inquiryEmail").value || "").trim();
      const phone = (document.getElementById("inquiryPhone").value || "").trim();
      const product = (document.getElementById("inquiryProduct").value || "").trim();
      const message = (document.getElementById("inquiryMessage").value || "").trim();

      const parts = [
        `${company.name} - ${T[lang].modal.title}`,
        product ? `Product: ${product}` : "",
        name ? `Name: ${name}` : "",
        companyName ? `Company: ${companyName}` : "",
        email ? `Email: ${email}` : "",
        phone ? `WhatsApp/Phone: ${phone}` : "",
        message ? `Message: ${message}` : ""
      ].filter(Boolean);

      const waPhone = (company.whatsappPhone || "").replace(/[^\d+]/g, "");
      // We use wa.me and rely on international number without plus
      const waDigits = waPhone.replace("+", "");
      const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(parts.join("\n"))}`;

      closeInquiryModal();
      window.open(waUrl, "_blank", "noopener");
    });
  }

  function createSideRail(company, onContact){
    const lang = getLang();
    const tt = T[lang].chat;
    const wrap = document.createElement("div");
    wrap.className = "side-rail";
    wrap.innerHTML = `
      <div class="chat-panel" id="chatPanel" role="dialog" aria-modal="false" aria-label="${safeText(tt.title)}">
        <div class="chat-head">
          <b>${safeText(tt.title)}</b>
          <button class="chat-close" type="button" id="chatClose" aria-label="Close">✕</button>
        </div>
        <div class="chat-body" id="chatBody">
          <div class="bubble">Hi! How can I help you?</div>
          <div class="mini-note">Choose a quick reply or open WhatsApp/email to send your message.</div>
          <div class="chat-actions">
            ${tt.quickReplies.map((r)=> `<button class="btn" type="button" data-quick="${encodeURIComponent(r)}">${safeText(r)}</button>`).join("")}
          </div>
          <div class="mini-note" style="margin-top:4px;">We reply within 12 hours.</div>
        </div>
      </div>
      <div class="side-rail-stack">
        <button class="side-rail-item" type="button" id="sideRailContact" aria-label="Contact Supplier">
          <span class="side-rail-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"/></svg>
          </span>
          <span class="side-rail-text">Contact<br>Supplier</span>
        </button>
        <button class="side-rail-item" type="button" id="sideRailChat" aria-label="Chat Now">
          <span class="side-rail-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 1 3 3v1h2a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2V4a3 3 0 0 1 3-3zm1 4V4a1 1 0 1 0-2 0v1h2zm-5 4h10v2H8V9zm0 4h6v2H8v-2z"/></svg>
          </span>
          <span class="side-rail-text">Chat<br>Now!</span>
        </button>
      </div>
    `;

    const panel = wrap.querySelector("#chatPanel");
    wrap.querySelector("#chatClose").addEventListener("click", ()=> panel.classList.remove("open"));
    wrap.querySelector("#sideRailChat").addEventListener("click", ()=> panel.classList.toggle("open"));
    wrap.querySelector("#sideRailContact").addEventListener("click", ()=> {
      if(typeof onContact === "function") onContact();
      else openInquiryModal({ defaultProduct: "", defaultMessage: "Please send your quotation, MOQ, and lead time." });
    });

    wrap.querySelectorAll("[data-quick]").forEach((btn)=> {
      btn.addEventListener("click", ()=> {
        const quick = decodeURIComponent(btn.getAttribute("data-quick") || "");
        const waPhone = (company.whatsappPhone || "").replace(/[^\d+]/g, "");
        const waDigits = waPhone.replace("+", "");
        const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(quick)}`;
        window.open(waUrl, "_blank", "noopener");
      });
    });

    return wrap;
  }

  function splitHeroIcon(type){
    const icons = {
      products: '<svg viewBox="0 0 24 24"><path d="M4 7h16v3H4V7zm0 5h16v3H4v-3zm0 5h10v3H4v-3z"/></svg>',
      years: '<svg viewBox="0 0 24 24"><path d="M7 2h10v2h3v18H4V4h3V2zm2 2v2h6V4H9zm-3 6h12v2H6v-2zm0 4h12v2H6v-2z"/></svg>',
      countries: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm7.9 9h-3.05a15.9 15.9 0 0 0-1.2-4.36A8.03 8.03 0 0 1 19.9 11zM12 4c.95 1.55 1.62 3.36 1.95 5.35H10.05C10.38 7.36 11.05 5.55 12 4zM8.35 6.64A15.9 15.9 0 0 0 7.15 11H4.1a8.03 8.03 0 0 1 4.25-4.36zM4.1 13h3.05c.22 1.53.62 3 1.2 4.36A8.03 8.03 0 0 1 4.1 13zm3.25 2.64c.58 1.36.98 2.83 1.2 4.36H10.05c-.33-1.99-1-3.8-1.95-5.36H7.35zm4.7 5.36h3.9c-.95-1.56-1.62-3.37-1.95-5.36h-3.9c.33 1.99 1 3.8 1.95 5.36zm5.45-5.36h3.05a8.03 8.03 0 0 1-4.25 4.36c.58-1.36.98-2.83 1.2-4.36zm0-2c-.22-1.53-.62-3-1.2-4.36A8.03 8.03 0 0 1 19.9 11h-3.05z"/></svg>',
      team: '<svg viewBox="0 0 24 24"><path d="M9 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM3 20v-1c0-2.2 2.7-4 6-4s6 1.8 6 4v1H3zm12 0v-1c0-1.2-.5-2.3-1.4-3.2 1.7.3 3.6.9 5.4 1.9.8.4 1.5 1.3 1.5 2.3V20h-5.5z"/></svg>'
    };
    return icons[type] || icons.products;
  }

  function renderHomeHero(data){
    const block = data.siteContent.homeBanner || {};
    const images = (block.images && block.images.length)
      ? block.images
      : [block.image || "./assets/images/banner-professional-power-tools-1920x680-yellowstats.png"];
    const link = block.link || "products.html";
    const alt = block.alt || "Professional Power Tools - Powering Every Project";
    const interval = Number(block.interval) > 0 ? Number(block.interval) : 2000;
    const hero = document.createElement("section");
    hero.className = "hero home-hero-banner";

    if(images.length === 1){
      hero.innerHTML = `
        <a class="home-hero-link" href="${safeText(link)}" aria-label="${safeText(alt)}">
          <img src="${safeText(images[0])}" alt="${safeText(alt)}">
        </a>
      `;
      return hero;
    }

    let idx = 0;
    hero.innerHTML = `
      <div class="home-hero-carousel">
        ${images.map((src, i)=> `
          <a class="home-hero-slide ${i === 0 ? "active" : ""}" data-idx="${i}" href="${safeText(link)}" aria-label="${safeText(alt)}">
            <img src="${safeText(src)}" alt="${safeText(alt)}">
          </a>
        `).join("")}
      </div>
    `;

    const slides = hero.querySelectorAll(".home-hero-slide");
    setInterval(()=> {
      idx = (idx + 1) % slides.length;
      slides.forEach((el)=> el.classList.toggle("active", Number(el.getAttribute("data-idx")) === idx));
    }, interval);

    return hero;
  }

  function renderCinematicHero(data){
    const lang = getLang();
    const slides = (data.siteContent.hero?.slides || []).slice(0, 5);
    const fallback = {
      image: "./assets/images/banner-home-hero.png",
      kicker: "OEM/ODM Offers for Global Buyers",
      title: "Powerful Tools & Accessories Collection",
      subtitle: "Reliable performance for distributors, wholesalers, and OEM brands.",
      cta: "View Products",
      ctaLink: "products.html"
    };
    const heroSlides = slides.length ? slides.map((s)=> ({
      image: s.image || fallback.image,
      kicker: pick(s.kicker, lang) || pick(s.subtitle, lang) || fallback.kicker,
      title: pick(s.title, lang) || fallback.title,
      subtitle: pick(s.subtitle, lang) || fallback.subtitle,
      cta: pick(s.cta, lang) || fallback.cta,
      ctaLink: s.ctaLink || fallback.ctaLink
    })) : [fallback];

    let slideIdx = 0;
    const hero = document.createElement("section");
    hero.className = "hero cinematic-hero";

    function slideHTML(i){
      const slide = heroSlides[i];
      return `
        <div class="cinematic-slide ${i === slideIdx ? "active" : ""}" data-idx="${i}">
          <img src="${safeText(slide.image)}" alt="${safeText(slide.title)}">
          <div class="cinematic-overlay"></div>
          <div class="cinematic-content">
            <div class="cinematic-kicker">${safeText(slide.kicker)}</div>
            <h1>${safeText(slide.title)}</h1>
            <a class="cinematic-cta" href="${safeText(slide.ctaLink)}">${safeText(slide.cta)}</a>
          </div>
        </div>
      `;
    }

    hero.innerHTML = `
      <div class="cinematic-carousel">
        ${heroSlides.map((_, i)=> slideHTML(i)).join("")}
        ${heroSlides.length > 1 ? `
          <button class="cinematic-nav cinematic-prev" type="button" aria-label="Previous slide">‹</button>
          <button class="cinematic-nav cinematic-next" type="button" aria-label="Next slide">›</button>
        ` : ""}
      </div>
    `;

    function setSlide(i){
      slideIdx = (i + heroSlides.length) % heroSlides.length;
      hero.querySelectorAll(".cinematic-slide").forEach((el)=> {
        el.classList.toggle("active", Number(el.getAttribute("data-idx")) === slideIdx);
      });
    }

    hero.querySelector(".cinematic-prev")?.addEventListener("click", ()=> setSlide(slideIdx - 1));
    hero.querySelector(".cinematic-next")?.addEventListener("click", ()=> setSlide(slideIdx + 1));

    if(heroSlides.length > 1){
      setInterval(()=> setSlide(slideIdx + 1), 4000);
    }

    return hero;
  }

  function renderSplitHero(data){
    const block = data.siteContent.splitHero || {};
    const panels = block.panels || [];
    const stats = block.stats || [];
    const hero = document.createElement("section");
    hero.className = "hero split-hero";
    hero.innerHTML = `
      <div class="split-hero-inner">
        <div class="split-hero-collage" aria-hidden="true">
          ${panels.map((panel, i)=> `
            <div class="collage-panel collage-panel-${i + 1}">
              <img src="${safeText(panel.image)}" alt="${safeText(panel.alt || "Power tool")}">
            </div>
          `).join("")}
        </div>
        <div class="split-hero-copy">
          <h1>${safeText(block.title || "PROFESSIONAL POWER TOOLS")}</h1>
          <h2>${safeText(block.subtitle || "POWERING EVERY PROJECT")}</h2>
          <p>${safeText(block.tagline || "Reliable Tools. Real Performance.")}</p>
          <div class="split-hero-stats">
            ${stats.map((item)=> `
              <div class="split-hero-stat">
                <span class="split-hero-stat-icon">${splitHeroIcon(item.icon)}</span>
                <strong>${safeText(item.value || "")}</strong>
                <span>${safeText(item.label || "")}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    return hero;
  }

  function renderHome(data){
    const lang = getLang();
    const c = document.getElementById("app");

    c.appendChild(renderHomeHero(data));
    c.appendChild(renderFlagBar(data));
  }

  const DEFAULT_MARKETS = [
    { code: "us", name: "USA" },
    { code: "gb", name: "United Kingdom" },
    { code: "de", name: "Germany" },
    { code: "fr", name: "France" },
    { code: "it", name: "Italy" },
    { code: "es", name: "Spain" },
    { code: "ae", name: "UAE" },
    { code: "sa", name: "Saudi Arabia" },
    { code: "nl", name: "Netherlands" },
    { code: "au", name: "Australia" }
  ];

  function renderFlagBar(data){
    const markets = (data.siteContent?.exportMarkets && data.siteContent.exportMarkets.length)
      ? data.siteContent.exportMarkets
      : DEFAULT_MARKETS;
    const wrap = document.createElement("section");
    wrap.className = "flag-bar";
    wrap.innerHTML = `
      <div class="container">
        <div class="flag-row">
          ${markets.slice(0,10).map((m)=> `
            <div class="flag-item">
              <img src="https://flagcdn.com/w160/${safeText(m.code)}.png" alt="${safeText(m.name)} flag" width="64" height="44" loading="lazy">
              <span>${safeText(m.name)}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
    return wrap;
  }

  function advantageIcon(type){
    const icons = {
      team: '<svg viewBox="0 0 24 24"><path d="M7 2h10v4H7V2zm-2 6h14v12H5V8zm2 2v8h10v-8H7zm2 2h2v4H9v-4zm4 0h2v4h-2v-4z"/></svg>',
      delivery: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 5v4.59l3.3 3.3-1.42 1.42L11 12.41V7h2z"/><path d="M13 1l1.5 3L18 5.5 15.5 7 17 10l-4-2-4 2 1.5-3L6 5.5 10.5 4 12 1z" opacity="0.55"/></svg>',
      quality: '<svg viewBox="0 0 24 24"><path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.3L12 14.8 7.2 16.8l.9-5.3L4.2 7.7l5.4-.8L12 2zm0 3.2L10.8 7 8.4 7.3l2 2-0.5 2.4L12 10.4l2.1 1.3-.5-2.4 2-2L13.2 7 12 5.2z"/></svg>',
      service: '<svg viewBox="0 0 24 24"><path d="M12 1a9 9 0 0 0-9 9v3a3 3 0 0 0 3 3h1v-8H5a7 7 0 0 1 14 0h-2v8h1a3 3 0 0 0 3-3v-3a9 9 0 0 0-9-9zm-1 13v5h2v-5h-2z"/></svg>'
    };
    return icons[type] || icons.team;
  }

  function renderAdvantages(data){
    const lang = getLang();
    const tt = T[lang].home;
    const block = data.siteContent.advantagesShowcase || {};
    const title = block.title || tt.advantagesTitle;
    const subtitle = block.subtitle || tt.advantagesDesc;
    const images = block.images || {};
    const mainImg = images.main || "./assets/images/advantages-main.png";
    const topImg = images.top || "./assets/images/advantages-top.png";
    const bottomImg = images.bottom || "./assets/images/advantages-bottom.png";
    const fourthImg = images.fourth || "./assets/images/advantages-cert.png";
    const section = document.createElement("section");
    section.className = "section section-sm advantages-section page-bottom";
    section.innerHTML = `
      <div class="container">
        <div class="advantages-head">
          <h2>${safeText(title)}</h2>
          <p>${safeText(subtitle)}</p>
        </div>
        <div class="advantages-layout">
          <div class="advantages-list">
            ${(data.siteContent.advantages || []).map((a)=> `
              <div class="advantage-item">
                <div class="advantage-icon">${advantageIcon(a.icon)}</div>
                <div class="advantage-text">
                  <h4>${pick(a.title, lang)}</h4>
                  <p>${pick(a.desc, lang)}</p>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="advantages-showcase">
            <div class="showcase-main">
              <img alt="Featured product" src="${safeText(mainImg)}">
            </div>
            <div class="showcase-top">
              <img alt="Product showcase" src="${safeText(topImg)}">
            </div>
            <div class="showcase-bottom-row">
              <div class="showcase-bottom">
                <img alt="Product showcase" src="${safeText(bottomImg)}">
              </div>
              <div class="showcase-fourth">
                <img alt="Certificates" src="${safeText(fourthImg)}">
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    return section;
  }

  function renderCategories(data){
    const lang = getLang();
    const tt = T[lang].home;
    const cats = data.siteContent.productCategories || [];
    const section = document.createElement("section");
    section.className = "cat-section";
    section.innerHTML = `
      <div class="container">
        <div class="section-title">
          <h2>${tt.categoriesTitle}</h2>
          <p>Browse categories to see available models.</p>
        </div>
      </div>
      <div class="cat-board">
        ${cats.map((cat)=> `
          <a class="cat-panel" href="products.html?cat=${encodeURIComponent(cat.id)}">
            <img alt="${pick(cat.name, lang)}" src="${cat.image || placeholderSvg(pick(cat.name, lang))}">
            <span class="cat-label">${pick(cat.name, lang)}</span>
          </a>
        `).join("")}
      </div>
    `;
    return section;
  }

  function processStepIcon(type){
    const icons = {
      idea: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.8c.6.5 1 1.2 1.1 2V17h4.8v-.5c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z"/></svg>',
      specs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m14 4 6 6-9.5 9.5H4.5v-6L14 4z"/><path d="m12 6 6 6"/></svg>',
      quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h3"/><circle cx="15" cy="15.5" r="2.2"/><path d="M15 13.8v-.5M15 17.7v-.5"/></svg>',
      design3d: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12 4 7.5M12 12l8-4.5M12 12v9"/></svg>',
      tooling: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20h16M7 20V10h10v10M9 10V6h6v4"/><path d="M10 14h4"/></svg>',
      sample: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m14.7 6.3 1 1a2 2 0 0 0 2.8 0l.5-.5a2 2 0 0 0 0-2.8l-1-1a2 2 0 0 0-2.8 0l-.5.5a2 2 0 0 0 0 2.8z"/><path d="m4 20 7.5-7.5"/><path d="M12 8l4 4"/></svg>',
      testing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 6h11M8 12h11M8 18h7"/><path d="m4 6 1.2 1.2L7 5.4M4 12l1.2 1.2L7 11.4"/></svg>',
      delivery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 20h18M5 20V9l7-5 7 5v11"/><path d="M9 20v-6h6v6"/></svg>'
    };
    return icons[type] || icons.idea;
  }

  function renderCustomizationProcess(data){
    const block = data.siteContent.customizationProcess || {};
    const steps = block.steps || [];
    const top = steps.slice(0, 4);
    const bottom = steps.slice(4, 8);
    const section = document.createElement("section");
    section.className = "process-section page-bottom";

    function cardHTML(s, i){
      const num = s.num || String(i + 1).padStart(2, "0");
      const title = s.title || "";
      const desc = s.desc || "";
      return `
        <article class="process-card">
          <div class="process-card-body">
            <span class="process-badge">${safeText(num)}</span>
            <div class="process-card-icon">${processStepIcon(s.icon)}</div>
            <h3>${safeText(title)}</h3>
            <p>${safeText(desc)}</p>
          </div>
          <div class="process-card-media">
            <img src="${s.image || placeholderSvg(title)}" alt="${safeText(title)}">
          </div>
        </article>
      `;
    }

    section.innerHTML = `
      <div class="container">
        <div class="process-head">
          <h2>${safeText(block.title || "Customization Process")}</h2>
          <p>${safeText(block.subtitle || "")}</p>
        </div>
        <div class="process-flow">
          <div class="process-row process-row-top">
            ${top.map((s, i)=> cardHTML(s, i)).join("")}
          </div>
          <div class="process-row process-row-bottom process-row-rev">
            ${bottom.map((s, i)=> cardHTML(s, i + 4)).join("")}
          </div>
          <svg class="process-flow-line" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
            <path class="process-flow-path" d="M50 115 H950 Q980 115 980 170 V250 Q980 305 950 305 H50" fill="none" />
            <circle cx="275" cy="115" r="5.5" />
            <circle cx="500" cy="115" r="5.5" />
            <circle cx="725" cy="115" r="5.5" />
            <circle cx="275" cy="305" r="5.5" />
            <circle cx="500" cy="305" r="5.5" />
            <circle cx="725" cy="305" r="5.5" />
            <polygon points="262,106 282,115 262,124" />
            <polygon points="487,106 507,115 487,124" />
            <polygon points="712,106 732,115 712,124" />
            <polygon points="288,296 268,305 288,314" />
            <polygon points="513,296 493,305 513,314" />
            <polygon points="738,296 718,305 738,314" />
          </svg>
        </div>
      </div>
    `;
    return section;
  }

  function renderPromoStrip(data){
    const DEFAULT_PROMO_SLIDES = [
      {
        image: "./assets/images/banner-promo-strip.png",
        kicker: "Special Offer For",
        title: "Make Your Perfect Style",
        cta: "Shop Now",
        ctaLink: "products.html"
      },
      {
        image: "./assets/images/banner-promo-strip-02.png",
        kicker: "Limited Time Deal",
        title: "Cordless Drill Collection",
        cta: "Shop Now",
        ctaLink: "products.html?cat=drilling-fastening"
      },
      {
        image: "./assets/images/banner-promo-strip-03.png",
        kicker: "OEM / ODM Ready",
        title: "Cutting Tools For Every Job",
        cta: "Shop Now",
        ctaLink: "products.html?cat=grinding-cutting"
      }
    ];
    const block = data.siteContent.promoStrip || {};
    const slides = (Array.isArray(block.slides) && block.slides.length > 1)
      ? block.slides
      : DEFAULT_PROMO_SLIDES;
    let idx = 0;
    const section = document.createElement("section");
    section.className = "promo-strip";
    section.innerHTML = `
      <div class="promo-strip-track">
        ${slides.map((slide, i)=> `
          <div class="promo-strip-inner" data-idx="${i}">
            <img class="promo-strip-bg" src="${safeText(slide.image)}" alt="${safeText(slide.title)}">
            <div class="promo-strip-overlay"></div>
            <div class="promo-strip-content">
              <div class="promo-strip-copy">
                <div class="promo-strip-kicker">${safeText(slide.kicker || "")}</div>
                <h2>${safeText(slide.title || "")}</h2>
              </div>
              <a class="promo-strip-cta" href="${safeText(slide.ctaLink || "products.html")}">${safeText(slide.cta || "Shop Now")}</a>
            </div>
          </div>
        `).join("")}
        <button class="promo-strip-nav promo-strip-prev" type="button" aria-label="Previous banner">‹</button>
        <button class="promo-strip-nav promo-strip-next" type="button" aria-label="Next banner">›</button>
      </div>
    `;

    const inners = ()=> section.querySelectorAll(".promo-strip-inner");
    function setSlide(i){
      idx = (i + slides.length) % slides.length;
      section.classList.add("is-manual");
      inners().forEach((el)=> {
        el.classList.toggle("active", Number(el.getAttribute("data-idx")) === idx);
      });
      clearTimeout(section._promoResume);
      section._promoResume = setTimeout(()=> {
        section.classList.remove("is-manual");
        inners().forEach((el)=> el.classList.remove("active"));
      }, 8000);
    }
    section.querySelector(".promo-strip-prev").addEventListener("click", ()=> setSlide(idx - 1));
    section.querySelector(".promo-strip-next").addEventListener("click", ()=> setSlide(idx + 1));
    return section;
  }

  function whyIcon(type){
    const icons = {
      factory: '<svg viewBox="0 0 24 24"><path d="M3 21V9l6-2v2l6-2v3l6-2v13H3zm2-2h2v-3H5v3zm4 0h2v-3H9v3zm4 0h2v-3h-2v3zm4 0h2v-3h-2v3zM5 14h2v-3H5v3zm8 0h2v-3h-2v3z"/></svg>',
      sample: '<svg viewBox="0 0 24 24"><path d="M12 2 4 6v6c0 5 3.4 9.4 8 10 4.6-.6 8-5 8-10V6l-8-4zm0 3.2 5 2.4v4.5c0 3.4-2.2 6.5-5 7.1-2.8-.6-5-3.7-5-7.1V7.6l5-2.4z"/></svg>',
      models: '<svg viewBox="0 0 24 24"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.2 6.5 3.6L12 11.5 5.5 7.8 12 4.2zM5 9.5l6 3.4V19l-6-3.3V9.5zm8 9.5v-6.1l6-3.4v6.2L13 19z"/></svg>',
      moq: '<svg viewBox="0 0 24 24"><path d="M4 7h16v3H4V7zm0 5h16v3H4v-3zm0 5h16v3H4v-3z"/></svg>',
      staff: '<svg viewBox="0 0 24 24"><path d="M9 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM3 20v-1c0-2.2 2.7-4 6-4s6 1.8 6 4v1H3zm12 0v-1c0-1.2-.5-2.3-1.4-3.2 1.7.3 3.6.9 5.4 1.9.8.4 1.5 1.3 1.5 2.3V20h-5.5z"/></svg>',
      rd: '<svg viewBox="0 0 24 24"><path d="M12 2 4 6v6c0 4.4 3.1 8.4 8 9.5 4.9-1.1 8-5.1 8-9.5V6l-8-4zm-1 13-3.5-3.5 1.4-1.4L11 12.2l4.1-4.1 1.4 1.4L11 15z"/></svg>'
    };
    return icons[type] || icons.factory;
  }

  function renderWhyChoose(data){
    const lang = getLang();
    const tt = T[lang].home;
    const block = data.siteContent.whyChooseShowcase || {};
    const highlights = block.highlights || [];
    const poster = block.videoPoster || "./assets/images/banner-about.png";
    const videoUrl = block.videoUrl || "";
    const title = block.title || tt.whyTitle;
    const subtitle = block.subtitle || tt.whySubtitle || "";
    const section = document.createElement("section");
    section.className = "section section-sm page-bottom why-choose";
    section.innerHTML = `
      <div class="container">
        <div class="walk-head">
          <h2>${safeText(title)}</h2>
          <p>${safeText(subtitle)}</p>
        </div>
        <div class="walk-layout">
          <div class="walk-video" id="walkVideo">
            ${videoUrl ? `<video src="${safeText(videoUrl)}" poster="${safeText(poster)}" controls playsinline></video>` : `<img alt="${safeText(title)}" src="${safeText(poster)}"><button class="walk-play" type="button" aria-label="Play video"><span></span></button>`}
          </div>
          <div class="walk-stats">
            ${highlights.map((h)=> `
              <div class="walk-stat">
                <span class="walk-icon">${whyIcon(h.icon)}</span>
                <span>${safeText(h.text)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    return section;
  }

  function renderTestimonials(data){
    const lang = getLang();
    const tt = T[lang].home;
    const section = document.createElement("section");
    section.className = "section section-sm page-bottom";
    section.innerHTML = `
      <div class="container">
        <div class="section-title">
          <h2>${tt.testimonialsTitle}</h2>
          <p>${lang==="ar" ? "نركز على الاستجابة السريعة وجودة ثابتة." : "Fast response and stable quality—built for repeat orders."}</p>
        </div>
        <div class="grid-4 testimonial-grid">
          ${(data.siteContent.testimonials || []).map((t)=> `
            <div class="card testimonial-card">
              <img class="testimonial-avatar" alt="${safeText(t.name || "")}" src="${t.avatar || placeholderSvg(t.name || "Buyer")}">
              <h4>${safeText(t.name || "")}</h4>
              <div class="muted2" style="font-size:12px; margin-top:-4px;">${pick(t.role, lang)}</div>
              <div class="muted" style="font-size: 13px; line-height: 1.8; margin-top: 10px;">“${pick(t.quote, lang)}”</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
    return section;
  }

  function renderCustomerSuggestions(data){
    const lang = getLang();
    const tt = T[lang].home;
    const block = data.siteContent.customerSuggestions || {};
    const items = block.items || [];
    if(!items.length) return document.createDocumentFragment();

    const section = document.createElement("section");
    section.className = "section section-sm page-bottom suggestions-section";
    section.innerHTML = `
      <div class="container">
        <div class="section-title">
          <h2>${pick(block.title, lang) || tt.suggestionsTitle}</h2>
          <p>${pick(block.subtitle, lang) || tt.suggestionsDesc}</p>
        </div>
        <div class="grid-4 suggestion-grid">
          ${items.map((item)=> `
            <a class="suggestion-card" href="${safeText(item.link || "products.html")}">
              <div class="suggestion-image">
                <img alt="${safeText(pick(item.title, lang))}" src="${item.image || placeholderSvg(pick(item.title, lang))}">
                ${pick(item.badge, lang) ? `<span class="suggestion-badge">${safeText(pick(item.badge, lang))}</span>` : ""}
              </div>
              <div class="suggestion-body">
                <h4>${safeText(pick(item.title, lang))}</h4>
                <p class="suggestion-desc">${safeText(pick(item.desc, lang))}</p>
                ${(item.highlights || []).length ? `
                  <ul class="suggestion-highlights">
                    ${item.highlights.map((h)=> `<li>${safeText(typeof h === "string" ? h : pick(h, lang))}</li>`).join("")}
                  </ul>
                ` : ""}
                <span class="suggestion-cta">${tt.viewOptions} →</span>
              </div>
            </a>
          `).join("")}
        </div>
      </div>
    `;
    return section;
  }

  function renderHomeQuoteCta(data){
    const lang = getLang();
    const tt = T[lang].home;
    const company = data.company || {};
    const categories = data.siteContent.productCategories || [];
    const section = document.createElement("section");
    section.className = "home-quote-cta";
    section.innerHTML = `
      <div class="container home-quote-grid">
        <div class="home-quote-copy">
          <h2>${tt.quoteTitle}</h2>
          <p>${tt.quoteDesc}</p>
          <div class="home-quote-contacts">
            <a class="home-quote-contact" href="mailto:${safeText(company.email)}">
              <span class="home-quote-icon" aria-hidden="true">✉</span>
              <span>${safeText(company.email)}</span>
            </a>
            <a class="home-quote-contact" href="${safeText(company.social?.whatsapp || "#")}" target="_blank" rel="noopener">
              <span class="home-quote-icon" aria-hidden="true">☎</span>
              <span>WhatsApp: ${safeText(company.whatsappPhone || company.phone || "")}</span>
            </a>
          </div>
          <a class="cta home-quote-wa-btn" href="${safeText(company.social?.whatsapp || "#")}" target="_blank" rel="noopener">${tt.chatWhatsApp}</a>
          <div class="home-quote-socials">
            <a class="home-quote-social-link" href="${safeText(company.social?.facebook || "#")}" target="_blank" rel="noopener" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5V6.7c0-.8.6-1 1-1h2.5V2h-3.4C12.8 2 11 3.8 11 6.2V8.5H8v3.1h3v7.4h3v-7.4h2.6l.4-3.1H14z"/></svg>
            </a>
            <a class="home-quote-social-link" href="${safeText(company.social?.instagram || "#")}" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm-5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zM18 6.8a1.2 1.2 0 1 1-1.2 1.2A1.2 1.2 0 0 1 18 6.8z"/></svg>
            </a>
          </div>
        </div>
        <div class="home-quote-form-card">
          <h3>${tt.quoteFormTitle}</h3>
          <p>${tt.quoteFormDesc}</p>
          <form class="home-quote-form" id="homeQuoteForm">
            <div class="home-quote-row">
              <div class="field">
                <label>${T[lang].modal.name}</label>
                <input id="hqName" placeholder="Your Name" />
              </div>
              <div class="field">
                <label>${T[lang].modal.email}</label>
                <input id="hqEmail" placeholder="Email Address" />
              </div>
            </div>
            <div class="home-quote-row">
              <div class="field">
                <label>${T[lang].modal.company}</label>
                <input id="hqCompany" placeholder="Company Name" />
              </div>
              <div class="field">
                <label>${lang === "ar" ? "الدولة" : "Country"}</label>
                <input id="hqCountry" placeholder="Country" />
              </div>
            </div>
            <div class="field">
              <label>${lang === "ar" ? "المنتج المطلوب" : "Product Interest"}</label>
              <select id="hqProduct">
                <option value="">${lang === "ar" ? "اختر فئة المنتج" : "Select product category"}</option>
                ${categories.map((c)=> `<option value="${safeText(pick(c.name, lang))}">${safeText(pick(c.name, lang))}</option>`).join("")}
                <option value="Bag Closer Sewing Machine">Bag Closer Sewing Machine</option>
              </select>
            </div>
            <div class="field">
              <label>${lang === "ar" ? "الكمية المتوقعة" : "Estimated Quantity"}</label>
              <input id="hqQty" placeholder="e.g., 500 units" />
            </div>
            <div class="field">
              <label>${T[lang].modal.message}</label>
              <textarea id="hqMessage" placeholder="Tell us about your project..."></textarea>
            </div>
            <button class="btn btn-accent home-quote-submit" type="button" id="hqSubmit">${tt.sendInquiry}</button>
          </form>
        </div>
      </div>
    `;

    const submitBtn = section.querySelector("#hqSubmit");
    submitBtn?.addEventListener("click", ()=> {
      const name = (section.querySelector("#hqName")?.value || "").trim();
      const email = (section.querySelector("#hqEmail")?.value || "").trim();
      const companyName = (section.querySelector("#hqCompany")?.value || "").trim();
      const country = (section.querySelector("#hqCountry")?.value || "").trim();
      const product = (section.querySelector("#hqProduct")?.value || "").trim();
      const qty = (section.querySelector("#hqQty")?.value || "").trim();
      const message = (section.querySelector("#hqMessage")?.value || "").trim();
      const body = [
        `${company.name} - ${tt.quoteFormTitle}`,
        name ? `Name: ${name}` : "",
        email ? `Email: ${email}` : "",
        companyName ? `Company: ${companyName}` : "",
        country ? `Country: ${country}` : "",
        product ? `Product Interest: ${product}` : "",
        qty ? `Estimated Quantity: ${qty}` : "",
        message ? `Message: ${message}` : ""
      ].filter(Boolean).join("\n");
      const waPhone = (company.whatsappPhone || "").replace(/[^\d+]/g, "");
      const waDigits = waPhone.replace("+", "");
      const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(body)}`;
      window.open(waUrl, "_blank", "noopener");
    });

    return section;
  }

  function renderPageBanner(data, key, fallbackTitle, fallbackSubtitle){
    const lang = getLang();
    const banner = data.siteContent?.pageBanners?.[key] || {};
    const title = pick(banner.title, lang) || fallbackTitle || "";
    const subtitle = pick(banner.subtitle, lang) || fallbackSubtitle || "";
    const layout = banner.layout || (banner.overlay === false ? "" : "default");
    const isOem = layout === "oem";
    const section = document.createElement("section");
    section.className = "page-banner" + (isOem ? " page-banner-oem" : (banner.overlay === false ? " page-banner-clean" : ""));

    if(isOem){
      const badge = pick(banner.badge, lang) || "OEM / ODM SERVICE";
      const h1 = pick(banner.headline1, lang) || "FROM YOUR IDEA";
      const h2 = pick(banner.headline2, lang) || "TO";
      const accent = pick(banner.headlineAccent, lang) || "QUALITY PRODUCTS";
      const line1 = pick(banner.line1, lang) || "Professional Customization Process";
      const line2 = pick(banner.line2, lang) || "Reliable Tools. Built for Your Brand.";
      const stats = Array.isArray(banner.stats) && banner.stats.length ? banner.stats : [
        { value: "10+", label: "YEARS EXPERIENCE" },
        { value: "STRICT", label: "QUALITY CONTROL" },
        { value: "FAST", label: "SAMPLE PRODUCTION" },
        { value: "50+", label: "COUNTRIES SERVED" }
      ];
      section.innerHTML = `
        <div class="page-banner-inner oem-banner-inner">
          <img alt="${safeText(badge)}" src="${banner.image || placeholderSvg(badge)}" />
          <div class="oem-banner-shade" aria-hidden="true"></div>
          <div class="oem-banner-content">
            <div class="oem-badge"><span>${safeText(badge)}</span></div>
            <h1 class="oem-title">
              <span class="oem-title-line">${safeText(h1)}</span>
              <span class="oem-title-line">${safeText(h2)} <em>${safeText(accent)}</em></span>
            </h1>
            <p class="oem-sub">${safeText(line1)}<br />${safeText(line2)}</p>
          </div>
          <div class="oem-stats" aria-label="Highlights">
            ${stats.map((s)=> `
              <div class="oem-stat">
                <strong>${safeText(s.value)}</strong>
                <small>${safeText(s.label)}</small>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      const showOverlay = banner.overlay !== false;
      section.innerHTML = `
        <div class="page-banner-inner">
          <img alt="${safeText(title)}" src="${banner.image || placeholderSvg(title)}" />
          ${showOverlay ? `<div class="page-banner-overlay"></div>
          <div class="page-banner-content">
            <div class="kicker">Linken Machinery</div>
            <h1>${safeText(title)}</h1>
            <p>${safeText(subtitle)}</p>
          </div>` : ""}
        </div>
      `;
    }
    document.getElementById("app").appendChild(section);
    document.getElementById("app").appendChild(renderFlagBar(data));
  }

  function renderFooter(data){
    const lang = getLang();
    const year = new Date().getFullYear();
    const footer = document.createElement("footer");
    footer.className = "footer";
    footer.innerHTML = `
      <div class="container footer-inner">
        <div>
          <b>${safeText(data.company.name)}</b>
          <div><small>Factory supply for global B2B buyers.</small></div>
        </div>
        <div>
          <small>© ${year} ${safeText(data.company.name)}. All rights reserved.</small>
          <div style="margin-top:6px;"><small class="muted2">SEO-ready English B2B industrial website.</small></div>
          <div style="margin-top:8px;">
            ${renderFooterSocialLinks(data.company)}
          </div>
        </div>
      </div>
    `;
    return footer;
  }

  function getProductCode(p){
    if(p.code) return safeText(p.code);
    if(p.productCode) return safeText(p.productCode);
    return safeText(p.id).toUpperCase();
  }

  function getProductModel(p, lang){
    if(p.model){
      return typeof p.model === "string" ? p.model : pick(p.model, lang);
    }
    const name = pick(p.name, lang);
    const m = name.match(/^(GK9[-\d]+|(?:DW|MT|MWQ)\s*[\w.-]+)/i);
    if(m) return m[1].replace(/\s+/g, " ").trim();
    return safeText(p.id).toUpperCase();
  }

  function getProductTypeName(p, lang){
    const name = pick(p.name, lang).trim();
    if(!name) return "";
    const code = getProductCode(p);
    if(code){
      const re = new RegExp("^" + code.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*", "i");
      const stripped = name.replace(re, "").trim();
      if(stripped) return stripped;
    }
    // strip leading model codes like D&F-001 / BS-002
    return name.replace(/^[A-Z&]+-\d+\s*/i, "").trim() || name;
  }

  function getProductTitleStartIndex(allProducts){
    return allProducts.findIndex((p)=> p.id === "cg-001" || /^CG-/i.test(getProductCode(p)));
  }

  function getProductDisplayTitle(p, lang, allProducts){
    const code = getProductCode(p);
    const typeName = getProductTypeName(p, lang);
    const startIdx = getProductTitleStartIndex(allProducts);
    const itemIdx = allProducts.findIndex((item)=> item.id === p.id);
    if(startIdx >= 0 && itemIdx >= startIdx){
      if(typeName) return `${code} ${typeName}`;
      return pick(p.name, lang).trim() || code;
    }
    return typeName || pick(p.name, lang).trim() || code;
  }

  function getProductSpecsList(p, lang){
    const list = (p.specs?.[lang] || p.specs?.en || [])
      .filter((s)=> !/^Package:/i.test(String(s).trim()));
    if(list.length) return list.slice(0, 8);
    return [];
  }

  function parseSpecLine(line){
    const text = safeText(line);
    const idx = text.indexOf(":");
    if(idx === -1) return { label: text, value: "" };
    return {
      label: text.slice(0, idx).trim(),
      value: text.slice(idx + 1).trim()
    };
  }

  function normalizeProductImages(container){
    if(!container) return;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if(!ctx) return;

    container.querySelectorAll(".product-main-image").forEach((img)=> {
      const apply = ()=> {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if(!w || !h) return;

        const sampleW = Math.min(w, 220);
        const sampleH = Math.min(h, 220);
        canvas.width = sampleW;
        canvas.height = sampleH;
        ctx.clearRect(0, 0, sampleW, sampleH);
        try {
          ctx.drawImage(img, 0, 0, sampleW, sampleH);
        } catch {
          return;
        }

        const { data } = ctx.getImageData(0, 0, sampleW, sampleH);
        let minX = sampleW, minY = sampleH, maxX = 0, maxY = 0;
        for(let y = 0; y < sampleH; y++){
          for(let x = 0; x < sampleW; x++){
            const i = (y * sampleW + x) * 4;
            const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
            const isContent = a > 12 && !(r <= 8 && g <= 8 && b <= 8);
            if(!isContent) continue;
            if(x < minX) minX = x;
            if(x > maxX) maxX = x;
            if(y < minY) minY = y;
            if(y > maxY) maxY = y;
          }
        }
        if(maxX < minX) return;

        const cw = maxX - minX + 1;
        const ch = maxY - minY + 1;
        const fill = (cw * ch) / (sampleW * sampleH);
        const aspect = cw / ch;
        let scale = Math.pow(1 / Math.max(fill, 0.18), 0.42);
        if(aspect > 1.7 || aspect < 0.58) scale *= 1.06;
        scale = Math.min(1.42, Math.max(1, scale));
        img.style.setProperty("--product-image-scale", scale.toFixed(3));
      };

      if(img.complete) apply();
      else img.addEventListener("load", apply, { once: true });
    });
  }

  function renderProductSpecsHTML(p, lang){
    return getProductSpecsList(p, lang).map((line)=> {
      const { label, value } = parseSpecLine(line);
      return `
        <li>
          <span class="product-spec-label">${safeText(label)}</span>
          <span class="product-spec-value">${safeText(value)}</span>
        </li>
      `;
    }).join("");
  }

  function renderProducts(data){
    const lang = getLang();
    const tt = T[lang].products;
    const app = document.getElementById("app");
    renderPageBanner(data, "products", "Products", "Browse models by category and send an enquiry.");
    const categories = data.siteContent.productCategories || [];
    const products = data.siteContent.products || [];

    const initialCat = urlParams.get("cat") || "";

    const section = document.createElement("section");
    section.className = "section page-bottom";
    section.innerHTML = `
      <div class="container">
        <div class="section-title">
          <h2>${tt.title}</h2>
          <p>${lang==="ar" ? "فلاتر سريعة لعرض المواصفات والموديلات، ثم ارسل استفساراً." : "Filter models quickly, view specs, then send an enquiry."}</p>
        </div>
        <div class="toolbar">
          <div class="filters">
            <select id="catFilter" class="toolbar-sort">
              <option value="">${lang==="ar" ? "كل التصنيفات" : "All Categories"}</option>
              ${categories.map((c)=> `<option value="${c.id}" ${c.id===initialCat?"selected":""}>${pick(c.name, lang)}</option>`).join("")}
            </select>
            <select id="sortBy" class="toolbar-sort">
              <option value="featured">${lang==="ar" ? "الأكثر شيوعاً" : "Featured"}</option>
              <option value="name">${lang==="ar" ? "بالاسم" : "By Name"}</option>
            </select>
          </div>
        </div>
        <div class="products-grid" id="productsGrid"></div>
      </div>
    `;
    app.appendChild(section);

    const grid = section.querySelector("#productsGrid");

    function cardHTML(p){
      const code = getProductCode(p);
      const model = getProductModel(p, lang);
      const typeName = getProductTypeName(p, lang);
      const displayTitle = getProductDisplayTitle(p, lang, products);
      const baseImg = (p.image || "").trim();
      const img = !baseImg
        ? ""
        : (baseImg.startsWith("data:")
          ? baseImg
          : `${baseImg}${baseImg.includes("?") ? "&" : "?"}v=${PRODUCT_IMAGE_VERSION}`);
      const cornerBase = p.cornerImage || "";
      const cornerImg = cornerBase
        ? `${cornerBase}${cornerBase.includes("?") ? "&" : "?"}v=${PRODUCT_IMAGE_VERSION}`
        : "";
      const specs = renderProductSpecsHTML(p, lang);
      return `
        <div class="product-card">
          <div class="img">
            ${img ? `<img class="product-main-image" alt="${safeText(displayTitle || model)}" src="${img}">` : ""}
            ${cornerImg ? `<img class="product-corner-thumb" alt="" src="${safeText(cornerImg)}">` : ""}
          </div>
          <div class="product-specs">
            ${displayTitle ? `<div class="product-type-name">${safeText(displayTitle)}</div>` : ""}
            <ul class="product-spec-list">${specs}</ul>
          </div>
        </div>
      `;
    }

    function renderList(){
      const cat = section.querySelector("#catFilter").value;
      const sortBy = section.querySelector("#sortBy").value;
      let list = products.slice();
      if(cat) list = list.filter(p => p.categoryId === cat);
      if(sortBy === "name"){
        list.sort((a,b)=> pick(a.name, lang).localeCompare(pick(b.name, lang)));
      }
      grid.innerHTML = list.map(cardHTML).join("");
      normalizeProductImages(grid);
      // bind buttons
      grid.querySelectorAll("[data-inquire]").forEach((btn)=> {
        btn.addEventListener("click", ()=> {
          const pid = decodeURIComponent(btn.getAttribute("data-inquire") || "");
          const prod = products.find(x=> x.id === pid);
          openInquiryModal({
            defaultProduct: prod ? pick(prod.name, lang) : "",
            defaultMessage: lang==="ar" ? `مرحباً، أحتاج عرض سعر لـ: ${prod ? pick(prod.name, lang) : ""}` : `Hello, please quote: ${prod ? pick(prod.name, lang) : ""}`
          });
        });
      });
      grid.querySelectorAll("[data-quote]").forEach((btn)=> {
        btn.addEventListener("click", ()=> {
          const pname = decodeURIComponent(btn.getAttribute("data-quote") || "");
          openInquiryModal({
            defaultProduct: pname,
            defaultMessage: lang==="ar" ? "يرجى إرسال السعر و MOQ و مدة التوريد." : "Please send price, MOQ, and lead time."
          });
        });
      });
    }

    section.querySelector("#catFilter").addEventListener("change", renderList);
    section.querySelector("#sortBy").addEventListener("change", renderList);
    renderList();
  }

  function renderAbout(data){
    const lang = getLang();
    const tt = T[lang].about;
    const app = document.getElementById("app");
    renderPageBanner(data, "about", "About Our Factory", "Journey, quality control, certifications, and OEM/ODM capabilities.");
    const factory = data.siteContent.factory;

    const section = document.createElement("section");
    section.className = "section page-bottom";
    section.innerHTML = `
      <div class="container">
        <div class="section-title">
          <h2>${tt.title}</h2>
          <p>${lang==="ar" ? "مسيرة الشركة، الجودة، الشهادات، وقدرات OEM/ODM." : "Journey, quality control, certifications, and OEM/ODM capabilities."}</p>
        </div>
        <div class="grid-3">
          ${(factory?.stats || []).map((s)=> `
            <div class="card">
              <div style="font-size: 30px; font-weight: 900; color: #0d1b2a;">${safeText(s.value)}</div>
              <div class="muted" style="font-size: 13px; line-height: 1.6;">${pick(s.label, lang)}</div>
            </div>
          `).join("")}
        </div>

        <div class="grid-2" style="margin-top: 48px;">
          <div class="card">
            <h3 style="margin:0;">${tt.journey}</h3>
            <div class="list" style="margin-top: 12px;">
              ${(factory?.timeline || []).map((x)=> `
                <div class="li">
                  <div class="tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></div>
                  <div>
                    <b>${safeText(x.year)} - ${pick(x.title, lang)}</b>
                    <span>${pick(x.desc, lang)}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
          <div class="card">
            <h3 style="margin:0;">${tt.qc}</h3>
            <div class="list" style="margin-top: 12px;">
              ${(factory?.qualityControl || []).map((x)=> `
                <div class="li">
                  <div class="tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></div>
                  <div>
                    <b>${pick(x.step, lang)}</b>
                    <span>${pick(x.desc, lang)}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="section-title" style="margin-top: 48px;">
          <h2>${tt.gallery}</h2>
          <p>${lang==="ar" ? "صور حقيقية للتصنيع والفحص والتغليف." : "Real photos for production, testing and packaging."}</p>
        </div>
        <div class="factory-marquee" id="factoryCarousel" aria-label="Factory photos">
          <div class="factory-marquee-track">
            ${(() => {
              const photos = (factory?.factoryGallery || []).filter((g)=> g.image && String(g.image).trim());
              const loop = photos.length ? [...photos, ...photos] : [];
              return loop.map((g)=> `
              <div class="factory-marquee-item">
                <img alt="${pick(g.caption, lang)}" src="${g.image}" loading="lazy">
              </div>
            `).join("");
            })()}
          </div>
        </div>

        ${(() => {
          const certs = (factory?.certifications || []).filter((c)=> c.image && String(c.image).trim());
          if(!certs.length) return "";
          return `
        <div class="section-title" style="margin-top: 48px;">
          <h2>${tt.certifications}</h2>
          <p>${lang==="ar" ? "نماذج لشهادات شائعة. يمكن تخصيصها حسب السوق." : "Sample certifications. We can support market-specific requirements."}</p>
        </div>
        <div class="grid-3">
          ${certs.map((c)=> `
            <div class="card">
              <div class="badge" style="align-self:flex-start;">
                <i></i>
                ${pick(c.name, lang)}
              </div>
              <div style="height: 140px; margin-top: 12px; border-radius: 12px; overflow:hidden; border:1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.03);">
                <img alt="${pick(c.name, lang)}" src="${c.image}" style="width:100%;height:100%;object-fit:cover;">
              </div>
              <div class="muted2" style="font-size: 13px; margin-top: 10px; line-height:1.6;">${lang==="ar" ? "يمكن تقديم وثائق عند الطلب." : "Documentation available on request."}</div>
            </div>
          `).join("")}
        </div>`;
        })()}

        <div class="section-title" style="margin-top: 48px;">
          <h2>${tt.capabilities}</h2>
          <p>${lang==="ar" ? "لدينا خبرة في تخصيص التصميم والتغليف وفق متطلبات العميل." : "Experience in customizing design and packaging for your brand."}</p>
        </div>
        <div class="grid-3">
          ${(factory?.capabilities || []).map((cap)=> `
            <div class="card capability-card">
              ${cap.image ? `<div class="capability-media"><img alt="${pick(cap.title, lang)}" src="${cap.image}"></div>` : ""}
              <h4>${pick(cap.title, lang)}</h4>
              <div class="muted" style="font-size: 13px; line-height:1.7;">${pick(cap.desc, lang)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    app.appendChild(section);
  }

  function renderContact(data){
    const lang = getLang();
    const tt = T[lang].contact;
    const app = document.getElementById("app");
    renderPageBanner(data, "contact", "Contact Us", "We respond within 12 hours.");

    const section = document.createElement("section");
    section.className = "section page-bottom";
    section.innerHTML = `
      <div class="container">
        <div class="section-title">
          <h2>${tt.title}</h2>
          <p>${tt.promise}</p>
        </div>
        <div class="contact-grid">
          <div class="card contact-card">
            <h3 style="margin:0;">${tt.formTitle}</h3>
            <div class="muted2" style="margin-top:6px;font-size:13px; line-height:1.6;">${lang==="ar" ? "اكتب تفاصيل الطلب وسنرد خلال 12 ساعة." : "Tell us your requirements and we will reply within 12 hours."}</div>
            <form class="form" id="contactForm" style="margin-top: 18px;">
              <div class="field">
                <label>${T[lang].modal.name}</label>
                <input id="cName" placeholder="${lang==="ar"?"اسمك":"Your name"}" />
              </div>
              <div class="field">
                <label>${T[lang].modal.company}</label>
                <input id="cCompany" placeholder="${lang==="ar"?"اسم الشركة":"Company" }" />
              </div>
              <div class="field">
                <label>${T[lang].modal.email}</label>
                <input id="cEmail" placeholder="name@example.com" />
              </div>
              <div class="field">
                <label>${T[lang].modal.phone}</label>
                <input id="cPhone" placeholder="${lang==="ar"?"+9665...":"+1..."}" />
              </div>
              <div class="field">
                <label>${T[lang].modal.product}</label>
                <input id="cProduct" placeholder="${lang==="ar"?"مثال: 115mm Electric Angle Grinder":"e.g., 115mm Electric Angle Grinder" }" />
              </div>
              <div class="field">
                <label>${T[lang].modal.message}</label>
                <textarea id="cMessage" placeholder="${lang==="ar" ? "يرجى إرسال السعر و MOQ و مدة التوريد والتغليف..." : "Please include price target, MOQ, lead time, packaging requirements..." }"></textarea>
              </div>
              <div class="form-actions">
                <button class="btn btn-accent" type="button" id="contactSubmit">${lang==="ar" ? "إرسال عبر واتساب" : "Send via WhatsApp"}</button>
                <button class="btn" type="button" id="contactEmail">${lang==="ar" ? "إرسال عبر البريد" : "Send via Email"}</button>
              </div>
              <div class="mini-note">${lang==="ar" ? "الالتزام: خلال 12 ساعة." : "Commitment: respond within 12 hours."}</div>
            </form>
          </div>

          <div class="card">
            <h3 style="margin:0;">${tt.map}</h3>
            <div class="muted2" style="font-size:13px; margin-top:6px; line-height:1.6;">${safeText(data.company.address)}</div>
            <div class="map" style="margin-top: 12px;">
              <iframe title="Google Map" src="${data.company.mapEmbedUrl}" loading="lazy"></iframe>
            </div>
            <div style="margin-top: 14px;">
            ${renderContactLinks(data.company)}
            </div>
            <button class="btn btn-accent" type="button" id="openChat" style="margin-top: 14px;">${tt.onlineChat}</button>
          </div>
        </div>
      </div>
    `;

    app.appendChild(section);

    const openChat = section.querySelector("#openChat");
    if(openChat){
      openChat.addEventListener("click", ()=> {
        document.getElementById("chatPanel")?.classList.add("open");
      });
    }

    const form = section.querySelector("#contactForm");
    const submitBtn = section.querySelector("#contactSubmit");
    const emailBtn = section.querySelector("#contactEmail");

    function buildMessage(){
      const name = (section.querySelector("#cName").value || "").trim();
      const companyName = (section.querySelector("#cCompany").value || "").trim();
      const email = (section.querySelector("#cEmail").value || "").trim();
      const phone = (section.querySelector("#cPhone").value || "").trim();
      const product = (section.querySelector("#cProduct").value || "").trim();
      const message = (section.querySelector("#cMessage").value || "").trim();
      return [
        `${data.company.name} - ${tt.formTitle}`,
        product ? `Product: ${product}` : "",
        name ? `Name: ${name}` : "",
        companyName ? `Company: ${companyName}` : "",
        email ? `Email: ${email}` : "",
        phone ? `WhatsApp/Phone: ${phone}` : "",
        message ? `Message: ${message}` : ""
      ].filter(Boolean).join("\n");
    }

    submitBtn.addEventListener("click", ()=> {
      const waPhone = (data.company.whatsappPhone || "").replace(/[^\d+]/g, "");
      const waDigits = waPhone.replace("+", "");
      const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(buildMessage())}`;
      window.open(waUrl, "_blank", "noopener");
    });

    emailBtn.addEventListener("click", ()=> {
      const mail = `mailto:${data.company.email}?subject=${encodeURIComponent("Inquiry - " + (section.querySelector("#cProduct").value || ""))}&body=${encodeURIComponent(buildMessage())}`;
      window.open(mail, "_blank");
    });
  }

  function renderPage(data){
    const c = document.getElementById("app");
    c.innerHTML = "";

    const activeKey = page==="index" || page==="home" || page==="" ? "home" : page;
    const topbar = createTopbar(data.company.name, activeKey, ()=> {
      openInquiryModal({
        defaultProduct: "",
        defaultMessage: langDefault() === "ar" ? "يرجى إرسال عرض سعر و MOQ و مدة التوريد." : "Please send your quotation, MOQ, and lead time."
      });
    });

    // Ensure language and direction
    setDir(getLang());
    document.body.insertBefore(topbar, c);

    // init modal handlers
    initInquiryModalHandlers(data.company);

    if(page === "" || page === "index" || page === "home"){
      renderHome(data);
      c.appendChild(renderCategories(data));
      c.appendChild(renderAdvantages(data));
      c.appendChild(renderCustomizationProcess(data));
      c.appendChild(renderPromoStrip(data));
      c.appendChild(renderWhyChoose(data));
      c.appendChild(renderTestimonials(data));
      c.appendChild(renderCustomerSuggestions(data));
      c.appendChild(renderHomeQuoteCta(data));
    }else if(page === "products"){
      renderProducts(data);
    }else if(page === "about"){
      renderAbout(data);
    }else if(page === "contact"){
      renderContact(data);
    }else{
      c.innerHTML = `<div class="container" style="padding: 48px 0;"><div class="card"><h3 style="margin-top:0;">Not found</h3><div class="muted">Unknown page: ${safeText(page)}</div></div></div>`;
    }

    c.appendChild(renderFooter(data));

    const existingRail = document.getElementById("sideRail");
    if(existingRail) existingRail.remove();
    const rail = createSideRail(data.company, ()=> {
      openInquiryModal({
        defaultProduct: "",
        defaultMessage: "Please send your quotation, MOQ, and lead time."
      });
    });
    rail.id = "sideRail";
    document.body.appendChild(rail);
  }

  function langDefault(){
    return getLang();
  }

  // Page boot
  loadData().then((data)=> {
    renderPage(data);

    // SEO: basic meta tags
    document.title = data.meta?.seo?.title || data.meta?.brandName || document.title;
    const desc = data.meta?.seo?.description || "";
    let meta = document.querySelector('meta[name="description"]');
    if(!meta){
      meta = document.createElement("meta");
      meta.setAttribute("name","description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", desc);

    // JSON-LD organization
    try{
      const ldId = "org-ld";
      let ld = document.getElementById(ldId);
      if(!ld){
        ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.id = ldId;
        document.head.appendChild(ld);
      }
      const org = data.company || {};
      ld.textContent = JSON.stringify({
        "@context":"https://schema.org",
        "@type":"Organization",
        "name": org.name,
        "email": org.email,
        "telephone": org.phone,
        "address": org.address,
        "url": location.origin + location.pathname
      });
    }catch(_){}
  }).catch((err)=> {
    const app = document.getElementById("app");
    app.innerHTML = `<div class="container" style="padding: 64px 0;">
      <div class="card">
        <h3 style="margin-top:0;">Failed to load site data</h3>
        <div class="muted">${safeText(err?.message || err)}</div>
        <p class="muted" style="margin-top:12px;">Please open via http://127.0.0.1:8080 and hard refresh (Cmd+Shift+R). If it still fails, run localStorage.clear() in the console and refresh.</p>
        <button class="cta" type="button" id="reloadSiteBtn" style="margin-top:16px;">Reload</button>
      </div>
    </div>`;
    const btn = document.getElementById("reloadSiteBtn");
    if(btn){
      btn.addEventListener("click", ()=> {
        try{ localStorage.removeItem(APP_STORAGE_DATA_KEY); }catch(_){}
        location.reload();
      });
    }
    console.error(err);
  });
})();

