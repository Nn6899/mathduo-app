// Curated GDPT 2018 Bilingual Mathematics Curriculum Dataset

export const TEXTBOOKS = [
  'Kết nối tri thức với cuộc sống',
  'Chân trời sáng tạo',
  'Cánh Diều',
];

export const MATH_TOPICS = [
  'Hàm số & Đồ thị',
  'Đạo hàm',
  'Nguyên hàm & Tích phân',
  'Mũ & Lôgarit',
  'Lượng giác',
  'Tổ hợp & Xác suất',
  'Hình học không gian & Tọa độ Oxyz',
  'Vectơ & Hệ phương trình',
];

export const CLASSROOM_CATEGORIES = [
  'Chào hỏi & Mở đầu',
  'Quản lý lớp học',
  'Giao nhiệm vụ & Hướng dẫn',
  'Đặt câu hỏi gợi mở',
  'Giải thích kiến thức Toán',
  'Nhận xét & Sửa lỗi',
  'Động viên học sinh',
  'Kết thúc tiết học',
];

export const CLASSROOM_PHRASES = [
  // Chào hỏi & Mở đầu (4)
  { id: 1, category: 'Chào hỏi & Mở đầu', title: 'Chào lớp đầu giờ', en: 'Good morning, everyone. Let us get started with today’s math lesson.', vi: 'Chào cả lớp. Chúng ta bắt đầu tiết Toán hôm nay nhé.', ipa: '/ɡʊd ˈmɔːrnɪŋ ˈevriwʌn. let ʌs ɡet ˈstɑːrtɪd wɪð təˈdeɪz mæθ ˈlesən/', viApprox: 'Gút mo-ning é-vri-oăn. Lét ớt ghét xta-tịt uýt tơ-đâyz mát lét-xần.', terms: ['lesson', 'get started'] },
  { id: 2, category: 'Chào hỏi & Mở đầu', title: 'Giới thiệu bài mới', en: 'Today we are going to explore the definite integral and its applications.', vi: 'Hôm nay chúng ta sẽ khám phá tích phân xác định và các ứng dụng của nó.', ipa: '/təˈdeɪ wi ɑːr ˈɡoʊɪŋ tu ɪkˈsplɔːr ðə ˈdefɪnət ˈɪntɪɡrəl/', viApprox: 'Tơ-đây uy a gâu-inh tu ích-xplo đờ đé-phơ-nịt in-ti-grồ.', terms: ['definite integral', 'applications'] },
  { id: 3, category: 'Chào hỏi & Mở đầu', title: 'Kiểm tra bài cũ', en: 'Before moving on, let us quickly review what we learned last time.', vi: 'Trước khi đi tiếp, hãy ôn nhanh kiến thức buổi trước nhé.', ipa: '/bɪˈfɔːr ˈmuːvɪŋ ɒn, let ʌs ˈkwɪkli rɪˈvjuː/', viApprox: 'Bi-pho mu-vinh on, lét ớt quých-li ri-viu.', terms: ['review', 'move on'] },
  { id: 4, category: 'Chào hỏi & Mở đầu', title: 'Nêu mục tiêu bài học', en: 'By the end of this period, you will be able to compute derivatives fluently.', vi: 'Cuối tiết học này, các em sẽ tính đạo hàm một cách thành thạo.', ipa: '/baɪ ði end əv ðɪs ˈpɪriəd, ju wɪl bi ˈeɪbəl tə kəmˈpjuːt dɪˈrɪvətɪvz/', viApprox: 'Bai đi en ợp đít pia-ri-ợt, diu uyn bi ây-bồ tơ cơm-piút đơ-ri-vơ-tivz.', terms: ['compute', 'derivative'] },
  // Quản lý lớp học (5)
  { id: 5, category: 'Quản lý lớp học', title: 'Giữ trật tự', en: 'Eyes on the board, please. Let us focus on this equation.', vi: 'Các em nhìn lên bảng nhé. Hãy tập trung vào phương trình này.', ipa: '/aɪz ɒn ðə bɔːrd, pliːz. let ʌs ˈfoʊkəs ɒn ðɪs ɪˈkweɪʒən/', viApprox: 'Ai-z on đờ bo-đ, pờ-li-z. Lét ớt phâu-cớt on đít i-quây-giần.', terms: ['board', 'equation'] },
  { id: 6, category: 'Quản lý lớp học', title: 'Mở sách giáo khoa', en: 'Please open your textbook to page forty-two.', vi: 'Mời các em mở sách giáo khoa trang 42.', ipa: '/pliːz ˈoʊpən jʊr ˈtekstbʊk tə peɪdʒ ˈfɔːrti tuː/', viApprox: 'Pờ-li-z âu-pần do téch-búc tơ pây-ch pho-ti tu.', terms: ['textbook', 'page'] },
  { id: 7, category: 'Quản lý lớp học', title: 'Ghi chép bài', en: 'Copy this formula into your notebook carefully.', vi: 'Hãy chép công thức này vào vở thật cẩn thận.', ipa: '/ˈkɒpi ðɪs ˈfɔːrmjələ ˈɪntu jʊr ˈnoʊtbʊk ˈkerfəli/', viApprox: 'Co-pi đít pho-miu-lơ in-tu do nốt-búc ke-phơ-li.', terms: ['formula', 'notebook'] },
  { id: 8, category: 'Quản lý lớp học', title: 'Chia nhóm thảo luận', en: 'Work in pairs for three minutes to discuss this problem.', vi: 'Làm việc theo cặp trong 3 phút để thảo luận bài toán này.', ipa: '/wɜːrk ɪn perz fɔːr θriː ˈmɪnɪts tə dɪˈskʌs/', viApprox: 'Uớc in pe-z pho thri mi-nịt tơ đít-cớt.', terms: ['work in pairs', 'problem'] },
  { id: 9, category: 'Quản lý lớp học', title: 'Mời lên bảng', en: 'Could someone come up to the board and write down the solution?', vi: 'Có bạn nào lên bảng viết lời giải giúp cả lớp không?', ipa: '/kʊd ˈsʌmwʌn kʌm ʌp tə ðə bɔːrd ənd raɪt daʊn ðə səˈluːʃən/', viApprox: 'Cút xăm-oăn căm ắp tơ đờ bo-đ en rai đao đờ xơ-lu-sần?', terms: ['solution', 'board'] },
  // Giao nhiệm vụ & Hướng dẫn (6)
  { id: 10, category: 'Giao nhiệm vụ & Hướng dẫn', title: 'Áp dụng công thức', en: 'Apply the chain rule to differentiate this composite function.', vi: 'Áp dụng quy tắc đạo hàm hàm hợp để tính đạo hàm này.', ipa: '/əˈplaɪ ðə tʃeɪn ruːl tə ˌdɪfəˈrenʃieɪt/', viApprox: 'Ơ-plai đờ chên run tơ đi-phơ-ren-si-ết.', terms: ['chain rule', 'composite function'] },
  { id: 11, category: 'Giao nhiệm vụ & Hướng dẫn', title: 'Tìm điều kiện xác định', en: 'First, identify the domain where the logarithm is defined.', vi: 'Đầu tiên, hãy tìm tập xác định để biểu thức lôgarit có nghĩa.', ipa: '/fɜːrst, aɪˈdentɪfaɪ ðə doʊˈmeɪn wer ðə ˈlɔːɡərɪðəm ɪz dɪˈfaɪnd/', viApprox: 'Phớt, ai-đen-ti-phai đờ đâu-mên ue đờ lo-gơ-ri-đầm iz đi-phai-đ.', terms: ['domain', 'logarithm'] },
  { id: 12, category: 'Giao nhiệm vụ & Hướng dẫn', title: 'Biến đổi tương đương', en: 'Let us simplify the expression by factoring out the common term.', vi: 'Hãy rút gọn biểu thức bằng cách đặt nhân tử chung.', ipa: '/let ʌs ˈsɪmplɪfaɪ ði ɪkˈspreʃən baɪ ˈfæktərɪŋ aʊt/', viApprox: 'Lét ớt xim-pờ-li-phai đi ích-xpre-sần bai phác-tơ-rinh ao.', terms: ['simplify', 'common term'] },
  { id: 13, category: 'Giao nhiệm vụ & Hướng dẫn', title: 'Vẽ đồ thị hàm số', en: 'Sketch the graph and mark all local extrema clearly.', vi: 'Phác thảo đồ thị và đánh dấu rõ các điểm cực trị.', ipa: '/sketʃ ðə ɡræf ənd mɑːrk ɔːl ˈloʊkəl ɪkˈstriːmə/', viApprox: 'X-két đờ gráp en mác ôn lâu-cồ ích-xtri-mơ.', terms: ['graph', 'local extrema'] },
  { id: 14, category: 'Giao nhiệm vụ & Hướng dẫn', title: 'Đặt ẩn phụ', en: 'Let t equal e to the power of x as a substitution.', vi: 'Đặt t bằng e mũ x làm ẩn phụ.', ipa: '/let tiː ˈiːkwəl iː tə ðə ˈpaʊər əv eks æz ə ˌsʌbstɪˈtuːʃən/', viApprox: 'Lét ti i-quồ i tơ đờ pao-ơ ợp ích ez ơ xắp-ti-tiu-sần.', terms: ['substitution', 'power'] },
  { id: 15, category: 'Giao nhiệm vụ & Hướng dẫn', title: 'Kiểm tra kết quả', en: 'Double-check your boundary values before concluding.', vi: 'Kiểm tra lại các giá trị biên trước khi kết luận nhé.', ipa: '/ˈdʌbəl tʃek jʊr ˈbaʊndri ˈvæljuːz/', viApprox: 'Đắp-bồ chéch do bao-đơ-ri va-liu-z.', terms: ['boundary values', 'conclude'] },
  // Đặt câu hỏi gợi mở (5)
  { id: 16, category: 'Đặt câu hỏi gợi mở', title: 'Hỏi bước tiếp theo', en: 'What should our next step be to isolate the variable x?', vi: 'Bước tiếp theo ta nên làm gì để cô lập biến x?', ipa: '/wʌt ʃʊd ˈaʊər nekst step bi tu ˈaɪsəleɪt ðə ˈveriəbəl eks/', viApprox: 'Oát sút ao-ơ nếch x-tép bi tu ai-xơ-lết đờ ve-ri-ơ-bồ ích?', terms: ['isolate', 'variable'] },
  { id: 17, category: 'Đặt câu hỏi gợi mở', title: 'Hỏi điều kiện nghiệm', en: 'Why do we need to exclude x equals zero here?', vi: 'Tại sao ta phải loại giá trị x bằng 0 ở đây?', ipa: '/waɪ du wi niːd tu ɪkˈskluːd eks ˈiːkwəlz ˈzɪroʊ/', viApprox: 'Oai đu uy nít tu ích-xờ-clút ích i-quồz dia-râu?', terms: ['exclude', 'equals zero'] },
  { id: 18, category: 'Đặt câu hỏi gợi mở', title: 'So sánh hai cách giải', en: 'Which method is faster for this multiple-choice question?', vi: 'Phương pháp nào nhanh hơn cho câu trắc nghiệm này?', ipa: '/wɪtʃ ˈmeθəd ɪz ˈfæstər fɔːr ðɪs ˈmʌltɪpəl tʃɔɪs/', viApprox: 'Uých me-thợt iz phát-xtơ pho đít măn-ti-pồ choi-x?', terms: ['method', 'multiple-choice'] },
  { id: 19, category: 'Đặt câu hỏi gợi mở', title: 'Kiểm tra sự hiểu bài', en: 'Does everyone follow how we got from line two to line three?', vi: 'Cả lớp có theo kịp cách ta biến đổi từ dòng 2 sang dòng 3 không?', ipa: '/dʌz ˈevriwʌn ˈfɒloʊ haʊ wi ɡɒt frɒm laɪn tuː/', viApprox: 'Đơz é-vri-oăn pho-lâu hao uy gót from lai-n tu?', terms: ['follow', 'step'] },
  { id: 20, category: 'Đặt câu hỏi gợi mở', title: 'Dự đoán dấu đạo hàm', en: 'Is the function increasing or decreasing on this interval?', vi: 'Hàm số đồng biến hay nghịch biến trên khoảng này?', ipa: '/ɪz ðə ˈfʌŋkʃən ɪnˈkriːsɪŋ ɔːr dɪˈkriːsɪŋ ɒn ðɪs ˈɪntərvəl/', viApprox: 'Iz đờ phăng-sần in-cri-zinh o đi-cri-zinh on đít in-tơ-vồ?', terms: ['increasing', 'interval'] },
  // Giải thích kiến thức Toán (5)
  { id: 21, category: 'Giải thích kiến thức Toán', title: 'Ý nghĩa hình học đạo hàm', en: 'Geometrically, the derivative gives the slope of the tangent line.', vi: 'Về mặt hình học, đạo hàm cho ta hệ số góc của tiếp tuyến.', ipa: '/ˌdʒiːəˈmetrɪkli, ðə dɪˈrɪvətɪv ɡɪvz ðə sloʊp əv ðə ˈtændʒənt laɪn/', viApprox: 'Di-ơ-me-tríc-li, đờ đơ-ri-vơ-tiv givz đờ x-lốp ợp đờ ten-dần lai-n.', terms: ['slope', 'tangent line'] },
  { id: 22, category: 'Giải thích kiến thức Toán', title: 'Tích phân & Diện tích', en: 'The definite integral represents the signed area under the curve.', vi: 'Tích phân xác định biểu diễn diện tích đại số dưới đường cong.', ipa: '/ðə ˈdefɪnət ˈɪntɪɡrəl ˌreprɪˈzents ðə saɪnd ˈeriə/', viApprox: 'Đờ đé-phơ-nịt in-ti-grồ re-pri-zen-tz đờ xai-đ e-ri-ơ.', terms: ['signed area', 'curve'] },
  { id: 23, category: 'Giải thích kiến thức Toán', title: 'Tích vô hướng hai vectơ', en: 'Two vectors are perpendicular if and only if their dot product is zero.', vi: 'Hai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng 0.', ipa: '/tuː ˈvektərz ɑːr ˌpɜːrpənˈdɪkjələr ɪf ənd ˈoʊnli ɪf ðer dɒt ˈprɒdʌkt ɪz ˈzɪroʊ/', viApprox: 'Tu véc-tơz a pơ-pần-đích-kiu-lơ íp en âu-li íp đe đọt pro-đắc iz dia-râu.', terms: ['perpendicular', 'dot product'] },
  { id: 24, category: 'Giải thích kiến thức Toán', title: 'Xác suất có điều kiện', en: 'Conditional probability measures the chance of A given that B has occurred.', vi: 'Xác suất có điều kiện đo khả năng xảy ra A biết rằng B đã xảy ra.', ipa: '/kənˈdɪʃənəl ˌprɒbəˈbɪləti ˈmeʒərz ðə tʃæns əv eɪ ˈɡɪvən ðæt biː/', viApprox: 'Cân-đi-sần-nồ pro-bơ-bi-lơ-ti me-giơz đờ chen-x ợp ây gi-vần đát bi.', terms: ['conditional probability', 'occurred'] },
  { id: 25, category: 'Giải thích kiến thức Toán', title: 'Đường tiệm cận', en: 'As x approaches infinity, the graph approaches the horizontal asymptote.', vi: 'Khi x tiến ra vô cùng, đồ thị tiến sát đường tiệm cận ngang.', ipa: '/æz eks əˈproʊtʃɪz ɪnˈfɪnəti, ðə ɡræf əˈproʊtʃɪz ðə ˈæsɪmptoʊt/', viApprox: 'Ez ích ơ-prâu-chịt in-phi-nơ-ti, đờ gráp ơ-prâu-chịt đờ a-xim-tốt.', terms: ['infinity', 'asymptote'] },
  // Nhận xét & Sửa lỗi (4)
  { id: 26, category: 'Nhận xét & Sửa lỗi', title: 'Nhắc quên hằng số C', en: 'Good try, but remember to add the constant of integration C.', vi: 'Làm tốt lắm, nhưng nhớ cộng thêm hằng số tích phân C nhé.', ipa: '/ɡʊd traɪ, bʌt rɪˈmembər tu æd ðə ˈkɒnstənt əv ˌɪntɪˈɡreɪʃən siː/', viApprox: 'Gút trai, bất ri-mem-bơ tu ét đờ con-xtần ợp in-tơ-grây-sần xi.', terms: ['constant of integration', 'remember'] },
  { id: 27, category: 'Nhận xét & Sửa lỗi', title: 'Nhắc đổi chiều bất đẳng thức', en: 'Watch out for the sign when dividing by a negative number.', vi: 'Chú ý dấu bất đẳng thức khi chia cho một số âm nhé.', ipa: '/wɒtʃ aʊt fɔːr ðə saɪn wen dɪˈvaɪdɪŋ baɪ ə ˈneɡətɪv ˈnʌmbər/', viApprox: 'Oát ao pho đờ xai-n uen đi-vai-đinh bai ơ ne-gơ-típ năm-bơ.', terms: ['sign', 'negative number'] },
  { id: 28, category: 'Nhận xét & Sửa lỗi', title: 'Khen cách giải đúng', en: 'Spot on! That is a very clean and accurate solution.', vi: 'Chính xác tuyệt đối! Đó là một lời giải rất gọn và chuẩn.', ipa: '/spɒt ɒn! ðæt ɪz ə ˈveri kliːn ənd ˈækjərət səˈluːʃən/', viApprox: 'X-pót on! Đát iz ơ ve-ri clin en ác-kiu-rơt xơ-lu-sần.', terms: ['spot on', 'accurate'] },
  { id: 29, category: 'Nhận xét & Sửa lỗi', title: 'Gợi ý sửa lỗi tính toán', en: 'Check the coefficient of x squared in the second line.', vi: 'Hãy kiểm tra lại hệ số của x bình phương ở dòng thứ hai.', ipa: '/tʃek ðə ˌkoʊɪˈfɪʃənt əv eks skwerd/', viApprox: 'Chéch đờ câu-i-phi-sần ợp ích x-que-đ.', terms: ['coefficient', 'squared'] },
  // Động viên học sinh (3)
  { id: 30, category: 'Động viên học sinh', title: 'Khích lệ thử sức', en: 'Do not worry about making mistakes; that is how we learn math.', vi: 'Đừng ngại sai sót; đó chính là cách chúng ta học Toán.', ipa: '/du nɒt ˈwɜːri əˈbaʊt ˈmeɪkɪŋ mɪˈsteɪks/', viApprox: 'Đu nót uơ-ri ơ-bao mếch-kinh mít-xtếch-x.', terms: ['mistakes', 'learn'] },
  { id: 31, category: 'Động viên học sinh', title: 'Khen sự tiến bộ', en: 'You are making great progress with math terminology today.', vi: 'Hôm nay các em tiến bộ rất nhiều về thuật ngữ Toán học đấy.', ipa: '/ju ɑːr ˈmeɪkɪŋ ɡreɪt ˈprɑːɡres wɪð mæθ ˌtɜːrmɪˈnɒlədʒi/', viApprox: 'Diu a mếch-kinh grết pro-grét uýt mát tơ-mi-no-lơ-di.', terms: ['progress', 'terminology'] },
  { id: 32, category: 'Động viên học sinh', title: 'Khen tư duy sáng tạo', en: 'What a clever approach! Thank you for sharing that idea.', vi: 'Cách tiếp cận thật thông minh! Cảm ơn em đã chia sẻ ý tưởng đó.', ipa: '/wʌt ə ˈklevər əˈproʊtʃ! θæŋk ju fɔːr ˈʃerɪŋ/', viApprox: 'Oát ơ cle-vơ ơ-prâu-ch! Thanh-kiu pho se-rinh.', terms: ['clever', 'approach'] },
  // Kết thúc tiết học (3)
  { id: 33, category: 'Kết thúc tiết học', title: 'Tóm tắt bài học', en: 'To wrap up, remember the three key formulas on the screen.', vi: 'Để tổng kết, hãy ghi nhớ 3 công thức trọng tâm trên màn hình.', ipa: '/tu ræp ʌp, rɪˈmembər ðə θriː kiː ˈfɔːrmjələz/', viApprox: 'Tơ ráp ắp, ri-mem-bơ đờ thri ki pho-miu-lơz.', terms: ['wrap up', 'key formulas'] },
  { id: 34, category: 'Kết thúc tiết học', title: 'Giao bài tập về nhà', en: 'For homework, please complete exercises one through five on page sixty.', vi: 'Về nhà các em hoàn thành bài 1 đến bài 5 trang 60 nhé.', ipa: '/fɔːr ˈhoʊmwɜːrk, pliːz kəmˈpliːt ˈeksərsaɪzɪz wʌn θruː faɪv/', viApprox: 'Pho hôm-uớc, pờ-li-z cơm-plít éc-xơ-xai-zịt oăn thru phai-v.', terms: ['homework', 'exercises'] },
  { id: 35, category: 'Kết thúc tiết học', title: 'Chào tạm biệt', en: 'Great job today, everyone! See you in the next class.', vi: 'Hôm nay cả lớp làm rất tốt! Hẹn gặp lại các em ở tiết sau.', ipa: '/ɡreɪt dʒɒb təˈdeɪ, ˈevriwʌn! siː ju ɪn ðə nekst klæs/', viApprox: 'Grết dóp tơ-đây, é-vri-oăn! Xi diu in đờ nếch clát.', terms: ['great job', 'next class'] },
];

