# 💡 500 ý tưởng tối ưu toàn bộ game

Mỗi nhóm 20 ý; ★ = 10 ý ưu tiên. ✅ = đã có/đã làm · ⏳ = đã duyệt, đang làm theo đợt · ❌ = không chọn · 💤 = chưa hỏi (chờ lệnh tiếp tục khảo sát ý 193–500).

## 1. ⚡ Hiệu năng & pin

1. ★ Tự hạ chất lượng khi FPS thấp kéo dài — ✅ 4.30 — tự hạ cả khi đã chọn mức cố định (có nút Hoàn tác)
2. ★ Chế độ tiết kiệm pin (30 FPS, tắt bóng, giảm tầm nhìn) — ✅ 4.30 — bật tay (tự bật khi pin <20% đã có từ 4.4)
3. ★ Chỉ tải khu vực gần, tải dần theo ô bản đồ — ✅ đã có (4.7–4.8: dựng dần từng bước, ẩn khu xa)
4. ★ Gộp vẽ cây, đèn, rào giống nhau (instancing) — ✅ đã có (cây, đèn, người đi đường gộp vẽ)
5. ★ 3 mức chi tiết (LOD) cho toà nhà và cây — ✅ 4.30 — vật nhỏ ở xa tạm không vẽ
6. ★ Không vẽ toà nhà bị che khuất — ✅ 4.30 — ở trong nhà không vẽ thế giới ngoài xa
7. ★ Nén ảnh bề mặt (texture) nhẹ hơn — ✅ 4.30 — khi đồ hoạ Thấp
8. ★ Tải dần ảnh kỷ niệm, dùng ảnh thu nhỏ — ✅ đã có (4.7)
9. ★ Hạ độ phân giải động khi máy nóng — ✅ đã có (4.7)
10. ★ Tạm dừng 3D khi mở bảng toàn màn hình — ✅ đã có (bảng có nền mờ, thư viện)
11. Lưu sẵn mô hình 3D để mở app nhanh — ✅ đã có (bộ đồ hoạ lưu sẵn sau lần mở đầu)
12. Đẩy việc nặng vào lúc máy rảnh — ✅ đã có (3.1–3.2)
13. Đo & rút ngắn thời gian khởi động — ✅ 4.30 — xem trong 📊 Chẩn đoán
14. Tìm đường NPC chạy luồng riêng (Worker) — ✅ 4.30 — tìm đường vòng vật cản chạy luồng riêng
15. NPC ở xa cập nhật thưa hơn — ✅ đã có (4.7: thú, quái ở xa cập nhật thưa)
16. Bóng đổ vẽ sẵn cho toà nhà đứng yên — ✅ 4.30 — bóng cập nhật thưa (đồ hoạ Cao)
17. Chế độ "máy yếu": bản đồ 2D tối giản — ✅ 4.30 — chế độ máy yếu: nhìn từ trên cao, tối giản
18. Tự dọn dữ liệu cũ trong bộ nhớ máy — ✅ đã có (4.28)
19. Trang chẩn đoán hiệu năng cho mình xem — ✅ 4.30 — 📊 Chẩn đoán hiệu năng
20. Nút "khởi động lại nhẹ" không tải lại trang — ✅ 4.30 — 🔄 Khởi động lại đồ hoạ

## 2. 🎨 Đồ hoạ & ánh sáng

21. ★ Mặt nước phản chiếu trời và toà nhà — ✅ đã có (4.5)
22. ★ Cỏ đung đưa theo gió — ✅ 4.30 — cỏ quanh biệt thự & tán cây
23. ★ Bình minh/hoàng hôn màu sắc thật — ✅ đã có (4.5)
24. ★ Cửa sổ sáng đèn ban đêm — ✅ đã có (3.1)
25. ★ Sương sớm theo độ cao — ✅ đã có (4.5)
26. ★ Đèn có quầng sáng nhẹ (bloom) — ✅ đã có (4.5)
27. ★ Bóng mềm ở chất lượng cao — ✅ đã có (4.5)
28. ★ Đom đóm & côn trùng ban đêm — ✅ đã có (4.5)
29. ★ Mây bay có bóng trên mặt đất — ✅ đã có (4.5)
30. ★ Lá rơi mùa thu, hoa anh đào mùa xuân — ✅ đã có (4.5)
31. Chế độ ảnh có bộ lọc màu (film, ấm, đen trắng) — ✅ đã có (chế độ chụp ảnh)
32. Xoá phông (bokeh) khi chụp — ✅ đã có (4.6)
33. Dấu chân/vệt bánh xe trên cát, tuyết — ✅ dấu chân có từ 4.6 · vệt bánh xe 4.30
34. Pháo hoa dịp lễ — ✅ 4.30 — tự bắn buổi tối dịp lễ
35. Ánh trăng & sao băng — ✅ đã có (4.5)
36. Đèn đường tự bật/tắt theo giờ — ✅ đã có (4.5)
37. Sàn bóng phản chiếu trong trung tâm thương mại — ✅ 4.30
38. Hạt bụi lơ lửng trong nắng trong nhà — ✅ 4.30
39. Cầu vồng sau mưa — ✅ đã có (4.5)
40. Gói màu chủ đề cả thế giới (pastel, neon, cổ điển) — ✅ 4.30 — 7 gói màu

## 3. 🌦️ Thời tiết, mùa & thời gian

