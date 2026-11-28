/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// 8 basic trigrams (Bát Quái / Tiên Thiên Bát Quái)
export interface Trigram {
  index: number; // 1 to 8
  name: string; // Càn, Đoài, Ly...
  element: string; // Kim, Thủy, Hỏa, Mộc, Thổ
  nature: string; // Thiên, Trạch, Hỏa, Lôi, Phong, Khảm, Sơn, Địa
  lines: number[]; // 0 for Yin (⚋), 1 for Yang (⚊) - bottom to top
  symbol: string; // ☰, ☱, ☲, etc.
}

export const TRIGRAMS: Record<number, Trigram> = {
  1: { index: 1, name: "Càn", element: "Kim", nature: "Thiên (Trời)", lines: [1, 1, 1], symbol: "☰" },
  2: { index: 2, name: "Đoài", element: "Kim", nature: "Trạch (Đầm)", lines: [1, 1, 0], symbol: "☱" },
  3: { index: 3, name: "Ly", element: "Hỏa", nature: "Hỏa (Lửa)", lines: [1, 0, 1], symbol: "☲" },
  4: { index: 4, name: "Chấn", element: "Mộc", nature: "Lôi (Sấm)", lines: [1, 0, 0], symbol: "☳" },
  5: { index: 5, name: "Tốn", element: "Mộc", nature: "Phong (Gió)", lines: [0, 1, 1], symbol: "☴" },
  6: { index: 6, name: "Khảm", element: "Thủy", nature: "Khảm (Nước)", lines: [0, 1, 0], symbol: "☵" },
  7: { index: 7, name: "Cấn", element: "Thổ", nature: "Sơn (Núi)", lines: [0, 0, 1], symbol: "☶" },
  8: { index: 8, name: "Khôn", element: "Thổ", nature: "Địa (Đất)", lines: [0, 0, 0], symbol: "☷" },
};

export interface Hexagram {
  upper: number; // Upper Trigram ID (1-8)
  lower: number; // Lower Trigram ID (1-8)
  name: string;  // Name of Hexagram (e.g., "Thiên Địa Bĩ", "Hỏa Sơn Lữ")
  chinese: string; // Chinese Name (e.g., "否")
  nature: string;  // e.g. "Càn vi Thiên", "Hỏa Sơn Lữ"
  summary: string; // Short interpretation
  interpretation: string; // General advice
  lineInterpretations: string[]; // Interpretations for moving lines 1-6
}