export const MATH_EXPRESSION_PRESETS = [
  { name: 'Tích phân xác định', latex: '\\int_{0}^{1} (3x^2 + 2x)\\,dx = 2', context: 'Giải tích lớp 12' },
  { name: 'Lũy thừa tự nhiên', latex: 'a^n = \\underbrace{a \\cdot a \\cdots a}_{n}', context: 'Đại số lớp 10–11' },
  { name: 'Phân số', latex: '\\frac{2x + 1}{x - 3}', context: 'Hàm phân thức' },
  { name: 'Căn thức', latex: '\\sqrt[n]{x^m} = x^{\\frac{m}{n}}', context: 'Lũy thừa & Căn bậc n' },
  { name: 'Chỉ số & Tổ hợp VN', latex: 'C_n^k = \\frac{n!}{k!(n-k)!}', context: 'Tổ hợp lớp 10' },
  { name: 'Tổng Sigma', latex: '\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}', context: 'Dãy số & Cấp số' },
  { name: 'Đạo hàm', latex: '\\frac{dy}{dx} = f\'(x) = 3x^2 - 4x', context: 'Đạo hàm lớp 11' },
  { name: 'Giới hạn một bên', latex: '\\lim_{x \\to 2^+} \\frac{1}{x - 2} = +\\infty', context: 'Giới hạn lớp 11' },
  { name: 'Ma trận', latex: 'A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}', context: 'Chuyên đề Ma trận' },
  { name: 'Vectơ & Tích vô hướng', latex: '\\vec{u} \\cdot \\vec{v} = |\\vec{u}|\\,|\\vec{v}|\\cos\\alpha', context: 'Vectơ Oxyz' },
  { name: 'Hệ phương trình', latex: '\\begin{cases} 2x + y = 5 \\\\ x - y = 1 \\end{cases}', context: 'Hệ phương trình bậc nhất' },
  { name: 'Hình học & Bất đẳng thức', latex: 'AB \\perp CD,\\quad a^2 + b^2 \\ge 2ab', context: 'Hình học & BĐT' },
];

