// =========================================================================
// 1. 5-COURSE HIERARCHY & 4,500 VOCABULARY DATABASE
// =========================================================================
const COURSES_CONFIG = [
    {
        id: 'basic_1000',
        number: 1,
        title: '1000 Từ cơ bản',
        shortTitle: '1000 Từ cơ bản',
        levelBadge: 'Nền tảng (A1 – B1)',
        emoji: '🌱',
        targetCount: 1000,
        description: 'Từ vựng tiếng Anh nền tảng thông dụng nhất trong đời sống hằng ngày, chia theo 10 chủ đề gần gũi.',
        topics: [
            { id: 'school', nameEn: 'School & Classroom', nameVi: 'Trường học & Lớp học', emoji: '🏫' },
            { id: 'exams', nameEn: 'Exams & Study', nameVi: 'Kì thi & Học tập', emoji: '📝' },
            { id: 'family', nameEn: 'Family & Relationships', nameVi: 'Gia đình & Mối quan hệ', emoji: '👨‍👩‍👧‍👦' },
            { id: 'work', nameEn: 'Work & Occupations', nameVi: 'Công việc & Nghề nghiệp', emoji: '💼' },
            { id: 'travel', nameEn: 'Travel & Holidays', nameVi: 'Du lịch & Kỳ nghỉ', emoji: '✈️' },
            { id: 'food', nameEn: 'Food & Cooking', nameVi: 'Đồ ăn & Nấu nướng', emoji: '🍳' },
            { id: 'health_basic', nameEn: 'Health & Body', nameVi: 'Sức khỏe & Cơ thể', emoji: '🩺' },
            { id: 'shopping', nameEn: 'Shopping & Money', nameVi: 'Mua sắm & Tiền bạc', emoji: '🛍️' },
            { id: 'weather', nameEn: 'Weather & Nature', nameVi: 'Thời tiết & Thiên nhiên', emoji: '🌦️' },
            { id: 'transport', nameEn: 'Transport & City', nameVi: 'Giao thông & Thành phố', emoji: '🚇' }
        ]
    },
    {
        id: 'ielts_basic',
        number: 2,
        title: 'IELTS cơ bản',
        shortTitle: 'IELTS cơ bản',
        levelBadge: 'Band 5.0 – 6.5',
        emoji: '📘',
        targetCount: 1200,
        description: 'Hệ thống 1.200 từ vựng học thuật nền tảng phục vụ kỹ năng Reading & Listening mục tiêu band 5.0 – 6.5.',
        topics: [
            { id: 'environment', nameEn: 'Environment & Climate', nameVi: 'Môi trường & Khí hậu', emoji: '🌍' },
            { id: 'education', nameEn: 'Education & Learning', nameVi: 'Giáo dục & Đào tạo', emoji: '🎓' },
            { id: 'technology', nameEn: 'Technology & Innovation', nameVi: 'Công nghệ & Đổi mới', emoji: '💻' },
            { id: 'society', nameEn: 'Society & Urbanization', nameVi: 'Xã hội & Đô thị hóa', emoji: '🏙️' },
            { id: 'health', nameEn: 'Health & Lifestyle', nameVi: 'Sức khỏe & Lối sống', emoji: '🥗' },
            { id: 'economy', nameEn: 'Economy & Finance', nameVi: 'Kinh tế & Tài chính', emoji: '📈' },
            { id: 'government', nameEn: 'Government & Policy', nameVi: 'Chính phủ & Chính sách', emoji: '🏛️' },
            { id: 'culture', nameEn: 'Culture & Heritage', nameVi: 'Văn hóa & Di sản', emoji: '🏺' },
            { id: 'crime', nameEn: 'Crime & Law', nameVi: 'Tội phạm & Pháp luật', emoji: '⚖️' },
            { id: 'science', nameEn: 'Science & Space', nameVi: 'Khoa học & Vũ trụ', emoji: '🔬' }
        ]
    },
    {
        id: 'ielts_collocations',
        number: 3,
        title: 'Cụm từ IELTS cơ bản',
        shortTitle: 'IELTS Collocations',
        levelBadge: 'Lexical Resource',
        emoji: '🔗',
        targetCount: 400,
        description: '400 cụm từ cố định, sự kết hợp từ tự nhiên giúp nâng điểm tiêu chí Lexical Resource trong Writing & Speaking.',
        topics: [
            { id: 'col_env', nameEn: 'Environment Collocations', nameVi: 'Cụm từ Môi trường', emoji: '🌿' },
            { id: 'col_edu', nameEn: 'Education Collocations', nameVi: 'Cụm từ Giáo dục', emoji: '📚' },
            { id: 'col_tech', nameEn: 'Technology Collocations', nameVi: 'Cụm từ Công nghệ', emoji: '🤖' },
            { id: 'col_soc', nameEn: 'Society Collocations', nameVi: 'Cụm từ Xã hội', emoji: '🤝' },
            { id: 'col_eco', nameEn: 'Economy & Work Collocations', nameVi: 'Cụm từ Kinh tế & Việc làm', emoji: '💹' },
            { id: 'col_health', nameEn: 'Health Collocations', nameVi: 'Cụm từ Sức khỏe', emoji: '❤️‍🩹' },
            { id: 'col_gov', nameEn: 'Government & Law Collocations', nameVi: 'Cụm từ Chính phủ & Luật', emoji: '📜' },
            { id: 'col_writing', nameEn: 'Academic Essay Collocations', nameVi: 'Cụm từ Writing Task 2', emoji: '✍️' }
        ]
    },
    {
        id: 'ielts_advanced',
        number: 4,
        title: 'IELTS nâng cao',
        shortTitle: 'IELTS nâng cao 7.0+',
        levelBadge: 'Band 7.0 – 8.5+',
        emoji: '🏆',
        targetCount: 500,
        description: '500 từ vựng học thuật chuyên sâu, từ đồng nghĩa nâng cao (paraphrasing) hướng tới mục tiêu band 7.0+.',
        topics: [
            { id: 'adv_verbs', nameEn: 'Academic Verbs 7.0+', nameVi: 'Động từ học thuật Band 7.0+', emoji: '⚡' },
            { id: 'adv_adjs', nameEn: 'Precision Adjectives', nameVi: 'Tính từ học thuật sắc bén', emoji: '💎' },
            { id: 'adv_env', nameEn: 'Ecological Sustainability', nameVi: 'Bền vững Sinh thái chuyên sâu', emoji: '♻️' },
            { id: 'adv_soc', nameEn: 'Socioeconomic Dynamics', nameVi: 'Động lực Kinh tế - Xã hội', emoji: '🌐' },
            { id: 'adv_gov', nameEn: 'Governance & Jurisprudence', nameVi: 'Quản trị & Luật học', emoji: '🏛️' },
            { id: 'adv_tech', nameEn: 'Technological Disruption', nameVi: 'Đột phá & Đạo đức Công nghệ', emoji: '🧬' },
            { id: 'adv_psych', nameEn: 'Cognitive Psychology', nameVi: 'Tâm lý học Nhận thức', emoji: '🧠' },
            { id: 'adv_cult', nameEn: 'Cultural Anthropology', nameVi: 'Nhân học & Bản sắc Văn hóa', emoji: '🎭' },
            { id: 'adv_econ', nameEn: 'Macroeconomics & Trade', nameVi: 'Kinh tế Vĩ mô & Thương mại', emoji: '🏦' },
            { id: 'adv_media', nameEn: 'Media & Rhetoric', nameVi: 'Truyền thông & Tu từ học thuật', emoji: '📰' }
        ]
    },
    {
        id: 'phrasal_idioms',
        number: 5,
        title: 'Phrasal Verbs & Idioms',
        shortTitle: 'Phrasal Verbs & Idioms',
        levelBadge: 'Speaking & Native',
        emoji: '🚀',
        targetCount: 1400,
        description: '1.400 cụm động từ và thành ngữ tiếng Anh phổ biến nhất trong giao tiếp bản xứ và bài thi Speaking.',
        topics: [
            { id: 'pv_daily', nameEn: 'Daily Life Phrasal Verbs', nameVi: 'Cụm động từ Đời sống', emoji: '☀️' },
            { id: 'pv_work', nameEn: 'Work & Study Phrasal Verbs', nameVi: 'Cụm động từ Công việc & Học tập', emoji: '💻' },
            { id: 'pv_comm', nameEn: 'Communication Phrasal Verbs', nameVi: 'Cụm động từ Giao tiếp', emoji: '💬' },
            { id: 'pv_solve', nameEn: 'Problem Solving Phrasal Verbs', nameVi: 'Cụm động từ Giải quyết vấn đề', emoji: '🛠️' },
            { id: 'pv_change', nameEn: 'Change & Movement Phrasal Verbs', nameVi: 'Cụm động từ Biến đổi & Di chuyển', emoji: '🔄' },
            { id: 'id_success', nameEn: 'Success & Effort Idioms', nameVi: 'Thành ngữ Thành công & Nỗ lực', emoji: '🏅' },
            { id: 'id_time', nameEn: 'Time & Urgency Idioms', nameVi: 'Thành ngữ Thời gian & Cấp bách', emoji: '⏳' },
            { id: 'id_mind', nameEn: 'Mindset & Feelings Idioms', nameVi: 'Thành ngữ Tư duy & Cảm xúc', emoji: '💡' },
            { id: 'id_money', nameEn: 'Business & Money Idioms', nameVi: 'Thành ngữ Kinh doanh & Tài chính', emoji: '💰' },
            { id: 'id_health', nameEn: 'Health & Lifestyle Idioms', nameVi: 'Thành ngữ Sức khỏe & Lối sống', emoji: '🏃' }
        ]
    }
];

const BASIC_1000_SEEDS = {
    school: [
        "classroom|noun|phòng học","blackboard|noun|bảng đen","chalk|noun|phấn viết bảng","notebook|noun|vở ghi chép","textbook|noun|sách giáo khoa",
        "backpack|noun|ba lô đi học","pencil|noun|bút chì","ruler|noun|thước kẻ","eraser|noun|cục tẩy","sharpener|noun|gọt bút chì",
        "principal|noun|hiệu trưởng","headmaster|noun|thầy hiệu trưởng","classmate|noun|bạn cùng lớp","freshman|noun|sinh viên năm nhất","sophomore|noun|sinh viên năm hai",
        "junior|noun|sinh viên năm ba","senior|noun|sinh viên năm cuối","timetable|noun|thời khóa biểu","schedule|noun|lịch trình học tập","semester|noun|học kỳ",
        "recess|noun|giờ ra chơi","assembly|noun|buổi chào cờ tập trung","uniform|noun|đồng phục học sinh","canteen|noun|căng tin trường học","library|noun|thư viện",
        "librarian|noun|thủ thư","bookshelf|noun|giá sách","hallway|noun|hành lang","corridor|noun|hành lang lớp học","auditorium|noun|hội trường lớn",
        "gymnasium|noun|nhà thể chất","playground|noun|sân chơi","kindergarten|noun|trường mẫu giáo","nursery|noun|nhà trẻ","elementary|adj|thuộc bậc tiểu học",
        "subject|noun|môn học","mathematics|noun|môn toán học","geography|noun|môn địa lý","history|noun|môn lịch sử","music|noun|môn âm nhạc",
        "grammar|noun|ngữ pháp","pronunciation|noun|cách phát âm","spelling|noun|chính tả","dictionary|noun|từ điển","encyclopedia|noun|bách khoa toàn thư",
        "atlas|noun|tập bản đồ","globe|noun|quả địa cầu","calculator|noun|máy tính bỏ túi","projector|noun|máy chiếu","whiteboard|noun|bảng trắng"
    ],
    exams: [
        "examination|noun|kỳ thi chính thức","midterm|noun|kỳ thi giữa kỳ","quiz|noun|bài kiểm tra ngắn","candidate|noun|thí sinh dự thi","examiner|noun|giám khảo chấm thi",
        "invigilator|noun|giám thị coi thi","grade|noun|điểm số xếp loại","score|noun|số điểm đạt được","revise|verb|ôn tập lại kiến thức","review|verb|xem lại bài học",
        "practice|verb|luyện tập thực hành","prepare|verb|chuẩn bị kỹ lưỡng","focus|verb|tập trung cao độ","distract|verb|làm xao nhãng","nervous|adj|lo lắng hồi hộp",
        "anxious|adj|bồn chồn lo âu","confident|adj|tự tin vào bản thân","calm|adj|bình tĩnh điềm đạm","relieved|adj|nhẹ nhõm thở phào","disappointed|adj|thất vọng",
        "proud|adj|tự hào","diligent|adj|chăm chỉ cần cù","hardworking|adj|siêng năng chăm chỉ","clever|adj|thông minh lanh lợi","bright|adj|sáng dạ thông minh",
        "talented|adj|có tài năng","gifted|adj|có năng khiếu bẩm sinh","average|adj|mức trung bình","excellent|adj|xuất sắc","outstanding|adj|nổi bật vượt trội",
        "assignment|noun|bài tập lớn","homework|noun|bài tập về nhà","essay|noun|bài tiểu luận","report|noun|bài báo cáo","presentation|noun|bài thuyết trình",
        "project|noun|dự án học tập","outline|noun|dàn ý bài viết","draft|noun|bản nháp","proofread|verb|đọc soát lỗi","submit|verb|nộp bài",
        "deadline|noun|hạn chót nộp bài","overdue|adj|quá hạn","feedback|noun|nhận xét phản hồi","correction|noun|sự sửa lỗi","mistake|noun|lỗi sai",
        "certificate|noun|chứng chỉ","diploma|noun|văn bằng tốt nghiệp","degree|noun|bằng cấp đại học","enroll|verb|ghi danh nhập học","participate|verb|tham gia tích cực"
    ],
    family: [
        "parents|noun|cha mẹ","father|noun|người cha","mother|noun|người mẹ","sibling|noun|anh chị em ruột","brother|noun|anh trai hoặc em trai",
        "sister|noun|chị gái hoặc em gái","twin|noun|anh chị em sinh đôi","child|noun|đứa trẻ con cái","elder|adj|lớn tuổi hơn","younger|adj|nhỏ tuổi hơn",
        "grandparents|noun|ông bà","grandfather|noun|ông nội hoặc ông ngoại","grandmother|noun|bà nội hoặc bà ngoại","grandchild|noun|cháu nội hoặc cháu ngoại","uncle|noun|chú bác cậu dượng",
        "aunt|noun|cô dì bác gái","cousin|noun|anh chị em họ","nephew|noun|cháu trai gọi bằng cô chú","niece|noun|cháu gái gọi bằng cô chú","relative|noun|họ hàng người thân",
        "ancestor|noun|tổ tiên","descendant|noun|con cháu hậu duệ","spouse|noun|vợ hoặc chồng","husband|noun|người chồng","wife|noun|người vợ",
        "wedding|noun|đám cưới","marriage|noun|hôn nhân","anniversary|noun|ngày kỷ niệm","divorce|noun|sự ly hôn","engaged|adj|đã đính hôn",
        "married|adj|đã kết hôn","widow|noun|góa phụ","orphan|noun|trẻ mồ côi","adoption|noun|sự nhận nuôi con","stepfather|noun|cha dượng",
        "stepmother|noun|mẹ kế","childhood|noun|thời thơ ấu","adolescence|noun|tuổi vị thành niên","adulthood|noun|tuổi trưởng thành","infant|noun|trẻ sơ sinh",
        "toddler|noun|trẻ mới biết đi","teenager|noun|thiếu niên","adult|noun|người trưởng thành","upbringing|noun|sự nuôi dạy","affection|noun|tình cảm yêu thương",
        "respect|noun|sự tôn trọng","forgive|verb|tha thứ","trust|noun|niềm tin tưởng","household|noun|hộ gia đình","chores|noun|việc vặt trong nhà"
    ],
    work: [
        "occupation|noun|nghề nghiệp","career|noun|sự nghiệp","profession|noun|nghề chuyên môn","employee|noun|nhân viên","employer|noun|nhà tuyển dụng",
        "colleague|noun|đồng nghiệp","coworker|noun|bạn đồng nghiệp","manager|noun|người quản lý","supervisor|noun|người giám sát","director|noun|giám đốc",
        "executive|noun|giám đốc điều hành","founder|noun|người sáng lập","secretary|noun|thư ký","receptionist|noun|nhân viên lễ tân","accountant|noun|kế toán viên",
        "engineer|noun|kỹ sư","architect|noun|kiến trúc sư","doctor|noun|bác sĩ","nurse|noun|y tá điều dưỡng","pharmacist|noun|dược sĩ",
        "dentist|noun|nha sĩ","journalist|noun|nhà báo","photographer|noun|nhiếp ảnh gia","designer|noun|nhà thiết kế","programmer|noun|lập trình viên",
        "mechanic|noun|thợ cơ khí","electrician|noun|thợ điện","plumber|noun|thợ sửa ống nước","carpenter|noun|thợ mộc","chef|noun|đầu bếp trưởng",
        "waiter|noun|nhân viên phục vụ","cashier|noun|thu ngân","pilot|noun|phi công","driver|noun|tài xế lái xe","farmer|noun|nông dân",
        "firefighter|noun|lính cứu hỏa","soldier|noun|người lính","salary|noun|tiền lương hàng tháng","bonus|noun|tiền thưởng","overtime|noun|giờ làm thêm",
        "freelance|adj|làm việc tự do","applicant|noun|ứng viên xin việc","resume|noun|sơ yếu lý lịch","interview|noun|buổi phỏng vấn","hire|verb|thuê tuyển dụng",
        "recruit|verb|tuyển mộ nhân sự","promote|verb|thăng chức","resign|verb|từ chức nghỉ việc","retire|verb|nghỉ hưu","teamwork|noun|làm việc nhóm"
    ],
    travel: [
        "journey|noun|hành trình dài","voyage|noun|chuyến hải trình","trip|noun|chuyến đi ngắn","tour|noun|chuyến du lịch tham quan","expedition|noun|chuyến thám hiểm",
        "destination|noun|điểm đến du lịch","itinerary|noun|lịch trình chuyến đi","departure|noun|sự khởi hành","arrival|noun|sự đến nơi","passport|noun|hộ chiếu",
        "visa|noun|thị thực nhập cảnh","customs|noun|hải quan","luggage|noun|hành lý","baggage|noun|hành lý ký gửi","suitcase|noun|va li",
        "souvenir|noun|quà lưu niệm","airport|noun|sân bay","terminal|noun|nhà ga sân bay","runway|noun|đường băng","delay|verb|trì hoãn chuyến bay",
        "cancel|verb|hủy bỏ chuyến đi","reservation|noun|sự đặt chỗ trước","confirm|verb|xác nhận đặt phòng","reception|noun|quầy lễ tân","hotel|noun|khách sạn",
        "resort|noun|khu nghỉ dưỡng","hostel|noun|nhà nghỉ tập thể","guesthouse|noun|nhà khách","campsite|noun|khu cắm trại","tent|noun|lều cắm trại",
        "compass|noun|la bàn","guidebook|noun|sách hướng dẫn du lịch","tourist|noun|khách du lịch","sightseeing|noun|việc tham quan ngắm cảnh","landmark|noun|địa danh nổi tiếng",
        "monument|noun|đài tưởng niệm","temple|noun|ngôi đền chùa","palace|noun|cung điện","castle|noun|lâu đài","cathedral|noun|nhà thờ lớn",
        "beach|noun|bãi biển","coast|noun|bờ biển","island|noun|hòn đảo","peninsula|noun|bán đảo","mountain|noun|ngọn núi",
        "valley|noun|thung lũng","waterfall|noun|thác nước","canyon|noun|hẻm núi","scenery|noun|phong cảnh thiên nhiên","explore|verb|khám phá vùng đất mới"
    ],
    food: [
        "breakfast|noun|bữa ăn sáng","lunch|noun|bữa ăn trưa","dinner|noun|bữa ăn tối","supper|noun|bữa ăn khuya","snack|noun|đồ ăn nhẹ",
        "appetizer|noun|món khai vị","dessert|noun|món tráng miệng","beverage|noun|đồ uống giải khát","menu|noun|thực đơn","recipe|noun|công thức nấu ăn",
        "ingredient|noun|nguyên liệu nấu ăn","flavor|noun|hương vị món ăn","taste|noun|vị giác nếm thử","aroma|noun|mùi thơm hấp dẫn","delicious|adj|ngon tuyệt",
        "tasty|adj|đậm đà ngon miệng","savory|adj|mặn mà thơm ngon","sweet|adj|ngọt ngào","sour|adj|chua","bitter|adj|đắng",
        "spicy|adj|cay nồng","salty|adj|mặn","bland|adj|nhạt nhẽo","fresh|adj|tươi ngon","stale|adj|ôi thiu cũ",
        "raw|adj|sống chưa nấu chín","ripe|adj|chín mọng","tender|adj|mềm dễ nhai","crispy|adj|giòn rụm","juicy|adj|mọng nước",
        "nutritious|adj|giàu dinh dưỡng","vegetarian|noun|người ăn chay","vegan|noun|người ăn thuần chay","dairy|noun|sản phẩm từ sữa","poultry|noun|thịt gia cầm",
        "seafood|noun|hải sản","shellfish|noun|động vật có vỏ","beef|noun|thịt bò","pork|noun|thịt lợn","lamb|noun|thịt cừu",
        "grain|noun|ngũ cốc","wheat|noun|lúa mì","flour|noun|bột mì","noodles|noun|mì sợi","pastry|noun|bánh ngọt nướng",
        "boil|verb|luộc đun sôi","fry|verb|chiên rán","bake|verb|nướng bằng lò","grill|verb|nướng vỉ","steam|verb|hấp chín"
    ],
    health_basic: [
        "symptom|noun|triệu chứng bệnh","fever|noun|cơn sốt","headache|noun|cơn đau đầu","toothache|noun|cơn đau răng","stomachache|noun|cơn đau bụng",
        "cough|noun|cơn ho","throat|noun|cổ họng","flu|noun|bệnh cúm","allergy|noun|dị ứng","asthma|noun|bệnh hen suyễn",
        "infection|noun|sự nhiễm trùng","inflammation|noun|sự viêm nhiễm","injury|noun|chấn thương","wound|noun|vết thương hở","bruise|noun|vết bầm tím",
        "scar|noun|vết sẹo","fracture|noun|sự gãy xương","sprain|noun|bong gân","burn|noun|vết bỏng","bleed|verb|chảy máu",
        "faint|verb|ngất xỉu","dizzy|adj|chóng mặt","medicine|noun|thuốc men","pill|noun|viên thuốc","tablet|noun|viên nén thuốc",
        "capsule|noun|viên nang","syrup|noun|si rô thuốc","ointment|noun|thuốc mỡ bôi","bandage|noun|băng gạc y tế","plaster|noun|băng cá nhân",
        "syringe|noun|ống tiêm","injection|noun|mũi tiêm","prescription|noun|đơn thuốc bác sĩ","dosage|noun|liều lượng thuốc","painkiller|noun|thuốc giảm đau",
        "antibiotic|noun|thuốc kháng sinh","vitamin|noun|sinh tố vi chất","supplement|noun|thực phẩm bổ sung","pharmacy|noun|hiệu thuốc","clinic|noun|phòng khám",
        "hospital|noun|bệnh viện","ambulance|noun|xe cứu thương","wheelchair|noun|xe lăn","stethoscope|noun|ống nghe y tế","thermometer|noun|nhiệt kế",
        "surgery|noun|ca phẫu thuật","recover|verb|hồi phục sức khỏe","heal|verb|chữa lành vết thương","diagnose|verb|chẩn đoán bệnh","stamina|noun|sức bền thể lực"
    ],
    shopping: [
        "supermarket|noun|siêu thị","boutique|noun|cửa hàng thời trang nhỏ","bakery|noun|tiệm bánh mì","butcher|noun|cửa hàng thịt","greengrocer|noun|cửa hàng rau quả",
        "florist|noun|cửa hàng hoa tươi","stationery|noun|văn phòng phẩm","shopkeeper|noun|chủ cửa hàng","checkout|noun|quầy thanh toán","aisle|noun|lối đi giữa các kệ",
        "trolley|noun|xe đẩy siêu thị","basket|noun|giỏ đựng hàng","shelf|noun|kệ trưng bày","counter|noun|quầy giao dịch","price|noun|giá cả",
        "barcode|noun|mã vạch sản phẩm","receipt|noun|hóa đơn biên lai","invoice|noun|hóa đơn thanh toán","warranty|noun|giấy bảo hành","guarantee|noun|sự cam kết bảo đảm",
        "refund|noun|tiền hoàn trả","return|verb|trả lại hàng","discount|noun|sự giảm giá","bargain|noun|món hời giá rẻ","clearance|noun|đợt bán thanh lý",
        "coupon|noun|phiếu giảm giá","voucher|noun|phiếu quà tặng","afford|verb|đủ khả năng chi trả","expensive|adj|đắt đỏ","cheap|adj|rẻ tiền",
        "reasonable|adj|hợp lý phải chăng","overpriced|adj|định giá quá cao","costly|adj|tốn kém đắt đỏ","cash|noun|tiền mặt","coin|noun|tiền xu",
        "banknote|noun|tiền giấy","credit|noun|tín dụng","debit|noun|ghi nợ","wallet|noun|ví tiền nam","purse|noun|ví tiền nữ",
        "expense|noun|chi phí tiêu dùng","saving|noun|tiền tiết kiệm","borrow|verb|vay mượn","lend|verb|cho vay","loan|noun|khoản vay ngân hàng",
        "deposit|noun|tiền đặt cọc gửi","withdraw|verb|rút tiền","balance|noun|số dư tài khoản","fabric|noun|chất liệu vải","delivery|noun|sự giao hàng"
    ],
    weather: [
        "forecast|noun|dự báo thời tiết","temperature|noun|nhiệt độ","celsius|noun|độ C","sunny|adj|có nắng đẹp","sunshine|noun|ánh nắng mặt trời",
        "cloudy|adj|nhiều mây","overcast|adj|u ám nhiều mây","clear|adj|trong xanh quang đãng","rainy|adj|có mưa","drizzle|noun|mưa phùn nhẹ",
        "shower|noun|mưa rào thoáng qua","downpour|noun|trận mưa như trút nước","flood|noun|lũ lụt","puddle|noun|vũng nước mưa","rainbow|noun|cầu vồng",
        "thunder|noun|tiếng sấm","lightning|noun|tia chớp","thunderstorm|noun|cơn giông bão","windy|adj|nhiều gió","breeze|noun|làn gió nhẹ mát",
        "gale|noun|cơn gió mạnh","gust|noun|cơn gió giật","hurricane|noun|bão lớn Đại Tây Dương","typhoon|noun|bão nhiệt đới châu Á","tornado|noun|lốc xoáy",
        "snowy|adj|có tuyết rơi","snowflake|noun|bông tuyết","blizzard|noun|bão tuyết","frost|noun|sương giá","hail|noun|mưa đá",
        "foggy|adj|có sương mù dày","mist|noun|sương mù nhẹ","dry|adj|khô hanh","heatwave|noun|đợt nắng nóng","freezing|adj|lạnh cóng đóng băng",
        "chilly|adj|se lạnh","mild|adj|ôn hòa dễ chịu","warm|adj|ấm áp","cool|adj|mát mẻ","season|noun|mùa trong năm",
        "spring|noun|mùa xuân","summer|noun|mùa hạ","autumn|noun|mùa thu","winter|noun|mùa đông","horizon|noun|đường chân trời",
        "sunrise|noun|bình minh","sunset|noun|hoàng hôn","dawn|noun|rạng đông","dusk|noun|chạng vạng tối","meadow|noun|đồng cỏ xanh"
    ],
    transport: [
        "vehicle|noun|phương tiện giao thông","traffic|noun|giao thông đi lại","pedestrian|noun|người đi bộ","sidewalk|noun|vỉa hè","pavement|noun|lề đường đi bộ",
        "crosswalk|noun|vạch sang đường","intersection|noun|ngã tư giao lộ","roundabout|noun|bùng binh vòng xuyến","highway|noun|đường cao tốc","motorway|noun|xa lộ cao tốc",
        "bridge|noun|cây cầu","tunnel|noun|đường hầm","overpass|noun|cầu vượt","lane|noun|làn đường","parking|noun|bãi đỗ xe",
        "petrol|noun|xăng dầu","diesel|noun|dầu điêzen","wheel|noun|bánh xe","tire|noun|lốp xe","brake|noun|phanh xe",
        "seatbelt|noun|dây an toàn","helmet|noun|mũ bảo hiểm","horn|noun|còi xe","headlight|noun|đèn pha xe","windshield|noun|kính chắn gió",
        "bicycle|noun|xe đạp","motorbike|noun|xe máy","scooter|noun|xe tay ga","taxi|noun|xe tắc xi","bus|noun|xe buýt",
        "tram|noun|xe điện mặt đất","subway|noun|tàu điện ngầm","underground|noun|hệ thống tàu ngầm","train|noun|tàu hỏa","railway|noun|đường sắt",
        "fare|noun|tiền vé tàu xe","ticket|noun|vé đi lại","commute|verb|đi lại hàng ngày","commuter|noun|người đi làm xa","passenger|noun|hành khách",
        "cyclist|noun|người đi xe đạp","motorist|noun|người lái ô tô","accident|noun|tai nạn giao thông","collision|noun|sự va chạm xe","breakdown|noun|sự hỏng xe giữa đường",
        "downtown|noun|khu trung tâm thành phố","outskirts|noun|vùng ngoại ô","district|noun|quận huyện","avenue|noun|đại lộ","skyscraper|noun|tòa nhà chọc trời"
    ]
};

