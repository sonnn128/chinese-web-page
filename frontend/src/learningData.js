import { BookOpen, Headphones, Mic2, PenLine } from 'lucide-react';

export const hskLevels = [
  { level: 1, name: 'Sơ cấp', subtitle: 'Nền tảng giao tiếp', description: 'Bắt đầu từ những câu chào hỏi, từ vựng thân thuộc và nền tảng phát âm tiếng Trung.', lesson: 'Chào hỏi & làm quen', units: 8 },
  { level: 2, name: 'Sơ cấp mở rộng', subtitle: 'Giao tiếp hằng ngày', description: 'Mở rộng vốn từ và tự tin trò chuyện về thời gian, sinh hoạt cùng những việc quen thuộc.', lesson: 'Một ngày của tôi', units: 10 },
  { level: 3, name: 'Sơ trung cấp', subtitle: 'Giao tiếp độc lập', description: 'Kết nối câu dài hơn, diễn đạt trải nghiệm và khám phá các chủ đề gần gũi.', lesson: 'Kể về trải nghiệm', units: 12 },
  { level: 4, name: 'Trung cấp', subtitle: 'Diễn đạt tự nhiên', description: 'Phát triển khả năng diễn đạt ý kiến, đọc hiểu nội dung dài hơn và giao tiếp tự nhiên.', lesson: 'Nêu ý kiến & lý do', units: 12 },
  { level: 5, name: 'Trung cấp nâng cao', subtitle: 'Tiếng Trung học thuật', description: 'Đọc văn bản đa dạng, mở rộng vốn từ học thuật và trình bày suy nghĩ mạch lạc.', lesson: 'Văn hóa và đời sống', units: 14 },
  { level: 6, name: 'Cao cấp', subtitle: 'Sử dụng linh hoạt', description: 'Luyện hiểu nội dung chuyên sâu, sắc thái ngôn ngữ và giao tiếp trong nhiều bối cảnh.', lesson: 'Ngôn ngữ trong bối cảnh', units: 14 },
  { level: 7, name: 'Cao cấp · Khám phá', subtitle: 'Ngôn ngữ & xã hội', description: 'Tiếp cận tiếng Trung nâng cao qua văn hóa, xã hội và các chủ đề đa chiều.', lesson: 'Xã hội đương đại', units: 16 },
  { level: 8, name: 'Cao cấp · Phân tích', subtitle: 'Đọc hiểu chuyên sâu', description: 'Phân tích văn bản, lập luận và sắc thái từ vựng trong các ngữ cảnh phức tạp.', lesson: 'Đọc và lập luận', units: 16 },
  { level: 9, name: 'Cao cấp · Thành thạo', subtitle: 'Làm chủ tiếng Trung', description: 'Hoàn thiện khả năng sử dụng tiếng Trung linh hoạt trong học thuật và đời sống.', lesson: 'Diễn đạt tinh tế', units: 18 },
];

export const skills = [
  { id: 'listen', label: 'Nghe', description: 'Lắng nghe, nhận biết thanh điệu và bắt ý chính.', icon: Headphones, color: 'skill-peach' },
  { id: 'speak', label: 'Nói', description: 'Luyện phát âm, phản xạ và tự tin giao tiếp.', icon: Mic2, color: 'skill-mint' },
  { id: 'read', label: 'Đọc', description: 'Đọc hiểu chữ Hán và khám phá ngữ cảnh.', icon: BookOpen, color: 'skill-lavender' },
  { id: 'write', label: 'Viết', description: 'Ghi nhớ chữ Hán và diễn đạt thành câu.', icon: PenLine, color: 'skill-yellow' },
];