41. ★ Mưa thật: vũng nước, giọt mưa trên màn hình — ✅ vũng nước có từ 4.5 · giọt mưa trên màn ngoài trời 4.30
42. ★ Giông có sét & sấm — ✅ đã có
43. ★ Tuyết rơi, mái nhà phủ trắng — ✅ đã có (4.5)
44. ★ Gió làm cây nghiêng, cờ bay — ✅ 4.30 — cây, cỏ, cờ theo gió
45. ★ Bốn mùa theo lịch thật — ✅ đã có
46. ★ Thời tiết theo thành phố thật của hai bạn — ✅ nơi mình có từ 4.5 · nơi người ấy 4.30
47. ★ Ngày đêm theo giờ thật hoặc tua nhanh — ✅ giờ thật đã có · tua nhanh, cố định giờ 4.30
48. ★ Bảng dự báo thời tiết trong game — ✅ 4.30
49. ★ Sương sớm, nắng xiên buổi chiều — ✅ đã có (4.5)
50. ★ Tự trang trí dịp Tết, Trung thu, Noel, Valentine — ✅ 4.30 — trang trí 3D trước biệt thự
51. Trời mưa NPC mở ô, chạy trú — ✅ 4.30 — người đi đường che ô, đi nhanh
52. Ánh sáng trong nhà đổi theo giờ — ✅ đã có (4.5)
53. Gợi ý trang phục theo nhiệt độ — ✅ 4.30
54. Thuỷ triều lên xuống ở bãi biển — ✅ 4.30
55. Gió ảnh hưởng thả diều, thuyền buồm — ✅ 4.30 — thả diều mới, gió đẩy thuyền buồm
56. Đêm trăng tròn có sự kiện riêng — ✅ 4.30 — đèn trời, thưởng ngắm trăng đôi
57. Âm thanh môi trường theo thời tiết — ✅ mưa, sấm đã có · chim, dế, gió giông 4.30
58. Khoá thời tiết yêu thích — ✅ 4.30
59. Đồng hồ & lịch âm trong game — ✅ 4.30 — dưới bản đồ nhỏ
60. Sinh vật theo mùa: bướm xuân, ve hè — ✅ bướm, ong có từ 4.8 · ve sầu, bướm quanh người 4.30

## 4. 🎮 Điều khiển & camera

61. ★ Tuỳ chỉnh vị trí/kích thước joystick và nút — ✅ đã có (4.7)
62. ★ Tự chạy (auto-run) — ✅ đã có (4.7)
63. ★ Ngồi, nằm, nhảy bằng cử chỉ — ✅ 4.30
64. ★ Góc nhìn thứ nhất — ✅ đã có
65. ★ Góc nhìn chéo từ trên khi xếp nhà — ✅ 4.30 — nút 🔷 Góc chéo khi xếp nhà
66. ★ Xoay/phóng camera bằng 2 ngón mượt hơn — ✅ đã có (4.7)
67. ★ Rung phản hồi theo hành động — ✅ đã có (4.7)
68. ★ Hỗ trợ tay cầm chơi game Bluetooth — ✅ đã có
69. ★ Phím tắt đầy đủ trên máy tính — ✅ đã có · thêm bảng phím tắt (?) 4.30
70. ★ Chạm đúp xuống đất để đi tới — ✅ đã có (chạm để đi tới) · nay tự đi vòng vật cản
71. Khoá mục tiêu khi đánh quái — ✅ 4.30 — nút 🎯 / phím T
72. Độ nhạy camera tuỳ chỉnh — ✅ đã có (4.7)
73. Đảo trục camera — ✅ đã có (4.7)
74. Camera bám theo mượt khi rẽ — ✅ đã có
75. Chế độ một tay (gom nút một bên) — ✅ đã có
76. Leo thang, trèo tường thấp — ✅ 4.30 — nhảy qua vật thấp (chưa trèo tường cao)
77. Bơi và lặn — ✅ đã có (bơi 4.5, lặn 4.8)
78. Đi chậm/chạy theo độ nghiêng joystick — ✅ đã có
79. Ghi & phát lại đường đi — ✅ 4.30
80. Nút "đi theo người ấy" — ✅ 4.30 — nút 👣

## 5. 🖥️ Giao diện & HUD

81. ★ Ẩn/hiện từng thành phần HUD — ⏳ đã duyệt, đang làm
82. ★ Sáng/tối theo hệ thống — ⏳ đã duyệt, đang làm
83. ★ Chủ đề màu giao diện tự chọn — ⏳ đã duyệt, đang làm
84. ★ Cỡ chữ toàn app — ⏳ đã duyệt, đang làm
85. ★ Tìm kiếm chức năng có gợi ý gần đây — ⏳ đã duyệt, đang làm
86. ★ Menu tròn khi giữ nút — ⏳ đã duyệt, đang làm
87. ★ Hướng dẫn người mới có thể bỏ qua — ❌ không chọn
88. ★ Mẹo ngẫu nhiên khi tải — ⏳ đã duyệt, đang làm
89. ★ Thông báo nhỏ không che màn — ⏳ đã duyệt, đang làm
90. ★ Ghim chức năng yêu thích lên thanh nhanh — ⏳ đã duyệt, đang làm
91. Màn hình chờ đẹp có tiến độ — ⏳ đã duyệt, đang làm
92. Chuyển cảnh mượt — ⏳ đã duyệt, đang làm
93. Bố cục tối ưu cho máy tính bảng/xoay ngang — ⏳ đã duyệt, đang làm
94. Vuốt cạnh để quay lại — ⏳ đã duyệt, đang làm
95. Bộ biểu tượng thống nhất — ⏳ đã duyệt, đang làm
96. Bảng "Có gì mới" có ảnh minh hoạ — ⏳ đã duyệt, đang làm
97. Nhãn tên & khoảng cách tới người ấy — ⏳ đã duyệt, đang làm
98. Mũi tên chỉ hướng khi người ấy ngoài màn — ⏳ đã duyệt, đang làm
99. Thẻ hồ sơ nhỏ khi chạm nhân vật — ⏳ đã duyệt, đang làm
100. Tắt toàn bộ chuyển động (giảm chuyển động) — ⏳ đã duyệt, đang làm

## 6. 🗺️ Bản đồ & di chuyển