const IELTS_BASIC_SEEDS = {
    environment: [
        "environment|noun|môi trường tự nhiên","climate|noun|khí hậu","emission|noun|khí thải ra môi trường","carbon|noun|khí các-bon","footprint|noun|dấu chân sinh thái",
        "biodiversity|noun|đa dạng sinh học","ecosystem|noun|hệ sinh thái","sustainable|adj|bền vững lâu dài","sustainability|noun|sự phát triển bền vững","renewable|adj|có thể tái tạo",
        "fossil|noun|nhiên liệu hóa thạch","deforestation|noun|nạn phá rừng","reforestation|noun|sự trồng lại rừng","afforestation|noun|sự trồng rừng mới","desertification|noun|sa mạc hóa",
        "pollution|noun|sự ô nhiễm","pollutant|noun|chất gây ô nhiễm","contamination|noun|sự làm nhiễm bẩn","extinction|noun|sự tuyệt chủng","endangered|adj|có nguy cơ tuyệt chủng",
        "species|noun|loài sinh vật","habitat|noun|môi trường sống tự nhiên","conservation|noun|sự bảo tồn thiên nhiên","preserve|verb|bảo tồn gìn giữ","drought|noun|hạn hán kéo dài",
        "famine|noun|nạn đói kém","earthquake|noun|trận động đất","tsunami|noun|sóng thần","volcano|noun|núi lửa","glacier|noun|sông băng",
        "erosion|noun|sự xói mòn đất","agriculture|noun|nông nghiệp","irrigation|noun|hệ thống tưới tiêu","pesticide|noun|thuốc trừ sâu","fertilizer|noun|phân bón hóa học",
        "biodegradable|adj|có thể phân hủy sinh học","toxic|adj|độc hại","sewage|noun|nước thải sinh hoạt","purify|verb|làm sạch tinh khiết","precipitation|noun|lượng mưa giáng thủy",
        "evaporation|noun|sự bay hơi nước","condensation|noun|sự ngưng tụ","atmosphere|noun|bầu khí quyển","greenhouse|noun|hiệu ứng nhà kính","ozone|noun|tầng ô-zôn",
        "radiation|noun|bức xạ","recycle|verb|tái chế rác thải","landfill|noun|bãi chôn lấp rác","organic|adj|hữu cơ tự nhiên","cultivate|verb|canh tác trồng trọt",
        "harvest|verb|thu hoạch mùa màng","disaster|noun|thảm họa thiên nhiên","landslide|noun|sạt lở đất","coastal|adj|thuộc vùng ven biển","marine|adj|thuộc về biển đại dương",
        "coral|noun|san hô","resource|noun|tài nguyên thiên nhiên","shortage|noun|sự thiếu hụt","scarcity|noun|sự khan hiếm","conserve|verb|bảo toàn tiết kiệm"
    ],
    education: [
        "education|noun|nền giáo dục","curriculum|noun|chương trình giảng dạy","syllabus|noun|đề cương môn học","academic|adj|mang tính học thuật","qualification|noun|bằng cấp chuyên môn",
        "literacy|noun|khả năng đọc viết","illiteracy|noun|nạn mù chữ","numeracy|noun|khả năng tính toán","compulsory|adj|bắt buộc theo quy định","optional|adj|tự chọn không bắt buộc",
        "vocational|adj|thuộc đào tạo nghề","tertiary|adj|thuộc bậc đại học cao đẳng","undergraduate|noun|sinh viên bậc đại học","postgraduate|noun|học viên sau đại học","tuition|noun|học phí",
        "scholarship|noun|học bổng","campus|noun|khuôn viên trường đại học","faculty|noun|khoa chuyên ngành","department|noun|bộ môn phòng ban","lecture|noun|bài giảng đại học",
        "lecturer|noun|giảng viên đại học","professor|noun|giáo sư","tutor|noun|gia sư trợ giảng","seminar|noun|hội thảo chuyên đề","workshop|noun|buổi thực hành kỹ năng",
        "dissertation|noun|luận văn thạc sĩ tiến sĩ","thesis|noun|luận án nghiên cứu","plagiarism|noun|hành vi đạo văn","citation|noun|trích dẫn tài liệu","bibliography|noun|danh mục tài liệu tham khảo",
        "assessment|noun|sự đánh giá năng lực","evaluation|noun|sự thẩm định kết quả","truancy|noun|tình trạng trốn học","discipline|noun|kỷ luật học đường","extracurricular|adj|ngoại khóa",
        "creativity|noun|sự sáng tạo","imagination|noun|trí tưởng tượng","curiosity|noun|sự tò mò ham học hỏi","motivation|noun|động lực học tập","encouragement|noun|sự khích lệ động viên",
        "mentor|noun|người cố vấn hướng dẫn","peer|noun|bạn đồng trang lứa","bullying|noun|bắt nạt học đường","aptitude|noun|năng khiếu tự nhiên","intelligence|noun|trí thông minh",
        "knowledge|noun|kiến thức tri thức","wisdom|noun|sự thông thái","comprehension|noun|khả năng đọc hiểu","fluency|noun|sự trôi chảy lưu loát","proficiency|noun|sự thành thạo chuyên sâu",
        "bilingual|adj|song ngữ","multilingual|adj|đa ngôn ngữ","apprenticeship|noun|thời gian học nghề","internship|noun|kỳ thực tập","employability|noun|khả năng được tuyển dụng",
        "alumni|noun|cựu sinh viên","institution|noun|cơ sở giáo dục","interactive|adj|có tính tương tác cao","accessible|adj|dễ tiếp cận","analyze|verb|phân tích dữ liệu"
    ],
    technology: [
        "technology|noun|công nghệ hiện đại","innovation|noun|sự đổi mới sáng tạo","advancement|noun|sự tiến bộ vượt bậc","breakthrough|noun|bước đột phá khoa học","device|noun|thiết bị điện tử",
        "gadget|noun|thiết bị tiện ích nhỏ","appliance|noun|thiết bị gia dụng","machinery|noun|máy móc thiết bị","equipment|noun|trang thiết bị","automation|noun|tự động hóa",
        "robotics|noun|ngành chế tạo rô-bốt","artificial|adj|nhân tạo","algorithm|noun|thuật toán máy tính","software|noun|phần mềm máy tính","hardware|noun|phần cứng máy tính",
        "application|noun|ứng dụng phần mềm","database|noun|cơ sở dữ liệu","network|noun|mạng lưới kết nối","wireless|adj|không dây","broadband|noun|băng thông rộng",
        "cybersecurity|noun|an ninh mạng","privacy|noun|quyền riêng tư dữ liệu","hacker|noun|tin tặc","malware|noun|phần mềm độc hại","encryption|noun|sự mã hóa dữ liệu",
        "digital|adj|kỹ thuật số","electronic|adj|điện tử","virtual|adj|ảo mô phỏng","reality|noun|thực tế","simulation|noun|sự mô phỏng",
        "interface|noun|giao diện người dùng","upgrade|verb|nâng cấp hệ thống","download|verb|tải dữ liệu xuống","upload|verb|tải dữ liệu lên","platform|noun|nền tảng trực tuyến",
        "connectivity|noun|khả năng kết nối","telecommunication|noun|viễn thông","satellite|noun|vệ tinh nhân tạo","broadcast|verb|phát sóng truyền hình","transmit|verb|truyền tải tín hiệu",
        "portable|adj|nhỏ gọn dễ mang theo","compact|adj|nhỏ gọn","durable|adj|bền bỉ lâu hỏng","reliable|adj|đáng tin cậy","malfunction|noun|sự trục trặc kỹ thuật",
        "maintenance|noun|sự bảo trì sửa chữa","manufacture|verb|sản xuất công nghiệp","prototype|noun|nguyên mẫu thử nghiệm","patent|noun|bằng sáng chế","copyright|noun|bản quyền tác giả",
        "invent|verb|phát minh ra","discover|verb|khám phá tìm ra","experiment|noun|cuộc thí nghiệm","laboratory|noun|phòng thí nghiệm","technician|noun|kỹ thuật viên",
        "addiction|noun|sự nghiện thiết bị số","misinformation|noun|thông tin sai lệch","biometrics|noun|sinh trắc học","nanotechnology|noun|công nghệ nano","biotechnology|noun|công nghệ sinh học"
    ],
    society: [
        "society|noun|xã hội loài người","community|noun|cộng đồng dân cư","population|noun|dân số","citizen|noun|công dân","resident|noun|cư dân sinh sống",
        "inhabitant|noun|người dân bản địa","urban|adj|thuộc thành thị","rural|adj|thuộc nông thôn","urbanization|noun|quá trình đô thị hóa","suburb|noun|vùng ngoại ô",
        "metropolis|noun|đô thị lớn","infrastructure|noun|cơ sở hạ tầng","housing|noun|nhà ở dân cư","accommodation|noun|chỗ ở lưu trú","homelessness|noun|tình trạng vô gia cư",
        "poverty|noun|sự nghèo đói","wealth|noun|sự giàu có thịnh vượng","affluent|adj|giàu có sung túc","inequality|noun|sự bất bình đẳng","equality|noun|sự bình đẳng",
        "discrimination|noun|sự phân biệt đối xử","prejudice|noun|thành kiến định kiến","stereotype|noun|khuôn mẫu rập khuôn","diversity|noun|sự đa dạng văn hóa","multicultural|adj|đa văn hóa",
        "integration|noun|sự hòa nhập cộng đồng","immigration|noun|sự nhập cư","immigrant|noun|người nhập cư","migration|noun|sự di cư","refugee|noun|người tị nạn",
        "generation|noun|thế hệ","nuclear|adj|thuộc gia đình hạt nhân","extended|adj|thuộc đại gia đình","childcare|noun|việc chăm sóc trẻ em","elderly|adj|cao tuổi lớn tuổi",
        "aging|noun|sự già hóa dân số","expectancy|noun|tuổi thọ trung bình","mortality|noun|tỷ lệ tử vong","demographic|adj|thuộc nhân khẩu học","charity|noun|tổ chức từ thiện",
        "volunteer|noun|tình nguyện viên","donation|noun|sự quyên góp","welfare|noun|phúc lợi xã hội","pension|noun|lương hưu","retirement|noun|sự nghỉ hưu",
        "consumerism|noun|chủ nghĩa tiêu dùng","materialism|noun|chủ nghĩa vật chất","behavior|noun|hành vi ứng xử","attitude|noun|thái độ quan điểm","modernization|noun|sự hiện đại hóa",
        "globalization|noun|toàn cầu hóa","isolation|noun|sự cô lập tách biệt","loneliness|noun|sự cô đơn","alienation|noun|sự xa lánh xã hội","cooperation|noun|sự hợp tác",
        "solidarity|noun|tình đoàn kết","compromise|noun|sự thỏa hiệp","tolerance|noun|lòng bao dung","empathy|noun|sự đồng cảm","congestion|noun|sự ùn tắc giao thông"
    ],
    health: [
        "health|noun|sức khỏe tổng thể","disease|noun|bệnh tật","chronic|adj|mãn tính kéo dài","acute|adj|cấp tính nghiêm trọng","contagious|adj|dễ lây lan tiếp xúc",
        "infectious|adj|lây nhiễm","epidemic|noun|dịch bệnh bùng phát","pandemic|noun|đại dịch toàn cầu","outbreak|noun|sự bùng phát dịch","quarantine|noun|sự cách ly y tế",
        "vaccination|noun|sự tiêm chủng vắc-xin","vaccine|noun|vắc-xin phòng bệnh","immunity|noun|khả năng miễn dịch","hygiene|noun|vệ sinh cá nhân","sanitary|adj|hợp vệ sinh",
        "bacteria|noun|vi khuẩn","treatment|noun|sự điều trị y tế","therapy|noun|liệu pháp trị liệu","medication|noun|thuốc điều trị","rehabilitation|noun|sự phục hồi chức năng",
        "recovery|noun|sự bình phục","prevention|noun|sự phòng ngừa bệnh","preventive|adj|mang tính phòng ngừa","healthcare|noun|hệ thống chăm sóc y tế","obesity|noun|bệnh béo phì",
        "overweight|adj|thừa cân","underweight|adj|thiếu cân suy dinh dưỡng","malnutrition|noun|sự suy dinh dưỡng","calorie|noun|ca-lo năng lượng","protein|noun|chất đạm",
        "carbohydrate|noun|tinh bột đường","cholesterol|noun|mỡ máu","fiber|noun|chất xơ","mineral|noun|khoáng chất","hydration|noun|sự cung cấp đủ nước",
        "dehydration|noun|sự mất nước","sedentary|adj|ít vận động ngồi nhiều","cardiovascular|adj|thuộc tim mạch","diabetes|noun|bệnh tiểu đường","stroke|noun|cơn đột quỵ",
        "cancer|noun|bệnh ung thư","insomnia|noun|chứng mất ngủ","fatigue|noun|sự mệt mỏi kiệt sức","anxiety|noun|rối loạn lo âu","depression|noun|bệnh trầm cảm",
        "meditation|noun|thiền định","mindfulness|noun|chánh niệm tĩnh tâm","counseling|noun|tư vấn tâm lý","surgeon|noun|bác sĩ phẫu thuật","physician|noun|bác sĩ nội khoa",
        "specialist|noun|bác sĩ chuyên khoa","patient|noun|bệnh nhân","emergency|noun|tình trạng cấp cứu","vital|adj|thiết yếu sống còn","harmful|adj|có hại cho sức khỏe",
        "beneficial|adj|có lợi ích","wholesome|adj|lành mạnh bổ dưỡng","immune|adj|miễn dịch","metabolism|noun|quá trình trao đổi chất","fitness|noun|thể lực cân đối"
    ],
    economy: [
        "economy|noun|nền kinh tế","economic|adj|thuộc về kinh tế","economical|adj|tiết kiệm kinh tế","finance|noun|tài chính","financial|adj|thuộc tài chính",
        "budget|noun|ngân sách","income|noun|thu nhập","expenditure|noun|khoản chi tiêu","revenue|noun|doanh thu ngân sách","profit|noun|lợi nhuận",
        "investment|noun|sự đầu tư","investor|noun|nhà đầu tư","capital|noun|nguồn vốn","market|noun|thị trường","shareholder|noun|cổ đông",
        "dividend|noun|cổ tức","inflation|noun|lạm phát","deflation|noun|giảm phát","recession|noun|suy thoái kinh tế","prosperity|noun|sự thịnh vượng",
        "unemployment|noun|nạn thất nghiệp","employment|noun|việc làm","workforce|noun|lực lượng lao động","labor|noun|lao động nhân công","minimum|adj|mức tối thiểu",
        "wage|noun|tiền công theo giờ tuần","consumer|noun|người tiêu dùng","demand|noun|nhu cầu thị trường","supply|noun|nguồn cung hàng hóa","surplus|noun|thặng dư dư thừa",
        "trade|noun|thương mại giao thương","export|noun|hàng xuất khẩu","import|noun|hàng nhập khẩu","tariff|noun|thuế quan xuất nhập khẩu","subsidy|noun|tiền trợ cấp chính phủ",
        "taxation|noun|hệ thống thuế khóa","debt|noun|khoản nợ","interest|noun|lãi suất","exchange|noun|tỷ giá hối đoái","currency|noun|tiền tệ",
        "bankruptcy|noun|sự phá sản","enterprise|noun|doanh nghiệp","corporation|noun|tập đoàn lớn","multinational|adj|đa quốc gia","entrepreneur|noun|doanh nhân khởi nghiệp",
        "startup|noun|công ty khởi nghiệp","monopoly|noun|sự độc quyền kinh doanh","competition|noun|sự cạnh tranh","competitive|adj|có tính cạnh tranh","productivity|noun|năng suất lao động",
        "efficiency|noun|hiệu quả kinh tế","industry|noun|ngành công nghiệp","manufacturing|noun|ngành sản xuất chế tạo","retail|noun|bán lẻ","wholesale|noun|bán buôn",
        "property|noun|bất động sản tài sản","mortgage|noun|khoản vay thế chấp","insurance|noun|bảo hiểm","commodity|noun|hàng hóa thương phẩm","incentive|noun|động lực khuyến khích"
    ],
    government: [
        "government|noun|chính phủ","authority|noun|chính quyền cơ quan chức năng","democracy|noun|nền dân chủ","election|noun|cuộc bầu cử","voter|noun|cử tri đi bầu",
        "politician|noun|chính trị gia","parliament|noun|quốc hội nghị viện","minister|noun|bộ trưởng","ministry|noun|bộ ngành chính phủ","council|noun|hội đồng thành phố",
        "municipality|noun|chính quyền đô thị","policy|noun|chính sách công","legislation|noun|hệ thống luật pháp","taxpayer|noun|người đóng thuế","allocate|verb|phân bổ ngân sách",
        "subsidize|verb|trợ cấp tài chính","diplomacy|noun|ngoại giao quốc tế","treaty|noun|hiệp ước quốc tế","alliance|noun|liên minh","censorship|noun|sự kiểm duyệt thông tin",
        "transparency|noun|tính minh bạch","accountability|noun|trách nhiệm giải trình","corruption|noun|nạn tham nhũng","bureaucracy|noun|bộ máy quan liêu","reform|noun|cuộc cải cách",
        "implement|verb|thi hành thực hiện","enforce|verb|thực thi pháp luật","regulate|verb|điều tiết quản lý","legalize|verb|hợp pháp hóa","abolish|verb|bãi bỏ luật lệ",
        "priority|noun|sự ưu tiên hàng đầu","campaign|noun|chiến dịch tuyên truyền","awareness|noun|nhận thức cộng đồng","intervention|noun|sự can thiệp của nhà nước","sector|noun|khu vực lĩnh vực",
        "stability|noun|sự ổn định chính trị","mayor|noun|thị trưởng","governor|noun|thống đốc bang","president|noun|tổng thống chủ tịch nước","diplomat|noun|nhà ngoại giao",
        "governance|noun|sự quản trị nhà nước","sovereignty|noun|chủ quyền quốc gia","autonomy|noun|quyền tự trị","referendum|noun|cuộc trưng cầu dân ý","coalition|noun|liên minh chính phủ",
        "ideology|noun|hệ tư tưởng","populism|noun|chủ nghĩa dân túy","bilateral|adj|song phương","multilateral|adj|đa phương","ratification|noun|sự phê chuẩn hiệp ước",
        "veto|noun|quyền phủ quyết","lobbying|noun|hoạt động vận động hành lang","advocacy|noun|sự ủng hộ vận động","propaganda|noun|tuyên truyền chính trị","decentralization|noun|sự phân quyền",
        "conservative|adj|bảo thủ truyền thống","progressive|adj|cấp tiến đổi mới","deadlock|noun|sự bế tắc đàm phán","asylum|noun|quyền tị nạn chính trị","geopolitics|noun|địa chính trị"
    ],
    culture: [
        "culture|noun|nền văn hóa","cultural|adj|thuộc về văn hóa","heritage|noun|di sản văn hóa","traditional|adj|thuộc truyền thống","ritual|noun|nghi thức tôn giáo",
        "ceremony|noun|buổi lễ nghi thức","festival|noun|lễ hội truyền thống","celebration|noun|lễ kỷ niệm ăn mừng","folklore|noun|văn hóa dân gian","myth|noun|thần thoại",
        "legend|noun|truyền thuyết","ancestry|noun|dòng dõi tổ tiên","identity|noun|bản sắc văn hóa","archaeology|noun|khảo cổ học","artifact|noun|cổ vật tạo tác",
        "excavation|noun|cuộc khai quật khảo cổ","ancient|adj|cổ đại xưa cũ","medieval|adj|thuộc thời trung cổ","civilization|noun|nền văn minh","dynasty|noun|triều đại phong kiến",
        "empire|noun|đế chế","colony|noun|thuộc địa","independence|noun|nền độc lập dân tộc","revolution|noun|cuộc cách mạng","museum|noun|bảo tàng",
        "exhibition|noun|cuộc triển lãm","gallery|noun|phòng trưng bày nghệ thuật","masterpiece|noun|kiệt tác nghệ thuật","sculpture|noun|nghệ thuật điêu khắc","architecture|noun|kiến trúc",
        "literature|noun|văn học","poetry|noun|thơ ca","novel|noun|tiểu thuyết","playwright|noun|nhà viết kịch","performer|noun|nghệ sĩ biểu diễn",
        "orchestra|noun|dàn nhạc giao hưởng","opera|noun|nhạc kịch","handicraft|noun|đồ thủ công mỹ nghệ","pottery|noun|nghề gốm sứ","cuisine|noun|nền ẩm thực",
        "delicacy|noun|món ăn đặc sản","etiquette|noun|phép lịch sự xã giao","hospitality|noun|lòng hiếu khách","taboo|noun|điều cấm kỵ văn hóa","superstition|noun|sự mê tín dị đoan",
        "belief|noun|niềm tin tín ngưỡng","religion|noun|tôn giáo","philosophy|noun|triết học","morality|noun|đạo đức chuẩn mực","language|noun|ngôn ngữ",
        "dialect|noun|phương ngữ tiếng địa phương","accent|noun|giọng điệu vùng miền","minority|noun|dân tộc thiểu số","translation|noun|sự dịch thuật","bilingualism|noun|hiện tượng song ngữ",
        "aesthetic|adj|thuộc thẩm mỹ","inspire|verb|truyền cảm hứng","symbolize|verb|tượng trưng cho","commemorate|verb|tưởng nhớ kỷ niệm","harmony|noun|sự hài hòa chung sống"
    ],
    crime: [
        "crime|noun|tội phạm hành vi phạm tội","criminal|noun|tội phạm kẻ phạm tội","offense|noun|hành vi vi phạm pháp luật","offender|noun|người phạm tội","victim|noun|nạn nhân",
        "witness|noun|nhân chứng","suspect|noun|nghi phạm","detective|noun|thám tử điều tra","investigation|noun|cuộc điều tra","evidence|noun|bằng chứng chứng cứ",
        "fingerprint|noun|dấu vân tay","patrol|verb|tuần tra canh gác","arrest|verb|bắt giữ tội phạm","prosecute|verb|truy tố ra tòa","trial|noun|phiên tòa xét xử",
        "judge|noun|thẩm phán","jury|noun|bồi thẩm đoàn","lawyer|noun|luật sư","prosecutor|noun|công tố viên","verdict|noun|phán quyết của tòa",
        "guilty|adj|có tội","innocent|adj|vô tội","sentence|noun|bản án hình phạt","punishment|noun|sự trừng phạt","imprisonment|noun|sự giam giữ tù đày",
        "prison|noun|nhà tù","inmate|noun|tù nhân","probation|noun|án treo quản chế","parole|noun|sự tha tù có điều kiện","deterrent|noun|biện pháp răn đe",
        "reoffend|verb|tái phạm tội","juvenile|adj|thuộc vị thành niên","delinquency|noun|tội phạm thanh thiếu niên","theft|noun|tội trộm cắp","burglary|noun|tội trộm đột nhập nhà",
        "robbery|noun|tội cướp giật","shoplifting|noun|tội trộm cắp vặt siêu thị","fraud|noun|tội lừa đảo gian lận","cybercrime|noun|tội phạm mạng","vandalism|noun|tội phá hoại tài sản công",
        "arson|noun|tội cố ý phóng hỏa","assault|noun|tội hành hung tấn công","smuggling|noun|tội buôn lậu","bribery|noun|tội hối lộ","illegal|adj|bất hợp pháp",
        "unlawful|adj|trái pháp luật","jurisprudence|noun|luật học khoa học pháp lý","statute|noun|đạo luật thành văn","litigation|noun|sự kiện tụng","arbitration|noun|sự phân xử trọng tài",
        "jurisdiction|noun|thẩm quyền xét xử","precedent|noun|án lệ tiền lệ pháp","conviction|noun|sự kết án","acquittal|noun|sự tuyên trắng án","incarceration|noun|sự tống giam",
        "recidivism|noun|tình trạng tái phạm tội","deterrence|noun|sự răn đe phòng ngừa","perpetrator|noun|thủ phạm gây án","negligence|noun|sự sơ suất cẩu thả","liability|noun|trách nhiệm pháp lý"
    ],
    science: [
        "science|noun|khoa học tự nhiên","scientific|adj|mang tính khoa học","scientist|noun|nhà khoa học","research|noun|nghiên cứu khoa học","researcher|noun|nhà nghiên cứu",
        "hypothesis|noun|giả thuyết khoa học","theory|noun|học thuyết lý thuyết","proof|noun|bằng chứng chứng minh","data|noun|dữ liệu số liệu","observation|noun|sự quan sát thực nghiệm",
        "analysis|noun|sự phân tích","conclusion|noun|kết luận nghiên cứu","methodology|noun|phương pháp luận nghiên cứu","accurate|adj|chính xác đúng đắn","precise|adj|tỉ mỉ chuẩn xác",
        "valid|adj|có giá trị khoa học","variable|noun|biến số thí nghiệm","sample|noun|mẫu vật nghiên cứu","specimen|noun|tiêu bản mẫu vật","microscope|noun|kính hiển vi",
        "telescope|noun|kính thiên văn","astronomy|noun|thiên văn học","astronomer|noun|nhà thiên văn học","universe|noun|vũ trụ","galaxy|noun|thiên hà",
        "planet|noun|hành tinh","orbit|noun|quỹ đạo bay","gravity|noun|trọng lực lực hấp dẫn","astronaut|noun|phi hành gia","spacecraft|noun|tàu vũ trụ",
        "rocket|noun|tên lửa đẩy","launch|verb|phóng tên lửa vệ tinh","mission|noun|sứ mệnh thám hiểm","extraterrestrial|adj|ngoài Trái Đất","asteroid|noun|tiểu hành tinh",
        "comet|noun|sao chổi","physics|noun|vật lý học","chemistry|noun|hóa học","biology|noun|sinh học","genetics|noun|di truyền học",
        "gene|noun|gen di truyền","organism|noun|sinh vật hữu cơ","evolution|noun|sự tiến hóa","mutation|noun|sự đột biến gen","cloning|noun|nhân bản vô tính",
        "element|noun|nguyên tố hóa học","atom|noun|nguyên tử","molecule|noun|phân tử","compound|noun|hợp chất hóa học","reaction|noun|phản ứng hóa học",
        "energy|noun|năng lượng","electricity|noun|điện năng","magnetism|noun|từ tính","ethics|noun|đạo đức khoa học","investigate|verb|điều tra nghiên cứu",
        "measure|verb|đo lường","calculate|verb|tính toán","predict|verb|dự đoán","verify|verb|xác minh kiểm chứng","quantum|noun|lượng tử"
    ]
};

const COLLOCATIONS_400_SEEDS = {
    col_env: [
        "combat climate change|chống lại biến đổi khí hậu","reduce carbon footprint|giảm dấu chân các-bon","curb greenhouse gas emissions|kiềm chế khí thải nhà kính","adopt renewable energy|áp dụng năng lượng tái tạo","deplete natural resources|làm cạn kiệt tài nguyên thiên nhiên",
        "preserve biodiversity|bảo tồn đa dạng sinh học","cause irreversible damage|gây ra thiệt hại không thể đảo ngược","mitigate environmental impact|giảm thiểu tác động môi trường","dispose of toxic waste|xử lý chất thải độc hại","promote sustainable development|thúc đẩy phát triển bền vững",
        "protect endangered species|bảo vệ các loài có nguy cơ tuyệt chủng","restore degraded ecosystems|phục hồi các hệ sinh thái suy thoái","halt illegal logging|ngăn chặn nạn khai thác gỗ trái phép","invest in clean technology|đầu tư vào công nghệ sạch","raise ecological awareness|nâng cao nhận thức sinh thái",
        "enforce environmental regulations|thực thi các quy định môi trường","transition to green energy|chuyển đổi sang năng lượng xanh","tackle plastic pollution|giải quyết ô nhiễm rác thải nhựa","conserve water supplies|bảo tồn nguồn cung cấp nước","prevent soil erosion|ngăn ngừa xói mòn đất",
        "offset carbon emissions|bù đắp lượng khí thải các-bon","threaten marine life|đe dọa sinh vật biển","harness solar power|khai thác năng lượng mặt trời","implement recycling programs|triển khai các chương trình tái chế","safeguard natural habitats|bảo vệ môi trường sống tự nhiên"
    ],
    col_edu: [
        "acquire practical skills|tiếp thu các kỹ năng thực tiễn","foster critical thinking|nuôi dưỡng tư duy phản biện","broaden academic horizons|mở rộng chân trời học thuật","pursue higher education|theo đuổi giáo dục bậc cao","bridge the educational gap|thu hẹp khoảng cách giáo dục",
        "reform the school curriculum|cải cách chương trình học phổ thông","enhance cognitive development|tăng cường phát triển nhận thức","cultivate lifelong learning|nuôi dưỡng tinh thần học tập suốt đời","achieve academic excellence|đạt được thành tích học thuật xuất sắc","provide equal educational opportunities|cung cấp cơ hội giáo dục bình đẳng",
        "alleviate exam pressure|giảm bớt áp lực thi cử","encourage independent research|khuyến khích nghiên cứu độc lập","integrate digital literacy|tích hợp kỹ năng số vào giảng dạy","nurture innate talent|nuôi dưỡng tài năng bẩm sinh","subsidize university tuition|trợ cấp học phí đại học",
        "evaluate student performance|đánh giá kết quả học tập của học sinh","promote vocational training|thúc đẩy đào tạo nghề nghiệp","combat academic dishonesty|chống gian lận học thuật","instill moral values|truyền thụ các giá trị đạo đức","stimulate intellectual curiosity|kích thích trí tò mò trí tuệ",
        "adapt to diverse learning styles|thích ứng với các phong cách học đa dạng","equip graduates for employment|trang bị cho sinh viên tốt nghiệp kỹ năng làm việc","reduce dropout rates|giảm tỷ lệ bỏ học","expand access to schooling|mở rộng khả năng tiếp cận trường học","mentor disadvantaged students|cố vấn hỗ trợ học sinh khó khăn"
    ],
    col_tech: [
        "harness artificial intelligence|khai thác trí tuệ nhân tạo","safeguard personal privacy|bảo vệ quyền riêng tư cá nhân","bridge the digital divide|thu hẹp khoảng cách số","automate routine tasks|tự động hóa các công việc lặp lại","combat cybercrime|chống lại tội phạm mạng",
        "drive technological innovation|thúc đẩy đổi mới công nghệ","disseminate accurate information|phổ biến thông tin chính xác","regulate emerging technologies|quản lý các công nghệ mới nổi","enhance workplace productivity|nâng cao năng suất nơi làm việc","protect sensitive data|bảo vệ dữ liệu nhạy cảm",
        "transform modern communication|biến đổi giao tiếp hiện đại","mitigate automation risks|giảm thiểu rủi ro từ tự động hóa","foster digital transformation|thúc đẩy chuyển đổi số","counter online misinformation|chống lại thông tin sai lệch trên mạng","advance medical research|thúc đẩy nghiên cứu y học",
        "streamline industrial processes|tinh gọn các quy trình công nghiệp","address ethical dilemmas|giải quyết các vấn đề đạo đức nan giải","upgrade digital infrastructure|nâng cấp hạ tầng kỹ thuật số","facilitate remote collaboration|tạo điều kiện hợp tác từ xa","prevent data breaches|ngăn chặn rò rỉ dữ liệu",
        "accelerate scientific discovery|đẩy nhanh khám phá khoa học","curb screen addiction|kiềm chế tình trạng nghiện màn hình","ensure algorithmic transparency|đảm bảo tính minh bạch của thuật toán","deploy smart city solutions|triển khai giải pháp thành phố thông minh","revolutionize healthcare delivery|cách mạng hóa dịch vụ chăm sóc y tế"
    ],
    col_soc: [
        "narrow the wealth gap|thu hẹp khoảng cách giàu nghèo","promote social cohesion|thúc đẩy sự gắn kết xã hội","alleviate urban congestion|giảm bớt ùn tắc đô thị","address housing shortages|giải quyết tình trạng thiếu hụt nhà ở","foster cultural integration|thúc đẩy sự hòa nhập văn hóa",
        "combat social inequality|chống lại bất bình đẳng xã hội","support aging populations|hỗ trợ dân số đang già hóa","preserve cultural heritage|bảo tồn di sản văn hóa","strengthen community ties|củng cố mối liên kết cộng đồng","eradicate extreme poverty|xóa bỏ tình trạng nghèo đói cùng cực",
        "promote gender equality|thúc đẩy bình đẳng giới","improve living standards|cải thiện mức sống người dân","tackle youth unemployment|giải quyết nạn thất nghiệp ở giới trẻ","encourage civic engagement|khuyến khích sự tham gia của công dân","mitigate urban sprawl|giảm thiểu sự mở rộng đô thị tự phát",
        "provide affordable housing|cung cấp nhà ở giá phải chăng","protect vulnerable groups|bảo vệ các nhóm yếu thế trong xã hội","cultivate mutual respect|nuôi dưỡng sự tôn trọng lẫn nhau","reduce social isolation|giảm bớt sự cô lập xã hội","enhance public safety|nâng cao an toàn công cộng",
        "manage demographic shifts|quản lý những biến đổi nhân khẩu học","uphold human rights|bảo vệ nhân quyền","foster social mobility|thúc đẩy sự dịch chuyển tầng lớp xã hội","curb rampant consumerism|kiềm chế chủ nghĩa tiêu dùng tràn lan","revitalize rural communities|hồi sinh các cộng đồng nông thôn"
    ],
    col_eco: [
        "stimulate economic growth|kích thích tăng trưởng kinh tế","curb rising inflation|kiềm chế lạm phát gia tăng","create employment opportunities|tạo ra cơ hội việc làm","attract foreign investment|thu hút đầu tư nước ngoài","achieve financial stability|đạt được sự ổn định tài chính",
        "diversify the national economy|đa dạng hóa nền kinh tế quốc gia","boost industrial productivity|thúc đẩy năng suất công nghiệp","reduce public expenditure|giảm chi tiêu công","foster entrepreneurship|khuyến khích tinh thần khởi nghiệp","maintain a work-life balance|duy trì sự cân bằng công việc và cuộc sống",
        "navigate economic downturns|vượt qua giai đoạn suy thoái kinh tế","enhance global competitiveness|nâng cao năng lực cạnh tranh toàn cầu","allocate financial resources|phân bổ nguồn lực tài chính","alleviate poverty levels|giảm bớt mức độ nghèo đói","regulate financial markets|điều tiết các thị trường tài chính",
        "promote fair trade|thúc đẩy thương mại công bằng","generate sustainable revenue|tạo ra nguồn thu bền vững","minimize operational costs|giảm thiểu chi phí vận hành","empower small enterprises|trao quyền hỗ trợ doanh nghiệp nhỏ","stabilize currency fluctuations|ổn định biến động tiền tệ",
        "reform taxation policies|cải cách chính sách thuế khóa","incentivize green investments|khuyến khích các khoản đầu tư xanh","combat corporate corruption|chống tham nhũng doanh nghiệp","expand international trade|mở rộng thương mại quốc tế","sustain long-term prosperity|duy trì sự thịnh vượng lâu dài"
    ],
    col_health: [
        "adopt a balanced diet|áp dụng chế độ ăn uống cân bằng","combat childhood obesity|chống lại béo phì ở trẻ em","promote mental wellbeing|thúc đẩy sức khỏe tinh thần","prevent chronic diseases|phòng ngừa các bệnh mãn tính","encourage regular physical activity|khuyến khích vận động thể chất thường xuyên",
        "improve public healthcare|cải thiện hệ thống y tế công cộng","curb sedentary lifestyles|giảm bớt lối sống ít vận động","alleviate psychological stress|giảm bớt căng thẳng tâm lý","raise health consciousness|nâng cao ý thức chăm sóc sức khỏe","contain infectious outbreaks|ngăn chặn các đợt bùng phát dịch bệnh",
        "subsidize medical treatments|trợ cấp chi phí điều trị y tế","enhance life expectancy|nâng cao tuổi thọ trung bình","promote preventive medicine|thúc đẩy y học dự phòng","address nutritional deficiencies|giải quyết tình trạng thiếu hụt dinh dưỡng","expand access to healthcare|mở rộng khả năng tiếp cận y tế",
        "reduce healthcare disparities|giảm chênh lệch trong chăm sóc y tế","foster emotional resilience|nuôi dưỡng khả năng phục hồi cảm xúc","regulate processed foods|kiểm soát thực phẩm chế biến sẵn","support addiction recovery|hỗ trợ phục hồi sau nghiện","prioritize maternal health|ưu tiên sức khỏe bà mẹ trẻ em",
        "strengthen immune function|tăng cường chức năng miễn dịch","mitigate burnout symptoms|giảm nhẹ triệu chứng kiệt sức","invest in medical infrastructure|đầu tư vào cơ sở hạ tầng y tế","educate on healthy habits|giáo dục về thói quen sống lành mạnh","ensure universal healthcare|đảm bảo chăm sóc y tế toàn dân"
    ],
    col_gov: [
        "implement stringent legislation|ban hành luật pháp nghiêm ngặt","enforce strict penalties|áp dụng các hình phạt nghiêm khắc","combat systemic corruption|chống lại tham nhũng có hệ thống","promote government transparency|thúc đẩy tính minh bạch của chính phủ","allocate public funds|phân bổ ngân sách công",
        "uphold the rule of law|bảo vệ tính thượng tôn pháp luật","rehabilitate juvenile offenders|cải tạo người phạm tội vị thành niên","deter criminal behavior|răn đe hành vi phạm tội","protect civil liberties|bảo vệ quyền tự do dân sự","formulate effective policies|xây dựng các chính sách hiệu quả",
        "strengthen international cooperation|tăng cường hợp tác quốc tế","impose economic sanctions|áp đặt các lệnh trừng phạt kinh tế","curb bureaucratic inefficiency|giảm bớt sự kém hiệu quả quan liêu","ensure public accountability|đảm bảo trách nhiệm giải trình trước công chúng","reform the justice system|cải cách hệ thống tư pháp",
        "address root causes of crime|giải quyết nguyên nhân gốc rễ của tội phạm","safeguard national security|bảo vệ an ninh quốc gia","promote diplomatic dialogue|thúc đẩy đối thoại ngoại giao","ban harmful substances|cấm các chất độc hại","regulate corporate monopolies|kiểm soát các tập đoàn độc quyền",
        "foster participatory governance|thúc đẩy quản trị có sự tham gia","ratify international treaties|phê chuẩn các hiệp ước quốc tế","resolve territorial disputes|giải quyết tranh chấp lãnh thổ","modernize public services|hiện đại hóa dịch vụ công","enhance law enforcement|nâng cao năng lực thực thi pháp luật"
    ],
    col_writing: [
        "exert a profound influence|tạo ra ảnh hưởng sâu sắc","pose a serious threat|gây ra mối đe dọa nghiêm trọng","play a pivotal role|đóng vai trò then chốt","yield long-term benefits|mang lại lợi ích lâu dài","spark heated debate|châm ngòi cho tranh luận gay gắt",
        "warrant immediate attention|đòi hỏi sự quan tâm ngay lập tức","strike a delicate balance|đạt được sự cân bằng tinh tế","outweigh potential drawbacks|vượt trội hơn những hạn chế tiềm ẩn","address pressing challenges|giải quyết những thách thức cấp bách","foster holistic development|thúc đẩy sự phát triển toàn diện",
        "undermine social stability|làm suy yếu sự ổn định xã hội","exacerbate existing problems|làm trầm trọng thêm vấn đề hiện có","offer viable solutions|đưa ra các giải pháp khả thi","reach a broad consensus|đạt được sự đồng thuận rộng rãi","substantiate an argument|củng cố lập luận bằng dẫn chứng",
        "trigger unintended consequences|gây ra những hệ quả ngoài ý muốn","bridge theoretical gaps|thu hẹp khoảng trống lý thuyết","stimulate constructive dialogue|khích lệ đối thoại mang tính xây dựng","hinder sustainable progress|cản trở sự tiến bộ bền vững","exemplify a global trend|minh họa cho một xu hướng toàn cầu",
        "necessitate coordinated action|đòi hỏi hành động phối hợp đồng bộ","catalyze positive change|xúc tác cho sự thay đổi tích cực","scrutinize empirical evidence|xem xét kỹ lưỡng bằng chứng thực nghiệm","reconcile conflicting interests|dung hòa các lợi ích xung đột","constitute a major milestone|tạo thành một cột mốc quan trọng"
    ]
};

