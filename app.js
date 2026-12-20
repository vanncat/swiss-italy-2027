(() => {
  const DATA = window.TRIP_DATA;
  const STORAGE_KEY = 'swiss_italy_2027_live_v2';

  let state = {
    activeTab: 'itinerary',
    regionFilter: 'all',
    searchQuery: '',
    selectedDay: 1,
    viewMode: 'single',
    planChoice: { 1: 'A', 2: 'A', 3: 'A', 5: 'A', 6: 'A', 7: 'A', 8: 'A', 9: 'A', 13: 'A' },
    selectedCity: 'grindelwald',
    hotelFilter: 'all',
    hotelCityFilter: 'all',
    hotelKindFilter: 'all',
    hotelPriceSort: 'default',
    favHotels: {},
    checkedTasks: {},
    customTasks: [],
    dayNotes: {},
    tuningChoices: { 'opt-it-nights': 'A', 'opt-bernina-car': 'A', 'opt-day1-lucerne': 'A' },
    privatePnr: '',
    rates: { CHF: 9.1, EUR: 8.4 },
    theme: ''
  };

  try {
    // Migrate seamlessly from v1 if present
    const legacy = JSON.parse(localStorage.getItem('swiss_italy_2027_live_v1') || '{}');
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const merged = { ...legacy, ...saved };
    state = {
      ...state,
      ...merged,
      planChoice: { ...state.planChoice, ...(merged.planChoice || {}) },
      favHotels: { ...(merged.favHotels || {}) },
      checkedTasks: { ...(merged.checkedTasks || {}) },
      customTasks: Array.isArray(merged.customTasks) ? merged.customTasks : [],
      dayNotes: { ...(merged.dayNotes || {}) },
      tuningChoices: { ...state.tuningChoices, ...(merged.tuningChoices || {}) },
      rates: { ...state.rates, ...(merged.rates || {}) }
    };
  } catch (e) {}

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        planChoice: state.planChoice,
        favHotels: state.favHotels,
        checkedTasks: state.checkedTasks,
        customTasks: state.customTasks,
        dayNotes: state.dayNotes,
        tuningChoices: state.tuningChoices,
        privatePnr: state.privatePnr,
        rates: state.rates,
        theme: state.theme
      }));
    } catch (e) {}
  }

  // ==================== HELPERS ====================
  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mapsUrl(query) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }

  function bookingSearchUrl(hotelName) {
    return 'https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(hotelName);
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  // ==================== THEME ====================
  function applyTheme() {
    let theme = state.theme;
    if (!theme) {
      theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (theme === 'dark') {
      icon.innerHTML = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
    } else {
      icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme');
    state.theme = cur === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  }

  // ==================== COUNTDOWN & PRIVATE PNR ====================
  function updateCountdown() {
    const start = new Date(DATA.tripStartISO);
    const diffMs = start.getTime() - Date.now();
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    document.getElementById('countdown-days').textContent = days > 0 ? `${days} 日` : '出發啦！';
  }

  function renderPnrButton() {
    const label = document.getElementById('pnr-btn-label');
    const input = document.getElementById('pnr-input');
    input.value = state.privatePnr || '';
    label.textContent = state.privatePnr ? `編號 ${state.privatePnr}` : '機票編號（本地）';
  }

  // ==================== TABS ====================
  function switchTab(tab) {
    state.activeTab = tab;
    ['itinerary', 'route', 'hotels', 'transport', 'checklist'].forEach((t) => {
      document.getElementById('panel-' + t).classList.toggle('hidden', t !== tab);
      document.getElementById('tab-' + t).classList.toggle('is-active', t === tab);
    });
    if (tab === 'route') renderRouteTab();
    if (tab === 'hotels') renderHotelsTab();
    if (tab === 'checklist') renderChecklistTab();
  }

  // ==================== ITINERARY ====================
  function getFilteredDays() {
    const q = state.searchQuery.trim().toLowerCase();
    return DATA.days.filter((d) => {
      if (state.regionFilter === 'MV') {
        if (!d.hasMV) return false;
      } else if (state.regionFilter !== 'all' && d.country !== state.regionFilter) {
        return false;
      }
      if (!q) return true;
      const items = d.plans ? [...d.plans.A, ...d.plans.B] : d.items;
      const blob = [d.title, d.city, d.stay, d.alert || '', ...items.map((i) => i.title + ' ' + i.desc + ' ' + i.tags.join(' '))].join(' ').toLowerCase();
      return blob.includes(q);
    });
  }

  function tagClass(tag) {
    if (tag.includes('預約')) return 'tag tag-warn';
    if (tag.includes('景觀列車') || tag.includes('🎬')) return 'tag tag-train';
    if (tag.includes('美食')) return 'tag tag-food';
    if (tag.includes('避坑')) return 'tag tag-danger';
    return 'tag';
  }

  function renderDayCard(d, isSingleMode) {
    const activePlan = d.plans ? (state.planChoice[d.day] || 'A') : null;
    const items = d.plans ? d.plans[activePlan] : d.items;
    const note = state.dayNotes[d.day] || '';
    const flag = d.country === 'CH' ? '🇨🇭 瑞士' : '🇮🇹 意大利';

    return `
      <article class="card day-card">
        <div class="day-header">
          <div>
            <div class="day-meta-row">
              <span class="badge badge-primary">Day ${d.day}</span>
              <strong>${d.date}（${d.weekday}）</strong>
              <span class="badge">${flag}</span>
            </div>
            <h3 class="day-title">${escHtml(d.title)}</h3>
            <div class="day-stay">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 7v11m0-4h18m0 4v-8a2 2 0 0 0-2-2H5"/><circle cx="7" cy="10" r="1.5"/></svg>
              <span>宿：${escHtml(d.stay)}</span>
            </div>
          </div>

          ${isSingleMode ? `
            <div class="day-nav-btns">
              <button class="btn" type="button" data-goto-day="${Math.max(1, d.day - 1)}" ${d.day === 1 ? 'disabled' : ''}>← 上一日</button>
              <button class="btn" type="button" data-goto-day="${Math.min(17, d.day + 1)}" ${d.day === 17 ? 'disabled' : ''}>下一日 →</button>
            </div>
          ` : ''}
        </div>

        ${d.alert ? `
          <div class="alert-banner">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <span>${escHtml(d.alert)}</span>
          </div>
        ` : ''}

        ${d.plans ? `
          <div class="plan-bar">
            <span class="plan-label">選擇方案：</span>
            <button class="btn ${activePlan === 'A' ? 'btn-primary' : ''}" type="button" data-plan-day="${d.day}" data-plan-val="A">${escHtml(d.plans.labelA)}</button>
            <button class="btn ${activePlan === 'B' ? 'btn-primary' : ''}" type="button" data-plan-day="${d.day}" data-plan-val="B">${escHtml(d.plans.labelB)}</button>
          </div>
        ` : ''}

        <div class="timeline">
          ${items.map((item, idx) => `
            <div class="timeline-item">
              <div class="timeline-rail">
                <div class="timeline-dot ${d.country === 'CH' ? 'ch' : 'it'}"></div>
                ${idx < items.length - 1 ? '<div class="timeline-line"></div>' : ''}
              </div>
              <div class="timeline-body">
                <div class="timeline-head">
                  <div class="timeline-title-wrap">
                    <span class="timeline-time">${escHtml(item.time)}</span>
                    <span class="timeline-title">${escHtml(item.title)}</span>
                  </div>
                  ${item.map ? `
                    <a class="map-link" href="${mapsUrl(item.map)}" target="_blank" rel="noopener noreferrer">
                      <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      地圖
                    </a>
                  ` : ''}
                </div>
                <p class="timeline-desc">${escHtml(item.desc)}</p>
                ${item.tags && item.tags.length ? `
                  <div class="tag-row">
                    ${item.tags.map((t) => `<span class="${tagClass(t)}">${escHtml(t)}</span>`).join('')}
                  </div>
                ` : ''}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="note-box">
          <label class="note-label" for="note-day-${d.day}">個人備忘（酒店地址、餐廳訂位時間、火車座位 — 僅存本機）</label>
          <textarea id="note-day-${d.day}" class="textarea" rows="2" data-note-day="${d.day}" placeholder="寫低 Day ${d.day} 專屬筆記...">${escHtml(note)}</textarea>
        </div>
      </article>
    `;
  }

  function renderItinerary() {
    ['all', 'CH', 'IT', 'MV'].forEach((r) => {
      const btn = document.getElementById('filter-' + r);
      if (btn) btn.classList.toggle('btn-primary', state.regionFilter === r);
    });
    document.getElementById('view-mode-btn').textContent = state.viewMode === 'single' ? '全部展開' : '單日聚焦';

    const filtered = getFilteredDays();

    document.getElementById('day-strip').innerHTML = filtered.map((d) => {
      const active = state.viewMode === 'single' && state.selectedDay === d.day;
      return `
        <button class="day-chip ${active ? 'is-active' : ''}" type="button" data-select-day="${d.day}">
          <div class="day-chip-top">
            <span>D${d.day}</span>
            <span class="day-chip-date">${d.date}</span>
            ${d.alert ? '<span class="alert-dot" title="特別提醒"></span>' : ''}
          </div>
          <div class="day-chip-city">${escHtml(d.shortCity)}</div>
        </button>
      `;
    }).join('');

    const container = document.getElementById('itinerary-content');
    if (!filtered.length) {
      container.innerHTML = `<div class="card" style="text-align:center;color:var(--text-muted);padding:32px;">搵唔到符合「${escHtml(state.searchQuery)}」嘅行程，試下其他關鍵字（例如：冰河、威尼斯、芝士火鍋）。</div>`;
      return;
    }

    if (state.viewMode === 'single') {
      const dayObj = filtered.find((d) => d.day === state.selectedDay) || filtered[0];
      state.selectedDay = dayObj.day;
      container.innerHTML = renderDayCard(dayObj, true);
    } else {
      container.innerHTML = filtered.map((d) => renderDayCard(d, false)).join('');
    }
  }

  function jumpToDay(dayNum) {
    state.regionFilter = 'all';
    state.searchQuery = '';
    document.getElementById('search-input').value = '';
    state.selectedDay = dayNum;
    state.viewMode = 'single';
    switchTab('itinerary');
    renderItinerary();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function jumpToHotels(cityId) {
    state.hotelFilter = 'all';
    state.hotelCityFilter = cityId;
    switchTab('hotels');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== ROUTE TAB ====================
  function renderRouteTab() {
    const nodesGroup = document.getElementById('svg-nodes');
    const airportStart = `
      <g>
        <circle cx="55" cy="88" r="6" fill="var(--surface-subtle)" stroke="var(--text-muted)" stroke-width="2" />
        <text x="55" y="68" text-anchor="middle" fill="var(--text-muted)" font-size="12" font-weight="600">ZRH 機場</text>
        <text x="55" y="114" text-anchor="middle" fill="var(--text-muted)" font-size="12">3/25 抵達</text>
      </g>
    `;

    const cityNodes = DATA.stays.map((c) => {
      const isSel = c.id === state.selectedCity;
      const stroke = c.country === 'CH' ? 'var(--swiss)' : 'var(--italy)';
      const labelY = c.y < 125 ? c.y - 22 : c.y + 30;
      const subY = c.y < 125 ? c.y - 38 : c.y + 46;
      return `
        <g class="map-node" data-city-id="${c.id}">
          ${isSel ? `<circle cx="${c.x}" cy="${c.y}" r="16" fill="${stroke}" opacity="0.2" />` : ''}
          <circle cx="${c.x}" cy="${c.y}" r="${isSel ? 10 : 8}" fill="${isSel ? stroke : 'var(--surface)'}" stroke="${stroke}" stroke-width="3" />
          <text x="${c.x}" y="${labelY}" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">${escHtml(c.name)}</text>
          <text x="${c.x}" y="${subY}" text-anchor="middle" fill="var(--text-muted)" font-size="12">${c.nights} 晚</text>
        </g>
      `;
    }).join('');
    nodesGroup.innerHTML = airportStart + cityNodes;

    const sel = DATA.stays.find((s) => s.id === state.selectedCity) || DATA.stays[0];
    document.getElementById('map-city-detail').innerHTML = `
      <div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px;">
          <strong style="font-size:15px;">${sel.country === 'CH' ? '🇨🇭' : '🇮🇹'} ${escHtml(sel.name)} ${escHtml(sel.en)}</strong>
          <span class="badge" style="color:var(--primary)">${sel.nights} 晚（${sel.dates}）</span>
        </div>
        <div style="font-size:13px;">亮點：${escHtml(sel.highlight)}</div>
        <div class="section-sub" style="margin-top:2px;">選區貼士：${escHtml(sel.tip)}</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;flex-shrink:0;">
        <button class="btn" type="button" data-jump-hotel="${sel.id}">精選住宿</button>
        <button class="btn btn-primary" type="button" data-jump-day="${sel.startDay}">睇 Day ${sel.startDay} →</button>
      </div>
    `;

    document.getElementById('stays-grid').innerHTML = DATA.stays.map((s) => `
      <div class="sub-card sub-card-clickable" data-jump-day="${s.startDay}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong style="font-size:14.5px;">${s.country === 'CH' ? '🇨🇭' : '🇮🇹'} ${escHtml(s.name)}</strong>
          <strong style="font-size:12.5px;color:var(--primary)">${s.nights} 晚</strong>
        </div>
        <div class="section-sub" style="margin:3px 0 6px;">${s.dates} · Day ${s.startDay} 起</div>
        <div style="font-size:12.5px;line-height:1.5;">${escHtml(s.highlight)}</div>
      </div>
    `).join('');

    const mvGrid = document.getElementById('jay-chou-grid');
    if (mvGrid && Array.isArray(DATA.jayChouSpots)) {
      mvGrid.innerHTML = DATA.jayChouSpots.map((m) => `
        <div class="sub-card sub-card-clickable" data-jump-day="${m.day}" style="display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
          <div>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;">
              <strong style="font-size:14.5px;">🇮🇹 ${escHtml(m.city)}</strong>
              <span class="badge">${escHtml(m.timing)}</span>
            </div>
            <div style="font-size:13px;font-weight:700;color:var(--primary);margin:5px 0 4px;">${escHtml(m.songs)}</div>
            <p class="section-sub" style="margin:0;line-height:1.55;">${escHtml(m.detail)}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:4px;">
            <a class="map-link" href="${mapsUrl(m.map)}" target="_blank" rel="noopener noreferrer">
              <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              打卡地圖
            </a>
            <span style="font-size:12px;font-weight:600;color:var(--primary);">睇 Day ${m.day} 行程 →</span>
          </div>
        </div>
      `).join('');
    }

    document.getElementById('tuning-options').innerHTML = DATA.tuningDecisions.map((opt) => {
      const chosen = state.tuningChoices[opt.id] || 'A';
      return `
        <div class="sub-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <strong style="font-size:14px;">${escHtml(opt.title)}</strong>
            <p class="section-sub" style="margin-top:4px;line-height:1.55;">${escHtml(opt.desc)}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${opt.options.map((o) => `
              <button class="btn ${chosen === o.val ? 'btn-primary' : ''}" style="justify-content:flex-start;white-space:normal;text-align:left;" type="button" data-tune-id="${opt.id}" data-tune-val="${o.val}">
                ${chosen === o.val ? '✓ ' : ''}${escHtml(o.label)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  // ==================== HOTELS TAB ====================
  function updateFavHotelCount() {
    const count = Object.values(state.favHotels).filter(Boolean).length;
    const badge = document.getElementById('fav-hotel-badge');
    if (badge) badge.textContent = String(count);
  }

  function renderHotelCard(h, priceUnit) {
    const isFav = !!state.favHotels[h.id];
    const isUpgrade = h.kind === 'upgrade' || h.tier.includes('升級') || h.tier.includes('浪漫') || h.tier.includes('質感');
    const isAirbnb = h.kind === 'airbnb';
    const isVerifiedHotel = h.kind === 'hotel';
    const tierClass = isAirbnb ? 'tag-train' : (isVerifiedHotel ? 'tag-food' : (isUpgrade ? 'tag-warn' : 'tag-food'));
    const unitLabel = h.priceUnit || priceUnit || '/ 總價';

    return `
      <div class="sub-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div style="min-width:0;">
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:5px;">
                <span class="tag ${tierClass}">${escHtml(h.tier)}</span>
                ${h.tag ? `<span class="badge" style="color:var(--primary)">${escHtml(h.tag)}</span>` : ''}
              </div>
              <div style="font-size:14.5px;font-weight:750;line-height:1.35;">${escHtml(h.name)}</div>
            </div>
            <button class="btn ${isFav ? 'btn-primary' : ''}" type="button" data-fav-hotel="${h.id}" style="padding:5px 9px;flex-shrink:0;">
              ${isFav ? '★ 已收藏' : '☆ 收藏'}
            </button>
          </div>

          ${h.priceText ? `
            <div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:var(--surface);border:1px solid var(--border);display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px;">
              <div>
                <span style="font-size:16px;font-weight:800;color:var(--primary);font-variant-numeric:tabular-nums;">${escHtml(h.priceText)}</span>
                <span style="font-size:12px;color:var(--text-muted);margin-left:4px;">${escHtml(unitLabel)}</span>
                ${h.priceSub ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${escHtml(h.priceSub)}</div>` : ''}
              </div>
              ${h.rating ? `<span style="font-size:12px;font-weight:700;color:var(--text);">${escHtml(h.rating)}</span>` : ''}
            </div>
          ` : ''}

          ${(h.breakfast || h.cancel) ? `
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
              ${h.breakfast ? `<span class="tag ${h.breakfast.includes('不包') || h.breakfast.includes('無早餐') ? '' : 'tag-food'}">${escHtml(h.breakfast)}</span>` : ''}
              ${h.cancel ? `<span class="tag ${h.cancel.includes('不可退') ? 'tag-danger' : (h.cancel.includes('免費取消') ? 'tag-warn' : '')}">${escHtml(h.cancel)}</span>` : ''}
            </div>
          ` : ''}

          <p class="section-sub" style="margin-top:8px;line-height:1.55;">${escHtml(h.desc)}</p>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          ${h.directUrl ? `
            <a class="btn btn-primary" style="text-decoration:none;" href="${h.directUrl}" target="_blank" rel="noopener noreferrer">
              ${escHtml(h.directLabel || '直接查看')} ↗
            </a>
          ` : `
            <a class="map-link" href="${bookingSearchUrl(h.map)}" target="_blank" rel="noopener noreferrer">
              查房價 ↗
            </a>
          `}
          <a class="map-link" href="${mapsUrl(h.map)}" target="_blank" rel="noopener noreferrer">
            <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            地圖
          </a>
        </div>
      </div>
    `;
  }

  function renderHotelsTab() {
    updateFavHotelCount();
    ['all', 'CH', 'IT', 'fav'].forEach((f) => {
      const btn = document.getElementById('hotel-filter-' + f);
      if (btn) btn.classList.toggle('btn-primary', state.hotelFilter === f);
    });
    ['all', 'airbnb', 'hotel'].forEach((k) => {
      const btn = document.getElementById('hotel-kind-' + k);
      if (btn) btn.classList.toggle('btn-primary', state.hotelKindFilter === k);
    });

    const sortBtn = document.getElementById('hotel-sort-btn');
    if (sortBtn) {
      const sortLabels = { default: '價錢：預設', asc: '價錢：平 → 貴 ↑', desc: '價錢：貴 → 平 ↓' };
      sortBtn.textContent = sortLabels[state.hotelPriceSort] || '價錢：預設';
      sortBtn.classList.toggle('btn-primary', state.hotelPriceSort !== 'default');
    }

    // City quick pills
    const pills = document.getElementById('hotel-city-pills');
    pills.innerHTML = `
      <button class="day-chip ${state.hotelCityFilter === 'all' ? 'is-active' : ''}" type="button" data-hotel-city="all">
        <div class="day-chip-top">全部城市</div>
      </button>
      ${DATA.hotelsByCity.map((c) => {
        const hasPrices = c.hotels.some((h) => typeof h.priceNum === 'number');
        return `
          <button class="day-chip ${state.hotelCityFilter === c.cityId ? 'is-active' : ''}" type="button" data-hotel-city="${c.cityId}">
            <div class="day-chip-top">${c.country === 'CH' ? '🇨🇭' : '🇮🇹'} ${escHtml(c.cityName.split(' ')[0])}${hasPrices ? ' ✓' : ''}</div>
          </button>
        `;
      }).join('')}
    `;

    const groups = DATA.hotelsByCity.filter((g) => {
      if (state.hotelCityFilter !== 'all' && g.cityId !== state.hotelCityFilter) return false;
      if (state.hotelFilter === 'CH' || state.hotelFilter === 'IT') return g.country === state.hotelFilter;
      return true;
    }).map((g) => {
      let hotels = g.hotels.slice();
      if (state.hotelFilter === 'fav') {
        hotels = hotels.filter((h) => state.favHotels[h.id]);
      }
      if (state.hotelKindFilter !== 'all') {
        hotels = hotels.filter((h) => h.kind === state.hotelKindFilter);
      }
      if (state.hotelPriceSort !== 'default') {
        hotels.sort((a, b) => {
          const pa = typeof a.priceNum === 'number' ? a.priceNum : (state.hotelPriceSort === 'asc' ? 999999 : -1);
          const pb = typeof b.priceNum === 'number' ? b.priceNum : (state.hotelPriceSort === 'asc' ? 999999 : -1);
          return state.hotelPriceSort === 'asc' ? pa - pb : pb - pa;
        });
      }
      return { ...g, hotels };
    }).filter((g) => g.hotels.length > 0);

    const container = document.getElementById('hotels-list');
    if (!groups.length) {
      const msg = state.hotelFilter === 'fav'
        ? '未有收藏心水住宿。點一下住宿右上角嘅「☆ 收藏」就可以加入心水清單！'
        : '呢個篩選條件下未有符合嘅實查住宿（目前已實查瑞士 3 城共 25 間住宿：格林德瓦 10｜策馬特 9｜庫爾 6）。';
      container.innerHTML = `<div class="card" style="text-align:center;color:var(--text-muted);padding:32px;">${msg}</div>`;
      return;
    }

    container.innerHTML = groups.map((g) => {
      const priced = g.hotels.filter((h) => typeof h.priceNum === 'number');
      const unpriced = g.hotels.filter((h) => typeof h.priceNum !== 'number');
      const splitUpgrade = priced.length > 0 && unpriced.length > 0;
      const unit = g.priceUnit || '/ 總價';

      return `
        <article class="card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="section-head section-head-row" style="margin-bottom:0;">
            <div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                <h3 class="section-title">${g.country === 'CH' ? '🇨🇭' : '🇮🇹'} ${escHtml(g.cityName)}</h3>
                <span class="badge">${escHtml(g.nights)}</span>
                ${g.budgetLabel ? `<span class="badge badge-primary">${escHtml(g.budgetLabel)}</span>` : ''}
              </div>
            </div>
            <span class="badge" style="color:${g.urgency.includes('🔥') ? 'var(--danger)' : 'var(--text-muted)'}">${escHtml(g.urgency)}</span>
          </div>

          <div class="alert-banner">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            <span><strong>選區貼士：</strong>${escHtml(g.areaTip)}${g.extraTip ? '<br/><strong>' + escHtml(g.extraTip) + '</strong>' : ''}</span>
          </div>

          ${splitUpgrade ? `
            <div class="grid-2">
              ${priced.map((h) => renderHotelCard(h, unit)).join('')}
            </div>
            <details style="margin-top:4px;">
              <summary style="cursor:pointer;font-size:12.5px;font-weight:700;color:var(--text-muted);padding:6px 0;">展開高預算蜜月升級參考（${unpriced.length} 間）</summary>
              <div class="grid-2" style="margin-top:10px;">
                ${unpriced.map((h) => renderHotelCard(h, unit)).join('')}
              </div>
            </details>
          ` : `
            <div class="grid-2">
              ${g.hotels.map((h) => renderHotelCard(h, unit)).join('')}
            </div>
          `}
        </article>
      `;
    }).join('');
  }

  // ==================== CURRENCY ====================
  function calcCurrency() {
    const rateChf = parseFloat(document.getElementById('rate-chf').value) || 8.9;
    const rateEur = parseFloat(document.getElementById('rate-eur').value) || 8.4;
    state.rates = { CHF: rateChf, EUR: rateEur };
    saveState();

    const from = document.getElementById('curr-from').value;
    const amt = parseFloat(document.getElementById('curr-amount').value) || 0;

    let hkd = 0;
    let sub = '';
    if (from === 'CHF') {
      hkd = amt * rateChf;
      sub = `≈ € ${(hkd / rateEur).toFixed(1)} EUR`;
    } else if (from === 'EUR') {
      hkd = amt * rateEur;
      sub = `≈ CHF ${(hkd / rateChf).toFixed(1)}`;
    } else {
      hkd = amt;
      sub = `≈ CHF ${(amt / rateChf).toFixed(1)} ｜ € ${(amt / rateEur).toFixed(1)}`;
    }

    const mainEl = document.getElementById('curr-result-main');
    const subEl = document.getElementById('curr-result-sub');
    const pairEl = document.getElementById('curr-result-pair');

    if (from === 'HKD') {
      mainEl.textContent = `CHF ${(amt / rateChf).toFixed(1)} / €${(amt / rateEur).toFixed(1)}`;
      subEl.textContent = `原金額：HK$ ${amt.toLocaleString('en-US', { maximumFractionDigits: 1 })}`;
      pairEl.textContent = `HK$ ${(amt * 2).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
    } else {
      mainEl.textContent = `HK$ ${Math.round(hkd).toLocaleString('en-US')}`;
      subEl.textContent = sub;
      pairEl.textContent = `HK$ ${Math.round(hkd * 2).toLocaleString('en-US')}`;
    }
  }

  // ==================== CHECKLIST ====================
  function getAllTasks() {
    return [...DATA.defaultChecklist, ...state.customTasks];
  }

  function updateChecklistCounts() {
    const all = getAllTasks();
    const done = all.filter((t) => state.checkedTasks[t.id]).length;
    document.getElementById('checklist-badge').textContent = `${done}/${all.length}`;
    document.getElementById('progress-text').textContent = `${done} / ${all.length} 完成`;
    document.getElementById('progress-bar').style.width = all.length ? `${Math.round((done / all.length) * 100)}%` : '0%';
  }

  function renderChecklistTab() {
    updateChecklistCounts();
    const all = getAllTasks();

    document.getElementById('checklist-items').innerHTML = all.map((t) => {
      const checked = !!state.checkedTasks[t.id];
      return `
        <div class="check-item ${checked ? 'is-done' : ''}">
          <input type="checkbox" ${checked ? 'checked' : ''} data-toggle-task="${t.id}" />
          <div class="check-body">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              <span class="badge" style="${t.level === 'urgent' ? 'color:var(--danger);' : 'color:var(--text-muted);'}">${escHtml(t.urgency)}</span>
              <span class="check-title">${escHtml(t.title)}</span>
            </div>
            <p class="check-note">${escHtml(t.note)}</p>
            ${(t.url || t.url2) ? `
              <div class="check-links">
                ${t.url ? `<a href="${t.url}" target="_blank" rel="noopener noreferrer">${escHtml(t.urlLabel || '官網')} ↗</a>` : ''}
                ${t.url2 ? `<a href="${t.url2}" target="_blank" rel="noopener noreferrer">${escHtml(t.url2Label || '官網 2')} ↗</a>` : ''}
              </div>
            ` : ''}
          </div>
          ${t.isCustom ? `<button class="btn" type="button" data-del-task="${t.id}" title="刪除">✕</button>` : ''}
        </div>
      `;
    }).join('');

    document.getElementById('alerts-grid').innerHTML = DATA.calendarAlerts.map((a) => `
      <div class="sub-card sub-card-clickable" data-jump-day="${a.day}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;">
          <strong style="color:var(--primary)">${escHtml(a.date)} · Day ${a.day}</strong>
          <span style="color:var(--text-muted)">${escHtml(a.region)}</span>
        </div>
        <div style="font-weight:700;font-size:14px;margin:4px 0;">${escHtml(a.title)}</div>
        <p class="section-sub" style="line-height:1.55;">${escHtml(a.detail)}</p>
      </div>
    `).join('');
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);

    document.getElementById('pnr-toggle-btn').addEventListener('click', () => {
      const editor = document.getElementById('pnr-editor');
      editor.style.display = editor.style.display === 'none' ? 'flex' : 'none';
      if (editor.style.display === 'flex') document.getElementById('pnr-input').focus();
    });

    document.getElementById('pnr-input').addEventListener('input', (e) => {
      state.privatePnr = e.target.value.trim().toUpperCase();
      saveState();
      renderPnrButton();
    });

    document.getElementById('pnr-copy-btn').addEventListener('click', () => {
      if (!state.privatePnr) {
        showToast('請先輸入預訂編號');
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(state.privatePnr).then(() => showToast('已複製預訂編號'));
      } else {
        showToast('預訂編號：' + state.privatePnr);
      }
    });

    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll('[data-region]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.regionFilter = btn.dataset.region;
        const filtered = getFilteredDays();
        if (filtered.length && !filtered.some((d) => d.day === state.selectedDay)) {
          state.selectedDay = filtered[0].day;
        }
        renderItinerary();
      });
    });

    document.getElementById('search-input').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      if (state.searchQuery.trim()) state.viewMode = 'all';
      renderItinerary();
    });

    document.getElementById('view-mode-btn').addEventListener('click', () => {
      state.viewMode = state.viewMode === 'single' ? 'all' : 'single';
      renderItinerary();
    });

    document.getElementById('day-strip').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-day]');
      if (!btn) return;
      state.selectedDay = Number(btn.dataset.selectDay);
      state.viewMode = 'single';
      renderItinerary();
    });

    document.getElementById('itinerary-content').addEventListener('click', (e) => {
      const gotoBtn = e.target.closest('[data-goto-day]');
      if (gotoBtn) {
        state.selectedDay = Number(gotoBtn.dataset.gotoDay);
        state.viewMode = 'single';
        renderItinerary();
        return;
      }
      const planBtn = e.target.closest('[data-plan-day]');
      if (planBtn) {
        state.planChoice[Number(planBtn.dataset.planDay)] = planBtn.dataset.planVal;
        saveState();
        renderItinerary();
      }
    });

    document.getElementById('itinerary-content').addEventListener('input', (e) => {
      const ta = e.target.closest('[data-note-day]');
      if (!ta) return;
      state.dayNotes[Number(ta.dataset.noteDay)] = ta.value;
      saveState();
    });

    document.getElementById('panel-route').addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const node = e.target.closest('[data-city-id]');
      if (node) {
        state.selectedCity = node.dataset.cityId;
        renderRouteTab();
        return;
      }
      const jumpHotel = e.target.closest('[data-jump-hotel]');
      if (jumpHotel) {
        jumpToHotels(jumpHotel.dataset.jumpHotel);
        return;
      }
      const jump = e.target.closest('[data-jump-day]');
      if (jump) {
        jumpToDay(Number(jump.dataset.jumpDay));
        return;
      }
      const tune = e.target.closest('[data-tune-id]');
      if (tune) {
        state.tuningChoices[tune.dataset.tuneId] = tune.dataset.tuneVal;
        saveState();
        renderRouteTab();
        showToast('已記低路線意向');
      }
    });

    document.getElementById('panel-hotels').addEventListener('click', (e) => {
      const filterBtn = e.target.closest('[data-hotel-filter]');
      if (filterBtn) {
        state.hotelFilter = filterBtn.dataset.hotelFilter;
        state.hotelCityFilter = 'all';
        renderHotelsTab();
        return;
      }
      const kindBtn = e.target.closest('[data-hotel-kind]');
      if (kindBtn) {
        state.hotelKindFilter = kindBtn.dataset.hotelKind;
        renderHotelsTab();
        return;
      }
      if (e.target.closest('#hotel-sort-btn')) {
        const order = ['default', 'asc', 'desc'];
        const nextIdx = (order.indexOf(state.hotelPriceSort) + 1) % order.length;
        state.hotelPriceSort = order[nextIdx];
        renderHotelsTab();
        return;
      }
      const cityBtn = e.target.closest('[data-hotel-city]');
      if (cityBtn) {
        state.hotelCityFilter = cityBtn.dataset.hotelCity;
        if (state.hotelFilter === 'CH' || state.hotelFilter === 'IT') state.hotelFilter = 'all';
        renderHotelsTab();
        return;
      }
      const favBtn = e.target.closest('[data-fav-hotel]');
      if (favBtn) {
        const id = favBtn.dataset.favHotel;
        state.favHotels[id] = !state.favHotels[id];
        saveState();
        renderHotelsTab();
        showToast(state.favHotels[id] ? '已加入心水住宿' : '已取消收藏');
      }
    });

    ['rate-chf', 'rate-eur', 'curr-amount'].forEach((id) => {
      document.getElementById(id).addEventListener('input', calcCurrency);
    });
    document.getElementById('curr-from').addEventListener('change', calcCurrency);
    document.querySelectorAll('[data-amt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('curr-amount').value = btn.dataset.amt;
        calcCurrency();
      });
    });

    document.getElementById('add-task-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('new-task-input');
      const text = input.value.trim();
      if (!text) return;
      state.customTasks.push({
        id: 'custom-' + Date.now(),
        urgency: '📝 自訂待辦',
        level: 'custom',
        title: text,
        note: '個人新增項目',
        isCustom: true
      });
      input.value = '';
      saveState();
      renderChecklistTab();
      showToast('已新增待辦項目');
    });

    document.getElementById('panel-checklist').addEventListener('change', (e) => {
      const cb = e.target.closest('[data-toggle-task]');
      if (!cb) return;
      state.checkedTasks[cb.dataset.toggleTask] = cb.checked;
      saveState();
      renderChecklistTab();
    });

    document.getElementById('panel-checklist').addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-task]');
      if (del) {
        const id = del.dataset.delTask;
        state.customTasks = state.customTasks.filter((t) => t.id !== id);
        delete state.checkedTasks[id];
        saveState();
        renderChecklistTab();
        return;
      }
      const jump = e.target.closest('[data-jump-day]');
      if (jump) jumpToDay(Number(jump.dataset.jumpDay));
    });
  }

  // ==================== PWA / OFFLINE ====================
  function initOfflineSupport() {
    const statusEl = document.getElementById('offline-status');
    const updateNet = () => {
      statusEl.textContent = navigator.onLine ? '狀態：在線（已自動緩存最新版本）' : '狀態：離線模式（照常瀏覽全部行程）';
    };
    window.addEventListener('online', updateNet);
    window.addEventListener('offline', updateNet);
    updateNet();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // ==================== INIT ====================
  document.getElementById('updated-badge').textContent = `${DATA.lastUpdated} 更新`;
  document.getElementById('rate-chf').value = state.rates.CHF;
  document.getElementById('rate-eur').value = state.rates.EUR;
  applyTheme();
  updateCountdown();
  renderPnrButton();
  calcCurrency();
  updateFavHotelCount();
  updateChecklistCounts();
  bindEvents();
  switchTab('itinerary');
  renderItinerary();
  initOfflineSupport();
})();