export function deterministicReadLatex(latex) {
  let s = (latex || '').trim();
  const replacements = [
    [/\\int_\{([^}]*)\}\^\{([^}]*)\}/g, 'the integral from $1 to $2 of '],
    [/\\int/g, 'the integral of '],
    [/\\sum_\{([^}]*)\}\^\{([^}]*)\}/g, 'the sum from $1 to $2 of '],
    [/\\lim_\{([^}]*)\\to([^}]*)\}/g, 'the limit as $1 approaches $2 of '],
    [/\\frac\{([^}]*)\}\{([^}]*)\}/g, 'the fraction $1 over $2'],
    [/\\sqrt\[([^\]]+)\]\{([^}]*)\}/g, 'the $1-th root of $2'],
    [/\\sqrt\{([^}]*)\}/g, 'the square root of $1'],
    [/\\vec\{([^}]*)\}/g, 'vector $1'],
    [/\\perp/g, ' is perpendicular to '],
    [/\\parallel/g, ' is parallel to '],
    [/\\triangle/g, 'triangle '],
    [/\\infty/g, 'infinity'],
    [/\\ge/g, ' is greater than or equal to '],
    [/\\le/g, ' is less than or equal to '],
    [/\\cdot/g, ' times '],
    [/\\cos/g, 'cosine of '],
    [/\\sin/g, 'sine of '],
    [/\\alpha/g, 'alpha'],
    [/\^2/g, ' squared'],
    [/\^3/g, ' cubed'],
    [/\^\{([^}]*)\}/g, ' to the power of $1'],
    [/\^([a-zA-Z0-9]+)/g, ' to the power of $1'],
    [/\_\{([^}]*)\}/g, ' sub $1'],
    [/\_([a-zA-Z0-9]+)/g, ' sub $1'],
    [/=/g, ' equals '],
    [/\+/g, ' plus '],
    [/-/g, ' minus '],
  ];
  for (const [regex, rep] of replacements) {
    s = s.replace(regex, rep);
  }
  s = s.replace(/\\[,;:!]/g, ' ').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}]/g, ' ').replace(/\s+/g, ' ').trim();
  const paused = s.replace(/ equals /g, ' / equals / ').replace(/ of /g, ' of / ');
  return {
    english: s || 'Empty expression',
    paused: paused || 'Empty expression',
    viMeaning: 'Biểu thức Toán học được chuyển sang câu đọc chuẩn tiếng Anh.',
    ipa: '/ðə ˈmæθ ˈekspreʃən/',
    viApprox: 'Đọc chậm theo cụm gạch chéo (/) để học sinh dễ nghe rõ ký hiệu.',
  };
}

