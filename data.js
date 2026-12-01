// DATA SYSTEM - PHÚ TRẦN TRAVEL JOURNEYS (SINGLE SOURCE OF TRUTH)
const MAPS_0598_EXACT =
    'https://www.google.com/maps/place/0598/@11.9499627,108.4894432,626m/data=!3m1!1e3!4m16!1m9!3m8!1s0x317113f5c1822c69:0x1946e0cca1a79d5f!2s0598!8m2!3d11.9499627!4d108.4920181!9m1!1b1!16s%2Fg%2F11xm_m69yn!3m5!1s0x317113f5c1822c69:0x1946e0cca1a79d5f!2s0598!8m2!3d11.9499627!4d108.4920181!9m1!1b1!16s%2Fg%2F11xm_m69yn!5m1!1e1';

const travelData = {
    destinations: [
        {
            id: 'dalat',
            name: 'Đà Lạt',
            subTitle: 'Nhật Ký Thực Tế 3N2Đ',
            dates: '26/07 - 28/07/2026',
            active: true,
            coverImage: 'images/thap-vinaphone-photobook.jpg',
            badge: 'Hành Trình Thực Tế'
        },
        {
            id: 'phanthiet',
            name: 'Phan Thiết',
            subTitle: 'Biển Cát Trắng & Nắng Vàng',
            dates: 'Sắp ra mắt',
            active: false,
            comingSoon: true
        },
        {
            id: 'mangden',
            name: 'Măng Đen',
            subTitle: 'Nàng Thơ Tây Nguyên',
            dates: 'Sắp ra mắt',
            active: false,
            comingSoon: true
        },
        {
            id: 'phuochai',
            name: 'Phước Hải',
            subTitle: 'Làng Chài & Biển Vắng',
            dates: 'Sắp ra mắt',
            active: false,
            comingSoon: true
        }
    ],

    dalat: {
        title: 'Hành Trình Đà Lạt 3 Ngày 2 Đêm Thực Tế',
        dates: '26/07 - 28/07/2026',
        peopleCount: 2,
        distance: '~150 km',
        hotel: 'An Mai Boutique (11A Lữ Gia, P.9)',
        hotelFull: 'An Mai Boutique Đà Lạt (11A Lữ Gia, P.9 — ở thêm đến 17h ngày 3)',
        transport: 'Hãng xe Đà Lạt Ơi (trung chuyển miễn phí 2 chiều tận homestay)',
        routeLabel: 'Aeon Bình Dương ⇄ Đà Lạt',
        excelUrl: 'assets/Da-Lat-3N2D-Thuc-Te-2026.xlsx',

        days: [
            {
                dayNumber: 1,
                ribbonTitle: 'DAY 1: KHÁM PHÁ ĐÀ LẠT',
                dayTitle: 'NGÀY 1 - CHỦ NHẬT (26/07/2026)',
                summary: 'Bánh Căn Lệ • Pink Valley (Đạp Vịt & Mắc Mưa) • Tiệm Mì Yên • BBQ Hoàng Hôn Xóm Lèo',
                footerNote: 'MỘT NGÀY ĐẦU ĐẦY NẮNG, CƠN MƯA BẤT CHỢT & HOÀNG HÔN XÓM LÈO!',
                events: [
                    {
                        time: '06:00',
                        shortTitle: 'Bến Xe Đà Lạt',
                        shortDesc: 'Xuống xe giường nằm từ Aeon Bình Dương',
                        svgScene: 'busArrive',
                        title: 'Tới bến xe Liên Tỉnh Đà Lạt',
                        location: 'Bến xe Liên Tỉnh Đà Lạt',
                        notes: 'Đi xe giường nằm Đà Lạt Ơi từ Aeon Bình Dương (tới bến xe khoảng 6:00 sáng).',
                        mapQuery: 'Bến xe Liên Tỉnh Đà Lạt',
                        type: 'transport'
                    },
                    {
                        time: '06:30',
                        shortTitle: 'Trung Chuyển KS',
                        shortDesc: 'Xe trung chuyển miễn phí về Lữ Gia',
                        svgScene: 'shuttle',
                        title: 'Xe trung chuyển về thẳng khách sạn',
                        location: 'Bến xe ➔ An Mai Boutique (11A Lữ Gia, P.9)',
                        notes: 'Xe trung chuyển miễn phí của hãng xe Đà Lạt Ơi đưa về tận nơi (~3km).',
                        mapQuery: 'An Mai Boutique Đà Lạt 11A Lữ Gia',
                        type: 'transport'
                    },
                    {
                        time: '07:00',
                        shortTitle: 'An Mai Boutique',
                        shortDesc: 'Gửi đồ, chuẩn bị & nhận xe máy thuê',
                        thumb: 'images/an-mai-boutique.jpg',
                        title: 'Gửi đồ, chuẩn bị & nhận xe máy tại KS',
                        location: 'An Mai Boutique Đà Lạt (11A Lữ Gia, P.9)',
                        notes: 'Nhận xe máy thuê ngay tại khách sạn (120k/ngày) để chủ động lịch trình.',
                        mapQuery: 'An Mai Boutique Đà Lạt 11A Lữ Gia',
                        type: 'hotel'
                    },
                    {
                        time: '08:00',
                        shortTitle: 'Bánh Căn Lệ',
                        shortDesc: 'Ăn sáng bánh căn nóng hổi hẻm Yersin',
                        videoThumb: 'images/banh-can-le.mp4',
                        title: 'Ăn sáng bánh căn nóng hổi',
                        location: 'Bánh căn Lệ (Hẻm 27 Yersin, P.10)',
                        notes: 'Cách khách sạn ~2.3km. Đã kiểm chứng thực tế ngon, nóng giòn hợp tiết trời lạnh sáng sớm.',
                        cost: 100000,
                        mapQuery: 'Bánh căn Lệ 27 Yersin Đà Lạt',
                        type: 'food'
                    },
                    {
                        time: '09:00 - 11:30',
                        shortTitle: 'Pink Valley',
                        shortDesc: 'Check-in thung lũng, đạp vịt & gặp mưa',
                        thumb: 'images/pink-valley-1.jpg',
                        extraImages: ['images/pink-valley-dap-vit.jpg', 'images/mac-mua-pink-valley.jpg', 'images/pink-valley-2.jpg'],
                        title: 'Tham quan, check-in & chơi đạp vịt',
                        location: 'Pink Valley (Thung Lũng Hồng, Vạn Thành)',
                        notes: 'Cách KS ~11km. Vé 120k/người đã bao gồm 1 phần nước và chơi đạp vịt miễn phí.',
                        tip: 'Kinh nghiệm thực tế: Trưa rời Pink Valley rất dễ gặp mưa bất chợt — luôn mang áo mưa trong cốp xe!',
                        cost: 240000,
                        mapQuery: 'Pink Valley Thung Lũng Hồng Đà Lạt',
                        type: 'sightseeing'
                    },
                    {
                        time: '12:00 - 13:30',
                        shortTitle: 'Tiệm Mì Yên',
                        shortDesc: 'Ăn trưa mì bò hầm thảo mộc ấm bụng',
                        thumb: 'images/tiem-mi-yen.jpg',
                        title: 'Ăn trưa mì bò hầm thảo mộc',
                        location: 'Tiệm mì Yên Đà Lạt (Đường Ngô Thì Nhậm, P.4)',
                        notes: 'Tiện đường từ Pink Valley quay về trung tâm. Tô mì nóng hổi đậm vị thảo mộc (~120k/người gồm nước).',
                        cost: 240000,
                        mapQuery: 'Tiệm mì Yên Đà Lạt',
                        type: 'food'
                    },
                    {
                        time: '14:00 - 16:00',
                        shortTitle: 'Nhận Phòng & Nghỉ',
                        shortDesc: 'Check-in, hong khô đồ & nghỉ ngơi',
                        svgScene: 'restRoom',
                        title: 'Nhận phòng, tắm rửa & nghỉ ngơi',
                        location: 'An Mai Boutique Đà Lạt',
                        notes: 'Check-in phòng, hong khô đồ sau cơn mưa và nghỉ ngơi chuẩn bị đi ăn tối.',
                        type: 'hotel'
                    },
                    {
                        time: '16:15 - 16:45',
                        shortTitle: 'Dốc Xóm Lèo',
                        shortDesc: 'Di chuyển cung dốc gắt lên Xóm Lèo',
                        thumb: 'images/doc-xom-leo-1.jpg',
                        extraImages: ['images/doc-xom-leo-2.jpg'],
                        title: 'Di chuyển đến Xóm Lèo săn hoàng hôn',
                        location: 'Đường Huỳnh Tấn Phát, P.11',
                        notes: 'Cách KS ~7km (~15-20 phút đi xe máy).',
                        tip: 'Lưu ý an toàn: Đoạn dốc gần khu Xóm Lèo khá gắt, nên đi xe ga khỏe, kiểm tra phanh kỹ và chạy chậm.',
                        mapQuery: 'Tiệm nướng Xóm Lèo Đà Lạt',
                        type: 'transport'
                    },
                    {
                        time: '17:00 - 19:45',
                        shortTitle: 'Nướng Xóm Lèo',
                        shortDesc: 'BBQ ngắm hoàng hôn & thung lũng đèn',
                        thumb: 'images/tiem-nuong-xom-leo-1.jpg',
                        extraImages: ['images/xom-leo-view.jpg', 'images/tiem-nuong-xom-leo-2.jpg'],
                        title: 'Ăn tối BBQ, ngắm hoàng hôn & thung lũng đèn',
                        location: 'Tiệm nướng Xóm Lèo',
                        notes: 'Thưởng thức đồ nướng ấm nóng và ngắm thung lũng nhà lồng lên đèn cực chill (~300k/người).',
                        cost: 600000,
                        mapQuery: 'Tiệm nướng Xóm Lèo Đà Lạt',
                        type: 'food'
                    },
                    {
                        time: '20:30',
                        shortTitle: 'Về KS Nghỉ Ngơi',
                        shortDesc: 'Chạy chậm về phòng giữ sức ngày 2',
                        svgScene: 'nightRest',
                        title: 'Về khách sạn nghỉ ngơi',
                        location: 'An Mai Boutique Đà Lạt',
                        notes: 'Từ Xóm Lèo về lại KS ~6.5km, giữ sức cho sáng hôm sau đi Cầu Đất.',
                        type: 'hotel'
                    }
                ]
            },
            {
                dayNumber: 2,
                ribbonTitle: 'DAY 2: CẦU ĐẤT & PHỐ ĐÊM',
                dayTitle: 'NGÀY 2 - THỨ HAI (27/07/2026)',
                summary: 'Euro Garden Cầu Đất • Tiệm Cơm Hồi Nớ • Chênh Vênh Coffee • Tháp Vinaphone • Quà Anh Đào',
                footerNote: 'TỪ VƯỜN HOA CẦU ĐẤT ĐẾN PHỐ ĐÊM LUNG LINH ÁNH ĐÈN!',
                events: [
                    {
                        time: '06:30 - 07:15',
                        shortTitle: 'Đường Cầu Đất',
                        shortDesc: 'Đi QL20 lúc 6h30, bỏ săn mây 4h sáng',
                        svgScene: 'mountainRide',
                        title: 'Di chuyển đi Cầu Đất (QL20)',
                        location: 'Đồi chè Cầu Đất, Xuân Trường',
                        notes: 'Cách KS ~24km (~45 phút đi xe máy).',
                        tip: 'Thực tế: Không cần dậy từ 4:00 sáng săn mây tuabin, chỉ cần đi lúc 6h30 thẳng tới Euro Garden để giữ sức cho cả ngày.',
                        mapQuery: 'Euro Garden Cầu Đất Đà Lạt',
                        type: 'transport'
                    },
                    {
                        time: '07:15 - 09:15',
                        shortTitle: 'Euro Garden',
                        shortDesc: 'Vườn hoa kiểu Âu tại Cầu Đất Farm',
                        thumb: 'images/euro-garden-1.jpg',
                        extraImages: ['images/euro-garden-2.jpg', 'images/euro-garden-3.jpg'],
                        title: 'Check-in vườn hoa phong cách Châu Âu',
                        location: 'Euro Garden (Cầu Đất Farm)',
                        notes: 'Vé 80k/người. Không gian vườn hoa, tàu hỏa & đồi chè thoáng đãng, ít chen chúc vào buổi sáng.',
                        cost: 160000,
                        mapQuery: 'Euro Garden Cầu Đất Đà Lạt',
                        type: 'sightseeing'
                    },
                    {
                        time: '09:15 - 10:00',
                        shortTitle: 'Về Trung Tâm',
                        shortDesc: 'Chạy QL20 24km quay lại thành phố',
                        svgScene: 'shuttle',
                        title: 'Di chuyển theo QL20 về lại trung tâm',
                        location: 'QL20 ➔ An Mai Boutique',
                        notes: 'Quãng đường ~24km quay lại trung tâm thành phố (~40-45 phút).',
                        type: 'transport'
                    },
                    {
                        time: '10:00 - 11:45',
                        shortTitle: 'Nghỉ Ngơi Tại KS',
                        shortDesc: 'Tắm rửa & hồi sức sau cung đường dài',
                        svgScene: 'restRoom',
                        title: 'Về khách sạn tắm rửa, nghỉ ngơi',
                        location: 'An Mai Boutique Đà Lạt',
                        notes: 'Nghỉ ngơi phục hồi sức sau cung đường dài buổi sáng.',
                        type: 'hotel'
                    },
                    {
                        time: '12:00 - 13:15',
                        shortTitle: 'Tiệm Cơm Hồi Nớ',
                        shortDesc: 'Cơm nhà 5 món thay Bún bò O Cúc',
                        thumb: 'images/tiem-com-hoi-no.jpg',
                        title: 'Ăn trưa cơm phần gia đình ấm cúng',
                        location: 'Tiệm cơm Hồi Nớ (3B/4 Trần Hưng Đạo, P.10)',
                        notes: 'Cơm nhà 5 món đổi thực đơn mỗi ngày (~55k/phần + món/nước thêm, ước tính ~140k/2 người).',
                        tip: 'Thay thế Bún bò Huế O Cúc trong lịch mẫu; quán thường đông lúc 12h nên tranh thủ đi sớm chút.',
                        cost: 140000,
                        mapQuery: 'Tiệm cơm Hồi Nớ 3B/4 Trần Hưng Đạo Đà Lạt',
                        type: 'food'
                    },
                    {
                        time: '13:30 - 14:30',
                        shortTitle: 'Nghỉ Trưa Nhẹ',
                        shortDesc: 'Thư giãn chuẩn bị đi cafe đồi chiều',
                        svgScene: 'restRoom',
                        title: 'Về khách sạn nghỉ trưa nhẹ',
                        location: 'An Mai Boutique Đà Lạt',
                        notes: 'Thư giãn trước khi chạy lên khu vực đồi P.12 uống cafe chiều.',
                        type: 'hotel'
                    },
                    {
                        time: '14:30 - 18:00',
                        shortTitle: 'Chênh Vênh Coffee',
                        shortDesc: 'Uống cafe & ngắm hoàng hôn thung lũng',
                        thumb: 'images/chenh-venh-1.jpg',
                        extraImages: ['images/chenh-venh-2.jpg', 'images/chenh-venh-3.jpg'],
                        title: 'Cafe thư giãn & ngắm hoàng hôn thung lũng',
                        location: 'Chênh Vênh Coffee & Chill (Huỳnh Tấn Phát, P.12)',
                        notes: 'Cách KS ~7km. Không gian mở ngồi chill cực đã khi thành phố dần lên đèn (~60k/người).',
                        cost: 120000,
                        mapQuery: 'Chênh Vênh Coffee Đà Lạt',
                        type: 'sightseeing'
                    },
                    {
                        time: '18:30 - 19:30',
                        shortTitle: 'Cơm Tối Trung Tâm',
                        shortDesc: 'Ăn tối bình dân trước khi dạo phố đêm',
                        svgScene: 'localDinner',
                        title: 'Ăn tối bình dân khu trung tâm',
                        location: 'Quán ăn trung tâm Đà Lạt',
                        notes: 'Ăn tối nhẹ nhàng (~50k/người) để lấy sức dạo phố tối.',
                        cost: 100000,
                        type: 'food'
                    },
                    {
                        time: '19:30 - 20:15',
                        shortTitle: 'Tháp Vinaphone',
                        shortDesc: 'Chụp Photobook 2 ảnh buổi tối (140k)',
                        thumb: 'images/thap-vinaphone-photobook.jpg',
                        extraImages: ['images/thap-vinaphone-dem.jpg'],
                        title: 'Chụp ảnh Photobook buổi tối tại Tháp Vinaphone',
                        location: 'Tháp Vinaphone Đà Lạt (Số 8 Trần Phú, P.3)',
                        notes: 'Gần Nhà thờ Con Gà. Chụp dịch vụ Photobook 2 ảnh hết 140k (70k/ảnh), tháp lên đèn rất lung linh.',
                        tip: 'Tháp thường sáng đèn đẹp nhất từ 18h30 - 22h00 các tối cuối tuần hoặc dịp lễ.',
                        cost: 140000,
                        mapQuery: 'Tháp Vinaphone Đà Lạt 8 Trần Phú',
                        type: 'sightseeing'
                    },
                    {
                        time: '20:15 - 21:15',
                        shortTitle: 'Chợ Đêm & Anh Đào',
                        shortDesc: 'Dạo chợ & mua quà Đặc Sản Anh Đào',
                        thumb: 'images/cho-da-lat.jpg',
                        title: 'Dạo Chợ đêm & mua quà lưu niệm Anh Đào',
                        location: 'Đặc Sản Anh Đào (16 Nguyễn Thị Minh Khai, Chợ Đà Lạt)',
                        notes: 'Mua đặc sản rau củ sấy giòn, mứt làm quà (ĐT: 0775 227 777). Chi phí tùy chọn ước tính ~200k.',
                        tip: 'Kinh nghiệm thực tế: Chỉ dạo chợ & mua quà, không ăn vặt trong chợ đêm để tránh đông đúc.',
                        cost: 200000,
                        mapQuery: 'Đặc Sản Anh Đào 16 Nguyễn Thị Minh Khai Đà Lạt',
                        type: 'sightseeing'
                    },
                    {
                        time: '21:30 - 22:15',
                        shortTitle: 'Ăn Khuya P.9',
                        shortDesc: 'Bánh tráng nướng & sữa đậu nành gần KS',
                        thumb: 'images/banh-trang-nuong-homestay.jpg',
                        title: 'Ăn khuya gần homestay rồi về nghỉ ngơi',
                        location: 'Vỉa hè gần An Mai Boutique (P.9)',
                        notes: 'Thưởng thức bánh tráng nướng & sữa đậu nành nóng ngay gần homestay (~70k ước tính), vừa ngon vừa đỡ chen chúc.',
                        cost: 70000,
                        mapQuery: '11A Lữ Gia Phường 9 Đà Lạt',
                        type: 'food'
                    }
                ]
            },
            {
                dayNumber: 3,
                ribbonTitle: 'DAY 3: THONG THẢ & TẠM BIỆT',
                dayTitle: 'NGÀY 3 - THỨ BA (28/07/2026)',
                summary: 'Phở Atiso (Atispho) • Nghỉ Phòng Đến 17h • Ăn Vặt Quán 0598 • Hồ Xuân Hương • Xe Trung Chuyển 21h',
                footerNote: 'THONG THẢ PHỞ ATISO, ĂN VẶT 0598 & HẸN GẶP LẠI ĐÀ LẠT!',
                events: [
                    {
                        time: '08:00 - 09:30',
                        shortTitle: 'Ngủ Nướng Sáng',
                        shortDesc: 'Thong thả ngủ bù vì ở phòng đến chiều',
                        svgScene: 'restRoom',
                        title: 'Ngủ nướng & chuẩn bị thong thả buổi sáng',
                        location: 'An Mai Boutique Đà Lạt',
                        notes: 'Ngủ bù thoải mái sáng ngày cuối vì đã chủ động thuê ở thêm đến chiều.',
                        type: 'hotel'
                    },
                    {
                        time: '09:30 - 10:45',
                        shortTitle: 'Phở Atiso Atispho',
                        shortDesc: 'Sợi phở hồng atiso thanh ngọt (~60k/tô)',
                        thumb: 'images/pho-atiso-atispho.jpg',
                        title: 'Ăn sáng muộn Phở Atiso thanh ngọt',
                        location: 'Atispho - Phở Atiso chính gốc (Lô H19-H20 Phạm Hồng Thái, P.10)',
                        notes: 'Sợi phở hồng làm từ atiso, nước dùng ninh ngọt thanh kèm thân atiso hầm (~60k/tô, tổng 120k/2 người; giá quán 59k-75k/tô).',
                        cost: 120000,
                        mapQuery: 'Atispho Phở Atiso Phạm Hồng Thái Đà Lạt',
                        type: 'food'
                    },
                    {
                        time: '11:00 - 16:45',
                        shortTitle: 'Nghỉ Đến 17h00',
                        shortDesc: 'Bỏ Miền Du Mục để nghỉ ngơi & dọn đồ',
                        thumb: 'images/an-mai-boutique.jpg',
                        title: 'Nghỉ ngơi, tắm rửa & thu dọn hành lý tại phòng',
                        location: 'An Mai Boutique Đà Lạt',
                        notes: 'Không đi thêm điểm xa vào buổi chiều để dưỡng sức trước chuyến xe giường nằm đêm.',
                        tip: 'Bí quyết đi xe đêm không mệt: Bỏ Miền Du Mục Cafe và book trả phòng muộn đến 17h (+300k) để nghỉ trưa trọn vẹn.',
                        type: 'hotel'
                    },
                    {
                        time: '17:00',
                        shortTitle: 'Trả Phòng Muộn',
                        shortDesc: 'Phụ thu +300k & gửi hành lý ở lễ tân',
                        svgScene: 'checkout',
                        title: 'Trả phòng muộn & gửi hành lý tại lễ tân',
                        location: 'An Mai Boutique Đà Lạt',
                        notes: 'Thanh toán phụ thu trả phòng muộn 17h (+300k) và gửi gọn vali tại quầy lễ tân.',
                        cost: 300000,
                        type: 'hotel'
                    },
                    {
                        time: '17:15 - 18:30',
                        shortTitle: 'Ăn Vặt Quán 0598',
                        shortDesc: 'Gà sốt cay, bánh tráng trộn hướng Trại Mát',
                        thumb: 'images/quan-an-vat-0598.jpg',
                        title: 'Ăn vặt chiều tại Quán 0598',
                        location: 'Quán ăn vặt 0598 (Khu vực hướng Trại Mát)',
                        notes: 'Gà rán sốt cay, bánh tráng trộn, xiên chiên đa dạng & ngon miệng (ước tính ~120k cho 3 phần).',
                        mapUrl: MAPS_0598_EXACT,
                        cost: 120000,
                        type: 'food'
                    },
                    {
                        time: '18:45 - 20:00',
                        shortTitle: 'Hồ Xuân Hương',
                        shortDesc: 'Dạo tối ven hồ & chụp 1 ảnh Photobook',
                        videoThumb: 'images/photobook-ho-xuan-huong.mp4',
                        title: 'Dạo mát buổi tối & chụp Photobook Hồ Xuân Hương',
                        location: 'Ven Hồ Xuân Hương, trung tâm Đà Lạt',
                        notes: 'Đi dạo hóng gió buổi tối cuối cùng và chụp Photobook kỷ niệm 1 ảnh hết 70k.',
                        cost: 70000,
                        mapQuery: 'Hồ Xuân Hương Đà Lạt',
                        type: 'sightseeing'
                    },
                    {
                        time: '20:15 - 20:45',
                        shortTitle: 'Trả Xe Máy Tại KS',
                        shortDesc: 'Về homestay trả xe & lấy hành lý chờ đón',
                        svgScene: 'returnBike',
                        title: 'Về homestay trả xe máy & chờ xe đón',
                        location: 'An Mai Boutique Đà Lạt',
                        notes: 'Trả xe máy tại khách sạn, nhận lại hành lý ngồi chờ xe trung chuyển.',
                        type: 'transport'
                    },
                    {
                        time: '21:00',
                        shortTitle: 'Trung Chuyển 21h',
                        shortDesc: 'Xe Đà Lạt Ơi đón tận homestay miễn phí',
                        svgScene: 'shuttle',
                        title: 'Xe trung chuyển đón tận homestay ra bến xe',
                        location: 'An Mai Boutique ➔ Bến xe Liên Tỉnh',
                        notes: 'Xe trung chuyển của hãng Đà Lạt Ơi đón tận cửa lúc 21h00.',
                        tip: 'Tiết kiệm chi phí: Miễn phí hoàn toàn nhờ xe trung chuyển hãng — không tốn 100k tiền taxi như lịch mẫu!',
                        mapQuery: 'Bến xe Liên Tỉnh Đà Lạt',
                        type: 'transport'
                    },
                    {
                        time: '22:02',
                        shortTitle: 'Về Bình Dương',
                        shortDesc: 'Lên xe giường nằm, kết thúc chuyến 3N2Đ',
                        svgScene: 'nightBus',
                        title: 'Lên xe giường nằm khởi hành về Bình Dương',
                        location: 'Bến xe Liên Tỉnh ➔ Aeon Bình Dương',
                        notes: 'Khởi hành chuyến xe đêm về lại Bình Dương. Kết thúc hành trình 3N2Đ trọn vẹn!',
                        type: 'transport'
                    }
                ]
            }
        ],

        places: [
            {
                id: 'an-mai',
                order: '★',
                day: 'all',
                name: 'An Mai Boutique Đà Lạt',
                category: 'Lưu trú & Thuê xe',
                address: '11A Lữ Gia, Phường 9, TP. Đà Lạt',
                lat: 11.9542,
                lng: 108.4526,
                costText: '1.100.000 đ (2 đêm) + 300.000 đ (trả muộn 17h)',
                review: 'Chỗ ở sạch sẽ, có cho thuê xe máy tại chỗ (120k/ngày) và xe trung chuyển đón/trả tận nơi.',
                mapQuery: 'An Mai Boutique Đà Lạt 11A Lữ Gia',
                image: 'images/an-mai-boutique.jpg'
            },
            {
                id: 'banh-can-le',
                order: 1,
                day: 1,
                name: 'Bánh căn Lệ',
                category: 'Ăn sáng',
                address: 'Hẻm 27 Yersin, Phường 10, TP. Đà Lạt',
                lat: 11.9426,
                lng: 108.4529,
                costText: '~100.000 đ / 2 người',
                review: 'Cách khách sạn ~2.3km, bánh căn nóng giòn ăn sáng sớm cực ấm bụng.',
                mapQuery: 'Bánh căn Lệ 27 Yersin Đà Lạt',
                image: 'images/an-mai-boutique.jpg'
            },
            {
                id: 'pink-valley',
                order: 2,
                day: 1,
                name: 'Pink Valley (Thung Lũng Hồng)',
                category: 'Tham quan / Check-in',
                address: 'Suối Hến, Vạn Thành, Phường 5, TP. Đà Lạt',
                lat: 11.9560,
                lng: 108.4010,
                costText: '240.000 đ (120k/người)',
                review: 'Vé cổng gồm 1 phần nước & đạp vịt miễn phí. Dễ gặp mưa bất chợt buổi trưa lúc về.',
                mapQuery: 'Pink Valley Thung Lũng Hồng Đà Lạt',
                image: 'images/pink-valley-1.jpg'
            },
            {
                id: 'tiem-mi-yen',
                order: 3,
                day: 1,
                name: 'Tiệm mì Yên Đà Lạt',
                category: 'Ăn trưa',
                address: 'Đường Ngô Thì Nhậm, Phường 4, TP. Đà Lạt',
                lat: 11.9369,
                lng: 108.4310,
                costText: '~240.000 đ / 2 người',
                review: 'Mì bò hầm thảo mộc ấm bụng, tiện đường từ Pink Valley quay về trung tâm.',
                mapQuery: 'Tiệm mì Yên Đà Lạt',
                image: 'images/tiem-mi-yen.jpg'
            },
            {
                id: 'xom-leo',
                order: 4,
                day: 1,
                name: 'Tiệm nướng Xóm Lèo',
                category: 'Ăn tối BBQ',
                address: 'Đường Huỳnh Tấn Phát, Phường 11, TP. Đà Lạt',
                lat: 11.9420,
                lng: 108.5025,
                costText: '~600.000 đ / 2 người',
                review: 'Ngắm hoàng hôn & thung lũng nhà lồng lên đèn đẹp. Đoạn dốc gần quán khá gắt, cần vững tay lái.',
                mapQuery: 'Tiệm nướng Xóm Lèo Đà Lạt',
                image: 'images/xom-leo-view.jpg'
            },
            {
                id: 'euro-garden',
                order: 5,
                day: 2,
                name: 'Euro Garden (Cầu Đất Farm)',
                category: 'Tham quan / Check-in',
                address: 'Đồi chè Cầu Đất, Xuân Trường, TP. Đà Lạt',
                lat: 11.8545,
                lng: 108.5772,
                costText: '160.000 đ (80k/người)',
                review: 'Xuất phát ~6h30 đi thẳng Euro Garden (không cần dậy 4h săn mây tuabin) vừa đỡ mệt vừa đủ ảnh đẹp.',
                mapQuery: 'Euro Garden Cầu Đất Đà Lạt',
                image: 'images/euro-garden-1.jpg'
            },
            {
                id: 'hoi-no',
                order: 6,
                day: 2,
                name: 'Tiệm cơm Hồi Nớ',
                category: 'Ăn trưa',
                address: 'Số 3B/4 Trần Hưng Đạo, Phường 10, TP. Đà Lạt',
                lat: 11.9378,
                lng: 108.4495,
                costText: '~140.000 đ (ước tính)',
                review: 'Cơm phần kiểu gia đình ấm cúng (~55k/phần), thực đơn đổi mỗi ngày, thay thế cho Bún bò O Cúc.',
                mapQuery: 'Tiệm cơm Hồi Nớ 3B/4 Trần Hưng Đạo Đà Lạt',
                image: 'images/tiem-com-hoi-no.jpg'
            },
            {
                id: 'chenh-venh',
                order: 7,
                day: 2,
                name: 'Chênh Vênh Coffee & Chill',
                category: 'Cafe / Check-in',
                address: 'Đường Huỳnh Tấn Phát, Phường 12, TP. Đà Lạt',
                lat: 11.9455,
                lng: 108.5048,
                costText: '~120.000 đ / 2 người',
                review: 'Không gian mở ngồi chill buổi chiều, ngắm hoàng hôn thung lũng rất thư giãn.',
                mapQuery: 'Chênh Vênh Coffee Đà Lạt',
                image: 'images/chenh-venh-1.jpg'
            },
            {
                id: 'thap-vinaphone',
                order: 8,
                day: 2,
                name: 'Tháp Vinaphone Đà Lạt',
                category: 'Check-in / Photobook',
                address: 'Số 8 Trần Phú, Phường 3 (Xuân Hương), TP. Đà Lạt',
                lat: 11.9371,
                lng: 108.4377,
                costText: '140.000 đ (2 ảnh Photobook)',
                review: 'Lên đèn lung linh buổi tối (thường sáng 18h30-22h cuối tuần/lễ). Chụp từ vỉa hè Trần Phú.',
                mapQuery: 'Tháp Vinaphone Đà Lạt 8 Trần Phú',
                image: 'images/thap-vinaphone-photobook.jpg'
            },
            {
                id: 'anh-dao',
                order: 9,
                day: 2,
                name: 'Chợ đêm & Đặc Sản Anh Đào',
                category: 'Dạo phố & Mua quà',
                address: '16 Nguyễn Thị Minh Khai, Chợ Đà Lạt (ĐT: 0775 227 777)',
                lat: 11.9426,
                lng: 108.4375,
                costText: '~200.000 đ (ước tính quà)',
                review: 'Chỉ dạo chợ đêm và ghé shop Anh Đào mua đặc sản (rau củ sấy giòn, mứt); không ăn vặt tại chợ.',
                mapQuery: 'Đặc Sản Anh Đào 16 Nguyễn Thị Minh Khai Đà Lạt',
                image: 'images/cho-da-lat.jpg'
            },
            {
                id: 'banh-trang-p9',
                order: 10,
                day: 2,
                name: 'Bánh tráng nướng & Sữa đậu nành P.9',
                category: 'Ăn khuya',
                address: 'Khu vực gần 11A Lữ Gia, Phường 9, TP. Đà Lạt',
                lat: 11.9535,
                lng: 108.4520,
                costText: '~70.000 đ (ước tính)',
                review: 'Ăn nhẹ buổi tối ngay gần homestay, ấm bụng, giá bình dân và không phải chen chúc.',
                mapQuery: '11A Lữ Gia Phường 9 Đà Lạt',
                image: 'images/banh-trang-nuong-homestay.jpg'
            },
            {
                id: 'atispho',
                order: 11,
                day: 3,
                name: 'Atispho (Phở Atiso chính gốc)',
                category: 'Ăn sáng',
                address: 'Lô H19 - H20 Phạm Hồng Thái, Phường 10, TP. Đà Lạt',
                lat: 11.9388,
                lng: 108.4518,
                costText: '~120.000 đ (~60k/tô)',
                review: 'Sợi phở hồng làm từ atiso, nước dùng thanh ngọt kèm thân atiso hầm (giá xác minh 59k-75k/tô).',
                mapQuery: 'Atispho Phở Atiso Phạm Hồng Thái Đà Lạt',
                image: 'images/pho-atiso-atispho.jpg'
            },
            {
                id: 'quan-0598',
                order: 12,
                day: 3,
                name: 'Quán ăn vặt 0598',
                category: 'Ăn vặt chiều',
                address: 'Khu vực hướng Trại Mát (11.94996°N, 108.49202°E)',
                lat: 11.9499627,
                lng: 108.4920181,
                costText: '~120.000 đ (ước tính)',
                review: 'Ghé ăn vặt sau khi trả phòng 17h: gà sốt cay, bánh tráng trộn, xiên chiên đa dạng.',
                mapUrl: MAPS_0598_EXACT,
                image: 'images/quan-an-vat-0598.jpg'
            },
            {
                id: 'ho-xuan-huong',
                order: 13,
                day: 3,
                name: 'Hồ Xuân Hương',
                category: 'Dạo mát & Photobook',
                address: 'Ven Hồ Xuân Hương, trung tâm TP. Đà Lạt',
                lat: 11.9404,
                lng: 108.4425,
                costText: '70.000 đ (1 ảnh Photobook)',
                review: 'Dạo mát tối ngày cuối trước khi về homestay trả xe và lên xe trung chuyển lúc 21h00.',
                mapQuery: 'Hồ Xuân Hương Đà Lạt',
                image: 'images/thap-vinaphone-dem.jpg'
            }
        ],

        tips: [
            {
                icon: 'fa-cloud-rain',
                badge: 'Thời tiết',
                title: 'Mang áo mưa khi đi Pink Valley',
                detail: 'Buổi trưa ở Đà Lạt rất dễ đổ mưa bất chợt lúc di chuyển về — luôn thủ sẵn áo mưa trong cốp xe. Vé Pink Valley 120k/người đã gồm 1 phần nước & đạp vịt miễn phí.'
            },
            {
                icon: 'fa-triangle-exclamation',
                badge: 'Đường đèo',
                title: 'Cẩn trọng đoạn dốc gần Xóm Lèo',
                detail: 'Đường xuống khu vực Xóm Lèo có đoạn dốc khá gắt — ưu tiên thuê xe tay ga khỏe, kiểm tra phanh & đèn trước khi đi và chạy chậm lúc trời tối.'
            },
            {
                icon: 'fa-sun',
                badge: 'Lịch trình',
                title: 'Đi thẳng Euro Garden lúc 6h30 sáng',
                detail: 'Nếu không quá đặt nặng săn mây tuabin từ 4h sáng, xuất phát 6h30 đi thẳng Euro Garden (vé 80k/người) giúp giữ sức cho cả ngày mà ảnh vẫn cực đẹp.'
            },
            {
                icon: 'fa-bed',
                badge: 'Hồi sức',
                title: 'Thuê trả phòng muộn đến 17h (+300k)',
                detail: 'Bí quyết đi xe giường nằm đêm 22h không đuối sức: bỏ điểm xa buổi chiều (như Miền Du Mục) và ở lại phòng nghỉ ngơi, tắm rửa tới 17h.'
            },
            {
                icon: 'fa-van-shuttle',
                badge: 'Tiết kiệm',
                title: 'Tận dụng xe trung chuyển 21h miễn phí',
                detail: 'Hãng xe Đà Lạt Ơi có xe trung chuyển đón miễn phí tận cửa homestay lúc 21h00 ra bến xe, không cần tốn 100k bắt taxi tự túc.'
            },
            {
                icon: 'fa-bowl-food',
                badge: 'Ẩm thực',
                title: 'Những quán ăn thực tế đáng thử',
                detail: 'Phở Atiso (Atispho Phạm Hồng Thái, ~60k/tô), Tiệm cơm Hồi Nớ (3B/4 Trần Hưng Đạo — thay Bún bò O Cúc), Bánh căn Lệ (Yersin) & Ăn vặt 0598.'
            },
            {
                icon: 'fa-bag-shopping',
                badge: 'Mua quà',
                title: 'Chợ đêm mua quà Anh Đào, ăn khuya gần KS',
                detail: 'Không cần ăn vặt ở chợ đêm cho đông đúc; chỉ dạo chợ và ghé Đặc Sản Anh Đào (16 Nguyễn Thị Minh Khai, ĐT 0775 227 777) mua quà rồi ăn bánh tráng nướng gần homestay.'
            },
            {
                icon: 'fa-camera',
                badge: 'Tùy chọn',
                title: 'Cắt giảm ngân sách còn ~2,73tr/người',
                detail: 'Nếu bỏ qua chi phí chụp Photobook (Tháp Vinaphone 140k + Hồ Xuân Hương 70k) và quà cáp (200k), tổng bình quân chỉ còn ~2.728.500 đ / người.'
            },
            {
                icon: 'fa-calculator',
                badge: 'Minh bạch',
                title: '4 khoản tham khảo theo giá thị trường',
                detail: 'Các mục đánh dấu "Ước tính" (Hồi Nớ 140k, Bánh tráng nướng 70k, Quà Anh Đào 200k, Quán 0598 120k) có thể sửa trực tiếp trong file Excel tải về.'
            }
        ],

        expenses: [
            { category: 'fixed', day: 'Cố định', name: 'Tiền xe khách khứ hồi (2 người)', cost: 1417000, note: 'Hãng xe Đà Lạt Ơi — đã thanh toán, gồm trung chuyển 2 chiều tận homestay' },
            { category: 'fixed', day: 'Cố định', name: 'Tiền khách sạn 2 đêm (2 người)', cost: 1100000, note: 'An Mai Boutique Đà Lạt (11A Lữ Gia, P.9) — đã thanh toán' },
            { category: 'transport', day: 'Chung', name: 'Thuê xe máy 3 ngày', cost: 360000, note: 'Vision / Air Blade thuê ngay tại khách sạn (120k/ngày)' },
            { category: 'transport', day: 'Chung', name: 'Xăng xe máy 3 ngày (~150km)', cost: 120000, note: 'Di chuyển Vạn Thành, Cầu Đất, P.11, P.12 & trung tâm' },
            { category: 'transport', day: 'Chung', name: 'Dự phòng, gửi xe & áo mưa', cost: 150000, note: 'Gửi xe các điểm, áo mưa (mắc mưa Pink Valley), nước suối' },
            { category: 'food', day: 'N1', name: 'Ăn sáng Bánh căn Lệ', cost: 100000, note: 'Hẻm 27 Yersin (~50k/người)' },
            { category: 'sightseeing', day: 'N1', name: 'Vé tham quan Pink Valley', cost: 240000, note: '120k/người (đã bao gồm 1 phần nước & chơi đạp vịt miễn phí)' },
            { category: 'food', day: 'N1', name: 'Ăn trưa Tiệm mì Yên', cost: 240000, note: 'Đường Ngô Thì Nhậm (~120k/người gồm mì bò hầm thảo mộc & nước)' },
            { category: 'food', day: 'N1', name: 'Ăn tối BBQ Tiệm nướng Xóm Lèo', cost: 600000, note: 'Đường Huỳnh Tấn Phát (~300k/người, ngắm thung lũng đèn)' },
            { category: 'sightseeing', day: 'N2', name: 'Vé Euro Garden Cầu Đất', cost: 160000, note: 'Vườn hoa Châu Âu tại Cầu Đất Farm (80k/người)' },
            { category: 'food', day: 'N2', name: 'Ăn trưa Tiệm cơm Hồi Nớ', cost: 140000, note: '3B/4 Trần Hưng Đạo, P.10 (~55k/phần + món/nước thêm)', isEstimated: true },
            { category: 'food', day: 'N2', name: 'Cà phê Chênh Vênh Coffee & Chill', cost: 120000, note: 'Huỳnh Tấn Phát, P.12 (~60k/người ngắm hoàng hôn)' },
            { category: 'food', day: 'N2', name: 'Ăn tối bình dân khu trung tâm', cost: 100000, note: 'Quán ăn khu trung tâm trước khi dạo phố tối (~50k/người)' },
            { category: 'optional', day: 'N2', name: 'Chụp Photobook Tháp Vinaphone', cost: 140000, note: 'Số 8 Trần Phú — 2 ảnh buổi tối (70k/ảnh)', isOptionalCut: true },
            { category: 'food', day: 'N2', name: 'Bánh tráng nướng & sữa đậu nành', cost: 70000, note: 'Quán vỉa hè gần homestay P.9 (2 bánh + 2 sữa nóng)', isEstimated: true },
            { category: 'optional', day: 'N2', name: 'Mua quà Đặc Sản Anh Đào', cost: 200000, note: '16 Nguyễn Thị Minh Khai, Chợ Đà Lạt (tùy nhu cầu mua quà)', isEstimated: true, isOptionalCut: true },
            { category: 'food', day: 'N3', name: 'Ăn sáng Phở Atiso (Atispho)', cost: 120000, note: 'Lô H19-H20 Phạm Hồng Thái, P.10 (~60k/tô; giá xác minh 59k-75k/tô)' },
            { category: 'optional', day: 'N3', name: 'Phụ thu trả phòng muộn (đến 17h)', cost: 300000, note: 'An Mai Boutique — ở lại nghỉ ngơi thoải mái trước khi đi xe đêm' },
            { category: 'food', day: 'N3', name: 'Ăn vặt chiều tại Quán 0598', cost: 120000, note: 'Khu vực hướng Trại Mát (ước tính 3 phần ăn vặt)', isEstimated: true, mapUrl: MAPS_0598_EXACT },
            { category: 'optional', day: 'N3', name: 'Chụp Photobook Hồ Xuân Hương', cost: 70000, note: 'Chụp buổi tối ven Hồ Xuân Hương (70k/1 ảnh)', isOptionalCut: true }
        ],

        gallery: [
            { type: 'image', day: 1, tag: 'spot', url: 'images/an-mai-boutique.jpg', caption: 'An Mai Boutique Đà Lạt (11A Lữ Gia, P.9) — điểm lưu trú suốt 3N2Đ' },
            { type: 'video', day: 1, tag: 'food', url: 'images/banh-can-le.mp4', caption: 'Video ăn sáng bánh căn Lệ nóng hổi trong hẻm 27 Yersin' },
            { type: 'image', day: 1, tag: 'spot', url: 'images/pink-valley-1.jpg', caption: 'Thung Lũng Hồng Pink Valley rực sắc hoa buổi sáng ngày 1' },
            { type: 'image', day: 1, tag: 'spot', url: 'images/pink-valley-2.jpg', caption: 'Góc check-in vườn hoa & không gian xanh mát tại Pink Valley' },
            { type: 'image', day: 1, tag: 'spot', url: 'images/pink-valley-3.jpg', caption: 'Đồi hoa hồng bạt ngàn tại Thung Lũng Hồng' },
            { type: 'image', day: 1, tag: 'spot', url: 'images/pink-valley-4.jpg', caption: 'Tiểu cảnh sống ảo ở Pink Valley (vé 120k/người gồm nước)' },
            { type: 'image', day: 1, tag: 'real', url: 'images/pink-valley-dap-vit.jpg', caption: 'Trải nghiệm chơi đạp vịt miễn phí trong khuôn viên Pink Valley' },
            { type: 'video', day: 1, tag: 'spot', url: 'images/pink-valley-video.mp4', caption: 'Video dạo quanh Thung Lũng Hồng Pink Valley' },
            { type: 'image', day: 1, tag: 'real', url: 'images/mac-mua-pink-valley.jpg', caption: 'Khoảnh khắc thực tế: mắc mưa bất chợt khi vừa rời Pink Valley!' },
            { type: 'image', day: 1, tag: 'food', url: 'images/tiem-mi-yen.jpg', caption: 'Tô mì bò hầm thảo mộc ấm bụng tại Tiệm mì Yên Đà Lạt' },
            { type: 'image', day: 1, tag: 'real', url: 'images/doc-xom-leo-1.jpg', caption: 'Con dốc khá gắt trên đường tiến vào Xóm Lèo — cần vững tay lái' },
            { type: 'image', day: 1, tag: 'real', url: 'images/doc-xom-leo-2.jpg', caption: 'Một góc con dốc đặc trưng gần khu vực Xóm Lèo chiều muộn' },
            { type: 'image', day: 1, tag: 'spot', url: 'images/xom-leo-view.jpg', caption: 'Check-in thung lũng nhà lồng lên đèn lung linh tại Xóm Lèo' },
            { type: 'image', day: 1, tag: 'food', url: 'images/tiem-nuong-xom-leo-1.jpg', caption: 'Bàn tiệc nướng BBQ thơm lừng tại Tiệm nướng Xóm Lèo' },
            { type: 'image', day: 1, tag: 'food', url: 'images/tiem-nuong-xom-leo-2.jpg', caption: 'Thưởng thức đồ nướng giữa tiết trời se lạnh buổi tối Xóm Lèo' },
            { type: 'image', day: 2, tag: 'spot', url: 'images/euro-garden-1.jpg', caption: 'Vườn hoa phong cách Châu Âu Euro Garden tại Đồi chè Cầu Đất' },
            { type: 'image', day: 2, tag: 'spot', url: 'images/euro-garden-2.jpg', caption: 'Góc chụp sáng sớm tại Euro Garden (vé cổng 80k/người)' },
            { type: 'image', day: 2, tag: 'spot', url: 'images/euro-garden-3.jpg', caption: 'Không gian thoáng đãng ở Cầu Đất Farm khi đi thẳng lúc 6h30' },
            { type: 'image', day: 2, tag: 'food', url: 'images/tiem-com-hoi-no.jpg', caption: 'Mâm cơm phần gia đình ấm cúng tại Tiệm cơm Hồi Nớ (Trần Hưng Đạo)' },
            { type: 'image', day: 2, tag: 'spot', url: 'images/chenh-venh-1.jpg', caption: 'Ngồi chill ngắm thung lũng hoàng hôn tại Chênh Vênh Coffee' },
            { type: 'image', day: 2, tag: 'spot', url: 'images/chenh-venh-2.jpg', caption: 'View đồi thông thoáng đãng buổi chiều tại Chênh Vênh Coffee' },
            { type: 'image', day: 2, tag: 'spot', url: 'images/chenh-venh-3.jpg', caption: 'Góc thư giãn quen thuộc ở Chênh Vênh Coffee & Chill (P.12)' },
            { type: 'image', day: 2, tag: 'spot', url: 'images/thap-vinaphone-photobook.jpg', caption: 'Ảnh Photobook dưới chân Tháp Vinaphone Đà Lạt lên đèn (140k/2 ảnh)' },
            { type: 'image', day: 2, tag: 'spot', url: 'images/thap-vinaphone-dem.jpg', caption: 'Tháp Vinaphone Đà Lạt rực sáng về đêm nhìn từ đường Trần Phú' },
            { type: 'image', day: 2, tag: 'real', url: 'images/cho-da-lat.jpg', caption: 'Dạo Chợ đêm Đà Lạt và ghé Đặc Sản Anh Đào mua quà mang về' },
            { type: 'image', day: 2, tag: 'food', url: 'images/banh-trang-nuong-homestay.jpg', caption: 'Bánh tráng nướng & sữa đậu nành nóng hổi ngay gần homestay P.9' },
            { type: 'image', day: 3, tag: 'food', url: 'images/pho-atiso-atispho.jpg', caption: 'Bữa sáng ngày 3: Phở Atiso sợi hồng đặc trưng tại Atispho (~60k/tô)' },
            { type: 'image', day: 3, tag: 'food', url: 'images/quan-an-vat-0598.jpg', caption: 'Ăn vặt chiều tại Quán 0598: gà sốt cay, bánh tráng trộn & xiên chiên' },
            { type: 'video', day: 3, tag: 'spot', url: 'images/photobook-ho-xuan-huong.mp4', caption: 'Video dạo mát & chụp Photobook ven Hồ Xuân Hương tối ngày cuối (70k/ảnh)' }
        ]
    }
};