// 64 Hexagrams mapping table based on "${upper}_${lower}"
export const HEXAGRAMS_DB: Record<string, Hexagram> = {
  // 1. CÁN (Sky) combinations
  "1_1": {
    upper: 1, lower: 1, name: "Thuần Càn", chinese: "乾", nature: "Càn vi Thiên",
    summary: "Sự sáng tạo vô hạn, sức mạnh dương cương vô cùng, thời cơ bứt phá.",
    interpretation: "Quẻ Thuần Càn biểu thị sức mạnh tự nhiên vĩ đại, rồng bay lượn trên trời. Cần kiên trì theo đường chính trực, biết lui biết tiến đúng lúc để tránh kiêu ngạo thất bại.",
    lineInterpretations: [
      "Hào 1: Rồng còn ẩn nấp, chưa nên hành động vội vàng.",
      "Hào 2: Rồng xuất hiện ở đồng ruộng, bắt đầu có quý nhân giúp đỡ.",
      "Hào 3: Người quân tử hoạt bát siêng năng suốt ngày, ban đêm lo sợ, cẩn thận không lỗi.",
      "Hào 4: Rồng có lúc nhảy vọt ở vực sâu, linh hoạt thích ứng thời biến phức tạp.",
      "Hào 5: Rồng bay trên trời, thời kỳ huy hoàng cực thịnh, đại cát đại lợi.",
      "Hào 6: Rồng hối tiếc vì bay quá cao, quá cương liệt tất sẽ suy yếu bại vong."
    ]
  },
  "1_2": {
    upper: 1, lower: 2, name: "Thiên Trạch Lý", chinese: "履", nature: "Thiên Trạch Lý",
    summary: "Dẫm lên đuôi cọp, cần bước chân cẩn trọng, lễ nghĩa đứng đầu.",
    interpretation: "Quẻ Lý khuyên ta phải tôn trọng lễ pháp, cẩn thận trọng bước đi. Đi sau người mạnh hay dẫm đuôi cọp mà không bị cắn là nhờ sự khôn khéo ôn hòa, nhu thuận dốc lòng.",
    lineInterpretations: [
      "Hào 1: Đi đứng giản dị, giữ nguyên sơ tâm không lỗi.",
      "Hào 2: Đường đi bằng phẳng dễ dàng, u tĩnh cô độc giữ tiết tháo cát tường.",
      "Hào 3: Sức mọn mà muốn làm việc lớn, bước nhầm dẫm đuôi cọp dễ bị hại.",
      "Hào 4: Dẫm đuôi cọp lăng xăng sợ hãi, nhưng cuối cùng nhờ cẩn trọng vẫn cát tường.",
      "Hào 5: Quyết đoán bước đi cương quyết nhưng cần phòng ngừa hiểm nguy ẩn giấu.",
      "Hào 6: Xem xét kỹ hành trình trước đó, nếu tròn vẹn không tì vết tất đại cát."
    ]
  },
  "1_3": {
    upper: 1, lower: 3, name: "Thiên Hỏa Đồng Nhân", chinese: "同人", nature: "Thiên Hỏa Đồng Nhân",
    summary: "Đồng cam cộng khổ, hợp tác hòa hợp với mọi người ngoại dã ngoại nội.",
    interpretation: "Đồng Nhân chỉ sự đại đồng, hợp lực hướng tới mục đích lớn. Việc công minh chính trực, không tư tâm cục bộ sẽ kết nối vạn người vượt qua sông lớn hiểm trở.",
    lineInterpretations: [
      "Hào 1: Gặp gỡ đồng lòng ngay cửa ngõ, công tâm không tì vết.",
      "Hào 2: Đồng lòng bó hẹp trong dòng họ phe cánh, là điềm xấu tiểu nhân.",
      "Hào 3: Phục binh nơi rừng rậm, tư tâm nghi kỵ hại người tất hoài công.",
      "Hào 4: Trèo lên tường thành định công kích nhưng biết dừng lại nghe điều phải, vô sự.",
      "Hào 5: Cùng chí hướng trước khóc sau cười, vượt khó khăn trùng trùng gặp lại tri kỷ.",
      "Hào 6: Gặp gỡ đồng lòng ở vùng biên ngoại, tuy không mặn mà nhưng giữ được an hòa."
    ]
  },
  "1_4": {
    upper: 1, lower: 4, name: "Thiên Lôi Vô Vọng", chinese: "無妄", nature: "Thiên Lôi Vô Vọng",
    summary: "Thuận theo tự nhiên, chân thành không chuẩn bị giả dối u ám.",
    interpretation: "Vô Vọng dạy việc sống ngay thẳng, tự nhiên chân chất, không vọng động ham muốn hư vinh. Hãy để sự việc diễn tiến chân phương, hành động trái lẽ trời tất rước họa vào thân.",
    lineInterpretations: [
      "Hào 1: Cứ vững bước chân thành tiến lên thì gặp cát lợi.",
      "Hào 2: Cấy cày không mưu tính gặt hái vội vã, thuận lẽ tự nhiên tất được lợi.",
      "Hào 3: Tai họa bất ngờ ập đến, kẻ buộc trâu đi mất, người qua đường lại gánh tiếng oan.",
      "Hào 4: Giữ vững chính đạo sắt son, tai qua nạn khỏi vô sự.",
      "Hào 5: Gặp bệnh bất lường đừng dùng thuốc bừa bãi, tự khắc bệnh sẽ qua đi.",
      "Hào 6: Thời cơ đã hết, vọng động tiến công vô ích chỉ chuốc lấy sai lầm."
    ]
  },
  "1_5": {
    upper: 1, lower: 5, name: "Thiên Phong Cấu", chinese: "姤", nature: "Thiên Phong Cấu",
    summary: "Sự gặp gỡ bất ngờ, phòng ngừa những thế lực ngầm phát sinh phá hoại.",
    interpretation: "Quẻ Cấu răn đe sự thâm nhập âm thầm của các yếu tố tiêu cực lẻ tẻ dần tích tụ phá hủy thành trì kiên cố. Cần tỉnh táo ứng phó sự quyến rũ, cợt nhả nông nổi ban đầu.",
    lineInterpretations: [
      "Hào 1: Cần kìm giữ ngăn chặn xu hướng tiêu cực từ lúc manh nha bằng phanh đồng.",
      "Hào 2: Trong giỏ sẵn cá, bao dung việc nội bộ tránh để rò rỉ ngoại bang dòm ngó.",
      "Hào 3: Đi đứng khó khăn không yên vị, nhưng nhờ thận trọng mà không mang họa lớn.",
      "Hào 4: Bể nước rỗng tuếch không có cá, do xa rời quần chúng nhân dân sinh oán hận.",
      "Hào 5: Dùng lá dưa bao bọc quả ngọc châu báu, che giấu tài năng tự nhiên trời rủ lòng ban ơn cát tường.",
      "Hào 6: Gặp gỡ bằng sừng nhọn hoắt chống đối lẫn nhau, tuy cô độc phiền muộn nhưng không phạm lỗi nặng."
    ]
  },
  "1_6": {
    upper: 1, lower: 6, name: "Thiên Thủy Tụng", chinese: "訟", nature: "Thiên Thủy Tụng",
    summary: "Bất đồng tranh chấp, nên dừng lại tìm trung gian hòa giải tránh kiện cáo.",
    interpretation: "Tụng là tranh chấp, kiện tụng. Nội hiềm oán ngoại cương liệt biểu thị sự bế tắc mâu thuẫn. Nên biết điểm dừng, lấy đức hòa giải làm đầu thay vì theo đuổi chiến thắng ảo vọng.",
    lineInterpretations: [
      "Hào 1: Tranh chấp nhỏ nhặt nên sớm bỏ qua, tuy tai tiếng nhẹ nhưng thu về an yên.",
      "Hào 2: Thua kiện tháo lui ẩn mình tránh xa hiểm họa, không nên cứng đầu hại thân.",
      "Hào 3: Giữ gìn phước lộc kế thừa từ xưa, tránh khoe mẽ tranh đoạt kẻo rước họa.",
      "Hào 4: Không thể kiện tiếp, đổi ý tuân theo mệnh trời an phận thủ thường, cát tường.",
      "Hào 5: Kiện cáo phân định rõ ràng bởi bậc minh quân chính trực đầy đức độ, đại cát.",
      "Hào 6: Thắng kiện được ban đai ngọc nhưng trước khi ngày tàn lại bị đoạt đi ba lần, nhục nhã."
    ]
  },
  "1_7": {
    upper: 1, lower: 7, name: "Thiên Sơn Độn", chinese: "遯", nature: "Thiên Sơn Độn",
    summary: "Rút lui ẩn dật, nhường bước âm thầm để bảo toàn nguyên khí tài lực.",
    interpretation: "Độn nghĩa là lui ẩn dật bảo toàn hiền tài khi tà khí đang thịnh vượng lấn át. Rút lui ở đây là hành động chủ động khôn ngoan chứ không phải hèn nhát thất bại.",
    lineInterpretations: [
      "Hào 1: Rút lui muộn màng ở đuôi nguy hiểm, không nên mạo hiểm thực hiện việc lớn.",
      "Hào 2: Trói chặt chí hướng quyết tâm bằng da trâu vàng vàng óng, kiên định không đổi.",
      "Hào 3: Rút lui còn vướng bận lo toan nợ nần, trong lòng lo lắng bất an chỉ nên làm việc nhỏ.",
      "Hào 4: Rút lui vui vẻ tao nhã, người quân tử gặp cát lành, kẻ tiểu nhân ôm oán hờn phá bĩnh.",
      "Hào 5: Rút lui đúng thời điểm huy hoàng ôn hòa, giữ trọn nhân nghĩa cát tường.",
      "Hào 6: Rút lui cực kỳ thanh cao thoải mái ngoài vòng cương tỏa, đại cát lợi không gì bằng."
    ]
  },
  "1_8": {
    upper: 1, lower: 8, name: "Thiên Địa Bĩ", chinese: "否", nature: "Thiên Địa Bĩ",
    summary: "Thời bế tắc, âm dương cách trở xa cách mịt mờ khó tương thông tương sinh.",
    interpretation: "Bĩ chỉ thời kỳ bế tắc u tối, tiểu nhân đắc chí hiền nhân lánh đời. Người quân tử lúc này cần thu mình dưỡng đức, tránh phô trương và tỉnh táo ứng phó cảnh khó khăn tạm thời.",
    lineInterpretations: [
      "Hào 1: Nhổ cỏ dạt cả rễ liên đới nâng đỡ nhau vượt qua bế tắc hồi đầu, cát tương.",
      "Hào 2: Bao dung nâng đỡ tiểu nhân nhu thuận, người quân tử nhẫn nại ẩn mình hanh thông.",
      "Hào 3: Gánh chịu sự xấu hổ tủi nhục che giấu tội lỗi, tiểu nhân tìm cách xu nịnh vô ích.",
      "Hào 4: Có mệnh trời ban truyền hạnh phúc công minh, xóa bỏ bế tắc cùng bằng hữu đồng lòng cát tường.",
      "Hào 5: Xóa bỏ bế tắc hoàn thành đại nghiệp, luôn tự vấn cảnh giác ví như buộc chặt gốc dâu tằm.",
      "Hào 6: Bế tắc đổ nhào chấm dứt hoàn toàn, sau cơn mưa trời lại sáng rực rỡ vui sướng vô ngần."
    ]
  },

  // 2. ĐOÀI (Lake) combinations
  "2_1": {
    upper: 2, lower: 1, name: "Trạch Thiên Quải", chinese: "夬", nature: "Trạch Thiên Quải",
    summary: "Quyết đoán loại trừ cái xấu ác, hành xử minh bạch cẩn ngôn.",
    interpretation: "Quải là quyết liệt bài trừ tà ác, hành động nhanh gọn dứt khoát nhưng phải cực kỳ cởi mở quang minh chính đại, tránh bạo lực áp chế mù quáng.",
    lineInterpretations: [
      "Hào 1: Cậy thế đi đầu mà chưa đủ thực lực dũng khí, tất bại oán thán.",
      "Hào 2: Luôn phòng bị lo lắng kêu gọi canh phòng cẩn mật đêm ngày, dù nguy hiểm vẫn bình an vô sự.",
      "Hào 3: Gương mặt đầy vết trầy sẹo lầm lũi hành động, dù đồng nghiệp xa lánh vẫn trung trinh vô tội.",
      "Hào 4: Mông đau đau đớn khó ngồi yên vị, muốn chạy lên trước mà không có người dẫn dắt vô ích.",
      "Hào 5: Nhổ bỏ cỏ dại kiên quyết dứt khoát trung dung, bước đi vững vàng vô sự khốn đốn.",
      "Hào 6: Không còn tiếng kêu cứu cứu vớt từ phía trên, tai họa giáng xuống kết thúc u ám không cứu vãn."
    ]
  },
  "2_2": {
    upper: 2, lower: 2, name: "Thuần Đoài", chinese: "兌", nature: "Đoài vi Trạch",
    summary: "Niềm vui chân thành, giao tiếp hòa nhã đầy tính xây dựng tích cực.",
    interpretation: "Thuần Đoài là hai cái đầm liền kề tương trợ nguồn nước. Con người giao tiếp chân thành cởi mở tạo sự đồng cảm sâu sắc thúc đẩy phát triển lâu dài hài hòa.",
    lineInterpretations: [
      "Hào 1: Niềm vui thanh nhã chính trực hòa đồng sâu sắc, cát tường.",
      "Hào 2: Chân thành chia sẻ niềm say mê vui sướng cùng bằng hữu trung trinh tránh xa xu nịnh hèn kém.",
      "Hào 3: Tìm kiếm niềm vui xa hoa cầu cạnh thấp kém bên ngoài, rước lấy oán phiền u uất lâm chung.",
      "Hào 4: Cân nhắc đắn đo giữa niềm vui thanh nhã hay tầm thường, nhanh chóng rũ bỏ cám dỗ cát tường.",
      "Hào 5: Tin tưởng thái quá vào kẻ tiểu nhân gian xảo phỉnh nịnh tất đối diện nguy hiểm tột độ.",
      "Hào 6: Tìm cách lôi kéo phô trương niềm vui kích động người khác hùa theo mình, rơi vào thảm cảnh vô định."
    ]
  },
  "2_3": {
    upper: 2, lower: 3, name: "Trạch Hỏa Cách", chinese: "革", nature: "Trạch Hỏa Cách",
    summary: "Cách mạng thay đổi đổi mới cải tổ cơ cấu cũ nát trì trệ lỗi thời.",
    interpretation: "Cách chỉ sự cải cách thay cũ đổi mới triệt để khi thời điểm chín muồi. Cải cách phải công tâm, vì đại cuộc mang niềm tin yêu trọn vẹn của đông đảo nhân dân hưởng ứng.",
    lineInterpretations: [
      "Hào 1: Dùng da trâu buộc chặt kiên cường chuẩn bị nền móng vững chắc chưa vội xông pha.",
      "Hào 2: Ngày thực hiện cải cách đã đến bắt đầu hành quân cải tổ đem lại vinh quang oanh liệt.",
      "Hào 3: Bàn bạc bàn thảo việc cách mạng ba lần thận trọng mới ra quân gặt hái thành công tránh nông nổi.",
      "Hào 4: Niềm tin cải cách đã thấu trời xanh, hành động dũng khí gạt bỏ hoài nghi đại cát đại lợi.",
      "Hào 5: Bậc đại nhân biến đổi dũng mãnh như cọp rằn, không cần bói toán cũng hiển lộ tài năng sáng lạn.",
      "Hào 6: Người quân tử đổi mới uyển chuyển tựa báo gấm, kẻ tiểu nhân cũng đổi sắc mặt phục tùng ôn hòa."
    ]
  },
  "2_4": {
    upper: 2, lower: 4, name: "Trạch Lôi Tùy", chinese: "隨", nature: "Trạch Lôi Tùy",
    summary: "Thuận theo, thích ứng uyển chuyển kịp thời với hoàn cảnh thời cuộc chuyển đổi.",
    interpretation: "Tùy là thuận ứng theo chân lý, thuận thời thích ứng. Cần biết lắng nghe ý chí chung, từ bỏ định kiến giữ lòng thành kính tôn trọng hiền tài nâng đỡ sự nghiệp.",
    lineInterpretations: [
      "Hào 1: Quan điểm chuyển biến rộng mở giao thiệp chân thành phóng khoáng gặp nhiều may mắn.",
      "Hào 2: Vướng bận bảo bọc con trẻ thơ dại mà đánh mất cơ duyên gặp bậc đại hiền trượng phu quân tử.",
      "Hào 3: Gắn bó với bậc đại phu quân tử dứt khoát rời bỏ thói hư tật xấu trẻ thơ đạt điều mong ước.",
      "Hào 4: Nhờ phục tùng gặt hái thành quả oanh liệt nhưng cần giữ lòng khiêm hạ không lấn lướt cấp trên.",
      "Hào 5: Tin tưởng mãnh liệt vào điều chân chính tốt đẹp sáng ngời, cuộc sống hanh thông viên mãn.",
      "Hào 6: Bị ràng buộc trói chặt nghĩa tình sâu thẳm, thành tâm thờ cúng tổ tiên củng cố gia môn thịnh vượng."
    ]
  },
  "2_5": {
    upper: 2, lower: 5, name: "Trạch Phong Đại Quá", chinese: "大過", nature: "Trạch Phong Đại Quá",
    summary: "Quá tải áp lực trầm trọng nặng nề, cột kèo lung lay cần chống đỡ cấp bách.",
    interpretation: "Đại Quá cảnh báo trạng thái quá tải cực hạn gánh vác trách nhiệm vượt tầm. Đòi hỏi tinh thần quả cảm kiên quyết đương đầu gian nguy, hi sinh cái nhỏ cứu cái lớn vững bền.",
    lineInterpretations: [
      "Hào 1: Lót chiếu bằng cỏ tranh mềm mượt dưới chân, khởi đầu việc khó vô cùng cẩn trọng không sai sót.",
      "Hào 2: Cây dương khô cằn bỗng đâm chồi nảy lộc tươi tốt, người già lấy vợ trẻ tràn đầy sinh khí.",
      "Hào 3: Cột kèo chính gãy đổ nghiêng ngả tai họa trầm trọng giáng xuống đầu không thể cứu vãn.",
      "Hào 4: Cột kèo chính được nâng đỡ gia cố kiên cố vững chãi cát tường, phòng ngừa tư tâm mưu lợi phi pháp.",
      "Hào 5: Cây dương khô héo nở hoa khoe sắc nhất thời rồi lụi tàn chóng vánh, không thực tế bền lâu.",
      "Hào 6: Cố vượt qua sông sâu nước ngập đầu lút cổ tuy mạo hiểm hi sinh nhưng tiết tháo sáng bừng không lỗi."
    ]
  },
  "2_6": {
    upper: 2, lower: 6, name: "Trạch Thủy Khốn", chinese: "困", nature: "Trạch Thủy Khốn",
    summary: "Cảnh khốn cùng bế tắc cùng cực, thử thách bản lĩnh bản chí trung trinh vượt khó.",
    interpretation: "Khốn là đầm lầy cạn kiệt nguồn nước. Biểu thị nghịch cảnh bủa vây gian nan bế tắc tột cùng. Hãy dùng nghị lực cứng cỏi không nản chí âm thầm tu dưỡng vượt trầm luân.",
    lineInterpretations: [
      "Hào 1: Ngồi ủ rũ u sầu dưới gốc cây khô cằn hiểm trở, tinh thần sa sút ba năm mờ mịt chưa thoát.",
      "Hào 2: Khốn đốn giữa tiệc rượu xa hoa đầy áp lực, giữ vững trung trinh thành kính tất tai qua nạn khỏi cát lành.",
      "Hào 3: Bị khốn bởi đá sỏi bụi rậm gai góc bước vào nhà không thấy bóng vợ hiền hung hiểm bủa vây.",
      "Hào 4: Đến giúp chậm trễ lảo đảo trên cỗ xe vàng lộng lẫy tuy khó khăn bước đầu nhưng kết cục viên mãn.",
      "Hào 5: Bị hành hình cắt mũi chặt chân bởi kẻ gian ác nhưng nhờ giữ lòng thành kính cuối cùng nhận phước lành trời ban.",
      "Hào 6: Khốn bởi dây leo chằng chịt rậm rạp ăn năn hối lỗi dũng cảm tiến lên dứt bỏ u ám cát tường."
    ]
  },
  "2_7": {
    upper: 2, lower: 7, name: "Trạch Sơn Hàm", chinese: "咸", nature: "Trạch Sơn Hàm",
    summary: "Cảm ứng chân thành sâu sắc tình yêu đôi lứa đối ngoại hữu hảo.",
    interpretation: "Hàm chỉ sự cảm thông gắn kết tự nhiên vô tư giữa con người với nhau. Giữ lòng thanh khiết không mưu toan vụ lợi thu phục lòng người tìm kiếm tri âm hòa hợp hạnh phúc.",
    lineInterpretations: [
      "Hào 1: Cảm ứng manh nha chuyển động ở ngón chân cái bên dưới, ý định ban sơ nhỏ bé tốt lành.",
      "Hào 2: Cảm ứng dâng lên ở bắp chân bồn chồn muốn bước đi lội sông, khuyên nên kiên nhẫn tĩnh tại chờ thời.",
      "Hào 3: Cảm ứng dâng lên ở đùi ham hố hành động theo đuổi người khác một cách nịnh bợ gian nan.",
      "Hào 4: Cảm ứng dâng lên ở tim bồn chồn xao xuyến liên hồi, giữ vững chính đạo bằng hữu trung thành nâng bước chân.",
      "Hào 5: Cảm ứng dâng lên ở sau gáy dửng dưng lạnh nhạt, tuy thiếu mặn nồng sâu sắc nhưng vô ưu không lỗi lầm.",
      "Hào 6: Cảm ứng hời hợt chóp lưỡi má môi phô trương lời nói rỗng tuếch không thật tâm."
    ]
  },
  "2_8": {
    upper: 2, lower: 8, name: "Trạch Địa Tụy", chinese: "萃", nature: "Trạch Địa Tụy",
    summary: "Tụ họp tập hợp sức người sức của, liên kết sức mạnh đoàn thể vĩ đại.",
    interpretation: "Tụy là quần tụ hội ngộ sum vầy. Nước chảy về đầm trũng màu mỡ dồi dào tài lộc. Cần cẩn trọng phòng ngừa bất trắc chia rẽ từ nội bộ củng cố đoàn kết sắt son vững bền.",
    lineInterpretations: [
      "Hào 1: Lòng muốn tụ họp nhưng hoang mang do dự kêu gọi đồng minh dang rộng vòng tay che chở cười vui cát lành.",
      "Hào 2: Được lôi kéo dẫn dắt hội tụ ôn hòa chân thành hiến dâng lễ vật giản dị cầu cúng tổ tiên phúc lộc.",
      "Hào 3: Muốn tụ họp nhưng thở dài cô độc dạo chơi một mình hành động không mang oán thù lỗi lầm nhẹ nhàng.",
      "Hào 4: Đứng ra gánh vác tổ chức tụ họp thành công mang đại cát lợi không ngờ vô sự hiềm khích oán hận.",
      "Hào 5: Hội tụ mọi người đứng trên cương vị cao quý tôn nghiêm nếu chưa có uy tín trọn vẹn hãy kiên trì đức độ.",
      "Hào 6: Thở than khóc lóc tủi hổ do cảm thấy cô độc xa cách bên lề buổi tụ họp lớn nhưng tinh thần tiến bộ không lỗi."
    ]
  },

  // 3. LY (Fire) combinations
  "3_1": {
    upper: 3, lower: 1, name: "Hỏa Thiên Đại Hữu", chinese: "大有", nature: "Hỏa Thiên Đại Hữu",
    summary: "Sở hữu dồi dào phong phú, thời kỳ hưng thịnh tài lộc danh vọng tỏa sáng.",
    interpretation: "Đại Hữu là mặt trời chiếu rọi muôn phương sưởi ấm vạn vật đất đai trù phú. Giàu sang phú quý rực rỡ cần biết khiêm tốn giúp đỡ người yếu thế tích lũy công đức sâu dày dài lâu.",
    lineInterpretations: [
      "Hào 1: Không liên hệ qua lại với thói xấu hại người kiêu căng tự phụ giữ mình bình an vượt sóng dữ.",
      "Hào 2: Dùng cỗ xe lớn kiên cố vận chuyển tiền tài châu báu đi khắp muôn nơi hanh thông vô sự.",
      "Hào 3: Bậc vương công quý tộc hiến dâng báu vật lên thiên tử chí khí đại lượng tiểu nhân rắp tâm không thể làm.",
      "Hào 4: Biết hạn chế danh vọng quyền thế phô trương rực rỡ của mình tránh ganh ghét vô hại.",
      "Hào 5: Giữ lòng chân thành tín nghĩa uy nghiêm ôn hòa thu phục lòng người khiến ai nấy nể phục kính trọng.",
      "Hào 6: Có trời phù hộ giúp đỡ dồi dào che chở hanh thông vẹn toàn cát tường đại lợi."
    ]
  },
  "3_2": {
    upper: 3, lower: 2, name: "Hỏa Trạch Khuê", chinese: "睽", nature: "Hỏa Trạch Khuê",
    summary: "Sự phân tranh chia rẽ trái ngược bất đồng ý kiến sâu sắc mâu thuẫn.",
    interpretation: "Khuê chỉ cảnh mỗi người nhìn một hướng bất hòa ly tán lửa bốc lên trên đầm trôi xuống thấp. Chỉ nên mưu cầu việc nhỏ nhặt, biết tìm kiếm tương đồng trong dị biệt hài hòa.",
    lineInterpretations: [
      "Hào 1: Ngựa chạy mất đừng săn đuổi tự khắc sẽ trở về giữ lòng thanh tịnh gặp ác nhân tránh tranh chấp khôn ngoan.",
      "Hào 2: Gặp gỡ bất ngờ tri kỷ tri âm trong ngõ hẹp u tối u u u u nhưng chính trực không lỗi lầm.",
      "Hào 3: Chiếc xe bị kéo lùi lết bò tã tơi tóc tai bị cắt cụt trán bị thích chữ tuy khởi đầu tủi nhục sau cùng viên mãn.",
      "Hào 4: Khốn khổ u u u cô độc gặp bậc đại hiền tâm đầu ý hợp giao hảo chân thành đồng lòng gạt bỏ hiểm nguy.",
      "Hào 5: Người trong họ hân hoan tháo gỡ hiểu lầm ăn miếng thịt ngọt ngào xua tan mây mù hoài nghi tột cùng.",
      "Hào 6: Nhìn lầm người thành heo sình bùn đất quỷ dữ muốn bắn tên nhưng nhận ra bằng hữu cười vui sum họp cát lợi."
    ]
  },
  "3_3": {
    upper: 3, lower: 3, name: "Thuần Ly", chinese: "離", nature: "Ly vi Hỏa",
    summary: "Lửa chiếu rực rỡ, bám víu nương tựa vào chính đạo sáng suốt soi đường.",
    interpretation: "Thuần Ly biểu thị ánh sáng trí tuệ bừng cháy nhưng lửa cần nương tựa vào củi để tồn tại bền lâu. Con người cần bám víu nương cậy lẽ phải, sống hiền hòa nuôi dưỡng nội lực.",
    lineInterpretations: [
      "Hào 1: Bước chân khởi đầu lúng túng chồng chéo đan xen cần cung kính nghiêm cẩn tránh lệch hướng sai đường cát lành.",
      "Hào 2: Ánh sáng màu vàng trung dung dung hòa rực rỡ biểu thị phúc lộc công danh hiển hách đại cát.",
      "Hào 3: Ánh chiều tà le lói không múa hát vui sướng gảy đàn lại thở than tuổi già rên rỉ hung hiểm sầu não.",
      "Hào 4: Ánh sáng bừng lên đột ngột đốt cháy chóng vánh rồi lụi tàn tựa như không có chốn dung thân đau đớn.",
      "Hào 5: Lệ tuôn như mưa thở than sầu u sầu thảm cảnh sau biến động lớn từ đó bừng tỉnh thức ngộ cát lành.",
      "Hào 6: Quân vương ra trận phạt kẻ cầm đầu hung ác tha bổng đồng bọn răn đe kẻ ác chấn hưng đất nước vững vàng."
    ]
  },
  "3_4": {
    upper: 3, lower: 4, name: "Hỏa Lôi Phệ Hạp", chinese: "噬嗑", nature: "Hỏa Lôi Phệ Hạp",
    summary: "Cắn qua trở ngại vật cản phá vỡ u tối thiết lập luật pháp phân minh.",
    interpretation: "Phệ Hạp chỉ cảnh miệng mím chặt cắn qua vật cản cứng ngắc. Cần dùng biện pháp mạnh mẽ nghiêm minh luật pháp rạch ròi phân xử thấu tình đạt lý trừng phạt tà ác.",
    lineInterpretations: [
      "Hào 1: Chân bị kẹp chặt trong gông xiềng gỗ gãy gãy chân hạn chế bước đi sai lầm ban sơ không họa hại.",
      "Hào 2: Cắn miếng da luộc mềm ngập sâu tận mũi thâm nhập thuận lợi công tâm trị tội tà ác dễ dàng.",
      "Hào 3: Cắn miếng thịt khô săn cứng vấp phải chất độc nhẹ tủi oán hờn tủi nhục của kẻ ác nhưng tự thân vô tội.",
      "Hào 4: Cắn cọng xương sườn dai nhách cứng cáp nhận được mũi tên bằng sắt vàng ròng kiên trì vượt khó cát lợi.",
      "Hào 5: Cắn miếng thịt nạc khô vàng óng dẻo mềm nhận vàng ròng ý chí sắt bén xử lý chính trực vô ưu không lỗi.",
      "Hào 6: Đeo gông xiềng quá nặng nề bướng bỉnh bịt tai không nghe lời phải răn đe thảm khốc kết cục bại vong."
    ]
  },
  "3_5": {
    upper: 3, lower: 5, name: "Hỏa Phong Đỉnh", chinese: "鼎", nature: "Hỏa Phong Đỉnh",
    summary: "Cái vạc đồng tôn quý, đổi mới triệt để nuôi dưỡng hiền tài lập nghiệp.",
    interpretation: "Đỉnh tượng trưng cho cơ đồ quốc gia vương quyền tôn quý. Sử dụng nhân tài phục hưng văn hóa, cải tổ sinh hoạt nuôi dưỡng đạo đức nhân văn sâu sắc phước lộc tràn đầy.",
    lineInterpretations: [
      "Hào 1: Lật ngược cái vạc cũ nát đổ hết chất bẩn cặn bã lấy vợ lẽ sinh con nối dõi tông đường tiến bộ không lỗi.",
      "Hào 2: Trong vạc đầy thức ăn thơm ngon bổ dưỡng bằng hữu ganh ghét oán hờn nhưng tự thân vững vàng vô ưu đại cát.",
      "Hào 3: Tai vạc bị hư hỏng khó di chuyển chất béo ngọc thực không được dâng lên mưa đổ dập tắt lửa oán phiền rồi cũng cát cát.",
      "Hào 4: Chân vạc đột ngột gãy đổ đổ tràn hết canh ngọc thực quý giá hoàng gia tủi nhục vô cùng nguy hiểm.",
      "Hào 5: Tai vạc bằng vàng ròng rực rỡ quai vạc bằng đồng kiên cố bền bỉ giữ vững trung dung cát tường lập nghiêp cát lợi.",
      "Hào 6: Quai vạc bằng ngọc quý ngọc bích thanh tao hài hòa ôn nhu điều phối đại cát hanh thông vô sự phiền lụy."
    ]
  },
  "3_6": {
    upper: 3, lower: 6, name: "Hỏa Thủy Vị Tế", chinese: "未濟", nature: "Hỏa Thủy Vị Tế",
    summary: "Chưa hoàn thành, giai đoạn chuẩn bị bước ngoặt quyết định cuộc đời.",
    interpretation: "Vị Tế là lửa trên nước dưới không tương giao giúp đỡ lẫn nhau. Mọi việc chưa ngã ngũ hoàn tất, đòi hỏi sự kiên nhẫn tích cực vững tay chèo tránh sơ suất phút cuối.",
    lineInterpretations: [
      "Hào 1: Con chồn nhỏ cố vượt sông nước chảy siết bị ướt sũng cái đuôi oán oán thán non nớt dại khờ bất lợi.",
      "Hào 2: Kéo lùi bánh xe kìm hãm phanh lại giữ vững ý chí chính trực âm thầm chờ thời đại cát phi thường.",
      "Hào 3: Việc chưa thành vội mạo hiểm tiến công gieo mình hiểm trở thảm oán thán nên dừng lại lập liên minh tốt hơn.",
      "Hào 4: Giữ vững quyết tâm chính trực đại phá quỷ phương ba năm oanh liệt nhận phần thưởng đất nước phồn vinh.",
      "Hào 5: Ánh sáng chính đạo rực rỡ mang niềm tin yêu trọn vẹn của quần chúng nhân tâm huy hoàng đại cát.",
      "Hào 6: Vui say tiệc rượu nâng ly sảng khoái nhưng đừng để ngập chóp đầu say mèm mất đi sự tự chủ uy nghiêm bại vong."
    ]
  },
  "3_7": {
    upper: 3, lower: 7, name: "Hỏa Sơn Lữ", chinese: "旅", nature: "Hỏa Sơn Lữ",
    summary: "Lữ khách đi xa cư trú tạm thời, hành xử thích nghi khôn khéo ôn hòa.",
    interpretation: "Lữ chỉ cảnh cô độc đất khách quê người trôi nổi lênh đênh núi đứng im lửa rực trên đầu cháy đi mất. Bản thân cần khiêm tốn dốc lòng an phận thủ thường mới tránh tai ương rình dập.",
    lineInterpretations: [
      "Hào 1: Trôi nổi lênh đênh vướng mắc việc nhỏ nhặt hẹp hòi rẻ rúng tự rước họa rác rưởi vào mình sầu u tủi nhục.",
      "Hào 2: Đến trọ khách sạn tiện nghi mang theo tiền của dồi dào có tôi tớ trung thành tận tụy giúp đỡ bình an cát cát.",
      "Hào 3: Đốt cháy quán trọ mất đi người tôi tớ đồng cam cộng khổ lâm nguy bế tắc rạn nứt sâu sắc oán thán hiểm nghèo.",
      "Hào 4: Cư trú tạm thời có nơi dung thân kiếm được rìu sắt dọn sạch gai góc nhưng lòng vẫn hoang mang u sầu khôn nguôi.",
      "Hào 5: Bắn hạ chim trĩ rừng hoang dã một mũi tên đi xuyên suốt mất mũi tên sáp cốt cuối cùng nhận được phong tước quan cao.",
      "Hào 6: Chim bay mất tổ ấm cháy rực rỡ cười vui trước khóc thét sau bất cẩn làm mất bò ở nước láng giềng đại hung thảm sầu."
    ]
  },
  "3_8": {
    upper: 3, lower: 8, name: "Hỏa Địa Tấn", chinese: "晉", nature: "Hỏa Địa Tấn",
    summary: "Tiến lên tỏa sáng diện kiến minh quân, sự nghiệp thăng hoa thịnh đạt rực rỡ.",
    interpretation: "Tấn là vươn vai tiến bước mặt trời mọc từ lòng đất dâng cao ấm áp soi sáng rực rỡ muôn phương. Giai đoạn thuận lợi thăng quan tiến chức danh vọng gõ cửa mọi nhà.",
    lineInterpretations: [
      "Hào 1: Muốn tiến lên nhưng bị ngăn trở lùi lại giữ lòng khoan dung nhân ái chờ thời vô họa lo âu u sầu sầu.",
      "Hào 2: Tiến lên trong u u sầu sầu lo sợ hồi hộp gặp được từ mẫu ban ơn ban ngọc quý phúc lộc tràn đầy.",
      "Hào 3: Được đông đảo quần chúng nhân dân tin yêu ủng hộ cùng tiến bước vững vàng xua tan hiềm oán hận.",
      "Hào 4: Tiến lên như bầy chuột đồng tích trữ tham lam xảo quyệt mưu cầu lợi bất chính nguy khốn tai ương rình dập.",
      "Hào 5: Hối hận tiêu tan đừng lo lắng chuyện mất mát được thua tiến lên gặt hái thành quả rực rỡ huy hoàng cát lợi.",
      "Hào 6: Tiến lên dùng sừng nhọn hoắt dẹp loạn phạt ác ở thành trì biên cương tuy nguy hiểm nhưng cuối cùng cát vô sự."
    ]
  },

  // 4. CHẤN (Thunder) combinations
  "4_1": {
    upper: 4, lower: 1, name: "Lôi Thiên Đại Tráng", chinese: "大壯", nature: "Lôi Thiên Đại Tráng",
    summary: "Sức mạnh bừng lên vĩ đại cường tráng cực thịnh, cần kiềm chế bản tính nóng nảy.",
    interpretation: "Đại Tráng khuyên ta sở hữu thế lực sấm sét vang lừng trên bầu trời. Không nên cậy thế bạo lực kiêu ngạo lấn át, sừng dê vướng giậu mỏng khó gỡ hung hiểm ẩn tàng.",
    lineInterpretations: [
      "Hào 1: Sức mạnh biểu lộ thô bạo nơi ngón chân đòi xông pha vội vã tất chuốc lấy nguy hại bế tắc.",
      "Hào 2: Giữ vững chính đạo trung dung không kiêu ngạo bước đi ôn hòa đem lại cát tường to lớn.",
      "Hào 3: Kẻ tiểu nhân cậy sức mạnh bừa bãi vướng sừng dê vào hàng rào gai góc giãy giụa u oán người hiền tài biết kiềm chế vô sự.",
      "Hào 4: Hàng rào gai góc đổ sụp trâu vàng kéo xe lướt băng qua đường rộng thênh thang uy thế hiển hách vô ưu bế tắc.",
      "Hào 5: Đánh mất dê dễ dàng ở đồng cỏ ho ho dã ngoại tinh thần đổi mới dứt khoát hối hận tiêu tan u sầu tột bực vô sự.",
      "Hào 6: Sừng dê mắc cứng vào hàng rào không thể lùi cũng chẳng thể tiến không lối thoát biết dừng lại tự vấn mới yên."
    ]
  },
  "4_2": {
    upper: 4, lower: 2, name: "Lôi Trạch Quy Muội", chinese: "歸妹", nature: "Lôi Trạch Quy Muội",
    summary: "Gả em gái, mối quan hệ sai lệch danh phận không rạch ròi cần cẩn trọng kết cục.",
    interpretation: "Quy Muội cảnh báo mâu thuẫn lộn xộn trong quản trị đối nhân xử thế tình cảm lệch pha danh phận đảo điên khởi đầu hào hứng kết cục dở dang u sầu.",
    lineInterpretations: [
      "Hào 1: Em gái gả làm thiếp thứ nhu thuận gánh vác việc nhà nâng đỡ khập khiễng bước đi cát lành cát lợi.",
      "Hào 2: Người chột mắt chăn đơn gối chiếc vẫn giữ trọn lòng chung thủy sắt son trong u tối chờ đợi.",
      "Hào 3: Tìm cách gả sớm làm nô tì hầu hạ thấp kém quay đầu tìm kiếm danh phận chính trực hơn tránh tủi nhục.",
      "Hào 4: Lỡ thì con gái muộn màng gả muộn giữ trọn danh dự tiết hạnh cuối cùng tìm được bến đỗ bình yên đại cát.",
      "Hào 5: Con gái đế vương gả chồng xiêm áo giản dị không rực rỡ như thiếp hầu trăng sắp tròn đầy đẹp đẽ.",
      "Hào 6: Nữ dâng giỏ rỗng rực rỡ không có trái cây nam mổ cừu không có huyết cúng tế gia tiên hời hợt bại vong."
    ]
  },
  "4_3": {
    upper: 4, lower: 3, name: "Lôi Hỏa Phong", chinese: "豐", nature: "Lôi Hỏa Phong",
    summary: "Cực thịnh sung túc tràn trề đỉnh cao, phòng ngừa suy thoái bế tắc sau hoàng hôn.",
    interpretation: "Phong là đỉnh cao rực rỡ như đón mặt trời giữa trưa sấm sét bừng sáng đất trời. Cần tận dụng cống hiến chiếu sáng muôn nơi nhưng hãy chuẩn bị tâm lý đón bóng tối hoàng hôn quy luật vô thường.",
    lineInterpretations: [
      "Hào 1: Gặp gỡ bằng hữu tri âm đồng lòng hợp lực mưu sự lớn suốt mười ngày hanh thông vô sự tranh đoạt oán oán.",
      "Hào 2: Mây mù che khuất nhìn thấy sao Bắc Đẩu giữa ban ngày giữ lòng trung chính sưởi ấm hoài nghi cát cát lành.",
      "Hào 3: Sấm chớp rực rỡ gãy gập cánh tay phải mịt mờ u u u sầu u tối nhưng tự thân vững chải vô tội lỗi.",
      "Hào 4: Mây mù tan biến nhìn thấy sao nhỏ lấp lánh gặp gỡ vương công quý tộc đồng lòng sát cánh cát cát lợi tài lộc hiển hách.",
      "Hào 5: Tập hợp hiền tài đem danh tiếng vang dội công trạng oanh liệt tỏa sáng khắp muôn nơi dâng phước lành cát tường.",
      "Hào 6: Nhà cao cửa rộng nguy nga nhưng hoang vắng lạnh lẽo cô độc tự cô lập bản thân ba năm tăm tối hung hiểm khốn cùng."
    ]
  },
  "4_4": {
    upper: 4, lower: 4, name: "Thuần Chấn", chinese: "震", nature: "Chấn vi Lôi",
    summary: "Sấm vang chớp giật kinh hồn bạt vía, giữ vững nội tâm an định không hoảng hốt bối rối.",
    interpretation: "Thuần Chấn sấm nổ đùng đùng hai lần vang dội. Kẻ hoảng sợ mất vía khóc dở mếu dở người rèn luyện trí dũng vẫn thản nhiên nâng ly uống rượu cúng tế thần rùa bình yên vượt bão giông.",
    lineInterpretations: [
      "Hào 1: Sấm nổ vang trời khiến giật mình sợ hãi tột cùng sau đó cười nói vui sướng sảng khoái đại cát tường.",
      "Hào 2: Sấm dội hiểm trở đối mặt mất mát tiền bạc của cải chạy lên núi cao ẩn náu chín ngày tự khắc thu hồi lại vô sự.",
      "Hào 3: Sấm nổ dồn dập khiến bàng hoàng lúng túng uể oải hành động cẩn thận chấn chỉnh tinh thần tai qua nạn khỏi khốn đốn.",
      "Hào 4: Sấm dội xuống sa lầy lún sâu vào bùn đất nhão nhét tinh thần uể oải tăm tối khó bộc lộ bản lĩnh khí khái lập nghiệp.",
      "Hào 5: Sấm dội hiểm nguy qua lại liên tục đối mặt rủi ro dồn dập giữ vững trung tâm lo toan việc tế lễ bình an.",
      "Hào 6: Sấm dội kinh hoàng khiến mắt lơ đãng nhìn quanh nhìn láng giềng tai họa khôn lường dừng hành động tu dưỡng vô họa loạn."
    ]
  },
  "4_5": {
    upper: 4, lower: 5, name: "Lôi Phong Hằng", chinese: "恆", nature: "Lôi Phong Hằng",
    summary: "Bền bỉ kiên trì thủy chung son sắt, duy trì trật tự gia đạo sự nghiệp vững chãi.",
    interpretation: "Hằng là trường tồn bền bỉ gió thổi sấm vang tương trợ cộng sinh. Khuyên giữ nếp sống nề nếp gia phong kỷ cương sắt son lâu bền, tránh nóng nảy đứng núi này trông núi nọ.",
    lineInterpretations: [
      "Hào 1: Khởi đầu nôn nóng tìm kiếm sự bền vững quá sớm một cách ép buộc chuốc lấy oán oán thán thất bại.",
      "Hào 2: Hối hận tiêu tan nhờ giữ vững trung dung chính trực hành động thích ứng thời cuộc cát lành.",
      "Hào 3: Đức hạnh chao đảo không bền vững rước lấy nhục nhã ê chề bị bằng hữu khinh rẻ oán giận lâm nguy.",
      "Hào 4: Tìm kiếm săn bắn nơi rừng sâu không có muông thú do phương pháp sai lệch thiếu kiên trì đúng nơi oán thán vô ích.",
      "Hào 5: Giữ vững đức bền bỉ theo nề nếp gia phong phụ nữ cát tường nam giới nắm quyền gánh vác lớn gặp nhiều ngăn trở.",
      "Hào 6: Tinh thần dao động lắc lư không yên nôn nóng chấn động dồn dập bất lợi kết cục thảm cảnh đổ vỡ đắng cay."
    ]
  },
  "4_6": {
    upper: 4, lower: 6, name: "Lôi Thủy Giải", chinese: "解", nature: "Lôi Thủy Giải",
    summary: "Xóa bỏ rào cản gỡ nút thắt giải vây khốn cùng, khoan dung tha thứ hòa hợp.",
    interpretation: "Giải nghĩa là cởi trói tháo gỡ khó khăn bế tắc như sấm sét nổ xua tan mây mù đổ mưa mát lành nhuận sắc vạn vật. Hãy hành động mau lẹ tha thứ lỗi lầm cũ khôi phục trật tự an vui.",
    lineInterpretations: [
      "Hào 1: Trở ngại hiểm nguy tiêu tan không phạm sai lầm nhỏ nhặt phục hồi nguyên khí nhanh chóng.",
      "Hào 2: Bắn hạ ba con cáo gian xảo xảo quyệt chui rúc hốc đá nhận mũi tên ròng vàng sắc bén chính trực đại cát.",
      "Hào 3: Kẻ mang vác nặng nề gánh hành lý lại ngồi nghênh ngang trên xe lộng lẫy dâng mồi ngon dụ cướp đoạt rước họa.",
      "Hào 4: Cởi bỏ xiềng xích ràng buộc ngón chân cái giải thoát bản thân đón nhận bằng hữu chân thành sát cánh tin yêu cát cát.",
      "Hào 5: Người quân tử tìm cách giải vây tháo gỡ hoàn toàn bè lũ tiểu nhân mang lại niềm tin sâu sắc cát tường hanh thông.",
      "Hào 6: Bậc dũng tướng bắn hạ chim ưng hiểm ác đậu tít tường thành cao vút tiêu diệt tận gốc rễ tà ác đại cát lợi."
    ]
  },
  "4_7": {
    upper: 4, lower: 7, name: "Lôi Sơn Tiểu Quá", chinese: "小過", nature: "Lôi Sơn Tiểu Quá",
    summary: "Vượt qua một chút ở chi tiết nhỏ cẩn ngôn thận trọng bảo thủ khiêm tốn.",
    interpretation: "Tiểu Quá khuyên nên hành xử khiêm hạ nhún nhường, chu đáo ở tiểu tiết như tiếng chim bay lượn trên cao không nên cố chấp bay quá cao bay thấp dung hòa cát cát tường.",
    lineInterpretations: [
      "Hào 1: Chim bay vút lên cao quá sớm khi lông cánh chưa đủ cứng cáp tất rơi xuống nguy hiểm tột độ oán oán.",
      "Hào 2: Đi qua mặt ông nội diện kiến bà nội đón nhận sứ giả cung kính ôn hòa vô sự phiền lụy.",
      "Hào 3: Chủ quan thiếu phòng bị canh gác cẩn mật kẻ xấu rắp tâm ám hại từ sau lưng gian nan bế tắc hiểm nguy.",
      "Hào 4: Không phạm sai lầm lớn kềm chế bản tính nóng nảy giữ vững nhẫn nại u u sầu tự vấn thiên thu vẹn toàn cát cát.",
      "Hào 5: Mây dày đặc sấm chớp rực rỡ từ biên ải phía tây nhưng không đổ mưa bắt cá sâu kín trong hang đá đạt mong ước.",
      "Hào 6: Bay bổng ngạo mạn quá cao vượt tầm kiểm soát đâm đầu vào lưới tà ác rước lấy thảm họa hung hiểm khôn lường."
    ]
  },
  "4_8": {
    upper: 4, lower: 8, name: "Lôi Địa Dự", chinese: "豫", nature: "Lôi Địa Dự",
    summary: "Vui vẻ thoải mái hân hoan dự phòng chuẩn bị chu đáo khơi dậy nhiệt huyết.",
    interpretation: "Dự là hân hoan vui sướng sấm vang trên đất kích thích muôn loài nảy lộc bừng sinh khí. Cần tranh thủ cơ hội xây dựng liên minh động viên quần chúng phòng bị chủ động chiến tranh.",
    lineInterpretations: [
      "Hào 1: Phô trương sự vui sướng kiêu ngạo ra bên ngoài khinh thị người khác rước lấy oán thán u u u hung hiểm u sầu.",
      "Hào 2: Kiên định như bàn đá vững chãi không đợi hết ngày đã quyết đoán dứt khoát chính trực đại cát đại lợi tôn nghiêm.",
      "Hào 3: Nhìn ngó nịnh bợ mong chờ niềm vui ban phát từ người trên chậm trễ hối hận muộn màng oán oán khôn nguôi.",
      "Hào 4: Nguồn cội sinh ra niềm vui to lớn gạt bỏ hoài nghi bằng hữu sum họp gắn bó đồng lòng sát cánh đạt thành hiệu quả vĩ đại.",
      "Hào 5: Gặp bệnh kinh niên dằn vặt dai dẳng nhưng nhờ nội lực kiên cường sức sống mãnh liệt kéo dài tuổi thọ vô sự.",
      "Hào 6: Say mê u tối ngập tràn niềm vui mù quáng nhưng biết kịp thời tỉnh ngộ thay đổi lối sống cải tà quy chính không lỗi."
    ]
  },

  // 5. TỐN (Wind) combinations
  "5_1": {
    upper: 5, lower: 1, name: "Phong Thiên Tiểu Súc", chinese: "小畜", nature: "Phong Thiên Tiểu Súc",
    summary: "Tích lũy nhỏ bé thô sơ dần dần tích tụ mây dày đầy trời chưa đổ mưa.",
    interpretation: "Tiểu Súc chỉ giai đoạn lực lượng còn mỏng yếu chưa thể làm việc lớn lao càn quét. Cần kiên nhẫn tích lũy kinh nghiệm, tu dưỡng phẩm hạnh mềm mỏng thu phục lòng người.",
    lineInterpretations: [
      "Hào 1: Quay lại con đường chính đạo ban sơ dốc lòng kiên trì chí hướng hanh thông vô sự tì vết.",
      "Hào 2: Được lôi kéo dẫn dắt quay lại chính đạo dung hòa đồng lòng chia sẻ khó khăn cùng bằng hữu cát tường cát lành.",
      "Hào 3: Xe bị sứt trục xe vợ chồng bất hòa trừng mắt nhìn nhau rạn nứt sâu sắc oán thán gia môn bất an hiểm khốn.",
      "Hào 4: Giữ lòng chân thành xoa dịu nỗi sợ hãi tột cùng vượt thoát hiểm nguy máu chảy đầu rơi tai qua nạn khỏi vô tổn.",
      "Hào 5: Giữ lòng chân thành dắt tay liên kết cùng láng giềng chia ngọt sẻ bùi phú quý dồi dào che chở hanh thông.",
      "Hào 6: Mưa đã đổ tràn đầy ước nguyện hoàn thành trăng tròn đầy hiền nhân dừng hành động phụ nữ gánh vác cẩn trọng nguy hiểm."
    ]
  },
  "5_2": {
    upper: 5, lower: 2, name: "Phong Trạch Trung Phu", chinese: "中孚", nature: "Phong Trạch Trung Phu",
    summary: "Chân thành tuyệt đối từ sâu thẳm con tim cảm hóa vạn vật muôn loài cát lành.",
    interpretation: "Trung Phu khuyên sống uy tín trung thực tột cùng tin cậy tựa chim mẹ ấp trứng chim con nở đúng kỳ hạn. Sức mạnh tinh thần này vượt sông lớn hiểm búa vây sóng gió rực rỡ.",
    lineInterpretations: [
      "Hào 1: Giữ tâm an định trước sóng gió thời thế hoài nghi u ám rước lấy bồn chồn mất ngủ cát lành vô lo âu.",
      "Hào 2: Crane hót vang vọng ở bóng râm sâu thẳm con non họa giọng ấm áp ta mang rượu ngon chia sẻ cùng bạn tâm giao.",
      "Hào 3: Gặp được đối thủ cân tài cân sức lúc gõ trống vang vang lúc uể oải lúc khóc sầu lúc hát vui cuồng nhiệt bất định.",
      "Hào 4: Trăng sắp tròn đầy ngựa chạy mất bầy xa lánh tư tâm mưu cầu lợi riêng giữ chính trực trung trinh tiến bước vô tội.",
      "Hào 5: Giữ chân thành gắn kết keo sơn chặt chẽ thu phục quần chúng vạn lòng như một vô sự trắc trở oán phiền.",
      "Hào 6: Tiếng gà gáy vang vọng thấu trời xanh phơi bày lời sáo rỗng thiếu thực tế bướng bỉnh điên đảo bại vong cát hung hung."
    ]
  },
  "5_3": {
    upper: 5, lower: 3, name: "Phong Hỏa Gia Nhân", chinese: "家人", nature: "Phong Hỏa Gia Nhân",
    summary: "Gia đạo yên vui nề nếp gia phong kỷ cương trong ngoài rạch ròi tôn ty trật tự.",
    interpretation: "Gia Nhân chỉ sự hòa hợp mái ấm gia đình người vợ lo nội trợ chồng lo gánh vác xã hội. Giữ kỷ cương nghiêm minh nề nếp yêu thương giúp gia đạo hưng thịnh phước lộc vững bền.",
    lineInterpretations: [
      "Hào 1: Thiết lập nề nếp gia quy nghiêm cẩn từ ngày đầu tiên xây dựng mái ấm tránh hối hận lo âu cát lành.",
      "Hào 2: Không mưu cầu việc lớn ngoài xã hội chú tâm lo toan bếp núc cơm ngọt canh ngon nuôi dưỡng gia đình cát lành.",
      "Hào 3: Gia quy quá nghiêm khắc nóng nảy than vãn tuy u ám nhẹ nhưng cát tường hơn để phụ nữ lăng loàn phóng túng đại hung.",
      "Hào 4: Người vợ đảm đang làm giàu gieo phước đức dồi dào cho gia đạo ấm no yên bình đại cát đại lợi.",
      "Hào 5: Vương giả dùng tình yêu đức độ ban trải che chở gia đình sum vầy sum sướng không lo âu lo sợ cát tường phước lộc.",
      "Hào 6: Giữ uy tín tôn nghiêm tột cùng khí khái quân tử cảm hóa gia môn cung kính cuối cùng gặt hải hanh thông đại cát."
    ]
  },
  "5_4": {
    upper: 5, lower: 4, name: "Phong Lôi Ích", chinese: "益", nature: "Phong Lôi Ích",
    summary: "Gia tăng bồi dưỡng giúp đỡ nâng đỡ cấp dưới, thời kỳ phát triển dồi dào đại cát.",
    interpretation: "Ích là hiến dâng gia tăng lợi ích gió thổi sấm vang tương sinh thúc đẩy. Giúp đỡ bá tánh quần chúng đem lại sự đồng thuận cao độ hành động mạo hiểm vượt sông hiểm trở gặt thành quả lớn.",
    lineInterpretations: [
      "Hào 1: Tranh thủ thời cơ thuận lợi kiến tạo đại nghiệp vĩ đại nhân dân đồng lòng ủng hộ không tiếc công sức đại cát.",
      "Hào 2: Được ban tặng rùa thần quý giá mười cặp mười vạn tiền tài dồi dào che chở tu dưỡng đức độ vững lâu lâu bền.",
      "Hào 3: Gặp tai họa thiên tai giữ lòng chính trực bẩm báo lên vương công cứu giúp nhân dân dùng ngọc ấn sắc lệnh vô sự.",
      "Hào 4: Làm trung gian truyền đạt công tâm hiến kế hay được vương công tin yêu dời đô lập thành trì vững bền vĩ đại.",
      "Hào 5: Giữ lòng nhân ái dâng hiến vạn điều tốt lành không cần hỏi bói cũng tỏ tường đức độ trời đất phúc đức vô ưu.",
      "Hào 6: Keo kiệt ích kỷ không giúp đỡ ai rắp tâm mưu lợi riêng tất bị người đời oán hận công kích đánh đập hung hiểm thảm họa."
    ]
  },
  "5_5": {
    upper: 5, lower: 5, name: "Thuần Tốn", chinese: "巽", nature: "Tốn vi Phong",
    summary: "Nhu thuận uyển chuyển tựa làn gió luồn lách thấu hiểu nội tâm hành xử khiêm hạ.",
    interpretation: "Thuần Tốn là hai luồng gió thổi liên tiếp mềm mại nhưng xuyên thấu vạn vật. Khuyên răn hành xử nhu thuận linh hoạt theo chân lý tìm kiếm minh quân hiền tài giúp đỡ cát tường.",
    lineInterpretations: [
      "Hào 1: Tiến thoái lưỡng nan do dự hoang mang giữ chí khí kiên cường dũng mãnh quân võ mới dẹp yên hoài nghi cát lành.",
      "Hào 2: Quỳ gối sụp lạy dưới sàn nhà bày tỏ lòng thành kính cung kính mời thày cúng bói toán dẹp trừ tà khí xua tan tai ách.",
      "Hào 3: Nhíu mày nhăn mặt nhu thuận gượng gạo suy tính mưu hèn kế bẩn lặp đi lặp lại rách việc rước nhục nhã ê chề hiểm nguy.",
      "Hào 4: Đi săn gặt hái thành quả dồi dào ba loại muông thú thơm ngon dâng tế lễ thần linh hối hận tiêu tan đạt lợi lộc.",
      "Hào 5: Khởi đầu rắc rối kết cục viên mãn sửa đổi canh tân suy tính ba ngày trước ba ngày sau thận trọng lập nghiệp cát lành.",
      "Hào 6: Mất hết tài sản rìu sắt báu vật dưới gầm giường do quá nhu nhược cung kính thái quá kẻ gian ác rước lấy thảm bại hung."
    ]
  },
  "5_6": {
    upper: 5, lower: 6, name: "Phong Thủy Hoán", chinese: "渙", nature: "Phong Thủy Hoán",
    summary: "Giải tỏa bế tắc ly tán chia rẽ, khôi phục lòng tin kết nối vạn người.",
    interpretation: "Hoán là gió thổi tan mây mù nước lũ tràn đổ chia rẽ ly tán khắp nơi. Đòi hỏi bậc minh quân dựng lại đền đài tế lễ tổ tiên khơi gợi niềm tự hào đoàn kết dọn sạch hiểm họa vượt đại dương cát ách.",
    lineInterpretations: [
      "Hào 1: Dùng sức mạnh của ngựa khỏe cứu giúp tháo chạy kịp thời khỏi vùng lũ quét giữ gìn nguyên khí cát tường.",
      "Hào 2: Cơn lũ tràn về vội chạy đến nương nựa vào bờ thành vững chắc hay quý nhân che chở hối hận lo âu tiêu tan sảng khoái.",
      "Hào 3: Giải tán ly tán dứt bỏ tư tâm mưu cầu lợi cho bản thân hướng lòng phục vụ đại cuộc vô sự hối oán.",
      "Hào 4: Giải tán phe cánh hội nhóm bó hẹp liên kết rộng rãi vượt thoát mưu đồ riêng lẻ vươn tầm đỉnh cao đại cát tường.",
      "Hào 5: Tiếng kêu cứu dứt khoát như mồ hôi tuôn đổ ra sắc lệnh cứu tế phân phát thóc gạo hoàng triều vô tội lỗi nhẹ nhàng.",
      "Hào 6: Giải thoát tháo gỡ hoàn toàn hiểm họa máu chảy đầu rơi lánh xa chốn thị phi tàn khốc giữ mình bình yên vô họa."
    ]
  },
  "5_7": {
    upper: 5, lower: 7, name: "Phong Sơn Tiệm", chinese: "漸", nature: "Phong Sơn Tiệm",
    summary: "Tiến triển tuần tự chậm rãi vững chắc như chim hồng bay về núi cao yên bình.",
    interpretation: "Tiệm chỉ sự tiến bước có nề nếp tuần tự vững bền cây lớn từ hạt mọc dần trên núi đá. Tránh nóng vội bộc phát nhảy cóc rước lấy xáo trộn thất bại trọn vẹn hạnh phúc cát lành lâu dài.",
    lineInterpretations: [
      "Hào 1: Chim hồng bay sột soạt đến bờ nước hoang dã trẻ nhỏ la ó hù dọa bậc đại phu khôn ngoan giữ chính trực ôn hòa không lỗi.",
      "Hào 2: Chim hồng đáp xuống tảng đá bằng phẳng thảnh thơi tận hưởng mồi ngon rượu ngọt sum vầy an vui hài hòa cát tường.",
      "Hào 3: Chim hồng bay vút lên núi khô cằn chồng đi lính không về vợ mang thai không nuôi được cẩn trọng phòng cướp đoạt hiểm nghèo.",
      "Hào 4: Chim hồng bay liệng tìm chốn dung thân đậu trên cành cây khô mềm mại chống đỡ thích nghi vô sự rủi ro.",
      "Hào 5: Chim hồng bay dần lên gò cao đất tốt vợ chồng xa cách ba năm cuối cùng sum họp sinh con nối dõi tông đường đại cát.",
      "Hào 6: Chim hồng bay vút lên bầu trời cao xanh lộng gió rụng lông tơ quý giá làm trang sức tế lễ thần linh vĩ đại vẹn toàn."
    ]
  },
  "5_8": {
    upper: 5, lower: 8, name: "Phong Địa Quan", chinese: "觀", nature: "Phong Địa Quan",
    summary: "Quan sát suy ngẫm thấu đáo học hỏi lễ bái thanh tịnh tâm hồn tự kiểm điểm.",
    interpretation: "Quan là quán chiếu quan sát kỹ lưỡng gió thổi lướt qua mặt đất phơi bày vạn vật. Đòi hỏi nâng cao tầm nhìn giữ lòng thành kính tôn nghiêm tu dưỡng đức hạnh làm gương soi rực rỡ.",
    lineInterpretations: [
      "Hào 1: Quan sát hời hợt nông cạn như trẻ thơ tiểu nhân vô họa lớn bậc quân tử trượng phu thấy hổ thẹn sâu sắc.",
      "Hào 2: Nhòm ngó hé nhìn qua khe cửa hẹp phù hợp phụ nữ lo việc bếp núc trong nhà tránh can dự việc đại sự xã hội.",
      "Hào 3: Quan sát suy ngẫm hành trình cuộc đời bản thân tiến lùi thích ứng thời cuộc không khinh suất hành động lỗi lầm.",
      "Hào 4: Quan sát thấu đáo hào quang thịnh vượng của đất nước tìm kiếm cơ hội làm khách hiền tài phụng sự vương triều hanh thông.",
      "Hào 5: Quan sát soi xét đức hạnh hành vi của bản thân xem có mang lại ấm no hạnh phúc cho bá tánh quân tử vô lỗi.",
      "Hào 6: Quan sát soi xét chí hướng cuộc đời thanh cao ngoài vòng danh lợi của bậc chí sĩ rạng ngời đức độ cát tường."
    ]
  },

  // 6. KHẢM (Water) combinations
  "6_1": {
    upper: 6, lower: 1, name: "Thủy Thiên Nhu", chinese: "需", nature: "Thủy Thiên Nhu",
    summary: "Kiên nhẫn chờ đợi thời cơ chín muồi hiểm nguy trước mặt cần tích lũy lương thảo.",
    interpretation: "Nhu là chờ đợi sương mây tụ trên trời chưa đổ mưa dông nước lũ cản trước mắt. Hãy vui sướng tận hưởng thức ăn rượu ngọt rèn luyện chí dũng giữ vững nội tâm an định vượt sông sâu thắng lợi.",
    lineInterpretations: [
      "Hào 1: Chờ đợi thảnh thơi nơi đồng hoang dã ngoại hoang vắng giữ vững kiên định chính đạo không phạm sai lầm oán oán.",
      "Hào 2: Chờ đợi trên bãi cát ven sông đối mặt lời tiếng thị phi châm chọc nhẹ nhàng kết cục tốt đẹp cát lành.",
      "Hào 3: Chờ đợi sa lầy trong bùn nhão hiểm nguy rước giặc cướp ám hại kề bên cẩn trọng giữ uy nghiêm tránh thảm họa hại thân.",
      "Hào 4: Chờ đợi đối mặt hiểm nguy máu chảy đầm đìa tháo lui ẩn mình trong hang sâu hoang vắng chờ bão giông qua đi vô sự.",
      "Hào 5: Chờ đợi an vui tiệc rượu thưởng thức cơm ngọt rượu nồng bình tâm tĩnh trí chính đạo hanh thông đại cát xương.",
      "Hào 6: Chờ đợi rơi sâu vào hang tối đón nhận ba khách không mời mà đến cung kính tiếp đón nồng hậu cuối cùng cát tường."
    ]
  },
  "6_2": {
    upper: 6, lower: 2, name: "Thủy Trạch Tiết", chinese: "節", nature: "Thủy Trạch Tiết",
    summary: "Tiết chế có chừng mực giới hạn định mức bảo vệ tài nguyên sức khỏe an khang.",
    interpretation: "Tiết là chừa khoảng trống tre đốt phân minh tiết chế nhu cầu thèm khát bừa bãi. Thiết lập luật lệ sinh hoạt chừng mực hợp lý tránh gượng ép hà khắc quá mức rước lấy bế tắc đổ vỡ.",
    lineInterpretations: [
      "Hào 1: Không bước ra khỏi cửa ngõ ngõ hẻm u sầu giữ an phận tĩnh lặng tu dưỡng đức độ vô sự không mờ mịt.",
      "Hào 2: Không bước ra sân ngoài hành động lỡ mất thời cơ quý giá hiểm họa bủa vây do chần chừ thiếu quyết đoán bại vong.",
      "Hào 3: Không biết tiết chế chi tiêu hoang phí than thở khóc lóc tủi hổ oán oán thán hận tự xin lỗi điều chỉnh.",
      "Hào 4: Tiết chế một cách tự nhiên thanh thản thong dong hanh thông dâng tế lễ thần linh phước lộc tràn đầy cát lành.",
      "Hào 5: Tiết chế ngọt ngào lấy thân làm gương ban trải hạnh phúc công minh cát tường tiến bước nâng cao uy thế rực rỡ.",
      "Hào 6: Tiết chế quá hà khắc đắng ngắt gượng ép bản thân và người dưới chịu đựng đau đớn oán thán dẫu kiên trì vẫn hung."
    ]
  },
  "6_3": {
    upper: 6, lower: 3, name: "Thủy Hỏa Ký Tế", chinese: "既濟", nature: "Thủy Hỏa Ký Tế",
    summary: "Đã hoàn thành cán đích viên mãn, cảnh giác cao độ phòng ngừa suy thoái đảo lộn.",
    interpretation: "Ký Tế là nước trên lửa dưới tương giao hoàn hảo mọi việc sắp xếp chu đáo hoàn tất mỹ mãn. Cần duy trì thành quả vô biên tránh ngủ quên trên chiến thắng rực rỡ kẻo cuối đời sầu não khốn cùng.",
    lineInterpretations: [
      "Hào 1: Kéo lùi bánh phanh xe ngâm đuôi trong dòng nước chảy xiết cẩn trọng vượt sông ban đầu không lỗi bại.",
      "Hào 2: Người phụ nữ làm mất xiêm y xe rèm che giấu nhan sắc bảy ngày tự khắc tìm lại giữ lòng chung thủy vô sự.",
      "Hào 3: Bậc đại đế vất vả ba năm chinh phạt quỷ phương kiên trì vượt khó dùng hiền tài lánh xa tiểu nhân gian xảo cát.",
      "Hào 4: Quần áo rách nát dùng giẻ rách bịt lỗ rò rỉ nước tràn vào thuyền canh phòng cẩn mật suốt ngày vô sự hoang hoang.",
      "Hào 5: Láng giềng phía đông mổ bò tế lễ linh đình không bằng láng giềng phía tây dâng lễ vật giản dị thành kính phước đức sâu dày.",
      "Hào 6: Vượt sông ngước đầu ngập chóp nước ướt đẫm nguy hiểm khôn lường dũng khí mù quáng rước họa hung hiểm thảm sầu."
    ]
  },
  "6_4": {
    upper: 6, lower: 4, name: "Thủy Lôi Truân", chinese: "屯", nature: "Thủy Lôi Truân",
    summary: "Gian nan khởi đầu tích lũy nội lực tìm kiếm người giúp đỡ sát cánh đồng hành.",
    interpretation: "Truân là mầm non mới nhú rễ bám đá dầy đặc mưa dông bảo bùng cản lối. Giai đoạn cực kỳ gian khổ vất vả vạn sự khởi đầu nan tránh manh động tiến lên đơn độc lập thành trì kiên trì cát lợi.",
    lineInterpretations: [
      "Hào 1: Ngập ngừng dậm chân tại chỗ giữ vững chí hướng chính trực tìm kiếm bằng hữu xây dựng căn cứ cát tường lập nghiệp.",
      "Hào 2: Khó khăn chồng chất ngựa xe dập dìu không phải cướp đoạt dạm hỏi cưới xin mười năm chờ đợi sinh con đẻ cái cát ách.",
      "Hào 3: Đi săn nai rừng hoang dã mà không có người dẫn đường thà dừng rũ bỏ ảo vọng dấn thân sâu hiểm khốn nhục nhã ê chề.",
      "Hào 4: Tìm cầu hôn phối dốc lòng tiến bước vượt qua dòng nước chia cắt đồng lòng sát cánh cát tường hanh thông tài lộc dồi dào.",
      "Hào 5: Phân phát ân đức bổng lộc nhỏ giọt hạn chế ban trải phước lành gượng ép giữ vững chính đạo tiểu cát vội vã đại hung.",
      "Hào 6: Ngựa sầu xe rầu nước lệ tuôn chảy đầm đìa thảm thương kéo dài cô độc u uất không lối thoát hung khốn tột bực."
    ]
  },
  "6_5": {
    upper: 6, lower: 5, name: "Thủy Phong Tỉnh", chinese: "井", nature: "Thủy Phong Tỉnh",
    summary: "Cái giếng nước nuôi dưỡng vạn người, giữ gìn nguồn nước thanh khiết vô tận đức độ.",
    interpretation: "Tỉnh tượng trưng cho giếng làng nguồn nước uống ngọt lành không dời đổi bất biến nuôi dưỡng bách gia. Cần tu sửa thành giếng gàu múc nước cẩn thận tránh vỡ vò gãy dây múc nước tai họa lấn át.",
    lineInterpretations: [
      "Hào 1: Giếng sình bùn nhơ nhớp không ai uống nước giếng hoang lạnh lẽo chim muông không thèm ghé qua nghèo khốn cô độc.",
      "Hào 2: Giếng rò rỉ nước bắn tôm cá nhỏ cá lòng tong gàu nước hư hỏng rỗng tuếch không dùng được u hoài lãng phí.",
      "Hào 3: Giếng trong vắt ngọt lành sạch sẽ mà không ai múc uống lòng đau nhói sầu u cầu mong vương giả thông thái khơi dòng cát.",
      "Hào 4: Đang lát gạch trùng tu vách giếng bảo đảm nguồn nước an toàn sạch sẽ tạm ngưng múc nước vô sự vô tổn thất cát.",
      "Hào 5: Nguồn nước giếng lạnh thanh khiết ngọt ngào tuôn trào dồi dào thỏa lòng khát khao của vạn bá tánh đại cát lợi.",
      "Hào 6: Giếng mở toang không đậy nắp cho mọi người múc uống vô tư giữ uy tín chân thành tài lộc phước đức vô tận đại cát."
    ]
  },
  "6_6": {
    upper: 6, lower: 6, name: "Thuần Khảm", chinese: "坎", nature: "Khảm vi Thủy",
    summary: "Hiểm nguy trùng trùng thử thách ý chí dũng khí vượt qua hố sâu tăm tối vững chí.",
    interpretation: "Thuần Khảm là nước lũ dâng ngập hai lần hố thẳm hiểm nguy dồn dập rập rình bủa vây. Hãy dùng nội tâm thành tín kiên cường giữ thăng bằng tinh thần, hành động thông thái vượt thác ghành.",
    lineInterpretations: [
      "Hào 1: Rơi sâu hai lần vào hố thẳm hiểm nghèo lạc lối tăm tối không tìm thấy lối ra hung hiểm khốn cùng tột bực.",
      "Hào 2: Hố hiểm nguy bủa vây chỉ nên mưu cầu việc nhỏ nhặt ôn hòa thoát thân chưa thể gặt hái đại nghiệp vĩ đại lợi lộc.",
      "Hào 3: Đến đi đều gặp hố thẳm hiểm nguy tựa lưng vách đá đứng im ẩn nhẫn chờ đợi chớ nên manh động té nhào dập mặt hung.",
      "Hào 4: Dâng lễ vật giản dị bình rượu một mâm cơm qua cửa sổ thành tâm dốc lòng giao hảo cát tường vô họa hại oán hận.",
      "Hào 5: Hiển nguy dâng sắp đầy hố nhưng chưa tràn ra ngoài biết bằng lòng trung chính xử lý hài hòa tai qua nạn khỏi cát.",
      "Hào 6: Bị trói chặt bằng dây thừng gai góc giam cầm trong ngục tối rừng rậm ba năm bế tắc mịt mờ hung hiểm không lối thoát."
    ]
  },
  "6_7": {
    upper: 6, lower: 7, name: "Thủy Sơn Kiển", chinese: "蹇", nature: "Thủy Sơn Kiển",
    summary: "Gian nan đi đứng khó khăn khập khiễng đường trơn trượt, nên quay đầu tìm minh hữu giúp đỡ.",
    interpretation: "Kiển chỉ cảnh đi lại khó khăn núi cao phía trước vực sâu sau lưng khập khiễng bước chân. Thà biết dừng lại quay về cố hương kết liên minh đức độ hơn dấn thân hiểm họa đơn độc tuyệt lộ cát.",
    lineInterpretations: [
      "Hào 1: Tiến lên gặp hiểm nguy lùi bước quay lại nhận được sự ca ngợi đức độ vững chãi an lành cát tốt khôn ngoan.",
      "Hào 2: Đầy tớ vương triều gánh trách nhiệm nặng nề dấn thân hiểm nguy cứu nước không tư lợi cá nhân giữ trung trinh vô tội.",
      "Hào 3: Tiến lên gặp hiểm nguy khôn lường lùi bước quay lại sum họp hân hoan ấm áp cùng người thân gia tộc cát lành bồi đắp.",
      "Hào 4: Tiến lên đơn độc sa lầy lùi bước kết hợp vững chắc cùng bằng hữu đồng chí gánh vác việc khó đại cát hanh thông.",
      "Hào 5: Gian nan cùng cực bằng hữu muôn nơi dang rộng vòng tay hào hiệp cứu trợ vượt thoát hiểm nghèo đại cát phước đức thịnh.",
      "Hào 6: Tiến lên tuyệt lộ hiểm khốn lùi bước quay đầu gặp được bậc đại nhân đức cao vọng trọng che chở gặt hái thành công lớn."
    ]
  },
  "6_8": {
    upper: 6, lower: 8, name: "Thủy Địa Tỷ", chinese: "比", nature: "Thủy Địa Tỷ",
    summary: "Liên kết thân thiện giúp đỡ che chở gắn bó mật thiết đồng hành chân thành đại phúc.",
    interpretation: "Tỷ là gắn bó giúp đỡ lẫn nhau nước ôm ấp đất đai trù phú dồi dào sinh khí. Mọi người đồng lòng quy tụ phục tùng bậc minh quân khiêm hòa kẻ chậm trễ đi sau rốt ráo chuốc lấy hoài nghi hung hiểm tủi oán.",
    lineInterpretations: [
      "Hào 1: Bắt đầu gắn kết bằng lòng thành chân thực tuyệt đối tựa vò đất đầy nước ngọt lộc rơi trúng đầu cát tường vô ưu.",
      "Hào 2: Gắn kết tự nội tâm chính trực nghiêm cẩn giữ vẹn lòng trinh nguyên hanh thông đại cát vô sự hiềm tị hận thù.",
      "Hào 3: Gắn kết lầm lộn giao hảo bè lũ tiểu nhân gian xảo hại người rước lấy oán phiền đau đớn tủi nhục lâm chung bế tắc.",
      "Hào 4: Gắn kết rộng mở hướng ngoại diện kiến minh quân hiền tài phò tá đất nước phồn vinh khôi phục đại chí hướng cát.",
      "Hào 5: Nhà vua đi săn vây ba mặt thả lối trước xua chim muông tự nguyện nộp mình quần chúng phục đức ôn hòa đại cát.",
      "Hào 6: Gắn kết không có người dẫn đầu thiếu gốc rễ trung thành tột cùng khởi đầu hời hợt kết cục bại vong thảm thương bế tắc."
    ]
  },

  // 7. CẤN (Mountain) combinations
  "7_1": {
    upper: 7, lower: 1, name: "Sơn Thiên Đại Súc", chinese: "大畜", nature: "Sơn Thiên Đại Súc",
    summary: "Tích lũy to lớn tài lực đức độ thâm sâu bền vững không nên ăn cơm nhà lập nghiệp lớn.",
    interpretation: "Đại Súc chỉ kho tàng dồi dào tích tụ sấm núi ôm trọn bầu trời trời trong lòng núi. Khuyên nuôi dưỡng hiền tài tích chứa tri thức và vật chất dồi dào dấn thân hành trình lớn đại cát hanh thông.",
    lineInterpretations: [
      "Hào 1: Nguy hiểm rình dập trước mắt nên dừng bước chân kiên nhẫn tích lũy rèn luyện nội lực vô sự phiền lụy sai lầm.",
      "Hào 2: Trục xe bị tháo rời gỡ bỏ kìm hãm phanh lại an tịnh chờ thời thích ứng linh hoạt vô lỗi oán giận.",
      "Hào 3: Ngựa khỏe phi nước đại rượt đuổi luyện tập võ nghệ chiến trận xuất sắc kiên trì phòng thủ biên cương vững chãi cát cát.",
      "Hào 4: Đóng khung gỗ tròn trên sừng trâu con ngăn chặn húc bừa bãi thuần hóa động vụ dữ tợn từ sớm đại cát lợi vô biên.",
      "Hào 5: Thiến heo rừng hoang dã làm mất đi hung hăng của ác thú chế ngự hiểm nguy uyển chuyển tài tình cát lành phước đức.",
      "Hào 6: Con đường lộng gió thênh thang rạng ngời mệnh trời rộng mở thành công vĩ đại chiếu sáng muôn nơi đại cát hanh thông."
    ]
  },
  "7_2": {
    upper: 7, lower: 2, name: "Sơn Trạch Tổn", chinese: "損", nature: "Sơn Trạch Tổn",
    summary: "Bớt phần dưới bồi đắp phần trên, hi sinh lợi ích nhỏ vì đại cuộc tương lai cát lành.",
    interpretation: "Tổn là bớt đi hao tổn bớt cái dư thừa bồi đắp cái thiếu hụt hồ sụt nước bồi đắp chân núi vững vàng. Giữ lòng chân thành dâng hiến hai giỏ tre cơm giản dị tế lễ thần linh hưởng phúc đức vô biên.",
    lineInterpretations: [
      "Hào 1: Ngưng việc riêng vội vã chạy đến giúp đỡ bằng hữu làm việc khó bớt chút phần mình nhưng cẩn trọng tránh phô trương oán.",
      "Hào 2: Giữ vững chính đạo tự tôn không làm hao tổn danh dự giữ thăng bằng đức hạnh tiến lên giúp người cát lành.",
      "Hào 3: Ba người cùng đi mất một người một người đi đơn độc tìm được tri âm tình bạn gắn kết gắn bó sắt son chân thành.",
      "Hào 4: Chữa trị tháo gỡ bệnh tật thói hư tật xấu nhanh chóng bằng hữu vui sướng giúp đỡ hân hoan hối hận tiêu tan cát.",
      "Hào 5: Được ban tặng rùa quý mười cặp mười vạn giá trị to lớn phúc trời rủ lòng ban ơn vững chãi đại cát đại lợi phước.",
      "Hào 6: Giúp đỡ muôn phương mà không làm hao tổn tự thân ban phát phước lành rộng khắp chúng nhân đồng lòng quy tụ đại cát."
    ]
  },
  "7_3": {
    upper: 7, lower: 3, name: "Sơn Hỏa Bí", chinese: "賁", nature: "Sơn Hỏa Bí",
    summary: "Trang sức làm đẹp tao nhã, xem trọng thực chất bên trong thay vì vỏ bọc hào nhoáng.",
    interpretation: "Bí là trang sức thẩm mỹ lửa sáng dưới chân núi dạt dào sắc màu tao nhã soi chiếu. Đẹp đẽ trang hoàng giúp đời sống văn minh tươi thắm nhưng chớ để hào nhoáng mờ mắt quên đi chất phác nguyên sơ chân thực.",
    lineInterpretations: [
      "Hào 1: Trang sức ngón chân bộc lộ tài năng ban sơ từ bỏ cỗ xích đu lộng lẫy tản bộ thong dong tự tại giữ tiết tháo cát.",
      "Hào 2: Trang sức chòm râu cằm nhu thuận tuân theo dẫn dắt của vương công lớn ôn hòa tránh xốc nổi vô sự.",
      "Hào 3: Trang sức ướt đẫm mỡ ngọc bóng bẩy rực rỡ trôi nổi an nhàn hưởng thụ giữ lòng chính đạo lâu bền đại cát cát.",
      "Hào 4: Trang sức trắng muốt thanh khiết tựa ngựa bạch bay bướm không phải kẻ thù hỏi dạm cưới xin kết duyên lành cát vô ưu.",
      "Hào 5: Đi thăm vườn tược gò cao dâng sấp lụa mọn tồi tàn tuy giản dị nghèo khó ban đầu kết cục vương triều phong tặng đại cát.",
      "Hào 6: Trang trang sức màu trắng giản đơn mộc mạc quay về chân chất nguyên sơ thanh cao vô ưu đại hanh thông chính đạo cát."
    ]
  },
  "7_4": {
    upper: 7, lower: 4, name: "Sơn Lôi Di", chinese: "頤", nature: "Sơn Lôi Di",
    summary: "Nuôi dưỡng sức khỏe tinh thần ăn uống chừng mực, xem xét cách tự nuôi mình và nuôi người.",
    interpretation: "Di là cái má mồm mở ra múc thức ăn nuôi sống cơ thể núi đứng im sấm nổ vang trời sưởi ấm. Cần xem trọng dưỡng sinh lành mạnh cẩn ngôn thận trọng tránh rác rưởi thị phi tự rước họa rách việc.",
    lineInterpretations: [
      "Hào 1: Đánh mất rùa thần quý giá mười cặp của bản thân thèm thuồng nhìn má người khác ăn uống thèm nhạt tủi nhục hung.",
      "Hào 2: Tìm kiếm nuôi dưỡng lệch lạc lệch hướng cầu cạnh tiểu nhân ban phát thức ăn rách việc bất an hiểm khốn rạn nứt cát hung.",
      "Hào 3: Từ bỏ việc nuôi dưỡng chân chính sa đà ăn chơi trác táng bừa bãi mười năm tàn tạ không con nối dõi tông đường bại vong.",
      "Hào 4: Nuôi dưỡng rộng khắp hổ dòm mồi muốn săn bắn thu phục hiền tài nâng bước sự nghiệp vươn tầm đỉnh cao đại cát hanh thông.",
      "Hào 5: Sống nhu thuận ôn hòa an phận thủ thường không nên mạo hiểm vượt sông hiểm cứu người kiên trì giữ vững căn cơ đem cát.",
      "Hào 6: Gánh vác trách nhiệm nuôi dưỡng thiên hạ to lớn đối mặt hiểm nguy nặng nề giữ vững chính trực vượt sông lớn đại phú đại cát."
    ]
  },
  "7_5": {
    upper: 7, lower: 5, name: "Sơn Phong Cổ", chinese: "蠱", nature: "Sơn Phong Cổ",
    summary: "Trị loạn sửa đổi sai lầm của tiền nhân gánh vác trách nhiệm cải cách phục hưng.",
    interpretation: "Cổ là hư hỏng thối nát đổ nát gió lặng dưới chân núi mốc meo sâu đục thân cây. Đòi hỏi quyết tâm can đảm dũng mãnh dọn dẹp tệ nạn sửa đổi nếp sống sai trái ba ngày trước ba ngày sau gieo mầm tươi tốt cát lành.",
    lineInterpretations: [
      "Hào 1: Gánh vác sửa đổi sai lầm của người cha quá cố sinh con hiếu thảo gánh vác giang sơn hối hận tiêu tan cát tường vô sự.",
      "Hào 2: Mềm mỏng sửa khéo lầm lỗi sai lệch của người mẹ hiền thục tránh nóng nảy bốc đồng mắng nhiếc giữ gìn hiếu đạo ôn hòa cát.",
      "Hào 3: Sửa đổi sai lầm của cha có chút nóng nảy vội vã ôm oán hận phiền muộn nhẹ nhàng nhưng tự thân chính trực không lỗi lớn.",
      "Hào 4: Dung túng bao che lỗi lầm cũ nát của cha dung dưỡng tệ nạn kéo dài rước nhục nhã ê chề khốn cùng thảm thương bại ác.",
      "Hào 5: Nhờ sửa đổi gieo phước đức dồi dào tài đức vang danh nhận phần thưởng danh dự vương triều phong tặng đại cát lợi.",
      "Hào 6: Chí hướng thanh cao ngoài vòng danh lợi không phục vụ vương hầu tự lo tu dưỡng tiết tháo cao cả đại cát tường đại thông."
    ]
  },
  "7_6": {
    upper: 7, lower: 6, name: "Sơn Thủy Mông", chinese: "蒙", nature: "Sơn Thủy Mông",
    summary: "Thời non nớt thơ dại mờ mịt, cần tìm bậc thầy thông thái học hỏi khai sáng trí tuệ.",
    interpretation: "Mông là non nớt thơ dại mờ mờ mịt nước chảy ra chân núi cây phủ sương mờ. Khuyên khiêm tốn dốc lòng tìm thày dạy dỗ chân chứa lòng thành kính một lòng hỏi han thầy chỉ dạy một lần không kiêu căng hỏi bừa cát cát.",
    lineInterpretations: [
      "Hào 1: Khai sáng u tối thơ dại bằng kỷ luật nghiêm minh tháo gỡ xiềng xích ràng buộc tránh hà khắc gây oán hận o o oán tốt lành.",
      "Hào 2: Bao dung nâng đỡ trẻ thơ dại dột lấy vợ hiền quản xuyến gia nề nếp gánh vác việc gia tộc suôn sẻ hanh thông đại cát.",
      "Hào 3: Chớ lấy người phụ nữ hễ thấy thấy người giàu sang rực rỡ có vàng bạc liền quên mất tiết hạnh lăng loàn đốn mạt rách việc.",
      "Hào 4: Khốn đốn u sầu trong u tối dốt nát ngoan cố tự cô lập bản thân từ chối học hỏi chỉ chuốc lấy sự chế giễu tủi hổ lâm nguy.",
      "Hào 5: Trẻ thơ khôi ngô ngoan ngoãn khiêm nhu dốc lòng học hỏi thầy hiền đón nhận tri thức rạng ngời hành trình đại cát cát lợi.",
      "Hào 6: Đánh đập ngăn chặn thói hư tật xấu hung hăng của trẻ thơ cẩn thận tránh tàn bạo gây thù oán phòng thủ đẩy lùi tà ác cát."
    ]
  },
  "7_7": {
    upper: 7, lower: 7, name: "Thuần Cấn", chinese: "艮", nature: "Cấn vi Sơn",
    summary: "Dừng lại tĩnh tại bất động, giữ vững định lực nội tâm tránh vọng động lầm lỡ.",
    interpretation: "Thuần Cấn là hai ngọn núi sừng sững tựa lưng che chở vững chãi bất động. Khuyên giữ sự lắng đọng trong suy nghĩ, dừng lại đúng lúc đúng nơi tĩnh sục nội tâm giao thiệp giữ chừng mực cát tường hanh thông.",
    lineInterpretations: [
      "Hào 1: Dừng lại vững ở ngón chân cái ban sơ chưa phạm sai lầm nhỏ nhặt giữ chính đạo lâu dài hanh thông vô sự phiền lụy.",
      "Hào 2: Dừng bắp chân đau nhói lòng lo lắng bồn chồn muốn chạy lên cứu giúp người trên nhưng không được chấp thuận oán thán u u u.",
      "Hào 3: Dừng lại ở hông eo sườn khiến thân mình đơ cứng cứng nhắc phá hủy cột sống thắt lưng nghẹt thở oán phiền u u sầu hiểm khốn.",
      "Hào 4: Dừng lại vững chãi ở thân mình giữ định lực vững vàng chế ngự ham muốn vọng động xua tan tai ương rình dập giữ chính trực cát.",
      "Hào 5: Dừng lại ở má miệng lời nói cẩn trọng cân nhắc phát ngôn thấu tình đạt lý rạch ròi hối hận lo âu tiêu tan sảng khoái.",
      "Hào 6: Dừng lại thanh thản tao nhã rực rỡ dồi dào phước đức của bậc đại trí tuệ vững vàng định lực đại cát đại hanh vẹn toàn."
    ]
  },
  "7_8": {
    upper: 7, lower: 8, name: "Sơn Địa Bác", chinese: "剝", nature: "Sơn Địa Bác",
    summary: "Sự bào mòn sụp đổ tiểu nhân hung hăng quấy phá, ẩn nhẫn phòng thủ chờ thời.",
    interpretation: "Bác là sụp đổ bóc lột bào mòn chân núi sạt lở lún sâu đất tơi tả tà khí thịnh âm lấn át dương. Tránh mạo hiểm hành quân kiến tạo việc lớn ẩn ẩn núp rèn tài giữ tiết tháo trung chính chờ hồi sinh.",
    lineInterpretations: [
      "Hào 1: Giường ngủ bị bào mòn chân giường hiểm họa thâm nhập phá hoại căn cơ nề nếp gia quy đe dọa trực diện hung.",
      "Hào 2: Giường ngủ bị sạt lở đến vách giường tà tà khí đe dọa nghiêm trọng an toàn tính mạng gia môn khốn đốn lo âu u sầu.",
      "Hào 3: Sát cánh đồng hành dốc lòng chống lại sự bào mòn tà ác liên kết cùng bậc đại nhân chính trực bảo vệ căn cơ không lỗi lỗi.",
      "Hào 4: Giường ngủ sụp đổ hoàn toàn sạt lở thảm khốc xát da thịt trực diện tai họa giáng giáng giáng xuống đầu hung hiểm cực bực.",
      "Hào 5: Dắt tay bầy tì thiếp phục vụ cung kính như cung nữ vương triều gặt hái phước lành vạn sự suôn sẻ hanh thông tôn quý.",
      "Hào 6: Quả chín mọng đỏ treo lửng lơ trên cành cao người quân tử đón nhận xe lớn chở lộc kẻ tiểu nhân sụp đổ nhà cửa thảm u sầu."
    ]
  },

  // 8. KHÔN (Earth) combinations
  "8_1": {
    upper: 8, lower: 1, name: "Địa Thiên Thái", chinese: "泰", nature: "Địa Thiên Thái",
    summary: "Thời thái bình thịnh trị giao hòa hanh thông cát tường, vạn vật tương sinh tương thông.",
    interpretation: "Thái là hanh thông giao hòa trời dưới đất trên khí nhẹ bay lên gặp nhau hòa hợp ngập sinh khí. Giai đoạn cực kỳ thuận lợi may mắn thăng thăng tiến của cải danh đức dồi dào cát lành rực rỡ.",
    lineInterpretations: [
      "Hào 1: Nhổ cỏ dạt cả rễ liên đới đồng lòng tiến quân gieo trồng phước đức nâng đỡ bằng hữu cùng vinh quang đại cát.",
      "Hào 2: Bao dung vượt sông dũng khí dấn thân mạo hiểm không quên bằng hữu xa xôi giữ trung trung dung hanh thông rực rỡ rạng.",
      "Hào 3: Không có bằng phẳng nào mà không gập ghềnh không có đi nào mà không quay lại kiên định vượt khó hanh thông hanh vô sự.",
      "Hào 4: Bay sà xuống kết giao thân thiện chân thành cùng láng giềng dóc lòng tin tưởng không cần phú quý dồi dào cát lợi tôn quý.",
      "Hào 5: Vua Ất gả em gái đón nhận hôn lễ giản dị thanh khiết đức độ nương tựa cát lợi phước lành đong đầy hạnh phúc viên viên.",
      "Hào 6: Thành trì sụp lún sâu xuống hào sâu không nên ra quân vội vã giữ an tịnh dẹp giặc giặc nội bộ u u u sầu oán họa."
    ]
  },
  "8_2": {
    upper: 8, lower: 2, name: "Thuần Khôn", chinese: "坤", nature: "Khôn vi Địa",
    summary: "Nhu thuận bao dung chứa chở vạn vật nâng đỡ hiền tài, hậu đức tải vật đại cát.",
    interpretation: "Thuần Khôn biểu thị đất mẹ bao la nhu thuận ôn hòa nuôi dưỡng vạn kiếp sinh linh. Hãy noi gương đất mẹ nhẫn nại dốc lòng khiêm tốn nương tực hiền hiền tài dẫn đường giữ gìn chính trực lâu bền cát.",
    lineInterpretations: [
      "Hào 1: Giẫm lên sương muối lạnh lẽo ban sơ biết mùa đông băng giá sắp sửa tràn tràn về cẩn đề đề phòng trước tai họa sâu sắc.",
      "Hào 2: Ngay thẳng vuông vắn bao la không cần học hỏi rèn luyện mưu mẹo vẫn đạt được vạn sự cát lành dồi dào phước.",
      "Hào 3: Giữ gìn tài năng đức hạnh thanh khiết ẩn mình cống hiến không khoe khoang huân công sự nghiệp sau cùng vững chãi thành công.",
      "Hào 4: Buộc chặt miệng túi gấm thắt lưng cẩn ngôn thận trọng tránh xa đố kỵ thị phi tuy không mang vinh quang lớn những vô họa hại.",
      "Hào 5: Xiêm xiêm áo màu vàng trung dung dung dị biểu thị phúc đức tột bọc từ tâm hồn dạt dào đại cát tường tôn tôn nghiêm hưng.",
      "Hào 6: Rồng đánh nhau dữ dội ở đồng hoang dã máu chảy đầm đìa đen vàng lộn xộn cuộc chiến giành giật thảm khốc hung hung."
    ]
  },
  "8_3": {
    upper: 8, lower: 3, name: "Địa Hỏa Minh Di", chinese: "明夷", nature: "Địa Hỏa Minh Di",
    summary: "Ánh sáng bị tổn thương u tối bủa vây, giữ vững ngọn lửa niềm tin trong lòng ẩn nhẫn.",
    interpretation: "Minh Di là mặt trời chôn sâu dưới lòng đất u u tối rình rập hại người tà tà khí che đậy sáng suốt. Cần ẩn giấu tài trí che đậy ánh sáng tránh đố kỵ giữ trọn lòng trinh kiên vượt đêm đen dài.",
    lineInterpretations: [
      "Hào 1: Chim bay sà xuống mỏi mệt cụp cánh chân bị bắn thương dấn thân gạt bỏ danh lộc chịu đói ba ngày thong dong quân tử.",
      "Hào 2: Ánh sáng bị tổn hại đau đùi trái dữ dội dùng sức ngựa khỏe cứu thoát cứu giúp cát lành an yên phục hồi sức khỏe.",
      "Hào 3: Đi săn ở biên ải phía nam bắt được thủ lĩnh kẻ tà ác gian xảo nhưng chớ vội vàng dọn sạch tệ nạn cần nhẫn nại từ từ xử.",
      "Hào 4: Thâm nhập sâu kín bên trái dạ hông thấu hiểu rõ ràng mưu đồ u tối tà ác dứt khoát dời gót lánh xa hiểm họa thị phi.",
      "Hào 5: Giữ vững trinh tiết thông thái tựa箕 tử ẩn nhẫn giả điên chịu tủi nhục rèn giữ chí đức sáng ngời phước đức bền lâu.",
      "Hào 6: Trước bay cao rực rỡ chiếu sáng bầu trời sau rơi sụp xuống hang sâu tăm tối tà ác tự diệt rước lấy bại vong thảm."
    ]
  },
  "8_4": {
    upper: 8, lower: 4, name: "Địa Lôi Phục", chinese: "復", nature: "Địa Lôi Phục",
    summary: "Quay trở lại phục hồi sinh khí sơ tâm nguyên bản tốt lành, đón chào bình minh tươi sáng.",
    interpretation: "Phục là quay về sấm động sâu dưới lòng đất mầm cây ủ ấm chuẩn bị bừng bừng xuân sang sinh sôi. Con đường hanh thông bạn bè quay tụ sum sum họp bảy ngày tự khắc thông suốt phục hồi cát lành hanh.",
    lineInterpretations: [
      "Hào 1: Quay lại sớm từ khoảng cách ngắn chưa phạm sai lầm lớn lao hối hận tiêu tan đạt đại cát tường bình phục hanh thông.",
      "Hào 2: Thong dong quay lại con đường chân chính hiền hòa tao nhã cát lành phước đức được người tôn kính nâng gánh vác lớn.",
      "Hào 3: Quay đi ngoảnh phắt quay lại lúng túng uể oải rách việc lặp đi lặp lại sai lầm tuy gian nan hiểm sầu nhưng vô oán lỗi lớn.",
      "Hào 4: Đi giữa dòng người đông đúc dứt khoát rẽ lối quay về một mình đi theo người hiền nghĩa chính trực vững đức tin.",
      "Hào 5: Quay lại ôn hòa trung dung tự vấn lỗi lầm thành tâm sửa đổi hối hận tiêu tan rực rỡ dâng phước lành cát tường hạnh.",
      "Hào 6: Ngoan cố không chịu quay đầu lầm lạc mù quáng rước lấy thảm họa chiến tranh bại trận nước mất nhà tan mười năm tăm tối hung."
    ]
  },
  "8_5": {
    upper: 8, lower: 5, name: "Địa Phong Thăng", chinese: "升", nature: "Địa Phong Thăng",
    summary: "Cây non mọc dần vươn cao lên khỏi lòng đất cát tường, thăng quan tiến chức hanh thông.",
    interpretation: "Thăng chỉ sự sự nghiệp thăng tiến vươn vai dõng dạc đi lên gặp gỡ vương công hiền triết nâng đỡ sức mạnh. Hãy dấn dấn thân mưu cầu sự nghiệp lớn hướng về phía nam dồi dào cát cát lợi.",
    lineInterpretations: [
      "Hào 1: Được chào đón dìu dắt thăng tiến rực rỡ thuở ban sơ niềm tin sâu sắc cát tường hanh thông vô sự ngăn cản oán.",
      "Hào 2: Được nâng đỡ chân thành dâng hiến tế lễ giản dị thành tâm thu về phước lành lớn lao tai qua nạn khỏi cát ôn hòa.",
      "Hào 3: Thăng tiến nhanh vèo vượt bực như bước vào thành trống rỗng không bóng người ngăn trở tự do bộc lộ tài năng lớn.",
      "Hào 4: Được tôn vinh diện kiến thiên tử dâng tế lễ thần linh núi kỳ sơn phúc lộc dồi dào vinh hiển gia tộc hưng thịnh rực.",
      "Hào 5: Thăng thăng tiến vững vàng bước đều đặn lên bậc thang đá rạng ngời giữ chính trực sắt son cát cát lợi phước lộc tràn.",
      "Hào 6: Thăng thăng tiến u mù mù quáng tiến bước u tối lầm lỡ kiên trì giữ vững chính chính đạo tự vấn thu lùi tránh hung họa."
    ]
  },
  "8_6": {
    upper: 8, lower: 6, name: "Địa Thủy Sư", chinese: "師", nature: "Địa Thủy Sư",
    summary: "Đoàn quân chính nghĩa có kỷ cương kỷ luật sắt chỉ huy lỗi lạc thắng lợi vẻ oanh liệt.",
    interpretation: "Sư là quân đội nước chứa sâu dưới lòng đất dung dưỡng sức mạnh nội lực to lớn. Đòi hỏi thủ lĩnh thông thái đức cao vọng trọng thống lĩnh nhân tâm dẹp loạn hưng quốc vững bền.",
    lineInterpretations: [
      "Hào 1: Quân đội ra trận nghiêm cẩn chấp hành kỷ luật sắt ngay từ đầu khởi khởi hành nếu lỏng lẻo quân kỷ tất bại vong hung.",
      "Hào 2: Bậc tướng soái ở giữa quân ngũ chỉ huy thông tài ba lần nhận sắc phong vương mệnh vinh hiển cát tường đại lợi vô sự.",
      "Hào 3: Quân đội sa lầy chở đầy thây tử sĩ do chỉ huy kém cỏi chia rẽ o oán thán nhục nhã bại tàn thảm sầu đại hung.",
      "Hào 4: Đoàn quân dãn ra tạm tháo lui đóng quân lập trại củng cố thực lực phòng thủ bảo bảo toàn nguyên khí không oán lỗi.",
      "Hào 5: Đồng ruộng có chim muông phá hoại bắt ác trị tội cử tướng soái kỳ cựu thống lĩnh tiểu nhân chớ dùng dằn vặt hung.",
      "Hào 6: Đại công cáo thành nhà vua luận công phong sắc phong tước chia đất đai cho hiền tài tiểu nhân chớ trao quyền hành khốn."
    ]
  },
  "8_7": {
    upper: 8, lower: 7, name: "Địa Sơn Khiêm", chinese: "謙", nature: "Địa Sơn Khiêm",
    summary: "Khiêm tốn nhún nhường nhường nhịn đức cao vọng trọng, vạn sự hanh thông yên vui viên mãn.",
    interpretation: "Khiêm là khiêm nhường tôn quý ngọn núi cao sừng sững tự nguyện giấu mình dưới đất bằng bao dung nâng đỡ. Người quân tử khiêm hạ đi đâu cũng được quý nhân giúp đỡ hanh thông trọn đời đại cát cát lợi.",
    lineInterpretations: [
      "Hào 1: Khiêm tốn cực bực nhún nhường bước đi ôn hòa vượt sông lớn mạo hiểm hanh thông đại cát vô sự phiền lụy.",
      "Hào 2: Tiếng khiêm tốn ngân vang dội thấu nhân tâm giữ vững chính đạo sắt son cát tường hanh thông tài lộc sung túc.",
      "Hào 3: Có công lao oanh liệt nhưng giữ mình khiêm tốn vĩ đại chăm lo giúp chúng nhân ấm no dâng phước đức sâu dày đại cát.",
      "Hào 4: Khiêm tốn trong mọi hành động phát ngôn hành xử rạch ròi khôn khéo ôn hòa hanh thông thăng thăng tiến đại lợi không oán.",
      "Hào 5: Sử dụng sức mạnh khiêm ôn khi cần thiết chinh phạt kẻ gian ác gian xảo láng giềng bướng bỉnh uy thế dũng mãnh cát lợi.",
      "Hào 6: Khiêm tốn vang vang khắp muôn nơi dũng võ thảo phạt dẹp loạn chấn hưng doanh nghiệp thành trì biên cương hanh cát tường."
    ]
  },
  "8_8": {
    upper: 8, lower: 8, name: "Thuần Khôn", chinese: "坤", nature: "Khôn vi Địa",
    summary: "Nhu thuận bao dung chứa chở vạn vật nâng đỡ hiền tài, hậu đức tải vật đại cát.",
    interpretation: "Đất mẹ bao la nhu thuận ôn hòa nuôi dưỡng vạn kiếp sinh linh. Hãy noi gương đất mẹ nhẫn nại dốc lòng khiêm tốn nương tực hiền hiền tài dẫn đường giữ gìn chính trực lâu bền cát.",
    lineInterpretations: [
      "Hào 1: Giễm lên sương muối lạnh lẽo ban sơ biết mùa đông băng giá sắp sửa tràn tràn về cẩn đề đề phòng trước tai họa sâu sắc.",
      "Hào 2: Ngay thẳng vuông vắn bao la không cần học hỏi rèn luyện mưu mẹo vẫn đạt được vạn sự cát lành dồi dào phước.",
      "Hào 3: Giữ gìn tài năng đức hạnh thanh khiết ẩn mình cống hiến không khoe khoang huân công sự nghiệp sau cùng vững chãi thành công.",
      "Hào 4: Buộc chặt miệng túi gấm thắt lưng cẩn ngôn thận trọng tránh xa đố kỵ thị phi tuy không mang vinh quang lớn những vô họa hại.",
      "Hào 5: Xiêm xiêm áo màu vàng trung dung dung dị biểu thị phúc đức tột bọc từ tâm hồn dạt dào đại cát tường tôn tôn nghiêm hưng.",
      "Hào 6: Rồng đánh nhau dữ dội ở đồng hoang dã máu chảy đầm đìa đen vàng lộn xộn cuộc chiến giành giật thảm khốc hung hung."
    ]
  }
};

