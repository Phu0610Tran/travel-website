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

    // --- 0. HANDCRAFTED POSTCARD SVG VIGNETTES (Matching day1.png Palette) ---
    const STORY_SVGS = {
        busArrive: `
            <svg viewBox="0 0 240 150" class="story-svg" aria-hidden="true">
                <rect width="240" height="150" fill="#FDE4CE"/>
                <path d="M0 105 Q60 72 130 98 T240 88 L240 150 L0 150 Z" fill="#9BBF92"/>
                <rect x="0" y="114" width="240" height="36" fill="#D9D0C1" stroke="#2D221B" stroke-width="2"/>
                <rect x="26" y="48" width="136" height="68" rx="12" fill="#E89E54" stroke="#2D221B" stroke-width="2.5"/>
                <rect x="34" y="56" width="120" height="26" rx="5" fill="#BEE0EC" stroke="#2D221B" stroke-width="2"/>
                <line x1="74" y1="56" x2="74" y2="82" stroke="#2D221B" stroke-width="2"/>
                <line x1="114" y1="56" x2="114" y2="82" stroke="#2D221B" stroke-width="2"/>
                <circle cx="56" cy="116" r="12" fill="#46382E" stroke="#2D221B" stroke-width="2.5"/>
                <circle cx="56" cy="116" r="5" fill="#F5CE82"/>
                <circle cx="132" cy="116" r="12" fill="#46382E" stroke="#2D221B" stroke-width="2.5"/>
                <circle cx="132" cy="116" r="5" fill="#F5CE82"/>
                <rect x="180" y="68" width="32" height="46" rx="6" fill="#C87E52" stroke="#2D221B" stroke-width="2.5"/>
                <path d="M190 68 V56 H202 V68" fill="none" stroke="#2D221B" stroke-width="2.5"/>
                <circle cx="187" cy="117" r="4" fill="#2D221B"/>
                <circle cx="205" cy="117" r="4" fill="#2D221B"/>
            </svg>`,
        shuttle: `
            <svg viewBox="0 0 240 150" class="story-svg" aria-hidden="true">
                <rect width="240" height="150" fill="#E4F1F6"/>
                <circle cx="52" cy="34" r="16" fill="#F5CE82" stroke="#2D221B" stroke-width="2"/>
                <path d="M0 104 Q70 70 150 96 T240 84 L240 150 L0 150 Z" fill="#8AB281"/>
                <rect x="0" y="116" width="240" height="34" fill="#C9BFA9" stroke="#2D221B" stroke-width="2"/>
                <path d="M46 66 H166 L186 88 V114 H46 Z" fill="#FFFBF2" stroke="#2D221B" stroke-width="2.5" stroke-linejoin="round"/>
                <rect x="54" y="72" width="32" height="20" rx="3" fill="#9BC8DC" stroke="#2D221B" stroke-width="2"/>
                <rect x="92" y="72" width="34" height="20" rx="3" fill="#9BC8DC" stroke="#2D221B" stroke-width="2"/>
                <polygon points="134,72 162,72 174,92 134,92" fill="#9BC8DC" stroke="#2D221B" stroke-width="2"/>
                <rect x="46" y="96" width="140" height="8" fill="#3E6B48"/>
                <circle cx="76" cy="116" r="11" fill="#2D221B"/>
                <circle cx="76" cy="116" r="4.5" fill="#FAF3E6"/>
                <circle cx="158" cy="116" r="11" fill="#2D221B"/>
                <circle cx="158" cy="116" r="4.5" fill="#FAF3E6"/>
            </svg>`,
        restRoom: `
            <svg viewBox="0 0 240 150" class="story-svg" aria-hidden="true">
                <rect width="240" height="150" fill="#F6E9D7"/>
                <rect x="0" y="108" width="240" height="42" fill="#D5B895" stroke="#2D221B" stroke-width="2"/>
                <rect x="132" y="24" width="64" height="54" rx="6" fill="#C4DFEC" stroke="#2D221B" stroke-width="2.5"/>
                <line x1="164" y1="24" x2="164" y2="78" stroke="#2D221B" stroke-width="2"/>
                <line x1="132" y1="51" x2="196" y2="51" stroke="#2D221B" stroke-width="2"/>
                <rect x="30" y="70" width="118" height="44" rx="8" fill="#FFFBF2" stroke="#2D221B" stroke-width="2.5"/>
                <rect x="30" y="54" width="14" height="68" rx="4" fill="#A66D49" stroke="#2D221B" stroke-width="2.5"/>
                <rect x="136" y="80" width="12" height="42" rx="4" fill="#A66D49" stroke="#2D221B" stroke-width="2.5"/>
                <rect x="48" y="64" width="30" height="14" rx="6" fill="#F5CE82" stroke="#2D221B" stroke-width="2"/>
                <path d="M44 82 H136 V106 H44 Z" fill="#E89D86" stroke="#2D221B" stroke-width="2"/>
                <text x="164" y="108" font-size="16" font-weight="800" fill="#3E6B48" font-family="sans-serif">Zzz</text>
            </svg>`,
        nightRest: `
            <svg viewBox="0 0 240 150" class="story-svg" aria-hidden="true">
                <rect width="240" height="150" fill="#3D4C63"/>
                <circle cx="186" cy="36" r="16" fill="#F5CE82"/>
                <circle cx="192" cy="32" r="14" fill="#3D4C63"/>
                <circle cx="48" cy="28" r="2.5" fill="#FFFBF2"/>
                <circle cx="96" cy="22" r="2" fill="#FFFBF2"/>
                <circle cx="136" cy="38" r="2.5" fill="#FFFBF2"/>
                <path d="M0 105 Q70 78 140 98 T240 90 L240 150 L0 150 Z" fill="#2B4E35"/>
                <rect x="46" y="74" width="108" height="58" rx="6" fill="#FAF3E6" stroke="#2D221B" stroke-width="2.5"/>
                <polygon points="36,76 100,42 164,76" fill="#C85A32" stroke="#2D221B" stroke-width="2.5" stroke-linejoin="round"/>
                <rect x="66" y="92" width="28" height="24" rx="4" fill="#F5CE82" stroke="#2D221B" stroke-width="2"/>
                <rect x="112" y="90" width="24" height="42" rx="3" fill="#A66D49" stroke="#2D221B" stroke-width="2"/>
            </svg>`,
        mountainRide: `
            <svg viewBox="0 0 240 150" class="story-svg" aria-hidden="true">
                <rect width="240" height="150" fill="#FCE3C4"/>
                <circle cx="178" cy="44" r="20" fill="#F4A261" stroke="#2D221B" stroke-width="2"/>
                <path d="M0 100 L65 54 L130 96 L185 62 L240 102 L240 150 L0 150 Z" fill="#77A16E" stroke="#2D221B" stroke-width="2"/>
                <path d="M0 116 Q120 96 240 116 L240 150 L0 150 Z" fill="#3E6B48"/>
                <path d="M20 148 Q115 112 220 132" fill="none" stroke="#FAF3E6" stroke-width="10" stroke-linecap="round"/>
                <circle cx="102" cy="116" r="10" fill="none" stroke="#2D221B" stroke-width="3"/>
                <circle cx="138" cy="116" r="10" fill="none" stroke="#2D221B" stroke-width="3"/>
                <path d="M102 116 L116 98 H132 L138 116" fill="none" stroke="#C85A32" stroke-width="3.5" stroke-linecap="round"/>
                <circle cx="118" cy="84" r="7" fill="#F5CE82" stroke="#2D221B" stroke-width="2"/>
            </svg>`,
        localDinner: `
            <svg viewBox="0 0 240 150" class="story-svg" aria-hidden="true">
                <rect width="240" height="150" fill="#FBECE6"/>
                <rect x="0" y="96" width="240" height="54" fill="#D4A373" stroke="#2D221B" stroke-width="2"/>
                <ellipse cx="120" cy="108" rx="64" ry="14" fill="#FFFBF2" stroke="#2D221B" stroke-width="2.5"/>
                <path d="M72 78 C72 108 168 108 168 78 Z" fill="#C85A32" stroke="#2D221B" stroke-width="2.5"/>
                <ellipse cx="120" cy="78" rx="48" ry="11" fill="#F5CE82" stroke="#2D221B" stroke-width="2.5"/>
                <circle cx="108" cy="77" r="7" fill="#3E6B48"/>
                <circle cx="132" cy="78" r="6" fill="#C85A32"/>
                <path d="M96 54 Q92 42 100 32" fill="none" stroke="#635347" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M120 50 Q116 36 124 26" fill="none" stroke="#635347" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M144 54 Q140 42 148 32" fill="none" stroke="#635347" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="146" y1="62" x2="186" y2="48" stroke="#2D221B" stroke-width="3" stroke-linecap="round"/>
                <line x1="148" y1="68" x2="188" y2="58" stroke="#2D221B" stroke-width="3" stroke-linecap="round"/>
            </svg>`,
        checkout: `
            <svg viewBox="0 0 240 150" class="story-svg" aria-hidden="true">
                <rect width="240" height="150" fill="#FAF3E6"/>
                <rect x="0" y="92" width="240" height="58" fill="#B88762" stroke="#2D221B" stroke-width="2.5"/>
                <circle cx="80" cy="54" r="14" fill="#F4C4B4" stroke="#2D221B" stroke-width="2.5"/>
                <path d="M56 92 C56 72 104 72 104 92 Z" fill="#3E6B48" stroke="#2D221B" stroke-width="2.5"/>
                <circle cx="160" cy="50" r="20" fill="#FFFBF2" stroke="#2D221B" stroke-width="2.5"/>
                <line x1="160" y1="50" x2="160" y2="38" stroke="#C85A32" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="160" y1="50" x2="171" y2="54" stroke="#2D221B" stroke-width="2.5" stroke-linecap="round"/>
                <rect x="132" y="80" width="46" height="12" rx="4" fill="#F5CE82" stroke="#2D221B" stroke-width="2"/>
                <text x="155" y="119" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFBF2" font-family="sans-serif">17:00 OUT</text>
            </svg>`,
        returnBike: `
            <svg viewBox="0 0 240 150" class="story-svg" aria-hidden="true">
                <rect width="240" height="150" fill="#E8F2F7"/>
                <rect x="118" y="34" width="88" height="84" rx="6" fill="#FFFBF2" stroke="#2D221B" stroke-width="2.5"/>
                <rect x="136" y="24" width="52" height="18" rx="4" fill="#3E6B48" stroke="#2D221B" stroke-width="2"/>
                <text x="162" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFBF2" font-family="sans-serif">HOTEL</text>
                <rect x="134" y="54" width="22" height="20" rx="3" fill="#BEE0EC" stroke="#2D221B" stroke-width="2"/>
                <rect x="168" y="54" width="22" height="20" rx="3" fill="#BEE0EC" stroke="#2D221B" stroke-width="2"/>
                <rect x="150" y="86" width="24" height="32" fill="#D4A373" stroke="#2D221B" stroke-width="2"/>
                <rect x="0" y="118" width="240" height="32" fill="#C9BFA9" stroke="#2D221B" stroke-width="2"/>
                <circle cx="54" cy="116" r="12" fill="none" stroke="#2D221B" stroke-width="3"/>
                <circle cx="96" cy="116" r="12" fill="none" stroke="#2D221B" stroke-width="3"/>
                <path d="M54 116 L70 92 H92 L96 116" fill="none" stroke="#C85A32" stroke-width="4" stroke-linecap="round"/>
                <circle cx="90" cy="82" r="5" fill="#F5CE82" stroke="#2D221B" stroke-width="2"/>
            </svg>`,
        nightBus: `
            <svg viewBox="0 0 240 150" class="story-svg" aria-hidden="true">
                <rect width="240" height="150" fill="#2E3F54"/>
                <circle cx="48" cy="34" r="14" fill="#F5CE82"/>
                <circle cx="120" cy="24" r="2" fill="#FFFBF2"/>
                <circle cx="182" cy="32" r="2.5" fill="#FFFBF2"/>
                <path d="M0 98 Q65 68 140 94 T240 82 L240 150 L0 150 Z" fill="#2B4E35"/>
                <rect x="0" y="114" width="240" height="36" fill="#46382E" stroke="#2D221B" stroke-width="2"/>
                <rect x="52" y="52" width="136" height="64" rx="12" fill="#F5CE82" stroke="#2D221B" stroke-width="2.5"/>
                <rect x="62" y="60" width="116" height="24" rx="4" fill="#FFFBF2" stroke="#2D221B" stroke-width="2"/>
                <circle cx="80" cy="116" r="11" fill="#2D221B" stroke="#FFFBF2" stroke-width="2"/>
                <circle cx="160" cy="116" r="11" fill="#2D221B" stroke="#FFFBF2" stroke-width="2"/>
                <circle cx="184" cy="98" r="5" fill="#C85A32"/>
            </svg>`
    };

    // --- 1. COMPUTE DYNAMIC BUDGET SUMMARY (SINGLE SOURCE OF TRUTH) ---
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
                `🔗 Xem Storyboard 14 tọa độ & tải file Excel dự toán tại: https://dalat.tranphu.cyou`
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

    // --- 5. ITINERARY: STORYBOARD OVERVIEW, DETAIL MODAL, LIST VIEW & LEAFLET MAP ---
    const timelineContainer = document.getElementById('timeline-render-container');
    const daySummaryBar = document.getElementById('day-summary-bar');
    const dayTabBtns = document.querySelectorAll('.day-tab-btn');
    const viewToggleWrap = document.getElementById('itinerary-view-toggle');
    const viewToggleBtns = document.querySelectorAll('.view-toggle-btn');

    let currentDayKey = '1';
    let currentViewMode = 'storyboard'; // 'storyboard' | 'list'

    const TYPE_META = {
        transport: { label: 'Di chuyển', icon: 'fa-motorcycle' },
        food: { label: 'Ăn uống', icon: 'fa-utensils' },
        sightseeing: { label: 'Check-in / Vé', icon: 'fa-camera' },
        hotel: { label: 'Nghỉ ngơi', icon: 'fa-bed' },
        info: { label: 'Lưu ý', icon: 'fa-circle-info' }
    };

    const DAY_COLORS = {
        all: '#8F79A6',
        1: '#3E6B48',
        2: '#C85A32',
        3: '#2E7D9B'
    };

    // --- STOP DETAIL MODAL LOGIC ---
    const stopModal = document.getElementById('stop-detail-modal');
    const stopModalClose = document.getElementById('stop-modal-close');
    const stopModalMedia = document.getElementById('stop-modal-media');
    const stopModalThumbs = document.getElementById('stop-modal-thumbs');
    const stopModalBadges = document.getElementById('stop-modal-badges');
    const stopModalTitle = document.getElementById('stop-modal-title');
    const stopModalLocation = document.getElementById('stop-modal-location');
    const stopModalNotes = document.getElementById('stop-modal-notes');
    const stopModalTip = document.getElementById('stop-modal-tip');
    const stopModalMapSlot = document.getElementById('stop-modal-map-slot');
    const stopModalPrev = document.getElementById('stop-modal-prev');
    const stopModalNext = document.getElementById('stop-modal-next');

    let modalDayNum = 1;
    let modalEventIdx = 0;

    function setModalMainVisual(src, isVideo, altText, svgKey) {
        if (!stopModalMedia) return;
        if (isVideo) {
            stopModalMedia.innerHTML = `<video src="${src}" controls autoplay playsinline></video>`;
        } else if (src) {
            stopModalMedia.innerHTML = `<img src="${src}" alt="${altText}">`;
        } else if (svgKey && STORY_SVGS[svgKey]) {
            stopModalMedia.innerHTML = `<div class="stop-modal-svg-wrap">${STORY_SVGS[svgKey]}</div>`;
        } else {
            stopModalMedia.innerHTML = '';
        }
    }

    function renderStopModalContent() {
        const dayObj = dalatData.days[modalDayNum - 1];
        if (!dayObj) return;
        const evt = dayObj.events[modalEventIdx];
        if (!evt) return;

        const meta = TYPE_META[evt.type] || TYPE_META.info;

        // Visual + extra thumbnails
        if (evt.videoThumb) {
            setModalMainVisual(evt.videoThumb, true, evt.title);
        } else if (evt.thumb) {
            setModalMainVisual(evt.thumb, false, evt.title);
        } else {
            setModalMainVisual(null, false, evt.title, evt.svgScene);
        }

        if (stopModalThumbs) {
            const galleryPool = [];
            if (evt.thumb) galleryPool.push(evt.thumb);
            if (Array.isArray(evt.extraImages)) {
                evt.extraImages.forEach(img => galleryPool.push(img));
            }
            if (galleryPool.length > 1) {
                stopModalThumbs.style.display = 'flex';
                stopModalThumbs.innerHTML = galleryPool.map((imgUrl, idx) => `
                    <button type="button" class="stop-thumb-btn ${idx === 0 ? 'active' : ''}" data-thumb-src="${imgUrl}" aria-label="Xem ảnh ${idx + 1}">
                        <img src="${imgUrl}" alt="${evt.shortTitle} ${idx + 1}">
                    </button>
                `).join('');
                stopModalThumbs.querySelectorAll('.stop-thumb-btn').forEach(btn => {
                    btn.addEventListener('click', () => {
                        stopModalThumbs.querySelectorAll('.stop-thumb-btn').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        setModalMainVisual(btn.getAttribute('data-thumb-src'), false, evt.title);
                    });
                });
            } else {
                stopModalThumbs.style.display = 'none';
                stopModalThumbs.innerHTML = '';
            }
        }

        if (stopModalBadges) {
            const costBadge = evt.cost
                ? `<span class="node-cost-pill"><i class="fa-solid fa-coins"></i> ${formatVnd(evt.cost)}</span>`
                : '';
            stopModalBadges.innerHTML = `
                <span class="node-time"><i class="fa-regular fa-clock"></i> ${evt.time}</span>
                <span class="stop-step-pill">Ngày ${modalDayNum} • Chặng ${modalEventIdx + 1}/${dayObj.events.length}</span>
                <span class="node-tag tag-${evt.type || 'info'}"><i class="fa-solid ${meta.icon}"></i> ${meta.label}</span>
                ${costBadge}
            `;
        }

        if (stopModalTitle) stopModalTitle.textContent = evt.title;
        if (stopModalLocation) stopModalLocation.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${evt.location}`;
        if (stopModalNotes) stopModalNotes.textContent = evt.notes;

        if (stopModalTip) {
            if (evt.tip) {
                stopModalTip.style.display = 'flex';
                stopModalTip.innerHTML = `<i class="fa-solid fa-lightbulb"></i> <span>${evt.tip}</span>`;
            } else {
                stopModalTip.style.display = 'none';
                stopModalTip.innerHTML = '';
            }
        }

        if (stopModalMapSlot) {
            const mapHref = getPlaceMapHref(evt);
            stopModalMapSlot.innerHTML = mapHref
                ? `<a href="${mapHref}" target="_blank" rel="noopener" class="btn-postcard btn-honey btn-sm"><i class="fa-solid fa-diamond-turn-right"></i> Chỉ Đường Google Maps</a>`
                : '';
        }

        if (stopModalPrev) stopModalPrev.disabled = modalEventIdx === 0;
        if (stopModalNext) stopModalNext.disabled = modalEventIdx === dayObj.events.length - 1;
    }

    function openStopModal(dayNum, eventIdx) {
        if (!stopModal) return;
        modalDayNum = dayNum;
        modalEventIdx = eventIdx;
        renderStopModalContent();
        stopModal.classList.add('active');
        stopModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeStopModal() {
        if (!stopModal) return;
        stopModal.classList.remove('active');
        stopModal.setAttribute('aria-hidden', 'true');
        if (stopModalMedia) stopModalMedia.innerHTML = '';
        document.body.style.overflow = '';
    }

    if (stopModalClose) stopModalClose.addEventListener('click', closeStopModal);
    if (stopModal) {
        stopModal.addEventListener('click', (e) => {
            if (e.target === stopModal) closeStopModal();
        });
    }
    if (stopModalPrev) {
        stopModalPrev.addEventListener('click', () => {
            if (modalEventIdx > 0) {
                modalEventIdx -= 1;
                renderStopModalContent();
            }
        });
    }
    if (stopModalNext) {
        stopModalNext.addEventListener('click', () => {
            const dayObj = dalatData.days[modalDayNum - 1];
            if (dayObj && modalEventIdx < dayObj.events.length - 1) {
                modalEventIdx += 1;
                renderStopModalContent();
            }
        });
    }

    // --- LEAFLET INTERACTIVE MAP ---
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

        const daysToDraw = dayFilter === 'all' ? [1, 2, 3] : [Number(dayFilter)];
        const hotel = places.find(p => p.id === 'an-mai');

        daysToDraw.forEach(dNum => {
            const dayStops = places.filter(p => p.day === dNum);
            if (!dayStops.length) return;
            const coords = hotel
                ? [[hotel.lat, hotel.lng], ...dayStops.map(p => [p.lat, p.lng]), [hotel.lat, hotel.lng]]
                : dayStops.map(p => [p.lat, p.lng]);

            L.polyline(coords, {
                color: DAY_COLORS[dNum] || '#3E6B48',
                weight: 3.5,
                opacity: 0.8,
                dashArray: '8, 7'
            }).addTo(mapLayerGroup);
        });

        const bounds = [];
        filteredPlaces.forEach(place => {
            const color = DAY_COLORS[place.day] || '#8F79A6';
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

        const listEl = document.getElementById('map-places-list');
        if (listEl) {
            listEl.innerHTML = filteredPlaces.map(place => {
                const color = DAY_COLORS[place.day] || '#8F79A6';
                const dayLabel = place.day === 'all' ? 'Cả 3 ngày' : `Ngày ${place.day}`;
                const mapHref = getPlaceMapHref(place);
                return `
                    <div class="map-place-card postcard-box" data-place-id="${place.id}">
                        <div class="map-place-pin" style="background:${color};">${place.order}</div>
                        <div class="map-place-info">
                            <div class="map-place-meta">
                                <span class="map-place-day">${dayLabel}</span>
                                <span class="map-place-cat">• ${place.category}</span>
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
                <div class="map-frame postcard-box">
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

    // --- STORYBOARD OVERVIEW RENDERER (Inspired by day1.png) ---
    function renderDayStoryboard(dayNum) {
        const dayData = dalatData.days[dayNum - 1];
        if (!dayData) return;

        const cardsHtml = dayData.events.map((evt, idx) => {
            const meta = TYPE_META[evt.type] || TYPE_META.info;
            let mediaInner = '';
            if (evt.thumb) {
                mediaInner = `<img src="${evt.thumb}" alt="${evt.shortTitle}" loading="lazy">`;
            } else if (evt.videoThumb) {
                mediaInner = `
                    <video src="${evt.videoThumb}" muted playsinline preload="metadata"></video>
                    <span class="story-video-tag"><i class="fa-solid fa-play"></i></span>
                `;
            } else if (evt.svgScene && STORY_SVGS[evt.svgScene]) {
                mediaInner = STORY_SVGS[evt.svgScene];
            }

            const costBadge = evt.cost
                ? `<span class="story-cost-chip">${Math.round(evt.cost / 1000)}k</span>`
                : `<span class="story-step-num">#${idx + 1}</span>`;

            const tipIcon = evt.tip
                ? `<span class="story-tip-dot" title="Có lưu ý thực tế"><i class="fa-solid fa-triangle-exclamation"></i></span>`
                : '';

            return `
                <article class="story-card type-${evt.type || 'info'}" data-day="${dayNum}" data-idx="${idx}" tabindex="0" role="button" aria-label="Xem chi tiết ${evt.shortTitle}">
                    <div class="story-time-pill">
                        <span>${evt.time}</span>
                        <i class="fa-solid ${meta.icon}"></i>
                    </div>
                    <h4 class="story-card-title">${evt.shortTitle}</h4>
                    <div class="story-media-box">${mediaInner}</div>
                    <p class="story-card-desc">${evt.shortDesc}</p>
                    <div class="story-card-foot">
                        <div class="story-foot-left">${costBadge}${tipIcon}</div>
                        <span class="story-detail-cue">Chi tiết <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
                    </div>
                    <span class="story-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
                </article>
            `;
        }).join('');

        timelineContainer.innerHTML = `
            <div class="storyboard-board">
                <svg class="storyboard-backdrop-hills" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0,180 Q240,90 520,160 T1000,130 T1200,170 L1200,260 L0,260 Z" fill="#C7DBBD" opacity="0.55"></path>
                    <path d="M0,210 Q320,135 660,195 T1200,175 L1200,260 L0,260 Z" fill="#9BBF92" opacity="0.7"></path>
                </svg>

                <div class="storyboard-ribbon-wrap">
                    <div class="storyboard-ribbon">
                        <span>• ${dayData.ribbonTitle} •</span>
                    </div>
                    <p class="storyboard-hint"><i class="fa-solid fa-hand-pointer"></i> Bấm vào bất kỳ ô nào để xem ảnh lớn, lưu ý thực tế &amp; mở Google Maps</p>
                </div>

                <div class="storyboard-grid">
                    ${cardsHtml}
                </div>

                <div class="storyboard-footer-note">
                    ${dayData.footerNote}
                </div>
            </div>
        `;

        timelineContainer.querySelectorAll('.story-card').forEach(card => {
            const triggerOpen = () => {
                const d = Number(card.getAttribute('data-day'));
                const i = Number(card.getAttribute('data-idx'));
                openStopModal(d, i);
            };
            card.addEventListener('click', triggerOpen);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerOpen();
                }
            });
        });
    }

    // --- LIST VIEW RENDERER ---
    function renderDayList(dayNum) {
        const dayData = dalatData.days[dayNum - 1];
        if (!dayData) return;

        let html = `<div class="day-timeline-wrapper">`;
        dayData.events.forEach((evt, idx) => {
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
                    <div class="timeline-card postcard-box">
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
                        <div class="list-card-actions">
                            ${mapBtnHTML}
                            <button type="button" class="btn-map-link btn-open-modal-inline" data-day="${dayNum}" data-idx="${idx}">
                                <i class="fa-regular fa-image"></i> Xem Bưu Thiếp Chặng
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        html += `</div>`;
        timelineContainer.innerHTML = html;

        timelineContainer.querySelectorAll('.btn-open-modal-inline').forEach(btn => {
            btn.addEventListener('click', () => {
                openStopModal(Number(btn.getAttribute('data-day')), Number(btn.getAttribute('data-idx')));
            });
        });
    }

    function renderDayView(dayKey) {
        if (!timelineContainer || !dalatData) return;
        currentDayKey = String(dayKey);

        if (currentDayKey === 'maps') {
            if (viewToggleWrap) viewToggleWrap.style.display = 'none';
            timelineContainer.classList.remove('wide-list');
            renderInteractiveMap();
            return;
        }

        if (viewToggleWrap) viewToggleWrap.style.display = 'inline-flex';
        destroyMapIfNeeded();

        const dayNum = parseInt(currentDayKey, 10);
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

        if (currentViewMode === 'storyboard') {
            renderDayStoryboard(dayNum);
        } else {
            renderDayList(dayNum);
        }
    }

    function selectItineraryTab(dayKey) {
        dayTabBtns.forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-day') === String(dayKey));
        });
        renderDayView(dayKey);
    }

    dayTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            selectItineraryTab(btn.getAttribute('data-day'));
        });
    });

    viewToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentViewMode = btn.getAttribute('data-view');
            viewToggleBtns.forEach(b => b.classList.toggle('active', b === btn));
            renderDayView(currentDayKey);
        });
    });

    const heroOpenMapBtn = document.getElementById('hero-open-map-btn');
    if (heroOpenMapBtn) {
        heroOpenMapBtn.addEventListener('click', () => selectItineraryTab('maps'));
    }

    document.querySelectorAll('[data-open-map="true"]').forEach(el => {
        el.addEventListener('click', () => selectItineraryTab('maps'));
    });

    renderDayView(1);

    // --- 6. REAL-LIFE TIPS RENDERER ---
    const tipsGrid = document.getElementById('tips-grid');
    if (tipsGrid && dalatData.tips) {
        tipsGrid.innerHTML = dalatData.tips.map(t => `
            <article class="tip-card postcard-box">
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
                    <td><span class="day-chip">${exp.day}</span></td>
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

    // Global keyboard handler (scoped safely between Lightbox & Stop Modal)
    document.addEventListener('keydown', (e) => {
        if (lightboxModal && lightboxModal.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') stepLightbox(-1);
            if (e.key === 'ArrowRight') stepLightbox(1);
            return;
        }
        if (stopModal && stopModal.classList.contains('active')) {
            if (e.key === 'Escape') closeStopModal();
            if (e.key === 'ArrowLeft' && modalEventIdx > 0) {
                modalEventIdx -= 1;
                renderStopModalContent();
            }
            if (e.key === 'ArrowRight') {
                const dayObj = dalatData.days[modalDayNum - 1];
                if (dayObj && modalEventIdx < dayObj.events.length - 1) {
                    modalEventIdx += 1;
                    renderStopModalContent();
                }
            }
        }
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