const IELTS_ADVANCED_SEEDS = {
    adv_verbs: [
        "exacerbate|verb|làm trầm trọng thêm làm xấu đi","ameliorate|verb|cải thiện làm cho tốt hơn","substantiate|verb|chứng minh củng cố bằng dẫn chứng","corroborate|verb|xác nhận làm vững chắc thêm","elucidate|verb|làm sáng tỏ giải thích cặn kẽ",
        "scrutinize|verb|xem xét kỹ lưỡng thẩm tra","proliferate|verb|sinh sôi nảy nở gia tăng nhanh","mitigate|verb|làm giảm nhẹ làm dịu bớt","alleviate|verb|làm giảm bớt nỗi đau gánh nặng","underscore|verb|nhấn mạnh làm nổi bật tầm quan trọng",
        "exemplify|verb|minh họa làm ví dụ điển hình","constitute|verb|cấu thành tạo nên","encompass|verb|bao gồm chứa đựng toàn diện","engender|verb|gây ra tạo ra cảm xúc tình trạng","instigate|verb|xúi giục khởi xướng gây ra",
        "thwart|verb|ngăn cản làm thất bại kế hoạch","undermine|verb|làm suy yếu xói mòn nền tảng","jeopardize|verb|gây nguy hiểm đe dọa","circumvent|verb|lách qua né tránh quy định","eradicate|verb|xóa bỏ triệt tiêu hoàn toàn",
        "rectify|verb|sửa chữa chấn chỉnh sai sót","expedite|verb|xúc tiến đẩy nhanh tiến độ","propel|verb|thúc đẩy đẩy mạnh tiến lên","harmonize|verb|làm hài hòa đồng bộ hóa","reconcile|verb|hòa giải dung hòa mâu thuẫn",
        "juxtapose|verb|đặt cạnh nhau để so sánh đối chiếu","extrapolate|verb|suy diễn ngoại suy từ dữ liệu","postulate|verb|đưa ra giả thuyết định đề","refute|verb|bác bỏ phản bác lập luận","rebut|verb|bác lại chứng minh là sai",
        "concur|verb|đồng tình nhất trí quan điểm","advocate|verb|ủng hộ tán thành công khai","denounce|verb|lên án chỉ trích công khai","condone|verb|tha thứ bỏ qua hành vi sai","perpetuate|verb|duy trì kéo dài mãi tình trạng",
        "curtail|verb|cắt giảm hạn chế bớt","dwindle|verb|suy giảm thu nhỏ dần","plummet|verb|giảm mạnh lao dốc","soar|verb|tăng vọt bay cao","stagnate|verb|trì trệ không phát triển",
        "supersede|verb|thay thế cái cũ lỗi thời","augment|verb|làm tăng thêm mở rộng","diminish|verb|làm giảm bớt thu nhỏ","distort|verb|bóp méo xuyên tạc sự thật","manipulate|verb|thao túng điều khiển",
        "emulate|verb|noi gương bắt chước thành công","assimilate|verb|đồng hóa tiếp thu hòa nhập","disseminate|verb|gieo rắc phổ biến rộng rãi","epitomize|verb|là hiện thân tiêu biểu cho","culminate|verb|lên đến đỉnh điểm kết thúc bằng"
    ],
    adv_adjs: [
        "ubiquitous|adj|phổ biến có mặt ở khắp mọi nơi","unprecedented|adj|chưa từng có tiền lệ","detrimental|adj|có hại gây bất lợi","deleterious|adj|độc hại gây tổn hại nghiêm trọng","pernicious|adj|nguy hại ngấm ngầm","paramount|adj|tối quan trọng hàng đầu","imperative|adj|cấp thiết bắt buộc phải làm","pivotal|adj|then chốt mang tính bước ngoặt","indispensable|adj|không thể thiếu được","integral|adj|thiết yếu gắn liền không thể tách rời",
        "prevalent|adj|thịnh hành phổ biến rộng rãi","pervasive|adj|lan tỏa thấm sâu khắp nơi","inevitable|adj|không thể tránh khỏi tất yếu","imminent|adj|sắp xảy ra cận kề","feasible|adj|khả thi có thể thực hiện được","viable|adj|khả thi có khả năng tồn tại","plausible|adj|hợp lý có vẻ đúng","credible|adj|đáng tin cậy có uy tín","compelling|adj|thuyết phục hấp dẫn mạnh mẽ","profound|adj|sâu sắc uyên thâm",
        "substantial|adj|đáng kể lớn lao","negligible|adj|không đáng kể có thể bỏ qua","marginal|adj|nhỏ bé không đáng kể","adverse|adj|bất lợi tiêu cực","benign|adj|lành tính ôn hòa có lợi","conducive|adj|có lợi tạo điều kiện thuận lợi","lucrative|adj|sinh lời cao béo bở","stringent|adj|nghiêm ngặt chặt chẽ","rigorous|adj|khắt khe kỹ lưỡng","lenient|adj|khoan dung nhẹ tay",
        "ambiguous|adj|mơ hồ đa nghĩa","explicit|adj|rõ ràng minh bạch","implicit|adj|ngầm hiểu ẩn ý","inherent|adj|vốn có cố hữu bên trong","intrinsic|adj|thuộc về bản chất bên trong","tangible|adj|hữu hình có thể cảm nhận rõ","intangible|adj|vô hình khó nắm bắt","elusive|adj|khó nắm bắt khó đạt được","transient|adj|ngắn ngủi thoáng qua","perpetual|adj|vĩnh viễn liên tục không ngừng",
        "obsolete|adj|lỗi thời không còn dùng nữa","archaic|adj|cổ xưa lỗi thời","pragmatic|adj|thực tế thực dụng","contentious|adj|gây tranh cãi bất đồng","unanimous|adj|nhất trí đồng lòng hoàn toàn","skeptical|adj|hoài nghi ngờ vực","impartial|adj|công tâm không thiên vị","arbitrary|adj|tùy tiện độc đoán","meticulous|adj|tỉ mỉ kỹ lưỡng từng chi tiết","resilient|adj|kiên cường nhanh chóng phục hồi"
    ],
    adv_env: [
        "anthropogenic|adj|do hoạt động của con người gây ra","microplastics|noun|hạt vi nhựa gây ô nhiễm","effluent|noun|nước thải công nghiệp","desalination|noun|quá trình khử muối nước biển","geothermal|adj|thuộc địa nhiệt","hydroelectric|adj|thuộc thủy điện","biomass|noun|sinh khối năng lượng","biofuel|noun|nhiên liệu sinh học","ecological|adj|thuộc sinh thái học","symbiosis|noun|sự cộng sinh tự nhiên",
        "fauna|noun|hệ động vật","flora|noun|hệ thực vật","indigenous|adj|bản địa tự nhiên","invasive|adj|xâm lấn gây hại hệ sinh thái","poaching|noun|nạn săn bắt trộm động vật hoang dã","depletion|noun|sự cạn kiệt tài nguyên","exhaustion|noun|sự cạn kiệt hoàn toàn","stewardship|noun|trách nhiệm quản lý bảo vệ tài nguyên","irreversible|adj|không thể đảo ngược phục hồi","catastrophic|adj|thảm khốc tàn khốc",
        "calamity|noun|tai ương thảm họa lớn","inundation|noun|sự ngập lụt diện rộng","topography|noun|địa hình bề mặt","watershed|noun|lưu vực sông bước ngoặt","sedimentation|noun|sự lắng đọng trầm tích","salinity|noun|độ mặn của nước đất","aquifer|noun|tầng ngậm nước ngầm","estuary|noun|cửa sông ven biển","permafrost|noun|tầng đất đóng băng vĩnh cửu","decarbonization|noun|quá trình khử các-bon",
        "sequestration|noun|sự cô lập lưu giữ khí các-bon","biodiverse|adj|đa dạng sinh học phong phú","monoculture|noun|chế độ độc canh nông nghiệp","agroforestry|noun|nông lâm kết hợp","remediation|noun|sự cải tạo phục hồi môi trường","ecotourism|noun|du lịch sinh thái bền vững","overexploitation|noun|sự khai thác quá mức","sustainability|noun|tính bền vững lâu dài","biocapacity|noun|sức chứa sinh học của Trái Đất","mitigation|noun|sự giảm thiểu tác động biến đổi khí hậu",
        "adaptation|noun|sự thích ứng với biến đổi khí hậu","reforestation|noun|công tác tái trồng rừng","desertification|noun|quá trình sa mạc hóa đất đai","acidification|noun|sự axit hóa đại dương","eutrophication|noun|hiện tượng phú dưỡng nguồn nước","deforestation|noun|nạn chặt phá rừng","contaminant|noun|tác nhân gây ô nhiễm","pollutant|noun|chất thải gây ô nhiễm","conservationist|noun|nhà bảo tồn thiên nhiên","ecosystem|noun|hệ sinh thái tự nhiên"
    ],
    adv_soc: [
        "disparity|noun|sự chênh lệch bất bình đẳng","stratification|noun|sự phân tầng xã hội","marginalization|noun|sự gạt ra bên lề xã hội","gentrification|noun|sự chỉnh trang đô thị hóa khu dân cư","sprawl|noun|sự mở rộng đô thị thiếu kiểm soát",
        "megacity|noun|siêu đô thị trên 10 triệu dân","conurbation|noun|vùng đô thị hợp nhất","cohesion|noun|sự gắn kết bền chặt","ostracism|noun|sự tẩy chay cô lập xã hội","polarization|noun|sự phân cực chia rẽ sâu sắc",
        "consensus|noun|sự đồng thuận chung","egalitarian|adj|bình đẳng chủ nghĩa bình đẳng","meritocracy|noun|chế độ trọng dụng nhân tài","nepotism|noun|nạn gia đình trị","cronyism|noun|chủ nghĩa thân hữu",
        "philanthropy|noun|hoạt động từ thiện nhân đạo","altruism|noun|lòng vị tha vì người khác","hedonism|noun|chủ nghĩa khoái lạc","individualism|noun|chủ nghĩa cá nhân","collectivism|noun|chủ nghĩa tập thể",
        "longevity|noun|tuổi thọ cao","fertility|noun|khả năng sinh sản tỷ lệ sinh","diaspora|noun|cộng đồng người di cư xa xứ","assimilation|noun|sự đồng hóa văn hóa","segregation|noun|sự phân biệt tách biệt",
        "xenophobia|noun|tâm lý bài ngoại","bigotry|noun|sự cố chấp mù quáng","patriarchy|noun|chế độ phụ hệ","matriarchy|noun|chế độ mẫu hệ","emancipation|noun|sự giải phóng bình quyền",
        "empowerment|noun|sự trao quyền tự chủ","destitution|noun|cảnh bần hàn khốn khổ","impoverishment|noun|sự bần cùng hóa","affluence|noun|sự giàu có sung túc","gentrify|verb|đô thị hóa nâng cấp khu phố",
        "demographic|noun|đặc điểm nhân khẩu học","urbanite|noun|người dân thành thị","suburbanization|noun|quá trình ngoại ô hóa","commuter|noun|người đi làm hằng ngày","infrastructure|noun|kết cấu hạ tầng xã hội",
        "sanitation|noun|hệ thống vệ sinh môi trường","amenity|noun|tiện nghi công cộng","recreation|noun|hoạt động giải trí thư giãn","welfare|noun|hệ thống an sinh xã hội","consumerism|noun|văn hóa tiêu dùng",
        "materialism|noun|lối sống trọng vật chất","alienation|noun|sự xa lánh lạc lõng","solidarity|noun|tinh thần đoàn kết","tolerance|noun|lòng khoan dung","empathy|noun|sự thấu cảm sâu sắc"
    ],
    adv_gov: [
        "jurisprudence|noun|khoa học pháp lý luật học","statute|noun|đạo luật quy chế","ordinance|noun|sắc lệnh quy định địa phương","constitutional|adj|thuộc hiến pháp","litigation|noun|quá trình kiện tụng",
        "arbitration|noun|sự phân xử bằng trọng tài","mediation|noun|sự hòa giải tranh chấp","jurisdiction|noun|quyền hạn xét xử","precedent|noun|tiền lệ án lệ","conviction|noun|sự kết án có tội",
        "acquittal|noun|sự tuyên bố trắng án","exoneration|noun|sự minh oan giải tội","incarceration|noun|sự giam cầm bỏ tù","detention|noun|sự tạm giam giữ","clemency|noun|sự khoan hồng ân xá",
        "amnesty|noun|lệnh đại xá","recidivism|noun|tình trạng tái phạm tội","deterrence|noun|sự răn đe ngăn ngừa","retribution|noun|sự trừng phạt đích đáng","restitution|noun|sự bồi thường thiệt hại",
        "perpetrator|noun|kẻ gây án thủ phạm","accomplice|noun|kẻ đồng lõa","conspiracy|noun|âm mưu phạm tội","felony|noun|trọng tội","misdemeanor|noun|khinh tội tội nhẹ",
        "embezzlement|noun|tội tham ô biển thủ","extortion|noun|tội tống tiền cưỡng đoạt","defamation|noun|tội phỉ báng bôi nhọ","perjury|noun|tội khai man trước tòa","espionage|noun|hoạt động gián điệp",
        "treason|noun|tội phản quốc","impunity|noun|sự miễn trừng phạt","culpability|noun|trách nhiệm hình sự","negligence|noun|sự cẩu thả thiếu trách nhiệm","liability|noun|trách nhiệm pháp lý bồi thường",
        "infringement|noun|sự vi phạm quyền lợi","contravention|noun|sự vi phạm luật lệ","prohibition|noun|sự cấm đoán bằng luật","decriminalization|noun|sự phi hình sự hóa","legalization|noun|sự hợp pháp hóa",
        "utilitarianism|noun|chủ nghĩa vị lợi","inalienable|adj|không thể tước đoạt","impartiality|noun|tính vô tư khách quan","sovereignty|noun|chủ quyền tối cao","autonomy|noun|quyền tự quyết tự trị",
        "referendum|noun|cuộc trưng cầu dân ý","plebiscite|noun|cuộc biểu quyết toàn dân","constituency|noun|khu vực bầu cử cử tri","electorate|noun|toàn thể cử tri","bipartisan|adj|lưỡng đảng hợp tác"
    ],
    adv_tech: [
        "cybernetics|noun|điều khiển học","singularity|noun|điểm kỳ dị công nghệ","paradigm|noun|hệ hình mô thức tư duy","surveillance|noun|sự giám sát an ninh","anonymity|noun|tính ẩn danh trên mạng",
        "authenticity|noun|tính xác thực nguyên bản","vulnerability|noun|lỗ hổng bảo mật","breach|noun|sự vi phạm rò rỉ dữ liệu","phishing|noun|tấn công lừa đảo trực tuyến","disinformation|noun|thông tin sai lệch có chủ đích",
        "neutrality|noun|tính trung lập mạng","bandwidth|noun|băng thông truyền tải","latency|noun|độ trễ hệ thống","scalability|noun|khả năng mở rộng quy mô","interoperability|noun|khả năng tương tác liên thông",
        "obsolescence|noun|sự lỗi thời nhanh chóng","digitization|noun|quá trình số hóa","virtualization|noun|công nghệ ảo hóa","augmented|adj|được tăng cường thực tế","immersive|adj|nhập vai sống động",
        "autonomous|adj|tự hành tự động","unmanned|adj|không người lái","proprietary|adj|độc quyền sở hữu","deregulation|noun|sự bãi bỏ quy định quản lý","disruptive|adj|mang tính đột phá thay đổi cuộc chơi",
        "transformative|adj|có sức biến đổi mạnh mẽ","technocracy|noun|chế độ kỹ trị","biometrics|noun|công nghệ sinh trắc học","nanotechnology|noun|công nghệ vật liệu nano","biotechnology|noun|công nghệ sinh học ứng dụng",
        "semiconductor|noun|chất bán dẫn vi mạch","quantum|adj|thuộc máy tính lượng tử","neural|adj|thuộc mạng nơ-ron nhân tạo","algorithm|noun|thuật toán xử lý dữ liệu","encryption|noun|công nghệ mã hóa bảo mật",
        "automation|noun|tự động hóa sản xuất","robotics|noun|kỹ thuật rô-bốt tự động","simulation|noun|mô phỏng kỹ thuật số","connectivity|noun|khả năng kết nối toàn cầu","telecommunication|noun|hệ thống viễn thông hiện đại",
        "breakthrough|noun|bước đột phá công nghệ","innovation|noun|sự sáng tạo đổi mới","prototype|noun|mẫu thử nghiệm ban đầu","patent|noun|bằng độc quyền sáng chế","copyright|noun|quyền sở hữu trí tuệ",
        "cybersecurity|noun|an ninh không gian mạng","malware|noun|mã độc máy tính","database|noun|kho cơ sở dữ liệu lớn","interface|noun|giao diện tương tác","infrastructure|noun|hạ tầng công nghệ thông tin"
    ],
    adv_psych: [
        "cognitive|adj|thuộc về nhận thức tư duy","cognition|noun|quá trình nhận thức","perception|noun|sự tri giác nhận thức","intuition|noun|trực giác nhạy bén","introspection|noun|sự tự nội tâm suy ngẫm",
        "subconscious|adj|thuộc tiềm thức","unconscious|adj|vô thức không ý thức","neuroplasticity|noun|tính dẻo của hệ thần kinh","dissonance|noun|sự bất hòa nhận thức","confirmation|noun|thiên kiến xác nhận",
        "bias|noun|thiên kiến định kiến tâm lý","narcissism|noun|chứng ái kỷ tự luyến","egocentrism|noun|tính vị kỷ cho mình là trung tâm","resilience|noun|khả năng phục hồi tâm lý","equanimity|noun|sự điềm tĩnh thanh thản",
        "burnout|noun|sự kiệt sức cả thể chất lẫn tinh thần","trauma|noun|sang chấn tâm lý","phobia|noun|nỗi ám ảnh sợ hãi","melancholy|noun|nỗi u sầu trầm buồn","euphoria|noun|trạng thái hưng phấn tột độ",
        "apathy|noun|sự thờ ơ lãnh đạm","lethargy|noun|trạng thái uể oải trì trệ","conformity|noun|sự tuân theo số đông","conditioning|noun|sự điều kiện hóa hành vi","reinforcement|noun|sự củng cố hành vi",
        "stimuli|noun|các tác nhân kích thích","temperament|noun|khí chất tính tình","disposition|noun|tính khí khuynh hướng tự nhiên","introverted|adj|hướng nội","extroverted|adj|hướng ngoại",
        "gregarious|adj|thích giao du hòa đồng","impulsive|adj|bốc đồng thiếu suy nghĩ","deliberate|adj|thận trọng có chủ đích","procrastination|noun|sự trì hoãn công việc","perseverance|noun|sự kiên trì bền bỉ",
        "stigma|noun|sự kỳ thị định kiến xã hội","psychotherapy|noun|liệu pháp tâm lý trị liệu","placebo|noun|hiệu ứng giả dược","catharsis|noun|sự giải tỏa cảm xúc","anxiety|noun|chứng rối loạn lo âu",
        "depression|noun|trầm cảm lâm sàng","mindfulness|noun|trạng thái chánh niệm","meditation|noun|phương pháp thiền định","empathy|noun|khả năng đồng cảm","compassion|noun|lòng trắc ẩn thương người",
        "motivation|noun|động lực nội tại","curiosity|noun|trí tò mò khám phá","intelligence|noun|trí tuệ cảm xúc và logic","comprehension|noun|sự thấu hiểu sâu sắc","memory|noun|trí nhớ dài hạn"
    ],
    adv_cult: [
        "anthropology|noun|nhân học văn hóa","heritage|noun|di sản truyền thống","folklore|noun|văn hóa dân gian truyền miệng","mythology|noun|hệ thống thần thoại","archaeology|noun|khảo cổ học cổ đại",
        "artifact|noun|hiện vật khảo cổ","excavation|noun|sự khai quật di chỉ","civilization|noun|nền văn minh nhân loại","dynasty|noun|triều đại lịch sử","ritual|noun|nghi lễ văn hóa truyền thống",
        "ceremony|noun|nghi thức trang trọng","etiquette|noun|quy tắc ứng xử văn hóa","hospitality|noun|truyền thống hiếu khách","taboo|noun|điều kiêng kỵ trong văn hóa","superstition|noun|tín ngưỡng mê tín dân gian",
        "dialect|noun|tiếng địa phương phương ngữ","bilingualism|noun|hiện tượng sử dụng song ngữ","multicultural|adj|đa dạng bản sắc văn hóa","assimilation|noun|sự đồng hóa vào văn hóa mới","integration|noun|sự hội nhập giữ gìn bản sắc",
        "diaspora|noun|cộng đồng di cư bảo tồn văn hóa","indigenous|adj|thuộc văn hóa bản địa","ancestry|noun|nguồn cội tổ tiên","identity|noun|bản sắc dân tộc","aesthetic|adj|mang giá trị thẩm mỹ nghệ thuật",
        "masterpiece|noun|kiệt tác di sản nghệ thuật","architecture|noun|nghệ thuật kiến trúc cổ","sculpture|noun|nghệ thuật điêu khắc","literature|noun|nền văn học dân tộc","philosophy|noun|triết lý sống phương Đông và Tây",
        "morality|noun|chuẩn mực đạo đức xã hội","tradition|noun|phong tục tập quán lâu đời","modernization|noun|quá trình hiện đại hóa văn hóa","globalization|noun|sự giao thoa văn hóa toàn cầu","preservation|noun|công tác bảo tồn di sản",
        "commemorate|verb|tưởng nhớ tôn vinh lịch sử","symbolize|verb|mang ý nghĩa biểu tượng","inspire|verb|khơi nguồn cảm hứng sáng tạo","cuisine|noun|tinh hoa ẩm thực truyền thống","handicraft|noun|nghề thủ công truyền thống",
        "minority|noun|cộng đồng dân tộc thiểu số","diversity|noun|sự phong phú đa dạng","tolerance|noun|sự tôn trọng khác biệt văn hóa","prejudice|noun|định kiến văn hóa","stereotype|noun|định kiến rập khuôn về vùng miền",
        "harmony|noun|sự hòa hợp giữa các nền văn hóa","renaissance|noun|thời kỳ phục hưng văn hóa","enlightenment|noun|thời kỳ khai sáng tư tưởng","monument|noun|di tích lịch sử văn hóa","conservation|noun|sự gìn giữ di tích cổ"
    ],
    adv_econ: [
        "macroeconomics|noun|kinh tế học vĩ mô","fiscal|adj|thuộc chính sách tài khóa","monetary|adj|thuộc chính sách tiền tệ","stagflation|noun|lạm phát đình trệ","austerity|noun|chính sách thắt lưng buộc bụng",
        "stimulus|noun|gói kích thích kinh tế","bailout|noun|gói cứu trợ tài chính","deficit|noun|thâm hụt ngân sách thương mại","sovereign|adj|thuộc nợ công quốc gia","devaluation|noun|sự phá giá đồng tiền",
        "appreciation|noun|sự tăng giá trị tiền tệ","liquidity|noun|tính thanh khoản tài chính","solvency|noun|khả năng thanh toán nợ","insolvency|noun|tình trạng mất khả năng thanh toán","collateral|noun|tài sản thế chấp vay vốn",
        "amortization|noun|sự khấu hao trả nợ dần","protectionism|noun|chủ nghĩa bảo hộ mậu dịch","liberalization|noun|sự tự do hóa thương mại","embargo|noun|lệnh cấm vận thương mại","sanction|noun|biện pháp trừng phạt kinh tế",
        "privatization|noun|quá trình tư nhân hóa","nationalization|noun|quá trình quốc hữu hóa","conglomerate|noun|tập đoàn kinh tế đa ngành","oligopoly|noun|thị trường độc quyền nhóm","cartel|noun|liên minh độc quyền giá cả",
        "diversification|noun|sự đa dạng hóa danh mục đầu tư","offshoring|noun|chuyển sản xuất ra nước ngoài","remittance|noun|kiều hối gửi về nước","microfinance|noun|tài chính vi mô","commodification|noun|sự thương mại hóa",
        "volatility|noun|sự biến động mạnh của thị trường","fluctuation|noun|sự dao động lên xuống","equilibrium|noun|trạng thái cân bằng cung cầu","elasticity|noun|độ co giãn của cầu và cung","inflation|noun|tỷ lệ lạm phát giá cả",
        "deflation|noun|tình trạng giảm phát","recession|noun|khủng hoảng suy thoái kinh tế","prosperity|noun|sự phồn vinh thịnh vượng","subsidy|noun|khoản trợ cấp nhà nước","tariff|noun|hàng rào thuế quan",
        "entrepreneur|noun|doanh nhân đổi mới sáng tạo","shareholder|noun|cổ đông nắm giữ cổ phần","dividend|noun|lợi tức cổ phần","bankruptcy|noun|tình trạng phá sản doanh nghiệp","monopoly|noun|vị thế độc quyền thị trường",
        "productivity|noun|năng suất các nhân tố tổng hợp","outsourcing|noun|thuê ngoài dịch vụ","logistics|noun|chuỗi cung ứng hậu cần","commodity|noun|hàng hóa nguyên liệu thô","capital|noun|nguồn vốn đầu tư"
    ],
    adv_media: [
        "rhetoric|noun|nghệ thuật tu từ thuyết phục","propaganda|noun|tuyên truyền định hướng dư luận","censorship|noun|sự kiểm duyệt nội dung báo chí","misinformation|noun|thông tin sai lệch vô ý","disinformation|noun|tin giả cố tình xuyên tạc",
        "sensationalism|noun|lối đưa tin giật gân câu khách","objectivity|noun|tính khách quan trung thực","bias|noun|sự thiên vị góc nhìn","credibility|noun|độ tin cậy của nguồn tin","journalism|noun|nghề báo chí truyền thông",
        "editorial|noun|bài xã luận bình luận","circulation|noun|số lượng phát hành báo chí","broadcast|noun|chương trình phát sóng rộng rãi","discourse|noun|diễn ngôn thảo luận xã hội","narrative|noun|câu chuyện tường thuật truyền thông",
        "scrutiny|noun|sự giám sát chặt chẽ của báo chí","transparency|noun|sự minh bạch thông tin","accountability|noun|trách nhiệm giải trình truyền thông","manipulation|noun|sự thao túng tâm lý đám đông","consensus|noun|sự đồng thuận dư luận",
        "polarization|noun|sự phân cực quan điểm trên mạng","echo|noun|buồng vang thông tin một chiều","algorithm|noun|thuật toán đề xuất nội dung","virality|noun|tính lan truyền chóng mặt","influencer|noun|người có sức ảnh hưởng trên mạng",
        "advocacy|noun|chiến dịch vận động truyền thông","campaign|noun|chiến dịch nâng cao nhận thức","publicity|noun|sự chú ý của công chúng","endorsement|noun|sự quảng bá chứng thực","stereotype|noun|khuôn mẫu truyền thông áp đặt",
        "representation|noun|sự đại diện hình ảnh trên truyền thông","diversity|noun|sự đa dạng tiếng nói","freedom|noun|quyền tự do ngôn luận","privacy|noun|quyền bảo mật đời tư","defamation|noun|hành vi bôi nhọ danh dự",
        "plagiarism|noun|sự sao chép nội dung trái phép","copyright|noun|bản quyền nội dung số","authenticity|noun|tính chân thực của thông tin","skepticism|noun|tư duy hoài nghi kiểm chứng","literacy|noun|năng lực đọc hiểu truyền thông",
        "persuasion|noun|nghệ thuật thuyết phục công chúng","eloquence|noun|tài hùng biện lưu loát","articulate|verb|diễn đạt rõ ràng mạch lạc","substantiate|verb|đưa ra bằng chứng xác thực","refute|verb|phản bác tin đồn thất thiệt",
        "denounce|verb|lên án hành vi sai trái","underscore|verb|nhấn mạnh thông điệp cốt lõi","disseminate|verb|lan tỏa tri thức rộng rãi","perpetuate|verb|duy trì định kiến sai lầm","elucidate|verb|giải thích vấn đề phức tạp"
    ]
};

