import { isVocabularyInLevel, skills, vocabulary } from './learningData';

const grammarExampleTranslations = {
  '我是学生。': 'Tôi là học sinh.',
  '你是老师吗？': 'Bạn là giáo viên phải không?',
  '我不去学校。': 'Tôi không đến trường.',
  '我有一个苹果。': 'Tôi có một quả táo.',
  '我去学校。': 'Tôi đi đến trường.',
  '这是我的朋友。': 'Đây là bạn của tôi.',
  '今天比昨天暖和。': 'Hôm nay ấm hơn hôm qua.',
  '我每天七点起床。': 'Mỗi ngày tôi thức dậy lúc bảy giờ.',
  '这件衣服多少钱？': 'Bộ quần áo này giá bao nhiêu?',
  '我从家到学校。': 'Tôi đi từ nhà đến trường.',
  '你应该多休息。': 'Bạn nên nghỉ ngơi nhiều hơn.',
  '我们一起去吧。': 'Chúng ta cùng đi nhé.',
  '我去过北京。': 'Tôi đã từng đến Bắc Kinh.',
  '我做完作业了。': 'Tôi làm xong bài tập rồi.',
  '我在周末去旅行。': 'Tôi đi du lịch vào cuối tuần.',
  '请介绍一下自己。': 'Xin hãy giới thiệu đôi chút về bản thân.',
  '因为下雨，所以我没去。': 'Vì trời mưa nên tôi đã không đi.',
  '我听得懂中文。': 'Tôi nghe hiểu tiếng Trung.',
  '他不但认真，而且很热情。': 'Anh ấy không chỉ nghiêm túc mà còn rất nhiệt tình.',
  '她说得很清楚。': 'Cô ấy nói rất rõ ràng.',
  '即使很忙，他也会运动。': 'Dù rất bận, anh ấy vẫn tập thể dục.',
  '这本书被很多人喜欢。': 'Cuốn sách này được nhiều người yêu thích.',
  '天气越来越暖和。': 'Thời tiết ngày càng ấm lên.',
  '只要努力，就会进步。': 'Chỉ cần cố gắng thì sẽ tiến bộ.',
  '这门课既有趣又实用。': 'Môn học này vừa thú vị vừa thiết thực.',
  '我们通过网络学习。': 'Chúng tôi học qua mạng.',
  '除了中文以外，我还学英语。': 'Ngoài tiếng Trung, tôi còn học tiếng Anh.',
  '这个团队由十个人组成。': 'Nhóm này gồm mười người.',
  '由于天气变化，比赛延期了。': 'Do thời tiết thay đổi, trận đấu đã bị hoãn.',
  '无论多忙，他都坚持学习。': 'Dù bận đến đâu, anh ấy vẫn kiên trì học tập.',
  '请做好记录，以便以后查阅。': 'Hãy ghi chép cẩn thận để sau này tiện tra cứu.',
  '随着科技发展，生活更方便了。': 'Cùng với sự phát triển của công nghệ, cuộc sống trở nên tiện lợi hơn.',
  '与其等待，不如主动尝试。': 'Thay vì chờ đợi, chi bằng chủ động thử sức.',
  '这部作品值得一看。': 'Tác phẩm này đáng để xem.',
  '既然决定了，就要坚持。': 'Đã quyết định rồi thì hãy kiên trì.',
  '第一次尝试难免会紧张。': 'Lần đầu thử sức khó tránh khỏi hồi hộp.',
  '据调查显示，阅读人数增加了。': 'Theo khảo sát, số người đọc đã tăng lên.',
  '阅读有助于扩大词汇量。': 'Đọc sách giúp mở rộng vốn từ.',
  '他没休息，反而更累了。': 'Anh ấy không nghỉ ngơi, trái lại còn mệt hơn.',
  '问题很多。不仅如此，时间也不够。': 'Có rất nhiều vấn đề. Không những thế, thời gian cũng không đủ.',
  '归根结底，合作最重要。': 'Suy cho cùng, hợp tác là điều quan trọng nhất.',
  '一方面要效率，另一方面也要质量。': 'Một mặt cần hiệu quả, mặt khác cũng cần chất lượng.',
  '大家都参与了，由此可见活动很受欢迎。': 'Mọi người đều tham gia, qua đó có thể thấy hoạt động rất được yêu thích.',
  '变化归因于多方面因素。': 'Sự thay đổi được quy cho nhiều yếu tố.',
  '倘若条件允许，我们会继续研究。': 'Nếu điều kiện cho phép, chúng tôi sẽ tiếp tục nghiên cứu.',
  '我们沿着历史线索展开讨论。': 'Chúng tôi triển khai thảo luận theo mạch lịch sử.',
  '经验丰富未必意味着成功。': 'Giàu kinh nghiệm chưa chắc đã đồng nghĩa với thành công.',
  '鉴于天气原因，活动改期。': 'Do thời tiết, hoạt động được đổi lịch.',
  '语言环境的影响不可忽视。': 'Không thể xem nhẹ ảnh hưởng của môi trường ngôn ngữ.',
  '项目成功得益于团队合作。': 'Dự án thành công nhờ sự hợp tác của cả nhóm.',
  '这句话蕴含深刻的道理。': 'Câu nói này hàm chứa một đạo lý sâu sắc.',
  '先提升质量，进而扩大市场。': 'Trước tiên nâng cao chất lượng, từ đó mở rộng thị trường.',
  '诚然方法有效，但是成本较高。': 'Quả thật phương pháp này hiệu quả, nhưng chi phí khá cao.',
  '语言与文化相辅相成。': 'Ngôn ngữ và văn hóa bổ trợ cho nhau.',
};