101. ★ Bản đồ lớn có lớp: địa điểm, nhiệm vụ, người ấy — ⏳ đã duyệt, đang làm
102. ★ Cắm ghim riêng trên bản đồ — ⏳ đã duyệt, đang làm
103. ★ Dẫn đường bằng mũi tên trên mặt đất — ⏳ đã duyệt, đang làm
104. ★ Dịch chuyển nhanh giữa các trạm đã mở — ⏳ đã duyệt, đang làm
105. ★ Khu mới: núi tuyết — ⏳ đã duyệt, đang làm
106. ★ Khu mới: đảo nhiệt đới — ⏳ đã duyệt, đang làm
107. ★ Khu mới: làng quê Việt (đình, chợ quê, cánh đồng) — ⏳ đã duyệt, đang làm
108. ★ Khu mới: phố cổ đèn lồng — ⏳ đã duyệt, đang làm
109. ★ Công viên giải trí (đu quay, tàu lượn) — ⏳ đã duyệt, đang làm
110. ★ Sân bay nhỏ, máy bay bay giữa các khu — ⏳ đã duyệt, đang làm
111. Tàu điện chạy vòng thành phố — ⏳ đã duyệt, đang làm
112. Phà/thuyền qua sông — ⏳ đã duyệt, đang làm
113. Vùng chưa khám phá phủ sương trên bản đồ — ⏳ đã duyệt, đang làm
114. Điểm ngắm cảnh có ảnh mẫu — ⏳ đã duyệt, đang làm
115. La bàn & toạ độ — ⏳ đã duyệt, đang làm
116. Đường đi bộ ven biển, đường mòn núi — ⏳ đã duyệt, đang làm
117. Biển giới thiệu câu chuyện từng địa danh — ⏳ đã duyệt, đang làm
118. Bản đồ nhỏ xoay theo hướng nhìn — ⏳ đã duyệt, đang làm
119. Ký hiệu toà nhà theo loại (ăn, mua, chơi) — ⏳ đã duyệt, đang làm
120. Gửi vị trí trong game cho người ấy kèm lời nhắn — ⏳ đã duyệt, đang làm

## 7. 🏡 Nhà & xây dựng

121. ★ Đặt đồ bám lưới + xoay từng 15° — ⏳ đã duyệt, đang làm
122. ★ Đổi màu tường, sàn, trần từng phòng — ⏳ đã duyệt, đang làm
123. ★ Ban công & sân thượng trang trí được — ⏳ đã duyệt, đang làm
124. ★ Xây nhà bằng khối (tường, cửa, mái) — ⏳ đã duyệt, đang làm
125. ★ Bật/tắt đèn từng phòng — ⏳ đã duyệt, đang làm
126. ★ Căn hộ chung cư thứ hai — ⏳ đã duyệt, đang làm
127. ★ Chọn & di chuyển nhiều đồ cùng lúc — ⏳ đã duyệt, đang làm
128. ★ Hoàn tác/làm lại khi xếp đồ — ⏳ đã duyệt, đang làm
129. ★ Mẫu phòng có sẵn (phòng ngủ, bếp…) — ⏳ đã duyệt, đang làm
130. ★ Khung ảnh treo tường dùng ảnh kỷ niệm — ⏳ đã duyệt, đang làm
131. Vườn trước nhà trồng hoa, rau — ⏳ đã duyệt, đang làm
132. Hồ bơi & bể cá — ⏳ đã duyệt, đang làm
133. Cửa tự mở khi đến gần — ⏳ đã duyệt, đang làm
134. Thang máy trong biệt thự — ⏳ đã duyệt, đang làm
135. Đồ tương tác: ngồi sofa, nằm giường, mở tủ lạnh — ⏳ đã duyệt, đang làm
136. Lưu & chia sẻ bố cục nhà — ⏳ đã duyệt, đang làm
137. Điểm "nhà đẹp" và bình chọn — ⏳ đã duyệt, đang làm
138. NPC đến thăm và nhận xét — ⏳ đã duyệt, đang làm
139. TV/màn chiếu phát video thật — ⏳ đã duyệt, đang làm
140. Chụp ảnh nhà từ trên cao — ⏳ đã duyệt, đang làm

## 8. 🏙️ Thành phố & NPC

141. ★ NPC có lịch sinh hoạt (đi làm, ăn, ngủ) — ⏳ đã duyệt, đang làm
142. ★ Trò chuyện ngắn với NPC — ⏳ đã duyệt, đang làm
143. ★ Gánh hàng rong (bánh mì, trà sữa) — ⏳ đã duyệt, đang làm
144. ★ Chợ đêm cuối tuần — ⏳ đã duyệt, đang làm
145. ★ Người đi đường tránh nhau mượt hơn — ⏳ đã duyệt, đang làm
146. ★ Đèn giao thông thật, xe dừng đúng vạch — ⏳ đã duyệt, đang làm
147. ★ Cửa hàng mở/đóng theo giờ — ⏳ đã duyệt, đang làm
148. ★ Nhà hàng gọi món & ngồi ăn — ⏳ đã duyệt, đang làm
149. ★ Quán cà phê có nhạc nền — ⏳ đã duyệt, đang làm
150. ★ Bệnh viện, cứu hoả, công an có hoạt động — ⏳ đã duyệt, đang làm
151. Sự kiện ngẫu nhiên (biểu diễn đường phố, cầu hôn) — ⏳ đã duyệt, đang làm
152. Chó mèo lang thang có thể nhận nuôi — ⏳ đã duyệt, đang làm
153. Xe buýt đón trả khách đúng trạm — ⏳ đã duyệt, đang làm
154. Gọi taxi bằng điện thoại trong game — ⏳ đã duyệt, đang làm
155. Siêu thị có giỏ hàng, quầy thu ngân — ⏳ đã duyệt, đang làm
156. Rạp xiếc/ảo thuật — ⏳ đã duyệt, đang làm
157. Bảo tàng có hiện vật & chú thích — ⏳ đã duyệt, đang làm
158. Trường học có NPC học bài — ⏳ đã duyệt, đang làm
159. Sân vận động có trận đấu — ⏳ đã duyệt, đang làm
160. Bảng quảng cáo hiện ảnh của hai bạn — ⏳ đã duyệt, đang làm

