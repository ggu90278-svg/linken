(function(){
  const APP_STORAGE_DATA_KEY = "site-data-v177";

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function safeText(s){ return String(s ?? ""); }

  function pick(obj, lang){
    if(!obj) return "";
    return obj[lang] || obj.en || "";
  }

  function download(filename, text){
    const blob = new Blob([text], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function loadData(){
    try{
      const res = await fetch("./data/site-data.json", { cache: "no-store" });
      if(!res.ok) throw new Error("JSON fetch failed");
      const j = await res.json();
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(j));
      return j;
    }catch(e){
      const raw = localStorage.getItem(APP_STORAGE_DATA_KEY);
      if(raw) return JSON.parse(raw);
      throw e;
    }
  }

  function clone(obj){
    try{ return structuredClone(obj); }catch(_){ return JSON.parse(JSON.stringify(obj)); }
  }

  // --- Admin CRUD helpers ---
  function upsertById(list, id, newItem, idKey="id"){
    const idx = list.findIndex(x => x[idKey] === id);
    if(idx >= 0) list[idx] = newItem;
    else list.push(newItem);
  }

  function ensureArray(x){ return Array.isArray(x) ? x : []; }

  let state = null;
  let activeTab = "products";

  function renderTopbar(brandName){
    document.body.dir = "ltr";
    const nav = { home: "Home", products: "Products", about: "About Us", contact: "Contact", admin: "Admin" };
    const wrap = document.createElement("div");
    wrap.className = "topbar";
    wrap.innerHTML = `
      <div class="container topbar-inner">
        <div class="brand">
          <img class="logo" src="./assets/images/logo.png?v=176" alt="${safeText(brandName)}" width="220" height="52">
          <div>
            <b>${safeText(brandName)}</b>
            <div class="muted2" style="font-size:12px;margin-top:3px;">Site Admin CRUD</div>
          </div>
        </div>
        <nav class="nav" aria-label="Admin navigation">
          <a href="index.html">${nav.home}</a>
          <a href="products.html">${nav.products}</a>
          <a href="about.html">${nav.about}</a>
          <a href="contact.html">${nav.contact}</a>
          <a class="active" href="admin.html">${nav.admin}</a>
        </nav>
        <div class="right-tools"></div>
      </div>
    `;
    return wrap;
  }

  function renderAdminLayout(){
    const app = document.getElementById("app");
    app.innerHTML = `
      <div class="container" style="padding: 22px 0 60px;">
        <div class="admin-layout">
          <aside class="admin-side">
            <div class="tabs">
              ${[
                ["products", "Products"],
                ["categories", "Categories"],
                ["hero", "Home Slider"],
                ["advantages", "Advantages"],
                ["whyChooseUs", "Why Choose Us"],
                ["testimonials", "Testimonials"],
                ["factory", "Factory Strength"],
                ["certifications", "Certifications"],
                ["contact", "Contact / Company Meta"]
              ].map(([key,label])=> `
                <button class="tab-btn ${activeTab===key?'active':''}" data-tab="${key}" type="button">${label}</button>
              `).join("")}
            </div>
            <div class="section-sm" style="padding: 14px 0 0;">
              <div class="card">
                <b style="font-size: 14px;">Data Persistence</b>
                <div class="muted" style="font-size: 13px; line-height:1.7; margin-top: 8px;">
                  This site is static. Admin changes are saved locally for instant preview, and you can export/import JSON to update server files.
                </div>
              </div>
            </div>
          </aside>
          <main class="admin-main">
            <div class="card" style="margin-bottom: 14px;">
              <div style="display:flex; align-items:flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
                <div>
                  <b style="font-size: 16px;">Editor</b>
                  <div class="muted2" style="font-size: 13px; margin-top: 6px;">Add / Edit / Delete with JSON export/import.</div>
                </div>
                <div class="admin-actions">
                  <button class="btn success" type="button" id="exportJson">Export site-data.json</button>
                  <label class="btn" style="cursor:pointer;">
                    Import JSON
                    <input id="importJson" type="file" accept="application/json" style="display:none;" />
                  </label>
                  <button class="btn" type="button" id="resetLocal">Reset from server</button>
                </div>
              </div>
              <div class="mini-note" style="margin-top: 10px;">
                Tip: after export, replace data/site-data.json on your server with the downloaded file.
              </div>
            </div>
            <div id="tabContent"></div>
          </main>
        </div>
      </div>
    `;
  }

  function renderProductsTab(){
    const products = ensureArray(state.siteContent.products);
    const categories = ensureArray(state.siteContent.productCategories);
    const tab = document.getElementById("tabContent");
    const editing = state.__editing || null;

    const selectedId = editing?.entityId || "";
    const editingProduct = selectedId ? products.find(p=>p.id===selectedId) : null;

    tab.innerHTML = `
      <h3 style="margin:0 0 8px;">Products CRUD</h3>
      <div class="muted2" style="font-size:13px; line-height:1.6;">Edit product models: name/specs/materials/images, then quote from the public pages.</div>

      <table class="table" aria-label="Products table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Name (EN)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${products.map(p=> `
            <tr>
              <td>${safeText(p.id)}</td>
              <td>${safeText(categories.find(c=>c.id===p.categoryId)?.name?.en || p.categoryId)}</td>
              <td>${safeText(p.name?.en || "")}</td>
              <td class="row-actions">
                <button type="button" data-edit="${safeText(p.id)}">Edit</button>
                <button type="button" class="danger" data-del="${safeText(p.id)}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <div class="section-sm" style="padding: 14px 0 0;"></div>
      <div class="grid-2">
        <div class="card">
          <b>Add / Update Product</b>
          <div class="section-sm" style="padding: 12px 0 0;"></div>
          <div class="field"><label>ID</label><input id="p_id" value="${safeText(editingProduct?.id || "")}" /></div>
          <div class="field"><label>Category ID</label>
            <select id="p_cat">
              ${categories.map(c=> `<option value="${safeText(c.id)}" ${editingProduct?.categoryId===c.id?"selected":""}>${safeText(c.name?.en || c.id)}</option>`).join("")}
            </select>
          </div>
          <div class="field"><label>Name (EN)</label><input id="p_name_en" value="${safeText(editingProduct?.name?.en || "")}" /></div>
          <div class="field"><label>Name (AR)</label><input id="p_name_ar" value="${safeText(editingProduct?.name?.ar || "")}" /></div>
          <div class="field"><label>Image URL</label><input id="p_image" value="${safeText(editingProduct?.image || "")}" /></div>
          <div class="field"><label>Materials (EN)</label><input id="p_materials_en" value="${safeText(editingProduct?.materials?.en || "")}" /></div>
          <div class="field"><label>Materials (AR)</label><input id="p_materials_ar" value="${safeText(editingProduct?.materials?.ar || "")}" /></div>
          <div class="field"><label>Highlights (EN)</label><input id="p_hi_en" value="${safeText(editingProduct?.highlights?.en || "")}" /></div>
          <div class="field"><label>Highlights (AR)</label><input id="p_hi_ar" value="${safeText(editingProduct?.highlights?.ar || "")}" /></div>
          <div class="field"><label>Specs (EN, one per line)</label><textarea id="p_specs_en">${(editingProduct?.specs?.en || []).join("\n")}</textarea></div>
          <div class="field"><label>Specs (AR, one per line)</label><textarea id="p_specs_ar">${(editingProduct?.specs?.ar || []).join("\n")}</textarea></div>
          <div class="admin-actions" style="margin-top: 12px;">
            <button class="btn btn-accent" type="button" id="p_save">${editingProduct?"Update":"Add"} Product</button>
            <button class="btn" type="button" id="p_cancel">${editingProduct?"Cancel Edit":"Clear"}</button>
          </div>
          <div class="mini-note" style="margin-top: 8px;">Editing uses product id as unique key.</div>
        </div>
        <div class="card">
          <b>Quick JSON Tip</b>
          <div class="muted" style="font-size: 13px; line-height:1.7; margin-top: 8px;">
            If you need full control, export JSON and edit siteContent.products directly, then import back here.
          </div>
        </div>
      </div>
    `;

    $$("button[data-edit]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        state.__editing = { entity: "products", entityId: btn.getAttribute("data-edit") };
        renderTab();
      });
    });
    $$("button[data-del]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const id = btn.getAttribute("data-del");
        if(!confirm("Delete product: " + id + "?")) return;
        state.siteContent.products = products.filter(p=> p.id !== id);
        state.__editing = null;
        renderTab();
      });
    });

    $("#p_cat").value = editingProduct?.categoryId || (categories[0]?.id || "");

    $("#p_save").addEventListener("click", ()=>{
      const id = safeText($("#p_id").value).trim();
      const catId = $("#p_cat").value;
      if(!id){ alert("Please enter product ID."); return; }
      const nameEn = $("#p_name_en").value;
      const nameAr = $("#p_name_ar").value;
      const image = $("#p_image").value;
      const materialsEn = $("#p_materials_en").value;
      const materialsAr = $("#p_materials_ar").value;
      const hiEn = $("#p_hi_en").value;
      const hiAr = $("#p_hi_ar").value;
      const specsEn = ($("#p_specs_en").value || "").split("\n").map(x=>x.trim()).filter(Boolean);
      const specsAr = ($("#p_specs_ar").value || "").split("\n").map(x=>x.trim()).filter(Boolean);

      const item = {
        id,
        categoryId: catId,
        name: { en: nameEn, ar: nameAr },
        image,
        specs: { en: specsEn, ar: specsAr },
        materials: { en: materialsEn, ar: materialsAr },
        highlights: { en: hiEn, ar: hiAr }
      };
      state.siteContent.products = products;
      upsertById(products, id, item, "id");
      state.siteContent.products = products;
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      alert("Saved. Preview will use localStorage. Export to update server.");
      renderTab();
    });

    $("#p_cancel").addEventListener("click", ()=>{
      state.__editing = null;
      renderTab();
    });
  }

  function renderCategoriesTab(){
    const cats = ensureArray(state.siteContent.productCategories);
    const tab = document.getElementById("tabContent");
    const editing = state.__editing || null;
    const selId = editing?.entityId || "";
    const editingCat = selId ? cats.find(c=>c.id===selId) : null;

    tab.innerHTML = `
      <h3 style="margin:0 0 8px;">Categories CRUD</h3>
      <div class="muted2" style="font-size:13px; line-height:1.6;">Used for filtering the Products grid.</div>
      <table class="table">
        <thead><tr><th>ID</th><th>Name (EN)</th><th>Actions</th></tr></thead>
        <tbody>
          ${cats.map(c=> `
            <tr>
              <td>${safeText(c.id)}</td>
              <td>${safeText(c.name?.en || "")}</td>
              <td class="row-actions">
                <button type="button" data-edit="${safeText(c.id)}">Edit</button>
                <button type="button" class="danger" data-del="${safeText(c.id)}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="section-sm" style="padding: 14px 0 0;"></div>
      <div class="card">
        <b>Add / Update Category</b>
        <div class="section-sm" style="padding: 12px 0 0;"></div>
        <div class="field"><label>ID</label><input id="c_id" value="${safeText(editingCat?.id || "")}" /></div>
        <div class="field"><label>Name (EN)</label><input id="c_name_en" value="${safeText(editingCat?.name?.en || "")}" /></div>
        <div class="field"><label>Name (AR)</label><input id="c_name_ar" value="${safeText(editingCat?.name?.ar || "")}" /></div>
        <div class="field"><label>Image URL</label><input id="c_image" value="${safeText(editingCat?.image || "")}" /></div>
        <div class="admin-actions">
          <button class="btn btn-accent" type="button" id="c_save">${editingCat?"Update":"Add"} Category</button>
          <button class="btn" type="button" id="c_cancel">${editingCat?"Cancel Edit":"Clear"}</button>
        </div>
        <div class="mini-note" style="margin-top: 8px;">If you delete a category, products referencing it will still show but with empty category name.</div>
      </div>
    `;

    $$("button[data-edit]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        state.__editing = { entity: "categories", entityId: btn.getAttribute("data-edit") };
        renderTab();
      });
    });
    $$("button[data-del]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const id = btn.getAttribute("data-del");
        if(!confirm("Delete category: " + id + "?")) return;
        state.siteContent.productCategories = cats.filter(c=>c.id!==id);
        state.__editing = null;
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        renderTab();
      });
    });

    $("#c_save").addEventListener("click", ()=>{
      const id = safeText($("#c_id").value).trim();
      if(!id){ alert("Please enter category ID."); return; }
      const item = {
        id,
        name: { en: $("#c_name_en").value, ar: $("#c_name_ar").value },
        image: $("#c_image").value
      };
      upsertById(cats, id, item, "id");
      state.siteContent.productCategories = cats;
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      alert("Saved. Export to update server.");
      renderTab();
    });
    $("#c_cancel").addEventListener("click", ()=>{
      state.__editing = null; renderTab();
    });
  }

  function renderSimpleTextBilingualCRUD(list, idKey, tabTitle){
    const tab = document.getElementById("tabContent");
    const editing = state.__editing || null;
    const selId = editing?.entityId || "";
    const editingItem = selId ? list.find(x=>x[idKey]===selId) : null;

    tab.innerHTML = `
      <h3 style="margin:0 0 8px;">${safeText(tabTitle)}</h3>
      <table class="table">
        <thead><tr><th>ID</th><th>Name (EN)</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map(x=> `
            <tr>
              <td>${safeText(x[idKey])}</td>
              <td>${safeText(x.title?.en || x.name?.en || x.step?.en || x.quote?.en || "")}</td>
              <td class="row-actions">
                <button type="button" data-edit="${safeText(x[idKey])}">Edit</button>
                <button type="button" class="danger" data-del="${safeText(x[idKey])}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="section-sm" style="padding: 14px 0 0;"></div>
      <div class="card">
        <b>Add / Update</b>
        <div class="section-sm" style="padding: 12px 0 0;"></div>
        <div class="field"><label>ID</label><input id="s_id" value="${safeText(editingItem?.[idKey] || "")}" /></div>
        <div class="field"><label>EN</label><input id="s_en" value="${safeText(editingItem?.title?.en || editingItem?.name?.en || editingItem?.step?.en || editingItem?.quote?.en || "")}" /></div>
        <div class="field"><label>AR</label><input id="s_ar" value="${safeText(editingItem?.title?.ar || editingItem?.name?.ar || editingItem?.step?.ar || editingItem?.quote?.ar || "")}" /></div>
        <div class="mini-note" style="margin-top: 10px;">This helper is for simple structures only. For complex fields, use export/import JSON.</div>
      </div>
    `;
  }

  function renderHeroTab(){
    const slides = ensureArray(state.siteContent.hero?.slides);
    const tab = document.getElementById("tabContent");
    const editing = state.__editing || null;
    const idx = editing?.entityId ? Number(editing.entityId) : -1;
    const editingSlide = idx >=0 ? slides[idx] : null;

    tab.innerHTML = `
      <h3 style="margin:0 0 8px;">Home Slider CRUD</h3>
      <table class="table">
        <thead><tr><th>#</th><th>Title (EN)</th><th>Actions</th></tr></thead>
        <tbody>
          ${slides.map((s,i)=> `
            <tr>
              <td>${i+1}</td>
              <td>${safeText(s.title?.en || "")}</td>
              <td class="row-actions">
                <button type="button" data-edit="${i}">Edit</button>
                <button type="button" class="danger" data-del="${i}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="section-sm" style="padding: 14px 0 0;"></div>
      <div class="card">
        <b>${editingSlide ? "Update Slide" : "Add Slide"}</b>
        <div class="section-sm" style="padding: 12px 0 0;"></div>
        <div class="field"><label>Image URL</label><input id="h_image" value="${safeText(editingSlide?.image || "")}" /></div>
        <div class="field"><label>Title (EN)</label><input id="h_title_en" value="${safeText(editingSlide?.title?.en || "")}" /></div>
        <div class="field"><label>Title (AR)</label><input id="h_title_ar" value="${safeText(editingSlide?.title?.ar || "")}" /></div>
        <div class="field"><label>Subtitle (EN)</label><input id="h_sub_en" value="${safeText(editingSlide?.subtitle?.en || "")}" /></div>
        <div class="field"><label>Subtitle (AR)</label><input id="h_sub_ar" value="${safeText(editingSlide?.subtitle?.ar || "")}" /></div>
        <div class="admin-actions">
          <button class="btn btn-accent" type="button" id="h_save">${editingSlide ? "Update" : "Add"} Slide</button>
          <button class="btn" type="button" id="h_cancel">${editingSlide ? "Cancel Edit" : "Clear"}</button>
        </div>
      </div>
    `;

    $$("button[data-edit]").forEach(btn=>{
      btn.addEventListener("click", ()=> {
        state.__editing = { entity: "hero", entityId: btn.getAttribute("data-edit") };
        renderTab();
      });
    });
    $$("button[data-del]").forEach(btn=>{
      btn.addEventListener("click", ()=> {
        const delIndex = Number(btn.getAttribute("data-del"));
        if(!confirm("Delete slide #" + (delIndex+1) + "?")) return;
        state.siteContent.hero.slides = slides.filter((_,i)=> i!==delIndex);
        state.__editing = null;
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        renderTab();
      });
    });

    $("#h_save").addEventListener("click", ()=> {
      const item = {
        image: $("#h_image").value,
        title: { en: $("#h_title_en").value, ar: $("#h_title_ar").value },
        subtitle: { en: $("#h_sub_en").value, ar: $("#h_sub_ar").value }
      };
      if(editingSlide){
        slides[idx] = item;
      }else{
        slides.push(item);
      }
      state.siteContent.hero.slides = slides;
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      alert("Saved. Export to update server.");
      renderTab();
    });
    $("#h_cancel").addEventListener("click", ()=> { state.__editing = null; renderTab(); });
  }

  function renderAdvantagesTab(){
    const list = ensureArray(state.siteContent.advantages);
    const tab = document.getElementById("tabContent");
    const editing = state.__editing || null;
    const idx = editing?.entityId ? Number(editing.entityId) : -1;
    const editItem = idx>=0 ? list[idx] : null;

    tab.innerHTML = `
      <h3 style="margin:0 0 8px;">Advantages CRUD</h3>
      <table class="table">
        <thead><tr><th>#</th><th>Title (EN)</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map((a,i)=> `
            <tr>
              <td>${i+1}</td>
              <td>${safeText(a.title?.en || "")}</td>
              <td class="row-actions">
                <button type="button" data-edit="${i}">Edit</button>
                <button type="button" class="danger" data-del="${i}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="section-sm" style="padding: 14px 0 0;"></div>
      <div class="card">
        <b>${editItem ? "Update Advantage" : "Add Advantage"}</b>
        <div class="section-sm" style="padding: 12px 0 0;"></div>
        <div class="field"><label>Title (EN)</label><input id="a_title_en" value="${safeText(editItem?.title?.en || "")}" /></div>
        <div class="field"><label>Title (AR)</label><input id="a_title_ar" value="${safeText(editItem?.title?.ar || "")}" /></div>
        <div class="field"><label>Description (EN)</label><textarea id="a_desc_en">${safeText((editItem?.desc?.en || ""))}</textarea></div>
        <div class="field"><label>Description (AR)</label><textarea id="a_desc_ar">${safeText((editItem?.desc?.ar || ""))}</textarea></div>
        <div class="admin-actions">
          <button class="btn btn-accent" type="button" id="a_save">${editItem ? "Update" : "Add"} Advantage</button>
          <button class="btn" type="button" id="a_cancel">${editItem ? "Cancel Edit" : "Clear"}</button>
        </div>
      </div>
    `;

    $$("button[data-edit]").forEach(btn=>{
      btn.addEventListener("click", ()=>{ state.__editing = { entity: "advantages", entityId: btn.getAttribute("data-edit") }; renderTab(); });
    });
    $$("button[data-del]").forEach(btn=>{
      btn.addEventListener("click", ()=> {
        const delIndex = Number(btn.getAttribute("data-del"));
        if(!confirm("Delete advantage #" + (delIndex+1) + "?")) return;
        state.siteContent.advantages = list.filter((_,i)=>i!==delIndex);
        state.__editing = null;
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        renderTab();
      });
    });

    $("#a_save").addEventListener("click", ()=> {
      const item = {
        icon: editItem?.icon || "custom",
        title: { en: $("#a_title_en").value, ar: $("#a_title_ar").value },
        desc: { en: $("#a_desc_en").value, ar: $("#a_desc_ar").value }
      };
      if(editItem) list[idx] = item;
      else list.push(item);
      state.siteContent.advantages = list;
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      alert("Saved. Export to update server.");
      renderTab();
    });
    $("#a_cancel").addEventListener("click", ()=> { state.__editing = null; renderTab(); });
  }

  function renderWhyChooseTab(){
    const list = ensureArray(state.siteContent.whyChooseUs);
    const tab = document.getElementById("tabContent");
    const editing = state.__editing || null;
    const idx = editing?.entityId ? Number(editing.entityId) : -1;
    const editItem = idx>=0 ? list[idx] : null;

    tab.innerHTML = `
      <h3 style="margin:0 0 8px;">Why Choose Us CRUD</h3>
      <table class="table">
        <thead><tr><th>#</th><th>Title (EN)</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map((x,i)=> `
            <tr>
              <td>${i+1}</td>
              <td>${safeText(x.title?.en || "")}</td>
              <td class="row-actions">
                <button type="button" data-edit="${i}">Edit</button>
                <button type="button" class="danger" data-del="${i}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="section-sm" style="padding: 14px 0 0;"></div>
      <div class="card">
        <b>${editItem ? "Update Item" : "Add Item"}</b>
        <div class="section-sm" style="padding: 12px 0 0;"></div>
        <div class="field"><label>Title (EN)</label><input id="w_title_en" value="${safeText(editItem?.title?.en || "")}" /></div>
        <div class="field"><label>Title (AR)</label><input id="w_title_ar" value="${safeText(editItem?.title?.ar || "")}" /></div>
        <div class="field"><label>Desc (EN)</label><textarea id="w_desc_en">${safeText(editItem?.desc?.en || "")}</textarea></div>
        <div class="field"><label>Desc (AR)</label><textarea id="w_desc_ar">${safeText(editItem?.desc?.ar || "")}</textarea></div>
        <div class="admin-actions">
          <button class="btn btn-accent" type="button" id="w_save">${editItem ? "Update" : "Add"} Item</button>
          <button class="btn" type="button" id="w_cancel">${editItem ? "Cancel Edit" : "Clear"}</button>
        </div>
      </div>
    `;

    $$("button[data-edit]").forEach(btn=>btn.addEventListener("click", ()=>{ state.__editing={entity:"whyChooseUs", entityId:btn.getAttribute("data-edit")}; renderTab(); }));
    $$("button[data-del]").forEach(btn=>btn.addEventListener("click", ()=> {
      const delIndex = Number(btn.getAttribute("data-del"));
      if(!confirm("Delete item #" + (delIndex+1) + "?")) return;
      state.siteContent.whyChooseUs = list.filter((_,i)=>i!==delIndex);
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      renderTab();
    }));

    $("#w_save").addEventListener("click", ()=> {
      const item = { title:{ en: $("#w_title_en").value, ar: $("#w_title_ar").value }, desc:{ en: $("#w_desc_en").value, ar: $("#w_desc_ar").value } };
      if(editItem) list[idx] = item;
      else list.push(item);
      state.siteContent.whyChooseUs = list;
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      alert("Saved. Export to update server.");
      renderTab();
    });
    $("#w_cancel").addEventListener("click", ()=> { state.__editing=null; renderTab(); });
  }

  function renderTestimonialsTab(){
    const list = ensureArray(state.siteContent.testimonials);
    const tab = document.getElementById("tabContent");
    const editing = state.__editing || null;
    const idx = editing?.entityId ? Number(editing.entityId) : -1;
    const editItem = idx>=0 ? list[idx] : null;

    tab.innerHTML = `
      <h3 style="margin:0 0 8px;">Testimonials CRUD</h3>
      <table class="table">
        <thead><tr><th>#</th><th>Name</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map((x,i)=> `
            <tr>
              <td>${i+1}</td>
              <td>${safeText(x.name || "")}</td>
              <td class="row-actions">
                <button type="button" data-edit="${i}">Edit</button>
                <button type="button" class="danger" data-del="${i}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="section-sm" style="padding: 14px 0 0;"></div>
      <div class="card">
        <b>${editItem ? "Update Testimonial" : "Add Testimonial"}</b>
        <div class="section-sm" style="padding: 12px 0 0;"></div>
        <div class="field"><label>Name</label><input id="t_name" value="${safeText(editItem?.name || "")}" /></div>
        <div class="field"><label>Avatar URL</label><input id="t_avatar" value="${safeText(editItem?.avatar || "")}" /></div>
        <div class="field"><label>Role (EN)</label><input id="t_role_en" value="${safeText(editItem?.role?.en || "")}" /></div>
        <div class="field"><label>Role (AR)</label><input id="t_role_ar" value="${safeText(editItem?.role?.ar || "")}" /></div>
        <div class="field"><label>Quote (EN)</label><textarea id="t_quote_en">${safeText(editItem?.quote?.en || "")}</textarea></div>
        <div class="field"><label>Quote (AR)</label><textarea id="t_quote_ar">${safeText(editItem?.quote?.ar || "")}</textarea></div>
        <div class="admin-actions">
          <button class="btn btn-accent" type="button" id="t_save">${editItem ? "Update" : "Add"} Testimonial</button>
          <button class="btn" type="button" id="t_cancel">${editItem ? "Cancel Edit" : "Clear"}</button>
        </div>
      </div>
    `;

    $$("button[data-edit]").forEach(btn=>btn.addEventListener("click", ()=>{ state.__editing={entity:"testimonials", entityId:btn.getAttribute("data-edit")}; renderTab(); }));
    $$("button[data-del]").forEach(btn=>btn.addEventListener("click", ()=> {
      const delIndex = Number(btn.getAttribute("data-del"));
      if(!confirm("Delete testimonial #" + (delIndex+1) + "?")) return;
      state.siteContent.testimonials = list.filter((_,i)=>i!==delIndex);
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      renderTab();
    }));

    $("#t_save").addEventListener("click", ()=> {
      const item = {
        name: $("#t_name").value,
        avatar: $("#t_avatar").value,
        role: { en: $("#t_role_en").value, ar: $("#t_role_ar").value },
        quote: { en: $("#t_quote_en").value, ar: $("#t_quote_ar").value }
      };
      if(editItem) list[idx] = item; else list.push(item);
      state.siteContent.testimonials = list;
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      alert("Saved. Export to update server.");
      renderTab();
    });
    $("#t_cancel").addEventListener("click", ()=>{ state.__editing=null; renderTab(); });
  }

  function renderFactoryTab(){
    // For factory strength, edit several arrays in one tab (timeline, quality control, stats, gallery, capabilities)
    const factory = state.siteContent.factory || {};
    const tab = document.getElementById("tabContent");
    const editing = state.__editing || null;
    const which = editing?.sub || "stats";

    const stats = ensureArray(factory.stats);
    const timeline = ensureArray(factory.timeline);
    const qc = ensureArray(factory.qualityControl);
    const gallery = ensureArray(factory.factoryGallery);
    const capabilities = ensureArray(factory.capabilities);

    tab.innerHTML = `
      <div style="display:flex; align-items:flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
        <div>
          <h3 style="margin:0;">Factory Strength</h3>
          <div class="muted2" style="font-size:13px; margin-top:6px; line-height:1.6;">Stats, timeline, quality control, gallery, OEM/ODM capabilities.</div>
        </div>
        <div class="admin-actions">
          ${["stats","timeline","qualityControl","factoryGallery","capabilities"].map(k=>`
            <button class="btn ${which===k?'btn-accent':''}" type="button" data-sub="${k}">${k}</button>
          `).join("")}
        </div>
      </div>
      <div class="section-sm" style="padding: 16px 0 0;"></div>
      <div id="factorySub"></div>
    `;

    // persist sub selection
    const renderSub = ()=>{
      const sub = (state.__editing?.sub || "stats");
      const target = $("#factorySub");
      target.innerHTML = "";
      if(sub === "stats"){
        target.innerHTML = `
          <h3 style="margin:0 0 8px;">Stats</h3>
          <table class="table">
            <thead><tr><th>#</th><th>Value</th><th>Label (EN)</th><th>Actions</th></tr></thead>
            <tbody>
              ${stats.map((s,i)=> `
                <tr>
                  <td>${i+1}</td>
                  <td>${safeText(s.value)}</td>
                  <td>${safeText(s.label?.en || "")}</td>
                  <td class="row-actions">
                    <button type="button" data-edit="${i}">Edit</button>
                    <button type="button" class="danger" data-del="${i}">Delete</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <div class="section-sm" style="padding: 14px 0 0;"></div>
          <div class="card">
            <b>Add / Update Stat</b>
            <div class="section-sm" style="padding: 12px 0 0;"></div>
            <div class="field"><label>Value</label><input id="f_value" value="${safeText(editing?.entityId ? stats[idxOf(editing.entityId)]?.value : "")}" /></div>
            <div class="field"><label>Label (EN)</label><input id="f_label_en" value="" /></div>
          </div>
        `;
        // We'll do a simpler approach: for stat edit we use entityId again
        // We'll render full form properly below.
      }
      // Instead of over-engineering, we render each sub with a simple add/edit by index.
    };

    const idxOf = (entityId)=> Number(entityId);
    const sub = which;

    function renderStatsSub(){
      const idx = editing?.sub === "stats" && editing?.entityId ? Number(editing.entityId) : -1;
      const edit = idx>=0 ? stats[idx] : null;
      target.innerHTML = `
        <h3 style="margin:0 0 8px;">Stats</h3>
        <table class="table">
          <thead><tr><th>#</th><th>Value</th><th>Label (EN)</th><th>Actions</th></tr></thead>
          <tbody>
            ${stats.map((s,i)=> `
              <tr>
                <td>${i+1}</td>
                <td>${safeText(s.value)}</td>
                <td>${safeText(s.label?.en || "")}</td>
                <td class="row-actions">
                  <button type="button" data-edit="${i}">Edit</button>
                  <button type="button" class="danger" data-del="${i}">Delete</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="section-sm" style="padding: 14px 0 0;"></div>
        <div class="card">
          <b>${edit ? "Update Stat" : "Add Stat"}</b>
          <div class="section-sm" style="padding: 12px 0 0;"></div>
          <div class="field"><label>Value</label><input id="f_value" value="${safeText(edit?.value || "")}" /></div>
          <div class="field"><label>Label (EN)</label><input id="f_label_en" value="${safeText(edit?.label?.en || "")}" /></div>
          <div class="field"><label>Label (AR)</label><input id="f_label_ar" value="${safeText(edit?.label?.ar || "")}" /></div>
          <div class="admin-actions">
            <button class="btn btn-accent" type="button" id="f_save">${edit ? "Update" : "Add"} Stat</button>
            <button class="btn" type="button" id="f_cancel">${edit ? "Cancel Edit" : "Clear"}</button>
          </div>
        </div>
      `;
      $$("button[data-edit]").forEach(btn=> btn.addEventListener("click", ()=>{
        state.__editing = { entity: "factory", sub: "stats", entityId: btn.getAttribute("data-edit") };
        renderTab();
      }));
      $$("button[data-del]").forEach(btn=> btn.addEventListener("click", ()=>{
        const delIndex = Number(btn.getAttribute("data-del"));
        if(!confirm("Delete stat #" + (delIndex+1) + "?")) return;
        factory.stats = stats.filter((_,i)=>i!==delIndex);
        state.__editing = null;
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        renderTab();
      }));
      $("#f_save").addEventListener("click", ()=>{
        const item = { value: $("#f_value").value, label: { en: $("#f_label_en").value, ar: $("#f_label_ar").value } };
        if(edit) stats[idx] = item; else stats.push(item);
        factory.stats = stats;
        state.__editing = { entity:"factory", sub:"stats" }; // keep tab
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        alert("Saved. Export to update server.");
        renderTab();
      });
      $("#f_cancel").addEventListener("click", ()=>{
        state.__editing = { entity:"factory", sub:"stats" }; renderTab();
      });
    }

    function renderTimelineSub(){
      const idx = editing?.sub==="timeline" && editing?.entityId ? Number(editing.entityId) : -1;
      const edit = idx>=0 ? timeline[idx] : null;
      target.innerHTML = `
        <h3 style="margin:0 0 8px;">Timeline</h3>
        <table class="table">
          <thead><tr><th>#</th><th>Year</th><th>Title (EN)</th><th>Actions</th></tr></thead>
          <tbody>
            ${timeline.map((x,i)=> `
              <tr>
                <td>${i+1}</td>
                <td>${safeText(x.year)}</td>
                <td>${safeText(x.title?.en || "")}</td>
                <td class="row-actions">
                  <button type="button" data-edit="${i}">Edit</button>
                  <button type="button" class="danger" data-del="${i}">Delete</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="section-sm" style="padding: 14px 0 0;"></div>
        <div class="card">
          <b>${edit ? "Update Timeline Item" : "Add Timeline Item"}</b>
          <div class="section-sm" style="padding: 12px 0 0;"></div>
          <div class="field"><label>Year</label><input id="tl_year" value="${safeText(edit?.year || "")}" /></div>
          <div class="field"><label>Title (EN)</label><input id="tl_title_en" value="${safeText(edit?.title?.en || "")}" /></div>
          <div class="field"><label>Title (AR)</label><input id="tl_title_ar" value="${safeText(edit?.title?.ar || "")}" /></div>
          <div class="field"><label>Desc (EN)</label><textarea id="tl_desc_en">${safeText(edit?.desc?.en || "")}</textarea></div>
          <div class="field"><label>Desc (AR)</label><textarea id="tl_desc_ar">${safeText(edit?.desc?.ar || "")}</textarea></div>
          <div class="admin-actions">
            <button class="btn btn-accent" type="button" id="tl_save">${edit ? "Update" : "Add"} Item</button>
            <button class="btn" type="button" id="tl_cancel">${edit ? "Cancel Edit" : "Clear"}</button>
          </div>
        </div>
      `;
      $$("button[data-edit]").forEach(btn=> btn.addEventListener("click", ()=>{
        state.__editing = { entity:"factory", sub:"timeline", entityId: btn.getAttribute("data-edit") };
        renderTab();
      }));
      $$("button[data-del]").forEach(btn=> btn.addEventListener("click", ()=>{
        const delIndex = Number(btn.getAttribute("data-del"));
        if(!confirm("Delete timeline item #" + (delIndex+1) + "?")) return;
        factory.timeline = timeline.filter((_,i)=>i!==delIndex);
        state.__editing = { entity:"factory", sub:"timeline" };
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        renderTab();
      }));
      $("#tl_save").addEventListener("click", ()=>{
        const item = {
          year: $("#tl_year").value,
          title: { en: $("#tl_title_en").value, ar: $("#tl_title_ar").value },
          desc: { en: $("#tl_desc_en").value, ar: $("#tl_desc_ar").value }
        };
        if(edit) timeline[idx] = item; else timeline.push(item);
        factory.timeline = timeline;
        state.__editing = { entity:"factory", sub:"timeline" };
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        alert("Saved. Export to update server.");
        renderTab();
      });
      $("#tl_cancel").addEventListener("click", ()=>{ state.__editing = { entity:"factory", sub:"timeline" }; renderTab(); });
    }

    function renderQualitySub(){
      const idx = editing?.sub==="qualityControl" && editing?.entityId ? Number(editing.entityId) : -1;
      const edit = idx>=0 ? qc[idx] : null;
      target.innerHTML = `
        <h3 style="margin:0 0 8px;">Quality Control</h3>
        <table class="table">
          <thead><tr><th>#</th><th>Step (EN)</th><th>Actions</th></tr></thead>
          <tbody>
            ${qc.map((x,i)=> `
              <tr>
                <td>${i+1}</td>
                <td>${safeText(x.step?.en || "")}</td>
                <td class="row-actions">
                  <button type="button" data-edit="${i}">Edit</button>
                  <button type="button" class="danger" data-del="${i}">Delete</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="section-sm" style="padding: 14px 0 0;"></div>
        <div class="card">
          <b>${edit ? "Update QC Step" : "Add QC Step"}</b>
          <div class="section-sm" style="padding: 12px 0 0;"></div>
          <div class="field"><label>Step (EN)</label><input id="q_step_en" value="${safeText(edit?.step?.en || "")}" /></div>
          <div class="field"><label>Step (AR)</label><input id="q_step_ar" value="${safeText(edit?.step?.ar || "")}" /></div>
          <div class="field"><label>Desc (EN)</label><textarea id="q_desc_en">${safeText(edit?.desc?.en || "")}</textarea></div>
          <div class="field"><label>Desc (AR)</label><textarea id="q_desc_ar">${safeText(edit?.desc?.ar || "")}</textarea></div>
          <div class="admin-actions">
            <button class="btn btn-accent" type="button" id="q_save">${edit ? "Update" : "Add"} Step</button>
            <button class="btn" type="button" id="q_cancel">${edit ? "Cancel Edit" : "Clear"}</button>
          </div>
        </div>
      `;
      $$("button[data-edit]").forEach(btn=> btn.addEventListener("click", ()=>{
        state.__editing = { entity:"factory", sub:"qualityControl", entityId: btn.getAttribute("data-edit") };
        renderTab();
      }));
      $$("button[data-del]").forEach(btn=> btn.addEventListener("click", ()=>{
        const delIndex = Number(btn.getAttribute("data-del"));
        if(!confirm("Delete QC step #" + (delIndex+1) + "?")) return;
        factory.qualityControl = qc.filter((_,i)=>i!==delIndex);
        state.__editing = { entity:"factory", sub:"qualityControl" };
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        renderTab();
      }));
      $("#q_save").addEventListener("click", ()=>{
        const item = {
          step: { en: $("#q_step_en").value, ar: $("#q_step_ar").value },
          desc: { en: $("#q_desc_en").value, ar: $("#q_desc_ar").value }
        };
        if(edit) qc[idx] = item; else qc.push(item);
        factory.qualityControl = qc;
        state.__editing = { entity:"factory", sub:"qualityControl" };
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        alert("Saved. Export to update server.");
        renderTab();
      });
      $("#q_cancel").addEventListener("click", ()=>{ state.__editing = { entity:"factory", sub:"qualityControl" }; renderTab(); });
    }

    function renderGallerySub(){
      const idx = editing?.sub==="factoryGallery" && editing?.entityId ? Number(editing.entityId) : -1;
      const edit = idx>=0 ? gallery[idx] : null;
      target.innerHTML = `
        <h3 style="margin:0 0 8px;">Factory Gallery</h3>
        <table class="table">
          <thead><tr><th>#</th><th>Caption (EN)</th><th>Actions</th></tr></thead>
          <tbody>
            ${gallery.map((x,i)=> `
              <tr>
                <td>${i+1}</td>
                <td>${safeText(x.caption?.en || "")}</td>
                <td class="row-actions">
                  <button type="button" data-edit="${i}">Edit</button>
                  <button type="button" class="danger" data-del="${i}">Delete</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="section-sm" style="padding: 14px 0 0;"></div>
        <div class="card">
          <b>${edit ? "Update Gallery Item" : "Add Gallery Item"}</b>
          <div class="section-sm" style="padding: 12px 0 0;"></div>
          <div class="field"><label>Image URL</label><input id="g_img" value="${safeText(edit?.image || "")}" /></div>
          <div class="field"><label>Caption (EN)</label><input id="g_cap_en" value="${safeText(edit?.caption?.en || "")}" /></div>
          <div class="field"><label>Caption (AR)</label><input id="g_cap_ar" value="${safeText(edit?.caption?.ar || "")}" /></div>
          <div class="admin-actions">
            <button class="btn btn-accent" type="button" id="g_save">${edit ? "Update" : "Add"} Item</button>
            <button class="btn" type="button" id="g_cancel">${edit ? "Cancel Edit" : "Clear"}</button>
          </div>
        </div>
      `;
      $$("button[data-edit]").forEach(btn=> btn.addEventListener("click", ()=>{
        state.__editing = { entity:"factory", sub:"factoryGallery", entityId: btn.getAttribute("data-edit") };
        renderTab();
      }));
      $$("button[data-del]").forEach(btn=> btn.addEventListener("click", ()=>{
        const delIndex = Number(btn.getAttribute("data-del"));
        if(!confirm("Delete gallery item #" + (delIndex+1) + "?")) return;
        factory.factoryGallery = gallery.filter((_,i)=>i!==delIndex);
        state.__editing = { entity:"factory", sub:"factoryGallery" };
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        renderTab();
      }));
      $("#g_save").addEventListener("click", ()=>{
        const item = { image: $("#g_img").value, caption: { en: $("#g_cap_en").value, ar: $("#g_cap_ar").value } };
        if(edit) gallery[idx] = item; else gallery.push(item);
        factory.factoryGallery = gallery;
        state.__editing = { entity:"factory", sub:"factoryGallery" };
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        alert("Saved. Export to update server.");
        renderTab();
      });
      $("#g_cancel").addEventListener("click", ()=>{ state.__editing = { entity:"factory", sub:"factoryGallery" }; renderTab(); });
    }

    function renderCapabilitiesSub(){
      const idx = editing?.sub==="capabilities" && editing?.entityId ? Number(editing.entityId) : -1;
      const edit = idx>=0 ? capabilities[idx] : null;
      target.innerHTML = `
        <h3 style="margin:0 0 8px;">OEM/ODM Capabilities</h3>
        <table class="table">
          <thead><tr><th>#</th><th>Title (EN)</th><th>Actions</th></tr></thead>
          <tbody>
            ${capabilities.map((x,i)=> `
              <tr>
                <td>${i+1}</td>
                <td>${safeText(x.title?.en || "")}</td>
                <td class="row-actions">
                  <button type="button" data-edit="${i}">Edit</button>
                  <button type="button" class="danger" data-del="${i}">Delete</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="section-sm" style="padding: 14px 0 0;"></div>
        <div class="card">
          <b>${edit ? "Update Capability" : "Add Capability"}</b>
          <div class="section-sm" style="padding: 12px 0 0;"></div>
          <div class="field"><label>Title (EN)</label><input id="cap_title_en" value="${safeText(edit?.title?.en || "")}" /></div>
          <div class="field"><label>Title (AR)</label><input id="cap_title_ar" value="${safeText(edit?.title?.ar || "")}" /></div>
          <div class="field"><label>Desc (EN)</label><textarea id="cap_desc_en">${safeText(edit?.desc?.en || "")}</textarea></div>
          <div class="field"><label>Desc (AR)</label><textarea id="cap_desc_ar">${safeText(edit?.desc?.ar || "")}</textarea></div>
          <div class="admin-actions">
            <button class="btn btn-accent" type="button" id="cap_save">${edit ? "Update" : "Add"} Capability</button>
            <button class="btn" type="button" id="cap_cancel">${edit ? "Cancel Edit" : "Clear"}</button>
          </div>
        </div>
      `;
      $$("button[data-edit]").forEach(btn=> btn.addEventListener("click", ()=>{
        state.__editing = { entity:"factory", sub:"capabilities", entityId: btn.getAttribute("data-edit") };
        renderTab();
      }));
      $$("button[data-del]").forEach(btn=> btn.addEventListener("click", ()=>{
        const delIndex = Number(btn.getAttribute("data-del"));
        if(!confirm("Delete capability #" + (delIndex+1) + "?")) return;
        factory.capabilities = capabilities.filter((_,i)=>i!==delIndex);
        state.__editing = { entity:"factory", sub:"capabilities" };
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        renderTab();
      }));
      $("#cap_save").addEventListener("click", ()=>{
        const item = { title:{ en: $("#cap_title_en").value, ar: $("#cap_title_ar").value }, desc:{ en: $("#cap_desc_en").value, ar: $("#cap_desc_ar").value } };
        if(edit) capabilities[idx] = item; else capabilities.push(item);
        factory.capabilities = capabilities;
        state.__editing = { entity:"factory", sub:"capabilities" };
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        alert("Saved. Export to update server.");
        renderTab();
      });
      $("#cap_cancel").addEventListener("click", ()=>{ state.__editing = { entity:"factory", sub:"capabilities" }; renderTab(); });
    }

    // Switch between subs
    $$("button[data-sub]").forEach(btn=> btn.addEventListener("click", ()=>{
      state.__editing = { entity:"factory", sub: btn.getAttribute("data-sub") };
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      renderTab();
    }));

    // Render current sub
    const target = $("#factorySub");
    if(sub === "stats") renderStatsSub();
    if(sub === "timeline") renderTimelineSub();
    if(sub === "qualityControl") renderQualitySub();
    if(sub === "factoryGallery") renderGallerySub();
    if(sub === "capabilities") renderCapabilitiesSub();
  }

  function renderCertificationsTab(){
    const factory = state.siteContent.factory || {};
    const list = ensureArray(factory.certifications);
    const tab = document.getElementById("tabContent");
    const editing = state.__editing || null;
    const idx = editing?.entityId ? Number(editing.entityId) : -1;
    const edit = idx>=0 ? list[idx] : null;

    tab.innerHTML = `
      <h3 style="margin:0 0 8px;">Certifications CRUD</h3>
      <table class="table">
        <thead><tr><th>#</th><th>Name (EN)</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map((c,i)=> `
            <tr>
              <td>${i+1}</td>
              <td>${safeText(c.name?.en || "")}</td>
              <td class="row-actions">
                <button type="button" data-edit="${i}">Edit</button>
                <button type="button" class="danger" data-del="${i}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="section-sm" style="padding: 14px 0 0;"></div>
      <div class="card">
        <b>${edit ? "Update Certification" : "Add Certification"}</b>
        <div class="section-sm" style="padding: 12px 0 0;"></div>
        <div class="field"><label>Name (EN)</label><input id="cert_en" value="${safeText(edit?.name?.en || "")}" /></div>
        <div class="field"><label>Name (AR)</label><input id="cert_ar" value="${safeText(edit?.name?.ar || "")}" /></div>
        <div class="field"><label>Image URL</label><input id="cert_img" value="${safeText(edit?.image || "")}" /></div>
        <div class="admin-actions">
          <button class="btn btn-accent" type="button" id="cert_save">${edit?"Update":"Add"} Certification</button>
          <button class="btn" type="button" id="cert_cancel">${edit?"Cancel Edit":"Clear"}</button>
        </div>
      </div>
    `;
    $$("button[data-edit]").forEach(btn=> btn.addEventListener("click", ()=>{
      state.__editing = { entity:"certifications", entityId: btn.getAttribute("data-edit") };
      renderTab();
    }));
    $$("button[data-del]").forEach(btn=> btn.addEventListener("click", ()=> {
      const delIndex = Number(btn.getAttribute("data-del"));
      if(!confirm("Delete certification #" + (delIndex+1) + "?")) return;
      factory.certifications = list.filter((_,i)=>i!==delIndex);
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      renderTab();
    }));
    $("#cert_save").addEventListener("click", ()=>{
      const item = { name:{ en: $("#cert_en").value, ar: $("#cert_ar").value }, image: $("#cert_img").value };
      if(edit) list[idx]=item; else list.push(item);
      factory.certifications = list;
      state.__editing = null;
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      alert("Saved. Export to update server.");
      renderTab();
    });
    $("#cert_cancel").addEventListener("click", ()=> { state.__editing=null; renderTab(); });
  }

  function renderContactMetaTab(){
    const company = state.company || state.company;
    const meta = state.meta || {};
    const tab = document.getElementById("tabContent");

    tab.innerHTML = `
      <h3 style="margin:0 0 8px;">Contact / Company Meta</h3>
      <div class="muted2" style="font-size:13px; line-height:1.6;">Company contact info + SEO meta used across public pages.</div>
      <div class="grid-2" style="margin-top: 14px;">
        <div class="card">
          <b>SEO</b>
          <div class="section-sm" style="padding: 12px 0 0;"></div>
          <div class="field"><label>Title</label><input id="seo_title" value="${safeText(meta?.seo?.title || "")}" /></div>
          <div class="field"><label>Description</label><textarea id="seo_desc">${safeText(meta?.seo?.description || "")}</textarea></div>
        </div>
        <div class="card">
          <b>Company</b>
          <div class="section-sm" style="padding: 12px 0 0;"></div>
          <div class="field"><label>Name</label><input id="co_name" value="${safeText(company?.name || "")}" /></div>
          <div class="field"><label>Address</label><textarea id="co_addr">${safeText(company?.address || "")}</textarea></div>
          <div class="field"><label>Email</label><input id="co_email" value="${safeText(company?.email || "")}" /></div>
          <div class="field"><label>Phone</label><input id="co_phone" value="${safeText(company?.phone || "")}" /></div>
          <div class="field"><label>WhatsApp phone (international, e.g. +15551234567)</label><input id="co_wa" value="${safeText(company?.whatsappPhone || "")}" /></div>
          <div class="field"><label>Instagram URL</label><input id="co_ins" value="${safeText(company?.social?.instagram || "")}" /></div>
          <div class="field"><label>Facebook URL</label><input id="co_fb" value="${safeText(company?.social?.facebook || "")}" /></div>
          <div class="field"><label>Map embed URL</label><input id="co_map" value="${safeText(company?.mapEmbedUrl || "")}" /></div>
        </div>
      </div>
      <div class="admin-actions" style="margin-top: 14px;">
        <button class="btn btn-accent" type="button" id="meta_save">Save Changes</button>
        <button class="btn" type="button" id="meta_cancel">Cancel</button>
      </div>
    `;
    $("#meta_cancel").addEventListener("click", ()=>{ state.__editing=null; renderTab(); });
    $("#meta_save").addEventListener("click", ()=>{
      meta.seo = { title: $("#seo_title").value, description: $("#seo_desc").value };
      state.meta = meta;
      state.company = {
        ...state.company,
        name: $("#co_name").value,
        address: $("#co_addr").value,
        email: $("#co_email").value,
        phone: $("#co_phone").value,
        whatsappPhone: $("#co_wa").value,
        mapEmbedUrl: $("#co_map").value,
        social: {
          ...state.company.social,
          instagram: $("#co_ins").value,
          facebook: $("#co_fb").value,
          whatsapp: (function(){
            const waPhone = ($("#co_wa").value || "").replace(/[^\d+]/g, "");
            const digits = waPhone.replace("+","");
            return `https://wa.me/${digits}`;
          })()
        }
      };
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      alert("Saved locally. Export to update server.");
      renderTab();
    });
  }

  function renderTab(){
    activeTab = activeTab || "products";
    // set tabContent
    if(activeTab === "products") return renderProductsTab();
    if(activeTab === "categories") return renderCategoriesTab();
    if(activeTab === "hero") return renderHeroTab();
    if(activeTab === "advantages") return renderAdvantagesTab();
    if(activeTab === "whyChooseUs") return renderWhyChooseTab();
    if(activeTab === "testimonials") return renderTestimonialsTab();
    if(activeTab === "factory") return renderFactoryTab();
    if(activeTab === "certifications") return renderCertificationsTab();
    if(activeTab === "contact") return renderContactMetaTab();
    document.getElementById("tabContent").innerHTML = "<div class='muted'>Unknown tab</div>";
  }

  function bindMainButtons(){
    $("#exportJson").addEventListener("click", ()=>{
      const out = JSON.stringify(state, null, 2);
      download("site-data.json", out);
    });
    $("#importJson").addEventListener("change", async (e)=>{
      const file = e.target.files?.[0];
      if(!file) return;
      const text = await file.text();
      try{
        const j = JSON.parse(text);
        state = j;
        localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
        alert("Imported JSON and saved to localStorage. You can export to update server.");
        renderTab();
      }catch(err){
        alert("Invalid JSON: " + err.message);
      }
    });
    $("#resetLocal").addEventListener("click", async ()=>{
      if(!confirm("Reset local changes from server data/site-data.json?")) return;
      state = await loadData();
      localStorage.setItem(APP_STORAGE_DATA_KEY, JSON.stringify(state));
      state.__editing = null;
      renderTab();
    });

    // Tabs
    $$("button.tab-btn").forEach(btn=> {
      btn.addEventListener("click", ()=> {
        activeTab = btn.getAttribute("data-tab");
        // keep editing sub for factory only
        state.__editing = (activeTab === "factory") ? (state.__editing || { entity:"factory", sub:"stats" }) : null;
        // re-render to highlight
        renderAdminLayout();
        renderTab();
      });
    });
  }

  // Boot
  loadData().then((data)=> {
    state = clone(data);
    state.__editing = null;
    document.body.prepend(renderTopbar(data.company?.name || "Admin"));
    renderAdminLayout();
    bindMainButtons();
    // default tab
    renderTab();
  }).catch((err)=> {
    const app = document.getElementById("app");
    app.innerHTML = `<div class="container" style="padding: 64px 0;">
      <div class="card"><h3 style="margin-top:0;">Failed to load admin data</h3><div class="muted">${safeText(err?.message || err)}</div></div>
    </div>`;
    console.error(err);
  });
})();