export const LESSON_PRESETS = [
  { grade: '10', topic: 'Vectơ & Hệ phương trình', titleVi: 'Tích vô hướng của hai vectơ', titleEn: 'Dot Product of Two Vectors' },
  { grade: '10', topic: 'Hàm số & Đồ thị', titleVi: 'Hàm số bậc hai và Parabol', titleEn: 'Quadratic Functions and Parabolas' },
  { grade: '10', topic: 'Tổ hợp & Xác suất', titleVi: 'Hoán vị, Chỉnh hợp và Tổ hợp', titleEn: 'Permutations and Combinations' },
  { grade: '11', topic: 'Lượng giác', titleVi: 'Phương trình lượng giác cơ bản', titleEn: 'Basic Trigonometric Equations' },
  { grade: '11', topic: 'Mũ & Lôgarit', titleVi: 'Hàm số mũ và Lôgarit', titleEn: 'Exponential and Logarithmic Functions' },
  { grade: '11', topic: 'Đạo hàm', titleVi: 'Quy tắc tính đạo hàm', titleEn: 'Rules of Differentiation' },
  { grade: '12', topic: 'Hàm số & Đồ thị', titleVi: 'Tính đơn điệu và Cực trị hàm số', titleEn: 'Monotonicity and Local Extrema' },
  { grade: '12', topic: 'Nguyên hàm & Tích phân', titleVi: 'Tích phân xác định và Ứng dụng', titleEn: 'Definite Integrals and Applications' },
  { grade: '12', topic: 'Hình học không gian & Tọa độ Oxyz', titleVi: 'Phương trình mặt phẳng trong Oxyz', titleEn: 'Equation of a Plane in Space' },
  { grade: '12', topic: 'Tổ hợp & Xác suất', titleVi: 'Xác suất có điều kiện & Công thức Bayes', titleEn: 'Conditional Probability and Bayes Theorem' },
];

