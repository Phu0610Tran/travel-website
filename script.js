document.addEventListener('DOMContentLoaded', () => {
    const dalatData = travelData.dalat;
    const toast = document.getElementById('toast');

    function formatVnd(amount) {
        return `${Number(amount || 0).toLocaleString('vi-VN')} đ`;
    }

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => toast.classList.remove('show'), 3500);
    }

    function getPlaceMapHref(item) {
        if (item.mapUrl) return item.mapUrl;
        if (item.mapQuery) {
            return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}`;
        }
        return '';
    }

    // --- 0. COMPUTE DYNAMIC BUDGET SUMMARY (SINGLE SOURCE OF TRUTH) ---
    function computeBudgetSummary(expenses, peopleCount = 2) {
        const totals = {
            all: 0,
            fixed: 0,
            transport: 0,
            food: 0,
            sightseeing: 0,
            optional: 0,
            day1: 0,
            day2: 0,
            day3: 0,
            optionalCut: 0
        };

        expenses.forEach(exp => {
            totals.all += exp.cost;
            if (totals[exp.category] !== undefined) {
                totals[exp.category] += exp.cost;
            }
            if (exp.day === 'N1') totals.day1 += exp.cost;
            if (exp.day === 'N2') totals.day2 += exp.cost;
            if (exp.day === 'N3') totals.day3 += exp.cost;
            if (exp.isOptionalCut) totals.optionalCut += exp.cost;
        });

        totals.perPerson = Math.round(totals.all / peopleCount);
        totals.coreTotal = totals.all - totals.optionalCut;
        totals.corePerPerson = Math.round(totals.coreTotal / peopleCount);
        return totals;
    }

    const summary = computeBudgetSummary(dalatData.expenses, dalatData.peopleCount || 2);

    // Hydrate Hero & Budget Summary Cards
    const setElText = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
    };

    setElText('hero-total-text', formatVnd(summary.all));
    setElText('hero-per-person-text', `${formatVnd(summary.perPerson)} / người`);
    setElText('hero-core-text', `~${formatVnd(summary.corePerPerson)} / người`);
    setElText('stat-distance', dalatData.distance);
    setElText('stat-cost-per-person', formatVnd(summary.perPerson));
    setElText('budget-total-2p', formatVnd(summary.all));
    setElText('budget-per-person', formatVnd(summary.perPerson));
    setElText('budget-core-sub', `Nếu bỏ quà & Photobook (~${Math.round(summary.optionalCut / 1000)}k) chỉ còn ~${formatVnd(summary.corePerPerson)}/người`);
    setElText('budget-fixed-total', formatVnd(summary.fixed));
    setElText('gallery-subtitle', `${dalatData.gallery.length} hình ảnh & video thật 100% từ chuyến đi — không lấy ảnh minh họa trên mạng`);

    const heroExcel = document.getElementById('hero-excel-link');
    const budgetExcel = document.getElementById('budget-excel-link');
    if (heroExcel && dalatData.excelUrl) heroExcel.href = dalatData.excelUrl;
    if (budgetExcel && dalatData.excelUrl) budgetExcel.href = dalatData.excelUrl;

    // Hydrate Receipt Card dynamically
    const receiptBody = document.getElementById('receipt-body');
    if (receiptBody) {
        receiptBody.innerHTML = `
            <div class="r-row"><span>HÀNH KHÁCH:</span> <strong>Trần Trọng Phú &amp; Bạn Đồng Hành (2 người)</strong></div>
            <div class="r-row"><span>LƯU TRÚ &amp; XE:</span> <strong>An Mai Boutique (ở đến 17h ngày 3) • Xe Đà Lạt Ơi</strong></div>
            <div class="r-row"><span>THỜI GIAN:</span> <strong>3 Ngày 2 Đêm (${dalatData.dates})</strong></div>
            <hr class="r-divider">
            <div class="r-row"><span>Cố Định (Xe khứ hồi + KS 2 đêm):</span> <span>${formatVnd(summary.fixed)}</span></div>
            <div class="r-row"><span>Đi lại &amp; Chung (Thuê xe 3 ngày, xăng, áo mưa, gửi xe):</span> <span>${formatVnd(summary.transport)}</span></div>
            <div class="r-row"><span>Ngày 1 (Bánh căn Lệ, Pink Valley, Mì Yên, BBQ Xóm Lèo):</span> <span>${formatVnd(summary.day1)}</span></div>
            <div class="r-row"><span>Ngày 2 (Euro Garden, Cơm Hồi Nớ, Chênh Vênh, Tháp Vinaphone, Quà):</span> <span>${formatVnd(summary.day2)}</span></div>
            <div class="r-row"><span>Ngày 3 (Phở Atiso, Trả phòng 17h, Quán 0598, Hồ Xuân Hương):</span> <span>${formatVnd(summary.day3)}</span></div>
            <hr class="r-divider">
            <div class="r-row r-total">
                <span>TỔNG THỰC TẾ (2 NGƯỜI):</span>
                <span class="total-price">${formatVnd(summary.all)}</span>
            </div>
            <div class="r-row r-subtotal">
                <span>BÌNH QUÂN / 1 NGƯỜI:</span>
                <span class="per-person-price">${formatVnd(summary.perPerson)} / người</span>
            </div>
            <div class="r-row r-note-row">
                <span>Nếu bỏ Photobook &amp; quà (${formatVnd(summary.optionalCut)}):</span>
                <span>~${formatVnd(summary.corePerPerson)} / người</span>
            </div>
        `;
    }

    // --- 1. THEME ENGINE ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    const htmlEl = document.documentElement;

    function syncThemeUI() {
        const isLight = htmlEl.classList.contains('light-theme');
        if (themeIcon) {
            themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
    }

    syncThemeUI();

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (htmlEl.classList.contains('light-theme')) {
                htmlEl.classList.remove('light-theme');
                htmlEl.classList.add('dark-theme');
                localStorage.setItem('travel_theme', 'dark');
            } else {
                htmlEl.classList.remove('dark-theme');
                htmlEl.classList.add('light-theme');
                localStorage.setItem('travel_theme', 'light');
            }
            syncThemeUI();
        });
    }

    // --- 2. PERSONALIZED INVITATION URL PARSER (?with=Name) ---
    const urlParams = new URLSearchParams(window.location.search);
    const friendName = urlParams.get('with');
    const personalizedBanner = document.getElementById('personalized-banner');
    const personalizedText = document.getElementById('personalized-text');

    if (friendName && personalizedBanner && personalizedText) {
        personalizedText.textContent = `Đi Đà Lạt 3N2Đ cùng Trần Trọng Phú nhé ${friendName}! 🌲☁️`;
        personalizedBanner.style.display = 'block';
    }

    // --- 3. VIRAL TOOLS: GENERATE SHARE LINK & COPY CAPTION ---
    const friendInput = document.getElementById('friend-name-input');
    const btnGenerateLink = document.getElementById('btn-generate-link');
    const btnCopyCaption = document.getElementById('btn-copy-caption');

    if (btnGenerateLink && friendInput) {
        btnGenerateLink.addEventListener('click', () => {
            const nameVal = friendInput.value.trim();
            if (!nameVal) {
                showToast('Vui lòng nhập tên bạn bè/người yêu trước khi tạo link!');
                friendInput.focus();
                return;
            }
            const currentBase = window.location.origin + window.location.pathname;
            const customLink = `${currentBase}?with=${encodeURIComponent(nameVal)}`;

            navigator.clipboard.writeText(customLink)
                .then(() => showToast(`✅ Đã copy Link rủ ${nameVal} đi Đà Lạt!`))
                .catch(() => showToast(`Link cá nhân hóa: ${customLink}`));
        });
    }

    if (btnCopyCaption) {
        btnCopyCaption.addEventListener('click', () => {
            const reviewCaption = [
                `🌲 REVIEW ĐÀ LẠT 3N2Đ THỰC TẾ (${dalatData.dates}) ☁️`,
                ``,
                `📍 Lịch trình thực tế đã đi (2 người tự túc xe máy):`,
                `• Ngày 1: Bánh căn Lệ ➔ Pink Valley (vé 120k gồm đạp vịt, nhớ mang áo mưa!) ➔ Tiệm mì Yên ➔ BBQ Xóm Lèo.`,
                `• Ngày 2: Euro Garden Cầu Đất (6h30 đi thẳng cho khỏe) ➔ Tiệm cơm Hồi Nớ ➔ Chênh Vênh Coffee ➔ Photobook Tháp Vinaphone ➔ Mua quà Đặc Sản Anh Đào.`,
                `• Ngày 3: Phở Atiso (Atispho) ➔ Ở phòng nghỉ tới 17h (+300k) ➔ Ăn vặt Quán 0598 ➔ Photobook Hồ Xuân Hương ➔ Xe trung chuyển Đà Lạt Ơi đón tận homestay lúc 21h.`,
                ``,
                `💰 Tổng chi thực tế: ${formatVnd(summary.all)} / 2 người (~${formatVnd(summary.perPerson)} / người).`,
                `💡 Nếu cắt Photobook & quà (${formatVnd(summary.optionalCut)}) chỉ còn ~${formatVnd(summary.corePerPerson)} / người!`,
                ``,
                `🔗 Xem bản đồ 14 tọa độ & tải file Excel dự toán tại: https://dalat.tranphu.cyou`
            ].join('\n');

            navigator.clipboard.writeText(reviewCaption)
                .then(() => showToast('✅ Đã sao chép Caption Review chuẩn số liệu thực tế!'))
                .catch(() => showToast('Không thể sao chép tự động, vui lòng thử lại!'));
        });
    }

    // --- 4. DESTINATION NAV TABS RENDERER ---
    const destNavContainer = document.getElementById('destination-nav');
    if (destNavContainer && travelData.destinations) {
        destNavContainer.innerHTML = '';
        travelData.destinations.forEach(dest => {
            const btn = document.createElement('button');
            btn.className = `nav-dest-btn ${dest.active ? 'active' : ''} ${dest.comingSoon ? 'coming-soon' : ''}`;
            btn.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${dest.name} ${dest.comingSoon ? '<small>(Sắp tới)</small>' : ''}`;

            if (dest.comingSoon) {
                btn.addEventListener('click', () => {
                    showToast(`Hành trình ${dest.name} (${dest.subTitle}) đang được lên kế hoạch!`);
                });
            }
            destNavContainer.appendChild(btn);
        });
    }

    // --- 5. DAY TIMELINE & INTERACTIVE LEAFLET MAP ---
    const timelineContainer = document.getElementById('timeline-render-container');
    const daySummaryBar = document.getElementById('day-summary-bar');
    const dayTabBtns = document.querySelectorAll('.day-tab-btn');

    const TYPE_META = {
        transport: { label: 'Di chuyển', icon: 'fa-motorcycle' },
        food: { label: 'Ăn uống', icon: 'fa-utensils' },
        sightseeing: { label: 'Check-in / Vé', icon: 'fa-camera' },
        hotel: { label: 'Nghỉ ngơi', icon: 'fa-bed' },
        info: { label: 'Lưu ý', icon: 'fa-circle-info' }
    };

    const DAY_COLORS = {
        all: '#a78bfa',
        1: '#52b788',
        2: '#d4a373',
        3: '#06b6d4'
    };

    let activeLeafletMap = null;
    let mapLayerGroup = null;
    let markerRegistry = {};

    function destroyMapIfNeeded() {
        if (activeLeafletMap) {
            activeLeafletMap.remove();
            activeLeafletMap = null;
            mapLayerGroup = null;
            markerRegistry = {};
        }
    }

    function renderMapPinsAndRoutes(dayFilter = 'all') {
        if (!activeLeafletMap || !mapLayerGroup) return;
        mapLayerGroup.clearLayers();
        markerRegistry = {};

        const places = dalatData.places;
        const filteredPlaces = dayFilter === 'all'
            ? places
            : places.filter(p => p.day === 'all' || String(p.day) === String(dayFilter));

        // Draw route polylines per day
        const daysToDraw = dayFilter === 'all' ? [1, 2, 3] : [Number(dayFilter)];
        const hotel = places.find(p => p.id === 'an-mai');

        daysToDraw.forEach(dNum => {
            const dayStops = places.filter(p => p.day === dNum);
            if (!dayStops.length) return;
            const coords = hotel
                ? [[hotel.lat, hotel.lng], ...dayStops.map(p => [p.lat, p.lng]), [hotel.lat, hotel.lng]]
                : dayStops.map(p => [p.lat, p.lng]);

            L.polyline(coords, {
                color: DAY_COLORS[dNum] || '#52b788',
                weight: 3,
                opacity: 0.72,
                dashArray: '7, 7'
            }).addTo(mapLayerGroup);
        });

        const bounds = [];
        filteredPlaces.forEach(place => {
            const color = DAY_COLORS[place.day] || '#a78bfa';
            const icon = L.divIcon({
                className: 'custom-map-pin-wrapper',
                html: `<div class="custom-map-pin" style="background:${color};">${place.order}</div>`,
                iconSize: [30, 30],
                iconAnchor: [15, 15],
                popupAnchor: [0, -16]
            });

            const mapHref = getPlaceMapHref(place);
            const dayLabel = place.day === 'all' ? 'Lưu trú cả 3 ngày' : `Ngày ${place.day}`;
            const popupHtml = `
                <div class="map-popup-card">
                    <div class="map-popup-badge" style="color:${color};">${dayLabel} • ${place.category}</div>
                    <h4>${place.name}</h4>
                    <p class="map-popup-addr"><i class="fa-solid fa-location-dot"></i> ${place.address}</p>
                    <p class="map-popup-cost"><i class="fa-solid fa-coins"></i> ${place.costText}</p>
                    <p class="map-popup-review">${place.review}</p>
                    <a href="${mapHref}" target="_blank" rel="noopener" class="map-popup-btn">
                        <i class="fa-solid fa-diamond-turn-right"></i> Mở Google Maps
                    </a>
                </div>
            `;

            const marker = L.marker([place.lat, place.lng], { icon })
                .bindPopup(popupHtml, { maxWidth: 280 })
                .addTo(mapLayerGroup);

            markerRegistry[place.id] = marker;
            bounds.push([place.lat, place.lng]);
        });

        if (bounds.length > 0) {
            activeLeafletMap.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
        }

        // Render clickable place directory below/next to map
        const listEl = document.getElementById('map-places-list');
        if (listEl) {
            listEl.innerHTML = filteredPlaces.map(place => {
                const color = DAY_COLORS[place.day] || '#a78bfa';
                const dayLabel = place.day === 'all' ? 'Cả 3 ngày' : `Ngày ${place.day}`;
                const mapHref = getPlaceMapHref(place);
                return `
                    <div class="map-place-card glass-card" data-place-id="${place.id}">
                        <div class="map-place-pin" style="background:${color};">${place.order}</div>
                        <div class="map-place-info">
                            <div class="map-place-meta">
                                <span class="map-place-day">${dayLabel}</span>
                                <span class="map-place-cat">${place.category}</span>
                            </div>
                            <h4>${place.name}</h4>
                            <p class="map-place-addr">${place.address}</p>
                            <div class="map-place-bottom">
                                <span class="map-place-cost">${place.costText}</span>
                                <a href="${mapHref}" target="_blank" rel="noopener" class="map-mini-link" onclick="event.stopPropagation();">
                                    Maps <i class="fa-solid fa-arrow-up-right-from-square"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            listEl.querySelectorAll('.map-place-card').forEach(card => {
                card.addEventListener('click', () => {
                    const pid = card.getAttribute('data-place-id');
                    const p = dalatData.places.find(item => item.id === pid);
                    const marker = markerRegistry[pid];
                    if (p && marker && activeLeafletMap) {
                        activeLeafletMap.flyTo([p.lat, p.lng], 15, { duration: 0.6 });
                        marker.openPopup();
                    }
                });
            });
        }
    }

    function renderInteractiveMap() {
        destroyMapIfNeeded();

        if (daySummaryBar) {
            daySummaryBar.innerHTML = `
                <div class="day-sum-left">
                    <span class="day-sum-badge"><i class="fa-solid fa-map-pin"></i> BẢN ĐỒ TƯƠNG TÁC</span>
                    <h3>14 Tọa Độ Thực Tế Tại Đà Lạt (Có Tuyến Đường Theo Ngày)</h3>
                    <p>Bấm vào từng ghim trên bản đồ hoặc thẻ địa điểm bên dưới để xem địa chỉ, chi phí &amp; mở Google Maps chỉ đường.</p>
                </div>
                <div class="day-sum-cost">
                    <span>Quãng đường thực tế</span>
                    <strong>${dalatData.distance}</strong>
                </div>
            `;
        }

        timelineContainer.innerHTML = `
            <div class="map-workspace">
                <div class="map-toolbar">
                    <div class="map-filter-group">
                        <button class="map-filter-btn active" data-map-day="all">Tất cả (14 điểm)</button>
                        <button class="map-filter-btn" data-map-day="1"><span class="legend-dot" style="background:${DAY_COLORS[1]}"></span> Ngày 1</button>
                        <button class="map-filter-btn" data-map-day="2"><span class="legend-dot" style="background:${DAY_COLORS[2]}"></span> Ngày 2</button>
                        <button class="map-filter-btn" data-map-day="3"><span class="legend-dot" style="background:${DAY_COLORS[3]}"></span> Ngày 3</button>
                    </div>
                    <div class="map-legend-hint">
                        <span><i class="fa-solid fa-star" style="color:${DAY_COLORS.all}"></i> An Mai Boutique (Trung tâm xuất phát)</span>
                    </div>
                </div>
                <div class="map-frame glass-card">
                    <div id="dalat-leaflet-map" class="dalat-leaflet-map"></div>
                </div>
                <div id="map-places-list" class="map-places-grid"></div>
            </div>
        `;

        if (typeof L === 'undefined') {
            const mapBox = document.getElementById('dalat-leaflet-map');
            if (mapBox) {
                mapBox.innerHTML = '<p style="padding:24px;text-align:center;">Không tải được thư viện bản đồ Leaflet. Vui lòng dùng nút Google Maps trên từng địa điểm bên dưới.</p>';
            }
            return;
        }

        activeLeafletMap = L.map('dalat-leaflet-map', { scrollWheelZoom: false }).setView([11.941, 108.455], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(activeLeafletMap);

        mapLayerGroup = L.layerGroup().addTo(activeLeafletMap);
        renderMapPinsAndRoutes('all');

        setTimeout(() => {
            if (activeLeafletMap) activeLeafletMap.invalidateSize();
        }, 80);

        document.querySelectorAll('.map-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.map-filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderMapPinsAndRoutes(btn.getAttribute('data-map-day'));
            });
        });
    }

    function renderDayTimeline(dayKey) {
        if (!timelineContainer || !dalatData) return;

        if (dayKey === 'maps') {
            renderInteractiveMap();
            return;
        }

        destroyMapIfNeeded();

        const dayNum = parseInt(dayKey, 10);
        const dayData = dalatData.days[dayNum - 1];
        if (!dayData) return;

        const dayCost = dayNum === 1 ? summary.day1 : dayNum === 2 ? summary.day2 : summary.day3;
        const dayPerPerson = Math.round(dayCost / (dalatData.peopleCount || 2));

        if (daySummaryBar) {
            daySummaryBar.innerHTML = `
                <div class="day-sum-left">
                    <span class="day-sum-badge">${dayData.dayTitle}</span>
                    <h3>${dayData.summary}</h3>
                </div>
                <div class="day-sum-cost">
                    <span>Chi tự túc ngày ${dayNum} (2 người)</span>
                    <strong>${formatVnd(dayCost)}</strong>
                    <small>~${formatVnd(dayPerPerson)} / người</small>
                </div>
            `;
        }

        let html = `<div class="day-timeline-wrapper">`;
        dayData.events.forEach(evt => {
            const meta = TYPE_META[evt.type] || TYPE_META.info;
            const mapHref = getPlaceMapHref(evt);
            const mapBtnHTML = mapHref
                ? `<a href="${mapHref}" target="_blank" rel="noopener" class="btn-map-link">
                        <i class="fa-solid fa-diamond-turn-right"></i> Chỉ Đường Google Maps
                   </a>`
                : '';
            const costPillHTML = evt.cost
                ? `<span class="node-cost-pill"><i class="fa-solid fa-coins"></i> ${formatVnd(evt.cost)}</span>`
                : '';
            const tipHTML = evt.tip
                ? `<div class="node-tip-callout"><i class="fa-solid fa-lightbulb"></i> <span>${evt.tip}</span></div>`
                : '';

            html += `
                <div class="timeline-node type-${evt.type || 'info'}">
                    <div class="timeline-dot"></div>
                    <div class="timeline-card glass-card">
                        <div class="node-header">
                            <span class="node-time"><i class="fa-regular fa-clock"></i> ${evt.time}</span>
                            <div class="node-header-right">
                                ${costPillHTML}
                                <span class="node-tag tag-${evt.type || 'info'}"><i class="fa-solid ${meta.icon}"></i> ${meta.label}</span>
                            </div>
                        </div>
                        <h3 class="node-title">${evt.title}</h3>
                        <div class="node-location"><i class="fa-solid fa-location-dot"></i> ${evt.location}</div>
                        <p class="node-notes">${evt.notes}</p>
                        ${tipHTML}
                        ${mapBtnHTML}
                    </div>
                </div>
            `;
        });
        html += `</div>`;
        timelineContainer.innerHTML = html;
    }

    function selectItineraryTab(dayKey) {
        dayTabBtns.forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-day') === String(dayKey));
        });
        renderDayTimeline(dayKey);
    }

    dayTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            selectItineraryTab(btn.getAttribute('data-day'));
        });
    });

    const heroOpenMapBtn = document.getElementById('hero-open-map-btn');
    if (heroOpenMapBtn) {
        heroOpenMapBtn.addEventListener('click', () => selectItineraryTab('maps'));
    }

    document.querySelectorAll('[data-open-map="true"]').forEach(el => {
        el.addEventListener('click', () => selectItineraryTab('maps'));
    });

    renderDayTimeline(1);

    // --- 6. REAL-LIFE TIPS RENDERER ---
    const tipsGrid = document.getElementById('tips-grid');
    if (tipsGrid && dalatData.tips) {
        tipsGrid.innerHTML = dalatData.tips.map(t => `
            <article class="tip-card glass-card">
                <div class="tip-card-top">
                    <span class="tip-icon-circle"><i class="fa-solid ${t.icon}"></i></span>
                    <span class="tip-badge">${t.badge}</span>
                </div>
                <h3>${t.title}</h3>
                <p>${t.detail}</p>
            </article>
        `).join('');
    }

    // --- 7. EXPENSE TABLE & FILTER RENDERER ---
    const expenseContainer = document.getElementById('expense-list-container');
    const expenseFilterBtns = document.querySelectorAll('.expense-filter-btn');

    function renderExpenses(filterCategory) {
        if (!expenseContainer || !dalatData) return;

        const expenses = dalatData.expenses.filter(exp => filterCategory === 'all' || exp.category === filterCategory);
        let currentTotal = 0;

        const rowsHtml = expenses.map(exp => {
            currentTotal += exp.cost;
            const estBadge = exp.isEstimated
                ? `<span class="badge-estimated" title="Tham khảo mặt bằng giá thị trường">Ước tính</span>`
                : '';
            const optBadge = exp.isOptionalCut
                ? `<span class="badge-optional">Tùy chọn</span>`
                : '';
            const mapLink = exp.mapUrl
                ? ` <a href="${exp.mapUrl}" target="_blank" rel="noopener" class="inline-map-link">(Xem Maps)</a>`
                : '';

            return `
                <tr>
                    <td>
                        <strong>${exp.name}</strong>
                        <div class="expense-sub-badges">${estBadge}${optBadge}</div>
                    </td>
                    <td><span class="day-chip day-chip-${exp.day.toLowerCase().replace(/\s+/g, '')}">${exp.day}</span></td>
                    <td class="text-muted">${exp.note}${mapLink}</td>
                    <td class="expense-cost">${formatVnd(exp.cost)}</td>
                </tr>
            `;
        }).join('');

        const perPersonFiltered = Math.round(currentTotal / (dalatData.peopleCount || 2));

        expenseContainer.innerHTML = `
            <div class="table-responsive">
                <table class="expense-table">
                    <thead>
                        <tr>
                            <th>Khoản Mục Chi Phí</th>
                            <th>Ngày / Nhóm</th>
                            <th>Địa Điểm &amp; Ghi Chú Thực Tế</th>
                            <th style="text-align:right;">Số Tiền (2 Người)</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>
            <div class="expense-footer-summary">
                <span>Đang hiển thị <strong>${expenses.length}</strong> khoản mục</span>
                <div class="expense-footer-totals">
                    <span>Tổng lọc: <strong class="total-hl">${formatVnd(currentTotal)}</strong></span>
                    <span class="sep">•</span>
                    <span>Bình quân / người: <strong class="pp-hl">${formatVnd(perPersonFiltered)}</strong></span>
                </div>
            </div>
        `;
    }

    expenseFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            expenseFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderExpenses(btn.getAttribute('data-filter'));
        });
    });

    renderExpenses('all');

    // --- 8. MEDIA GALLERY FILTER & LIGHTBOX (WITH PREV/NEXT) ---
    const galleryGrid = document.getElementById('gallery-grid');
    const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxMediaWrapper = document.getElementById('lightbox-media-wrapper');
    const lightboxCaptionText = document.getElementById('lightbox-caption-text');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxCloseBtn = document.querySelector('.lightbox-close-btn');
    const lightboxPrevBtn = document.getElementById('lightbox-prev');
    const lightboxNextBtn = document.getElementById('lightbox-next');

    let currentFilteredGallery = [...dalatData.gallery];
    let currentLightboxIndex = 0;

    function filterGalleryItems(filterKey) {
        if (filterKey === 'all') return [...dalatData.gallery];
        if (filterKey.startsWith('day-')) {
            const d = Number(filterKey.replace('day-', ''));
            return dalatData.gallery.filter(item => item.day === d);
        }
        if (filterKey.startsWith('tag-')) {
            const t = filterKey.replace('tag-', '');
            return dalatData.gallery.filter(item => item.tag === t);
        }
        return [...dalatData.gallery];
    }

    function renderGallery(filterKey = 'all') {
        if (!galleryGrid || !dalatData.gallery) return;
        currentFilteredGallery = filterGalleryItems(filterKey);
        galleryGrid.innerHTML = '';

        currentFilteredGallery.forEach((item, index) => {
            const el = document.createElement('div');
            el.className = 'gallery-item';

            const dayBadge = `<span class="gallery-day-badge">Ngày ${item.day}</span>`;
            if (item.type === 'video') {
                el.innerHTML = `
                    <video src="${item.url}" muted playsinline preload="metadata"></video>
                    ${dayBadge}
                    <div class="video-play-badge"><i class="fa-solid fa-play"></i></div>
                    <div class="gallery-overlay">
                        <p class="gallery-caption">${item.caption}</p>
                    </div>
                `;
            } else {
                el.innerHTML = `
                    <img src="${item.url}" alt="${item.caption}" loading="lazy">
                    ${dayBadge}
                    <div class="gallery-overlay">
                        <p class="gallery-caption">${item.caption}</p>
                    </div>
                `;
            }

            el.addEventListener('click', () => openLightboxAt(index));
            galleryGrid.appendChild(el);
        });
    }

    function renderLightboxSlide() {
        const item = currentFilteredGallery[currentLightboxIndex];
        if (!item || !lightboxMediaWrapper || !lightboxCaptionText) return;

        lightboxMediaWrapper.innerHTML = '';
        if (item.type === 'video') {
            lightboxMediaWrapper.innerHTML = `<video src="${item.url}" controls autoplay playsinline></video>`;
        } else {
            lightboxMediaWrapper.innerHTML = `<img src="${item.url}" alt="${item.caption}">`;
        }

        lightboxCaptionText.textContent = item.caption;
        if (lightboxCounter) {
            lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${currentFilteredGallery.length} • Ngày ${item.day}`;
        }
    }

    function openLightboxAt(index) {
        if (!lightboxModal || !currentFilteredGallery.length) return;
        currentLightboxIndex = (index + currentFilteredGallery.length) % currentFilteredGallery.length;
        renderLightboxSlide();
        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function stepLightbox(delta) {
        if (!currentFilteredGallery.length) return;
        currentLightboxIndex = (currentLightboxIndex + delta + currentFilteredGallery.length) % currentFilteredGallery.length;
        renderLightboxSlide();
    }

    function closeLightbox() {
        if (!lightboxModal) return;
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        if (lightboxMediaWrapper) lightboxMediaWrapper.innerHTML = '';
        document.body.style.overflow = '';
    }

    galleryFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            galleryFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderGallery(btn.getAttribute('data-gfilter'));
        });
    });

    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
    if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
    if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });
    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) closeLightbox();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
    });

    renderGallery('all');

    // --- 9. BACK TO TOP BUTTON ---
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            backToTopBtn.classList.toggle('visible', window.scrollY > 400);
        });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