## 9. 🚗 Xe cộ & lái xe

161. ★ Garage đổi màu, mâm, đèn neon — ⏳ đã duyệt, đang làm
162. ★ Xe máy, xe đạp, ván trượt — ⏳ đã duyệt, đang làm
163. ★ Đồng hồ tốc độ & bản đồ khi lái — ⏳ đã duyệt, đang làm
164. ★ Đổ xăng/sạc điện — ⏳ đã duyệt, đang làm
165. ★ Đỗ xe có vạch hướng dẫn — ⏳ đã duyệt, đang làm
166. ★ Chở người ấy ngồi cùng xe — ⏳ đã duyệt, đang làm
167. ★ Đua chặng tính giờ — ⏳ đã duyệt, đang làm
168. ★ Radio trên xe chọn đài — ⏳ đã duyệt, đang làm
169. ★ Còi, xi nhan, đèn pha — ⏳ đã duyệt, đang làm
170. ★ Xe hư nhẹ & sửa xe — ⏳ đã duyệt, đang làm
171. Camera sau xe/trong cabin — ⏳ đã duyệt, đang làm
172. Phanh tay drift — ⏳ đã duyệt, đang làm
173. Thuyền, ca nô trên biển — ⏳ đã duyệt, đang làm
174. Trực thăng tham quan — ⏳ đã duyệt, đang làm
175. Xe tự lái tới ghim đã cắm — ⏳ đã duyệt, đang làm
176. Phạt vi phạm vui (vượt đèn đỏ) — ⏳ đã duyệt, đang làm
177. Bộ sưu tập xe cổ — ⏳ đã duyệt, đang làm
178. Rửa xe — ⏳ đã duyệt, đang làm
179. Hiệu ứng tốc độ (gió, mờ chuyển động) — ⏳ đã duyệt, đang làm
180. Ghi hình hành trình — ⏳ đã duyệt, đang làm

## 10. 🐾 Thú cưng & động vật

181. ★ Thú cưng đi theo, ngồi cạnh khi nghỉ — ⏳ đã duyệt, đang làm
182. ★ Cho ăn, tắm, chải lông — ⏳ đã duyệt, đang làm
183. ★ Dạy trò: ngồi, bắt tay, nhặt bóng — ⏳ đã duyệt, đang làm
184. ★ Thú cưng lớn lên theo thời gian — ⏳ đã duyệt, đang làm
185. ★ Quần áo cho thú cưng — ⏳ đã duyệt, đang làm
186. ★ Thêm loài: thỏ, vẹt, cá, hamster — ⏳ đã duyệt, đang làm
187. ★ Ổ nằm & đồ chơi trong nhà — ⏳ đã duyệt, đang làm
188. ★ Dắt đi dạo tăng thân thiết — ⏳ đã duyệt, đang làm
189. ★ Thú cưng tha quà bất ngờ về — ⏳ đã duyệt, đang làm
190. ★ Thi thú cưng đẹp — ⏳ đã duyệt, đang làm
191. Động vật hoang dã theo khu (hươu, chim, cá heo) — ⏳ đã duyệt, đang làm
192. Sổ ngắm chim — ⏳ đã duyệt, đang làm
193. Bộ sưu tập cá câu được — 💤 chưa hỏi
194. Trại cứu hộ nhận nuôi — 💤 chưa hỏi
195. Thú cưng phản ứng theo cảm xúc chủ — 💤 chưa hỏi
196. Thẻ hồ sơ & đặt tên thú cưng — 💤 chưa hỏi
197. Bác sĩ thú y — 💤 chưa hỏi
198. Thú cưng ngủ theo giờ — 💤 chưa hỏi
199. Chụp ảnh cùng thú cưng — 💤 chưa hỏi
200. Thú cưng chung hai bạn cùng chăm — 💤 chưa hỏi

## 11. 🌾 Đời sống: trồng trọt, nấu ăn, nghề

201. ★ Trồng theo mùa: gieo, tưới, thu hoạch — 💤 chưa hỏi
202. ★ Nấu món Việt theo công thức (phở, bánh xèo) — 💤 chưa hỏi
203. ★ Nấu ăn đôi (mini-game hai người) — 💤 chưa hỏi
204. ★ Nuôi gà, bò — 💤 chưa hỏi
205. ★ Chợ bán nông sản — 💤 chưa hỏi
206. ★ Làm thêm: pha cà phê, giao hàng — 💤 chưa hỏi
207. ★ Câu cá sông/biển — 💤 chưa hỏi
208. ★ Vườn hoa trang trí — 💤 chưa hỏi
209. ★ Thủ công: đan len, làm gốm — 💤 chưa hỏi
210. ★ Sổ công thức tự thêm — 💤 chưa hỏi
211. Bữa ăn tăng năng lượng/vui vẻ — 💤 chưa hỏi
212. Đi chợ mua nguyên liệu — 💤 chưa hỏi
213. Nhà kính trồng quanh năm — 💤 chưa hỏi
214. Nuôi ong lấy mật — 💤 chưa hỏi
215. Bánh sinh nhật tự trang trí — 💤 chưa hỏi
216. Pha chế đồ uống — 💤 chưa hỏi
217. Giao đồ ăn cho NPC nhận xu — 💤 chưa hỏi
218. Hội chợ thi bí ngô to — 💤 chưa hỏi
219. Kho đồ nâng cấp sức chứa — 💤 chưa hỏi
220. Tự động hoá: vòi tưới, máy thu hoạch — 💤 chưa hỏi