export const VOCABULARY_TERMS = [
  { id: 1, en: 'derivative', vi: 'đạo hàm', ipa: '/dɪˈrɪvətɪv/', viApprox: 'đơ-ri-vơ-tiv', exEn: 'Find the derivative of f(x) = x³.', exVi: 'Tìm đạo hàm của hàm số f(x) = x³.', note: 'Dùng trong Giải tích 11–12', grade: '11', topic: 'Đạo hàm' },
  { id: 2, en: 'definite integral', vi: 'tích phân xác định', ipa: '/ˈdefɪnət ˈɪntɪɡrəl/', viApprox: 'đé-phơ-nịt in-ti-grồ', exEn: 'Evaluate the definite integral from 0 to 1.', exVi: 'Tính tích phân xác định từ 0 đến 1.', note: 'Có cận trên và cận dưới', grade: '12', topic: 'Nguyên hàm & Tích phân' },
  { id: 3, en: 'antiderivative', vi: 'nguyên hàm', ipa: '/ˌæntidɪˈrɪvətɪv/', viApprox: 'an-ti-đơ-ri-vơ-tiv', exEn: 'Every continuous function has an antiderivative.', exVi: 'Mọi hàm liên tục đều có nguyên hàm.', note: 'Nhớ cộng hằng số C', grade: '12', topic: 'Nguyên hàm & Tích phân' },
  { id: 4, en: 'domain', vi: 'tập xác định', ipa: '/doʊˈmeɪn/', viApprox: 'đâu-mên', exEn: 'Determine the domain of the logarithmic function.', exVi: 'Tìm tập xác định của hàm số lôgarit.', note: 'Phân biệt với range (tập giá trị)', grade: '10', topic: 'Hàm số & Đồ thị' },
  { id: 5, en: 'range', vi: 'tập giá trị', ipa: '/reɪndʒ/', viApprox: 'rên-ch', exEn: 'The range of sin(x) is [-1, 1].', exVi: 'Tập giá trị của sin(x) là [-1, 1].', note: 'Giá trị đầu ra của hàm số', grade: '10', topic: 'Hàm số & Đồ thị' },
  { id: 6, en: 'asymptote', vi: 'đường tiệm cận', ipa: '/ˈæsɪmptoʊt/', viApprox: 'a-xim-tốt', exEn: 'This rational function has a vertical asymptote at x = 2.', exVi: 'Hàm phân thức này có tiệm cận đứng x = 2.', note: 'Vertical / Horizontal / Oblique', grade: '12', topic: 'Hàm số & Đồ thị' },
  { id: 7, en: 'local maximum', vi: 'cực đại địa phương', ipa: '/ˈloʊkəl ˈmæksɪməm/', viApprox: 'lâu-cồ mác-xi-mầm', exEn: 'The graph reaches a local maximum at x = 1.', exVi: 'Đồ thị đạt cực đại tại x = 1.', note: 'Số nhiều: local maxima', grade: '12', topic: 'Hàm số & Đồ thị' },
  { id: 8, en: 'local minimum', vi: 'cực tiểu địa phương', ipa: '/ˈloʊkəl ˈmɪnɪməm/', viApprox: 'lâu-cồ mi-ni-mầm', exEn: 'Check the sign change for a local minimum.', exVi: 'Kiểm tra sự đổi dấu để tìm cực tiểu.', note: 'Số nhiều: local minima', grade: '12', topic: 'Hàm số & Đồ thị' },
  { id: 9, en: 'monotonicity', vi: 'tính đơn điệu', ipa: '/ˌmɒnətəˈnɪsəti/', viApprox: 'mo-nơ-tơ-ni-xơ-ti', exEn: 'Use f\'(x) to study the monotonicity of f.', exVi: 'Dùng f\'(x) để xét tính đơn điệu của f.', note: 'Gồm đồng biến và nghịch biến', grade: '12', topic: 'Hàm số & Đồ thị' },
  { id: 10, en: 'tangent line', vi: 'tiếp tuyến', ipa: '/ˈtændʒənt laɪn/', viApprox: 'ten-dần lai-n', exEn: 'Write the equation of the tangent line at x = 0.', exVi: 'Viết phương trình tiếp tuyến tại x = 0.', note: 'Hệ số góc là f\'(x0)', grade: '11', topic: 'Đạo hàm' },
  { id: 11, en: 'slope', vi: 'hệ số góc', ipa: '/sloʊp/', viApprox: 'x-lốp', exEn: 'The slope of a horizontal line is zero.', exVi: 'Hệ số góc của đường nằm ngang bằng 0.', note: 'Còn gọi là gradient (UK)', grade: '11', topic: 'Đạo hàm' },
  { id: 12, en: 'logarithm', vi: 'lôgarit', ipa: '/ˈlɔːɡərɪðəm/', viApprox: 'lo-gơ-ri-đầm', exEn: 'A natural logarithm has base e.', exVi: 'Lôgarit tự nhiên có cơ số e.', note: 'Viết tắt: log, ln', grade: '11', topic: 'Mũ & Lôgarit' },
  { id: 13, en: 'exponential function', vi: 'hàm số mũ', ipa: '/ˌekspəˈnenʃəl ˈfʌŋkʃən/', viApprox: 'ích-xờ-pơ-nen-sồ phăng-sần', exEn: 'Exponential functions grow rapidly when a > 1.', exVi: 'Hàm số mũ tăng nhanh khi a > 1.', note: 'Dạng y = a^x', grade: '11', topic: 'Mũ & Lôgarit' },
  { id: 14, en: 'dot product', vi: 'tích vô hướng', ipa: '/dɒt ˈprɒdʌkt/', viApprox: 'đọt pro-đắc', exEn: 'Compute the dot product of vectors u and v.', exVi: 'Tính tích vô hướng của hai vectơ u và v.', note: 'Kết quả là một số thực', grade: '10', topic: 'Vectơ & Hệ phương trình' },
  { id: 15, en: 'cross product', vi: 'tích có hướng', ipa: '/krɒs ˈprɒdʌkt/', viApprox: 'cro-x pro-đắc', exEn: 'The cross product gives a normal vector.', exVi: 'Tích có hướng cho ta một vectơ pháp tuyến.', note: 'Dùng trong không gian Oxyz', grade: '12', topic: 'Hình học không gian & Tọa độ Oxyz' },
  { id: 16, en: 'normal vector', vi: 'vectơ pháp tuyến', ipa: '/ˈnɔːrməl ˈvektər/', viApprox: 'no-mồ véc-tơ', exEn: 'Find a normal vector to the plane (P).', exVi: 'Tìm một vectơ pháp tuyến của mặt phẳng (P).', note: 'Vuông góc với mặt phẳng', grade: '12', topic: 'Hình học không gian & Tọa độ Oxyz' },
  { id: 17, en: 'perpendicular', vi: 'vuông góc', ipa: '/ˌpɜːrpənˈdɪkjələr/', viApprox: 'pơ-pần-đích-kiu-lơ', exEn: 'Line d is perpendicular to plane (P).', exVi: 'Đường thẳng d vuông góc với mặt phẳng (P).', note: 'Ký hiệu ⊥', grade: '11', topic: 'Hình học không gian & Tọa độ Oxyz' },
  { id: 18, en: 'parallel', vi: 'song song', ipa: '/ˈpærəlel/', viApprox: 'pe-rơ-leo', exEn: 'Parallel lines never intersect in a plane.', exVi: 'Hai đường thẳng song song không bao giờ cắt nhau.', note: 'Ký hiệu ∥', grade: '11', topic: 'Hình học không gian & Tọa độ Oxyz' },
  { id: 19, en: 'permutation', vi: 'hoán vị / chỉnh hợp', ipa: '/ˌpɜːrmjuˈteɪʃən/', viApprox: 'pơ-miu-tây-sần', exEn: 'Order matters in a permutation.', exVi: 'Thứ tự có vai trò quan trọng trong chỉnh hợp.', note: 'Chú ý khác biệt với combination', grade: '10', topic: 'Tổ hợp & Xác suất' },
  { id: 20, en: 'combination', vi: 'tổ hợp', ipa: '/ˌkɒmbɪˈneɪʃən/', viApprox: 'com-bi-nây-sần', exEn: 'Choose 3 students using a combination.', exVi: 'Chọn 3 học sinh bằng công thức tổ hợp.', note: 'Không xét thứ tự', grade: '10', topic: 'Tổ hợp & Xác suất' },
  { id: 21, en: 'conditional probability', vi: 'xác suất có điều kiện', ipa: '/kənˈdɪʃənəl ˌprɒbəˈbɪləti/', viApprox: 'cân-đi-sần-nồ pro-bơ-bi-lơ-ti', exEn: 'Calculate the conditional probability P(A|B).', exVi: 'Tính xác suất có điều kiện P(A|B).', note: 'Trọng tâm GDPT 2018 Lớp 12', grade: '12', topic: 'Tổ hợp & Xác suất' },
  { id: 22, en: 'trigonometric equation', vi: 'phương trình lượng giác', ipa: '/ˌtrɪɡənəˈmetrɪk ɪˈkweɪʒən/', viApprox: 'tri-gơ-nơ-me-tríc i-quây-giần', exEn: 'Solve the trigonometric equation sin(x) = 1/2.', exVi: 'Giải phương trình lượng giác sin(x) = 1/2.', note: 'Chú ý chu kỳ k2π', grade: '11', topic: 'Lượng giác' },
  { id: 23, en: 'quadratic equation', vi: 'phương trình bậc hai', ipa: '/kwɒˈdrætɪk ɪˈkweɪʒən/', viApprox: 'quoa-đra-tích i-quây-giần', exEn: 'Use the discriminant delta to solve a quadratic equation.', exVi: 'Dùng biệt thức delta để giải phương trình bậc hai.', note: 'Dạng ax² + bx + c = 0', grade: '10', topic: 'Hàm số & Đồ thị' },
  { id: 24, en: 'inequality', vi: 'bất đẳng thức / bất phương trình', ipa: '/ˌɪnɪˈkwɒləti/', viApprox: 'in-i-quoa-lơ-ti', exEn: 'Solve the quadratic inequality.', exVi: 'Giải bất phương trình bậc hai.', note: 'Đổi chiều khi nhân số âm', grade: '10', topic: 'Vectơ & Hệ phương trình' },
];