const topic = (id, title, categories, grammarTitle, pattern, example, explanation) => ({
  id,
  title,
  categories,
  grammar: {
    title: grammarTitle,
    pattern,
    example,
    exampleMeaning: grammarExampleTranslations[example],
    explanation,
  },
  lessons: [
    { id: `${id}-vocabulary`, title: 'Từ vựng và mẫu câu', objective: 'Nhận biết từ trọng tâm và dùng trong câu ngắn.' },
    { id: `${id}-practice`, title: 'Luyện tập theo tình huống', objective: 'Nghe, nói, đọc hoặc viết trong ngữ cảnh thực tế.' },
  ],
});

export const topicsByLevel = {
  1: [
    topic('greetings', 'Chào hỏi và làm quen', ['Chào hỏi', 'Con người'], 'Câu khẳng định với 是', 'A 是 B', '我是学生。', 'Dùng 是 để giới thiệu hoặc xác định một người, sự vật.'),
    topic('classroom', 'Lớp học và ngôn ngữ', ['Học tập'], 'Câu hỏi với 吗', 'Câu kể + 吗？', '你是老师吗？', 'Thêm 吗 ở cuối câu để chuyển câu kể thành câu hỏi có/không.'),
    topic('daily-time', 'Thời gian và lịch hẹn', ['Thời gian', 'Sinh hoạt'], 'Phủ định với 不', 'Chủ ngữ + 不 + động từ', '我不去学校。', '不 đặt trước động từ hoặc tính từ để diễn đạt ý phủ định.'),
    topic('food', 'Ăn uống hằng ngày', ['Ăn uống'], 'Câu với 有', 'Chủ ngữ + 有 + danh từ', '我有一个苹果。', '有 diễn đạt sự sở hữu hoặc sự tồn tại.'),
    topic('places', 'Nơi chốn quanh ta', ['Địa điểm', 'Sinh hoạt'], 'Động từ 去', 'Chủ ngữ + 去 + địa điểm', '我去学校。', 'Đặt địa điểm sau 去 để nói đi đến đâu.'),
    topic('people', 'Gia đình và bạn bè', ['Con người', 'Giao tiếp'], 'Sở hữu với 的', 'Danh từ + 的 + danh từ', '这是我的朋友。', '的 nối người sở hữu với người hoặc vật được sở hữu.'),
  ],
  2: [
    topic('weather', 'Thời tiết và mùa', ['Thiên nhiên', 'Miêu tả'], 'So sánh với 比', 'A + 比 + B + tính từ', '今天比昨天暖和。', '比 đặt giữa hai đối tượng để nêu sự khác biệt.'),
    topic('routine', 'Một ngày của tôi', ['Sinh hoạt', 'Thời gian'], 'Trạng ngữ thời gian', 'Chủ ngữ + thời gian + động từ', '我每天七点起床。', 'Thời gian thường đứng sau chủ ngữ và trước động từ.'),
    topic('shopping', 'Mua sắm và giá cả', ['Giao tiếp', 'Ăn uống'], 'Hỏi giá với 多少钱', 'Danh từ + 多少钱？', '这件衣服多少钱？', '多少钱 dùng để hỏi giá tiền của một món đồ.'),
    topic('transport', 'Đi lại trong thành phố', ['Địa điểm', 'Sinh hoạt'], 'Từ chỉ phương hướng', '从 + nơi đi + 到 + nơi đến', '我从家到学校。', '从...到... diễn đạt điểm bắt đầu và điểm kết thúc.'),
    topic('health', 'Sức khỏe và nghỉ ngơi', ['Cảm xúc', 'Sinh hoạt'], 'Đưa ra lời khuyên với 应该', 'Chủ ngữ + 应该 + động từ', '你应该多休息。', '应该 đứng trước động từ để nói điều nên làm.'),
    topic('plans', 'Cuối tuần và kế hoạch', ['Thời gian', 'Giao tiếp'], 'Rủ rê với 一起', 'Chủ ngữ + 一起 + động từ', '我们一起去吧。', '一起 đứng trước động từ để diễn tả cùng làm việc gì.'),
  ],
  3: [
    topic('experiences', 'Trải nghiệm đáng nhớ', ['Cuộc sống', 'Giao tiếp'], 'Trợ từ hoàn thành 过', 'Động từ + 过', '我去过北京。', '过 đặt sau động từ để nói về trải nghiệm đã từng có.'),
    topic('study', 'Học tập và mục tiêu', ['Học tập', 'Sinh hoạt'], 'Bổ ngữ kết quả', 'Động từ + 完 / 好', '我做完作业了。', 'Bổ ngữ kết quả cho biết hành động đã đạt kết quả nào.'),
    topic('travel', 'Du lịch và phương tiện', ['Địa điểm', 'Sinh hoạt'], 'Diễn đạt trước/sau', '在 + thời gian + động từ', '我在周末去旅行。', 'Đặt thời gian trước động từ để nêu khi nào sự việc xảy ra.'),
    topic('communication', 'Giao tiếp và giới thiệu', ['Giao tiếp', 'Con người'], 'Cách dùng 一下', 'Động từ + 一下', '请介绍一下自己。', '一下 làm lời đề nghị nhẹ nhàng và tự nhiên hơn.'),
    topic('plans', 'Kế hoạch và lựa chọn', ['Sinh hoạt', 'Giao tiếp'], 'Cấu trúc 因为...所以...', '因为 + lý do，所以 + kết quả', '因为下雨，所以我没去。', 'Dùng cặp liên từ để nối nguyên nhân với kết quả.'),
    topic('city', 'Cuộc sống thành phố', ['Địa điểm', 'Miêu tả'], 'Bổ ngữ khả năng', 'Động từ + 得 / 不 + bổ ngữ', '我听得懂中文。', '得 hoặc 不 đứng giữa động từ và bổ ngữ để nói có thể hay không.'),
  ],
  4: [
    topic('opinions', 'Ý kiến và quan điểm', ['Giao tiếp', 'Tư duy'], 'Cấu trúc 不但...而且...', '不但 + ý 1，而且 + ý 2', '他不但认真，而且很热情。', 'Cấu trúc này nối hai đặc điểm cùng chiều.'),
    topic('work', 'Công việc và kinh nghiệm', ['Công việc', 'Học tập'], 'Bổ ngữ trạng thái 得', 'Động từ + 得 + tính từ', '她说得很清楚。', '得 nối động từ với phần mô tả cách hành động diễn ra.'),
    topic('society', 'Đời sống xã hội', ['Xã hội', 'Cuộc sống'], 'Cấu trúc 即使...也...', '即使 + tình huống，也 + kết quả', '即使很忙，他也会运动。', 'Diễn đạt kết quả không thay đổi dù có tình huống nào.'),
    topic('culture', 'Văn hóa và phong tục', ['Xã hội', 'Nghệ thuật'], 'Câu bị động với 被', 'Đối tượng + 被 + người + động từ', '这本书被很多人喜欢。', '被 đưa đối tượng chịu tác động lên đầu câu.'),
    topic('environment', 'Môi trường và thiên nhiên', ['Thiên nhiên', 'Miêu tả'], 'Cấu trúc 越来越', '越来越 + tính từ / động từ', '天气越来越暖和。', '越来越 diễn tả sự thay đổi tăng dần theo thời gian.'),
    topic('decisions', 'Giải quyết vấn đề', ['Tư duy', 'Giao tiếp'], 'Cấu trúc 只要...就...', '只要 + điều kiện，就 + kết quả', '只要努力，就会进步。', 'Nêu điều kiện cần thiết để đạt được kết quả.'),
  ],
  5: [
    topic('education', 'Giáo dục và phát triển', ['Học tập', 'Xã hội'], 'Cấu trúc 既...又...', '既 + đặc điểm 1，又 + đặc điểm 2', '这门课既有趣又实用。', 'Dùng để nói hai đặc điểm cùng tồn tại.'),
    topic('technology', 'Khoa học và công nghệ', ['Khoa học', 'Công việc'], 'Cấu trúc 通过', '通过 + phương thức + động từ', '我们通过网络学习。', '通过 nêu phương thức hoặc con đường để đạt mục tiêu.'),
    topic('business', 'Kinh doanh và hợp tác', ['Công việc', 'Giao tiếp'], 'Cấu trúc 除了...以外...', '除了 A 以外，还 / 也 B', '除了中文以外，我还学英语。', 'Dùng để bổ sung hoặc loại trừ một nội dung.'),
    topic('culture', 'Văn hóa và nghệ thuật', ['Nghệ thuật', 'Xã hội'], 'Cấu trúc 由...组成', '整体 + 由 + thành phần + 组成', '这个团队由十个人组成。', '由...组成 mô tả các thành phần tạo nên một tổng thể.'),
    topic('environment', 'Môi trường sống', ['Thiên nhiên', 'Xã hội'], 'Cấu trúc 由于', '由于 + nguyên nhân，+ kết quả', '由于天气变化，比赛延期了。', '由于 thường mở đầu nguyên nhân trong văn phong trang trọng.'),
    topic('relationships', 'Quan hệ và cảm xúc', ['Cảm xúc', 'Cuộc sống'], 'Cấu trúc 无论...都...', '无论 + tình huống，都 + kết quả', '无论多忙，他都坚持学习。', '都 nhấn mạnh kết quả không đổi giữa nhiều khả năng.'),
  ],
  6: [
    topic('research', 'Nghiên cứu và khám phá', ['Khoa học', 'Tư duy'], 'Cấu trúc 以便', 'Mệnh đề + 以便 + mục đích', '请做好记录，以便以后查阅。', '以便 nối hành động với mục đích cần đạt.'),
    topic('society', 'Biến đổi xã hội', ['Xã hội', 'Cuộc sống'], 'Cấu trúc 随着', '随着 + biến đổi，+ kết quả', '随着科技发展，生活更方便了。', '随着 dùng để diễn tả hai thay đổi diễn ra song song.'),
    topic('work', 'Sự nghiệp và chuyên môn', ['Công việc', 'Tư duy'], 'Cấu trúc 与其...不如...', '与其 + lựa chọn A，不如 + lựa chọn B', '与其等待，不如主动尝试。', 'Dùng để so sánh và đề xuất lựa chọn phù hợp hơn.'),
    topic('culture', 'Di sản và văn hóa', ['Xã hội', 'Nghệ thuật'], 'Cấu trúc 值得', '值得 + động từ', '这部作品值得一看。', '值得 đứng trước động từ để nhận xét điều gì đáng làm.'),
    topic('communication', 'Lập luận và thuyết trình', ['Giao tiếp', 'Tư duy'], 'Cấu trúc 既然...就...', '既然 + sự thật，就 + kết luận', '既然决定了，就要坚持。', 'Dùng sự thật đã biết làm căn cứ cho kết luận.'),
    topic('wellbeing', 'Đời sống và sức khỏe', ['Cuộc sống', 'Cảm xúc'], 'Cấu trúc 难免', 'Chủ ngữ + 难免 + động từ / tính từ', '第一次尝试难免会紧张。', '难免 diễn tả điều khó tránh khỏi trong hoàn cảnh nhất định.'),
  ],
  7: [
    topic('media', 'Truyền thông và thông tin', ['Xã hội', 'Tư duy'], 'Cấu trúc 据...显示', '据 + nguồn + 显示，+ nội dung', '据调查显示，阅读人数增加了。', '据...显示 thường dẫn nguồn và kết quả trong văn bản thông tin.'),
    topic('economy', 'Kinh tế và thị trường', ['Công việc', 'Xã hội'], 'Cấu trúc 有助于', 'A + 有助于 + B', '阅读有助于扩大词汇量。', '有助于 diễn đạt tác dụng tích cực của một hành động.'),
    topic('science', 'Khoa học và đổi mới', ['Khoa học', 'Tư duy'], 'Cấu trúc 反而', 'Mệnh đề 1，反而 + kết quả trái dự đoán', '他没休息，反而更累了。', '反而 nhấn mạnh kết quả ngược với điều được dự đoán.'),
    topic('culture', 'Văn hóa trong bối cảnh', ['Nghệ thuật', 'Xã hội'], 'Cấu trúc 不仅如此', 'Mệnh đề。 不仅如此，+ ý bổ sung', '问题很多。不仅如此，时间也不够。', 'Dùng để bổ sung một ý có liên quan, thường mạnh hơn ý trước.'),
    topic('environment', 'Phát triển bền vững', ['Thiên nhiên', 'Xã hội'], 'Cấu trúc 归根结底', '归根结底，+ nhận định cốt lõi', '归根结底，合作最重要。', '归根结底 đưa ra kết luận hoặc nguyên nhân căn bản.'),
    topic('argument', 'Phân tích và lập luận', ['Tư duy', 'Giao tiếp'], 'Cấu trúc 一方面...另一方面...', '一方面 + ý 1，另一方面 + ý 2', '一方面要效率，另一方面也要质量。', 'Nêu hai khía cạnh song song của một vấn đề.'),
  ],
  8: [
    topic('literature', 'Văn học và nghệ thuật', ['Nghệ thuật', 'Tư duy'], 'Cấu trúc 由此可见', 'Dẫn chứng。由此可见，+ kết luận', '大家都参与了，由此可见活动很受欢迎。', '由此可见 dùng để rút ra kết luận từ thông tin trước đó.'),
    topic('society', 'Những vấn đề đương đại', ['Xã hội', 'Cuộc sống'], 'Cấu trúc 归因于', '结果 + 归因于 + 原因', '变化归因于多方面因素。', '归因于 diễn đạt việc quy nguyên nhân cho một hay nhiều yếu tố.'),
    topic('research', 'Nghiên cứu chuyên sâu', ['Khoa học', 'Tư duy'], 'Cấu trúc 倘若', '倘若 + giả định，+ kết quả', '倘若条件允许，我们会继续研究。', '倘若 là liên từ giả định, thường dùng trong văn phong trang trọng.'),
    topic('history', 'Lịch sử và di sản', ['Xã hội', 'Nghệ thuật'], 'Cấu trúc 沿着', '沿着 + con đường / hướng + tiến hành', '我们沿着历史线索展开讨论。', '沿着 diễn đạt việc tiếp tục theo một hướng hoặc mạch lập luận.'),
    topic('communication', 'Diễn đạt sắc thái', ['Giao tiếp', 'Tư duy'], 'Cấu trúc 未必', 'Chủ ngữ + 未必 + nhận định', '经验丰富未必意味着成功。', '未必 làm giảm tính tuyệt đối của một nhận định.'),
    topic('policy', 'Chính sách và cộng đồng', ['Xã hội', 'Công việc'], 'Cấu trúc 鉴于', '鉴于 + căn cứ，+ quyết định', '鉴于天气原因，活动改期。', '鉴于 giới thiệu căn cứ hoặc bối cảnh dẫn đến quyết định.'),
  ],
  9: [
    topic('academic', 'Ngôn ngữ học thuật', ['Tư duy', 'Học tập'], 'Cấu trúc 不可忽视', 'A + 不可忽视', '语言环境的影响不可忽视。', '不可忽视 nhấn mạnh tầm quan trọng không thể xem nhẹ.'),
    topic('technology', 'Công nghệ và tương lai', ['Khoa học', 'Xã hội'], 'Cấu trúc 得益于', '结果 + 得益于 + 条件', '项目成功得益于团队合作。', '得益于 nêu điều kiện hoặc yếu tố có lợi tạo ra kết quả.'),
    topic('literature', 'Văn chương và biểu đạt', ['Nghệ thuật', 'Tư duy'], 'Cấu trúc 蕴含', '对象 + 蕴含 + nội dung', '这句话蕴含深刻的道理。', '蕴含 diễn tả nội dung hoặc ý nghĩa hàm chứa bên trong.'),
    topic('economy', 'Kinh tế toàn cầu', ['Công việc', 'Xã hội'], 'Cấu trúc 进而', 'Mệnh đề 1，进而 + kết quả tiếp theo', '先提升质量，进而扩大市场。', '进而 nối một bước phát triển tiếp theo dựa trên kết quả trước.'),
    topic('argument', 'Tư duy phản biện', ['Tư duy', 'Giao tiếp'], 'Cấu trúc 诚然...但是...', '诚然 + thừa nhận，但是 + chuyển ý', '诚然方法有效，但是成本较高。', 'Thừa nhận một mặt trước khi nêu giới hạn hoặc ý đối lập.'),
    topic('culture', 'Giao lưu và văn hóa', ['Nghệ thuật', 'Xã hội'], 'Cấu trúc 相辅相成', 'A 与 B 相辅相成', '语言与文化相辅相成。', '相辅相成 diễn tả hai yếu tố bổ trợ lẫn nhau.'),
  ],
};