/**
 * Logic to calculate Quẻ Hỗ (Nuclear Hexagram) of a given hexagram.
 * - Upper of Hỗ = lines 3, 4, 5 of main hexagram.
 * - Lower of Hỗ = lines 2, 3, 4 of main hexagram.
 * Let's calculate the trigram indexes (1 to 8) from these lines.
 */
export function calculateNuclearHexagram(upperIdx: number, lowerIdx: number): { upper: number; lower: number } {
  const upperTri = TRIGRAMS[upperIdx];
  const lowerTri = TRIGRAMS[lowerIdx];

  if (!upperTri || !lowerTri) return { upper: 8, lower: 8 };

  // full 6 lines: line 1 (lower[0]) to line 6 (upper[2])
  const lines = [
    lowerTri.lines[0], // line 1
    lowerTri.lines[1], // line 2
    lowerTri.lines[2], // line 3
    upperTri.lines[0], // line 4
    upperTri.lines[1], // line 5
    upperTri.lines[2], // line 6
  ];

  // Hỗ Lower = lines 2, 3, 4 (index 1, 2, 3 of lines array)
  const hoLowerLines = [lines[1], lines[2], lines[3]];
  // Hỗ Upper = lines 3, 4, 5 (index 2, 3, 4 of lines array)
  const hoUpperLines = [lines[2], lines[3], lines[4]];

  // Find corresponding trigram indexes for these binary lines
  const findTrigramIdx = (linesToFind: number[]): number => {
    for (const [idx, tri] of Object.entries(TRIGRAMS)) {
      if (
        tri.lines[0] === linesToFind[0] &&
        tri.lines[1] === linesToFind[1] &&
        tri.lines[2] === linesToFind[2]
      ) {
        return Number(idx);
      }
    }
    return 8; // default to Khôn
  };

  return {
    upper: findTrigramIdx(hoUpperLines),
    lower: findTrigramIdx(hoLowerLines),
  };
}