const baseVocabulary = [
  { id: 'h1-nihao', level: 1, hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'xin chào', topic: 'Chào hỏi', example: '你好！', exampleMeaning: 'Xin chào!' },
  { id: 'h1-xiexie', level: 1, hanzi: '谢谢', pinyin: 'xièxie', meaning: 'cảm ơn', topic: 'Chào hỏi', example: '谢谢你。', exampleMeaning: 'Cảm ơn bạn.' },
  { id: 'h1-zaijian', level: 1, hanzi: '再见', pinyin: 'zàijiàn', meaning: 'tạm biệt', topic: 'Chào hỏi', example: '明天见，再见！', exampleMeaning: 'Mai gặp nhé, tạm biệt!' },
  { id: 'h1-qing', level: 1, hanzi: '请', pinyin: 'qǐng', meaning: 'mời, xin vui lòng', topic: 'Chào hỏi', example: '请坐。', exampleMeaning: 'Mời ngồi.' },
  { id: 'h1-wo', level: 1, hanzi: '我', pinyin: 'wǒ', meaning: 'tôi, mình', topic: 'Con người', example: '我是学生。', exampleMeaning: 'Tôi là học sinh.' },
  { id: 'h1-ni', level: 1, hanzi: '你', pinyin: 'nǐ', meaning: 'bạn', topic: 'Con người', example: '你好吗？', exampleMeaning: 'Bạn khỏe không?' },
  { id: 'h1-ta', level: 1, hanzi: '他', pinyin: 'tā', meaning: 'anh ấy', topic: 'Con người', example: '他是我的朋友。', exampleMeaning: 'Anh ấy là bạn tôi.' },
  { id: 'h1-ren', level: 1, hanzi: '人', pinyin: 'rén', meaning: 'người', topic: 'Con người', example: '中国人', exampleMeaning: 'Người Trung Quốc' },
  { id: 'h1-laoshi', level: 1, hanzi: '老师', pinyin: 'lǎoshī', meaning: 'giáo viên', topic: 'Học tập', example: '她是我的老师。', exampleMeaning: 'Cô ấy là giáo viên của tôi.' },
  { id: 'h1-xuesheng', level: 1, hanzi: '学生', pinyin: 'xuésheng', meaning: 'học sinh, sinh viên', topic: 'Học tập', example: '我是学生。', exampleMeaning: 'Tôi là học sinh.' },
  { id: 'h1-xuexi', level: 1, hanzi: '学习', pinyin: 'xuéxí', meaning: 'học tập', topic: 'Học tập', example: '我学习中文。', exampleMeaning: 'Tôi học tiếng Trung.' },
  { id: 'h1-zhongwen', level: 1, hanzi: '中文', pinyin: 'Zhōngwén', meaning: 'tiếng Trung', topic: 'Học tập', example: '我喜欢中文。', exampleMeaning: 'Tôi thích tiếng Trung.' },
  { id: 'h1-jintian', level: 1, hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay', topic: 'Thời gian', example: '今天星期一。', exampleMeaning: 'Hôm nay là thứ Hai.' },
  { id: 'h1-mingtian', level: 1, hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai', topic: 'Thời gian', example: '明天见。', exampleMeaning: 'Ngày mai gặp nhé.' },
  { id: 'h1-shui', level: 1, hanzi: '水', pinyin: 'shuǐ', meaning: 'nước', topic: 'Ăn uống', example: '我喝水。', exampleMeaning: 'Tôi uống nước.' },
  { id: 'h1-cha', level: 1, hanzi: '茶', pinyin: 'chá', meaning: 'trà', topic: 'Ăn uống', example: '请喝茶。', exampleMeaning: 'Mời uống trà.' },
  { id: 'h1-chi', level: 1, hanzi: '吃', pinyin: 'chī', meaning: 'ăn', topic: 'Ăn uống', example: '我吃米饭。', exampleMeaning: 'Tôi ăn cơm.' },
  { id: 'h1-qu', level: 1, hanzi: '去', pinyin: 'qù', meaning: 'đi', topic: 'Sinh hoạt', example: '我去学校。', exampleMeaning: 'Tôi đi đến trường.' },
  { id: 'h1-kan', level: 1, hanzi: '看', pinyin: 'kàn', meaning: 'nhìn, xem, đọc', topic: 'Sinh hoạt', example: '我看书。', exampleMeaning: 'Tôi đọc sách.' },
  { id: 'h1-shu', level: 1, hanzi: '书', pinyin: 'shū', meaning: 'sách', topic: 'Học tập', example: '这本书很好。', exampleMeaning: 'Quyển sách này rất hay.' },
  { id: 'h1-pengyou', level: 1, hanzi: '朋友', pinyin: 'péngyou', meaning: 'bạn bè', topic: 'Con người', example: '他是我的朋友。', exampleMeaning: 'Anh ấy là bạn tôi.' },
  { id: 'h1-jiao', level: 1, hanzi: '叫', pinyin: 'jiào', meaning: 'tên là, gọi', topic: 'Chào hỏi', example: '我叫安娜。', exampleMeaning: 'Tôi tên Anna.' },
  { id: 'h1-shenme', level: 1, hanzi: '什么', pinyin: 'shénme', meaning: 'cái gì, gì', topic: 'Giao tiếp', example: '你叫什么名字？', exampleMeaning: 'Bạn tên là gì?' },
  { id: 'h1-shi', level: 1, hanzi: '是', pinyin: 'shì', meaning: 'là', topic: 'Giao tiếp', example: '我是越南人。', exampleMeaning: 'Tôi là người Việt Nam.' },
  { id: 'h1-bu', level: 1, hanzi: '不', pinyin: 'bù', meaning: 'không', topic: 'Giao tiếp', example: '我不是老师。', exampleMeaning: 'Tôi không phải giáo viên.' },
  { id: 'h1-you', level: 1, hanzi: '有', pinyin: 'yǒu', meaning: 'có', topic: 'Giao tiếp', example: '我有一个朋友。', exampleMeaning: 'Tôi có một người bạn.' },
  { id: 'h1-hao', level: 1, hanzi: '好', pinyin: 'hǎo', meaning: 'tốt, khỏe', topic: 'Giao tiếp', example: '你好！', exampleMeaning: 'Xin chào!' },
  { id: 'h1-zhongguo', level: 1, hanzi: '中国', pinyin: 'Zhōngguó', meaning: 'Trung Quốc', topic: 'Địa điểm', example: '我去中国。', exampleMeaning: 'Tôi đi Trung Quốc.' },
  { id: 'h1-duoshao', level: 1, hanzi: '多少', pinyin: 'duōshao', meaning: 'bao nhiêu', topic: 'Giao tiếp', example: '这个多少钱？', exampleMeaning: 'Cái này bao nhiêu tiền?' },
  { id: 'h2-tianqi', level: 2, hanzi: '天气', pinyin: 'tiānqì', meaning: 'thời tiết', topic: 'Thiên nhiên', example: '今天天气很好。', exampleMeaning: 'Hôm nay thời tiết rất đẹp.' },
  { id: 'h2-yinggai', level: 2, hanzi: '应该', pinyin: 'yīnggāi', meaning: 'nên, cần phải', topic: 'Giao tiếp', example: '你应该多休息。', exampleMeaning: 'Bạn nên nghỉ ngơi nhiều hơn.' },
  { id: 'h2-yiyang', level: 2, hanzi: '一样', pinyin: 'yíyàng', meaning: 'giống nhau', topic: 'Miêu tả', example: '我们的书一样。', exampleMeaning: 'Sách của chúng tôi giống nhau.' },
  { id: 'h2-yuan', level: 2, hanzi: '远', pinyin: 'yuǎn', meaning: 'xa', topic: 'Địa điểm', example: '学校不远。', exampleMeaning: 'Trường học không xa.' },
  { id: 'h2-yiqi', level: 2, hanzi: '一起', pinyin: 'yìqǐ', meaning: 'cùng nhau', topic: 'Sinh hoạt', example: '我们一起去吧。', exampleMeaning: 'Chúng ta cùng đi nhé.' },
  { id: 'h2-jue', level: 2, hanzi: '觉得', pinyin: 'juéde', meaning: 'cảm thấy, cho rằng', topic: 'Giao tiếp', example: '我觉得很好。', exampleMeaning: 'Tôi cảm thấy rất tốt.' },
  { id: 'h3-jingyan', level: 3, hanzi: '经验', pinyin: 'jīngyàn', meaning: 'kinh nghiệm', topic: 'Công việc', example: '他有很多工作经验。', exampleMeaning: 'Anh ấy có nhiều kinh nghiệm làm việc.' },
  { id: 'h3-jihua', level: 3, hanzi: '计划', pinyin: 'jìhuà', meaning: 'kế hoạch', topic: 'Sinh hoạt', example: '我有一个新计划。', exampleMeaning: 'Tôi có một kế hoạch mới.' },
  { id: 'h3-jieshao', level: 3, hanzi: '介绍', pinyin: 'jièshào', meaning: 'giới thiệu', topic: 'Giao tiếp', example: '请介绍一下自己。', exampleMeaning: 'Xin hãy giới thiệu đôi chút về bản thân.' },
  { id: 'h3-jiejue', level: 3, hanzi: '解决', pinyin: 'jiějué', meaning: 'giải quyết', topic: 'Công việc', example: '我们一起解决问题。', exampleMeaning: 'Chúng ta cùng giải quyết vấn đề.' },
  { id: 'h3-jingchang', level: 3, hanzi: '经常', pinyin: 'jīngcháng', meaning: 'thường xuyên', topic: 'Sinh hoạt', example: '我经常看中文书。', exampleMeaning: 'Tôi thường đọc sách tiếng Trung.' },
  { id: 'h4-jingli', level: 4, hanzi: '经历', pinyin: 'jīnglì', meaning: 'trải qua, trải nghiệm', topic: 'Cuộc sống', example: '这是一次特别的经历。', exampleMeaning: 'Đây là một trải nghiệm đặc biệt.' },
  { id: 'h4-jingji', level: 4, hanzi: '经济', pinyin: 'jīngjì', meaning: 'kinh tế', topic: 'Xã hội', example: '这个城市的经济发展很快。', exampleMeaning: 'Kinh tế thành phố này phát triển nhanh.' },
  { id: 'h4-jingzheng', level: 4, hanzi: '竞争', pinyin: 'jìngzhēng', meaning: 'cạnh tranh', topic: 'Công việc', example: '市场竞争越来越大。', exampleMeaning: 'Cạnh tranh thị trường ngày càng lớn.' },
  { id: 'h4-juxing', level: 4, hanzi: '举行', pinyin: 'jǔxíng', meaning: 'tổ chức (sự kiện)', topic: 'Xã hội', example: '学校举行了一个活动。', exampleMeaning: 'Trường tổ chức một hoạt động.' },
  { id: 'h4-jizhi', level: 4, hanzi: '积极', pinyin: 'jījí', meaning: 'tích cực', topic: 'Miêu tả', example: '她积极参加活动。', exampleMeaning: 'Cô ấy tích cực tham gia hoạt động.' },
  { id: 'h5-jichu', level: 5, hanzi: '基础', pinyin: 'jīchǔ', meaning: 'nền tảng, cơ sở', topic: 'Học tập', example: '语言学习需要打好基础。', exampleMeaning: 'Học ngôn ngữ cần xây nền tảng tốt.' },
  { id: 'h5-jiaqiang', level: 5, hanzi: '加强', pinyin: 'jiāqiáng', meaning: 'tăng cường, củng cố', topic: 'Công việc', example: '我们要加强合作。', exampleMeaning: 'Chúng ta cần tăng cường hợp tác.' },
  { id: 'h5-jieshi', level: 5, hanzi: '解释', pinyin: 'jiěshì', meaning: 'giải thích', topic: 'Giao tiếp', example: '请解释一下这个词。', exampleMeaning: 'Hãy giải thích từ này.' },
  { id: 'h5-jingyan', level: 5, hanzi: '经营', pinyin: 'jīngyíng', meaning: 'kinh doanh, điều hành', topic: 'Công việc', example: '她经营一家小店。', exampleMeaning: 'Cô ấy điều hành một cửa hàng nhỏ.' },
  { id: 'h5-jishu', level: 5, hanzi: '技术', pinyin: 'jìshù', meaning: 'kỹ thuật, công nghệ', topic: 'Khoa học', example: '这项技术很先进。', exampleMeaning: 'Công nghệ này rất tiên tiến.' },
  { id: 'h6-jicheng', level: 6, hanzi: '继承', pinyin: 'jìchéng', meaning: 'kế thừa', topic: 'Xã hội', example: '年轻人继承传统文化。', exampleMeaning: 'Người trẻ kế thừa văn hóa truyền thống.' },
  { id: 'h6-jinrong', level: 6, hanzi: '金融', pinyin: 'jīnróng', meaning: 'tài chính', topic: 'Công việc', example: '他在金融行业工作。', exampleMeaning: 'Anh ấy làm trong ngành tài chính.' },
  { id: 'h6-jingshen', level: 6, hanzi: '精神', pinyin: 'jīngshén', meaning: 'tinh thần', topic: 'Cuộc sống', example: '保持积极的精神状态。', exampleMeaning: 'Giữ trạng thái tinh thần tích cực.' },
  { id: 'h6-juewang', level: 6, hanzi: '绝望', pinyin: 'juéwàng', meaning: 'tuyệt vọng', topic: 'Cảm xúc', example: '遇到困难也不要绝望。', exampleMeaning: 'Gặp khó khăn cũng đừng tuyệt vọng.' },
  { id: 'h6-jianchi', level: 6, hanzi: '坚持', pinyin: 'jiānchí', meaning: 'kiên trì', topic: 'Cuộc sống', example: '坚持学习就会有进步。', exampleMeaning: 'Kiên trì học tập sẽ có tiến bộ.' },
  { id: 'h7-jianbie', level: 7, hanzi: '鉴别', pinyin: 'jiànbié', meaning: 'phân biệt, nhận định', topic: 'Tư duy', example: '需要仔细鉴别信息。', exampleMeaning: 'Cần xem xét thông tin cẩn thận.' },
  { id: 'h7-jianying', level: 7, hanzi: '坚硬', pinyin: 'jiānyìng', meaning: 'cứng, rắn chắc', topic: 'Miêu tả', example: '这块石头非常坚硬。', exampleMeaning: 'Tảng đá này vô cùng cứng.' },
  { id: 'h7-jiaodian', level: 7, hanzi: '焦点', pinyin: 'jiāodiǎn', meaning: 'trọng tâm, tiêu điểm', topic: 'Xã hội', example: '这件事成为讨论的焦点。', exampleMeaning: 'Việc này trở thành trọng tâm thảo luận.' },
  { id: 'h7-jingque', level: 7, hanzi: '精确', pinyin: 'jīngquè', meaning: 'chính xác', topic: 'Tư duy', example: '请提供精确的数据。', exampleMeaning: 'Xin cung cấp dữ liệu chính xác.' },
  { id: 'h7-jiechu', level: 7, hanzi: '杰出', pinyin: 'jiéchū', meaning: 'xuất chúng', topic: 'Miêu tả', example: '她是一位杰出的学者。', exampleMeaning: 'Cô ấy là một học giả xuất chúng.' },
  { id: 'h8-jianxun', level: 8, hanzi: '艰辛', pinyin: 'jiānxīn', meaning: 'gian khổ', topic: 'Cuộc sống', example: '他们经历了艰辛的岁月。', exampleMeaning: 'Họ đã trải qua những năm tháng gian khổ.' },
  { id: 'h8-jingxiang', level: 8, hanzi: '景象', pinyin: 'jǐngxiàng', meaning: 'cảnh tượng, khung cảnh', topic: 'Thiên nhiên', example: '眼前的景象令人难忘。', exampleMeaning: 'Khung cảnh trước mắt khiến người ta khó quên.' },
  { id: 'h8-juyou', level: 8, hanzi: '具有', pinyin: 'jùyǒu', meaning: 'có, mang (đặc điểm)', topic: 'Tư duy', example: '这项研究具有重要意义。', exampleMeaning: 'Nghiên cứu này có ý nghĩa quan trọng.' },
  { id: 'h8-jingyan', level: 8, hanzi: '精湛', pinyin: 'jīngzhàn', meaning: 'điêu luyện, tinh xảo', topic: 'Nghệ thuật', example: '他的技艺十分精湛。', exampleMeaning: 'Kỹ nghệ của anh ấy vô cùng điêu luyện.' },
  { id: 'h8-jixian', level: 8, hanzi: '极限', pinyin: 'jíxiàn', meaning: 'giới hạn cực đại', topic: 'Tư duy', example: '运动员不断挑战自己的极限。', exampleMeaning: 'Vận động viên không ngừng thử thách giới hạn bản thân.' },
  { id: 'h9-jingui', level: 9, hanzi: '精髓', pinyin: 'jīngsuǐ', meaning: 'tinh túy, cốt lõi', topic: 'Tư duy', example: '这本书抓住了问题的精髓。', exampleMeaning: 'Cuốn sách nắm bắt được cốt lõi vấn đề.' },
  { id: 'h9-jingmi', level: 9, hanzi: '精密', pinyin: 'jīngmì', meaning: 'chính xác, tinh vi', topic: 'Khoa học', example: '这是一台精密的仪器。', exampleMeaning: 'Đây là một thiết bị tinh vi.' },
  { id: 'h9-jingdian', level: 9, hanzi: '经典', pinyin: 'jīngdiǎn', meaning: 'kinh điển', topic: 'Nghệ thuật', example: '这部作品已成为经典。', exampleMeaning: 'Tác phẩm này đã trở thành kinh điển.' },
  { id: 'h9-jianjie', level: 9, hanzi: '间接', pinyin: 'jiànjiē', meaning: 'gián tiếp', topic: 'Tư duy', example: '这个决定产生了间接影响。', exampleMeaning: 'Quyết định này tạo ra ảnh hưởng gián tiếp.' },
  { id: 'h9-jixu', level: 9, hanzi: '继而', pinyin: 'jìér', meaning: 'tiếp đó, sau đó', topic: 'Giao tiếp', example: '先分析原因，继而提出方案。', exampleMeaning: 'Trước tiên phân tích nguyên nhân, sau đó đưa ra phương án.' },
];

const extraVocabulary = [
  [2, '方便', 'fāngbiàn', 'thuận tiện', 'Sinh hoạt', '这里坐地铁很方便。', 'Ở đây đi tàu điện ngầm rất thuận tiện.'],
  [2, '认真', 'rènzhēn', 'chăm chú, nghiêm túc', 'Học tập', '她认真地做作业。', 'Cô ấy chăm chú làm bài tập.'],
  [2, '复习', 'fùxí', 'ôn tập', 'Học tập', '考试前要复习生词。', 'Trước kỳ thi cần ôn từ mới.'],
  [2, '早上', 'zǎoshang', 'buổi sáng', 'Thời gian', '我早上七点起床。', 'Tôi thức dậy lúc bảy giờ sáng.'],
  [2, '晚上', 'wǎnshang', 'buổi tối', 'Thời gian', '晚上我们一起吃饭。', 'Buổi tối chúng tôi cùng ăn cơm.'],
  [2, '休息', 'xiūxi', 'nghỉ ngơi', 'Sinh hoạt', '累了就休息一下。', 'Mệt thì nghỉ một lát.'],
  [2, '运动', 'yùndòng', 'vận động, thể thao', 'Sinh hoạt', '我每天运动半个小时。', 'Mỗi ngày tôi vận động nửa tiếng.'],
  [2, '生日', 'shēngrì', 'sinh nhật', 'Cuộc sống', '今天是妹妹的生日。', 'Hôm nay là sinh nhật em gái.'],
  [2, '颜色', 'yánsè', 'màu sắc', 'Miêu tả', '你喜欢什么颜色？', 'Bạn thích màu gì?'],
  [2, '便宜', 'piányi', 'rẻ', 'Ăn uống', '这家店的水果很便宜。', 'Trái cây ở cửa hàng này rất rẻ.'],
  [2, '帮助', 'bāngzhù', 'giúp đỡ', 'Giao tiếp', '谢谢你帮助我。', 'Cảm ơn bạn đã giúp tôi.'],
  [2, '机场', 'jīchǎng', 'sân bay', 'Địa điểm', '我们去机场接朋友。', 'Chúng tôi ra sân bay đón bạn.'],
  [2, '公共汽车', 'gōnggòng qìchē', 'xe buýt', 'Địa điểm', '我坐公共汽车去学校。', 'Tôi đi xe buýt đến trường.'],
  [2, '为什么', 'wèishénme', 'tại sao', 'Giao tiếp', '你为什么喜欢中文？', 'Tại sao bạn thích tiếng Trung?'],
  [2, '牛奶', 'niúnǎi', 'sữa bò', 'Ăn uống', '早上我喝一杯牛奶。', 'Buổi sáng tôi uống một cốc sữa.'],
  [3, '终于', 'zhōngyú', 'cuối cùng', 'Thời gian', '我们终于找到那家饭馆了。', 'Cuối cùng chúng tôi cũng tìm được nhà hàng đó.'],
  [3, '发现', 'fāxiàn', 'phát hiện', 'Tư duy', '我发现一个有趣的问题。', 'Tôi phát hiện một vấn đề thú vị.'],
  [3, '需要', 'xūyào', 'cần, cần phải', 'Giao tiếp', '学习语言需要时间。', 'Học ngôn ngữ cần thời gian.'],
  [3, '当然', 'dāngrán', 'đương nhiên', 'Giao tiếp', '当然可以，我来帮你。', 'Đương nhiên là được, để tôi giúp bạn.'],
  [3, '特别', 'tèbié', 'đặc biệt', 'Miêu tả', '今天的天气特别好。', 'Thời tiết hôm nay đặc biệt đẹp.'],
  [3, '机会', 'jīhuì', 'cơ hội', 'Cuộc sống', '这是练习口语的好机会。', 'Đây là cơ hội tốt để luyện nói.'],
  [3, '变化', 'biànhuà', 'thay đổi, biến đổi', 'Cuộc sống', '这几年城市变化很大。', 'Mấy năm nay thành phố thay đổi rất nhiều.'],
  [3, '影响', 'yǐngxiǎng', 'ảnh hưởng', 'Xã hội', '睡眠会影响学习效率。', 'Giấc ngủ có thể ảnh hưởng hiệu quả học tập.'],
  [3, '习惯', 'xíguàn', 'thói quen', 'Sinh hoạt', '早起是一个好习惯。', 'Dậy sớm là một thói quen tốt.'],
  [3, '选择', 'xuǎnzé', 'lựa chọn', 'Giao tiếp', '你可以选择自己喜欢的书。', 'Bạn có thể chọn quyển sách mình thích.'],
  [3, '参加', 'cānjiā', 'tham gia', 'Xã hội', '他参加了学校的活动。', 'Anh ấy tham gia hoạt động của trường.'],
  [3, '迟到', 'chídào', 'đến muộn', 'Thời gian', '开会不要迟到。', 'Đừng đến muộn buổi họp.'],
  [3, '努力', 'nǔlì', 'nỗ lực', 'Học tập', '只要努力，就会进步。', 'Chỉ cần nỗ lực thì sẽ tiến bộ.'],
  [3, '了解', 'liǎojiě', 'tìm hiểu, hiểu rõ', 'Giao tiếp', '我想了解中国文化。', 'Tôi muốn tìm hiểu văn hóa Trung Quốc.'],
  [3, '邻居', 'línjū', 'hàng xóm', 'Con người', '我的邻居很热情。', 'Hàng xóm của tôi rất nhiệt tình.'],
  [3, '礼物', 'lǐwù', 'quà tặng', 'Cuộc sống', '这是送给你的礼物。', 'Đây là món quà tặng bạn.'],
  [4, '由于', 'yóuyú', 'do, bởi vì', 'Giao tiếp', '由于下雨，活动改到室内。', 'Do trời mưa, hoạt động chuyển vào trong nhà.'],
  [4, '及时', 'jíshí', 'kịp thời', 'Thời gian', '请及时回复邮件。', 'Vui lòng trả lời email kịp thời.'],
  [4, '适合', 'shìhé', 'phù hợp', 'Miêu tả', '这本书适合初学者。', 'Cuốn sách này phù hợp với người mới học.'],
  [4, '证明', 'zhèngmíng', 'chứng minh', 'Tư duy', '结果证明这个方法有效。', 'Kết quả chứng minh phương pháp này có hiệu quả.'],
  [4, '复杂', 'fùzá', 'phức tạp', 'Miêu tả', '这个问题没有想象中复杂。', 'Vấn đề này không phức tạp như tưởng tượng.'],
  [4, '结果', 'jiéguǒ', 'kết quả', 'Học tập', '我们期待最后的结果。', 'Chúng tôi mong đợi kết quả cuối cùng.'],
  [4, '负责', 'fùzé', 'chịu trách nhiệm', 'Công việc', '她负责安排会议。', 'Cô ấy chịu trách nhiệm sắp xếp cuộc họp.'],
  [4, '过程', 'guòchéng', 'quá trình', 'Học tập', '学习的过程也很重要。', 'Quá trình học tập cũng rất quan trọng.'],
  [4, '交流', 'jiāoliú', 'trao đổi, giao lưu', 'Giao tiếp', '我们用中文交流。', 'Chúng tôi trao đổi bằng tiếng Trung.'],
  [4, '保护', 'bǎohù', 'bảo vệ', 'Thiên nhiên', '每个人都应该保护环境。', 'Mỗi người đều nên bảo vệ môi trường.'],
  [4, '发展', 'fāzhǎn', 'phát triển', 'Xã hội', '科技发展改变了生活。', 'Sự phát triển công nghệ đã thay đổi cuộc sống.'],
  [4, '例如', 'lìrú', 'ví dụ như', 'Giao tiếp', '我喜欢水果，例如苹果和橙子。', 'Tôi thích trái cây, ví dụ như táo và cam.'],
  [4, '目标', 'mùbiāo', 'mục tiêu', 'Học tập', '我们要为目标继续努力。', 'Chúng ta cần tiếp tục nỗ lực vì mục tiêu.'],
  [4, '直接', 'zhíjiē', 'trực tiếp', 'Giao tiếp', '有问题可以直接问我。', 'Có vấn đề thì có thể hỏi tôi trực tiếp.'],
  [4, '经验', 'jīngyàn', 'kinh nghiệm', 'Công việc', '他有丰富的教学经验。', 'Anh ấy có nhiều kinh nghiệm giảng dạy.'],
  [5, '逐渐', 'zhújiàn', 'dần dần', 'Thời gian', '天气逐渐变暖了。', 'Thời tiết dần ấm lên.'],
  [5, '采取', 'cǎiqǔ', 'áp dụng, thực hiện', 'Công việc', '我们采取了新的办法。', 'Chúng tôi đã áp dụng cách làm mới.'],
  [5, '改善', 'gǎishàn', 'cải thiện', 'Cuộc sống', '运动可以改善睡眠。', 'Vận động có thể cải thiện giấc ngủ.'],
  [5, '优势', 'yōushì', 'ưu thế', 'Công việc', '团队合作是我们的优势。', 'Hợp tác nhóm là ưu thế của chúng tôi.'],
  [5, '趋势', 'qūshì', 'xu hướng', 'Xã hội', '线上学习越来越普遍，这是一个趋势。', 'Học trực tuyến ngày càng phổ biến, đây là một xu hướng.'],
  [5, '资源', 'zīyuán', 'tài nguyên, nguồn lực', 'Thiên nhiên', '水是一种重要的资源。', 'Nước là một nguồn tài nguyên quan trọng.'],
  [5, '效率', 'xiàolǜ', 'hiệu suất', 'Công việc', '合理安排时间能提高效率。', 'Sắp xếp thời gian hợp lý có thể nâng cao hiệu suất.'],
  [5, '保持', 'bǎochí', 'duy trì, giữ', 'Cuộc sống', '请保持安静。', 'Vui lòng giữ yên lặng.'],
  [5, '达到', 'dádào', 'đạt đến', 'Học tập', '她的中文已经达到中级水平。', 'Tiếng Trung của cô ấy đã đạt trình độ trung cấp.'],
  [5, '范围', 'fànwéi', 'phạm vi', 'Tư duy', '讨论范围包括教育和科技。', 'Phạm vi thảo luận gồm giáo dục và công nghệ.'],
  [5, '材料', 'cáiliào', 'tài liệu, vật liệu', 'Học tập', '请先阅读这些学习材料。', 'Hãy đọc những tài liệu học tập này trước.'],
  [5, '申请', 'shēnqǐng', 'đăng ký, xin', 'Công việc', '他申请了一个学习项目。', 'Anh ấy đăng ký một chương trình học.'],
  [5, '尊重', 'zūnzhòng', 'tôn trọng', 'Xã hội', '我们应该尊重不同的意见。', 'Chúng ta nên tôn trọng những ý kiến khác nhau.'],
  [5, '丰富', 'fēngfù', 'phong phú', 'Miêu tả', '这次旅行让我的生活更丰富。', 'Chuyến đi này làm cuộc sống của tôi phong phú hơn.'],
  [5, '表达', 'biǎodá', 'biểu đạt', 'Giao tiếp', '她能清楚地表达自己的想法。', 'Cô ấy có thể biểu đạt suy nghĩ của mình rõ ràng.'],
  [6, '趋势', 'qūshì', 'xu hướng', 'Xã hội', '数字化已经成为明显的趋势。', 'Số hóa đã trở thành một xu hướng rõ rệt.'],
  [6, '承担', 'chéngdān', 'gánh vác, đảm nhận', 'Công việc', '每个人都要承担自己的责任。', 'Mỗi người đều phải đảm nhận trách nhiệm của mình.'],
  [6, '因素', 'yīnsù', 'yếu tố', 'Tư duy', '成功受到很多因素的影响。', 'Thành công chịu ảnh hưởng của nhiều yếu tố.'],
  [6, '现象', 'xiànxiàng', 'hiện tượng', 'Xã hội', '这种现象值得进一步研究。', 'Hiện tượng này đáng được nghiên cứu thêm.'],
  [6, '范围', 'fànwéi', 'phạm vi', 'Tư duy', '研究范围还需要扩大。', 'Phạm vi nghiên cứu vẫn cần được mở rộng.'],
  [6, '体现', 'tǐxiàn', 'thể hiện', 'Tư duy', '这项设计体现了团队的想法。', 'Thiết kế này thể hiện ý tưởng của nhóm.'],
  [6, '促进', 'cùjìn', 'thúc đẩy', 'Xã hội', '交流能够促进相互理解。', 'Giao lưu có thể thúc đẩy sự thấu hiểu lẫn nhau.'],
  [6, '维护', 'wéihù', 'duy trì, bảo vệ', 'Xã hội', '大家共同维护公共秩序。', 'Mọi người cùng duy trì trật tự công cộng.'],
  [6, '逐步', 'zhúbù', 'từng bước', 'Thời gian', '城市交通正在逐步改善。', 'Giao thông thành phố đang từng bước được cải thiện.'],
  [6, '观点', 'guāndiǎn', 'quan điểm', 'Tư duy', '他提出了不同的观点。', 'Anh ấy đưa ra một quan điểm khác.'],
  [6, '实践', 'shíjiàn', 'thực tiễn, thực hành', 'Học tập', '理论需要结合实践。', 'Lý luận cần kết hợp với thực tiễn.'],
  [6, '现状', 'xiànzhuàng', 'hiện trạng', 'Xã hội', '我们需要先了解现状。', 'Chúng ta cần tìm hiểu hiện trạng trước.'],
  [6, '实施', 'shíshī', 'thực hiện', 'Công việc', '公司实施了新的培训计划。', 'Công ty đã thực hiện kế hoạch đào tạo mới.'],
  [6, '反映', 'fǎnyìng', 'phản ánh', 'Giao tiếp', '调查结果反映了大家的需求。', 'Kết quả khảo sát phản ánh nhu cầu của mọi người.'],
  [6, '显著', 'xiǎnzhù', 'rõ rệt, đáng kể', 'Miêu tả', '这项技术取得了显著进步。', 'Công nghệ này đã đạt tiến bộ đáng kể.'],
  [7, '辨别', 'biànbié', 'nhận biết, phân biệt', 'Tư duy', '读者需要辨别信息的来源。', 'Người đọc cần phân biệt nguồn thông tin.'],
  [7, '阐述', 'chǎnshù', 'trình bày, giải thích', 'Giao tiếp', '作者在文章中阐述了自己的观点。', 'Tác giả trình bày quan điểm của mình trong bài viết.'],
  [7, '推测', 'tuīcè', 'suy đoán', 'Tư duy', '我们只能根据资料推测原因。', 'Chúng ta chỉ có thể suy đoán nguyên nhân dựa trên tài liệu.'],
  [7, '倾向', 'qīngxiàng', 'khuynh hướng', 'Xã hội', '调查显示出明显的变化倾向。', 'Khảo sát cho thấy khuynh hướng thay đổi rõ rệt.'],
  [7, '协调', 'xiétiáo', 'điều phối, phối hợp', 'Công việc', '各部门需要协调行动。', 'Các phòng ban cần phối hợp hành động.'],
  [7, '范畴', 'fànchóu', 'phạm trù, lĩnh vực', 'Tư duy', '这个问题属于社会学范畴。', 'Vấn đề này thuộc phạm trù xã hội học.'],
  [7, '依据', 'yījù', 'căn cứ', 'Tư duy', '结论必须有事实依据。', 'Kết luận phải có căn cứ thực tế.'],
  [7, '有效', 'yǒuxiào', 'có hiệu quả', 'Công việc', '双方找到了有效的解决方法。', 'Hai bên đã tìm ra phương pháp giải quyết hiệu quả.'],
  [7, '局限', 'júxiàn', 'hạn chế', 'Tư duy', '这种方法也有一定的局限。', 'Phương pháp này cũng có những hạn chế nhất định.'],
  [7, '争议', 'zhēngyì', 'tranh cãi, bất đồng', 'Xã hội', '这个话题一直存在争议。', 'Chủ đề này luôn tồn tại tranh cãi.'],
  [7, '论证', 'lùnzhèng', 'lập luận, chứng minh', 'Tư duy', '作者用数据论证了这一结论。', 'Tác giả dùng dữ liệu để chứng minh kết luận này.'],
  [7, '客观', 'kèguān', 'khách quan', 'Tư duy', '评价时应该保持客观。', 'Khi đánh giá nên giữ thái độ khách quan.'],
  [7, '调节', 'tiáojié', 'điều chỉnh', 'Cuộc sống', '音乐有时能调节情绪。', 'Âm nhạc đôi khi có thể điều chỉnh cảm xúc.'],
  [7, '普遍', 'pǔbiàn', 'phổ biến', 'Xã hội', '网络阅读已经十分普遍。', 'Đọc trực tuyến đã rất phổ biến.'],
  [7, '呈现', 'chéngxiàn', 'thể hiện,呈 ra', 'Miêu tả', '报告呈现了新的研究结果。', 'Báo cáo trình bày kết quả nghiên cứu mới.'],
  [8, '脉络', 'màiluò', 'mạch, hệ thống liên kết', 'Tư duy', '作者梳理了事件发展的脉络。', 'Tác giả hệ thống lại mạch phát triển của sự kiện.'],
  [8, '阐释', 'chǎnshì', 'diễn giải', 'Giao tiếp', '文章对这一概念作了详细阐释。', 'Bài viết diễn giải chi tiết khái niệm này.'],
  [8, '演变', 'yǎnbiàn', 'diễn biến, tiến hóa', 'Thời gian', '语言会随着社会不断演变。', 'Ngôn ngữ sẽ không ngừng biến đổi theo xã hội.'],
  [8, '折射', 'zhéshè', 'phản ánh, khúc xạ', 'Tư duy', '这个故事折射出时代的变化。', 'Câu chuyện này phản ánh sự thay đổi của thời đại.'],
  [8, '审慎', 'shěnshèn', 'thận trọng', 'Tư duy', '面对复杂信息，我们应当审慎判断。', 'Trước thông tin phức tạp, chúng ta nên đánh giá thận trọng.'],
  [8, '交织', 'jiāozhī', 'đan xen', 'Miêu tả', '作品中现实与记忆相互交织。', 'Trong tác phẩm, hiện thực và ký ức đan xen nhau.'],
  [8, '脆弱', 'cuìruò', 'mong manh, yếu ớt', 'Miêu tả', '生态系统有时十分脆弱。', 'Hệ sinh thái đôi khi rất mong manh.'],
  [8, '赋予', 'fùyǔ', 'trao cho,赋 cho', 'Giao tiếp', '艺术赋予日常生活新的意义。', 'Nghệ thuật trao ý nghĩa mới cho đời sống thường ngày.'],
  [8, '维系', 'wéixì', 'duy trì, giữ gìn', 'Cuộc sống', '信任是维系关系的重要基础。', 'Niềm tin là nền tảng quan trọng để duy trì quan hệ.'],
  [8, '彰显', 'zhāngxiǎn', 'làm nổi bật', 'Miêu tả', '细节彰显了作者的用心。', 'Chi tiết làm nổi bật sự dụng tâm của tác giả.'],
  [8, '权衡', 'quánhéng', 'cân nhắc, cân bằng', 'Tư duy', '作决定前要权衡利弊。', 'Trước khi quyết định cần cân nhắc lợi hại.'],
  [8, '迥异', 'jiǒngyì', 'khác biệt rõ rệt', 'Miêu tả', '两种观点的出发点迥异。', 'Điểm xuất phát của hai quan điểm khác biệt rõ rệt.'],
  [8, '凝聚', 'níngjù', 'kết tụ, tập hợp', 'Xã hội', '共同目标凝聚了团队力量。', 'Mục tiêu chung tập hợp sức mạnh của đội ngũ.'],
  [8, '诠释', 'quánshì', 'diễn giải, thể hiện', 'Nghệ thuật', '演员用细腻的表演诠释角色。', 'Diễn viên dùng lối diễn tinh tế để thể hiện nhân vật.'],
  [8, '深远', 'shēnyuǎn', 'sâu rộng, lâu dài', 'Miêu tả', '这项改革产生了深远影响。', 'Cuộc cải cách này tạo ra ảnh hưởng sâu rộng.'],
  [9, '内涵', 'nèihán', 'nội hàm, ý nghĩa sâu xa', 'Tư duy', '理解一个概念要把握它的内涵。', 'Muốn hiểu một khái niệm cần nắm được nội hàm của nó.'],
  [9, '诠释', 'quánshì', 'diễn giải, thể hiện', 'Nghệ thuật', '这部作品重新诠释了传统主题。', 'Tác phẩm này diễn giải lại chủ đề truyền thống.'],
  [9, '范式', 'fànshì', 'mô thức, hệ hình', 'Tư duy', '研究者提出了新的分析范式。', 'Nhà nghiên cứu đề xuất mô thức phân tích mới.'],
  [9, '悖论', 'bèilùn', 'nghịch lý', 'Tư duy', '这个结论看起来像一个悖论。', 'Kết luận này thoạt nhìn giống một nghịch lý.'],
  [9, '脉络', 'màiluò', 'mạch, hệ thống liên kết', 'Tư duy', '文章清楚地呈现了论证脉络。', 'Bài viết trình bày rõ mạch lập luận.'],
  [9, '洞见', 'dòngjiàn', 'nhận định sâu sắc', 'Tư duy', '作者对时代有独到的洞见。', 'Tác giả có nhận định độc đáo về thời đại.'],
  [9, '兼容', 'jiānróng', 'tương thích, dung hòa', 'Khoa học', '新系统能够兼容多种格式。', 'Hệ thống mới có thể tương thích với nhiều định dạng.'],
  [9, '蕴含', 'yùnhán', 'hàm chứa', 'Tư duy', '简单的表达也可能蕴含深意。', 'Cách diễn đạt đơn giản cũng có thể hàm chứa ý sâu sắc.'],
  [9, '诟病', 'gòubìng', 'chê trách, phê phán', 'Xã hội', '这种做法长期以来备受诟病。', 'Cách làm này từ lâu đã bị phê phán nhiều.'],
  [9, '权衡', 'quánhéng', 'cân nhắc, cân bằng', 'Tư duy', '决策者需要权衡多方利益。', 'Người ra quyết định cần cân nhắc lợi ích nhiều bên.'],
  [9, '建构', 'jiàn gòu', 'kiến tạo, xây dựng', 'Tư duy', '知识是在交流中逐渐建构的。', 'Tri thức dần được kiến tạo trong quá trình trao đổi.'],
  [9, '迭代', 'diédài', 'lặp lại, cải tiến theo vòng', 'Khoa học', '产品经过多次迭代后更加成熟。', 'Sản phẩm trưởng thành hơn sau nhiều lần cải tiến.'],
  [9, '彰显', 'zhāngxiǎn', 'làm nổi bật', 'Giao tiếp', '措辞彰显了作者的立场。', 'Cách dùng từ làm nổi bật lập trường của tác giả.'],
  [9, '辩证', 'biànzhèng', 'biện chứng', 'Tư duy', '我们要辩证地看待这个问题。', 'Chúng ta cần nhìn nhận vấn đề này một cách biện chứng.'],
  [9, '融汇', 'rónghuì', 'hòa quyện, kết hợp', 'Nghệ thuật', '这部作品融汇了多种艺术风格。', 'Tác phẩm này hòa quyện nhiều phong cách nghệ thuật.'],
].map(([level, hanzi, pinyin, meaning, topic, example, exampleMeaning], index) => ({
  id: `h${level}-extra-${index + 1}`,
  level,
  hanzi,
  pinyin,
  meaning,
  topic,
  example,
  exampleMeaning,
}));

const originalCuratedVocabulary = [...baseVocabulary, ...extraVocabulary];
const advancedCuratedWords = new Map();
originalCuratedVocabulary.forEach((word) => {
  if (word.level >= 7 && !advancedCuratedWords.has(word.hanzi)) {
    advancedCuratedWords.set(word.hanzi, { ...word, level: '7-9' });
  }
});
const curatedVocabulary = [
  ...originalCuratedVocabulary.filter((word) => word.level < 7),
  ...advancedCuratedWords.values(),
];
const curatedLevelKeys = new Set(curatedVocabulary.map((word) => `${word.level}:${word.hanzi}`));
const curatedAdvancedWordSet = new Set(advancedCuratedWords.keys());

const hskVocabularyTopics = [
  { topic: 'Con người & gia đình', pattern: /\b(person|people|human|man|woman|father|mother|parent|family|friend|child|children|son|daughter|husband|wife|brother|sister|grandfather|grandmother|neighbor|guest|leader|member|name|age|marry|marriage)\b/i },
  { topic: 'Ăn uống', pattern: /\b(food|eat|drink|meal|rice|fruit|vegetable|meat|fish|cook|cooking|restaurant|taste|hungry|thirsty|bread|bun|dumpling|dish|tea|coffee|soup|egg|milk|sugar|salt|sweet|bitter|spicy|cup|glass)\b/i },
  { topic: 'Sức khỏe & cơ thể', pattern: /\b(health|healthy|ill|sick|hospital|medicine|medical|doctor|disease|pain|body|head|eye|ear|nose|mouth|hand|foot|leg|arm|heart|blood|exercise|patient|treatment|fever|injury)\b/i },
  { topic: 'Thiên nhiên & thời tiết', pattern: /\b(weather|rain|snow|wind|cloud|sun|moon|star|tree|flower|plant|animal|bird|mountain|river|sea|ocean|earth|fire|stone|temperature|forest|grass|lake|nature|environment|sky|air)\b/i },
  { topic: 'Du lịch & giao thông', pattern: /\b(travel|journey|trip|tour|tourist|transport|traffic|car|bus|train|plane|airplane|airport|station|road|street|direction|map|ticket|hotel|arrive|departure|drive|ride|ship|boat|bicycle|bike|subway|underground)\b/i },
  { topic: 'Mua sắm & tiền bạc', pattern: /\b(buy|purchase|sell|price|money|pay|cost|market|shop|store|supermarket|cheap|expensive|bank|account|cash|bill|credit|spend|save|currency|trade|customer)\b/i },
  { topic: 'Học tập & công việc', pattern: /\b(school|class|teach|teacher|learn|study|student|book|education|exam|course|homework|work|job|company|office|profession|career|meeting|employer|employee|factory|research|university|college|lesson|knowledge)\b/i },
  { topic: 'Nhà cửa & sinh hoạt', pattern: /\b(home|house|room|bed|door|window|table|chair|furniture|clothes|wear|wash|clean|open|close|phone|telephone|computer|bag|key|kitchen|bathroom|floor|wall|building|object|tool|machine|light|electricity|television|tv)\b/i },
  { topic: 'Giao tiếp & ngôn ngữ', pattern: /\b(say|speak|talk|language|word|question|answer|tell|ask|write|read|message|call|conversation|discuss|news|media|letter|email|listen|speech|pronounce|explain|introduce|greet|thanks|sorry|hello|goodbye)\b/i },
  { topic: 'Cảm xúc & suy nghĩ', pattern: /\b(feel|feeling|happy|sad|angry|love|worry|hope|think|believe|know|remember|forget|understand|idea|opinion|mind|plan|decide|consider|reason|attitude|character|interest|afraid|excited|surprised)\b/i },
  { topic: 'Xã hội & văn hóa', pattern: /\b(country|government|politic|law|society|history|culture|tradition|nation|custom|art|music|sport|religion|war|peace|public|community|rule|right|responsibility|festival|museum|movie|film|performance|literature)\b/i },
  { topic: 'Khoa học & công nghệ', pattern: /\b(technology|science|computer|internet|data|system|network|digital|software|program|information|electric|energy|device|robot|engineer|technical|website|online|machine|research)\b/i },
  { topic: 'Ngày tháng & thời gian', pattern: /\b(time|day|daytime|week|month|year|today|tomorrow|yesterday|morning|afternoon|evening|night|hour|minute|second|date|calendar|season|weekend|weekday|early|late|period|past|future|daily|often|always|never)\b/i },
  { topic: 'Số đếm & đo lường', pattern: /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|dozen|hundred|thousand|million|billion|first|second|third|half|quarter|pair|percent|percentage|number|numeral|count|quantity|amount|unit|measure|meter|kilogram|gram|ton|degree|score|total|sum|average|classifier)\b/i },
  { topic: 'Địa điểm & phương hướng', pattern: /\b(place|location|position|side|edge|left|right|front|back|inside|outside|above|below|near|far|north|south|east|west|center|middle|around|between|opposite|area|region|district|address|there|here|where)\b/i },
  { topic: 'Đặc điểm & tính chất', pattern: /\b(big|small|large|little|long|short|high|low|old|new|fast|slow|good|bad|beautiful|ugly|easy|difficult|important|famous|popular|special|common|normal|strange|quiet|loud|hard|soft|strong|weak|light|heavy|dark|bright|clear|full|empty|wide|narrow|thick|thin|warm|cold|hot|cool|color|colour|red|yellow|blue|white|black|green|gray|grey|pink|purple|brown|size|quality|state|style|type|shape|very|really)\b/i },
  { topic: 'Nghệ thuật & thể thao', pattern: /\b(sport|game|team|player|ball|football|soccer|basketball|tennis|swim|swimming|race|competition|music|song|dance|painting|draw|picture|photo|photograph|camera|movie|film|theater|theatre|actor|actress|concert|instrument|art|performance)\b/i },
  { topic: 'Hành động & hoạt động', pattern: /\bto (do|make|take|give|put|bring|carry|hold|keep|use|change|move|turn|start|stop|finish|begin|help|choose|find|look|see|watch|show|send|receive|leave|return|follow|meet|join|play|sing|dance|run|sit|stand|wait|try|reach|build|break|fall|throw|open|close|wear|wash|clean|happen|become|grow|continue|remain|appear|disappear|win|lose|pass|fail|solve|create|produce|include|contain|offer|accept|refuse|allow|agree|disagree|arrange|prepare|decide|check|compare|choose|undergo|avoid|protect|support|improve|develop)\b/i },
  { topic: 'Từ chức năng & ngữ pháp', pattern: /^(no|not|all|both|each|every|some|any|none|only|also|another|other|same|different|already|still|again|almost|perhaps|maybe|probably|certainly|because|although|however|therefore|and|or|but|if|then|yes|okay|ok|please|welcome|hello|goodbye|what|who|which|whose|when|where|why|how)\b/i },
];

function getHskVocabularyTopic(word) {
  const definition = word.definitions.join('; ');
  return hskVocabularyTopics.find(({ pattern }) => pattern.test(definition))?.topic || 'Từ vựng tổng hợp';
}

const vocabularyTopicAliases = {
  'Chào hỏi': 'Giao tiếp & ngôn ngữ',
  'Con người': 'Con người & gia đình',
  'Giao tiếp': 'Giao tiếp & ngôn ngữ',
  'Học tập': 'Học tập & công việc',
  'Công việc': 'Học tập & công việc',
  'Sinh hoạt': 'Nhà cửa & sinh hoạt',
  'Cuộc sống': 'Nhà cửa & sinh hoạt',
  'Miêu tả': 'Đặc điểm & tính chất',
  'Tư duy': 'Cảm xúc & suy nghĩ',
  'Cảm xúc': 'Cảm xúc & suy nghĩ',
  'Xã hội': 'Xã hội & văn hóa',
  'Nghệ thuật': 'Nghệ thuật & thể thao',
  'Khoa học': 'Khoa học & công nghệ',
  'Thời gian': 'Ngày tháng & thời gian',
  'Thiên nhiên': 'Thiên nhiên & thời tiết',
  'Địa điểm': 'Địa điểm & phương hướng',
};

const vocabularyTopicFamilies = {
  'Con người & gia đình': 'Con người & sức khỏe',
  'Sức khỏe & cơ thể': 'Con người & sức khỏe',
  'Cảm xúc & suy nghĩ': 'Con người & sức khỏe',
  'Giao tiếp & ngôn ngữ': 'Giao tiếp & xã hội',
  'Từ chức năng & ngữ pháp': 'Giao tiếp & xã hội',
  'Xã hội & văn hóa': 'Giao tiếp & xã hội',
  'Nghệ thuật & thể thao': 'Giao tiếp & xã hội',
  'Đặc điểm & tính chất': 'Đặc điểm & tính chất',
  'Ăn uống': 'Ăn uống & mua sắm',
  'Mua sắm & tiền bạc': 'Ăn uống & mua sắm',
  'Thiên nhiên & thời tiết': 'Du lịch & địa điểm',
  'Địa điểm & phương hướng': 'Du lịch & địa điểm',
  'Du lịch & giao thông': 'Du lịch & địa điểm',
  'Học tập & công việc': 'Học tập & công việc',
  'Khoa học & công nghệ': 'Học tập & công việc',
  'Nhà cửa & sinh hoạt': 'Sinh hoạt & hành động',
  'Hành động & hoạt động': 'Sinh hoạt & hành động',
  'Ngày tháng & thời gian': 'Thời gian & số liệu',
  'Số đếm & đo lường': 'Thời gian & số liệu',
  'Từ vựng tổng hợp': 'Từ vựng tổng hợp',
};

const relatedTopicMergeTargets = {
  'Con người & sức khỏe': 'Giao tiếp & xã hội',
  'Đặc điểm & tính chất': 'Con người & sức khỏe',
  'Học tập & công việc': 'Giao tiếp & xã hội',
  'Thời gian & số liệu': 'Sinh hoạt & hành động',
};

function groupVocabularyTopics(words) {
  const levels = new Map();
  words.forEach((word) => {
    const sourceTopic = vocabularyTopicAliases[word.topic] || word.topic;
    const topic = vocabularyTopicFamilies[sourceTopic] || sourceTopic;
    if (!levels.has(word.level)) levels.set(word.level, new Map());
    const topics = levels.get(word.level);
    if (!topics.has(topic)) topics.set(topic, []);
    topics.get(topic).push(word);
  });

  const groupedWords = [];
  levels.forEach((topics) => {
    let merged = true;
    while (merged) {
      merged = false;
      for (const [topic, topicWords] of topics) {
        const target = relatedTopicMergeTargets[topic];
        if (topicWords.length < 10 && target && target !== topic) {
          topics.set(target, [...(topics.get(target) || []), ...topicWords]);
          topics.delete(topic);
          merged = true;
          break;
        }
      }
    }

    topics.forEach((topicWords, topic) => {
      const groupCount = Math.ceil(topicWords.length / 20);
      const baseSize = Math.floor(topicWords.length / groupCount);
      const remainder = topicWords.length % groupCount;
      let offset = 0;
      for (let groupIndex = 0; groupIndex < groupCount; groupIndex += 1) {
        const groupSize = baseSize + (groupIndex < remainder ? 1 : 0);
        const groupTopic = groupCount === 1 ? topic : `${topic} · Nhóm ${groupIndex + 1}`;
        topicWords.slice(offset, offset + groupSize).forEach((word) => {
          groupedWords.push({ ...word, topic: groupTopic });
        });
        offset += groupSize;
      }
    });
  });

  return groupedWords;
}

export function buildVocabulary(hsk30Source) {
  const officialVocabulary = hsk30Source
    .map((word, index) => {
      const level = word.level === '7-9' ? '7-9' : Number(word.level);
      return {
        id: `hsk30-${level}-${index + 1}`,
        level,
        hanzi: word.simplified,
        pinyin: word.pinyin,
        meaning: word.definitions.join('; '),
        meaningVi: word.meaningVi,
        meaningLanguage: 'en',
        topic: getHskVocabularyTopic(word),
      };
    })
    .filter((word) => word.level === '7-9'
      ? !curatedAdvancedWordSet.has(word.hanzi)
      : !curatedLevelKeys.has(`${word.level}:${word.hanzi}`));

  return groupVocabularyTopics([...curatedVocabulary, ...officialVocabulary]);
}

export const vocabulary = curatedVocabulary;

export function isVocabularyInLevel(word, level) {
  return word.level === level || (word.level === '7-9' && level >= 7);
}