export const grammarForLevel = (level) => topicsByLevel[level] || topicsByLevel[1];

export const lessonCountForLevel = (level) => grammarForLevel(level).length * 2 * skills.length;

export function getLevelProgress(progress, level) {
  const completedCount = progress.completedLessons?.[String(level)]?.length || 0;
  const calculated = Math.round((completedCount / lessonCountForLevel(level)) * 100);
  return Math.max(progress.lessons?.[level] || 0, calculated);
}

export function createQuestions(level, topicId, lessonIndex, skillId, vocabularyWords = vocabulary) {
  const levelWords = vocabularyWords.filter((word) => isVocabularyInLevel(word, level));
  const currentTopic = grammarForLevel(level).find((item) => item.id === topicId);
  const topicWords = levelWords.filter((word) => currentTopic.categories.includes(word.topic));
  const orderedWords = [...topicWords, ...levelWords.filter((word) => !topicWords.includes(word))];
  const offset = lessonIndex * 10;
  const words = Array.from({ length: 10 }, (_, index) => orderedWords[(offset + index) % orderedWords.length]);
  const levelMeanings = [...new Set(levelWords.map((word) => word.meaning))];

  return words.map((word, index) => {
    const distractors = levelMeanings.filter((meaning) => meaning !== word.meaning);
    const seed = `${topicId}:${lessonIndex}:${skillId}:${index}`
      .split('')
      .reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7);
    const answerIndex = seed % 4;
    const choices = [];
    let distractorIndex = index % distractors.length;
    for (let choiceIndex = 0; choiceIndex < 4; choiceIndex += 1) {
      choices.push(choiceIndex === answerIndex
        ? word.meaning
        : distractors[distractorIndex++ % distractors.length]);
    }

    return {
      id: `${skillId}-${topicId}-${lessonIndex}-${index}`,
      hanzi: word.hanzi,
      pinyin: word.pinyin,
      meaning: word.meaning,
      example: word.example,
      exampleMeaning: word.exampleMeaning,
      hasExample: Boolean(word.example),
      choices: choices.slice(0, 4),
      answerIndex,
    };
  });
}