const PHRASAL_IDIOMS_SEEDS = {
    pv_daily: [
        "wake up|phrasal verb|thức dậy sau giấc ngủ","get up|phrasal verb|ra khỏi giường buổi sáng","turn on|phrasal verb|bật thiết bị điện đèn","turn off|phrasal verb|tắt thiết bị điện đèn","put on|phrasal verb|mặc quần áo đội mũ",
        "take off|phrasal verb|cởi quần áo hoặc máy bay cất cánh","pick up|phrasal verb|đón ai đó hoặc nhặt đồ lên","drop off|phrasal verb|cho ai xuống xe giao hàng","tidy up|phrasal verb|dọn dẹp ngăn nắp","clean up|phrasal verb|lau dọn sạch sẽ",
        "throw away|phrasal verb|vứt bỏ rác đồ cũ","run out of|phrasal verb|hết cạn kiệt thứ gì đó","look after|phrasal verb|chăm sóc trông nom","grow up|phrasal verb|lớn lên trưởng thành","get along with|phrasal verb|hòa thuận với ai đó",
        "hang out|phrasal verb|đi chơi tụ tập bạn bè","eat out|phrasal verb|đi ăn ngoài nhà hàng","stay in|phrasal verb|ở nhà không ra ngoài","stay up|phrasal verb|thức khuya","sleep in|phrasal verb|ngủ nướng dậy muộn",
        "dress up|phrasal verb|ăn mặc trang trọng đẹp đẽ","try on|phrasal verb|mặc thử quần áo","pay back|phrasal verb|trả lại tiền đã vay","save up|phrasal verb|tiết kiệm tiền cho mục tiêu","give away|phrasal verb|tặng cho từ thiện",
        "look for|phrasal verb|tìm kiếm đồ vật bị mất","find out|phrasal verb|tìm ra phát hiện thông tin","check in|phrasal verb|làm thủ tục nhận phòng chuyến bay","check out|phrasal verb|trả phòng khách sạn","set off|phrasal verb|khởi hành bắt đầu chuyến đi",
        "get on|phrasal verb|lên xe buýt tàu hỏa","get off|phrasal verb|xuống xe buýt tàu hỏa","break down|phrasal verb|bị hỏng xe máy móc","slow down|phrasal verb|giảm tốc độ chậm lại","hurry up|phrasal verb|nhanh lên khẩn trương",
        "calm down|phrasal verb|bình tĩnh lại","cheer up|phrasal verb|vui lên phấn chấn lên","warm up|phrasal verb|khởi động làm ấm cơ thể","work out|phrasal verb|tập thể dục hoặc tìm ra cách giải quyết","cut down on|phrasal verb|cắt giảm tiêu thụ thứ gì"
    ],
    pv_work: [
        "carry out|phrasal verb|tiến hành thực hiện nghiên cứu dự án","take on|phrasal verb|đảm nhận trách nhiệm công việc mới","take over|phrasal verb|tiếp quản vị trí công ty","hand in|phrasal verb|nộp bài tập báo cáo","hand out|phrasal verb|phát tài liệu cho mọi người",
        "look up|phrasal verb|tra cứu từ điển thông tin","look into|phrasal verb|điều tra xem xét kỹ vấn đề","go over|phrasal verb|rà soát kiểm tra lại bài","read up on|phrasal verb|đọc nghiên cứu kỹ về chủ đề","brush up on|phrasal verb|ôn lại củng cố kỹ năng đã học",
        "keep up with|phrasal verb|theo kịp tiến độ xu hướng","fall behind|phrasal verb|tụt lại phía sau chậm tiến độ","catch up with|phrasal verb|đuổi kịp bạn bè công việc","drop out of|phrasal verb|bỏ học giữa chừng","sign up for|phrasal verb|đăng ký tham gia khóa học",
        "fill in|phrasal verb|điền thông tin vào biểu mẫu","write down|phrasal verb|ghi chép lại thông tin quan trọng","sum up|phrasal verb|tóm tắt lại nội dung chính","point out|phrasal verb|chỉ ra nhấn mạnh điều quan trọng","bring up|phrasal verb|đề cập tới một chủ đề thảo luận",
        "set up|phrasal verb|thành lập thiết lập doanh nghiệp hệ thống","draw up|phrasal verb|soạn thảo kế hoạch hợp đồng","put off|phrasal verb|trì hoãn dời lịch làm việc","call off|phrasal verb|hủy bỏ cuộc họp sự kiện","follow up|phrasal verb|theo dõi tiếp tục xử lý",
        "step down|phrasal verb|từ chức rời bỏ vị trí lãnh đạo","burn out|phrasal verb|kiệt sức vì làm việc quá tải","knuckle down|phrasal verb|bắt tay vào học tập làm việc nghiêm túc","sail through|phrasal verb|vượt qua kỳ thi một cách dễ dàng","narrow down|phrasal verb|thu hẹp phạm vi lựa chọn",
        "map out|phrasal verb|vạch ra kế hoạch chi tiết","team up with|phrasal verb|hợp tác phối hợp cùng ai","delegate to|phrasal verb|ủy thác giao việc cho cấp dưới","phase out|phrasal verb|loại bỏ dần theo từng giai đoạn","roll out|phrasal verb|triển khai ra mắt chính sách sản phẩm"
    ],
    pv_comm: [
        "speak up|phrasal verb|nói to lên hoặc mạnh dạn bày tỏ ý kiến","talk over|phrasal verb|thảo luận kỹ lưỡng trước khi quyết định","bring around|phrasal verb|thuyết phục ai đổi ý đồng tình","get across|phrasal verb|truyền đạt rõ ràng thông điệp","come across|phrasal verb|tạo ấn tượng hoặc tình cờ bắt gặp",
        "open up|phrasal verb|cởi mở chia sẻ cảm xúc thật","confide in|phrasal verb|tâm sự tin tưởng chia sẻ bí mật","let down|phrasal verb|làm ai đó thất vọng","stand up for|phrasal verb|đứng lên bảo vệ quyền lợi lẽ phải","back up|phrasal verb|ủng hộ hỗ trợ hoặc sao lưu dữ liệu",
        "agree with|phrasal verb|đồng ý với quan điểm của ai","disagree with|phrasal verb|không đồng tình với ý kiến","argue with|phrasal verb|tranh luận cãi vã với ai","make up with|phrasal verb|làm hòa sau khi cãi nhau","fall out with|phrasal verb|bất hòa cãi vã nghỉ chơi",
        "break up|phrasal verb|chia tay chấm dứt mối quan hệ","reach out to|phrasal verb|chủ động liên hệ giúp đỡ ai","get through to|phrasal verb|liên lạc được hoặc làm ai hiểu ra","cut off|phrasal verb|ngắt lời hoặc cắt đứt liên lạc","butt in|phrasal verb|xen ngang ngắt lời người khác",
        "dwell on|phrasal verb|suy nghĩ nói mãi về chuyện buồn","gloss over|phrasal verb|lờ đi che đậy khuyết điểm","spell out|phrasal verb|giải thích cặn kẽ từng chi tiết","touch on|phrasal verb|đề cập sơ qua một vấn đề","elaborate on|phrasal verb|giải thích mở rộng thêm chi tiết",
        "chime in|phrasal verb|góp lời tham gia cuộc trò chuyện","tone down|phrasal verb|giảm nhẹ giọng điệu gay gắt","call out|phrasal verb|lên tiếng phê phán hành vi sai","win over|phrasal verb|chinh phục được sự ủng hộ của ai","turn down|phrasal verb|từ chối lời đề nghị mời mọc"
    ],
    pv_solve: [
        "figure out|phrasal verb|tìm ra lời giải đáp hiểu ra vấn đề","sort out|phrasal verb|giải quyết sắp xếp ổn thỏa","deal with|phrasal verb|xử lý đối phó với khó khăn","cope with|phrasal verb|đương đầu vượt qua áp lực","iron out|phrasal verb|giải quyết nốt những vướng mắc nhỏ",
        "clear up|phrasal verb|làm sáng tỏ hiểu lầm","pinpoint|phrasal verb|xác định chính xác nguyên nhân","root out|phrasal verb|tìm diệt tận gốc vấn đề","stamp out|phrasal verb|dập tắt xóa bỏ tệ nạn","ward off|phrasal verb|ngăn ngừa đẩy lùi rủi ro bệnh tật",
        "rule out|phrasal verb|loại trừ khả năng phương án","factor in|phrasal verb|tính đến xem xét một yếu tố","weigh up|phrasal verb|cân nhắc kỹ mặt lợi và hại","think through|phrasal verb|suy nghĩ thấu đáo mọi khía cạnh","come up with|phrasal verb|nghĩ ra ý tưởng giải pháp mới",
        "fall back on|phrasal verb|phải dùng đến phương án dự phòng","make up for|phrasal verb|bù đắp cho thiếu sót thiệt hại","put up with|phrasal verb|chịu đựng chấp nhận điều khó chịu","face up to|phrasal verb|dũng cảm đối mặt với sự thật","get over|phrasal verb|vượt qua cú sốc bệnh tật",
        "bounce back|phrasal verb|hồi phục mạnh mẽ sau thất bại","pull through|phrasal verb|vượt qua giai đoạn nguy kịch khó khăn","tide over|phrasal verb|giúp vượt qua giai đoạn khó khăn tạm thời","bail out|phrasal verb|cứu trợ tài chính thoát khỏi khủng hoảng","bridge over|phrasal verb|khắc phục thu hẹp khoảng cách"
    ],
    pv_change: [
        "bring about|phrasal verb|mang lại gây ra sự thay đổi lớn","lead to|phrasal verb|dẫn đến kết quả hệ quả","result in|phrasal verb|gây ra dẫn tới kết cục","stem from|phrasal verb|bắt nguồn từ nguyên nhân","turn into|phrasal verb|biến đổi trở thành thứ khác",
        "shift toward|phrasal verb|chuyển dịch theo hướng mới","adapt to|phrasal verb|thích nghi với hoàn cảnh mới","die out|phrasal verb|tuyệt chủng biến mất hoàn toàn","wipe out|phrasal verb|xóa sổ quét sạch hoàn toàn","scale up|phrasal verb|mở rộng quy mô sản xuất hoạt động",
        "scale back|phrasal verb|thu hẹp cắt giảm quy mô","level off|phrasal verb|chững lại ổn định sau khi tăng giảm","shoot up|phrasal verb|tăng vọt nhanh chóng","dip down|phrasal verb|giảm nhẹ tạm thời","taper off|phrasal verb|giảm dần đều rồi ngừng hẳn",
        "pick up speed|phrasal verb|tăng tốc phát triển nhanh hơn","give way to|phrasal verb|nhường chỗ cho cái mới thay thế","break through|phrasal verb|đột phá vượt qua rào cản","catch on|phrasal verb|trở nên phổ biến thịnh hành","take off|phrasal verb|phát triển bùng nổ thành công nhanh",
        "wind down|phrasal verb|giảm dần hoạt động thư giãn nghỉ ngơi","phase in|phrasal verb|đưa vào áp dụng từng bước","branch out|phrasal verb|mở rộng sang lĩnh vực mới","build up|phrasal verb|tích lũy xây dựng dần dần","wear off|phrasal verb|mất dần tác dụng hiệu lực"
    ],
    id_success: [
        "go the extra mile|idiom|nỗ lực vượt bậc hơn mức mong đợi","burn the midnight oil|idiom|thức khuya học tập làm việc chăm chỉ","hit the nail on the head|idiom|nói trúng trọng tâm vấn đề","a blessing in disguise|idiom|trong cái rủi có cái may","break the mold|idiom|phá vỡ khuôn mẫu tạo đột phá mới",
        "leave no stone unturned|idiom|tìm mọi cách nỗ lực hết sức mình","practice makes perfect|idiom|có công mài sắt có ngày nên kim","rome wasn't built in a day|idiom|thành công lớn cần thời gian tích lũy","the sky is the limit|idiom|tiềm năng phát triển là vô hạn","cream of the crop|idiom|những người xuất sắc tinh túy nhất",
        "a quantum leap|idiom|một bước nhảy vọt vĩ đại","turning point|idiom|bước ngoặt thay đổi cục diện","game changer|idiom|nhân tố thay đổi hoàn toàn cuộc chơi","silver bullet|idiom|giải pháp thần kỳ cho vấn đề khó","acid test|idiom|thử thách cam go kiểm chứng giá trị",
        "against all odds|idiom|vượt qua mọi nghịch cảnh khó khăn","by leaps and bounds|idiom|tiến bộ vượt bậc nhanh chóng","in full swing|idiom|đang diễn ra sôi nổi đỉnh cao","on a roll|idiom|đang trên đà thắng lợi liên tiếp","smooth sailing|idiom|thuận buồm xuôi gió suôn sẻ",
        "second to none|idiom|không thua kém ai đứng hàng đầu","trailblazer|idiom|người tiên phong mở đường","stepping stone|idiom|bước đệm tiến tới mục tiêu lớn","milestone|idiom|cột mốc đánh dấu sự trưởng thành","piece of cake|idiom|việc dễ như ăn bánh"
    ],
    id_time: [
        "once in a blue moon|idiom|rất hiếm khi xảy ra","around the clock|idiom|suốt ngày đêm không ngừng nghỉ","in the nick of time|idiom|vừa kịp lúc vào phút chót","against the clock|idiom|chạy đua với thời gian","at the eleventh hour|idiom|vào phút chót sát hạn cuối",
        "behind the times|idiom|lỗi thời lạc hậu so với thời đại","ahead of the curve|idiom|đi trước đón đầu xu hướng","on the spur of the moment|idiom|bất chợt ngẫu hứng không chuẩn bị trước","in the long run|idiom|về lâu về dài trong tương lai","in the short term|idiom|trong ngắn hạn trước mắt",
        "for the time being|idiom|tạm thời trong lúc này","from time to time|idiom|thỉnh thoảng đôi khi","every now and then|idiom|thỉnh thoảng theo định kỳ","day in and day out|idiom|ngày này qua ngày khác liên tục","just around the corner|idiom|sắp sửa xảy ra rất gần rồi",
        "in a flash|idiom|trong chớp mắt rất nhanh","in the blink of an eye|idiom|trong nháy mắt thoáng chốc","at a snail's pace|idiom|chậm như rùa bò","time flies|idiom|thời gian trôi nhanh như tên bắn","better late than never|idiom|muộn còn hơn không bao giờ",
        "until the cows come home|idiom|rất lâu không biết bao giờ mới xong","golden opportunity|idiom|cơ hội vàng hiếm có","window of opportunity|idiom|khoảng thời gian thuận lợi để hành động","ticking time bomb|idiom|quả bom nổ chậm tiềm ẩn nguy cơ","race against time|idiom|cuộc chạy đua gấp rút với thời gian"
    ],
    id_mind: [
        "food for thought|idiom|điều đáng để suy ngẫm sâu sắc","piece of mind|idiom|sự thanh thản bình yên trong tâm trí","weight off one's shoulders|idiom|trút bỏ được gánh nặng lo âu","change of heart|idiom|sự thay đổi quan điểm quyết định","in two minds|idiom|phân vân lưỡng lự chưa quyết định",
        "on the fence|idiom|đứng giữa trung lập chưa chọn bên nào","gut feeling|idiom|linh cảm trực giác mách bảo","sixth sense|idiom|giác quan thứ sáu nhạy bén","open-minded|idiom|cởi mở sẵn sàng tiếp thu cái mới","broaden one's horizons|idiom|mở mang tầm nhìn hiểu biết",
        "cold feet|idiom|chùn bước lo lắng trước việc lớn","butterflies in one's stomach|idiom|cảm giác hồi hộp bồn chồn","last straw|idiom|giọt nước làm tràn ly","every cloud has a silver lining|idiom|trong cái khó ló cái khôn luôn có hy vọng","take with a pinch of salt|idiom|nghe có chọn lọc không tin hoàn toàn",
        "see eye to eye|idiom|đồng quan điểm nhất trí với nhau","common ground|idiom|điểm chung tiếng nói chung","give and take|idiom|sự nhượng bộ qua lại đôi bên","devil's advocate|idiom|người đóng vai phản biện để kiểm tra lập luận","elephant in the room|idiom|vấn đề lớn ai cũng biết nhưng né tránh",
        "tip of the iceberg|idiom|phần nổi của tảng băng chìm","grey area|idiom|vùng xám ranh giới không rõ ràng","by and large|idiom|nhìn chung xét về tổng thể","when all is said and done|idiom|sau cùng khi mọi việc ngã ngũ","crystal clear|idiom|rõ ràng minh bạch như pha lê"
    ],
    id_money: [
        "make ends meet|idiom|kiếm đủ tiền trang trải cuộc sống","break the bank|idiom|tiêu tốn quá nhiều tiền bạc","cost an arm and a leg|idiom|đắt cắt cổ tốn kém vô cùng","tighten one's belt|idiom|thắt lưng buộc bụng tiết kiệm chi tiêu","save for a rainy day|idiom|tiết kiệm phòng khi hoạn nạn khó khăn",
        "nest egg|idiom|khoản tiền tích lũy cho tương lai","in the red|idiom|trong tình trạng thua lỗ mắc nợ","in the black|idiom|kinh doanh có lãi dư dả tài chính","bottom line|idiom|lợi nhuận ròng hoặc điểm mấu chốt","level playing field|idiom|sân chơi bình đẳng công bằng cho mọi bên",
        "win-win situation|idiom|tình huống đôi bên cùng có lợi","zero-sum game|idiom|trò chơi tổng bằng không người được kẻ mất","bang for one's buck|idiom|xứng đáng với đồng tiền bát gạo bỏ ra","white elephant|idiom|dự án tốn kém nhưng vô dụng kém hiệu quả","cash cow|idiom|mảng kinh doanh hái ra tiền ổn định",
        "red tape|idiom|thủ tục hành chính rườm rà quan liêu","by the book|idiom|làm đúng theo quy định luật lệ","above board|idiom|minh bạch công khai hợp pháp","under the table|idiom|giao dịch ngầm bất hợp pháp","cut corners|idiom|làm tắt cắt xén để tiết kiệm chi phí",
        "think outside the box|idiom|tư duy sáng tạo đột phá khỏi lối mòn","get the ball rolling|idiom|bắt đầu khởi động dự án công việc","call the shots|idiom|nắm quyền quyết định điều hành","on a shoestring|idiom|với nguồn ngân sách vô cùng eo hẹp","rags to riches|idiom|từ hai bàn tay trắng vươn lên giàu có"
    ],
    id_health: [
        "fit as a fiddle|idiom|khỏe mạnh dẻo dai sung sức","clean bill of health|idiom|giấy chứng nhận sức khỏe hoàn toàn bình thường","in the pink|idiom|trong tình trạng sức khỏe rất tốt","on the mend|idiom|đang trên đà hồi phục sức khỏe","back on one's feet|idiom|khỏe lại bình phục sau ốm đau khó khăn",
        "new lease of life|idiom|sức sống mới tinh thần phấn chấn mới","picture of health|idiom|hình mẫu của sự khỏe mạnh tràn đầy sức sống","alive and kicking|idiom|vẫn khỏe mạnh năng động tràn đầy năng lượng","full of beans|idiom|tràn đầy năng lượng nhiệt huyết","fresh as a daisy|idiom|tươi tỉnh tràn đầy sức sống sau giấc ngủ",
        "under the weather|idiom|cảm thấy hơi mệt mỏi khó ở trong người","out of shape|idiom|xuống sức kém dẻo dai do ít vận động","worn out|idiom|mệt lử kiệt sức sau ngày dài","recharge one's batteries|idiom|nghỉ ngơi nạp lại năng lượng","an apple a day keeps the doctor away|idiom|ăn uống lành mạnh giúp phòng ngừa bệnh tật",
        "prevention is better than cure|idiom|phòng bệnh hơn chữa bệnh","laughter is the best medicine|idiom|tiếng cười là liều thuốc bổ tốt nhất","early to bed and early to rise|idiom|ngủ sớm dậy sớm giúp khỏe mạnh minh mẫn","no pain no gain|idiom|có nỗ lực rèn luyện mới đạt thành quả","second wind|idiom|luồng sinh lực mới trỗi dậy khi đang mệt"
    ]
};