/**
 * Logic to calculate Quẻ Biến (Changed Hexagram) of a given hexagram based on moving line.
 * @param upperIdx Upper Trigram Index (1-8)
 * @param lowerIdx Lower Trigram Index (1-8)
 * @param movingLine 1-based Moving Line index (1 to 6)
 */
export function calculateChangedHexagram(
  upperIdx: number,
  lowerIdx: number,
  movingLine: number
): { upper: number; lower: number } {
  const upperTri = TRIGRAMS[upperIdx];
  const lowerTri = TRIGRAMS[lowerIdx];

  if (!upperTri || !lowerTri) return { upper: upperIdx, lower: lowerIdx };

  // 6 lines array
  const lines = [
    lowerTri.lines[0],
    lowerTri.lines[1],
    lowerTri.lines[2],
    upperTri.lines[0],
    upperTri.lines[1],
    upperTri.lines[2],
  ];

  // Invert the moving line index (movingLine is 1-based, array is 0-based)
  const targetIdx = movingLine - 1;
  lines[targetIdx] = lines[targetIdx] === 0 ? 1 : 0;

  // Split back to lower (lines 0,1,2) and upper (lines 3,4,5)
  const newLowerLines = [lines[0], lines[1], lines[2]];
  const newUpperLines = [lines[3], lines[4], lines[5]];

  const findTrigramIdx = (linesToFind: number[]): number => {
    for (const [idx, tri] of Object.entries(TRIGRAMS)) {
      if (
        tri.lines[0] === linesToFind[0] &&
        tri.lines[1] === linesToFind[1] &&
        tri.lines[2] === linesToFind[2]
      ) {
        return Number(idx);
      }
    }
    return 8; // fallback
  };

  return {
    upper: findTrigramIdx(newUpperLines),
    lower: findTrigramIdx(newLowerLines),
  };
}

/**
 * Get the beautiful display element color string of a Trigram index
 */
export function getElementColor(element: string): string {
  switch (element) {
    case "Hỏa":
      return "text-red-500 bg-red-950/30 border-red-800/50";
    case "Thủy":
      return "text-blue-400 bg-blue-950/30 border-blue-800/50";
    case "Mộc":
      return "text-emerald-500 bg-emerald-950/30 border-emerald-800/50";
    case "Kim":
      return "text-slate-300 bg-slate-950/30 border-slate-700/50";
    case "Thổ":
      return "text-amber-600 bg-amber-950/30 border-amber-800/50";
    default:
      return "text-gray-400 bg-gray-900 border-gray-800";
  }
}