## 12. 💰 Kinh tế & cửa hàng

221. ★ Sổ thu chi xu rõ ràng — 💤 chưa hỏi
222. ★ Heo đất chung có mục tiêu — 💤 chưa hỏi
223. ★ Hàng đổi mới mỗi ngày — 💤 chưa hỏi
224. ★ Giảm giá dịp lễ — 💤 chưa hỏi
225. ★ Bán lại đồ không dùng — 💤 chưa hỏi
226. ★ Trao đổi đồ giữa hai người — 💤 chưa hỏi
227. ★ Thử đồ trước khi mua — 💤 chưa hỏi
228. ★ Danh sách mong muốn — 💤 chưa hỏi
229. ★ Gửi quà bất ngờ qua cửa hàng — 💤 chưa hỏi
230. ★ Phiếu giảm giá từ nhiệm vụ — 💤 chưa hỏi
231. Cân bằng lại giá & phần thưởng — 💤 chưa hỏi
232. Ngân hàng lãi nhẹ theo ngày — 💤 chưa hỏi
233. Thẻ thành viên tích điểm — 💤 chưa hỏi
234. Báo khi đồ mong muốn giảm giá — 💤 chưa hỏi
235. Lọc/sắp xếp cửa hàng — 💤 chưa hỏi
236. Gói combo nội thất — 💤 chưa hỏi
237. Đổi xu lấy "phiếu hẹn hò" ngoài đời — 💤 chưa hỏi
238. Biểu đồ tài sản theo thời gian — 💤 chưa hỏi
239. Đồ cao cấp để tiêu xu dư — 💤 chưa hỏi
240. Đồ hiếm theo mùa có hạn — 💤 chưa hỏi

## 13. 🏆 Nhiệm vụ, thành tích & sự kiện

241. ★ Nhiệm vụ ngày/tuần làm cùng nhau — 💤 chưa hỏi
242. ★ Chuỗi nhiệm vụ cốt truyện khám phá thành phố — 💤 chưa hỏi
243. ★ Bảng thành tích có huy hiệu — 💤 chưa hỏi
244. ★ Sự kiện mùa có phần thưởng riêng — 💤 chưa hỏi
245. ★ Nhiệm vụ cần cả hai cùng có mặt — 💤 chưa hỏi
246. ★ Săn kho báu theo manh mối — 💤 chưa hỏi
247. ★ Lịch điểm danh 7 ngày — 💤 chưa hỏi
248. ★ Cấp độ tài khoản & mở khoá — 💤 chưa hỏi
249. ★ Danh hiệu hiện trên đầu — 💤 chưa hỏi
250. ★ Thử thách chụp ảnh tại địa điểm — 💤 chưa hỏi
251. Tự tạo nhiệm vụ giao cho người ấy — 💤 chưa hỏi
252. Thưởng ngày kỷ niệm — 💤 chưa hỏi
253. Đua điểm tuần giữa hai người — 💤 chưa hỏi
254. Thử thách đi bộ (bước chân thật) — 💤 chưa hỏi
255. Sổ thành tích ghi thời điểm đạt — 💤 chưa hỏi
256. Sự kiện bí ẩn ban đêm — 💤 chưa hỏi
257. Mũi tên dẫn tới nhiệm vụ — 💤 chưa hỏi
258. Làm lại nhiệm vụ yêu thích — 💤 chưa hỏi
259. Rương thưởng mở có hoạt cảnh — 💤 chưa hỏi
260. Nhắc khi sắp hoàn thành — 💤 chưa hỏi

## 14. 🎲 Trò chơi mini & online

261. ★ Phòng chờ chọn trò & mời nhanh — 💤 chưa hỏi
262. ★ Bảng xếp hạng từng trò — 💤 chưa hỏi
263. ★ Đấu lại nhanh — 💤 chưa hỏi
264. ★ Cờ vua, cờ tướng đầy đủ luật — 💤 chưa hỏi
265. ★ Đố vui "hiểu nhau bao nhiêu" — 💤 chưa hỏi
266. ★ Đoán tên bài hát — 💤 chưa hỏi
267. ★ Vẽ đoán chữ nâng cấp — 💤 chưa hỏi
268. ★ Ghép hình hợp tác — 💤 chưa hỏi
269. ★ Bowling, bi-a, golf mini 3D — 💤 chưa hỏi
270. ★ Đua thuyền, đua xe đạp — 💤 chưa hỏi
271. Ném bóng rổ, sút penalty — 💤 chưa hỏi
272. Luyện tập với máy — 💤 chưa hỏi
273. Máy tự chỉnh độ khó — 💤 chưa hỏi
274. Xem lại ván đấu — 💤 chưa hỏi
275. Biểu cảm nhanh khi chơi — 💤 chưa hỏi
276. Cược xu vui — 💤 chưa hỏi
277. Giải đấu tuần — 💤 chưa hỏi
278. Nối từ tiếng Việt — 💤 chưa hỏi
279. Câu đố chung mỗi ngày — 💤 chưa hỏi
280. Giảm giật lag khi chơi online — 💤 chưa hỏi

## 15. ⚔️ Chiến đấu & quái