// =========================================================================
// 1B. ACCURATE OXFORD/CAMBRIDGE IPA TRANSCRIPTION ENGINE
// =========================================================================
const IPA_LEXICON = {
    // Function words, articles, prepositions & pronouns
    "a": "ə", "an": "æn", "the": "ðə", "to": "tuː", "of": "ɒv", "in": "ɪn", "on": "ɒn",
    "at": "æt", "by": "baɪ", "for": "fɔː", "with": "wɪð", "from": "frɒm", "into": "ˈɪn.tuː",
    "onto": "ˈɒn.tuː", "upon": "əˈpɒn", "out": "aʊt", "up": "ʌp", "down": "daʊn", "off": "ɒf",
    "over": "ˈəʊ.və", "under": "ˈʌn.də", "through": "θruː", "across": "əˈkrɒs", "around": "əˈraʊnd",
    "about": "əˈbaʊt", "against": "əˈɡenst", "between": "bɪˈtwiːn", "among": "əˈmʌŋ",
    "without": "wɪðˈaʊt", "within": "wɪðˈɪn", "and": "ænd", "or": "ɔː", "but": "bʌt",
    "as": "æz", "is": "ɪz", "are": "ɑː", "was": "wɒz", "were": "wɜː", "be": "biː",
    "been": "biːn", "being": "ˈbiː.ɪŋ", "have": "hæv", "has": "hæz", "had": "hæd",
    "do": "duː", "does": "dʌz", "did": "dɪd", "can": "kæn", "could": "kʊd", "will": "wɪl",
    "would": "wʊd", "shall": "ʃæl", "should": "ʃʊd", "may": "meɪ", "might": "maɪt", "must": "mʌst",
    "one": "wʌn", "ones": "wʌnz", "one's": "wʌnz", "someone": "ˈsʌm.wʌn", "someone's": "ˈsʌm.wʌnz",
    "something": "ˈsʌm.θɪŋ", "oneself": "wʌnˈself", "it": "ɪt", "its": "ɪts", "they": "ðeɪ",
    "their": "ðeə", "them": "ðem", "we": "wiː", "our": "aʊə", "you": "juː", "your": "jɔː",
    "he": "hiː", "his": "hɪz", "she": "ʃiː", "her": "hɜː", "all": "ɔːl", "no": "nəʊ", "not": "nɒt",
    "more": "mɔː", "most": "məʊst", "less": "les", "least": "liːst", "new": "njuː", "old": "əʊld",
    "good": "ɡʊd", "bad": "bæd", "high": "haɪ", "low": "ləʊ", "long": "lɒŋ", "short": "ʃɔːt",
    "big": "bɪɡ", "small": "smɔːl", "hard": "hɑːd", "soft": "sɒft", "hot": "hɒt", "cold": "kəʊld",

    // High-frequency Academic IELTS 7.0+ & Core Vocabulary (Oxford UK IPA)
    "exacerbate": "ɪɡˈzæs.ə.beɪt", "ameliorate": "əˈmiː.li.ə.reɪt", "substantiate": "səbˈstæn.ʃi.eɪt",
    "corroborate": "kəˈrɒb.ə.reɪt", "elucidate": "ɪˈluː.sɪ.deɪt", "scrutinize": "ˈskruː.tɪ.naɪz",
    "proliferate": "prəˈlɪf.ə.reɪt", "mitigate": "ˈmɪt.ɪ.ɡeɪt", "alleviate": "əˈliː.vi.eɪt",
    "underscore": "ˌʌn.dəˈskɔː", "exemplify": "ɪɡˈzem.plɪ.faɪ", "constitute": "ˈkɒn.stɪ.tjuːt",
    "encompass": "ɪnˈkʌm.pəs", "engender": "ɪnˈdʒen.də", "instigate": "ˈɪn.stɪ.ɡeɪt",
    "thwart": "θwɔːt", "undermine": "ˌʌn.dəˈmaɪn", "jeopardize": "ˈdʒep.ə.daɪz",
    "circumvent": "ˌsɜː.kəmˈvent", "eradicate": "ɪˈræd.ɪ.keɪt", "rectify": "ˈrek.tɪ.faɪ",
    "expedite": "ˈek.spə.daɪt", "propel": "prəˈpel", "harmonize": "ˈhɑː.mə.naɪz",
    "reconcile": "ˈrek.ən.saɪl", "juxtapose": "ˌdʒʌk.stəˈpəʊz", "extrapolate": "ɪkˈstræp.ə.leɪt",
    "postulate": "ˈpɒs.tʃə.leɪt", "refute": "rɪˈfjuːt", "rebut": "rɪˈbʌt",
    "concur": "kənˈkɜː", "advocate": "ˈæd.və.keɪt", "denounce": "dɪˈnaʊns",
    "condone": "kənˈdəʊn", "perpetuate": "pəˈpetʃ.u.eɪt", "curtail": "kɜːˈteɪl",
    "dwindle": "ˈdwɪn.dəl", "plummet": "ˈplʌm.ɪt", "soar": "sɔː",
    "stagnate": "stæɡˈneɪt", "supersede": "ˌsuː.pəˈsiːd", "augment": "ɔːɡˈment",
    "diminish": "dɪˈmɪn.ɪʃ", "distort": "dɪˈstɔːt", "manipulate": "məˈnɪp.jə.leɪt",
    "emulate": "ˈem.jə.leɪt", "assimilate": "əˈsɪm.ɪ.leɪt", "disseminate": "dɪˈsem.ɪ.neɪt",
    "epitomize": "ɪˈpɪt.ə.maɪz", "culminate": "ˈkʌl.mɪ.neɪt", "ubiquitous": "juːˈbɪk.wɪ.təs",
    "unprecedented": "ʌnˈpres.ɪ.den.tɪd", "detrimental": "ˌdet.rɪˈmen.təl", "deleterious": "ˌdel.ɪˈtɪə.ri.əs",
    "pernicious": "pəˈnɪʃ.əs", "paramount": "ˈpær.ə.maʊnt", "imperative": "ɪmˈper.ə.tɪv",
    "pivotal": "ˈpɪv.ə.təl", "indispensable": "ˌɪn.dɪˈspen.sə.bəl", "integral": "ˈɪn.tɪ.ɡrəl",
    "prevalent": "ˈprev.əl.ənt", "pervasive": "pəˈveɪ.sɪv", "inevitable": "ɪnˈev.ɪ.tə.bəl",
    "imminent": "ˈɪm.ɪ.nənt", "feasible": "ˈfiː.zə.bəl", "viable": "ˈvaɪ.ə.bəl",
    "plausible": "ˈplɔː.zə.bəl", "credible": "ˈkred.ə.bəl", "compelling": "kəmˈpel.ɪŋ",
    "profound": "prəˈfaʊnd", "substantial": "səbˈstæn.ʃəl", "negligible": "ˈneɡ.lɪ.dʒə.bəl",
    "marginal": "ˈmɑː.dʒɪ.nəl", "adverse": "ˈæd.vɜːs", "benign": "bɪˈnaɪn",
    "conducive": "kənˈdjuː.sɪv", "lucrative": "ˈluː.krə.tɪv", "stringent": "ˈstrɪn.dʒənt",
    "rigorous": "ˈrɪɡ.ər.əs", "lenient": "ˈliː.ni.ənt", "ambiguous": "æmˈbɪɡ.ju.əs",
    "explicit": "ɪkˈsplɪs.ɪt", "implicit": "ɪmˈplɪs.ɪt", "inherent": "ɪnˈher.ənt",
    "intrinsic": "ɪnˈtrɪn.zɪk", "tangible": "ˈtæn.dʒə.bəl", "intangible": "ɪnˈtæn.dʒə.bəl",
    "elusive": "ɪˈluː.sɪv", "transient": "ˈtræn.zi.ənt", "perpetual": "pəˈpetʃ.u.əl",
    "obsolete": "ˈɒb.sə.liːt", "archaic": "ɑːˈkeɪ.ɪk", "pragmatic": "præɡˈmæt.ɪk",
    "contentious": "kənˈten.ʃəs", "unanimous": "juːˈnæn.ɪ.məs", "skeptical": "ˈskep.tɪ.kəl",
    "impartial": "ɪmˈpɑː.ʃəl", "arbitrary": "ˈɑː.bɪ.trər.i", "meticulous": "məˈtɪk.jə.ləs",
    "resilient": "rɪˈzɪl.i.ənt",

    // Environment, Science, Tech, Society, Economy, Law, Culture, Health, Education
    "environment": "ɪnˈvaɪ.rən.mənt", "environmental": "ɪnˌvaɪ.rənˈmen.təl", "climate": "ˈklaɪ.mət",
    "change": "tʃeɪndʒ", "emission": "ɪˈmɪʃ.ən", "emissions": "ɪˈmɪʃ.ənz", "carbon": "ˈkɑː.bən",
    "footprint": "ˈfʊt.prɪnt", "biodiversity": "ˌbaɪ.əʊ.daɪˈvɜː.sə.ti", "ecosystem": "ˈiː.kəʊˌsɪs.təm",
    "ecosystems": "ˈiː.kəʊˌsɪs.təmz", "sustainable": "səˈsteɪ.nə.bəl", "sustainability": "səˌsteɪ.nəˈbɪl.ə.ti",
    "renewable": "rɪˈnjuː.ə.bəl", "fossil": "ˈfɒs.əl", "fuel": "ˈfjuː.əl", "fuels": "ˈfjuː.əlz",
    "deforestation": "diːˌfɒr.ɪˈsteɪ.ʃən", "reforestation": "ˌriː.fɒr.ɪˈsteɪ.ʃən", "afforestation": "əˌfɒr.ɪˈsteɪ.ʃən",
    "desertification": "dɪˌzɜː.tɪ.fɪˈkeɪ.ʃən", "pollution": "pəˈluː.ʃən", "pollutant": "pəˈluː.tənt",
    "contamination": "kənˌtæm.ɪˈneɪ.ʃən", "extinction": "ɪkˈstɪŋk.ʃən", "endangered": "ɪnˈdeɪn.dʒəd",
    "species": "ˈspiː.ʃiːz", "habitat": "ˈhæb.ɪ.tæt", "habitats": "ˈhæb.ɪ.tæts",
    "conservation": "ˌkɒn.səˈveɪ.ʃən", "preserve": "prɪˈzɜːv", "preservation": "ˌprez.əˈveɪ.ʃən",
    "drought": "draʊt", "famine": "ˈfæm.ɪn", "earthquake": "ˈɜːθ.kweɪk", "tsunami": "tsuːˈnɑː.mi",
    "volcano": "vɒlˈkeɪ.nəʊ", "glacier": "ˈɡlæs.i.ə", "erosion": "ɪˈrəʊ.ʒən",
    "agriculture": "ˈæɡ.rɪ.kʌl.tʃə", "irrigation": "ˌɪr.ɪˈɡeɪ.ʃən", "pesticide": "ˈpes.tɪ.saɪd",
    "fertilizer": "ˈfɜː.tɪ.laɪ.zə", "biodegradable": "ˌbaɪ.əʊ.dɪˈɡreɪ.də.bəl", "toxic": "ˈtɒk.sɪk",
    "sewage": "ˈsuː.ɪdʒ", "purify": "ˈpjʊə.rɪ.faɪ", "precipitation": "prɪˌsɪp.ɪˈteɪ.ʃən",
    "evaporation": "ɪˌvæp.əˈreɪ.ʃən", "condensation": "ˌkɒn.denˈseɪ.ʃən", "aquifer": "ˈæk.wɪ.fə",
    "estuary": "ˈes.tʃu.ə.ri", "permafrost": "ˈpɜː.mə.frɒst", "anthropogenic": "ˌæn.θrə.pəˈdʒen.ɪk",
    "microplastics": "ˈmaɪ.krəʊˌplæs.tɪks", "effluent": "ˈef.lu.ənt", "desalination": "ˌdiː.sæl.ɪˈneɪ.ʃən",
    "geothermal": "ˌdʒiː.əʊˈθɜː.məl", "hydroelectric": "ˌhaɪ.drəʊ.ɪˈlek.trɪk", "biomass": "ˈbaɪ.əʊ.mæs",
    "biofuel": "ˈbaɪ.əʊˌfjuː.əl", "ecological": "ˌiː.kəˈlɒdʒ.ɪ.kəl", "symbiosis": "ˌsɪm.baɪˈəʊ.sɪs",
    "fauna": "ˈfɔː.nə", "flora": "ˈflɔː.rə", "indigenous": "ɪnˈdɪdʒ.ɪ.nəs", "invasive": "ɪnˈveɪ.sɪv",
    "poaching": "ˈpəʊ.tʃɪŋ", "depletion": "dɪˈpliː.ʃən", "exhaustion": "ɪɡˈzɔːs.tʃən",
    "stewardship": "ˈstjuː.əd.ʃɪp", "irreversible": "ˌɪr.ɪˈvɜː.sə.bəl", "catastrophic": "ˌkæt.əˈstrɒf.ɪk",
    "calamity": "kəˈlæm.ə.ti", "inundation": "ˌɪn.ʌnˈdeɪ.ʃən", "topography": "təˈpɒɡ.rə.fi",
    "watershed": "ˈwɔː.tə.ʃed", "sedimentation": "ˌsed.ɪ.menˈteɪ.ʃən", "salinity": "səˈlɪn.ə.ti",
    "atmosphere": "ˈæt.məs.fɪə", "greenhouse": "ˈɡriːn.haʊs",
    "petroleum": "pəˈtrəʊ.li.əm", "ozone": "ˈəʊ.zəʊn", "radiation": "ˌreɪ.diˈeɪ.ʃən",
    "recycle": "ˌriːˈsaɪ.kəl", "recycling": "ˌriːˈsaɪ.kəl.ɪŋ", "landfill": "ˈlænd.fɪl",
    "chemical": "ˈkem.ɪ.kəl", "organic": "ɔːˈɡæn.ɪk", "cultivate": "ˈkʌl.tɪ.veɪt",
    "harvest": "ˈhɑː.vɪst", "disaster": "dɪˈzɑː.stə", "landslide": "ˈlænd.slaɪd",
    "coastal": "ˈkəʊ.stəl", "marine": "məˈriːn", "coral": "ˈkɒr.əl", "reef": "riːf",
    "resource": "rɪˈzɔːs", "resources": "rɪˈzɔː.sɪz", "shortage": "ˈʃɔː.tɪdʒ",
    "scarcity": "ˈskeə.sə.ti", "consume": "kənˈsjuːm", "consumption": "kənˈsʌmp.ʃən",
    "conserve": "kənˈsɜːv", "reduce": "rɪˈdjuːs", "reuse": "ˌriːˈjuːz",
    "alternative": "ɒlˈtɜː.nə.tɪv", "efficient": "ɪˈfɪʃ.ənt", "insulation": "ˌɪn.sjəˈleɪ.ʃən",
    "fertility": "fəˈtɪl.ə.ti", "livestock": "ˈlaɪv.stɒk", "timber": "ˈtɪm.bə",
    "canopy": "ˈkæn.ə.pi", "tropical": "ˈtrɒp.ɪ.kəl", "temperate": "ˈtem.pər.ət",
    "polar": "ˈpəʊ.lə", "arid": "ˈær.ɪd", "humid": "ˈhjuː.mɪd",

    "education": "ˌedʒ.ʊˈkeɪ.ʃən", "educational": "ˌedʒ.ʊˈkeɪ.ʃən.əl", "curriculum": "kəˈrɪk.jə.ləm",
    "syllabus": "ˈsɪl.ə.bəs", "academic": "ˌæk.əˈdem.ɪk", "qualification": "ˌkwɒl.ɪ.fɪˈkeɪ.ʃən",
    "literacy": "ˈlɪt.ər.ə.si", "illiteracy": "ɪˈlɪt.ər.ə.si", "numeracy": "ˈnjuː.mə.rə.si",
    "compulsory": "kəmˈpʌl.sər.i", "optional": "ˈɒp.ʃən.əl", "vocational": "vəʊˈkeɪ.ʃən.əl",
    "tertiary": "ˈtɜː.ʃər.i", "undergraduate": "ˌʌn.dəˈɡrædʒ.u.ət", "postgraduate": "ˌpəʊstˈɡrædʒ.u.ət",
    "tuition": "tjuːˈɪʃ.ən", "scholarship": "ˈskɒl.ə.ʃɪp", "campus": "ˈkæm.pəs",
    "faculty": "ˈfæk.əl.ti", "department": "dɪˈpɑːt.mənt", "lecture": "ˈlek.tʃə",
    "lecturer": "ˈlek.tʃər.ə", "professor": "prəˈfes.ə", "tutor": "ˈtjuː.tə",
    "seminar": "ˈsem.ɪ.nɑː", "workshop": "ˈwɜːk.ʃɒp", "dissertation": "ˌdɪs.əˈteɪ.ʃən",
    "thesis": "ˈθiː.sɪs", "plagiarism": "ˈpleɪ.dʒər.ɪ.zəm", "citation": "saɪˈteɪ.ʃən",
    "bibliography": "ˌbɪb.liˈɒɡ.rə.fi", "assessment": "əˈses.mənt", "evaluation": "ɪˌvæl.juˈeɪ.ʃən",
    "truancy": "ˈtruː.ən.si", "discipline": "ˈdɪs.ə.plɪn", "extracurricular": "ˌek.strə.kəˈrɪk.jə.lə",
    "creativity": "ˌkriː.eɪˈtɪv.ə.ti", "imagination": "ɪˌmædʒ.ɪˈneɪ.ʃən", "curiosity": "ˌkjʊə.riˈɒs.ə.ti",
    "motivation": "ˌməʊ.tɪˈveɪ.ʃən", "encouragement": "ɪnˈkʌr.ɪdʒ.mənt", "mentor": "ˈmen.tɔː",
    "peer": "pɪə", "bullying": "ˈbʊl.i.ɪŋ", "aptitude": "ˈæp.tɪ.tjuːd",
    "intelligence": "ɪnˈtel.ɪ.dʒəns", "knowledge": "ˈnɒl.ɪdʒ", "wisdom": "ˈwɪz.dəm",
    "comprehension": "ˌkɒm.prɪˈhen.ʃən", "fluency": "ˈfluː.ən.si", "proficiency": "prəˈfɪʃ.ən.si",
    "bilingual": "ˌbaɪˈlɪŋ.ɡwəl", "multilingual": "ˌmʌl.tiˈlɪŋ.ɡwəl", "tongue": "tʌŋ",
    "apprenticeship": "əˈpren.tɪs.ʃɪp", "internship": "ˈɪn.tɜːn.ʃɪp", "employability": "ɪmˌplɔɪ.əˈbɪl.ə.ti",
    "alumni": "əˈlʌm.naɪ", "institution": "ˌɪn.stɪˈtjuː.ʃən", "academy": "əˈkæd.ə.mi",
    "interactive": "ˌɪn.tərˈæk.tɪv", "accessible": "əkˈses.ə.bəl", "flexible": "ˈflek.sə.bəl",
    "educate": "ˈedʒ.u.keɪt", "instruct": "ɪnˈstrʌkt", "demonstrate": "ˈdem.ən.streɪt",
    "illustrate": "ˈɪl.ə.streɪt", "analyze": "ˈæn.əl.aɪz", "interpret": "ɪnˈtɜː.prɪt",
    "summarize": "ˈsʌm.ər.aɪz", "concentrate": "ˈkɒn.sən.treɪt", "memorize": "ˈmem.ə.raɪz",
    "recall": "rɪˈkɔːl", "achieve": "əˈtʃiːv", "achievement": "əˈtʃiːv.mənt",
    "graduate": "ˈɡrædʒ.u.eɪt", "graduation": "ˌɡrædʒ.uˈeɪ.ʃən",

    "technology": "tekˈnɒl.ə.dʒi", "technological": "ˌtek.nəˈlɒdʒ.ɪ.kəl", "innovation": "ˌɪn.əˈveɪ.ʃən",
    "advancement": "ədˈvɑːns.mənt", "breakthrough": "ˈbreɪk.θruː", "device": "dɪˈvaɪs",
    "gadget": "ˈɡædʒ.ɪt", "appliance": "əˈplaɪ.əns", "machinery": "məˈʃiː.nər.i",
    "equipment": "ɪˈkwɪp.mənt", "automation": "ˌɔː.təˈmeɪ.ʃən", "robotics": "rəʊˈbɒt.ɪks",
    "artificial": "ˌɑː.tɪˈfɪʃ.əl", "algorithm": "ˈæl.ɡə.rɪ.ðəm", "software": "ˈsɒft.weə",
    "hardware": "ˈhɑːd.weə", "application": "ˌæp.lɪˈkeɪ.ʃən", "database": "ˈdeɪ.tə.beɪs",
    "network": "ˈnet.wɜːk", "internet": "ˈɪn.tə.net", "wireless": "ˈwaɪə.ləs",
    "broadband": "ˈbrɔːd.bænd", "cybersecurity": "ˌsaɪ.bə.sɪˈkjʊə.rə.ti", "privacy": "ˈprɪv.ə.si",
    "hacker": "ˈhæk.ə", "virus": "ˈvaɪə.rəs", "malware": "ˈmæl.weə",
    "password": "ˈpɑːs.wɜːd", "encryption": "ɪnˈkrɪp.ʃən", "digital": "ˈdɪdʒ.ɪ.təl",
    "electronic": "ˌel.ekˈtrɒn.ɪk", "virtual": "ˈvɜː.tʃu.əl", "reality": "riˈæl.ə.ti",
    "simulation": "ˌsɪm.jəˈleɪ.ʃən", "interface": "ˈɪn.tə.feɪs", "upgrade": "ʌpˈɡreɪd",
    "download": "ˌdaʊnˈləʊd", "upload": "ʌpˈləʊd", "browse": "braʊz",
    "engine": "ˈen.dʒɪn", "social": "ˈsəʊ.ʃəl", "media": "ˈmiː.di.ə",
    "platform": "ˈplæt.fɔːm", "connectivity": "ˌkɒn.ekˈtɪv.ə.ti", "telecommunication": "ˌtel.ɪ.kəˌmjuː.nɪˈkeɪ.ʃən",
    "satellite": "ˈsæt.əl.aɪt", "broadcast": "ˈbrɔːd.kɑːst", "transmit": "trænzˈmɪt",
    "signal": "ˈsɪɡ.nəl", "battery": "ˈbæt.ər.i", "rechargeable": "ˌriːˈtʃɑː.dʒə.bəl",
    "portable": "ˈpɔː.tə.bəl", "compact": "kəmˈpækt", "durable": "ˈdjʊə.rə.bəl",
    "reliable": "rɪˈlaɪ.ə.bəl", "malfunction": "ˌmælˈfʌŋk.ʃən", "maintenance": "ˈmeɪn.tən.əns",
    "manufacture": "ˌmæn.jəˈfæk.tʃə", "prototype": "ˈprəʊ.tə.taɪp", "patent": "ˈpeɪ.tənt",
    "copyright": "ˈkɒp.i.raɪt", "invent": "ɪnˈvent", "inventor": "ɪnˈven.tə",
    "discover": "dɪˈskʌv.ə", "discovery": "dɪˈskʌv.ər.i", "experiment": "ɪkˈsper.ɪ.mənt",
    "laboratory": "ləˈbɒr.ə.tər.i", "technician": "tekˈnɪʃ.ən", "addiction": "əˈdɪk.ʃən",
    "misinformation": "ˌmɪs.ɪn.fəˈmeɪ.ʃən", "commerce": "ˈkɒm.ɜːs", "biometrics": "ˌbaɪ.əʊˈmet.rɪks",
    "nanotechnology": "ˌnæn.əʊ.tekˈnɒl.ə.dʒi", "biotechnology": "ˌbaɪ.əʊ.tekˈnɒl.ə.dʒi",
    "semiconductor": "ˌsem.i.kənˈdʌk.tə", "quantum": "ˈkwɒn.təm", "neural": "ˈnjʊə.rəl",
    "machine": "məˈʃiːn", "learning": "ˈlɜː.nɪŋ", "surveillance": "səˈveɪ.ləns",
    "anonymity": "ˌæn.əˈnɪm.ə.ti", "authenticity": "ˌɔː.θenˈtɪs.ə.ti", "vulnerability": "ˌvʌl.nər.əˈbɪl.ə.ti",
    "breach": "briːtʃ", "phishing": "ˈfɪʃ.ɪŋ", "disinformation": "ˌdɪs.ɪn.fəˈmeɪ.ʃən",
    "neutrality": "njuːˈtræl.ə.ti", "bandwidth": "ˈbænd.wɪdθ", "latency": "ˈleɪ.tən.si",
    "scalability": "ˌskeɪ.ləˈbɪl.ə.ti", "interoperability": "ˌɪn.tərˌɒp.ər.əˈbɪl.ə.ti",
    "obsolescence": "ˌɒb.səˈles.əns", "digitization": "ˌdɪdʒ.ɪ.taɪˈzeɪ.ʃən",
    "virtualization": "ˌvɜː.tʃu.ə.laɪˈzeɪ.ʃən", "augmented": "ɔːɡˈmen.tɪd", "immersive": "ɪˈmɜː.sɪv",
    "autonomous": "ɔːˈtɒn.ə.məs", "unmanned": "ʌnˈmænd", "proprietary": "prəˈpraɪ.ə.tər.i",
    "deregulation": "ˌdiː.reɡ.jəˈleɪ.ʃən", "disruptive": "dɪsˈrʌp.tɪv", "transformative": "trænsˈfɔː.mə.tɪv",
    "technocracy": "tekˈnɒk.rə.si", "cybernetics": "ˌsaɪ.bəˈnet.ɪks", "singularity": "ˌsɪŋ.ɡjəˈlær.ə.ti",
    "paradigm": "ˈpær.ə.daɪm", "shift": "ʃɪft",

    "society": "səˈsaɪ.ə.ti", "community": "kəˈmjuː.nə.ti", "population": "ˌpɒp.jəˈleɪ.ʃən",
    "citizen": "ˈsɪt.ɪ.zən", "resident": "ˈrez.ɪ.dənt", "inhabitant": "ɪnˈhæb.ɪ.tənt",
    "urban": "ˈɜː.bən", "rural": "ˈrʊə.rəl", "urbanization": "ˌɜː.bən.aɪˈzeɪ.ʃən",
    "suburb": "ˈsʌb.ɜːb", "metropolis": "məˈtrɒp.əl.ɪs", "infrastructure": "ˈɪn.frəˌstrʌk.tʃə",
    "housing": "ˈhaʊ.zɪŋ", "accommodation": "əˌkɒm.əˈdeɪ.ʃən", "homelessness": "ˈhəʊm.ləs.nəs",
    "poverty": "ˈpɒv.ə.ti", "wealth": "welθ", "affluent": "ˈæf.lu.ənt",
    "inequality": "ˌɪn.ɪˈkwɒl.ə.ti", "equality": "iˈkwɒl.ə.ti", "discrimination": "dɪˌskrɪm.ɪˈneɪ.ʃən",
    "prejudice": "ˈpredʒ.ʊ.dɪs", "stereotype": "ˈster.i.ə.taɪp", "diversity": "daɪˈvɜː.sə.ti",
    "multicultural": "ˌmʌl.tiˈkʌl.tʃər.əl", "integration": "ˌɪn.tɪˈɡreɪ.ʃən", "immigration": "ˌɪm.ɪˈɡreɪ.ʃən",
    "immigrant": "ˈɪm.ɪ.ɡrənt", "migration": "maɪˈɡreɪ.ʃən", "refugee": "ˌref.juˈdʒiː",
    "generation": "ˌdʒen.əˈreɪ.ʃən", "nuclear": "ˈnjuː.klɪə", "extended": "ɪkˈsten.dɪd",
    "childcare": "ˈtʃaɪld.keə", "elderly": "ˈel.dəl.i", "aging": "ˈeɪ.dʒɪŋ",
    "expectancy": "ɪkˈspek.tən.si", "mortality": "mɔːˈtæl.ə.ti", "demographic": "ˌdem.əˈɡræf.ɪk",
    "charity": "ˈtʃær.ə.ti", "volunteer": "ˌvɒl.ənˈtɪə", "donation": "dəʊˈneɪ.ʃən",
    "welfare": "ˈwel.feə", "security": "sɪˈkjʊə.rə.ti", "pension": "ˈpen.ʃən",
    "retirement": "rɪˈtaɪə.mənt", "consumerism": "kənˈsjuː.mər.ɪ.zəm", "materialism": "məˈtɪə.ri.əl.ɪ.zəm",
    "behavior": "bɪˈheɪ.vjə", "attitude": "ˈæt.ɪ.tjuːd", "value": "ˈvæl.juː",
    "norm": "nɔːm", "custom": "ˈkʌs.təm", "tradition": "trəˈdɪʃ.ən",
    "modernization": "ˌmɒd.ən.aɪˈzeɪ.ʃən", "globalization": "ˌɡləʊ.bəl.aɪˈzeɪ.ʃən", "isolation": "ˌaɪ.səˈleɪ.ʃən",
    "loneliness": "ˈləʊn.li.nəs", "alienation": "ˌeɪ.li.əˈneɪ.ʃən", "cooperation": "kəʊˌɒp.ərˈeɪ.ʃən",
    "solidarity": "ˌsɒl.ɪˈdær.ə.ti", "conflict": "ˈkɒn.flɪkt", "compromise": "ˈkɒm.prə.maɪz",
    "tolerance": "ˈtɒl.ər.əns", "empathy": "ˈem.pə.θi", "compassion": "kəmˈpæʃ.ən",
    "generosity": "ˌdʒen.əˈrɒs.ə.ti", "responsibility": "rɪˌspɒn.sɪˈbɪl.ə.ti", "congestion": "kənˈdʒes.tʃən",
    "sanitation": "ˌsæn.ɪˈteɪ.ʃən", "amenity": "əˈmiː.nə.ti", "recreation": "ˌrek.riˈeɪ.ʃən",
    "disparity": "dɪˈspær.ə.ti", "stratification": "ˌstræt.ɪ.fɪˈkeɪ.ʃən", "marginalization": "ˌmɑː.dʒɪ.nəl.aɪˈzeɪ.ʃən",
    "gentrification": "ˌdʒen.trɪ.fɪˈkeɪ.ʃən", "sprawl": "sprɔːl", "megacity": "ˈmeɡ.əˌsɪt.i",
    "conurbation": "ˌkɒn.ɜːˈbeɪ.ʃən", "cohesion": "kəʊˈhiː.ʒən", "ostracism": "ˈɒs.trə.sɪ.zəm",
    "polarization": "ˌpəʊ.lə.raɪˈzeɪ.ʃən", "consensus": "kənˈsen.səs", "egalitarian": "ɪˌɡæl.ɪˈteə.ri.ən",
    "meritocracy": "ˌmer.ɪˈtɒk.rə.si", "nepotism": "ˈnep.ə.tɪ.zəm", "cronyism": "ˈkrəʊ.ni.ɪ.zəm",
    "philanthropy": "fɪˈlæn.θrə.pi", "altruism": "ˈæl.tru.ɪ.zəm", "hedonism": "ˈhiː.dən.ɪ.zəm",
    "individualism": "ˌɪn.dɪˈvɪdʒ.u.əl.ɪ.zəm", "collectivism": "kəˈlek.tɪ.vɪ.zəm", "longevity": "lɒnˈdʒev.ə.ti",
    "diaspora": "daɪˈæs.pər.ə", "assimilation": "əˌsɪm.ɪˈleɪ.ʃən",
    "segregation": "ˌseɡ.rɪˈɡeɪ.ʃən", "xenophobia": "ˌzen.əˈfəʊ.bi.ə", "bigotry": "ˈbɪɡ.ə.tri",
    "patriarchy": "ˈpeɪ.tri.ɑː.ki", "matriarchy": "ˈmeɪ.tri.ɑː.ki", "emancipation": "ɪˌmæn.sɪˈpeɪ.ʃən",
    "empowerment": "ɪmˈpaʊə.mənt", "destitution": "ˌdes.tɪˈtjuː.ʃən", "impoverishment": "ɪmˈpɒv.ər.ɪʃ.mənt",
    "harmony": "ˈhɑː.mə.ni",

    "health": "helθ", "healthy": "ˈhel.θi", "disease": "dɪˈziːz", "diseases": "dɪˈziː.zɪz",
    "chronic": "ˈkrɒn.ɪk", "acute": "əˈkjuːt", "contagious": "kənˈteɪ.dʒəs",
    "infectious": "ɪnˈfek.ʃəs", "epidemic": "ˌep.ɪˈdem.ɪk", "pandemic": "pænˈdem.ɪk",
    "outbreak": "ˈaʊt.breɪk", "quarantine": "ˈkwɒr.ən.tiːn", "vaccination": "ˌvæk.sɪˈneɪ.ʃən",
    "vaccine": "ˈvæk.siːn", "immunity": "ɪˈmjuː.nə.ti", "hygiene": "ˈhaɪ.dʒiːn",
    "sanitary": "ˈsæn.ɪ.tər.i", "bacteria": "bækˈtɪə.ri.ə", "germ": "dʒɜːm",
    "treatment": "ˈtriːt.mənt", "therapy": "ˈθer.ə.pi", "medication": "ˌmed.ɪˈkeɪ.ʃən",
    "rehabilitation": "ˌriː.həˌbɪl.ɪˈteɪ.ʃən", "recovery": "rɪˈkʌv.ər.i", "prevention": "prɪˈven.ʃən",
    "preventive": "prɪˈven.tɪv", "healthcare": "ˈhelθ.keə", "obesity": "əʊˈbiː.sə.ti",
    "overweight": "ˌəʊ.vəˈweɪt", "underweight": "ˌʌn.dəˈweɪt", "malnutrition": "ˌmæl.njuːˈtrɪʃ.ən",
    "calorie": "ˈkæl.ər.i", "protein": "ˈprəʊ.tiːn", "carbohydrate": "ˌkɑː.bəʊˈhaɪ.dreɪt",
    "cholesterol": "kəˈles.tər.ɒl", "fiber": "ˈfaɪ.bə", "mineral": "ˈmɪn.ər.əl",
    "hydration": "haɪˈdreɪ.ʃən", "dehydration": "ˌdiː.haɪˈdreɪ.ʃən", "sedentary": "ˈsed.ən.tər.i",
    "cardiovascular": "ˌkɑː.di.əʊˈvæs.kjə.lə", "diabetes": "ˌdaɪ.əˈbiː.tiːz", "stroke": "strəʊk",
    "cancer": "ˈkæn.sə", "insomnia": "ɪnˈsɒm.ni.ə", "fatigue": "fəˈtiːɡ",
    "anxiety": "æŋˈzaɪ.ə.ti", "depression": "dɪˈpreʃ.ən", "meditation": "ˌmed.ɪˈteɪ.ʃən",
    "mindfulness": "ˈmaɪnd.fəl.nəs", "counseling": "ˈkaʊn.səl.ɪŋ", "surgeon": "ˈsɜː.dʒən",
    "physician": "fɪˈzɪʃ.ən", "specialist": "ˈspeʃ.əl.ɪst", "patient": "ˈpeɪ.ʃənt",
    "emergency": "ɪˈmɜː.dʒən.si", "vital": "ˈvaɪ.təl", "harmful": "ˈhɑːm.fəl",
    "beneficial": "ˌben.ɪˈfɪʃ.əl", "wholesome": "ˈhəʊl.səm",

    "economy": "ɪˈkɒn.ə.mi", "economic": "ˌiː.kəˈnɒm.ɪk", "economical": "ˌiː.kəˈnɒm.ɪ.kəl",
    "finance": "ˈfaɪ.næns", "financial": "faɪˈnæn.ʃəl", "budget": "ˈbʌdʒ.ɪt",
    "income": "ˈɪn.kʌm", "expenditure": "ɪkˈspen.dɪ.tʃə", "revenue": "ˈrev.ən.juː",
    "profit": "ˈprɒf.ɪt", "loss": "lɒs", "investment": "ɪnˈvest.mənt",
    "investor": "ɪnˈves.tə", "capital": "ˈkæp.ɪ.təl", "stock": "stɒk",
    "market": "ˈmɑː.kɪt", "shareholder": "ˈʃeəˌhəʊl.də", "dividend": "ˈdɪv.ɪ.dend",
    "inflation": "ɪnˈfleɪ.ʃən", "deflation": "ˌdiːˈfleɪ.ʃən", "recession": "rɪˈseʃ.ən",
    "growth": "ɡrəʊθ", "development": "dɪˈvel.əp.mənt", "prosperity": "prɒsˈper.ə.ti",
    "unemployment": "ˌʌn.ɪmˈplɔɪ.mənt", "employment": "ɪmˈplɔɪ.mənt", "workforce": "ˈwɜːk.fɔːs",
    "labor": "ˈleɪ.bə", "minimum": "ˈmɪn.ɪ.məm", "wage": "weɪdʒ",
    "purchasing": "ˈpɜː.tʃə.sɪŋ", "power": "ˈpaʊə", "consumer": "kənˈsjuː.mə",
    "demand": "dɪˈmɑːnd", "supply": "səˈplaɪ",
    "surplus": "ˈsɜː.pləs", "trade": "treɪd", "export": "ˈek.spɔːt",
    "import": "ˈɪm.pɔːt", "tariff": "ˈtær.ɪf", "subsidy": "ˈsʌb.sɪ.di",
    "taxation": "tækˈseɪ.ʃən", "debt": "det", "interest": "ˈɪn.trəst",
    "rate": "reɪt", "exchange": "ɪksˈtʃeɪndʒ", "currency": "ˈkʌr.ən.si",
    "bankruptcy": "ˈbæŋ.krʌpt.si", "enterprise": "ˈen.tə.praɪz", "corporation": "ˌkɔː.pərˈeɪ.ʃən",
    "multinational": "ˌmʌl.tiˈnæʃ.ən.əl", "entrepreneur": "ˌɒn.trə.prəˈnɜː", "startup": "ˈstɑːt.ʌp",
    "monopoly": "məˈnɒp.əl.i", "competition": "ˌkɒm.pəˈtɪʃ.ən", "competitive": "kəmˈpet.ɪ.tɪv",
    "productivity": "ˌprɒd.ʌkˈtɪv.ə.ti", "efficiency": "ɪˈfɪʃ.ən.si", "industry": "ˈɪn.də.stri",
    "manufacturing": "ˌmæn.jəˈfæk.tʃər.ɪŋ", "retail": "ˈriː.teɪl", "wholesale": "ˈhəʊl.seɪl",
    "property": "ˈprɒp.ə.ti", "mortgage": "ˈmɔː.ɡɪdʒ", "insurance": "ɪnˈʃɔː.rəns",
    "crisis": "ˈkraɪ.sɪs", "stagnation": "stæɡˈneɪ.ʃən", "distribution": "ˌdɪs.trɪˈbjuː.ʃən",
    "outsourcing": "ˈaʊtˌsɔː.sɪŋ", "commodity": "kəˈmɒd.ə.ti", "logistics": "ləˈdʒɪs.tɪks",
    "incentive": "ɪnˈsen.tɪv", "regulation": "ˌreɡ.jəˈleɪ.ʃən", "macroeconomics": "ˌmæk.rəʊˌiː.kəˈnɒm.ɪks",
    "fiscal": "ˈfɪs.kəl", "monetary": "ˈmʌn.ɪ.tər.i", "stagflation": "stæɡˈfleɪ.ʃən",
    "austerity": "ɒˈster.ə.ti", "stimulus": "ˈstɪm.jə.ləs", "bailout": "ˈbeɪl.aʊt",
    "deficit": "ˈdef.ɪ.sɪt", "sovereign": "ˈsɒv.rɪn", "devaluation": "ˌdiː.væl.juˈeɪ.ʃən",
    "appreciation": "əˌpriː.ʃiˈeɪ.ʃən", "liquidity": "lɪˈkwɪd.ə.ti", "solvency": "ˈsɒl.vən.si",
    "insolvency": "ɪnˈsɒl.vən.si", "collateral": "kəˈlæt.ər.əl", "amortization": "əˌmɔː.taɪˈzeɪ.ʃən",
    "protectionism": "prəˈtek.ʃən.ɪ.zəm", "liberalization": "ˌlɪb.ər.əl.aɪˈzeɪ.ʃən", "embargo": "ɪmˈbɑː.ɡəʊ",
    "sanction": "ˈsæŋk.ʃən", "privatization": "ˌpraɪ.və.taɪˈzeɪ.ʃən", "nationalization": "ˌnæʃ.ən.əl.aɪˈzeɪ.ʃən",
    "conglomerate": "kənˈɡlɒm.ər.ət", "oligopoly": "ˌɒl.ɪˈɡɒp.əl.i", "cartel": "kɑːˈtel",
    "diversification": "daɪˌvɜː.sɪ.fɪˈkeɪ.ʃən", "offshoring": "ˌɒfˈʃɔː.rɪŋ", "remittance": "rɪˈmɪt.əns",
    "microfinance": "ˈmaɪ.krəʊˌfaɪ.næns", "commodification": "kəˌmɒd.ɪ.fɪˈkeɪ.ʃən", "volatility": "ˌvɒl.əˈtɪl.ə.ti",
    "fluctuation": "ˌflʌk.tʃuˈeɪ.ʃən", "equilibrium": "ˌiː.kwɪˈlɪb.ri.əm", "elasticity": "ˌiː.læsˈtɪs.ə.ti",

    "government": "ˈɡʌv.ən.mənt", "authority": "ɔːˈθɒr.ə.ti", "state": "steɪt",
    "nation": "ˈneɪ.ʃən", "democracy": "dɪˈmɒk.rə.si", "election": "ɪˈlek.ʃən",
    "voter": "ˈvəʊ.tə", "politician": "ˌpɒl.ɪˈtɪʃ.ən", "leader": "ˈliː.də",
    "parliament": "ˈpɑː.lɪ.mənt", "minister": "ˈmɪn.ɪ.stə", "ministry": "ˈmɪn.ɪ.stri",
    "council": "ˈkaʊn.səl", "municipality": "mjuːˌnɪs.ɪˈpæl.ə.ti", "policy": "ˈpɒl.ə.si",
    "legislation": "ˌledʒ.ɪˈsleɪ.ʃən", "law": "lɔː", "tax": "tæks",
    "taxpayer": "ˈtæksˌpeɪ.ə", "allocate": "ˈæl.ə.keɪt", "subsidize": "ˈsʌb.sɪ.daɪz",
    "diplomacy": "dɪˈpləʊ.mə.si", "treaty": "ˈtriː.ti", "alliance": "əˈlaɪ.əns",
    "freedom": "ˈfriː.dəm", "speech": "spiːtʃ", "censorship": "ˈsen.sə.ʃɪp",
    "transparency": "trænˈspær.ən.si", "accountability": "əˌkaʊn.təˈbɪl.ə.ti", "corruption": "kəˈrʌp.ʃən",
    "bureaucracy": "bjʊəˈrɒk.rə.si", "reform": "rɪˈfɔːm", "implement": "ˈɪm.plɪ.ment",
    "enforce": "ɪnˈfɔːs", "regulate": "ˈreɡ.jə.leɪt", "legalize": "ˈliː.ɡəl.aɪz",
    "abolish": "əˈbɒl.ɪʃ", "priority": "praɪˈɒr.ə.ti", "opinion": "əˈpɪn.jən",
    "campaign": "kæmˈpeɪn", "awareness": "əˈweə.nəs", "intervention": "ˌɪn.təˈven.ʃən",
    "sector": "ˈsek.tə", "stability": "stəˈbɪl.ə.ti", "mayor": "meə",
    "governor": "ˈɡʌv.ən.ə", "president": "ˈprez.ɪ.dənt", "diplomat": "ˈdɪp.lə.mæt",
    "governance": "ˈɡʌv.ən.əns", "sovereignty": "ˈsɒv.rɪn.ti", "autonomy": "ɔːˈtɒn.ə.mi",
    "referendum": "ˌref.əˈren.dəm", "plebiscite": "ˈpleb.ɪ.saɪt", "constituency": "kənˈstɪtʃ.u.ən.si",
    "electorate": "ɪˈlek.tər.ət", "bipartisan": "ˌbaɪ.pɑː.tɪˈzæn", "coalition": "ˌkəʊ.əˈlɪʃ.ən",
    "ideology": "ˌaɪ.diˈɒl.ə.dʒi", "populism": "ˈpɒp.jə.lɪ.zəm", "authoritarianism": "ɔːˌθɒr.ɪˈteə.ri.ən.ɪ.zəm",
    "totalitarianism": "ˌtəʊ.tæl.ɪˈteə.ri.ən.ɪ.zəm", "hegemony": "hɪˈɡem.ə.ni", "bilateral": "ˌbaɪˈlæt.ər.əl",
    "multilateral": "ˌmʌl.tiˈlæt.ər.əl", "ratification": "ˌræt.ɪ.fɪˈkeɪ.ʃən", "veto": "ˈviː.təʊ",
    "lobbying": "ˈlɒb.i.ɪŋ", "advocacy": "ˈæd.və.kə.si", "propaganda": "ˌprɒp.əˈɡæn.də",
    "liberties": "ˈlɪb.ə.tiz", "decentralization": "ˌdiː.sen.trəl.aɪˈzeɪ.ʃən", "centralization": "ˌsen.trəl.aɪˈzeɪ.ʃən",
    "conservative": "kənˈsɜː.və.tɪv", "progressive": "prəˈɡres.ɪv", "deadlock": "ˈded.lɒk",
    "stalemate": "ˈsteɪl.meɪt", "humanitarianism": "hjuːˌmæn.ɪˈteə.ri.ən.ɪ.zəm", "asylum": "əˈsaɪ.ləm",
    "repatriation": "ˌriː.pæt.riˈeɪ.ʃən", "geopolitics": "ˌdʒiː.əʊˈpɒl.ə.tɪks",

    "culture": "ˈkʌl.tʃə", "cultural": "ˈkʌl.tʃər.əl", "heritage": "ˈher.ɪ.tɪdʒ",
    "traditional": "trəˈdɪʃ.ən.əl", "ritual": "ˈrɪtʃ.u.əl", "ceremony": "ˈser.ɪ.mə.ni",
    "festival": "ˈfes.tɪ.vəl", "celebration": "ˌsel.əˈbreɪ.ʃən", "folklore": "ˈfəʊk.lɔː",
    "myth": "mɪθ", "legend": "ˈledʒ.ənd", "ancestry": "ˈæn.ses.tri",
    "identity": "aɪˈden.tə.ti", "archaeology": "ˌɑː.kiˈɒl.ə.dʒi", "artifact": "ˈɑː.tɪ.fækt",
    "excavation": "ˌek.skəˈveɪ.ʃən", "ancient": "ˈeɪn.ʃənt", "medieval": "ˌmed.iˈiː.vəl",
    "civilization": "ˌsɪv.əl.aɪˈzeɪ.ʃən", "dynasty": "ˈdɪn.ə.sti", "empire": "ˈem.paɪə",
    "colony": "ˈkɒl.ə.ni", "independence": "ˌɪn.dɪˈpen.dəns", "revolution": "ˌrev.əˈluː.ʃən",
    "museum": "mjuːˈziː.əm", "exhibition": "ˌek.sɪˈbɪʃ.ən", "gallery": "ˈɡæl.ər.i",
    "masterpiece": "ˈmɑː.stə.piːs", "sculpture": "ˈskʌlp.tʃə", "architecture": "ˈɑː.kɪ.tek.tʃə",
    "literature": "ˈlɪt.rə.tʃə", "poetry": "ˈpəʊ.ə.tri", "novel": "ˈnɒv.əl",
    "playwright": "ˈpleɪ.raɪt", "performer": "pəˈfɔː.mə", "orchestra": "ˈɔː.kɪ.strə",
    "opera": "ˈɒp.ər.ə", "handicraft": "ˈhæn.di.krɑːft", "pottery": "ˈpɒt.ər.i",
    "cuisine": "kwɪˈziːn", "delicacy": "ˈdel.ɪ.kə.si", "etiquette": "ˈet.ɪ.ket",
    "hospitality": "ˌhɒs.pɪˈtæl.ə.ti", "taboo": "təˈbuː", "superstition": "ˌsuː.pəˈstɪʃ.ən",
    "belief": "bɪˈliːf", "religion": "rɪˈlɪdʒ.ən", "philosophy": "fɪˈlɒs.ə.fi",
    "morality": "məˈræl.ə.ti", "language": "ˈlæŋ.ɡwɪdʒ", "dialect": "ˈdaɪ.ə.lekt",
    "accent": "ˈæk.sənt", "minority": "maɪˈnɒr.ə.ti", "translation": "trænzˈleɪ.ʃən",
    "bilingualism": "ˌbaɪˈlɪŋ.ɡwəl.ɪ.zəm", "aesthetic": "iːsˈθet.ɪk", "inspire": "ɪnˈspaɪə",
    "express": "ɪkˈspres", "symbolize": "ˈsɪm.bəl.aɪz", "commemorate": "kəˈmem.ə.reɪt",

    "crime": "kraɪm", "criminal": "ˈkrɪm.ɪ.nəl", "offense": "əˈfens",
    "offender": "əˈfen.də", "victim": "ˈvɪk.tɪm", "witness": "ˈwɪt.nəs",
    "suspect": "ˈsʌs.pekt", "police": "pəˈliːs", "detective": "dɪˈtek.tɪv",
    "investigation": "ɪnˌves.tɪˈɡeɪ.ʃən", "evidence": "ˈev.ɪ.dəns", "clue": "kluː",
    "fingerprint": "ˈfɪŋ.ɡə.prɪnt", "patrol": "pəˈtrəʊl", "arrest": "əˈrest",
    "prosecute": "ˈprɒs.ɪ.kjuːt", "court": "kɔːt", "trial": "traɪəl",
    "judge": "dʒʌdʒ", "jury": "ˈdʒʊə.ri", "lawyer": "ˈlɔɪ.ə",
    "prosecutor": "ˈprɒs.ɪ.kjuː.tə", "defense": "dɪˈfens", "verdict": "ˈvɜː.dɪkt",
    "guilty": "ˈɡɪl.ti", "innocent": "ˈɪn.ə.sənt", "sentence": "ˈsen.təns",
    "punishment": "ˈpʌn.ɪʃ.mənt", "imprisonment": "ɪmˈprɪz.ən.mənt", "prison": "ˈprɪz.ən",
    "inmate": "ˈɪn.meɪt", "probation": "prəˈbeɪ.ʃən", "parole": "pəˈrəʊl",
    "deterrent": "dɪˈter.ənt", "reoffend": "ˌriː.əˈfend", "juvenile": "ˈdʒuː.və.naɪl",
    "delinquency": "dɪˈlɪŋ.kwən.si", "theft": "θeft", "burglary": "ˈbɜː.ɡlər.i",
    "robbery": "ˈrɒb.ər.i", "shoplifting": "ˈʃɒpˌlɪf.tɪŋ", "pickpocketing": "ˈpɪkˌpɒk.ɪ.tɪŋ",
    "fraud": "frɔːd", "cybercrime": "ˈsaɪ.bə.kraɪm", "vandalism": "ˈvæn.dəl.ɪ.zəm",
    "arson": "ˈɑː.sən", "assault": "əˈsɔːlt", "smuggling": "ˈsmʌɡ.lɪŋ",
    "bribery": "ˈbraɪ.bər.i", "illegal": "ɪˈliː.ɡəl", "unlawful": "ʌnˈlɔː.fəl",
    "jurisprudence": "ˌdʒʊə.rɪsˈpruː.dəns", "statute": "ˈstætʃ.uːt", "ordinance": "ˈɔː.dɪ.nəns",
    "constitutional": "ˌkɒn.stɪˈtjuː.ʃən.əl", "litigation": "ˌlɪt.ɪˈɡeɪ.ʃən", "arbitration": "ˌɑː.bɪˈtreɪ.ʃən",
    "mediation": "ˌmiː.diˈeɪ.ʃən", "jurisdiction": "ˌdʒʊə.rɪsˈdɪk.ʃən", "precedent": "ˈpres.ɪ.dənt",
    "conviction": "kənˈvɪk.ʃən", "acquittal": "əˈkwɪt.əl", "exoneration": "ɪɡˌzɒn.əˈreɪ.ʃən",
    "incarceration": "ɪnˌkɑː.səˈreɪ.ʃən", "detention": "dɪˈten.ʃən", "clemency": "ˈklem.ən.si",
    "amnesty": "ˈæm.nə.sti", "recidivism": "rɪˈsɪd.ɪ.vɪ.zəm", "deterrence": "dɪˈter.əns",
    "retribution": "ˌret.rɪˈbjuː.ʃən", "restitution": "ˌres.tɪˈtjuː.ʃən", "perpetrator": "ˈpɜː.pə.treɪ.tə",
    "accomplice": "əˈkʌm.plɪs", "conspiracy": "kənˈspɪr.ə.si", "felony": "ˈfel.ə.ni",
    "misdemeanor": "ˌmɪs.dɪˈmiː.nə", "embezzlement": "ɪmˈbez.əl.mənt", "extortion": "ɪkˈstɔː.ʃən",
    "defamation": "ˌdef.əˈmeɪ.ʃən", "perjury": "ˈpɜː.dʒər.i", "espionage": "ˈes.pi.ə.nɑːʒ",
    "treason": "ˈtriː.zən", "impunity": "ɪmˈpjuː.nə.ti", "culpability": "ˌkʌl.pəˈbɪl.ə.ti",
    "negligence": "ˈneɡ.lɪ.dʒəns", "liability": "ˌlaɪ.əˈbɪl.ə.ti", "infringement": "ɪnˈfrɪndʒ.mənt",
    "contravention": "ˌkɒn.trəˈven.ʃən", "prohibition": "ˌprəʊ.hɪˈbɪʃ.ən", "decriminalization": "ˌdiː.krɪm.ɪ.nəl.aɪˈzeɪ.ʃən",
    "legalization": "ˌliː.ɡəl.aɪˈzeɪ.ʃən", "utilitarianism": "juːˌtɪl.ɪˈteə.ri.ən.ɪ.zəm", "inalienable": "ɪnˈeɪ.li.ə.nə.bəl",
    "impartiality": "ɪmˌpɑː.ʃiˈæl.ə.ti",

    "science": "ˈsaɪ.əns", "scientific": "ˌsaɪ.ənˈtɪf.ɪk", "scientist": "ˈsaɪ.ən.tɪst",
    "research": "rɪˈsɜːtʃ", "researcher": "rɪˈsɜː.tʃə", "hypothesis": "haɪˈpɒθ.ə.sɪs",
    "theory": "ˈθɪə.ri", "proof": "pruːf", "data": "ˈdeɪ.tə",
    "observation": "ˌɒb.zəˈveɪ.ʃən", "analysis": "əˈnæl.ə.sɪs", "conclusion": "kənˈkluː.ʒən",
    "method": "ˈmeθ.əd", "methodology": "ˌmeθ.əˈdɒl.ə.dʒi", "accurate": "ˈæk.jər.ət",
    "precise": "prɪˈsaɪs", "valid": "ˈvæl.ɪd", "variable": "ˈveə.ri.ə.bəl",
    "sample": "ˈsɑːm.pəl", "specimen": "ˈspes.ɪ.mən", "microscope": "ˈmaɪ.krə.skəʊp",
    "telescope": "ˈtel.ɪ.skəʊp", "astronomy": "əˈstrɒn.ə.mi", "astronomer": "əˈstrɒn.ə.mə",
    "universe": "ˈjuː.nɪ.vɜːs", "galaxy": "ˈɡæl.ək.si", "planet": "ˈplæn.ɪt",
    "orbit": "ˈɔː.bɪt", "gravity": "ˈɡræv.ə.ti", "astronaut": "ˈæs.trə.nɔːt",
    "spacecraft": "ˈspeɪs.krɑːft", "rocket": "ˈrɒk.ɪt", "launch": "lɔːntʃ",
    "mission": "ˈmɪʃ.ən", "extraterrestrial": "ˌek.strə.təˈres.tri.əl", "asteroid": "ˈæs.tər.ɔɪd",
    "comet": "ˈkɒm.ɪt", "physics": "ˈfɪz.ɪks", "chemistry": "ˈkem.ɪ.stri",
    "biology": "baɪˈɒl.ə.dʒi", "genetics": "dʒəˈnet.ɪks", "gene": "dʒiːn",
    "dna": "ˌdiː.enˈeɪ", "cell": "sel", "organism": "ˈɔː.ɡən.ɪ.zəm",
    "evolution": "ˌiː.vəˈluː.ʃən", "selection": "sɪˈlek.ʃən", "mutation": "mjuːˈteɪ.ʃən",
    "cloning": "ˈkləʊ.nɪŋ", "element": "ˈel.ɪ.mənt", "atom": "ˈæt.əm",
    "molecule": "ˈmɒl.ɪ.kjuːl", "compound": "ˈkɒm.paʊnd", "reaction": "riˈæk.ʃən",
    "energy": "ˈen.ə.dʒi", "electricity": "ˌel.ekˈtrɪs.ə.ti", "magnetism": "ˈmæɡ.nə.tɪ.zəm",
    "ethics": "ˈeθ.ɪks", "investigate": "ɪnˈves.tɪ.ɡeɪt", "measure": "ˈmeʒ.ə",
    "calculate": "ˈkæl.kjə.leɪt", "predict": "prɪˈdɪkt", "verify": "ˈver.ɪ.faɪ",

    "cognitive": "ˈkɒɡ.nə.tɪv", "cognition": "kɒɡˈnɪʃ.ən", "perception": "pəˈsep.ʃən",
    "intuition": "ˌɪn.tjuːˈɪʃ.ən", "introspection": "ˌɪn.trəˈspek.ʃən", "subconscious": "ˌsʌbˈkɒn.ʃəs",
    "unconscious": "ʌnˈkɒn.ʃəs", "neuroplasticity": "ˌnjʊə.rəʊ.plæsˈtɪs.ə.ti", "dissonance": "ˈdɪs.ən.əns",
    "confirmation": "ˌkɒn.fəˈmeɪ.ʃən", "bias": "ˈbaɪ.əs", "narcissism": "ˈnɑː.sɪ.sɪ.zəm",
    "egocentrism": "ˌiː.ɡəʊˈsen.trɪ.zəm", "resilience": "rɪˈzɪl.i.əns", "equanimity": "ˌek.wəˈnɪm.ə.ti",
    "burnout": "ˈbɜːn.aʊt", "trauma": "ˈtrɔː.mə", "phobia": "ˈfəʊ.bi.ə",
    "melancholy": "ˈmel.ən.kɒl.i", "euphoria": "juːˈfɔː.ri.ə", "apathy": "ˈæp.ə.θi",
    "lethargy": "ˈleθ.ə.dʒi", "conformity": "kənˈfɔː.mə.ti", "conditioning": "kənˈdɪʃ.ən.ɪŋ",
    "reinforcement": "ˌriː.ɪnˈfɔːs.mənt", "stimuli": "ˈstɪm.jə.laɪ", "temperament": "ˈtem.pər.ə.mənt",
    "disposition": "ˌdɪs.pəˈzɪʃ.ən", "introverted": "ˈɪn.trə.vɜː.tɪd", "extroverted": "ˈek.strə.vɜː.tɪd",
    "gregarious": "ɡrɪˈɡeə.ri.əs", "impulsive": "ɪmˈpʌl.sɪv", "deliberate": "dɪˈlɪb.ər.ət",
    "procrastination": "prəˌkræs.tɪˈneɪ.ʃən", "perseverance": "ˌpɜː.sɪˈvɪə.rəns", "stigma": "ˈstɪɡ.mə",
    "psychotherapy": "ˌsaɪ.kəʊˈθer.ə.pi", "placebo": "pləˈsiː.bəʊ", "catharsis": "kəˈθɑː.sɪs",

    // Everyday Basic 1000 & Irregular Words
    "school": "skuːl", "classroom": "ˈklɑːs.ruːm", "blackboard": "ˈblæk.bɔːd", "chalk": "tʃɔːk",
    "notebook": "ˈnəʊt.bʊk", "textbook": "ˈtekst.bʊk", "backpack": "ˈbæk.pæk", "pencil": "ˈpen.səl",
    "ruler": "ˈruː.lə", "eraser": "ɪˈreɪ.zə", "sharpener": "ˈʃɑː.pən.ə", "principal": "ˈprɪn.sə.pəl",
    "headmaster": "ˌhedˈmɑː.stə", "classmate": "ˈklɑːs.meɪt", "freshman": "ˈfreʃ.mən", "sophomore": "ˈsɒf.ə.mɔː",
    "junior": "ˈdʒuː.ni.ə", "senior": "ˈsiː.ni.ə", "timetable": "ˈtaɪmˌteɪ.bəl", "schedule": "ˈʃedʒ.uːl",
    "semester": "sɪˈmes.tə", "recess": "rɪˈses", "assembly": "əˈsem.bli", "uniform": "ˈjuː.nɪ.fɔːm",
    "canteen": "kænˈtiːn", "library": "ˈlaɪ.brər.i", "librarian": "laɪˈbreə.ri.ən", "bookshelf": "ˈbʊk.ʃelf",
    "hallway": "ˈhɔːl.weɪ", "corridor": "ˈkɒr.ɪ.dɔː", "auditorium": "ˌɔː.dɪˈtɔː.ri.əm", "gymnasium": "dʒɪmˈneɪ.zi.əm",
    "playground": "ˈpleɪ.ɡraʊnd", "kindergarten": "ˈkɪn.də.ɡɑː.tən", "nursery": "ˈnɜː.sər.i", "elementary": "ˌel.ɪˈmen.tər.i",
    "boarding": "ˈbɔː.dɪŋ", "subject": "ˈsʌb.dʒekt", "mathematics": "ˌmæθ.əˈmæt.ɪks", "geography": "dʒiˈɒɡ.rə.fi",
    "history": "ˈhɪs.tər.i", "music": "ˈmjuː.zɪk", "foreign": "ˈfɒr.ən", "grammar": "ˈɡræm.ə",
    "pronunciation": "prəˌnʌn.siˈeɪ.ʃən", "spelling": "ˈspel.ɪŋ", "dictionary": "ˈdɪk.ʃən.ər.i",
    "encyclopedia": "ɪnˌsaɪ.kləˈpiː.di.ə", "atlas": "ˈæt.ləs", "globe": "ɡləʊb", "calculator": "ˈkæl.kjə.leɪ.tə",
    "projector": "prəˈdʒek.tə", "whiteboard": "ˈwaɪt.bɔːd", "marker": "ˈmɑː.kə", "highlighter": "ˈhaɪˌlaɪ.tə",
    "folder": "ˈfəʊl.də", "binder": "ˈbaɪn.də", "stapler": "ˈsteɪ.plə", "paperclip": "ˈpeɪ.pə.klɪp",
    "scissors": "ˈsɪz.əz", "glue": "ɡluː", "crayon": "ˈkreɪ.ɒn", "paintbrush": "ˈpeɪnt.brʌʃ",
    "easel": "ˈiː.zəl", "locker": "ˈlɒk.ə", "attendance": "əˈten.dəns", "absent": "ˈæb.sənt",
    "present": "ˈprez.ənt", "tardy": "ˈtɑː.di", "punctual": "ˈpʌŋk.tʃu.əl", "monitor": "ˈmɒn.ɪ.tə",
    "prefect": "ˈpriː.fekt", "counselor": "ˈkaʊn.səl.ə", "janitor": "ˈdʒæn.ɪ.tə", "coach": "kəʊtʃ",
    "debate": "dɪˈbeɪt", "choir": "kwaɪə", "yearbook": "ˈjɪə.bʊk", "excursion": "ɪkˈskɜː.ʃən",
    "valedictorian": "ˌvæl.ɪ.dɪkˈtɔː.ri.ən", "examination": "ɪɡˌzæm.ɪˈneɪ.ʃən", "midterm": "ˌmɪdˈtɜːm",
    "quiz": "kwɪz", "candidate": "ˈkæn.dɪ.dət", "examiner": "ɪɡˈzæm.ɪ.nə", "invigilator": "ɪnˈvɪdʒ.ɪ.leɪ.tə",
    "grade": "ɡreɪd", "score": "skɔː", "revise": "rɪˈvaɪz", "review": "rɪˈvjuː",
    "practice": "ˈpræk.tɪs", "prepare": "prɪˈpeə", "focus": "ˈfəʊ.kəs", "distract": "dɪˈstrækt",
    "nervous": "ˈnɜː.vəs", "anxious": "ˈæŋk.ʃəs", "confident": "ˈkɒn.fɪ.dənt", "calm": "kɑːm",
    "relieved": "rɪˈliːvd", "disappointed": "ˌdɪs.əˈpɔɪn.tɪd", "proud": "praʊd", "diligent": "ˈdɪl.ɪ.dʒənt",
    "hardworking": "ˌhɑːdˈwɜː.kɪŋ", "clever": "ˈklev.ə", "bright": "braɪt", "talented": "ˈtæl.ən.tɪd",
    "gifted": "ˈɡɪf.tɪd", "average": "ˈæv.ər.ɪdʒ", "excellent": "ˈek.səl.ənt", "outstanding": "ˌaʊtˈstæn.dɪŋ",
    "assignment": "əˈsaɪn.mənt", "homework": "ˈhəʊm.wɜːk", "essay": "ˈes.eɪ", "report": "rɪˈpɔːt",
    "presentation": "ˌprez.ənˈteɪ.ʃən", "project": "ˈprɒdʒ.ekt", "outline": "ˈaʊt.laɪn", "draft": "drɑːft",
    "proofread": "ˈpruːf.riːd", "submit": "səbˈmɪt", "deadline": "ˈded.laɪn", "overdue": "ˌəʊ.vəˈdjuː",
    "extension": "ɪkˈsten.ʃən", "feedback": "ˈfiːd.bæk", "correction": "kəˈrek.ʃən", "mistake": "mɪˈsteɪk",
    "error": "ˈer.ə", "incorrect": "ˌɪn.kəˈrekt", "true": "truː", "false": "fɒls",
    "multiple": "ˈmʌl.tɪ.pəl", "choice": "tʃɔɪs", "oral": "ˈɔː.rəl", "practical": "ˈpræk.tɪ.kəl",
    "theoretical": "ˌθɪəˈret.ɪ.kəl", "certificate": "səˈtɪf.ɪ.kət", "diploma": "dɪˈpləʊ.mə", "degree": "dɪˈɡriː",
    "bachelor": "ˈbætʃ.əl.ə", "master": "ˈmɑː.stə", "doctorate": "ˈdɒk.tər.ət", "enroll": "ɪnˈrəʊl",
    "register": "ˈredʒ.ɪ.stə", "attend": "əˈtend", "participate": "pɑːˈtɪs.ɪ.peɪt", "discuss": "dɪˈskʌs",
    "explain": "ɪkˈspleɪn", "understand": "ˌʌn.dəˈstænd", "comprehend": "ˌkɒm.prɪˈhend", "solve": "sɒlv",
    "parents": "ˈpeə.rənts", "father": "ˈfɑː.ðə", "mother": "ˈmʌð.ə", "sibling": "ˈsɪb.lɪŋ",
    "brother": "ˈbrʌð.ə", "sister": "ˈsɪs.tə", "twin": "twɪn", "child": "tʃaɪld",
    "elder": "ˈel.də", "younger": "ˈjʌŋ.ɡə", "grandparents": "ˈɡræn.peə.rənts", "grandfather": "ˈɡræn.fɑː.ðə",
    "grandmother": "ˈɡræn.mʌð.ə", "grandchild": "ˈɡræn.tʃaɪld", "grandson": "ˈɡræn.sʌn", "granddaughter": "ˈɡræn.dɔː.tə",
    "uncle": "ˈʌŋ.kəl", "aunt": "ɑːnt", "cousin": "ˈkʌz.ən", "nephew": "ˈnef.juː",
    "niece": "niːs", "relative": "ˈrel.ə.tɪv", "ancestor": "ˈæn.ses.tə", "descendant": "dɪˈsen.dənt",
    "spouse": "spaʊs", "husband": "ˈhʌz.bənd", "wife": "waɪf", "fiance": "fiˈɒn.seɪ",
    "fiancee": "fiˈɒn.seɪ", "wedding": "ˈwed.ɪŋ", "marriage": "ˈmær.ɪdʒ", "anniversary": "ˌæn.ɪˈvɜː.sər.i",
    "divorce": "dɪˈvɔːs", "single": "ˈsɪŋ.ɡəl", "engaged": "ɪnˈɡeɪdʒd", "married": "ˈmær.id",
    "widow": "ˈwɪd.əʊ", "widower": "ˈwɪd.əʊ.ə", "orphan": "ˈɔː.fən", "adoption": "əˈdɒp.ʃən",
    "foster": "ˈfɒs.tə", "stepfather": "ˈstepˌfɑː.ðə", "stepmother": "ˈstepˌmʌð.ə", "godparent": "ˈɡɒdˌpeə.rənt",
    "childhood": "ˈtʃaɪld.hʊd", "adolescence": "ˌæd.əˈles.əns", "adulthood": "ˈæd.ʌlt.hʊd", "infant": "ˈɪn.fənt",
    "toddler": "ˈtɒd.lə", "teenager": "ˈtiːnˌeɪ.dʒə", "adult": "ˈæd.ʌlt", "upbringing": "ˈʌpˌbrɪŋ.ɪŋ",
    "raise": "reɪz", "support": "səˈpɔːt", "affection": "əˈfek.ʃən", "respect": "rɪˈspekt",
    "obey": "əˈbeɪ", "quarrel": "ˈkwɒr.əl", "argument": "ˈɑːɡ.jə.mənt", "forgive": "fəˈɡɪv",
    "trust": "trʌst", "household": "ˈhaʊs.həʊld", "chores": "tʃɔːz", "housework": "ˈhaʊs.wɜːk",
    "laundry": "ˈlɔːn.dri", "ironing": "ˈaɪə.nɪŋ", "vacuum": "ˈvæk.juːm", "sweep": "swiːp",
    "dishes": "ˈdɪʃ.ɪz", "kitchen": "ˈkɪtʃ.ɪn", "bathroom": "ˈbɑːθ.ruːm", "balcony": "ˈbæl.kə.ni",
    "garden": "ˈɡɑː.dən", "garage": "ˈɡær.ɑːʒ", "attic": "ˈæt.ɪk", "basement": "ˈbeɪs.mənt",
    "neighborhood": "ˈneɪ.bə.hʊd", "occupation": "ˌɒk.jəˈpeɪ.ʃən", "career": "kəˈrɪə", "profession": "prəˈfeʃ.ən",
    "employee": "ɪmˈplɔɪ.iː", "employer": "ɪmˈplɔɪ.ə", "colleague": "ˈkɒl.iːɡ", "coworker": "ˌkəʊˈwɜː.kə",
    "manager": "ˈmæn.ɪ.dʒə", "supervisor": "ˈsuː.pə.vaɪ.zə", "director": "daɪˈrek.tə", "executive": "ɪɡˈzek.jə.tɪv",
    "founder": "ˈfaʊn.də", "secretary": "ˈsek.rə.tər.i", "receptionist": "rɪˈsep.ʃən.ɪst", "accountant": "əˈkaʊn.tənt",
    "engineer": "ˌen.dʒɪˈnɪə", "architect": "ˈɑː.kɪ.tekt", "doctor": "ˈdɒk.tə", "nurse": "nɜːs",
    "pharmacist": "ˈfɑː.mə.sɪst", "dentist": "ˈden.tɪst", "journalist": "ˈdʒɜː.nə.lɪst", "photographer": "fəˈtɒɡ.rə.fə",
    "designer": "dɪˈzaɪ.nə", "programmer": "ˈprəʊ.ɡræm.ə", "mechanic": "məˈkæn.ɪk", "electrician": "ˌel.ekˈtrɪʃ.ən",
    "plumber": "ˈplʌm.ə", "carpenter": "ˈkɑː.pɪn.tə", "chef": "ʃef", "waiter": "ˈweɪ.tə",
    "cashier": "kæʃˈɪə", "salesperson": "ˈseɪlzˌpɜː.sən", "pilot": "ˈpaɪ.lət", "attendant": "əˈten.dənt",
    "driver": "ˈdraɪ.və", "farmer": "ˈfɑː.mə", "fisherman": "ˈfɪʃ.ə.mən", "firefighter": "ˈfaɪəˌfaɪ.tə",
    "soldier": "ˈsəʊl.dʒə", "salary": "ˈsæl.ər.i", "bonus": "ˈbəʊ.nəs", "overtime": "ˈəʊ.və.taɪm",
    "freelance": "ˈfriː.lɑːns", "apprentice": "əˈpren.tɪs", "applicant": "ˈæp.lɪ.kənt", "resume": "ˈrez.juː.meɪ",
    "interview": "ˈɪn.tə.vjuː", "hire": "haɪə", "recruit": "rɪˈkruːt", "employ": "ɪmˈplɔɪ",
    "train": "treɪn", "promote": "prəˈməʊt", "transfer": "trænsˈfɜː", "resign": "rɪˈzaɪn",
    "retire": "rɪˈtaɪə", "dismiss": "dɪsˈmɪs", "unemployed": "ˌʌn.ɪmˈplɔɪd", "vacancy": "ˈveɪ.kən.si",
    "meeting": "ˈmiː.tɪŋ", "conference": "ˈkɒn.fər.əns", "negotiate": "nəˈɡəʊ.ʃi.eɪt", "contract": "ˈkɒn.trækt",
    "agreement": "əˈɡriː.mənt", "client": "ˈklaɪ.ənt", "customer": "ˈkʌs.tə.mə", "partner": "ˈpɑːt.nə",
    "supplier": "səˈplaɪ.ə", "competitor": "kəmˈpet.ɪ.tə", "headquarters": "ˌhedˈkwɔː.təz", "branch": "brɑːntʃ",
    "factory": "ˈfæk.tər.i", "warehouse": "ˈweə.haʊs", "punctuality": "ˌpʌŋk.tʃuˈæl.ə.ti", "teamwork": "ˈtiːm.wɜːk",
    "leadership": "ˈliː.də.ʃɪp", "journey": "ˈdʒɜː.ni", "voyage": "ˈvɔɪ.ɪdʒ", "trip": "trɪp",
    "tour": "tʊə", "expedition": "ˌek.spəˈdɪʃ.ən", "destination": "ˌdes.tɪˈneɪ.ʃən", "itinerary": "aɪˈtɪn.ər.ər.i",
    "departure": "dɪˈpɑː.tʃə", "arrival": "əˈraɪ.vəl", "passport": "ˈpɑːs.pɔːt", "visa": "ˈviː.zə",
    "customs": "ˈkʌs.təmz", "luggage": "ˈlʌɡ.ɪdʒ", "baggage": "ˈbæɡ.ɪdʒ", "suitcase": "ˈsuːt.keɪs",
    "souvenir": "ˌsuː.vənˈɪə", "postcards": "ˈpəʊst.kɑːdz", "airport": "ˈeə.pɔːt", "terminal": "ˈtɜː.mɪ.nəl",
    "runway": "ˈrʌn.weɪ", "delay": "dɪˈleɪ", "cancel": "ˈkæn.səl", "reservation": "ˌrez.əˈveɪ.ʃən",
    "confirm": "kənˈfɜːm", "reception": "rɪˈsep.ʃən", "hotel": "həʊˈtel", "resort": "rɪˈzɔːt",
    "hostel": "ˈhɒs.təl", "guesthouse": "ˈɡest.haʊs", "campsite": "ˈkæmp.saɪt", "tent": "tent",
    "compass": "ˈkʌm.pəs", "guidebook": "ˈɡaɪd.bʊk", "tourist": "ˈtʊə.rɪst", "sightseeing": "ˈsaɪtˌsiː.ɪŋ",
    "landmark": "ˈlænd.mɑːk", "monument": "ˈmɒn.jə.mənt", "temple": "ˈtem.pəl", "palace": "ˈpæl.ɪs",
    "castle": "ˈkɑː.səl", "cathedral": "kəˈθiː.drəl", "beach": "biːtʃ", "coast": "kəʊst",
    "island": "ˈaɪ.lənd", "peninsula": "pəˈnɪn.sjə.lə", "mountain": "ˈmaʊn.tɪn", "valley": "ˈvæl.i",
    "waterfall": "ˈwɔː.tə.fɔːl", "canyon": "ˈkæn.jən", "cave": "keɪv", "forest": "ˈfɒr.ɪst",
    "desert": "ˈdez.ət", "lake": "leɪk", "river": "ˈrɪv.ə", "harbor": "ˈhɑː.bə",
    "cruise": "kruːz", "ferry": "ˈfer.i", "yacht": "jɒt", "scenery": "ˈsiː.nər.i",
    "landscape": "ˈlænd.skeɪp", "picturesque": "ˌpɪk.tʃərˈesk", "breathtaking": "ˈbreθˌteɪ.kɪŋ", "exotic": "ɪɡˈzɒt.ɪk",
    "brochure": "ˈbrəʊ.ʃə", "sunscreen": "ˈsʌn.skriːn", "sunglasses": "ˈsʌnˌɡlɑː.sɪz", "camera": "ˈkæm.rə",
    "explore": "ɪkˈsplɔː", "wander": "ˈwɒn.də", "relax": "rɪˈlæks", "sunbathe": "ˈsʌn.beɪð",
    "camp": "kæmp", "breakfast": "ˈbrek.fəst", "lunch": "lʌntʃ", "dinner": "ˈdɪn.ə",
    "supper": "ˈsʌp.ə", "snack": "snæk", "appetizer": "ˈæp.ɪ.taɪ.zə", "course": "kɔːs",
    "dessert": "dɪˈzɜːt", "beverage": "ˈbev.ər.ɪdʒ", "menu": "ˈmen.juː", "recipe": "ˈres.ɪ.pi",
    "ingredient": "ɪnˈɡriː.di.ənt", "flavor": "ˈfleɪ.və", "taste": "teɪst", "aroma": "əˈrəʊ.mə",
    "delicious": "dɪˈlɪʃ.əs", "tasty": "ˈteɪ.sti", "savory": "ˈseɪ.vər.i", "sweet": "swiːt",
    "sour": "saʊə", "bitter": "ˈbɪt.ə", "spicy": "ˈspaɪ.si", "salty": "ˈsɒl.ti",
    "bland": "blænd", "fresh": "freʃ", "stale": "steɪl", "rotten": "ˈrɒt.ən",
    "raw": "rɔː", "ripe": "raɪp", "tender": "ˈten.də", "crispy": "ˈkrɪs.pi",
    "crunchy": "ˈkrʌn.tʃi", "juicy": "ˈdʒuː.si", "greasy": "ˈɡriː.si", "nutritious": "njuːˈtrɪʃ.əs",
    "vegetarian": "ˌvedʒ.ɪˈteə.ri.ən", "vegan": "ˈviː.ɡən", "dairy": "ˈdeə.ri", "poultry": "ˈpəʊl.tri",
    "seafood": "ˈsiː.fuːd", "shellfish": "ˈʃel.fɪʃ", "beef": "biːf", "pork": "pɔːk",
    "lamb": "læm", "grain": "ɡreɪn", "wheat": "wiːt", "flour": "flaʊə",
    "rice": "raɪs", "noodles": "ˈnuː.dəlz", "bread": "bred", "pastry": "ˈpeɪ.stri",
    "butter": "ˈbʌt.ə", "cheese": "tʃiːz", "yogurt": "ˈjɒɡ.ət", "vegetable": "ˈvedʒ.tə.bəl",
    "spinach": "ˈspɪn.ɪtʃ", "broccoli": "ˈbrɒk.əl.i", "carrot": "ˈkær.ət", "cucumber": "ˈkjuː.kʌm.bə",
    "tomato": "təˈmɑː.təʊ", "potato": "pəˈteɪ.təʊ", "onion": "ˈʌn.jən", "garlic": "ˈɡɑː.lɪk",
    "mushroom": "ˈmʌʃ.ruːm", "fruit": "fruːt", "apple": "ˈæp.əl", "banana": "bəˈnɑː.nə",
    "orange": "ˈɒr.ɪndʒ", "grape": "ɡreɪp", "strawberry": "ˈstrɔː.bər.i", "pineapple": "ˈpaɪnˌæp.əl",
    "watermelon": "ˈwɔː.təˌmel.ən", "mango": "ˈmæŋ.ɡəʊ", "lemon": "ˈlem.ən", "spice": "spaɪs",
    "pepper": "ˈpep.ə", "salt": "sɒlt", "sugar": "ˈʃʊɡ.ə", "vinegar": "ˈvɪn.ɪ.ɡə",
    "olive": "ˈɒl.ɪv", "oil": "ɔɪl", "sauce": "sɔːs", "herb": "hɜːb",
    "cinnamon": "ˈsɪn.ə.mən", "ginger": "ˈdʒɪn.dʒə", "boil": "bɔɪl", "fry": "fraɪ",
    "bake": "beɪk", "grill": "ɡrɪl", "steam": "stiːm", "roast": "rəʊst",
    "simmer": "ˈsɪm.ə", "chop": "tʃɒp", "slice": "slaɪs", "peel": "piːl",
    "symptom": "ˈsɪmp.təm", "fever": "ˈfiː.və", "headache": "ˈhed.eɪk", "toothache": "ˈtuːθ.eɪk",
    "stomachache": "ˈstʌm.ək.eɪk", "cough": "kɒf", "throat": "θrəʊt", "nose": "nəʊz",
    "flu": "fluː", "allergy": "ˈæl.ə.dʒi", "asthma": "ˈæs.mə", "infection": "ɪnˈfek.ʃən",
    "inflammation": "ˌɪn.fləˈmeɪ.ʃən", "injury": "ˈɪn.dʒər.i", "wound": "wuːnd", "bruise": "bruːz",
    "scar": "skɑː", "fracture": "ˈfræk.tʃə", "sprain": "spreɪn", "burn": "bɜːn",
    "bleed": "bliːd", "faint": "feɪnt", "dizzy": "ˈdɪz.i", "nauseous": "ˈnɔː.zi.əs",
    "medicine": "ˈmed.ɪ.sən", "pill": "pɪl", "tablet": "ˈtæb.lət", "capsule": "ˈkæp.sjuːl",
    "syrup": "ˈsɪr.əp", "ointment": "ˈɔɪnt.mənt", "bandage": "ˈbæn.dɪdʒ", "plaster": "ˈplɑː.stə",
    "syringe": "sɪˈrɪndʒ", "injection": "ɪnˈdʒek.ʃən", "prescription": "prɪˈskrɪp.ʃən", "dosage": "ˈdəʊ.sɪdʒ",
    "painkiller": "ˈpeɪnˌkɪl.ə", "antibiotic": "ˌæn.ti.baɪˈɒt.ɪk", "vitamin": "ˈvɪt.ə.mɪn", "supplement": "ˈsʌp.lɪ.mənt",
    "pharmacy": "ˈfɑː.mə.si", "clinic": "ˈklɪn.ɪk", "hospital": "ˈhɒs.pɪ.təl", "ambulance": "ˈæm.bjə.ləns",
    "wheelchair": "ˈwiːl.tʃeə", "crutches": "ˈkrʌtʃ.ɪz", "stretcher": "ˈstretʃ.ə", "stethoscope": "ˈsteθ.ə.skəʊp",
    "thermometer": "θəˈmɒm.ɪ.tə", "blood": "blʌd", "pressure": "ˈpreʃ.ə", "heart": "hɑːt",
    "pulse": "pʌls", "ultrasound": "ˈʌl.trə.saʊnd", "surgery": "ˈsɜː.dʒər.i", "operation": "ˌɒp.ərˈeɪ.ʃən",
    "recover": "rɪˈkʌv.ə", "heal": "hiːl", "treat": "triːt", "cure": "kjʊə",
    "prevent": "prɪˈvent", "diagnose": "ˈdaɪ.əɡ.nəʊz", "examine": "ɪɡˈzæm.ɪn", "exercise": "ˈek.sə.saɪz",
    "workout": "ˈwɜːk.aʊt", "fitness": "ˈfɪt.nəs", "stamina": "ˈstæm.ɪ.nə", "muscle": "ˈmʌs.əl",
    "skeleton": "ˈskel.ɪ.tən", "lung": "lʌŋ", "liver": "ˈlɪv.ə", "kidney": "ˈkɪd.ni",
    "stomach": "ˈstʌm.ək", "brain": "breɪn", "vein": "veɪn", "artery": "ˈɑː.tər.i",
    "immune": "ɪˈmjuːn", "system": "ˈsɪs.təm", "metabolism": "məˈtæb.əl.ɪ.zəm",
    "supermarket": "ˈsuː.pəˌmɑː.kɪt", "boutique": "buːˈtiːk", "bakery": "ˈbeɪ.kər.i", "butcher": "ˈbʊtʃ.ə",
    "greengrocer": "ˈɡriːnˌɡrəʊ.sə", "florist": "ˈflɒr.ɪst", "stationery": "ˈsteɪ.ʃən.ər.i", "shopkeeper": "ˈʃɒpˌkiː.pə",
    "checkout": "ˈtʃek.aʊt", "aisle": "aɪl", "trolley": "ˈtrɒl.i", "basket": "ˈbɑː.skɪt",
    "shelf": "ʃelf", "counter": "ˈkaʊn.tə", "price": "praɪs", "barcode": "ˈbɑː.kəʊd",
    "receipt": "rɪˈsiːt", "invoice": "ˈɪn.vɔɪs", "warranty": "ˈwɒr.ən.ti", "guarantee": "ˌɡær.ənˈtiː",
    "refund": "ˈriː.fʌnd", "return": "rɪˈtɜːn", "discount": "ˈdɪs.kaʊnt", "bargain": "ˈbɑː.ɡɪn",
    "sale": "seɪl", "clearance": "ˈklɪə.rəns", "coupon": "ˈkuː.pɒn", "voucher": "ˈvaʊ.tʃə",
    "afford": "əˈfɔːd", "expensive": "ɪkˈspen.sɪv", "cheap": "tʃiːp", "reasonable": "ˈriː.zən.ə.bəl",
    "overpriced": "ˌəʊ.vəˈpraɪst", "costly": "ˈkɒst.li", "charge": "tʃɑːdʒ", "cash": "kæʃ",
    "coin": "kɔɪn", "banknote": "ˈbæŋk.nəʊt", "credit": "ˈkred.ɪt", "card": "kɑːd",
    "debit": "ˈdeb.ɪt", "wallet": "ˈwɒl.ɪt", "purse": "pɜːs", "expense": "ɪkˈspens",
    "saving": "ˈseɪ.vɪŋ", "spend": "spend", "waste": "weɪst", "invest": "ɪnˈvest",
    "borrow": "ˈbɒr.əʊ", "lend": "lend", "owe": "əʊ", "loan": "ləʊn",
    "account": "əˈkaʊnt", "deposit": "dɪˈpɒz.ɪt", "withdraw": "wɪðˈdrɔː", "balance": "ˈbæl.əns",
    "tip": "tɪp", "brand": "brænd", "label": "ˈleɪ.bəl", "quality": "ˈkwɒl.ə.ti",
    "quantity": "ˈkwɒn.tə.ti", "size": "saɪz", "medium": "ˈmiː.di.əm", "large": "lɑːdʒ",
    "fabric": "ˈfæb.rɪk", "cotton": "ˈkɒt.ən", "silk": "sɪlk", "leather": "ˈleð.ə",
    "wool": "wʊl", "plastic": "ˈplæs.tɪk", "packaging": "ˈpæk.ɪ.dʒɪŋ", "delivery": "dɪˈlɪv.ər.i",
    "order": "ˈɔː.də", "purchase": "ˈpɜː.tʃəs", "forecast": "ˈfɔː.kɑːst", "temperature": "ˈtem.prə.tʃə",
    "degree": "dɪˈɡriː", "celsius": "ˈsel.si.əs", "sunny": "ˈsʌn.i", "sunshine": "ˈsʌn.ʃaɪn",
    "cloudy": "ˈklaʊ.di", "overcast": "ˈəʊ.və.kɑːst", "clear": "klɪə", "rainy": "ˈreɪ.ni",
    "drizzle": "ˈdrɪz.əl", "shower": "ˈʃaʊə", "downpour": "ˈdaʊn.pɔː", "flood": "flʌd",
    "puddle": "ˈpʌd.əl", "rainbow": "ˈreɪn.bəʊ", "thunder": "ˈθʌn.də", "lightning": "ˈlaɪt.nɪŋ",
    "thunderstorm": "ˈθʌn.də.stɔːm", "windy": "ˈwɪn.di", "breeze": "briːz", "gale": "ɡeɪl",
    "gust": "ɡʌst", "hurricane": "ˈhʌr.ɪ.kən", "typhoon": "taɪˈfuːn", "tornado": "tɔːˈneɪ.dəʊ",
    "snowy": "ˈsnəʊ.i", "snowflake": "ˈsnəʊ.fleɪk", "blizzard": "ˈblɪz.əd", "frost": "frɒst",
    "hail": "heɪl", "foggy": "ˈfɒɡ.i", "mist": "mɪst", "dry": "draɪ",
    "heatwave": "ˈhiːt.weɪv", "freezing": "ˈfriː.zɪŋ", "chilly": "ˈtʃɪl.i", "mild": "maɪld",
    "warm": "wɔːm", "cool": "kuːl", "season": "ˈsiː.zən", "spring": "sprɪŋ",
    "summer": "ˈsʌm.ə", "autumn": "ˈɔː.təm", "winter": "ˈwɪn.tə", "nature": "ˈneɪ.tʃə",
    "horizon": "həˈraɪ.zən", "sunrise": "ˈsʌn.raɪz", "sunset": "ˈsʌn.set", "dawn": "dɔːn",
    "dusk": "dʌsk", "moonlight": "ˈmuːn.laɪt", "starlight": "ˈstɑː.laɪt", "ocean": "ˈəʊ.ʃən",
    "sea": "siː", "wave": "weɪv", "tide": "taɪd", "shore": "ʃɔː",
    "cliff": "klɪf", "hill": "hɪl", "meadow": "ˈmed.əʊ", "pond": "pɒnd",
    "stream": "striːm", "soil": "sɔɪl", "rock": "rɒk", "pebble": "ˈpeb.əl",
    "sand": "sænd", "mud": "mʌd", "plant": "plɑːnt", "tree": "triː",
    "leaf": "liːf", "root": "ruːt", "trunk": "trʌŋk", "bark": "bɑːk",
    "blossom": "ˈblɒs.əm", "petal": "ˈpet.əl", "seed": "siːd", "wildlife": "ˈwaɪld.laɪf",
    "mammal": "ˈmæm.əl", "reptile": "ˈrep.taɪl", "amphibian": "æmˈfɪb.i.ən", "insect": "ˈɪn.sekt",
    "vehicle": "ˈvɪə.kəl", "traffic": "ˈtræf.ɪk", "rush": "rʌʃ", "hour": "aʊə",
    "pedestrian": "pəˈdes.tri.ən", "sidewalk": "ˈsaɪd.wɔːk", "pavement": "ˈpeɪv.mənt", "crosswalk": "ˈkrɒs.wɔːk",
    "intersection": "ˌɪn.təˈsek.ʃən", "roundabout": "ˈraʊnd.ə.baʊt", "light": "laɪt", "sign": "saɪn",
    "speed": "spiːd", "limit": "ˈlɪm.ɪt", "highway": "ˈhaɪ.weɪ", "motorway": "ˈməʊ.tə.weɪ",
    "bridge": "brɪdʒ", "tunnel": "ˈtʌn.əl", "overpass": "ˈəʊ.və.pɑːs", "lane": "leɪn",
    "parking": "ˈpɑː.kɪŋ", "gas": "ɡæs", "station": "ˈsteɪ.ʃən", "petrol": "ˈpet.rəl",
    "diesel": "ˈdiː.zəl", "wheel": "wiːl", "tire": "taɪə", "brake": "breɪk",
    "steering": "ˈstɪə.rɪŋ", "seatbelt": "ˈsiːt.belt", "helmet": "ˈhel.mət", "horn": "hɔːn",
    "headlight": "ˈhed.laɪt", "windshield": "ˈwɪnd.ʃiːld", "bicycle": "ˈbaɪ.sɪ.kəl", "motorbike": "ˈməʊ.tə.baɪk",
    "scooter": "ˈskuː.tə", "car": "kɑː", "taxi": "ˈtæk.si", "bus": "bʌs",
    "tram": "træm", "subway": "ˈsʌb.weɪ", "underground": "ˌʌn.dəˈɡraʊnd", "train": "treɪn",
    "railway": "ˈreɪl.weɪ", "fare": "feə", "ticket": "ˈtɪk.ɪt", "commute": "kəˈmjuːt",
    "commuter": "kəˈmjuː.tə", "passenger": "ˈpæs.ən.dʒə", "conductor": "kənˈdʌk.tə", "cyclist": "ˈsaɪ.klɪst",
    "motorist": "ˈməʊ.tər.ɪst", "accident": "ˈæk.sɪ.dənt", "collision": "kəˈlɪʒ.ən", "breakdown": "ˈbreɪk.daʊn",
    "puncture": "ˈpʌŋk.tʃə", "fine": "faɪn", "license": "ˈlaɪ.səns", "downtown": "ˌdaʊnˈtaʊn",
    "outskirts": "ˈaʊt.skɜːts", "district": "ˈdɪs.trɪkt", "avenue": "ˈæv.ə.njuː", "boulevard": "ˈbuː.lə.vɑːd",
    "alley": "ˈæl.i", "square": "skweə", "fountain": "ˈfaʊn.tɪn", "skyscraper": "ˈskaɪˌskreɪ.pə",
    "apartment": "əˈpɑːt.mənt", "condominium": "ˌkɒn.dəˈmɪn.i.əm", "townhouse": "ˈtaʊn.haʊs", "cottage": "ˈkɒt.ɪdʒ",
    "theater": "ˈθɪə.tə", "cinema": "ˈsɪn.ə.mə", "botanical": "bəˈtæn.ɪ.kəl"
};