export const LEARNING_MILESTONES = [
  { id: 'w1-2', weeks: 'Tuần 1–2', title: 'Làm quen Thuật ngữ & Phát âm Cơ bản', target: 'Học 10 thuật ngữ Toán + 5 phút luyện phát âm', route: '#/vocabulary' },
  { id: 'w3-4', weeks: 'Tuần 3–4', title: 'Đọc Công thức Toán & Ký hiệu LaTeX', target: 'Thực hành đọc 12 nhóm công thức GDPT 2018', route: '#/math-expression' },
  { id: 'w5-6', weeks: 'Tuần 5–6', title: 'Tiếng Anh Điều hành Lớp học', target: 'Thành thạo 15 câu giao tiếp đứng lớp cơ bản', route: '#/classroom-english' },
  { id: 'w7-8', weeks: 'Tuần 7–8', title: 'Soạn Giáo án & Diễn giải 3 Mức', target: 'Tạo ít nhất 1 giáo án song ngữ hoàn chỉnh', route: '#/lesson-assistant' },
  { id: 'w9-10', weeks: 'Tuần 9–10', title: 'Ra Đề Kiểm tra & Slide Trình chiếu', target: 'Xuất thành công 1 phiếu bài tập và 1 bộ slide .pptx', route: '#/presentation' },
  { id: 'w11-12', weeks: 'Tuần 11–12', title: 'Thực hành Hội thoại Sư phạm & Kiểm định', target: 'Hoàn thành 1 phiên nhập vai AI & bài kiểm tra cuối khóa', route: '#/conversation' },
];