281. ★ Combo đòn đánh — 💤 chưa hỏi
282. ★ Né/lộn tránh đòn — 💤 chưa hỏi
283. ★ Nâng cấp & phù phép vũ khí — 💤 chưa hỏi
284. ★ Boss theo khu, nhiều giai đoạn — 💤 chưa hỏi
285. ★ Kỹ năng phối hợp hai người — 💤 chưa hỏi
286. ★ Thanh máu quái & số sát thương — 💤 chưa hỏi
287. ★ Hồi sinh người ấy — 💤 chưa hỏi
288. ★ Hầm ngục ngẫu nhiên — 💤 chưa hỏi
289. ★ Quái chỉ ở vùng hoang dã — 💤 chưa hỏi
290. ★ Độ khó chiến đấu tuỳ chỉnh — 💤 chưa hỏi
291. Phép/kỹ năng có thời gian hồi — 💤 chưa hỏi
292. Đồ rơi theo độ hiếm — 💤 chưa hỏi
293. Giáp & trang bị hiện trên người — 💤 chưa hỏi
294. Bản đồ tô khu nguy hiểm — 💤 chưa hỏi
295. Chế độ hoà bình tắt hẳn chiến đấu — 💤 chưa hỏi
296. Thú cưng hỗ trợ đánh — 💤 chưa hỏi
297. Cung tên, giáo, ném — 💤 chưa hỏi
298. Hiệu ứng trúng đòn rõ ràng — 💤 chưa hỏi
299. Sự kiện phòng thủ thành phố — 💤 chưa hỏi
300. Thống kê sau trận — 💤 chưa hỏi

## 16. 👗 Nhân vật & trang phục

301. ★ Tạo nhân vật chi tiết (mặt, tóc, dáng) — 💤 chưa hỏi
302. ★ Lưu bộ phối đồ — 💤 chưa hỏi
303. ★ Đồ đôi tự đồng bộ — 💤 chưa hỏi
304. ★ Thêm biểu cảm & điệu bộ — 💤 chưa hỏi
305. ★ Áo dài, đồ truyền thống — 💤 chưa hỏi
306. ★ Phụ kiện: kính, mũ, túi — 💤 chưa hỏi
307. ★ Kiểu tóc & trang điểm — 💤 chưa hỏi
308. ★ Dáng đi tự nhiên hơn — 💤 chưa hỏi
309. ★ Nắm tay, ôm, cõng — 💤 chưa hỏi
310. ★ Tạo dáng chụp ảnh đôi — 💤 chưa hỏi
311. Tự đổi đồ theo thời tiết — 💤 chưa hỏi
312. Mệt/đói nhẹ (tuỳ chọn bật) — 💤 chưa hỏi
313. Chân bám đất & bóng đổ đẹp — 💤 chưa hỏi
314. Lấp lánh khi mặc đồ hiếm — 💤 chưa hỏi
315. Thử đồ trước gương — 💤 chưa hỏi
316. Thời trang theo mùa — 💤 chưa hỏi
317. Khắc tên lên đồ — 💤 chưa hỏi
318. Hình dán vui trên áo — 💤 chưa hỏi
319. Thẻ nhân vật để chia sẻ — 💤 chưa hỏi
320. Nhảy theo nhạc cùng nhau — 💤 chưa hỏi

## 17. 💞 Tình cảm đôi

321. ★ Mốc kỷ niệm ngày yêu hiện trong game — 💤 chưa hỏi
322. ★ Hẹn hò ảo theo kịch bản — 💤 chưa hỏi
323. ★ Thư tay hẹn ngày mở — 💤 chưa hỏi
324. ★ Cây tình yêu lớn lên khi tương tác — 💤 chưa hỏi
325. ★ Hộp thời gian nâng cấp — 💤 chưa hỏi
326. ★ Danh sách việc muốn làm cùng nhau — 💤 chưa hỏi
327. ★ Câu hỏi mỗi ngày để hiểu nhau — 💤 chưa hỏi
328. ★ Nhật ký chung có cảm xúc — 💤 chưa hỏi
329. ★ Nhắc sinh nhật & ngày quan trọng — 💤 chưa hỏi
330. ★ Quà ảo có hoạt cảnh — 💤 chưa hỏi
331. Đặt tên ngôi sao trên trời — 💤 chưa hỏi
332. Cầu treo khoá tình yêu — 💤 chưa hỏi
333. Bản đồ những nơi đã đi ngoài đời — 💤 chưa hỏi
334. "Nhiệt độ tình yêu" vui — 💤 chưa hỏi
335. Lời chúc sáng/tối tự gửi — 💤 chưa hỏi
336. Phiếu hứa hẹn (ôm, nấu ăn…) — 💤 chưa hỏi
337. Thử thách 30 ngày cho cặp đôi — 💤 chưa hỏi
338. Album "lần đầu tiên" — 💤 chưa hỏi
339. Video chúc mừng ghép ảnh — 💤 chưa hỏi
340. Nút "nhớ" gửi rung cho người ấy — 💤 chưa hỏi

## 18. 💬 Chat & gọi

341. ★ Tin nhắn thoại có sóng âm — 💤 chưa hỏi
342. ★ Trả lời, ghim, thả cảm xúc — 💤 chưa hỏi
343. ★ Nhãn dán tự tạo từ ảnh — 💤 chưa hỏi
344. ★ Tìm trong chat — 💤 chưa hỏi
345. ★ Hẹn giờ gửi tin — 💤 chưa hỏi
346. ★ Ảnh nền chat — 💤 chưa hỏi
347. ★ "Đang nhập…" & đã xem — 💤 chưa hỏi
348. ★ Gửi vị trí trong game — 💤 chưa hỏi
349. ★ Gọi video có bộ lọc vui — 💤 chưa hỏi
350. ★ Chia sẻ màn hình xem chung — 💤 chưa hỏi
351. Tin nhắn tự huỷ — 💤 chưa hỏi
352. Bong bóng chat trên đầu nhân vật — 💤 chưa hỏi
353. Dịch tin nhắn — 💤 chưa hỏi
354. Kho ảnh/video đã gửi — 💤 chưa hỏi
355. Sao lưu chat — 💤 chưa hỏi
356. Nhắc tin chưa trả lời — 💤 chưa hỏi
357. Tìm & gửi GIF — 💤 chưa hỏi
358. Tin nhắn viết tay — 💤 chưa hỏi
359. Ghi chú chung trong chat — 💤 chưa hỏi
360. Không làm phiền theo giờ — 💤 chưa hỏi