// Phonetic Grapheme-to-Phoneme fallback with primary stress (ˈ) for any uncatalogued word
function wordToPhoneticIPA(rawToken) {
    const clean = rawToken.toLowerCase().replace(/[^a-z']/g, '');
    if (!clean) return '';
    if (IPA_LEXICON[clean]) return IPA_LEXICON[clean];

    // Handle possessive 's or plural -s / past -ed / gerund -ing by stripping & converting root
    if (clean.endsWith("'s") && clean.length > 2) {
        const root = clean.slice(0, -2);
        const rootIpa = wordToPhoneticIPA(root);
        return rootIpa + (/[sʃzʒtʃdʒ]$/.test(rootIpa) ? 'ɪz' : /[ptkfθ]$/.test(rootIpa) ? 's' : 'z');
    }
    if (clean.endsWith('ing') && clean.length > 5) {
        const stem = clean.slice(0, -3);
        const candidate = IPA_LEXICON[stem] || IPA_LEXICON[stem + 'e'] || IPA_LEXICON[stem.slice(0, -1)];
        if (candidate) return candidate.replace(/ə$/, '') + '.ɪŋ';
    }
    if (clean.endsWith('ed') && clean.length > 4) {
        const stem = clean.slice(0, -2);
        const candidate = IPA_LEXICON[stem] || IPA_LEXICON[stem + 'e'] || IPA_LEXICON[stem.slice(0, -1)];
        if (candidate) {
            return candidate + (/[td]$/.test(candidate) ? '.ɪd' : /[pkfθsʃtʃ]$/.test(candidate) ? 't' : 'd');
        }
    }
    if (clean.endsWith('s') && !clean.endsWith('ss') && !clean.endsWith('ous') && !clean.endsWith('is') && clean.length > 3) {
        const singular = clean.endsWith('ies') ? clean.slice(0, -3) + 'y' : clean.slice(0, -1);
        if (IPA_LEXICON[singular]) {
            const base = IPA_LEXICON[singular];
            return base + (/[sʃzʒtʃdʒ]$/.test(base) ? 'ɪz' : /[ptkfθ]$/.test(base) ? 's' : 'z');
        }
    }

    let w = clean;
    // Silent initial clusters
    w = w.replace(/^kn/, 'n').replace(/^wr/, 'r').replace(/^gn/, 'n').replace(/^ps/, 's');
    // Common suffixes
    w = w.replace(/tion$/, 'ʃən')
         .replace(/sion$/, 'ʒən')
         .replace(/cian$/, 'ʃən')
         .replace(/tious$/, 'ʃəs')
         .replace(/cious$/, 'ʃəs')
         .replace(/ious$/, 'iəs')
         .replace(/ous$/, 'əs')
         .replace(/able$/, 'əbəl')
         .replace(/ible$/, 'əbəl')
         .replace(/ment$/, 'mənt')
         .replace(/ness$/, 'nəs')
         .replace(/less$/, 'ləs')
         .replace(/ful$/, 'fʊl')
         .replace(/ology$/, 'ɒlədʒi')
         .replace(/graphy$/, 'ɡrəfi')
         .replace(/ical$/, 'ɪkəl')
         .replace(/ity$/, 'əti')
         .replace(/ize$/, 'aɪz')
         .replace(/ise$/, 'aɪz')
         .replace(/ate$/, 'eɪt')
         .replace(/ive$/, 'ɪv')
         .replace(/ing$/, 'ɪŋ')
         .replace(/ly$/, 'li');

    // Magic-e long vowels
    w = w.replace(/a([bcdfghjklmnpqrstvwxyz])e$/, 'eɪ$1')
         .replace(/i([bcdfghjklmnpqrstvwxyz])e$/, 'aɪ$1')
         .replace(/o([bcdfghjklmnpqrstvwxyz])e$/, 'əʊ$1')
         .replace(/u([bcdfghjklmnpqrstvwxyz])e$/, 'juː$1');

    // Vowel & consonant digraphs
    w = w.replace(/igh/g, 'aɪ')
         .replace(/eigh/g, 'eɪ')
         .replace(/ough/g, 'ɔː')
         .replace(/augh/g, 'ɔː')
         .replace(/ee/g, 'iː')
         .replace(/ea/g, 'iː')
         .replace(/oo/g, 'uː')
         .replace(/ou/g, 'aʊ')
         .replace(/ow/g, 'əʊ')
         .replace(/ai/g, 'eɪ')
         .replace(/ay/g, 'eɪ')
         .replace(/oi/g, 'ɔɪ')
         .replace(/oy/g, 'ɔɪ')
         .replace(/au/g, 'ɔː')
         .replace(/aw/g, 'ɔː')
         .replace(/ar/g, 'ɑː')
         .replace(/or/g, 'ɔː')
         .replace(/er$/g, 'ə')
         .replace(/er/g, 'ɜː')
         .replace(/ir/g, 'ɜː')
         .replace(/ur/g, 'ɜː')
         .replace(/qu/g, 'kw')
         .replace(/ph/g, 'f')
         .replace(/sh/g, 'ʃ')
         .replace(/ch/g, 'tʃ')
         .replace(/th/g, 'θ')
         .replace(/wh/g, 'w')
         .replace(/ng/g, 'ŋ')
         .replace(/ck/g, 'k')
         .replace(/dge/g, 'dʒ')
         .replace(/ge$/g, 'dʒ')
         .replace(/ce$/g, 's')
         .replace(/c([eiy])/g, 's$1')
         .replace(/c/g, 'k')
         .replace(/g([eiy])/g, 'dʒ$1')
         .replace(/g/g, 'ɡ')
         .replace(/x/g, 'ks')
         .replace(/y$/g, 'i')
         .replace(/^y/g, 'j')
         .replace(/y/g, 'ɪ')
         .replace(/a/g, 'æ')
         .replace(/e/g, 'e')
         .replace(/i/g, 'ɪ')
         .replace(/o/g, 'ɒ')
         .replace(/u/g, 'ʌ')
         .replace(/([bdfɡklmnprstvz])\1+/g, '$1');

    // Add primary stress mark ˈ on multisyllabic words if not already marked
    const vowelGroups = w.match(/(iː|uː|ɑː|ɔː|ɜː|eɪ|aɪ|ɔɪ|aʊ|əʊ|ɪə|eə|ʊə|[æeɪɒʌəʊ])/g);
    if (vowelGroups && vowelGroups.length >= 2 && !w.includes('ˈ')) {
        const unstressedPrefix = w.match(/^(ɪn|ʌn|rɪ|dɪ|kən|prə|əb|ə)(.+)$/);
        if (unstressedPrefix && unstressedPrefix[2].length >= 3) {
            w = unstressedPrefix[1] + 'ˈ' + unstressedPrefix[2];
        } else {
            w = 'ˈ' + w;
        }
    }
    return w;
}

function generateAccurateIPA(phrase) {
    if (!phrase) return '';
    // Split by spaces or hyphens while preserving natural multi-word phrasing
    const tokens = phrase.trim().split(/[\s-]+/).filter(Boolean);
    const transcribed = tokens.map(tok => wordToPhoneticIPA(tok)).filter(Boolean);
    return `/${transcribed.join(' ')}/`;
}

// =========================================================================
// 1C. DIVERSE ACADEMIC IELTS 7.0-8.5 EXAMPLE SENTENCE GENERATOR
// =========================================================================
const IRREGULAR_VERBS = {
    "be": { s: "is", ing: "being", pp: "been" },
    "have": { s: "has", ing: "having", pp: "had" },
    "do": { s: "does", ing: "doing", pp: "done" },
    "go": { s: "goes", ing: "going", pp: "gone" },
    "take": { s: "takes", ing: "taking", pp: "taken" },
    "make": { s: "makes", ing: "making", pp: "made" },
    "get": { s: "gets", ing: "getting", pp: "gotten" },
    "give": { s: "gives", ing: "giving", pp: "given" },
    "find": { s: "finds", ing: "finding", pp: "found" },
    "think": { s: "thinks", ing: "thinking", pp: "thought" },
    "tell": { s: "tells", ing: "telling", pp: "told" },
    "become": { s: "becomes", ing: "becoming", pp: "become" },
    "show": { s: "shows", ing: "showing", pp: "shown" },
    "leave": { s: "leaves", ing: "leaving", pp: "left" },
    "feel": { s: "feels", ing: "feeling", pp: "felt" },
    "put": { s: "puts", ing: "putting", pp: "put" },
    "bring": { s: "brings", ing: "bringing", pp: "brought" },
    "begin": { s: "begins", ing: "beginning", pp: "begun" },
    "keep": { s: "keeps", ing: "keeping", pp: "kept" },
    "hold": { s: "holds", ing: "holding", pp: "held" },
    "write": { s: "writes", ing: "writing", pp: "written" },
    "stand": { s: "stands", ing: "standing", pp: "stood" },
    "hear": { s: "hears", ing: "hearing", pp: "heard" },
    "let": { s: "lets", ing: "letting", pp: "let" },
    "mean": { s: "means", ing: "meaning", pp: "meant" },
    "set": { s: "sets", ing: "setting", pp: "set" },
    "meet": { s: "meets", ing: "meeting", pp: "met" },
    "run": { s: "runs", ing: "running", pp: "run" },
    "pay": { s: "pays", ing: "paying", pp: "paid" },
    "sit": { s: "sits", ing: "sitting", pp: "sat" },
    "speak": { s: "speaks", ing: "speaking", pp: "spoken" },
    "lie": { s: "lies", ing: "lying", pp: "lain" },
    "lead": { s: "leads", ing: "leading", pp: "led" },
    "read": { s: "reads", ing: "reading", pp: "read" },
    "grow": { s: "grows", ing: "growing", pp: "grown" },
    "lose": { s: "loses", ing: "losing", pp: "lost" },
    "fall": { s: "falls", ing: "falling", pp: "fallen" },
    "send": { s: "sends", ing: "sending", pp: "sent" },
    "build": { s: "builds", ing: "building", pp: "built" },
    "understand": { s: "understands", ing: "understanding", pp: "understood" },
    "draw": { s: "draws", ing: "drawing", pp: "drawn" },
    "break": { s: "breaks", ing: "breaking", pp: "broken" },
    "spend": { s: "spends", ing: "spending", pp: "spent" },
    "cut": { s: "cuts", ing: "cutting", pp: "cut" },
    "rise": { s: "rises", ing: "rising", pp: "risen" },
    "drive": { s: "drives", ing: "driving", pp: "driven" },
    "buy": { s: "buys", ing: "buying", pp: "bought" },
    "wear": { s: "wears", ing: "wearing", pp: "worn" },
    "choose": { s: "chooses", ing: "choosing", pp: "chosen" },
    "seek": { s: "seeks", ing: "seeking", pp: "sought" },
    "throw": { s: "throws", ing: "throwing", pp: "thrown" },
    "catch": { s: "catches", ing: "catching", pp: "caught" },
    "teach": { s: "teaches", ing: "teaching", pp: "taught" },
    "eat": { s: "eats", ing: "eating", pp: "eaten" },
    "sell": { s: "sells", ing: "selling", pp: "sold" },
    "fight": { s: "fights", ing: "fighting", pp: "fought" },
    "bear": { s: "bears", ing: "bearing", pp: "borne" },
    "beat": { s: "beats", ing: "beating", pp: "beaten" },
    "blow": { s: "blows", ing: "blowing", pp: "blown" },
    "burn": { s: "burns", ing: "burning", pp: "burned" },
    "cast": { s: "casts", ing: "casting", pp: "cast" },
    "come": { s: "comes", ing: "coming", pp: "come" },
    "cost": { s: "costs", ing: "costing", pp: "cost" },
    "deal": { s: "deals", ing: "dealing", pp: "dealt" },
    "dig": { s: "digs", ing: "digging", pp: "dug" },
    "drink": { s: "drinks", ing: "drinking", pp: "drunk" },
    "feed": { s: "feeds", ing: "feeding", pp: "fed" },
    "flee": { s: "flees", ing: "fleeing", pp: "fled" },
    "fly": { s: "flies", ing: "flying", pp: "flown" },
    "forbid": { s: "forbids", ing: "forbidding", pp: "forbidden" },
    "forget": { s: "forgets", ing: "forgetting", pp: "forgotten" },
    "forgive": { s: "forgives", ing: "forgiving", pp: "forgiven" },
    "freeze": { s: "freezes", ing: "freezing", pp: "frozen" },
    "hang": { s: "hangs", ing: "hanging", pp: "hung" },
    "hide": { s: "hides", ing: "hiding", pp: "hidden" },
    "hit": { s: "hits", ing: "hitting", pp: "hit" },
    "hurt": { s: "hurts", ing: "hurting", pp: "hurt" },
    "know": { s: "knows", ing: "knowing", pp: "known" },
    "lay": { s: "lays", ing: "laying", pp: "laid" },
    "lend": { s: "lends", ing: "lending", pp: "lent" },
    "light": { s: "lights", ing: "lighting", pp: "lit" },
    "overcome": { s: "overcomes", ing: "overcoming", pp: "overcome" },
    "oversee": { s: "oversees", ing: "overseeing", pp: "overseen" },
    "quit": { s: "quits", ing: "quitting", pp: "quit" },
    "ride": { s: "rides", ing: "riding", pp: "ridden" },
    "ring": { s: "rings", ing: "ringing", pp: "rung" },
    "see": { s: "sees", ing: "seeing", pp: "seen" },
    "shake": { s: "shakes", ing: "shaking", pp: "shaken" },
    "shine": { s: "shines", ing: "shining", pp: "shone" },
    "shoot": { s: "shoots", ing: "shooting", pp: "shot" },
    "shut": { s: "shuts", ing: "shutting", pp: "shut" },
    "sing": { s: "sings", ing: "singing", pp: "sung" },
    "sink": { s: "sinks", ing: "sinking", pp: "sunk" },
    "sleep": { s: "sleeps", ing: "sleeping", pp: "slept" },
    "slide": { s: "slides", ing: "sliding", pp: "slid" },
    "split": { s: "splits", ing: "splitting", pp: "split" },
    "spread": { s: "spreads", ing: "spreading", pp: "spread" },
    "steal": { s: "steals", ing: "stealing", pp: "stolen" },
    "stick": { s: "sticks", ing: "sticking", pp: "stuck" },
    "strike": { s: "strikes", ing: "striking", pp: "struck" },
    "strive": { s: "strives", ing: "striving", pp: "striven" },
    "swear": { s: "swears", ing: "swearing", pp: "sworn" },
    "sweep": { s: "sweeps", ing: "sweeping", pp: "swept" },
    "swim": { s: "swims", ing: "swimming", pp: "swum" },
    "swing": { s: "swings", ing: "swinging", pp: "swung" },
    "tear": { s: "tears", ing: "tearing", pp: "torn" },
    "undergo": { s: "undergoes", ing: "undergoing", pp: "undergone" },
    "undertake": { s: "undertakes", ing: "undertaking", pp: "undertaken" },
    "uphold": { s: "upholds", ing: "upholding", pp: "upheld" },
    "wake": { s: "wakes", ing: "waking", pp: "woken" },
    "win": { s: "wins", ing: "winning", pp: "won" },
    "wind": { s: "winds", ing: "winding", pp: "wound" },
    "withdraw": { s: "withdraws", ing: "withdrawing", pp: "withdrawn" },
    "withstand": { s: "withstands", ing: "withstanding", pp: "withstood" }
};

function conjugatePhrase(phrase, form) {
    const parts = phrase.trim().split(/\s+/);
    const head = parts[0].toLowerCase();
    const rest = parts.slice(1).join(' ');
    let conjugated = parts[0];

    if (IRREGULAR_VERBS[head]) {
        conjugated = IRREGULAR_VERBS[head][form];
    } else if (form === 's') {
        if (/(s|sh|ch|x|z|o)$/i.test(head)) conjugated = head + 'es';
        else if (/[^aeiou]y$/i.test(head)) conjugated = head.slice(0, -1) + 'ies';
        else conjugated = head + 's';
    } else if (form === 'ing') {
        if (head.endsWith('ie')) conjugated = head.slice(0, -2) + 'ying';
        else if (head.endsWith('e') && !head.endsWith('ee') && !head.endsWith('oe') && !head.endsWith('ye')) {
            conjugated = head.slice(0, -1) + 'ing';
        } else {
            conjugated = head + 'ing';
        }
    } else if (form === 'pp') {
        if (head.endsWith('e')) conjugated = head + 'd';
        else if (/[^aeiou]y$/i.test(head)) conjugated = head.slice(0, -1) + 'ied';
        else conjugated = head + 'ed';
    }

    return rest ? `${conjugated} ${rest}` : conjugated;
}

function formatAcademicNoun(noun) {
    const lower = noun.toLowerCase().trim();
    const uncountableOrPlural = /(s|tion|sion|ment|ness|ity|ism|ance|ence|ship|hood|ing|ure|acy|logy|graphy|ics)$/.test(lower) ||
        /^(water|air|rice|sugar|salt|butter|cheese|milk|meat|beef|pork|seafood|poultry|flour|bread|furniture|luggage|baggage|equipment|machinery|software|hardware|data|information|knowledge|research|evidence|advice|progress|traffic|weather|pollution|poverty|wealth|health|education|unemployment|inflation|legislation|infrastructure|biodiversity|wildlife|scenery|garbage|rubbish|waste|sewage|timber|coal|petroleum|electricity|radiation|gravity|oxygen|carbon|money|cash|currency|credit|debt|taxation|welfare|justice|freedom|peace|happiness|anxiety|stress|fatigue|insomnia|hygiene|nutrition|obesity|malnutrition|tourism|ecotourism|globalization|urbanization|automation|digitization|censorship|propaganda|corruption|bribery|fraud|theft|vandalism|arson|smuggling|treason|espionage|litigation|arbitration|mediation|jurisprudence|governance|sovereignty|autonomy|bureaucracy|transparency|accountability|diplomacy|folklore|mythology|archaeology|architecture|literature|poetry|cuisine|etiquette|hospitality|superstition|philosophy|morality|bilingualism|dna|hair|grass|soil|sand|mud|fog|mist|frost|hail|thunder|lightning|sunshine|moonlight|starlight)$/.test(lower);

    if (uncountableOrPlural) {
        return noun;
    }
    const needsAn = /^[aeiou]/i.test(lower) && !/^(uni|use|eu|one)/i.test(lower);
    return `${needsAn ? 'an' : 'a'} ${noun}`;
}

function sanitizePhrasePronouns(phrase) {
    return phrase
        .replace(/\bone's\b/gi, 'their')
        .replace(/\bsomeone's\b/gi, "another person's")
        .replace(/\bsomeone\b/gi, 'colleagues')
        .replace(/\boneself\b/gi, 'themselves');
}

const ACADEMIC_VERB_TEMPLATES = [
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `Recent empirical studies demonstrate that policymakers must ${w} key mechanisms within ${tEn.toLowerCase()}.`,
        exampleVi: `Các nghiên cứu thực nghiệm gần đây chỉ ra rằng các nhà hoạch định chính sách phải ${m} những cơ chế cốt lõi trong lĩnh vực ${tVi.toLowerCase()}.`
    }),
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `Failure to effectively ${w} underlying structural factors can severely impede progress in ${tEn.toLowerCase()}.`,
        exampleVi: `Việc không thể ${m} một cách hiệu quả các yếu tố cấu trúc nền tảng có thể cản trở nghiêm trọng sự tiến bộ trong ${tVi.toLowerCase()}.`
    }),
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `Contemporary scholars increasingly ${w} emerging global trends to formulate evidence-based frameworks.`,
        exampleVi: `Các học giả đương đại ngày càng chú trọng ${m} những xu hướng toàn cầu mới nổi nhằm xây dựng các khung chính sách dựa trên bằng chứng.`
    }),
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `By ${vIng} critical variables at an early stage, institutions can achieve more equitable outcomes in ${tEn.toLowerCase()}.`,
        exampleVi: `Bằng cách ${m} các biến số then chốt ngay từ giai đoạn đầu, các tổ chức có thể đạt được kết quả công bằng hơn trong ${tVi.toLowerCase()}.`
    }),
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `A growing body of academic literature examines how international initiatives ${w} long-term developments in ${tEn.toLowerCase()}.`,
        exampleVi: `Ngày càng nhiều tài liệu học thuật phân tích cách các sáng kiến quốc tế ${m} những bước phát triển dài hạn của ${tVi.toLowerCase()}.`
    }),
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `This analytical framework ${v3} the intricate relationship between public governance and ${tEn.toLowerCase()}.`,
        exampleVi: `Khung phân tích này ${m} mối quan hệ phức tạp giữa quản trị công và lĩnh vực ${tVi.toLowerCase()}.`
    }),
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `Unless regulatory bodies take decisive steps to ${w} systemic inefficiencies, socioeconomic disparities will widen.`,
        exampleVi: `Trừ khi các cơ quan quản lý thực hiện những bước đi quyết liệt để ${m} sự kém hiệu quả mang tính hệ thống, bất bình đẳng kinh tế - xã hội sẽ gia tăng.`
    }),
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `Historical evidence indicates that societies which consistently ${w} core reforms sustain higher levels of stability.`,
        exampleVi: `Bằng chứng lịch sử cho thấy những xã hội kiên trì ${m} các cải cách cốt lõi luôn duy trì mức độ ổn định cao hơn.`
    }),
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `In IELTS Writing Task 2, candidates often discuss how governments should ${w} pressing challenges in ${tEn.toLowerCase()}.`,
        exampleVi: `Trong bài thi IELTS Writing Task 2, thí sinh thường thảo luận về cách chính phủ nên ${m} những thách thức cấp bách thuộc chủ đề ${tVi.toLowerCase()}.`
    }),
    (w, v3, vIng, tEn, tVi, m) => ({
        example: `Leading specialists in ${tEn.toLowerCase()} contend that targeted interventions can ${w} adverse outcomes.`,
        exampleVi: `Các chuyên gia hàng đầu về ${tVi.toLowerCase()} cho rằng những biện pháp can thiệp có trọng tâm có thể ${m} các hệ quả bất lợi.`
    })
];

