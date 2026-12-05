# Mạch Nghề — shared prototype content

All three prototypes use this same Vietnamese copy so they can be compared on design alone.
Everything marked [PLACEHOLDER] must render as a clearly marked placeholder (labelled box / tag), never as fake "real" content.
Forms submit nothing: prevent submit, validate required fields natively, then show an inline confirmation that says it is a demo and nothing was sent.

## Site map (files inside each prototype folder)

| Page | File | Notes |
|---|---|---|
| Trang chủ | index.html | Hero, video, 3 article previews, 3 ways to join, Về chúng tôi (#ve-chung-toi), Đóng góp (#dong-gop), Phản hồi (#phan-hoi), footer |
| Kho tàng số | kho-tang.html | Simple list of 7 articles, not flashy |
| Bài viết (template) | bai-viet.html | One sample article (Kim Sơn); every archive card links here |
| Học cùng nghệ nhân | hoc-cung-nghe-nhan.html | 4 activities, Hoạt động 4 stations, registration form |
| Cuộc thi sáng tạo | cuoc-thi.html | Invitation, about the contest, inspiration corner, entry form |

Nav order: Trang chủ · Về chúng tôi · Kho tàng số · Học cùng nghệ nhân · Cuộc thi sáng tạo · Đóng góp · Phản hồi
(Về chúng tôi / Đóng góp / Phản hồi link to index.html#ve-chung-toi, #dong-gop, #phan-hoi.)
Mark the current page in the nav (aria-current="page"). Mobile: collapsible menu.

## Brand
- Name: Mạch Nghề
- Logo: [PLACEHOLDER] — render a wordmark plus a small tag "Logo tạm"
- Slogan (draft): "Nối dài mạch nghề Việt"
- Supporting line: "Kể lại câu chuyện của những làng nghề truyền thống — để người trẻ hiểu, yêu và cùng tiếp nối."

## 1. Trang chủ (index.html)

### 1.1 Hero
- Name, logo placeholder, slogan, supporting line
- Main image [PLACEHOLDER: Ảnh chủ đạo — không khí làng nghề truyền thống Việt Nam]
- Keep it uncluttered. Primary CTA: "Khám phá kho tàng số" (kho-tang.html). Secondary: "Xem video giới thiệu" (#video).

### 1.2 Video giới thiệu (#video)
- Heading: "Video giới thiệu"
- [PLACEHOLDER: Video giới thiệu dự án — sẽ nhúng khi có bản dựng] — a 16:9 frame with a play glyph, not a real embed.

### 1.3 Từ kho tàng số: Khám phá câu chuyện làng nghề
Three preview cards (image placeholder, title, one-line teaser), each linking to bai-viet.html:
1. Làng nghề mỹ nghệ cói Kim Sơn — Ninh Bình — "Từ vùng đất bãi bồi ven biển, cây cói đã thành nghề nuôi sống bao thế hệ."
2. Làng nuôi cấy ngọc trai Vân Đồn — Quảng Ninh — "Khoảng 40 năm trước, làng nghề nuôi trai lấy ngọc đầu tiên của vùng Đông Bắc ra đời tại đây."
3. Làng nón Tây Hồ — Thừa Thiên Huế — "Mỗi chiếc nón bài thơ là hàng chục giờ chuốt vành, xếp lá và khâu tay."
Button: "Khám phá thêm các làng nghề" → kho-tang.html

### 1.4 Không chỉ là tìm hiểu. Cùng tham gia, cùng tiếp nối
Three ways to join, each with image placeholder, short description, link:
- Kho tàng số — "Đọc bảy bài viết về làng nghề Việt: nguồn gốc, sản phẩm và những con người giữ nghề." → kho-tang.html, link text "Đọc bài viết"
- Học cùng nghệ nhân — "Tham gia workshop, nghe nghệ nhân kể chuyện và tự tay làm một sản phẩm thủ công." → hoc-cung-nghe-nhan.html, link text "Đăng ký workshop"
- Cuộc thi sáng tạo — "Gửi một tác phẩm lấy cảm hứng từ làng nghề: ảnh, tranh, video, bài viết hay thiết kế." → cuoc-thi.html, link text "Xem thể lệ cuộc thi"

### 2. Về chúng tôi (#ve-chung-toi) — on homepage
2.1 Giới thiệu dự án:
"Mạch Nghề là dự án của một nhóm sinh viên mong muốn lưu giữ và lan toả giá trị của làng nghề truyền thống Việt Nam. Chúng tôi tìm hiểu, ghi chép và kể lại câu chuyện của từng làng nghề bằng ngôn ngữ gần gũi với người trẻ, đồng thời tạo cơ hội để mọi người được gặp nghệ nhân, thử làm nghề và sáng tạo từ chất liệu truyền thống."
2.2 Đội ngũ thực hiện: 5 members, each with [PLACEHOLDER photo], name, faculty, email:
- Nguyễn Minh Anh — Khoa Báo chí & Truyền thông — minhanh@example.com
- Trần Gia Bảo — Khoa Thiết kế — giabao@example.com
- Lê Thu Hà — Khoa Văn hoá học — thuha@example.com
- Phạm Đức Huy — Khoa Công nghệ thông tin — duchuy@example.com
- Đỗ Khánh Linh — Khoa Quản trị kinh doanh — khanhlinh@example.com
Add a small note that names/photos are placeholders.

### 6. Hòm thư đóng góp: Tiếp sức làng nghề (#dong-gop) — on homepage
6.1 "Mỗi đóng góp đều có giá trị. Bạn có thể tiếp sức bằng cách nào?" — 4 ways:
- Nội dung & truyền thông — Hỗ trợ viết bài, biên dịch, cung cấp tư liệu, hình ảnh, video, chia sẻ kiến thức chuyên môn hoặc giúp quảng bá dự án.
- Thiết kế & phát triển sản phẩm — Ý tưởng thiết kế, đề xuất cải tiến hoặc sản phẩm mới lấy cảm hứng từ hoạ tiết, chất liệu và kỹ thuật truyền thống.
- Kết nối & hợp tác — Giới thiệu Mạch Nghề với nghệ nhân, làng nghề, cá nhân, tổ chức hoặc đối tác có thể hỗ trợ dự án.
- Phản hồi về website — Góp ý về giao diện, bố cục, nội dung, tính năng và trải nghiệm sử dụng.
6.2 Form đóng góp: Họ và tên*, Email*, Hình thức đóng góp* (select of the 4 above), Nội dung đóng góp* (textarea), Đường dẫn tư liệu (optional URL). Button: "Gửi đóng góp". Confirmation: "Đã nhận đóng góp (bản thử nghiệm — chưa có dữ liệu nào được gửi đi)."

### 7. Phản hồi (#phan-hoi) — on homepage
7.1 Một số phản hồi — 3 quotes, marked [PLACEHOLDER — phản hồi mẫu]:
- "Đọc bài về làng nón Tây Hồ mình mới biết một chiếc nón cần nhiều công đoạn đến vậy." — Hoàng Lan, sinh viên năm hai
- "Buổi workshop đan cói rất vui, nghệ nhân kể chuyện cuốn hơn mình tưởng." — Quốc Việt, học sinh lớp 11
- "Một dự án đáng yêu và cần thiết. Mong nhóm làm thêm nhiều làng nghề miền Nam." — Cô Thanh Mai, giáo viên

### 1.5 Footer
Mạch Nghề wordmark, slogan, contact: machnghe.project@example.com, Fanpage: facebook.com/machnghe [PLACEHOLDER], short nav, "© 2026 Mạch Nghề — dự án sinh viên".

## 3. Kho tàng số (kho-tang.html)
Intro: "Bảy bài viết tổng quan về làng nghề truyền thống Việt Nam: một bức tranh chung và sáu làng nghề cụ thể."
Cards (image placeholder, author "Nhóm Mạch Nghề", date, read time, title, 2-line excerpt). Simple, calm, readable.
1. Tổng quan làng nghề truyền thống Việt Nam — "Bức tranh chung, vai trò của làng nghề với văn hoá, kinh tế, cộng đồng và những thách thức hiện nay." (8 phút đọc)
2. Làng nghề mỹ nghệ cói Kim Sơn — Ninh Bình — "Ít ai ngờ rằng, nơi vốn chỉ là vùng đất hoang ngày trước giờ đây vẫn còn đó một làng nghề cói Kim Sơn nổi tiếng với những món hàng thủ công mỹ nghệ." (5 phút)
3. Làng nuôi cấy ngọc trai Vân Đồn — Quảng Ninh — "Thời kỳ hình thành khoảng 40 năm trước, làng nghề nuôi trai lấy ngọc đầu tiên của vùng Đông Bắc ra đời tại huyện đảo Vân Đồn." (5 phút)
4. Làng nón Tây Hồ — Thừa Thiên Huế — "Ở làng Tây Hồ bên dòng sông Như Ý, nghề chằm nón đã được truyền qua nhiều thế hệ." (4 phút)
5. Làng gốm Bát Tràng — Hà Nội [PLACEHOLDER village] — "Đất sét trắng, lò bầu và hơn năm thế kỷ giữ lửa bên bờ sông Hồng." (5 phút)
6. Làng lụa Vạn Phúc — Hà Nội [PLACEHOLDER village] — "Tiếng khung cửi vẫn vang trong những con ngõ nhỏ của làng lụa lâu đời bậc nhất." (5 phút)
7. Làng tranh Đông Hồ — Bắc Ninh [PLACEHOLDER village] — "Giấy điệp, màu từ cây cỏ và những bản khắc gỗ lưu giữ đời sống làng quê." (4 phút)
(Villages 5–7 are stand-ins until the client confirms the list; show a small tag on them.)

## Bài viết template (bai-viet.html) — sample: Kim Sơn
Title: Làng nghề mỹ nghệ cói Kim Sơn — Ninh Bình. Byline: Nhóm Mạch Nghề, 17/11/2025, 5 phút đọc. Hero image placeholder.
Four sections (this IS a sequence — numbering is fine):
1. Giới thiệu làng nghề — vị trí, tên gọi, nét khái quát. (2 short paragraphs)
2. Câu chuyện hình thành — nguồn gốc, quá trình phát triển. (2 paragraphs)
3. Sản phẩm làng nghề — sản phẩm tiêu biểu, nguyên liệu, kỹ thuật. (2 paragraphs + an inline image placeholder with caption)
4. Giá trị và dấu ấn — giá trị văn hoá, đời sống địa phương, câu chuyện đáng chú ý. (2 paragraphs + a pull quote)
Write plausible but general Vietnamese prose; add a note at top: "[PLACEHOLDER — nội dung bài viết minh hoạ, chờ bản thảo của nhóm]".
End: "Bài viết khác" with 2 links, and a back link to Kho tàng số.

## 4. Học cùng nghệ nhân (hoc-cung-nghe-nhan.html)
Intro: "Một buổi workshop để nghe, nhìn và tự tay làm nghề cùng nghệ nhân." Event facts [PLACEHOLDER]: Thời gian: Chủ nhật, 14/03/2027, 8:30–16:30 · Địa điểm: Nhà văn hoá sinh viên (dự kiến) · Miễn phí, 60 chỗ.
4.1 Nội dung chương trình: Từ câu chuyện đến trải nghiệm — 4 activities (sequence in the day):
- Hoạt động 1: Mở đầu — Câu chuyện làng nghề — Xem phim ngắn và nghe giới thiệu về sáu làng nghề trong Kho tàng số.
- Hoạt động 2: Trò chuyện cùng nghệ nhân — Nghệ nhân chia sẻ hành trình giữ nghề, người tham gia đặt câu hỏi.
- Hoạt động 3: Trình diễn kỹ thuật — Xem nghệ nhân thực hiện các công đoạn tiêu biểu ngay tại chỗ.
- Hoạt động 4: Các trạm trải nghiệm nghề — Tự tay làm sản phẩm tại các trạm thủ công.
4.2 Thuộc hoạt động 4: Các trạm trải nghiệm nghề — 4 stations:
- Trạm đan cói — Đan một chiếc lót cốc từ sợi cói Kim Sơn. (45 phút)
- Trạm vẽ nón — Vẽ hoạ tiết lên nón lá Tây Hồ. (45 phút)
- Trạm in tranh dân gian — In một bản tranh khắc gỗ trên giấy điệp. (30 phút)
- Trạm xâu vòng ngọc trai — Làm vòng tay từ ngọc trai nuôi Vân Đồn. (30 phút)
4.4 Form Đăng ký tham gia: Họ và tên*, Email*, Số điện thoại*, Trường / đơn vị, Trạm muốn trải nghiệm nhất (radio/checkbox of 4), Bạn biết đến workshop qua đâu (select). Button: "Đăng ký tham gia". Confirmation: "Đã đăng ký (bản thử nghiệm — chưa có dữ liệu nào được gửi đi)."

## 5. Cuộc thi sáng tạo (cuoc-thi.html)
5.1 Lời mời sáng tạo — Title: "Cuộc thi sáng tạo: Mạch nghề trong mắt người trẻ". Text: "Bạn nhìn thấy gì ở làng nghề Việt? Hãy kể lại bằng tác phẩm của riêng bạn." Button "Đăng ký dự thi" → #dang-ky.
5.2 Về cuộc thi:
- Đối tượng: học sinh, sinh viên từ 15–25 tuổi, cá nhân hoặc nhóm tối đa 3 người.
- Hình thức tác phẩm: Ảnh (bộ 3–5 ảnh) · Tranh / minh hoạ · Video ngắn (tối đa 3 phút) · Bài viết (800–1500 chữ) · Thiết kế sản phẩm.
- Yêu cầu: tác phẩm mới, chưa từng đăng tải hay dự thi; lấy cảm hứng từ một làng nghề truyền thống Việt Nam; kèm mô tả ngắn 100–200 chữ.
- Quy trình (sequence — numbering OK): 1. Đăng ký qua form (đến 28/02/2027) · 2. Nộp tác phẩm (đến 31/03/2027) · 3. Vòng chấm (tháng 4/2027) · 4. Công bố & trao giải (05/2027). Dates [PLACEHOLDER].
- Giải thưởng [PLACEHOLDER]: 1 giải Nhất, 2 giải Nhì, 3 giải Ba, 1 giải Bình chọn.
5.3 Góc cảm hứng: Bạn có thể bắt đầu từ đâu? — 6 prompts:
- Hoạ tiết — Hoa văn trên gốm, lụa, tranh dân gian có thể trở thành gì hôm nay?
- Chất liệu — Cói, lá nón, đất sét, tơ tằm: chạm vào, chụp lại, thử biến hoá.
- Đôi bàn tay — Chân dung những người thợ và công việc lặp lại mỗi ngày.
- Một ngày ở làng — Âm thanh, mùi hương, nhịp sống của một làng nghề.
- Ngày xưa – ngày nay — So sánh sản phẩm truyền thống với cách dùng hiện đại.
- Nếu tôi là nghệ nhân — Tưởng tượng bạn được giao giữ một nghề.
Link to Kho tàng số for research.
5.4 Form Đăng ký tham gia (#dang-ky): Họ và tên*, Email*, Số điện thoại*, Trường*, Tham gia (Cá nhân / Nhóm), Tên thành viên khác (optional), Hình thức tác phẩm* (select), Ý tưởng sơ bộ (textarea), checkbox "Tôi đồng ý với thể lệ cuộc thi"*. Button: "Gửi đăng ký dự thi". Confirmation: "Đã gửi đăng ký dự thi (bản thử nghiệm — chưa có dữ liệu nào được gửi đi)."