## 19. 🎵 Âm nhạc, rạp phim, karaoke

361. ★ Danh sách phát chung — 💤 chưa hỏi
362. ★ Nghe nhạc đồng bộ cùng lúc — 💤 chưa hỏi
363. ★ Karaoke chấm điểm — 💤 chưa hỏi
364. ★ Rạp phim xem chung đồng bộ — 💤 chưa hỏi
365. ★ Đài radio theo thể loại — 💤 chưa hỏi
366. ★ Nhạc nền theo khu vực — 💤 chưa hỏi
367. ★ Bộ chỉnh âm (EQ) — 💤 chưa hỏi
368. ★ Lời bài hát khi nghe — 💤 chưa hỏi
369. ★ Đàn piano, guitar chơi được tốt hơn — 💤 chưa hỏi
370. ★ Ban nhạc đôi biểu diễn — 💤 chưa hỏi
371. Sân khấu ngoài trời — 💤 chưa hỏi
372. Âm báo riêng tự tạo — 💤 chưa hỏi
373. Hẹn giờ tắt nhạc — 💤 chưa hỏi
374. Âm thanh 3D theo vị trí — 💤 chưa hỏi
375. Nhạc theo tâm trạng — 💤 chưa hỏi
376. Lịch sử đã nghe — 💤 chưa hỏi
377. Phim có phụ đề — 💤 chưa hỏi
378. Ghế rạp & bắp rang tương tác — 💤 chưa hỏi
379. Ghi âm hát chung lưu lại — 💤 chưa hỏi
380. Đèn sàn nhảy theo nhịp — 💤 chưa hỏi

## 20. 📸 Ảnh & kỷ niệm

381. ★ Chụp ảnh có khung, sticker — 💤 chưa hỏi
382. ★ Album tự xếp theo tháng — 💤 chưa hỏi
383. ★ "Ngày này năm trước" — 💤 chưa hỏi
384. ★ Trình chiếu ảnh kèm nhạc — 💤 chưa hỏi
385. ★ Bản đồ ảnh theo địa điểm — 💤 chưa hỏi
386. ★ Chỉnh ảnh: cắt, sáng, lọc — 💤 chưa hỏi
387. ★ Ghép nhiều ảnh (collage) — 💤 chưa hỏi
388. ★ Treo ảnh trong nhà 3D — 💤 chưa hỏi
389. ★ Video tổng kết tháng — 💤 chưa hỏi
390. ★ Chú thích & cảm xúc cho ảnh — 💤 chưa hỏi
391. Tìm ảnh theo chữ — 💤 chưa hỏi
392. Phát hiện ảnh trùng — 💤 chưa hỏi
393. Sao lưu ảnh gốc — 💤 chưa hỏi
394. Làm sách ảnh PDF để in — 💤 chưa hỏi
395. Chụp liên tiếp thành GIF — 💤 chưa hỏi
396. Ảnh 360° trong game — 💤 chưa hỏi
397. Khung ảnh số trên tường tự đổi ảnh — 💤 chưa hỏi
398. Hình mờ đôi khi chia sẻ — 💤 chưa hỏi
399. Thử thách ảnh tuần — 💤 chưa hỏi
400. Bộ đếm số kỷ niệm — 💤 chưa hỏi

## 21. 📖 Học tập & thói quen

401. ★ Học tiếng Anh cùng nhau mỗi ngày — 💤 chưa hỏi
402. ★ Thẻ ghi nhớ chung — 💤 chưa hỏi
403. ★ Pomodoro học chung — 💤 chưa hỏi
404. ★ Đố vui kiến thức — 💤 chưa hỏi
405. ★ Nhật ký đọc sách chung — 💤 chưa hỏi
406. ★ Mục tiêu kỹ năng & theo dõi — 💤 chưa hỏi
407. ★ Bài học nấu ăn — 💤 chưa hỏi
408. ★ Học đàn có hướng dẫn — 💤 chưa hỏi
409. ★ Từ điển nhanh trong chat — 💤 chưa hỏi
410. ★ Phòng học yên tĩnh trong game — 💤 chưa hỏi
411. Bảng chăm học — 💤 chưa hỏi
412. Ghi chú bài học chung — 💤 chưa hỏi
413. Luyện gõ phím — 💤 chưa hỏi
414. Học lịch sử qua địa danh — 💤 chưa hỏi
415. Câu nói hay mỗi ngày — 💤 chưa hỏi
416. Kế hoạch tuần chung — 💤 chưa hỏi
417. Thử thách thói quen tốt — 💤 chưa hỏi
418. Nhắc uống nước, vận động — 💤 chưa hỏi
419. Hít thở/thiền cùng nhau — 💤 chưa hỏi
420. Tổng kết tuần — 💤 chưa hỏi

## 22. 🔔 Thông báo, lịch & nhắc nhở

421. ★ Lịch chung trong app — 💤 chưa hỏi
422. ★ Nhắc sự kiện đôi — 💤 chưa hỏi
423. ★ Báo khi người ấy vào app — 💤 chưa hỏi
424. ★ Tóm tắt hằng ngày — 💤 chưa hỏi
425. ★ Yên lặng theo giờ — 💤 chưa hỏi
426. ★ Chọn loại thông báo muốn nhận — 💤 chưa hỏi
427. ★ Đếm ngược sự kiện — 💤 chưa hỏi
428. ★ Xuất lịch sang Google/Apple — 💤 chưa hỏi
429. ★ Nhắc nhiệm vụ sắp hết hạn — 💤 chưa hỏi
430. ★ Nhắc chăm thú cưng, tưới cây — 💤 chưa hỏi
431. Lối tắt màn hình chính — 💤 chưa hỏi
432. Báo thức chung — 💤 chưa hỏi
433. Lịch âm & ngày lễ Việt Nam — 💤 chưa hỏi
434. Nhắc chăm sóc nhau (uống thuốc, nghỉ ngơi) — 💤 chưa hỏi
435. Tóm tắt tuần — 💤 chưa hỏi
436. Gộp thông báo — 💤 chưa hỏi
437. Âm báo riêng từng loại — 💤 chưa hỏi
438. Kiểu rung tuỳ chỉnh — 💤 chưa hỏi
439. Gợi ý lịch hẹn hò — 💤 chưa hỏi
440. Nhắc ngủ sớm — 💤 chưa hỏi