const ACADEMIC_NOUN_TEMPLATES = [
    (w, np, tEn, tVi, m) => ({
        example: `A comprehensive evaluation of ${np} reveals profound implications for contemporary ${tEn.toLowerCase()}.`,
        exampleVi: `Một đánh giá toàn diện về ${m} cho thấy những hệ quả sâu sắc đối với lĩnh vực ${tVi.toLowerCase()} đương đại.`
    }),
    (w, np, tEn, tVi, m) => ({
        example: `In recent decades, ${np} has emerged as a central subject of scholarly inquiry within ${tEn.toLowerCase()}.`,
        exampleVi: `Trong những thập kỷ gần đây, ${m} đã nổi lên như một trọng tâm nghiên cứu học thuật trong lĩnh vực ${tVi.toLowerCase()}.`
    }),
    (w, np, tEn, tVi, m) => ({
        example: `Policymakers must carefully assess the long-term impact of ${np} on sustainable national development.`,
        exampleVi: `Các nhà hoạch định chính sách cần đánh giá thận trọng tác động dài hạn của ${m} đối với sự phát triển bền vững của quốc gia.`
    }),
    (w, np, tEn, tVi, m) => ({
        example: `Empirical research suggests that ${np} plays an instrumental role in shaping outcomes across ${tEn.toLowerCase()}.`,
        exampleVi: `Nghiên cứu thực nghiệm chỉ ra rằng ${m} đóng vai trò then chốt trong việc định hình kết quả ở lĩnh vực ${tVi.toLowerCase()}.`
    }),
    (w, np, tEn, tVi, m) => ({
        example: `Without adequate strategic investment in ${np}, modern societies risk encountering severe structural bottlenecks.`,
        exampleVi: `Nếu thiếu sự đầu tư chiến lược thỏa đáng vào ${m}, các xã hội hiện đại có nguy cơ đối mặt với những điểm nghẽn cấu trúc nghiêm trọng.`
    }),
    (w, np, tEn, tVi, m) => ({
        example: `The correlation between ${np} and overall societal well-being is extensively documented in peer-reviewed journals.`,
        exampleVi: `Mối tương quan giữa ${m} và phúc lợi tổng thể của xã hội được ghi nhận rộng rãi trong các tạp chí bình duyệt khoa học.`
    }),
    (w, np, tEn, tVi, m) => ({
        example: `Addressing complex challenges associated with ${np} necessitates coordinated international cooperation.`,
        exampleVi: `Việc giải quyết các thách thức phức tạp gắn liền với ${m} đòi hỏi sự hợp tác quốc tế đồng bộ.`
    }),
    (w, np, tEn, tVi, m) => ({
        example: `Contemporary analysts emphasize that ${np} cannot be examined in isolation from broader socioeconomic forces.`,
        exampleVi: `Các nhà phân tích đương đại nhấn mạnh rằng ${m} không thể được xem xét tách rời khỏi các động lực kinh tế - xã hội rộng lớn hơn.`
    }),
    (w, np, tEn, tVi, m) => ({
        example: `Public discourse surrounding ${np} frequently highlights the delicate balance between efficiency and social equity.`,
        exampleVi: `Các cuộc thảo luận công chúng xoay quanh ${m} thường nêu bật sự cân bằng tinh tế giữa tính hiệu quả và công bằng xã hội.`
    }),
    (w, np, tEn, tVi, m) => ({
        example: `A nuanced understanding of ${np} is indispensable for formulating effective reforms in ${tEn.toLowerCase()}.`,
        exampleVi: `Sự am hiểu sâu sắc về ${m} là yếu tố không thể thiếu để xây dựng các cải cách hiệu quả trong ${tVi.toLowerCase()}.`
    })
];