export const DIAGNOSTIC_QUIZ = [
  { q: 'Thuật ngữ tiếng Anh của "Tích phân xác định" là gì?', opts: ['Definite integral', 'Antiderivative', 'Local maximum', 'Dot product'], ans: 0 },
  { q: 'Cách đọc đúng của phân số $\\frac{a}{b}$ trong lớp học là:', opts: ['a over b', 'a under b', 'a power b', 'a sub b'], ans: 0 },
  { q: 'Khi nhắc học sinh nhớ hằng số tích phân C, câu nào tự nhiên nhất?', opts: ['Remember to add the constant of integration C.', 'Add C because it is rule.', 'Put C in the end.', 'Do not forget number C.'], ans: 0 },
  { q: 'Trong Oxyz, "Normal vector" có nghĩa là:', opts: ['Vectơ pháp tuyến', 'Vectơ chỉ phương', 'Vectơ đơn vị', 'Vectơ không'], ans: 0 },
  { q: 'Để nói "Hàm số đồng biến trên khoảng này", ta dùng:', opts: ['The function is increasing on this interval.', 'The function is decreasing on this interval.', 'The function is continuous.', 'The function has a root.'], ans: 0 },
  { q: 'Ký hiệu $\\perp$ được đọc là:', opts: ['is perpendicular to', 'is parallel to', 'is congruent to', 'approaches'], ans: 0 },
];