## 23. 🔐 Bảo mật & dữ liệu

441. ★ Khoá app bằng mã PIN/vân tay — 💤 chưa hỏi
442. ★ Sao lưu toàn bộ ra tệp — 💤 chưa hỏi
443. ★ Khôi phục từ tệp — 💤 chưa hỏi
444. ★ Mã hoá ảnh riêng tư — 💤 chưa hỏi
445. ★ Ngăn kéo bí mật có mật khẩu — 💤 chưa hỏi
446. ★ Danh sách thiết bị đã đăng nhập — 💤 chưa hỏi
447. ★ Đăng xuất máy khác từ xa — 💤 chưa hỏi
448. ★ Tự khoá khi rời app — 💤 chưa hỏi
449. ★ Che nội dung khi app chạy nền — 💤 chưa hỏi
450. ★ Xoá dữ liệu theo mục — 💤 chưa hỏi
451. Xuất dữ liệu đọc được (HTML) — 💤 chưa hỏi
452. Xem dung lượng đã dùng — 💤 chưa hỏi
453. Chế độ khách chỉ xem — 💤 chưa hỏi
454. Hỏi lại trước khi xoá lớn — 💤 chưa hỏi
455. Thùng rác khôi phục 30 ngày — 💤 chưa hỏi
456. Tự sao lưu hằng tuần — 💤 chưa hỏi
457. Cảnh báo kết nối không an toàn — 💤 chưa hỏi
458. Quyền riêng tư vị trí — 💤 chưa hỏi
459. Ẩn nội dung trong thông báo — 💤 chưa hỏi
460. Lịch sử thay đổi (ai sửa gì) — 💤 chưa hỏi

## 24. ♿ Trợ năng & ngôn ngữ

461. ★ Chữ to & tương phản cao — 💤 chưa hỏi
462. ★ Nhãn đầy đủ cho trình đọc màn hình — 💤 chưa hỏi
463. ★ Chế độ cho người mù màu — 💤 chưa hỏi
464. ★ Phụ đề cho âm thanh — 💤 chưa hỏi
465. ★ Giảm nhấp nháy — 💤 chưa hỏi
466. ★ Giao diện song ngữ Việt–Anh — 💤 chưa hỏi
467. ★ Điều khiển bằng giọng nói đơn giản — 💤 chưa hỏi
468. ★ Phóng to giao diện — 💤 chưa hỏi
469. ★ Nút lớn dễ bấm — 💤 chưa hỏi
470. ★ Đọc to thông báo — 💤 chưa hỏi
471. Thời gian giữ chạm tuỳ chỉnh — 💤 chưa hỏi
472. Tắt rung — 💤 chưa hỏi
473. Nhiệm vụ bằng tiếng Anh — 💤 chưa hỏi
474. Phông dễ đọc toàn app — 💤 chưa hỏi
475. Điều khiển hoàn toàn bằng bàn phím — 💤 chưa hỏi
476. Âm báo thay cho tín hiệu hình — 💤 chưa hỏi
477. Chế độ đơn giản (ẩn tính năng nâng cao) — 💤 chưa hỏi
478. Hướng dẫn bằng hình — 💤 chưa hỏi
479. Tự kiểm tra trợ năng — 💤 chưa hỏi
480. Thêm tiếng Nhật/Hàn cơ bản — 💤 chưa hỏi

## 25. 📲 Ngoại tuyến, cài đặt & cập nhật

481. ★ Chơi ngoại tuyến đầy đủ, đồng bộ sau — 💤 chưa hỏi
482. ★ Hướng dẫn cài app rõ cho iPhone/Android — 💤 chưa hỏi
483. ★ Tải trước dữ liệu khu vực — 💤 chưa hỏi
484. ★ Cập nhật nền không gián đoạn — 💤 chưa hỏi
485. ★ Chọn kênh cập nhật (ổn định/thử nghiệm) — 💤 chưa hỏi
486. ★ Đồng bộ cài đặt giữa các máy — 💤 chưa hỏi
487. ★ Chuyển máy bằng mã QR — 💤 chưa hỏi
488. ★ Báo lỗi kèm ảnh màn hình — 💤 chưa hỏi
489. ★ Trang trạng thái kết nối — 💤 chưa hỏi
490. ★ Tiết kiệm dữ liệu di động — 💤 chưa hỏi
491. Tự thử lại khi mất mạng — 💤 chưa hỏi
492. Chế độ máy bay vẫn chơi — 💤 chưa hỏi
493. Mở app nhanh nhờ lưu sẵn tài nguyên — 💤 chưa hỏi
494. Xoá bộ nhớ đệm sạch — 💤 chưa hỏi
495. Tìm kiếm trong cài đặt — 💤 chưa hỏi
496. Đặt lại mặc định từng mục — 💤 chưa hỏi
497. Nhập/xuất cài đặt — 💤 chưa hỏi
498. Thông tin phiên bản & ghi chú — 💤 chưa hỏi
499. Gửi ý tưởng ngay trong app — 💤 chưa hỏi
500. Tự chọn dùng thử tính năng mới — 💤 chưa hỏi