const ACADEMIC_ADJ_TEMPLATES = [
    (w, adjNp, tEn, tVi, m) => ({
        example: `Adopting ${adjNp} approach is widely regarded as essential for resolving complex dilemmas in ${tEn.toLowerCase()}.`,
        exampleVi: `Việc áp dụng một cách tiếp cận ${m} được xem là thiết yếu để giải quyết các tình thế tiến thoái lưỡng nan trong ${tVi.toLowerCase()}.`
    }),
    (w, adjNp, tEn, tVi, m) => ({
        example: `Recent longitudinal findings underscore the increasingly ${w} nature of global shifts in ${tEn.toLowerCase()}.`,
        exampleVi: `Các phát hiện nghiên cứu dài hạn gần đây nhấn mạnh bản chất ngày càng ${m} của những chuyển dịch toàn cầu trong ${tVi.toLowerCase()}.`
    }),
    (w, adjNp, tEn, tVi, m) => ({
        example: `When conditions become ${w}, regulatory authorities must implement adaptive safeguards to preserve stability.`,
        exampleVi: `Khi các điều kiện trở nên ${m}, các cơ quan quản lý phải triển khai các biện pháp bảo vệ thích ứng nhằm duy trì sự ổn định.`
    }),
    (w, adjNp, tEn, tVi, m) => ({
        example: `Analysts caution that ${adjNp} trajectory within ${tEn.toLowerCase()} could generate far-reaching consequences.`,
        exampleVi: `Các nhà phân tích cảnh báo rằng một quỹ đạo ${m} trong lĩnh vực ${tVi.toLowerCase()} có thể tạo ra những hệ quả sâu rộng.`
    }),
    (w, adjNp, tEn, tVi, m) => ({
        example: `Peer-reviewed evidence confirms that ${adjNp} framework substantially enhances institutional resilience.`,
        exampleVi: `Bằng chứng khoa học xác nhận rằng một khung chính sách ${m} giúp nâng cao đáng kể khả năng phục hồi của thể chế.`
    }),
    (w, adjNp, tEn, tVi, m) => ({
        example: `Cross-national comparisons illustrate how ${adjNp} perspective shapes public policy in ${tEn.toLowerCase()}.`,
        exampleVi: `Các so sánh xuyên quốc gia minh họa cách một góc nhìn ${m} định hình chính sách công trong ${tVi.toLowerCase()}.`
    }),
    (w, adjNp, tEn, tVi, m) => ({
        example: `Scholars remain divided over whether ${adjNp} strategy can adequately mitigate structural inequalities.`,
        exampleVi: `Các học giả vẫn còn nhiều ý kiến trái chiều về việc liệu một chiến lược ${m} có thể giảm thiểu thỏa đáng bất bình đẳng cấu trúc hay không.`
    }),
    (w, adjNp, tEn, tVi, m) => ({
        example: `In the context of ${tEn.toLowerCase()}, maintaining ${adjNp} standard is paramount for sustainable progress.`,
        exampleVi: `Trong bối cảnh của ${tVi.toLowerCase()}, việc duy trì một tiêu chuẩn ${m} đóng vai trò tối quan trọng cho sự phát triển bền vững.`
    })
];

const ACADEMIC_COLLOCATION_TEMPLATES = [
    (w, tEn, tVi, m) => ({
        example: `Governments and international institutions must collaborate closely to ${w} in an increasingly interconnected world.`,
        exampleVi: `Chính phủ và các tổ chức quốc tế cần hợp tác chặt chẽ để ${m} trong một thế giới ngày càng gắn kết.`
    }),
    (w, tEn, tVi, m) => ({
        example: `A primary objective of contemporary policy reform in ${tEn.toLowerCase()} is to ${w} without compromising social equity.`,
        exampleVi: `Mục tiêu hàng đầu của cải cách chính sách đương đại trong lĩnh vực ${tVi.toLowerCase()} là ${m} mà không làm tổn hại đến công bằng xã hội.`
    }),
    (w, tEn, tVi, m) => ({
        example: `Longitudinal studies confirm that decisive initiatives to ${w} yield measurable socioeconomic dividends.`,
        exampleVi: `Các nghiên cứu dài hạn xác nhận rằng những sáng kiến quyết liệt nhằm ${m} mang lại lợi ích kinh tế - xã hội rõ rệt.`
    }),
    (w, tEn, tVi, m) => ({
        example: `Failure to ${w} promptly may exacerbate existing vulnerabilities across both developed and emerging economies.`,
        exampleVi: `Việc không thể ${m} kịp thời có thể làm trầm trọng thêm những điểm yếu hiện hữu ở cả các nền kinh tế phát triển lẫn mới nổi.`
    }),
    (w, tEn, tVi, m) => ({
        example: `Experts emphasize that multi-stakeholder partnerships are indispensable if societies wish to ${w} sustainably.`,
        exampleVi: `Các chuyên gia nhấn mạnh rằng quan hệ đối tác đa bên là không thể thiếu nếu các xã hội muốn ${m} một cách bền vững.`
    }),
    (w, tEn, tVi, m) => ({
        example: `Strategic public investment enables municipal authorities to ${w} while fostering long-term community resilience.`,
        exampleVi: `Đầu tư công chiến lược giúp chính quyền địa phương có thể ${m}, đồng thời nuôi dưỡng khả năng phục hồi dài hạn của cộng đồng.`
    }),
    (w, tEn, tVi, m) => ({
        example: `Empirical evidence demonstrates that proactive measures designed to ${w} consistently outperform reactive policies.`,
        exampleVi: `Bằng chứng thực nghiệm chứng minh rằng các biện pháp chủ động được thiết kế để ${m} luôn hiệu quả hơn các chính sách mang tính đối phó.`
    }),
    (w, tEn, tVi, m) => ({
        example: `In IELTS Academic Writing, candidates can argue that stricter legislation is required to ${w} effectively.`,
        exampleVi: `Trong bài thi IELTS Academic Writing, thí sinh có thể lập luận rằng cần có luật pháp nghiêm ngặt hơn để ${m} một cách hiệu quả.`
    })
];

function buildContextualExample(courseId, topicNameEn, topicNameVi, word, pos, meaning, seedIndex = 0) {
    const cleanMeaning = meaning.replace(/\([^)]*\)/g, '').split(/[;,]/)[0].trim();

    if (courseId === 'ielts_collocations') {
        const tpl = ACADEMIC_COLLOCATION_TEMPLATES[seedIndex % ACADEMIC_COLLOCATION_TEMPLATES.length];
        return tpl(word, topicNameEn, topicNameVi, cleanMeaning);
    }

    if (courseId === 'phrasal_idioms') {
        const phrased = sanitizePhrasePronouns(word);
        const lower = phrased.toLowerCase();

        if (pos === 'phrasal verb') {
            const vIng = conjugatePhrase(phrased, 'ing');
            const v3 = conjugatePhrase(phrased, 's');
            const pvTemplates = [
                {
                    example: `In formal discussions regarding ${topicNameEn.toLowerCase()}, professionals frequently need to ${phrased} complex challenges systematically.`,
                    exampleVi: `Trong các cuộc thảo luận chuyên môn về ${topicNameVi.toLowerCase()}, các chuyên gia thường xuyên phải ${cleanMeaning} những thách thức phức tạp một cách có hệ thống.`
                },
                {
                    example: `Successful organizations distinguish themselves by ${vIng} critical responsibilities before minor setbacks escalate.`,
                    exampleVi: `Các tổ chức thành công tạo nên sự khác biệt bằng cách ${cleanMeaning} những trách nhiệm then chốt trước khi các trở ngại nhỏ leo thang.`
                },
                {
                    example: `Recent case studies illustrate how an effective leader ${v3} emerging obstacles in ${topicNameEn.toLowerCase()}.`,
                    exampleVi: `Các nghiên cứu điển hình gần đây minh họa cách một nhà lãnh đạo hiệu quả ${cleanMeaning} những trở ngại mới phát sinh trong ${topicNameVi.toLowerCase()}.`
                },
                {
                    example: `During IELTS Speaking Part 3, candidates sound remarkably natural when explaining how people ${phrased} modern pressures.`,
                    exampleVi: `Trong phần thi IELTS Speaking Part 3, thí sinh sẽ diễn đạt tự nhiên hơn hẳn khi giải thích cách mọi người ${cleanMeaning} các áp lực hiện đại.`
                }
            ];
            return pvTemplates[seedIndex % pvTemplates.length];
        }

        // Idioms: classify as proverb/full clause, adverbial, noun phrase, or verb phrase
        const isClausalProverb = /^(rome wasn't|practice makes|where there's|time flies|time will|better late|every cloud|actions speak|easier said|a picture is|it goes without|needless to|money talks|money doesn't|the buck stops|an apple a day|early to bed|no pain|prevention is|laughter is|healthy mind|cleanliness is|old habits|blood is thicker|birds of a feather|opposites attract|beauty is in|survival of|law of the jungle)/i.test(lower);
        const isAdverbial = /^(once in|around the clock|in the nick|against the clock|at the eleventh|behind the times|ahead of|on the spur|in the long|in the short|for the time|from time|every now|day in|around the corner|just around|in a flash|in the blink|at a snail|on time|in good time|until the cows|for ages|from dawn|twenty-four|year round|long overdue|past their|in their prime|young at heart|over the hill|on borrowed|on top of|in stitches|on the fence|at wit's|out of their|by and large|all things|at the end|when all is|on the whole|to a certain|behind closed|off the record|on the record|in a nutshell|in one ear|loud and clear|crystal clear|in the red|in the black|by the book|above board|under the table|on the house|on a shoestring|at a premium|in the pink|out of shape|on the mend|under the knife|clean and sober|on the wagon|wide awake|fast asleep|at death's|safe and sound|against all odds|by leaps|in full swing|on a roll|smooth sailing|second to none|sharp as|quick on|alive and kicking|hale and hearty|fit as|full of beans|dead tired|worn out|fresh as|bright-eyed|bursting with|full of life|sick and tired)/i.test(lower);
        const isNounPhrase = /^(a |an |the |piece of|cream of|sky is|silver bullet|one-size|trial and|state of|cutting edge|grey area|black and|acid test|litmus test|yardstick|benchmark|turning point|quantum leap|drop in|needle in|elephant in|can of|pandora's|achilles'|wake-up|writing on|light at|breath of|game changer|paradigm shift|grassroots|ivory tower|real world|window dressing|smoke and|lip service|red herring|straw man|slippery slope|catch-22|common ground|give and|win-win|zero-sum|comfort zone|culture shock|home away|creature comforts|hustle and|peace and|concrete jungle|melting pot|generation gap|flesh and|first impression|trailblazer|stepping stone|milestone|end in|means to|golden|window of|second chance|fresh start|clean slate|crack of|early bird|night owl|better days|dog days|indian summer|ticking time|race against|heavy heart|last straw|butterflies in|cold feet|blessing in|heart of|poker face|sour grapes|mixed feelings|two minds|change of|gut feeling|sixth sense|peace of|weight off|sound mind|sharp mind|fish out|black sheep|lone wolf|social butterfly|life and soul|wet blanket|party pooper|couch potato|eager beaver|dark horse|word of|slip of|tip of|small talk|heart-to-heart|plain speaking|white lie|open secret|broken record|devil's advocate|food for|gift of|smooth talker|nest egg|bottom line|ballpark|red tape|white-collar|blue-collar|nine-to-five|rat race|dead-end|pink slip|big cheese|fat cat|loan shark|bang for|highway robbery|dutch treat|old money|new money|rags to|cash cow|white elephant|lame duck|wildcat strike|work-to-rule|level playing|oiled machine|bottle neck|unfinished business|hard sell|soft sell|window shopping|rubber stamp|raw deal|clean bill|picture of|second wind|new lease|bitter pill|taste of|just what|splitting headache|racking cough|chain smoker|sweet tooth|junk food|square meal|beauty sleep|heavy sleeper|light sleeper|prime of|spring in|creature of|second nature|mind over|nerves of|pain in|marathon effort)/i.test(lower);

        if (isClausalProverb) {
            return {
                example: `As the well-known English saying goes, "${phrased}"—a principle that frequently applies to ${topicNameEn.toLowerCase()}.`,
                exampleVi: `Như câu ngạn ngữ tiếng Anh nổi tiếng thường nhắc: "${phrased}" (${cleanMeaning}) — một nguyên lý thường đúng trong ${topicNameVi.toLowerCase()}.`
            };
        }
        if (isAdverbial) {
            return {
                example: `Experienced commentators often note that meaningful transformation in ${topicNameEn.toLowerCase()} occurs ${phrased}.`,
                exampleVi: `Các nhà bình luận giàu kinh nghiệm thường nhận xét rằng những chuyển biến ý nghĩa trong ${topicNameVi.toLowerCase()} diễn ra theo cách: ${cleanMeaning}.`
            };
        }
        if (isNounPhrase) {
            const needsArticle = !/^(a |an |the |two |mixed |better |dog |golden |early |night |old |new |rags |cold |sour |small |white |open |broken |devil's |food |red |white-|blue-|nine-|pink |big |fat |loan |bang |highway |dutch |cash |wildcat |work-|oiled |bottle |unfinished |hard |soft |window |rubber |raw |clean |picture |second |new |bitter |taste |just |splitting |racking |chain |sweet |junk |square |beauty |heavy |light |prime |spring |creature |mind |nerves |pain |marathon |trial |state |cutting |grey |black |acid |litmus |yardstick|benchmark|turning |quantum |drop |needle |elephant |can |pandora's|achilles'|wake-up|writing |light |breath |game |paradigm |grassroots|ivory |real |window |smoke |lip |straw |slippery |catch-22|common |give |win-win|zero-sum|comfort |culture |home |creature |hustle |peace |concrete |melting |generation |flesh |first |trailblazer|stepping |milestone|end |means )/i.test(lower);
            const npIdiom = needsArticle ? `a ${phrased}` : phrased;
            return {
                example: `Many analysts describe rapid developments in ${topicNameEn.toLowerCase()} as ${npIdiom}, highlighting their multifaceted impact.`,
                exampleVi: `Nhiều nhà phân tích ví những bước phát triển nhanh chóng trong ${topicNameVi.toLowerCase()} như "${cleanMeaning}", qua đó nhấn mạnh tác động đa chiều của chúng.`
            };
        }
        // Default: Verb-phrase idiom
        return {
            example: `To achieve sustainable excellence in ${topicNameEn.toLowerCase()}, dedicated individuals consistently strive to ${phrased}.`,
            exampleVi: `Để đạt được sự xuất sắc bền vững trong ${topicNameVi.toLowerCase()}, những cá nhân tận tâm luôn nỗ lực ${cleanMeaning}.`
        };
    }

    if (pos === 'verb') {
        const v3 = conjugatePhrase(word, 's');
        const vIng = conjugatePhrase(word, 'ing');
        const tpl = ACADEMIC_VERB_TEMPLATES[seedIndex % ACADEMIC_VERB_TEMPLATES.length];
        return tpl(word, v3, vIng, topicNameEn, topicNameVi, cleanMeaning);
    }

    if (pos === 'adj') {
        const needsAn = /^[aeiou]/i.test(word) && !/^(uni|use|eu|one)/i.test(word);
        const adjNp = `${needsAn ? 'an' : 'a'} ${word}`;
        const tpl = ACADEMIC_ADJ_TEMPLATES[seedIndex % ACADEMIC_ADJ_TEMPLATES.length];
        return tpl(word, adjNp, topicNameEn, topicNameVi, cleanMeaning);
    }

    const np = formatAcademicNoun(word);
    const tpl = ACADEMIC_NOUN_TEMPLATES[seedIndex % ACADEMIC_NOUN_TEMPLATES.length];
    return tpl(word, np, topicNameEn, topicNameVi, cleanMeaning);
}

// Hydrate all 5 Courses using 100% unique seed items per topic (no artificial repetition)
function buildVocabularyDatabase() {
    const result = [];
    let globalCounter = 1;

    const SEED_MAP = {
        'basic_1000': BASIC_1000_SEEDS,
        'ielts_basic': IELTS_BASIC_SEEDS,
        'ielts_collocations': COLLOCATIONS_400_SEEDS,
        'ielts_advanced': IELTS_ADVANCED_SEEDS,
        'phrasal_idioms': PHRASAL_IDIOMS_SEEDS
    };

    COURSES_CONFIG.forEach(course => {
        const courseSeeds = SEED_MAP[course.id] || {};
        let courseUniqueCount = 0;

        course.topics.forEach((topic, tIdx) => {
            const rawList = courseSeeds[topic.id] || [];
            const seenInTopic = new Set();
            let topicItemIndex = 0;

            for (let i = 0; i < rawList.length; i++) {
                const raw = rawList[i];
                const parts = raw.split('|');
                let word = '', pos = 'vocab', meaning = '';

                if (parts.length === 2) {
                    // Collocation format: "collocation|meaning"
                    word = parts[0].trim();
                    pos = 'collocation';
                    meaning = parts[1].trim();
                } else {
                    word = (parts[0] || '').trim();
                    pos = (parts[1] || 'noun').trim();
                    meaning = (parts[2] || '').trim();
                }

                const normKey = word.toLowerCase();
                if (!word || seenInTopic.has(normKey)) continue;
                seenInTopic.add(normKey);
                topicItemIndex += 1;
                courseUniqueCount += 1;

                const ctxEx = buildContextualExample(
                    course.id,
                    topic.nameEn,
                    topic.nameVi,
                    word,
                    pos,
                    meaning,
                    topicItemIndex - 1 + tIdx * 3
                );
                result.push({
                    id: `${course.id}_${topic.id}_${topicItemIndex}`,
                    num: globalCounter++,
                    courseId: course.id,
                    courseTitle: course.shortTitle,
                    topicId: topic.id,
                    topic: topic.nameEn,
                    topicVi: topic.nameVi,
                    emoji: topic.emoji,
                    word,
                    pos,
                    ipa: generateAccurateIPA(word),
                    meaning,
                    example: ctxEx.example,
                    exampleVi: ctxEx.exampleVi,
                    collocations: course.id === 'ielts_collocations' ? word : ''
                });
            }
        });

        // Sync targetCount to exact unique count in this course
        course.targetCount = courseUniqueCount;
    });

    return result;
}

const DEFAULT_VOCABULARY = buildVocabularyDatabase();
