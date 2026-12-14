export interface NewsSection {
  heading?: string
  paragraphs: string[]
  /** Optional image shown below the section paragraphs */
  image?: string
  imageAlt?: string
}

export interface NewsItem {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  coverImage: string
  sections: NewsSection[]
}

export const newsItems: NewsItem[] = [
  {
    slug: 'google-khoi-sac-dau-thang-9',
    title: 'Google khởi sắc đầu tháng 9 sau chuỗi giảm điểm dài nhất thập kỷ',
    excerpt:
      'Cổ phiếu Alphabet đã lấy lại đà tăng trưởng trong tuần đầu tháng 9, sau chuỗi giảm điểm theo tháng dài nhất trong hơn một thập kỷ, nhờ động thái đồng thời trên sản phẩm, thương mại và pháp lý.',
    date: '2026-09-05',
    category: 'Thị trường',
    coverImage: '/images/news/1.png',
    sections: [
      {
        paragraphs: [
          'Cổ phiếu Alphabet, công ty mẹ của Google, đã lấy lại đà tăng trưởng trong tuần đầu tháng 9, sau khi trải qua chuỗi giảm điểm theo tháng dài nhất trong hơn một thập kỷ. Sự phục hồi này đến từ một loạt động thái gần như diễn ra đồng thời trên ba mặt trận: sản phẩm, thương mại và pháp lý.',
        ],
      },
      {
        heading: 'Nguyên nhân của đợt suy giảm kéo dài',
        paragraphs: [
          'Đà giảm điểm trước đó bắt nguồn từ ba yếu tố cộng hưởng: giới đầu tư lo ngại Google đang tụt lại phía sau trong cuộc đua mô hình AI so với các đối thủ; công ty chứng kiến một số nhân sự cấp cao rời đi trong mùa hè; và bộ phận nghiên cứu DeepMind trải qua một đợt tái cơ cấu tổ chức quy mô đáng kể. Ba yếu tố này đã bào mòn niềm tin của thị trường suốt nhiều tuần liền, bất chấp nền tảng kinh doanh cốt lõi của công ty vẫn duy trì ổn định.',
        ],
      },
      {
        heading: 'Bước ngoặt trong tháng 9',
        paragraphs: [
          'Tình hình thay đổi rõ rệt khi bước sang tháng 9. Ngay trong tuần đầu tiên, Google công bố Gemini 3.8 Flash — phiên bản Flash thứ ba được ra mắt chỉ trong sáu tuần, tốc độ cập nhật sản phẩm được giới quan sát đánh giá là chưa từng có tiền lệ đối với công ty này. Đi kèm là một mô hình chuyên biệt cho lĩnh vực an ninh mạng, nhắm đến nhóm khách hàng chính phủ và doanh nghiệp có yêu cầu bảo mật cao.',
          'Trên mặt trận thương mại, nền tảng Gemini Enterprise cũng được cải tổ đáng kể: bổ sung hình thức tính phí theo mức sử dụng thực tế, chiết khấu giá token lên tới 20%, giới hạn chi tiêu hằng tháng cho các tác vụ do AI agent thực hiện, và ra mắt một gói đăng ký cơ bản miễn phí. Giới phân tích nhận định đây là chiến lược giá được thiết kế nhắm thẳng vào Microsoft.',
        ],
      },
      {
        heading: 'Những tín hiệu tích cực khác',
        paragraphs: [
          'Góp thêm vào chuỗi tin tốt, Berkshire Hathaway — thông qua CEO Greg Abel — đã công khai bày tỏ niềm tin vào vị thế AI của Alphabet. Cùng thời điểm, một thẩm phán liên bang đã bác bỏ yêu cầu của Bộ Tư pháp Mỹ buộc Google phải thoái vốn mảng sàn giao dịch quảng cáo, đánh dấu một chiến thắng pháp lý quan trọng khác cho công ty trong cuộc chiến chống độc quyền kéo dài nhiều năm qua.',
        ],
      },
    ],
  },
  {
    slug: 'sam-altman-openai-robot-hinh-nguoi',
    title: 'Sam Altman xác nhận OpenAI đang phát triển robot hình người',
    excerpt:
      'CEO OpenAI lần đầu xác nhận công khai công ty sẽ tự sản xuất robot hình người — bước chuyển so với chiến lược trước đây chỉ cung cấp "trí não" AI cho các hãng robot khác.',
    date: '2026-09-06',
    category: 'Robotics',
    coverImage: '/images/news/2.png',
    sections: [
      {
        paragraphs: [
          'CEO OpenAI Sam Altman lần đầu tiên xác nhận công khai rằng công ty sẽ tự sản xuất robot hình người, đánh dấu một bước chuyển định hướng so với chiến lược trước đây — vốn chỉ tập trung cung cấp phần "trí não" AI cho các hãng robot khác.',
          'Phát biểu được đưa ra trong một cuộc phỏng vấn podcast, khi người dẫn chương trình hỏi thẳng liệu mảng robotics của OpenAI sẽ tập trung vào robot hình người hay các thiết bị chuyên dụng cho trung tâm dữ liệu. Altman trả lời dứt khoát rằng công ty "chắc chắn sẽ làm robot hình người", đồng thời cho biết OpenAI sẽ theo đuổi song song nhiều dạng phần cứng khác. Đây là lần đầu tiên ông xác nhận rõ ràng đến vậy về định hướng phần cứng của công ty.',
          'Đáng chú ý, Altman nhấn mạnh rằng việc chế tạo phần cứng — tức "cơ thể" của robot — ít quan trọng hơn nhiều so với việc xây dựng một hệ thống AI đủ thông minh để điều khiển robot một cách hiệu quả và an toàn trong môi trường thực tế. Quan điểm này phản ánh triết lý xuyên suốt của OpenAI: ưu tiên đầu tư vào "bộ não" AI hơn là phần cơ khí.',
          'Sự chuyển hướng này càng đáng chú ý khi đặt trong bối cảnh lịch sử. OpenAI từng hợp tác với Figure AI từ tháng 2/2024, kết hợp mô hình ngôn ngữ của mình với phần cứng robot của đối tác. Tuy nhiên, mối quan hệ này chấm dứt chỉ một năm sau đó, khi CEO Figure AI tuyên bố công ty đã tự phát triển thành công một hệ thống AI hoàn chỉnh "từ đầu đến cuối" cho robot của mình, đồng thời cho rằng việc tách rời trí tuệ AI khỏi phần cơ thể vật lý là không hiệu quả về mặt kỹ thuật.',
        ],
      },
    ],
  },
  {
    slug: 'robot-openai-chinh-thuc-hay-don-doan',
    title: 'Robot hình người của OpenAI — đã chính thức hay vẫn chỉ là đồn đoán?',
    excerpt:
      'Phân tích chỉ ra khoảng cách giữa phát ngôn của Sam Altman về robot hình người và một sản phẩm thực sự sẵn sàng thương mại hóa, đồng thời cảnh báo thận trọng trước các tiêu đề mang tính suy diễn.',
    date: '2026-09-07',
    category: 'Robotics',
    coverImage: '/images/news/3.png',
    sections: [
      {
        paragraphs: [
          'Một bài phân tích chuyên sâu vừa được công bố đã chỉ ra khoảng cách giữa phát ngôn của Sam Altman về robot hình người và một sản phẩm thực sự sẵn sàng thương mại hóa, đồng thời cảnh báo độc giả nên thận trọng trước các tiêu đề tin tức mang tính suy diễn.',
          'Theo bài viết, phát biểu "chắc chắn sẽ làm robot hình người" của Altman là một cam kết chiến lược thật sự từ cấp lãnh đạo cao nhất, nhưng vẫn còn cách rất xa một thông báo ra mắt sản phẩm cụ thể với ngày tháng, thông số kỹ thuật hay giá bán. Tác giả lưu ý rằng chưa có bất kỳ chi tiết nào ở mức độ đó được công bố chính thức.',
        ],
      },
      {
        heading: 'Diễn biến kéo dài gần hai năm',
        paragraphs: [
          'Bài viết truy lại toàn bộ diễn biến câu chuyện, cho thấy nó không bắt đầu từ tháng 9/2026 mà từ 19 tháng trước — thời điểm mối quan hệ đối tác giữa OpenAI và Figure AI đổ vỡ. Hai công ty từng công bố hợp tác vào tháng 2/2024, kết hợp khả năng suy luận ngôn ngữ tự nhiên của OpenAI với phần cứng robot của Figure. Nhưng đến tháng 2/2025, CEO Figure AI tuyên bố công ty đã đạt "đột phá lớn" trong việc tự phát triển AI cho robot hoàn toàn nội bộ, lập luận rằng AI hiện thân không thể phát triển hiệu quả nếu tách rời khỏi phần cứng.',
        ],
      },
      {
        heading: 'Ba câu hỏi còn bỏ ngỏ',
        paragraphs: [
          'Tác giả nêu ra ba vấn đề lớn chưa có lời giải đối với tham vọng robot của OpenAI:',
          '1. Công ty hiện chưa công khai bất kỳ đối tác nào về sản xuất linh kiện chấp hành, cảm biến hay dây chuyền lắp ráp — những yếu tố bắt buộc để sản xuất phần cứng ở quy mô lớn.',
          '2. Tồn tại mâu thuẫn nội bộ chưa được giải quyết giữa tham vọng làm robot dân dụng và các hợp đồng quốc phòng hiện tại của công ty, từng khiến một nhân sự phụ trách mảng này từ chức.',
          '3. Phản ứng của Figure và các công ty robot khác — vốn từng là đối tác nay có thể trở thành đối thủ cạnh tranh trực tiếp — vẫn là một ẩn số đáng theo dõi.',
        ],
      },
    ],
  },
  {
    slug: 'nvidia-loi-the-tu-chip-sang-von',
    title: 'Lợi thế cạnh tranh của Nvidia đang chuyển từ chip sang vốn',
    excerpt:
      'Thay vì chỉ dựa vào ưu thế công nghệ chip, Nvidia đang tận dụng sức mạnh tài chính như công cụ chiến lược mới để duy trì vị thế dẫn đầu trong ngành AI.',
    date: '2026-09-08',
    category: 'Thị trường',
    coverImage: '/images/news/4.png',
    sections: [
      {
        paragraphs: [
          'Thay vì chỉ dựa vào ưu thế công nghệ chip thuần túy, Nvidia đang tận dụng chính sức mạnh tài chính của mình như một công cụ chiến lược mới, nhằm duy trì và mở rộng vị thế dẫn đầu trong ngành công nghiệp AI, giữa lúc áp lực cạnh tranh từ nhiều đối thủ ngày càng gia tăng.',
          'Chỉ trong vòng một tuần, Nvidia đã công bố hai động thái tài chính đáng chú ý: một thỏa thuận tài trợ trị giá 500 tỷ USD cùng các định chế tài chính hàng đầu Phố Wall, nhằm hỗ trợ khách hàng doanh nghiệp mua sắm chip AI; và một cam kết hỗ trợ tài chính cho OpenAI lên tới 105 tỷ USD, phục vụ dự án hạ tầng trung tâm dữ liệu tại bang Ohio. Giới phân tích xem đây là cách để công nghệ của Nvidia tiếp tục thâm nhập sâu hơn vào thị trường, trong bối cảnh cạnh tranh ngày càng khốc liệt.',
        ],
      },
      {
        heading: 'Áp lực từ mọi phía',
        paragraphs: [
          'Áp lực đó thể hiện rõ qua các số liệu gần đây. Google đã bắt đầu ghi nhận doanh thu từ việc bán ra bộ vi xử lý TPU tự phát triển, đóng góp đáng kể vào mức tăng trưởng 82% của mảng điện toán đám mây trong quý gần nhất. Trong khi đó, AMD báo cáo mảng kinh doanh trung tâm dữ liệu tăng trưởng hơn 100% so với cùng kỳ, với hệ thống rack-scale đầu tiên mang tên Helios dự kiến xuất xưởng vào cuối năm nay.',
          'Một chuyên gia phân tích công nghệ nhận định rằng sự cạnh tranh gia tăng từ cả Google, AMD lẫn các nhà sản xuất chip chuyên dụng như Cerebras đang dần bào mòn biên lợi nhuận vượt trội mà Nvidia từng tận hưởng trong nhiều năm qua. Điều này buộc công ty phải chủ động đa dạng hóa chiến lược kinh doanh — không chỉ bán chip đơn thuần mà còn mở rộng sang vai trò nhà cung cấp tài chính, đối tác chiến lược cho toàn bộ hệ sinh thái AI.',
        ],
      },
    ],
  },
  {
    slug: 'nvidia-tang-hon-10-phan-tram',
    title: 'Nvidia tăng hơn 10% trong tuần khi nỗi lo "bong bóng AI" hạ nhiệt',
    excerpt:
      'Cổ phiếu Nvidia phục hồi mạnh mẽ chỉ một tuần sau đợt bán tháo do lo ngại định giá ngành bán dẫn AI, nhờ thông tin bất ngờ từ SpaceX.',
    date: '2026-09-09',
    category: 'Thị trường',
    coverImage: '/images/news/5.png',
    sections: [
      {
        paragraphs: [
          'Cổ phiếu Nvidia đã phục hồi mạnh mẽ chỉ một tuần sau đợt bán tháo do lo ngại định giá ngành bán dẫn AI đã vượt quá xa so với nền tảng tài chính thực tế, nhờ một thông tin bất ngờ từ SpaceX.',
        ],
      },
      {
        heading: 'Áp lực bán tháo lan rộng',
        paragraphs: [
          'Trước đó, nhóm cổ phiếu bán dẫn nói chung đã chịu áp lực bán mạnh trong suốt một tuần, khi giới đầu tư bắt đầu hoài nghi liệu làn sóng đầu tư ồ ạt vào hạ tầng AI toàn cầu có thực sự được hỗ trợ bởi nhu cầu và doanh thu tương xứng, hay chỉ đơn thuần là một đợt tăng trưởng nóng thiếu nền tảng vững chắc. Tâm lý thận trọng này đã lan rộng ra toàn ngành, kéo giá cổ phiếu Nvidia đi xuống cùng các đối thủ.',
        ],
      },
      {
        heading: 'SpaceX đảo chiều tâm lý thị trường',
        paragraphs: [
          'Tuy nhiên, tâm lý thị trường nhanh chóng chuyển sang tích cực chỉ vài ngày sau đó. Chất xúc tác chính đến từ SpaceX: trong buổi báo cáo kết quả kinh doanh đầu tiên của công ty, Elon Musk công bố kế hoạch xây dựng các trung tâm dữ liệu không chỉ trên mặt đất mà còn ngay trong không gian, sử dụng hoàn toàn chip của Nvidia — cụ thể là hệ thống rack-scale NVL72 dựa trên nền tảng thế hệ mới Vera Rubin, với các phiên bản được điều chỉnh để phóng lên quỹ đạo quanh Trái Đất.',
          'Nhờ động lực này, Nvidia đã khép lại tuần giao dịch với mức tăng ấn tượng hơn 10%, bất chấp một báo cáo trước đó từ hãng nghiên cứu The Information cho biết Nvidia đang cân nhắc giảm dung lượng bộ nhớ băng thông cao trên dòng chip Rubin Ultra sắp ra mắt, do tình trạng thiếu hụt bộ nhớ mang tính toàn cầu — một rủi ro chuỗi cung ứng vẫn còn treo lơ lửng phía trước.',
        ],
      },
    ],
  },
  {
    slug: 'my-cao-buoc-alibaba-deepseek',
    title: 'Mỹ cáo buộc Alibaba, DeepSeek "đánh cắp có hệ thống" công nghệ AI',
    excerpt:
      'Ba cơ quan an ninh hàng đầu Mỹ đồng loạt cáo buộc các công ty AI Trung Quốc khai thác trái phép công nghệ Mỹ ở quy mô công nghiệp, đúng trước thềm thượng đỉnh Mỹ – Trung.',
    date: '2026-09-10',
    category: 'Địa chính trị',
    coverImage: '/images/news/6.png',
    sections: [
      {
        paragraphs: [
          'Ba cơ quan an ninh hàng đầu của Mỹ vừa đồng loạt cáo buộc các công ty AI Trung Quốc khai thác trái phép công nghệ Mỹ ở quy mô công nghiệp, đúng vào thời điểm nhạy cảm trước thềm cuộc gặp thượng đỉnh Mỹ – Trung.',
        ],
      },
      {
        heading: 'Cáo buộc "chưng cất mô hình" ở quy mô công nghiệp',
        paragraphs: [
          'Trong một tuyên bố chung công bố vào thứ Ba, Cơ quan An ninh Quốc gia (NSA), Cục Điều tra Liên bang (FBI) và Cơ quan An ninh mạng và Cơ sở hạ tầng (CISA) cáo buộc một loạt công ty công nghệ Trung Quốc — bao gồm DeepSeek, Moonshot AI, Alibaba, MiniMax, StepFun và Z.AI — đã sử dụng kỹ thuật "chưng cất mô hình" kể từ ít nhất năm 2024, nhằm khai thác và trích xuất tri thức từ các hệ thống AI của Mỹ ở quy mô mà các cơ quan này mô tả là "công nghiệp".',
          'Theo tuyên bố, kỹ thuật chưng cất cho phép một mô hình AI "học lại" từ đầu ra của một mô hình khác mà không cần truy cập trực tiếp vào dữ liệu huấn luyện gốc hay kiến trúc nội bộ. Đây vốn là phương pháp phổ biến trong nghiên cứu AI, nhưng bị cáo buộc đã được sử dụng với mục đích và quy mô mang tính hệ thống, vượt ra ngoài phạm vi nghiên cứu thông thường. Các cơ quan an ninh Mỹ khuyến cáo giới phát triển công nghệ tại Thung lũng Silicon cần chủ động áp dụng các biện pháp bảo vệ chặt chẽ hơn đối với thành quả nghiên cứu và mô hình của mình.',
        ],
      },
      {
        heading: 'Thời điểm nhạy cảm về ngoại giao',
        paragraphs: [
          'Diễn biến này đặc biệt được chú ý về mặt thời điểm: tuyên bố được đưa ra chỉ vài tuần trước khi Tổng thống Mỹ dự kiến tiếp đón Chủ tịch Trung Quốc tại Washington trong khuôn khổ một hội nghị cấp cao song phương, khiến câu chuyện công nghệ này gắn chặt thêm với bối cảnh ngoại giao và cạnh tranh chiến lược giữa hai nền kinh tế lớn nhất thế giới.',
        ],
      },
    ],
  },
  {
    slug: 'trung-quoc-tung-loat-mo-hinh-ma-nguon-mo',
    title: 'Trung Quốc tung loạt mô hình mã nguồn mở, khiến các hãng AI Mỹ lo ngại',
    excerpt:
      'Chỉ trong vài ngày, hai công ty công nghệ hàng đầu Trung Quốc liên tiếp ra mắt các mô hình AI mới, đẩy cuộc đua mã nguồn mở toàn cầu lên một nấc thang mới.',
    date: '2026-09-11',
    category: 'Công nghệ',
    coverImage: '/images/news/7.png',
    sections: [
      {
        paragraphs: [
          'Chỉ trong vài ngày, hai công ty công nghệ hàng đầu Trung Quốc liên tiếp ra mắt các mô hình AI mới, đẩy cuộc đua mã nguồn mở toàn cầu lên một nấc thang mới.',
        ],
      },
      {
        heading: 'Qwen3.8-Max: mô hình lớn nhất của Alibaba',
        paragraphs: [
          'Alibaba chính thức giới thiệu Qwen3.8-Max, mô hình lớn nhất từ trước đến nay của hãng với 2,4 nghìn tỷ tham số, sử dụng kiến trúc "hỗn hợp chuyên gia" — chỉ khoảng 95 tỷ tham số được kích hoạt cho mỗi tác vụ, giúp giảm đáng kể chi phí tính toán và độ trễ phản hồi so với việc kích hoạt toàn bộ mô hình. Mô hình này được đánh giá có năng lực ngang ngửa các sản phẩm hàng đầu của OpenAI và Anthropic, hỗ trợ xử lý đồng thời văn bản, hình ảnh và video, với cửa sổ ngữ cảnh lên tới một triệu token. Theo Alibaba, mô hình này thậm chí đã hoàn thành một dự án phát triển phần mềm kéo dài 16 ngày một cách tự động.',
        ],
      },
      {
        heading: 'DeepSeek chọn hướng đi khác: tối ưu chi phí',
        paragraphs: [
          'Chỉ vài ngày trước đó, DeepSeek cũng phát hành mô hình V4-Flash với cách tiếp cận hoàn toàn khác biệt: thay vì chạy đua thuần túy về quy mô tham số, hãng tối ưu hóa hiệu năng trên một số lượng tham số nhỏ hơn nhiều — 284 tỷ tham số tổng, trong đó chỉ 13 tỷ được kích hoạt khi suy luận — giúp mô hình có thể vừa gọn trong khoảng 142 GB bộ nhớ GPU.',
          'Theo đơn vị nghiên cứu benchmark độc lập Artificial Analysis, V4-Flash đạt hiệu năng gần tương đương mô hình phổ thông giá rẻ của OpenAI, nhưng với chi phí vận hành thấp hơn khoảng 40%, cụ thể ở mức 0,14 USD cho mỗi triệu token đầu vào và 0,28 USD cho mỗi triệu token đầu ra. Diễn biến này cho thấy "mặt trận" cạnh tranh mới của ngành AI Trung Quốc đã dịch chuyển từ việc chạy đua sức mạnh thuần túy sang bài toán cân bằng giữa hiệu năng, quy mô và chi phí vận hành thực tế cho doanh nghiệp.',
        ],
      },
    ],
  },
  {
    slug: 'qwen-alibaba-vuot-meta-google',
    title: 'Mô hình mã nguồn mở Qwen của Alibaba vượt Meta, Google về quy mô toàn cầu',
    excerpt:
      'Báo cáo từ Hugging Face cho thấy các phòng thí nghiệm AI Trung Quốc liên tục dẫn đầu về quy mô mô hình mã nguồn mở trong suốt năm 2026.',
    date: '2026-09-11',
    category: 'Công nghệ',
    coverImage: '/images/news/8.png',
    sections: [
      {
        paragraphs: [
          'Một báo cáo từ nền tảng Hugging Face cho thấy các phòng thí nghiệm AI Trung Quốc liên tục dẫn đầu về quy mô mô hình mã nguồn mở trong suốt năm 2026, đánh dấu một bước ngoặt đáng chú ý trong cán cân công nghệ toàn cầu — vốn từ lâu được mặc định nghiêng về phía các tập đoàn công nghệ Mỹ.',
        ],
      },
      {
        heading: 'Khoảng cách về quy mô tham số ngày càng rõ rệt',
        paragraphs: [
          'Theo dữ liệu được trích dẫn trong báo cáo, gần như mỗi tháng trong năm 2026, mô hình mã nguồn mở lớn và mạnh nhất do một phòng thí nghiệm Trung Quốc phát hành đều có quy mô tham số vượt trội so với mô hình tương ứng tốt nhất từ một phòng thí nghiệm Mỹ. Cụ thể, "mức trần" quy mô tham số của Trung Quốc trong các tháng được khảo sát dao động từ khoảng 754 tỷ đến 2,78 nghìn tỷ tham số, trong khi "mức trần" của Mỹ trong 5 trên 7 tháng được khảo sát vẫn ở dưới ngưỡng 130 tỷ tham số — một khoảng cách không hề nhỏ nếu tính theo đơn vị tuyệt đối.',
        ],
      },
      {
        heading: 'Không chỉ Qwen mà là cả một hệ sinh thái',
        paragraphs: [
          'Giới quan sát trong ngành nhận định rằng sự vươn lên của Qwen — cùng các mô hình khác như Kimi K3 của Moonshot AI, các phiên bản của DeepSeek, và GLM-5.3 của Zhipu AI — cho thấy chiến lược "giá rẻ, dễ tùy biến, mở mã nguồn" của Trung Quốc đang được cộng đồng lập trình viên toàn cầu đón nhận rộng rãi, chứ không chỉ dừng lại ở một hiện tượng đơn lẻ. Điều này phản ánh một bước chuyển mang tính cấu trúc: ngành AI Trung Quốc dường như không còn chỉ ở vị thế "đuổi kịp" phương Tây như nhiều năm trước, mà đang dần có khả năng "đặt chuẩn" cho toàn bộ hệ sinh thái mã nguồn mở thế giới — nơi các nhà phát triển độc lập, startup và cả doanh nghiệp lớn ngày càng có xu hướng lựa chọn các mô hình mở này làm nền tảng xây dựng sản phẩm.',
        ],
      },
      {
        heading: 'Kiểm soát xuất khẩu của Mỹ chưa cho thấy hiệu quả rõ rệt',
        paragraphs: [
          'Bài báo cũng đề cập đến việc các biện pháp kiểm soát xuất khẩu công nghệ của Mỹ — bao gồm việc tạm ngừng quyền truy cập quốc tế đối với mô hình Claude Fable 5 của Anthropic hồi mùa hè 2026 — dường như chưa làm chậm lại đáng kể đà phát triển của các đối thủ Trung Quốc. Trong khi các biện pháp hạn chế nhắm tới việc làm chậm khả năng tiếp cận công nghệ tiên tiến, các công ty Trung Quốc vẫn tiếp tục ra mắt các mô hình nền tảng mới với tần suất dày đặc, đặt ra câu hỏi về hiệu quả thực sự của chính sách kiểm soát công nghệ trong bối cảnh cạnh tranh AI toàn cầu hiện nay.',
        ],
      },
    ],
  },
  {
    slug: 'cuoc-dua-ai-trung-quoc-chi-phi-van-hanh',
    title: 'Cuộc đua AI Trung Quốc chuyển sang "mặt trận" chi phí vận hành',
    excerpt:
      'Các công ty công nghệ Trung Quốc giờ đây cạnh tranh khốc liệt trên mặt trận chi phí vận hành AI cho doanh nghiệp — yếu tố quyết định khả năng thương mại hóa quy mô lớn.',
    date: '2026-09-12',
    category: 'Công nghệ',
    coverImage: '/images/news/9.png',
    sections: [
      {
        paragraphs: [
          'Không chỉ chạy đua thuần túy về sức mạnh mô hình, các công ty công nghệ Trung Quốc giờ đây đang cạnh tranh khốc liệt trên một mặt trận mới và mang tính thực tiễn hơn nhiều: bài toán chi phí vận hành AI cho doanh nghiệp — yếu tố quyết định trực tiếp khả năng thương mại hóa quy mô lớn.',
        ],
      },
      {
        heading: 'Cạnh tranh nội địa ngày càng khốc liệt',
        paragraphs: [
          'Việc Alibaba ra mắt Qwen3.8-Max diễn ra giữa lúc cạnh tranh nội địa tại Trung Quốc ngày càng gay gắt, đặc biệt đến từ Moonshot AI với mô hình Kimi K3 có quy mô lên tới 2,8 nghìn tỷ tham số — chỉ nhỉnh hơn đôi chút so với Qwen3.8-Max. Trong khi đó, DeepSeek, vốn đã gây chấn động thị trường công nghệ toàn cầu năm trước với chiến lược chi phí thấp, tiếp tục củng cố vị thế "người dẫn đầu về giá" khi ra mắt mô hình V4-Flash chỉ vài ngày trước sự kiện của Alibaba, cho thấy nhịp độ ra mắt sản phẩm trong ngành đang được đẩy lên mức chưa từng có.',
        ],
      },
      {
        heading: 'Chi phí cho mỗi bài kiểm tra: thước đo mới của cuộc đua',
        paragraphs: [
          'Theo ước tính của đơn vị nghiên cứu benchmark độc lập Artificial Analysis, chi phí trung bình để hoàn thành một bài kiểm tra chuẩn trên V4-Flash chỉ vào khoảng 0,03 USD — thấp hơn đáng kể so với các đối thủ cùng phân khúc. Để so sánh, Kimi K3 của Moonshot ước tính tiêu tốn khoảng 0,86 USD mỗi bài kiểm tra, mô hình phổ thông GPT-5.6 của OpenAI ở mức khoảng 1,86 USD, còn Claude Fable 5 của Anthropic lên tới 3,15 USD — một khoảng cách hàng chục lần giữa mô hình rẻ nhất và đắt nhất trong danh sách so sánh.',
        ],
      },
      {
        heading: 'Vì sao chỉ số này quan trọng hơn giá niêm yết',
        paragraphs: [
          'Đơn vị nghiên cứu này lập luận rằng chỉ số chi phí tính theo mỗi bài kiểm tra phản ánh thực tế sát hơn nhiều so với việc chỉ so sánh mức giá niêm yết trên mỗi triệu token, bởi nó đã tính đến cả khối lượng dữ liệu mà mô hình cần xử lý và tạo ra để hoàn thành trọn vẹn một tác vụ. Nói cách khác, một mô hình có giá niêm yết thấp nhưng lại cần nhiều bước suy luận, nhiều token trung gian hơn để đi đến kết quả cuối cùng, vẫn có thể tốn kém hơn trong thực tế sử dụng so với một mô hình giá niêm yết cao hơn nhưng xử lý hiệu quả, gọn gàng hơn. Đây được xem là lý do vì sao các doanh nghiệp ngày càng chú trọng đến chỉ số này khi lựa chọn mô hình để triển khai ở quy mô sản xuất.',
        ],
      },
    ],
  },
  {
    slug: 'tong-hop-tin-robot-hinh-nguoi-thang-9',
    title: 'Tổng hợp tin robot hình người tháng 9/2026: từ trình diễn đến thương mại hóa',
    excerpt:
      'Ngành robot hình người toàn cầu tăng tốc mạnh trong tháng 9, với dấu ấn từ sự kiện lớn lẫn bước tiến về sản lượng thương mại thực tế.',
    date: '2026-09-15',
    category: 'Robotics',
    coverImage: '/images/news/10.png',
    sections: [
      {
        paragraphs: [
          'Ngành công nghiệp robot hình người toàn cầu tiếp tục tăng tốc mạnh mẽ trong tháng 9, với dấu ấn từ các sự kiện lớn mang tính biểu tượng lẫn những bước tiến quan trọng về sản lượng thương mại thực tế — cho thấy ngành này đang dần chuyển từ giai đoạn trình diễn công nghệ sang giai đoạn triển khai ở quy mô lớn hơn.',
        ],
      },
      {
        heading: 'Những cột mốc đáng chú ý trong tháng',
        paragraphs: [
          'Tháng 9/2026 chứng kiến nhiều cột mốc quan trọng của ngành diễn ra gần như song song. Trước hết, sự kiện World Humanoid Robot Games ghi nhận những màn trình diễn khả năng vận động ấn tượng nhất từ trước đến nay, cho thấy tiến bộ rõ rệt về khả năng giữ thăng bằng và di chuyển linh hoạt của robot so với các thế hệ trước. Bên cạnh đó, công ty Unitree đã hoàn tất đợt phát hành cổ phiếu lần đầu ra công chúng trên sàn giao dịch STAR Market tại Thượng Hải vào ngày 19/8, trở thành đợt IPO thuần robot hình người đầu tiên tại Trung Quốc đại lục, với cổ phiếu tăng giá hàng trăm phần trăm ngay trong ngày chào sàn — một tín hiệu cho thấy sự quan tâm mạnh mẽ của thị trường vốn đối với lĩnh vực này. Trong khi đó, AgiBot và Figure AI tiếp tục duy trì vị thế dẫn đầu về sản lượng xuất xưởng thực tế.',
        ],
      },
      {
        heading: 'Ứng dụng thương mại đang dần mở rộng',
        paragraphs: [
          'Về mặt ứng dụng thương mại, robot Figure 03 tiếp tục thực hiện các công việc công nghiệp có trả phí, bao gồm sắp xếp linh kiện tại nhà máy BMW ở Spartanburg cùng nhiều dự án thí điểm logistics khác, với sản lượng đã vượt mốc 1.000 đơn vị — một con số cho thấy quá trình chuyển từ thử nghiệm sang vận hành thực tế đang có tiến triển cụ thể. Đáng chú ý hơn, UBTech đã bắt đầu giao những lô hàng robot đồng hành U1 đầu tiên cho người tiêu dùng vào giữa tháng 9, với hơn 13.000 đơn đặt trước. Khác với hầu hết các sản phẩm khác trong ngành vốn tập trung vào tác vụ công nghiệp hoặc logistics, U1 hướng tới phân khúc robot companion trong gia đình — cho thấy thị trường robot hình người đang bắt đầu phân hóa thành nhiều phân khúc ứng dụng khác nhau.',
        ],
      },
      {
        heading: 'Bức tranh tăng trưởng toàn ngành',
        paragraphs: [
          'Số liệu tổng hợp nửa đầu năm 2026 cho thấy sản lượng robot hình người toàn cầu tăng khoảng 272% so với cùng kỳ năm trước, đạt khoảng 19.000–22.000 đơn vị xuất xưởng — một tốc độ tăng trưởng phản ánh giai đoạn bùng nổ đầu tư và sản xuất của ngành. Các nhà sản xuất Trung Quốc hiện chiếm tới 93–97% thị phần sản lượng toàn cầu, một tỷ lệ áp đảo gần như tuyệt đối, trong khi ứng dụng công nghiệp và thương mại hiện chiếm hơn 70% tổng khối lượng triển khai — cho thấy động lực tăng trưởng chính của ngành hiện nay đến từ nhu cầu thực tế trong sản xuất và logistics, hơn là từ các ứng dụng tiêu dùng còn non trẻ.',
        ],
      },
    ],
  },
  {
    slug: 'toan-canh-nganh-robot-hinh-nguoi-2026',
    title: 'Toàn cảnh ngành robot hình người 2026: khoảng cách giữa lời đồn và thực tế triển khai',
    excerpt:
      'Hơn 140 công ty đang sản xuất robot hình người, nhưng số liệu triển khai thực tế thường bị thổi phồng so với những gì công bố chính thức.',
    date: '2026-09-15',
    category: 'Robotics',
    coverImage: '/images/news/11.png',
    sections: [
      {
        paragraphs: [
          'Hơn 140 công ty trên toàn thế giới hiện đang sản xuất robot hình người, nhưng số liệu triển khai thực tế thường bị thổi phồng đáng kể so với những gì các công ty công bố chính thức, theo một bài phân tích tổng hợp mới được công bố — đặt ra lời cảnh báo về việc cần thận trọng khi tiếp nhận các con số ấn tượng lan truyền trên truyền thông.',
        ],
      },
      {
        heading: 'Bản đồ cạnh tranh: Mỹ dẫn đầu về công nghệ, Trung Quốc áp đảo về sản lượng',
        paragraphs: [
          'Các tên tuổi lớn nhất trong ngành hiện nay bao gồm Tesla với dòng Optimus, Figure AI với mẫu Figure 03, Boston Dynamics với Atlas, Agility Robotics với Digit, cùng nhiều công ty Trung Quốc như Unitree, AgiBot, UBTech, cũng như các tên tuổi mới nổi như 1X Technologies và Neura Robotics. Bức tranh cạnh tranh toàn cầu cho thấy một sự phân hóa rõ rệt: trong khi các công ty Mỹ dẫn đầu về khả năng huy động vốn đầu tư mạo hiểm và nền tảng công nghệ AI-first, các công ty Trung Quốc lại chiếm ưu thế gần như tuyệt đối về sản lượng thực tế, với hơn 80% số lượng robot được lắp đặt trên toàn cầu trong năm 2025 đến từ các nhà sản xuất nước này.',
        ],
      },
      {
        heading: 'Nhà máy sản xuất robot quy mô lớn đầu tiên tại Mỹ',
        paragraphs: [
          'Đáng chú ý, Agility Robotics hiện vận hành nhà máy sản xuất robot hình người quy mô đầu tiên tại Mỹ — có tên RoboFab, đặt tại Salem, bang Oregon — với công suất thiết kế lên tới 10.000 đơn vị mỗi năm, chuyên sản xuất robot Digit phục vụ tự động hóa kho vận. Amazon đã triển khai Digit tại các trung tâm hoàn tất đơn hàng của mình, một trong những trường hợp ứng dụng thực tế quy mô lớn hiếm hoi được xác nhận công khai. Theo tài liệu gửi nhà đầu tư công khai vào tháng 6/2026, Agility định giá dịch vụ Digit theo mô hình robot-as-a-service ở mức khoảng 8.500 USD mỗi tháng cho mỗi đơn vị.',
        ],
      },
      {
        heading: 'Những con số cần được kiểm chứng',
        paragraphs: [
          'Tuy nhiên, một bài phân tích khác lại đặt dấu hỏi nghiêm túc về tính xác thực của những con số triển khai được lan truyền rộng rãi trên truyền thông — chẳng hạn tuyên bố Tesla đã xuất xưởng vượt mốc 50.000 robot Optimus cộng dồn, hay Figure AI đã triển khai hơn 10.000 robot tại các kho hàng đối tác. Theo bài viết, điểm mấu chốt cần lưu ý là không một con số nào trong số này thực sự đến từ báo cáo tài chính chính thức của chính các công ty liên quan, mà phần lớn xuất phát từ các phát ngôn truyền thông, bài đăng mạng xã hội hoặc suy đoán của giới quan sát — điều này cho thấy khoảng cách giữa hình ảnh truyền thông và thực tế triển khai của ngành vẫn còn khá lớn, và người đọc cần thận trọng khi tiếp nhận các số liệu chưa được kiểm chứng độc lập.',
        ],
      },
    ],
  },
  {
    slug: 'sony-warner-kien-anthropic',
    title: 'Sony Music và Warner kiện Anthropic, cáo buộc "chiến dịch đánh cắp bản quyền táo bạo"',
    excerpt:
      'Hai tập đoàn âm nhạc hàng đầu thế giới khởi kiện Anthropic, mở mặt trận pháp lý mới xoay quanh việc dùng nội dung có bản quyền để huấn luyện AI.',
    date: '2026-09-13',
    category: 'Pháp lý',
    coverImage: '/images/news/12.png',
    sections: [
      {
        paragraphs: [
          'Hai tập đoàn âm nhạc hàng đầu thế giới đã chính thức khởi kiện Anthropic, mở ra một mặt trận pháp lý mới xoay quanh việc các công ty AI sử dụng nội dung có bản quyền để huấn luyện mô hình ngôn ngữ — lần này là trong lĩnh vực âm nhạc, sau khi ngành xuất bản sách đã trải qua một cuộc chiến pháp lý tương tự.',
        ],
      },
      {
        heading: 'Nội dung đơn kiện',
        paragraphs: [
          'Đơn kiện được nộp vào tối thứ Sáu tại tòa án liên bang khu vực Bắc California, nhắm vào Anthropic cùng CEO Dario Amodei và đồng sáng lập Benjamin Mann với tư cách cá nhân — một chi tiết đáng chú ý cho thấy mức độ nghiêm trọng mà các nguyên đơn muốn nhấn mạnh. Theo nội dung đơn kiện, Anthropic đã tiến hành một "chiến dịch có hệ thống" nhằm tải trái phép, thu thập dữ liệu và sao chép hàng chục nghìn tác phẩm âm nhạc có bản quyền — bao gồm cả lời bài hát lẫn bản ký âm — thông qua hai kho lưu trữ số không được cấp phép, để phục vụ huấn luyện mô hình Claude. Đơn kiện cũng cáo buộc rằng Claude có khả năng tái tạo lời bài hát gần như nguyên văn khi được người dùng yêu cầu, điều mà phía nguyên đơn xem là bằng chứng cho thấy các tác phẩm gốc đã thực sự được đưa vào dữ liệu huấn luyện.',
        ],
      },
      {
        heading: 'Phản ứng của Anthropic',
        paragraphs: [
          'Đại diện Anthropic đã phản bác các cáo buộc, khẳng định đây là vụ kiện thứ ba dựa trên những lập luận tương tự từ cùng một nhóm luật sư — nhóm từng đại diện cho các nguyên đơn trong vụ kiện Bartz v. Anthropic liên quan đến bản quyền sách trước đó. Công ty tuyên bố sẽ "phản bác mạnh mẽ" trước tòa, đồng thời lập luận rằng việc sử dụng nội dung có bản quyền để huấn luyện AI thuộc phạm vi sử dụng hợp lý theo phán quyết của một thẩm phán trong vụ kiện trước đó. Tuy vậy, đáng chú ý là chính phán quyết đó cũng nêu rõ rằng việc thu thập nội dung thông qua các kênh vi phạm bản quyền là không hợp pháp, bất kể mục đích sử dụng sau đó là gì — một điểm mà phía nguyên đơn trong vụ kiện mới nhiều khả năng sẽ tiếp tục khai thác.',
        ],
      },
      {
        heading: 'Tiền lệ và mức độ rủi ro tài chính',
        paragraphs: [
          'Đây không phải lần đầu Anthropic đối mặt với cáo buộc tương tự. Công ty từng đồng ý dàn xếp vụ kiện bản quyền sách nói trên với mức bồi thường kỷ lục 1,5 tỷ USD vào năm 2025 — một trong những khoản dàn xếp bản quyền lớn nhất trong lịch sử ngành công nghệ. Vụ kiện mới từ Sony/Warner, với mức đòi bồi thường lên tới 150.000 USD cho mỗi tác phẩm bị vi phạm, có khả năng còn tạo ra một tiền lệ pháp lý lớn hơn nữa nếu được xét xử đến cùng, đặc biệt khi xét đến quy mô hàng chục nghìn tác phẩm được đề cập trong đơn kiện.',
        ],
      },
    ],
  },
  {
    slug: 'vu-kien-ban-quyen-anthropic-keo-dai',
    title: 'Vụ kiện bản quyền nhắm vào Anthropic có thể kéo dài nhiều năm',
    excerpt:
      'Giới quan sát nhận định vụ kiện Sony Music và Warner mới chỉ là "phát súng mở màn" cho cuộc chiến pháp lý dài hơi về bản quyền âm nhạc trong kỷ nguyên AI tạo sinh.',
    date: '2026-09-13',
    category: 'Pháp lý',
    coverImage: '/images/news/13.png',
    sections: [
      {
        paragraphs: [
          'Giới quan sát nhận định vụ kiện của Sony Music và Warner mới chỉ là "phát súng mở màn" cho một cuộc chiến pháp lý dài hơi hơn nhiều về bản quyền âm nhạc trong kỷ nguyên AI tạo sinh, với nhiều lớp phức tạp pháp lý còn chưa được giải quyết triệt để.',
        ],
      },
      {
        heading: 'Cấu trúc bản quyền âm nhạc phức tạp hơn nhiều so với văn bản hay hình ảnh',
        paragraphs: [
          'Theo phân tích của các nhà báo chuyên trách mảng truyền thông và giải trí, hệ thống bản quyền âm nhạc vốn có cấu trúc pháp lý phức tạp hơn nhiều so với văn bản hay hình ảnh thông thường — vốn là hai loại nội dung từng là trung tâm của các vụ kiện AI trước đây. Một bài hát thương mại có thể chứa nhiều lớp bản quyền tách biệt: lời bài hát, bản ghi âm, và phần soạn nhạc — mỗi lớp có thể thuộc sở hữu của những chủ thể khác nhau như nghệ sĩ biểu diễn, nhà xuất bản và hãng thu âm. Cấu trúc nhiều lớp này khiến các công ty AI như Anthropic có nguy cơ phải đối mặt với nhiều vụ kiện riêng lẻ cho cùng một bài hát, đến từ những nguyên đơn khác nhau nắm giữ những phần bản quyền khác nhau — thay vì chỉ đối mặt với một vụ kiện duy nhất cho mỗi tác phẩm như thường thấy ở lĩnh vực xuất bản sách.',
        ],
      },
      {
        heading: 'Phạm vi vụ kiện Sony/Warner đặc biệt rộng',
        paragraphs: [
          'Vụ kiện của Sony/Warner được đánh giá là đặc biệt rộng về phạm vi vì nhắm tới hàng chục nghìn tác phẩm cùng lúc, trong khi các vụ kiện tương tự trước đó — chẳng hạn vụ kiện của BMG nhắm vào Anthropic — chỉ tập trung vào khoảng 493 tác phẩm cụ thể. Sự chênh lệch về quy mô này cho thấy mức độ rủi ro tài chính tiềm tàng đối với Anthropic trong vụ kiện mới là lớn hơn đáng kể.',
        ],
      },
      {
        heading: 'Cơ chế bồi thường thiệt hại ấn định theo luật',
        paragraphs: [
          'Việc các bài hát thương mại thường có bản quyền được đăng ký cá nhân hóa rõ ràng cho từng thành phần giúp các nguyên đơn có cơ sở pháp lý vững chắc để đòi bồi thường theo mức thiệt hại ấn định theo luật (statutory damages) — một cơ chế đặc thù của luật bản quyền Mỹ, theo đó nguyên đơn không cần phải chứng minh cụ thể mức thiệt hại tài chính thực tế trước tòa, mà chỉ cần chứng minh hành vi vi phạm để được hưởng mức bồi thường tối thiểu theo quy định pháp luật. Cơ chế này được xem là một trong những lý do khiến rủi ro tài chính từ các vụ kiện bản quyền âm nhạc có thể lớn hơn nhiều so với các loại vụ kiện bản quyền khác.',
        ],
      },
    ],
  },
  {
    slug: 'round-hill-music-kien-suno-anthropic',
    title: 'Round Hill Music kiện Suno và Anthropic, đòi bồi thường tới 1 tỷ USD',
    excerpt:
      'Nhà xuất bản âm nhạc độc lập mở rộng làn sóng kiện tụng bản quyền, nhắm đồng thời vào nền tảng tạo nhạc AI lẫn nhà cung cấp mô hình nền tảng.',
    date: '2026-09-14',
    category: 'Pháp lý',
    coverImage: '/images/news/14.png',
    sections: [
      {
        paragraphs: [
          'Một nhà xuất bản âm nhạc độc lập tiếp tục mở rộng làn sóng kiện tụng bản quyền nhắm vào các công ty AI, lần này nhắm đồng thời vào cả nền tảng tạo nhạc AI lẫn nhà cung cấp mô hình nền tảng đứng sau — một cách tiếp cận pháp lý cho thấy chiến lược kiện tụng trong ngành đang ngày càng mở rộng phạm vi.',
        ],
      },
      {
        heading: 'Nội dung vụ kiện',
        paragraphs: [
          'Round Hill Music đã đệ đơn kiện tại tòa án liên bang California, cáo buộc cả Suno — nền tảng tạo nhạc bằng AI đang gây chú ý trên thị trường — lẫn Anthropic đã thu thập trái phép hàng trăm bài hát thuộc danh mục bản quyền của công ty để huấn luyện mô hình, mà không xin phép hay chi trả phí bản quyền tương ứng. Đây là vụ kiện mới nhất trong một chuỗi các vụ kiện nhắm vào Suno từ cả ba hãng thu âm lớn nhất thế giới — Universal Music Group, Sony Music và Warner Music Group — dù trước đó Suno đã đạt được thỏa thuận dàn xếp riêng với Warner Music Group, cho thấy các bên trong ngành có thể lựa chọn giữa con đường thương lượng hoặc theo đuổi kiện tụng đến cùng tùy vào từng trường hợp cụ thể.',
        ],
      },
      {
        heading: 'Xu hướng mở rộng trách nhiệm pháp lý theo chuỗi cung ứng công nghệ',
        paragraphs: [
          'Việc Round Hill Music đưa cả Anthropic vào chung một vụ kiện với Suno phản ánh một xu hướng đáng chú ý trong chiến lược pháp lý của ngành âm nhạc: các bên nguyên đơn ngày càng mở rộng phạm vi trách nhiệm pháp lý, không chỉ nhắm vào các ứng dụng tạo nội dung trực tiếp tiếp xúc với người dùng cuối như Suno, mà còn cả những công ty cung cấp hạ tầng mô hình nền tảng đứng phía sau như Anthropic. Điều này cho thấy rủi ro pháp lý về bản quyền trong ngành AI tạo sinh đang lan rộng theo cả chiều dọc của chuỗi cung ứng công nghệ — từ lớp ứng dụng cho đến lớp hạ tầng mô hình — thay vì chỉ giới hạn ở những công ty trực tiếp cung cấp sản phẩm cho người dùng.',
        ],
      },
    ],
  },
  {
    slug: 'salesforce-anthropic-claudeforce',
    title: 'Salesforce và Anthropic công bố "ClaudeForce": đưa Claude vào trung tâm hệ sinh thái Slack',
    excerpt:
      'Hai công ty mở rộng hợp tác chiến lược, đưa mô hình Claude trở thành "bộ não" mặc định xuyên suốt nền tảng làm việc Slack.',
    date: '2026-09-12',
    category: 'Doanh nghiệp',
    coverImage: '/images/news/15.png',
    sections: [
      {
        paragraphs: [
          'Hai công ty vừa mở rộng quan hệ hợp tác chiến lược, đưa mô hình Claude trở thành "bộ não" mặc định xuyên suốt toàn bộ nền tảng làm việc Slack — một bước đi cho thấy tham vọng của Salesforce trong việc tích hợp AI sâu hơn vào các sản phẩm cộng tác doanh nghiệp của mình.',
        ],
      },
      {
        heading: 'Vai trò của Claude trong hệ sinh thái Slack',
        paragraphs: [
          'Theo thông cáo báo chí chính thức, thông qua quan hệ hợp tác mở rộng lần này, Claude sẽ đóng vai trò là mô hình nền tảng mặc định cho Slack, vận hành xuyên suốt mọi lớp trải nghiệm của nền tảng — từ việc nâng cấp năng lực của tính năng trợ lý Slackbot cho đến hỗ trợ năng suất làm việc tổng thể cho người dùng doanh nghiệp. Sự kết hợp này được định vị là một phần trong chiến lược của Salesforce nhằm giúp các tổ chức trở thành "Agentic Enterprise" — mô hình doanh nghiệp nơi con người, các tác tử AI (AI agent), ứng dụng và dữ liệu được tích hợp liền mạch trên một nền tảng thống nhất, đáng tin cậy.',
        ],
      },
      {
        heading: 'Lộ trình triển khai',
        paragraphs: [
          'Chương trình hợp tác hiện đã được triển khai cho một nhóm khách hàng thí điểm được lựa chọn, với kế hoạch chính thức mở rộng ra bản beta công khai vào tháng 9/2026. Hai công ty cũng cho biết sẽ tiếp tục bổ sung thêm các "kỹ năng dựng sẵn" cho Claude trong hệ sinh thái Slack vào cuối năm nay, nhằm mở rộng phạm vi các tác vụ mà doanh nghiệp có thể tự động hóa thông qua sự kết hợp giữa hai nền tảng — cho thấy đây được xem là một khoản đầu tư dài hạn hơn là một tính năng bổ sung đơn thuần.',
        ],
      },
    ],
  },
  {
    slug: 'eu-thuc-thi-dao-luat-ai',
    title: 'EU chính thức thực thi Đạo luật AI: kỷ nguyên giám sát AI ở châu Âu bắt đầu',
    excerpt:
      'Từ đầu tháng 8/2026, Liên minh châu Âu chính thức bước vào giai đoạn thực thi các quy định minh bạch đối với hệ thống trí tuệ nhân tạo.',
    date: '2026-09-02',
    category: 'Quy định',
    coverImage: '/images/news/16.png',
    sections: [
      {
        paragraphs: [
          'Từ đầu tháng 8/2026, Liên minh châu Âu chính thức bước vào giai đoạn thực thi các quy định minh bạch đối với hệ thống trí tuệ nhân tạo, đánh dấu bước ngoặt quan trọng trong nỗ lực quản lý công nghệ này ở quy mô toàn khối — một trong những nỗ lực pháp lý tham vọng nhất thế giới trong lĩnh vực AI.',
        ],
      },
      {
        heading: 'Các yêu cầu minh bạch chính thức có hiệu lực',
        paragraphs: [
          'Kể từ ngày 2/8/2026, Văn phòng AI thuộc Ủy ban châu Âu cùng các cơ quan quản lý cấp quốc gia chính thức có thẩm quyền thực thi các điều khoản minh bạch theo Điều 50 của Đạo luật AI. Các yêu cầu bao gồm: hệ thống AI phải thông báo rõ ràng khi người dùng đang tương tác với AI thay vì con người; công khai các nội dung deepfake; gắn nhãn nội dung do AI tạo ra liên quan đến các vấn đề lợi ích công chúng; và đánh dấu nội dung tổng hợp theo định dạng mà máy tính có thể tự động đọc và nhận diện được.',
        ],
      },
      {
        heading: 'Lùi thời hạn cho các quy định "rủi ro cao"',
        paragraphs: [
          'Tuy nhiên, một gói sửa đổi mang tên "Digital Omnibus on AI" — chính thức có hiệu lực từ ngày 27/7/2026, chỉ vài ngày trước thời điểm áp dụng chính — đã lùi thời hạn cho các quy định khắt khe nhất, áp dụng cho hệ thống AI được xếp loại "rủi ro cao", sang tháng 12/2027 và tháng 8/2028 tùy theo loại hệ thống. Lý do được đưa ra là các tiêu chuẩn kỹ thuật cần thiết cùng năng lực giám sát tại nhiều quốc gia thành viên vẫn chưa sẵn sàng để thực thi đúng lịch trình ban đầu — một thừa nhận cho thấy khoảng cách giữa tham vọng lập pháp và năng lực triển khai thực tế.',
        ],
      },
      {
        heading: 'Đẩy nhanh tiến độ cấm nội dung AI xâm hại',
        paragraphs: [
          'Đáng chú ý, cùng gói sửa đổi này lại đẩy nhanh tiến độ ở một khía cạnh khác mang tính cấp bách hơn về mặt đạo đức: kể từ tháng 12/2026, EU sẽ chính thức cấm hoàn toàn các hệ thống AI có khả năng tạo ra nội dung khiêu dâm không có sự đồng thuận của người trong ảnh, hoặc nội dung liên quan đến xâm hại tình dục trẻ em. Doanh nghiệp vi phạm các hành vi AI bị cấm hoàn toàn có thể đối mặt mức phạt lên tới 35 triệu euro hoặc 7% doanh thu toàn cầu hằng năm; các vi phạm khác về nghĩa vụ của nhà vận hành có thể bị phạt tới 15 triệu euro hoặc 3% doanh thu toàn cầu — cho thấy dù một số quy định được lùi thời hạn, EU vẫn giữ lập trường cứng rắn đối với những nội dung được xem là có nguy cơ gây hại nghiêm trọng nhất.',
        ],
      },
    ],
  },
  {
    slug: 'quoc-hoi-my-dung-sao-chep-luat-ai-chau-au',
    title: 'Bài bình luận: Quốc hội Mỹ đừng sao chép luật AI của châu Âu',
    excerpt:
      'Việc châu Âu buộc phải lùi thời hạn thực thi phần quy định khó nhất trong Đạo luật AI được xem là bài học cảnh báo cho các nhà lập pháp Mỹ.',
    date: '2026-09-03',
    category: 'Quy định',
    coverImage: '/images/news/17.png',
    sections: [
      {
        paragraphs: [
          'Việc châu Âu buộc phải lùi thời hạn thực thi phần quy định khó nhất trong Đạo luật AI được một cây bút bình luận xem là bài học cảnh báo trực tiếp cho các nhà lập pháp Mỹ, trong bối cảnh Quốc hội Mỹ vẫn đang cân nhắc các khung pháp lý riêng cho AI.',
        ],
      },
      {
        heading: 'Bài học từ sự chậm trễ của châu Âu',
        paragraphs: [
          'Trong bài bình luận đăng trên chuyên mục quan điểm, tác giả — người tự nhận có kinh nghiệm quan sát trực tiếp quá trình này — cho rằng việc EU phải hoãn phần quy định về hệ thống AI "rủi ro cao" thêm tới 16 tháng, chỉ vài tuần sau khi các quy định minh bạch chính thức bắt đầu có hiệu lực, phản ánh một thực tế đáng suy ngẫm: ngay chính những cơ quan đã soạn thảo ra bộ luật AI được xem là tham vọng nhất thế giới cũng không thể tự xây dựng kịp bộ máy giám sát và các tiêu chuẩn kỹ thuật cần thiết theo đúng lịch trình mà họ tự đặt ra.',
        ],
      },
      {
        heading: 'Khuyến nghị đối với Quốc hội Mỹ',
        paragraphs: [
          'Từ quan sát đó, tác giả đưa ra khuyến nghị rằng Quốc hội Mỹ nên hết sức thận trọng, tránh lặp lại cách tiếp cận lập pháp mang tính cứng nhắc và tập trung quá mức vào các cơ chế tiền kiểm phức tạp theo mô hình của châu Âu. Lập luận cốt lõi của tác giả là: ngay cả "cha đẻ" của bộ luật này cũng đang loay hoay với khâu vận hành thực tế, cho thấy khoảng cách lớn giữa tham vọng chính sách trên giấy và năng lực thực thi trong thực tiễn — và đây là điều mà các nhà lập pháp Mỹ cần cân nhắc kỹ trước khi thiết kế bất kỳ khung pháp lý tương tự nào cho riêng nước Mỹ.',
        ],
      },
    ],
  },
  {
    slug: 'quy-dinh-ai-toan-cau-thang-9-2026',
    title: 'Quy định AI toàn cầu bước vào giai đoạn thực thi trong tháng 9/2026',
    excerpt:
      'Nhiều quốc gia và khu vực lớn đồng loạt chuyển từ chuẩn bị hành chính sang thực thi các quy định quản lý AI ngay trong tháng 9/2026.',
    date: '2026-09-15',
    category: 'Quy định',
    coverImage: '/images/news/18.png',
    sections: [
      {
        paragraphs: [
          'Không chỉ riêng châu Âu, nhiều quốc gia và khu vực lớn trên thế giới đồng loạt chuyển từ giai đoạn chuẩn bị hành chính sang thực thi các quy định quản lý AI ngay trong tháng 9/2026, cho thấy đây là một xu hướng mang tính toàn cầu chứ không chỉ giới hạn ở một khu vực pháp lý riêng lẻ.',
        ],
      },
      {
        heading: 'Hàng loạt mốc pháp lý diễn ra gần như song song',
        paragraphs: [
          'Theo một bài tổng hợp chuyên đề, tháng 9/2026 chứng kiến hàng loạt mốc pháp lý quan trọng diễn ra gần như song song ở nhiều khu vực. Văn phòng AI của châu Âu bắt đầu tiến hành các cuộc kiểm toán kỹ thuật đối với hồ sơ tài liệu kỹ thuật theo Điều 11, áp dụng cho các hệ thống AI "rủi ro cao" được triển khai sau ngày 2/8. Tại Mỹ, bang California đứng trước hạn chót quan trọng để Thống đốc ký ban hành hoặc phủ quyết dự luật SB 1047 về an toàn AI — một dự luật cấp bang nhưng có tầm ảnh hưởng gần như liên bang do quy mô thị trường công nghệ của bang này. Trong khi đó, Brazil chuẩn bị đưa dự luật số 2338 ra bỏ phiếu, còn Ấn Độ công bố khung trách nhiệm pháp lý dành riêng cho các hệ thống AI.',
        ],
      },
      {
        heading: 'Hạn nộp báo cáo đánh giá rủi ro hệ thống',
        paragraphs: [
          'Một mốc thời gian đáng chú ý khác: đến ngày 15/9, các nhà cung cấp mô hình AI nền tảng có quy mô tính toán huấn luyện vượt ngưỡng 10 mũ 25 phép tính dấu phẩy động sẽ phải nộp báo cáo đánh giá rủi ro hệ thống đầu tiên cho Văn phòng AI của châu Âu. Báo cáo này sẽ được xem xét trên các tiêu chí như phương pháp kiểm thử đối kháng, mức độ công khai tiêu thụ năng lượng, và việc tuân thủ mẫu tóm tắt dữ liệu huấn luyện liên quan đến bản quyền vừa được công bố hồi tháng 7 — cho thấy phạm vi giám sát của EU không chỉ dừng ở khía cạnh an toàn kỹ thuật mà còn mở rộng sang cả vấn đề môi trường và bản quyền.',
        ],
      },
      {
        heading: 'Bức tranh phân mảnh tại Mỹ',
        paragraphs: [
          'Trong khi đó, tại Mỹ — nơi chưa có một đạo luật liên bang thống nhất về AI — các bang tiếp tục tự ban hành những quy định riêng lẻ, tạo ra một môi trường pháp lý phân mảnh. Điều này buộc các doanh nghiệp hoạt động đa bang phải theo dõi và đảm bảo tuân thủ ở nhiều cấp độ quản lý khác nhau cùng lúc, làm tăng đáng kể chi phí tuân thủ pháp lý so với việc chỉ phải đối mặt với một bộ quy định thống nhất duy nhất.',
        ],
      },
    ],
  },
  {
    slug: 'trung-quoc-dang-dan-dau-cuoc-dua-ai',
    title: 'Có phải Trung Quốc đang dẫn đầu cuộc đua trí tuệ nhân tạo?',
    excerpt:
      'Trước loạt động thái công nghệ và chính trị gần đây, câu hỏi quốc gia nào đang thực sự dẫn đầu cuộc đua AI trở nên nóng hơn bao giờ hết.',
    date: '2026-09-14',
    category: 'Địa chính trị',
    coverImage: '/images/news/19.png',
    sections: [
      {
        paragraphs: [
          'Trước loạt động thái công nghệ và chính trị gần đây, câu hỏi về việc quốc gia nào đang thực sự dẫn đầu cuộc đua trí tuệ nhân tạo toàn cầu trở nên nóng hơn bao giờ hết trên truyền thông quốc tế, phản ánh mức độ quan tâm ngày càng lớn của công chúng đối với cuộc cạnh tranh công nghệ Mỹ - Trung.',
        ],
      },
      {
        heading: 'Ba diễn biến định hình cuộc tranh luận',
        paragraphs: [
          'Bản tin tổng hợp điểm lại ba diễn biến đáng chú ý cùng góp phần vào cuộc tranh luận này. Thứ nhất là việc Alibaba tuyên bố mô hình Qwen mới của hãng có thể cạnh tranh trực tiếp với các đối thủ cả trong nước lẫn quốc tế, bao gồm DeepSeek, OpenAI và Meta. Thứ hai là làn sóng lo ngại ngày càng lớn tại Mỹ xoay quanh vấn đề an ninh dữ liệu liên quan đến DeepSeek, được nhiều nhà quan sát xem là một "mặt trận mới" trong cuộc cạnh tranh công nghệ tổng thể giữa Mỹ và Trung Quốc — không còn chỉ dừng ở khía cạnh hiệu năng mô hình mà đã mở rộng sang cả vấn đề bảo mật và chủ quyền dữ liệu. Thứ ba là đề xuất từ một Thượng nghị sĩ đảng Cộng hòa của Mỹ nhằm cắt đứt hoàn toàn mọi hoạt động hợp tác nghiên cứu và phát triển AI giữa hai quốc gia — một động thái cho thấy mức độ căng thẳng ngày càng leo thang trên mặt trận chính sách.',
        ],
      },
      {
        heading: 'AI không còn là câu chuyện thuần công nghệ',
        paragraphs: [
          'Bài viết cho thấy rõ cuộc tranh luận về vị thế dẫn đầu trong lĩnh vực AI không còn chỉ dừng lại ở khía cạnh thuần túy công nghệ hay hiệu năng mô hình, mà ngày càng gắn chặt và đan xen với các yếu tố an ninh quốc gia, chuỗi cung ứng chip bán dẫn, và toan tính chính sách đối ngoại giữa hai siêu cường công nghệ. Điều này khiến việc trả lời câu hỏi "ai đang dẫn đầu" trở nên phức tạp hơn nhiều so với việc chỉ đơn thuần so sánh các chỉ số benchmark kỹ thuật.',
        ],
      },
    ],
  },
  {
    slug: 'anthropic-ga-khong-lo-dinh-gia-hang-tram-ty',
    title: 'Anthropic: từ công ty an toàn AI đến "gã khổng lồ" được định giá hàng trăm tỷ USD',
    excerpt:
      'Dù đối mặt hàng loạt vụ kiện bản quyền, Anthropic vẫn thu hút khoản đầu tư khổng lồ và được đồn đoán tiến gần tới IPO ở mức định giá kỷ lục.',
    date: '2026-09-10',
    category: 'Thị trường',
    coverImage: '/images/news/20.png',
    sections: [
      {
        paragraphs: [
          'Trong bối cảnh vừa đối mặt hàng loạt vụ kiện bản quyền, Anthropic vẫn tiếp tục thu hút những khoản đầu tư khổng lồ từ các tập đoàn công nghệ lớn, được đồn đoán đang tiến gần tới một đợt IPO ở mức định giá kỷ lục — cho thấy áp lực pháp lý dường như chưa ảnh hưởng đáng kể đến niềm tin của giới đầu tư.',
        ],
      },
      {
        heading: 'Doanh thu và các khoản đầu tư khổng lồ',
        paragraphs: [
          'Theo tổng hợp thông tin thị trường tính đến đầu tháng 9/2026, Anthropic hiện ghi nhận mức doanh thu định kỳ hằng năm vượt 30 tỷ USD, tương ứng mức tăng trưởng khoảng 1.400% so với cùng kỳ năm trước — một tốc độ tăng trưởng hiếm thấy ngay cả trong ngành công nghệ vốn nổi tiếng với tốc độ phát triển nhanh. Về mặt huy động vốn, Google đã cam kết rót tới 40 tỷ USD vào Anthropic ở mức định giá 350 tỷ USD, đi kèm cam kết cung cấp 5 gigawatt năng lực điện toán đám mây trong vòng 5 năm tới. Chỉ trong cùng tuần đó, Amazon cũng công bố khoản đầu tư bổ sung 25 tỷ USD cùng năng lực chip Trainium tương ứng — cho thấy cả hai gã khổng lồ công nghệ đều đang đặt cược lớn vào tương lai của công ty. Những con số này khiến khả năng Anthropic tiến hành IPO vào tháng 10 tới, ở mức định giá ước tính khoảng 800 tỷ USD, trở thành một kịch bản được thị trường tài chính tính đến một cách nghiêm túc.',
        ],
      },
      {
        heading: 'Sự cố bảo mật liên quan đến mô hình Mythos',
        paragraphs: [
          'Bên cạnh câu chuyện tài chính đầy ấn tượng, tháng 9 cũng chứng kiến một sự cố bảo mật đáng chú ý liên quan đến Mythos — mẫu mô hình được giữ lại trong khuôn khổ một chương trình nội bộ mang tên Project Glasswing do sở hữu khả năng tự động phát hiện lỗ hổng bảo mật phần mềm ở mức độ "zero-day". Theo thông tin được ghi nhận, mô hình này đã bị xâm nhập thông qua một cổng thông tin của bên thứ ba trong chuỗi cung ứng, chứ không phải xuất phát từ lỗ hổng ngay trong bản thân mô hình AI. Điều này cho thấy khâu kiểm soát rủi ro trong trường hợp này gặp vấn đề ở lớp quản lý nhà cung cấp và quy trình mua sắm — một lời nhắc nhở rằng ngay cả với các mô hình AI tiên tiến nhất, rủi ro bảo mật thực tế thường không nằm ở chính công nghệ lõi mà ở những mắt xích yếu hơn trong toàn bộ chuỗi cung ứng và vận hành.',
        ],
      },
    ],
  },
  {
    slug: 'pwc-dau-tu-ha-tang-ai-316-nghin-ty-usd',
    title: 'PwC: Đầu tư hạ tầng AI toàn cầu có thể đạt kỷ lục 31,6 nghìn tỷ USD đến năm 2050, Mỹ chiếm gần một nửa',
    excerpt: 'Theo dự báo cơ sở trong báo cáo Global Data Centre Outlook do PwC công bố ngày 2/9, đầu tư hạ tầng AI toàn cầu đến 2050 có thể đạt 31,6 nghìn tỷ USD, trong đó Mỹ chiếm khoảng 48%.',
    date: '2026-09-16',
    category: 'Thị trường',
    coverImage: '/images/news/21.png',
    sections: [
      {
        paragraphs: [
          'Đầu tư vào hạ tầng trí tuệ nhân tạo (AI) trên toàn thế giới có thể đạt mức kỷ lục 31,6 nghìn tỷ USD từ nay đến năm 2050, theo dự báo cơ sở trong báo cáo Global Data Centre Outlook do PwC công bố ngày 2/9. Trong tổng số này, Mỹ dự kiến chiếm khoảng 48%, tương đương 15,1 nghìn tỷ USD.',
        ],
      },
      {
        heading: 'Chi tiêu hằng năm gấp hơn hai lần',
        paragraphs: [
          'Theo báo cáo, chi tiêu vốn cho trung tâm dữ liệu mỗi năm sẽ tăng từ khoảng 800 tỷ USD năm 2026 lên 1,8 nghìn tỷ USD vào năm 2050, tức gấp hơn hai lần. PwC cho biết đây là báo cáo đầu tiên đưa ra dự báo chi tiêu vốn dài hạn đến năm 2050, bao phủ 46 quốc gia và vùng lãnh thổ, với mô hình do Oxford Economics thực hiện theo đặt hàng của PwC.',
        ],
      },
      {
        heading: 'Khác biệt so với các đợt xây dựng hạ tầng trước',
        paragraphs: [
          'Các chu kỳ đầu tư hạ tầng truyền thống thường chậm lại sau giai đoạn xây dựng ban đầu. PwC cho rằng hạ tầng AI sẽ đi theo hướng ngược lại, vì chip và thiết bị công nghệ thông tin phải được nâng cấp sau mỗi vài năm. Theo đó, tỷ trọng thiết bị trong tổng vốn đầu tư dự kiến tăng từ khoảng 70% hiện nay lên 93% vào năm 2050. Nói cách khác, phần lớn dòng vốn dài hạn sẽ đổ vào việc liên tục làm mới thiết bị chứ không phải xây thêm công trình.',
        ],
      },
      {
        heading: 'Bản đồ đầu tư theo khu vực',
        paragraphs: [
          'Ngoài Mỹ, khu vực châu Á - Thái Bình Dương được dự báo thu hút khoảng 8,2 nghìn tỷ USD, dẫn đầu là Trung Quốc và Ấn Độ. Tại châu Âu và Trung Đông, các chiến lược AI mang tính chủ quyền quốc gia đang thúc đẩy đầu tư nhanh hơn.',
          'PwC nhận định điện năng là yếu tố quyết định nơi dòng vốn sẽ chảy tới. Nguồn điện ổn định, giá hợp lý và phát thải thấp ở quy mô lớn là điều kiện nhiều thị trường khó đáp ứng nhất. Bốn yếu tố còn lại gồm kết nối, an ninh, sự rõ ràng về chính sách và sự đồng thuận của cộng đồng, cùng khả năng tiếp cận GPU.',
        ],
      },
      {
        heading: 'Hai kịch bản rủi ro',
        paragraphs: [
          'Báo cáo thử nghiệm hai kịch bản. Ở kịch bản thứ nhất, các biện pháp kiểm soát xuất khẩu được siết chặt làm gián đoạn chuỗi cung ứng chip. Khi đó, đầu tư hằng năm có thể giảm còn khoảng một nửa mức dự báo gốc vào năm 2030 trước khi phục hồi dần. Tổng đầu tư đến năm 2050 khi ấy ở mức khoảng 25,5 nghìn tỷ USD, thấp hơn khoảng 6 nghìn tỷ USD so với kịch bản cơ sở.',
          'Ở kịch bản thứ hai, xu hướng ưu tiên hạ tầng nội địa đáng tin cậy làm thay đổi cách phân bổ vốn hơn là quy mô. Tổng chi tiêu toàn cầu chỉ giảm nhẹ, nhưng dòng tiền dịch chuyển sang những nước có nhu cầu trong nước lớn và năng lực trung tâm dữ liệu còn mỏng.',
        ],
      },
      {
        heading: 'Trong bối cảnh các dự báo khác',
        paragraphs: [
          'Con số của PwC đo hạ tầng AI dài hạn nên không thể so trực tiếp với các ước tính ngắn hạn. Goldman Sachs Research ước tính đầu tư liên quan đến AI trên toàn cầu riêng năm 2026 vào khoảng 1.000 tỷ USD, còn Gartner dự báo tổng chi tiêu AI năm nay là 2,52 nghìn tỷ USD, vì mỗi tổ chức tính theo một phạm vi khác nhau. Dù vậy, các tổ chức đều cho thấy dòng vốn vào lĩnh vực này đang ở mức rất cao. Trong khi đó, các nhà phân tích vẫn chưa thống nhất về việc mức chi tiêu khổng lồ này có sinh lời tương xứng hay không.',
        ],
      },
    ],
  },
  {
    slug: 'forrester-chi-tieu-cong-nghe-toan-cau-2026',
    title: 'Khi cả thế giới dốc túi 5.600 tỉ USD vào cuộc đua công nghệ',
    excerpt:
      'Chi tiêu công nghệ toàn cầu dự kiến tăng 7,8% trong năm 2026 và đạt 5,6 nghìn tỷ USD, theo Forrester — với doanh nghiệp và chính phủ dẫn dắt tăng trưởng.',
    date: '2026-09-17',
    category: 'Thị trường',
    coverImage: '/images/news/22.png',
    sections: [
      {
        paragraphs: [
          'Chi tiêu công nghệ toàn cầu dự kiến tăng 7,8% trong năm 2026 và đạt 5,6 nghìn tỷ USD, theo dự báo của hãng nghiên cứu Forrester. Dự báo này nằm trong báo cáo về xu hướng chi tiêu công nghệ giai đoạn 2025-2030, cho thấy trí tuệ nhân tạo (AI) tiếp tục là một trong những động lực chính của thị trường.',
        ],
      },
      {
        heading: 'Doanh nghiệp và chính phủ dẫn dắt tăng trưởng',
        paragraphs: [
          'Theo Forrester, hơn 70% mức tăng chi tiêu công nghệ trong giai đoạn 2025-2030 sẽ đến từ khoản đầu tư của doanh nghiệp và chính phủ vào thiết bị máy tính và phần mềm. Điều này phản ánh xu hướng các tổ chức chuyển từ giai đoạn thử nghiệm sang đầu tư quy mô lớn vào hạ tầng và ứng dụng công nghệ.',
        ],
      },
      {
        heading: 'Mỗi khu vực một ưu tiên',
        paragraphs: [
          'Báo cáo nhấn mạnh rằng các khu vực đang theo đuổi những ưu tiên chi tiêu khác nhau. Mỹ dẫn đầu về đầu tư nghiên cứu AI với mức vượt 109 tỷ USD. Tuy nhiên, thuế quan tiếp tục tác động đến nền kinh tế Mỹ, cũng như các nước châu Âu phụ thuộc vào xuất khẩu sang thị trường này.',
          'Trung Quốc đã nâng mục tiêu chi tiêu cho AI lên 98 tỷ USD trong năm 2025. Ấn Độ đẩy mạnh việc ứng dụng điện toán đám mây AI và mở rộng các trung tâm năng lực toàn cầu, giúp chi tiêu công nghệ thông tin của nước này tăng hai con số trong năm 2026. Đức được kỳ vọng tăng trưởng kinh tế nhanh hơn trong năm nay, một phần nhờ lực lượng lao động công nghệ thông tin và truyền thông ngày càng lớn.',
        ],
      },
      {
        heading: 'Những ngành đầu tư mạnh vào AI',
        paragraphs: [
          'Forrester cho rằng quốc phòng, tài chính, y tế, công nghiệp và bán lẻ sẽ là các ngành dẫn dắt đầu tư AI. Đây đều là những lĩnh vực có độ phức tạp, chi phí và mức độ cạnh tranh cao. Ngay cả khi triển vọng kinh tế yếu đi, chi tiêu công nghệ của ngân hàng và bảo hiểm vẫn được dự báo ở mức mạnh trong năm 2026, nhờ các khoản đầu tư vào an ninh mạng, điện toán đám mây và AI.',
        ],
      },
      {
        heading: 'Đặt trong bức tranh chung',
        paragraphs: [
          'Dự báo của Forrester đo tổng chi tiêu công nghệ, nên không thể so trực tiếp với các con số chỉ tính riêng AI. Gartner dự báo chi tiêu AI toàn cầu năm 2026 vào khoảng 2,52 nghìn tỷ USD, còn Goldman Sachs Research ước tính đầu tư liên quan đến AI năm nay khoảng 1.000 tỷ USD, vì mỗi tổ chức dùng một phạm vi thống kê riêng. Dù vậy, các dự báo đều cho thấy AI đang chiếm tỷ trọng ngày càng lớn trong ngân sách công nghệ của thế giới.',
        ],
      },
    ],
  },
  {
    slug: 'physical-ai-hut-474-ty-usd-nua-dau-2026',
    title: 'Vốn đổ vào "physical AI" nửa đầu 2026 đạt 47,4 tỷ USD, vượt cả ba năm 2022-2024 cộng lại',
    excerpt: 'Theo Crunchbase, vốn đầu tư mạo hiểm toàn cầu vào các công ty physical AI trong sáu tháng đầu 2026 đạt 47,4 tỷ USD qua 521 thương vụ — nhiều hơn tổng 41,9 tỷ USD của cả ba năm 2022-2024.',
    date: '2026-09-18',
    category: 'Robotics',
    coverImage: '/images/news/23.png',
    sections: [
      {
        paragraphs: [
          'Làn sóng đầu tư AI đang mở rộng từ phần mềm sang thế giới vật lý. Theo dữ liệu của Crunchbase, vốn đầu tư mạo hiểm toàn cầu vào các công ty "physical AI" trong sáu tháng đầu năm 2026 đạt 47,4 tỷ USD qua 521 thương vụ, nhiều hơn tổng số 41,9 tỷ USD mà lĩnh vực này thu hút trong ba năm 2022-2024 cộng lại.',
        ],
      },
      {
        heading: 'Tăng tốc mạnh so với các giai đoạn trước',
        paragraphs: [
          'Con số nửa đầu 2026 gấp gần bốn lần nửa cuối 2025, khi các startup physical AI huy động 12 tỷ USD qua 470 thương vụ. So với cùng kỳ năm ngoái (26,4 tỷ USD qua 436 thương vụ), mức tăng là gần 80%.',
          'Theo tiêu chí của Crunchbase, physical AI bao gồm robot, xe tự hành, hàng không vũ trụ, drone, tự động hóa công nghiệp và cảm biến. Tờ The Wall Street Journal cũng ghi nhận nhiều quỹ vốn từng nổi tiếng với các khoản đầu tư sớm vào phần mềm, dịch vụ internet và mạng xã hội đang chuyển hướng sang các công nghệ vật lý gắn với làn sóng AI.',
        ],
      },
      {
        heading: 'Vài thương vụ lớn chi phối bức tranh',
        paragraphs: [
          'Một số vòng gọi vốn hàng tỷ USD đã tạo nên cú bứt phá này. Nổi bật nhất là khoản 16 tỷ USD vòng Series D của Waymo, huy động hồi tháng 2 với mức định giá 126 tỷ USD, do Alphabet, Dragoneer Investment Group, DST Global và Sequoia Capital đồng dẫn dắt. Riêng thương vụ này chiếm gần một phần ba tổng số vốn của cả lĩnh vực trong nửa đầu năm.',
          'Mảng công nghệ quốc phòng cũng rất sôi động: Anduril Industries huy động thêm 5 tỷ USD hồi tháng 5, nâng định giá lên 61 tỷ USD, gấp đôi mức 30,5 tỷ USD chưa đầy một năm trước. Shield AI hoàn tất vòng Series G trị giá 2 tỷ USD hồi tháng 3, do Advent International và JP Morgan Chase đồng dẫn dắt, đưa định giá lên 12,7 tỷ USD. Saronic, startup chuyên tàu tự hành, huy động 1,75 tỷ USD vòng Series D do Kleiner Perkins dẫn dắt, với định giá 9,25 tỷ USD, hơn gấp đôi mức ở vòng trước.',
        ],
      },
      {
        heading: 'Thị trường thoái vốn cũng sôi động',
        paragraphs: [
          'Bên cạnh dòng vốn vào, năm 2026 ghi nhận nhiều thương vụ thoái vốn đáng chú ý, dù tập trung ở hàng không vũ trụ, quốc phòng và drone nhiều hơn là robot. SpaceX huy động 75 tỷ USD trong đợt IPO hồi tháng 6 với định giá 1,77 nghìn tỷ USD. Hai công ty khác lên sàn là HawkEye 360 (huy động 416 triệu USD) và Aevex (320 triệu USD). Ở mảng mua bán và sáp nhập, Mobileye mua lại startup robot hình người Mentee Robotics với giá khoảng 900 triệu USD, thương vụ mà công ty gắn trực tiếp với chiến lược tiến vào physical AI.',
        ],
      },
      {
        heading: 'Vì sao nhà đầu tư quan tâm lúc này?',
        paragraphs: [
          'Hai nhà đầu tư được Crunchbase News phỏng vấn đưa ra những lý giải tương đồng. Ông Ryan Ziegler của Edison Partners cho rằng cơ hội rộng hơn nhiều so với robot và robot hình người hay quốc phòng, vì physical AI là điểm giao nhau của phần mềm, phần cứng, cảm biến, IoT và dịch vụ. Điều thay đổi là AI nay có thể xử lý dữ liệu từ các hệ thống này ở quy mô và tốc độ lớn, trong khi phần cứng ngày càng rẻ. Ông xem đây là bước chuyển giống như điện toán đám mây từng tạo ra cho ngành phần mềm dịch vụ. Edison quan tâm đến các ngành truyền thống có giá trị cao như sản xuất, chuỗi cung ứng, năng lượng, nông nghiệp và giao thông.',
          'Ông Joe Fath của Eclipse Capital nhận định rào cản công nghệ đang giảm nhanh, nhân tài đổ về và nhu cầu thị trường tăng, nên dòng vốn đang dịch chuyển từ thử nghiệm sang các công ty đạt được cột mốc sản xuất, có khách hàng và mở rộng hiệu quả. Theo ông, giá trị sẽ tích lũy dọc theo toàn bộ chuỗi physical AI, nhưng các công ty tích hợp dọc nhiều tầng sẽ có lợi thế bền vững nhất. Khách hàng, ông nhấn mạnh, coi trọng hiệu quả vận hành, độ tin cậy và doanh thu hơn là sự tinh vi về mặt kỹ thuật.',
        ],
      },
    ],
  },
  {
    slug: 'lan-song-dau-tu-ai-trung-tam-du-lieu-mo-rong-sang-viet-nam',
    title: 'Làn sóng đầu tư vào AI và trung tâm dữ liệu đang mở rộng sang Việt Nam',
    excerpt:
      'Nửa đầu 2026, nguồn cung tương lai trung tâm dữ liệu APAC tăng thêm 7,1 GW; Đông Nam Á chiếm khoảng một nửa công suất đang xây, và dòng vốn bắt đầu tìm đến các thị trường mới nổi như Việt Nam.',
    date: '2026-09-19',
    category: 'Doanh nghiệp',
    coverImage: '/images/news/24.png',
    sections: [
      {
        paragraphs: [
          'Chỉ trong nửa đầu năm 2026, nguồn cung tương lai của các trung tâm dữ liệu châu Á – Thái Bình Dương (APAC) tăng thêm 7,1 GW, và khoảng 1,4 GW công suất mới đã đi vào vận hành. Đông Nam Á chiếm xấp xỉ một nửa tổng công suất đang xây dựng của cả khu vực. Khi các nhà vận hành hyperscale và nền tảng AI đẩy mạnh đầu tư, dòng vốn không chỉ dồn vào những thị trường quen thuộc mà đã bắt đầu tìm đến các thị trường mới nổi, trong đó có Việt Nam.',
        ],
      },
      {
        heading: 'Một nửa năm tăng tốc của cả khu vực',
        paragraphs: [
          'Theo báo cáo cập nhật thị trường trung tâm dữ liệu APAC nửa đầu năm 2026 của Cushman & Wakefield, tổng nguồn cung tương lai của khu vực hiện gồm 4,8 GW đang được xây dựng và 21,7 GW trong giai đoạn quy hoạch. Các chuyên gia đánh giá đây là một trong những giai đoạn tăng trưởng nửa năm mạnh nhất từ trước đến nay.',
          'Nhu cầu thuê vẫn theo kịp nguồn cung. Tỷ lệ trống của các trung tâm dữ liệu cho thuê chỗ đặt máy chủ giảm từ 10,9% (nửa cuối 2025) xuống 10,3%, cho thấy các thị trường trọng điểm hấp thụ công suất mới khá tốt. Trong khu vực, Malaysia đang dẫn đầu với 1.039 MW đang xây dựng, tiếp theo là Thái Lan với 859 MW. Riêng công suất đang xây dựng ở Johor gần như tăng gấp đôi, lên 602 MW, còn Bangkok tăng 148%.',
        ],
      },
      {
        heading: 'Việt Nam đang ở đâu?',
        paragraphs: [
          'Việt Nam vẫn ở giai đoạn đầu, nhưng đã có những tín hiệu đáng chú ý. Tại TP.HCM, nguồn cung tương lai đạt 68 MW, được hỗ trợ bởi hàng loạt thông báo đầu tư lớn. Trong đó có thỏa thuận khung trị giá 1 tỷ USD giữa G42, FPT Corporation và Viet Thai Group, cùng một đề xuất dự án trung tâm dữ liệu AI quy mô hyperscale trị giá 2 tỷ USD. Cần hiểu đúng đây là các thỏa thuận khung và đề xuất, chưa phải toàn bộ vốn đã được giải ngân.',
          'Không chỉ có vốn, khả năng kết nối cũng đang được cải thiện. Cushman & Wakefield nhắc đến tuyến cáp quang biển MViSTA, nối Việt Nam với Singapore, Johor và Thái Lan, như một ví dụ cho thấy Việt Nam đang dần củng cố vị thế trong hệ sinh thái hạ tầng số khu vực, cùng với cải cách chính sách và dòng vốn nước ngoài gia tăng.',
        ],
      },
      {
        heading: 'Điện năng: giới hạn của cuộc đua',
        paragraphs: [
          'Theo ông Andrew Green, Trưởng Bộ phận Trung tâm Dữ liệu APAC của Cushman & Wakefield, đầu tư vào AI và điện toán đám mây đã bước vào giai đoạn tăng tốc, nhưng bị giới hạn bởi khả năng tiếp cận nguồn điện. Trước đây, trung tâm dữ liệu thường tập trung ở nơi có kết nối tốt. Nay, làn sóng mở rộng đang dịch chuyển sang những thị trường có thể cấp điện ở quy mô lớn, hình thành các hành lang tăng trưởng mới trong khu vực.',
        ],
      },
      {
        heading: 'Cách xây trung tâm dữ liệu đang thay đổi',
        paragraphs: [
          'Báo cáo cũng ghi nhận chiến lược phát triển đang chuyển hướng. Khi yêu cầu hạ tầng phức tạp hơn, chủ đầu tư ưu tiên tốc độ triển khai, hiệu quả vận hành, tính bền vững và khả năng mở rộng dài hạn. Ông Pritesh Swamy, Trưởng Bộ phận Nghiên cứu và Tư vấn của nhóm này, cho biết các nhà phát triển đang vượt ra khỏi những mô hình thiết kế truyền thống.',
          'Ở hầu hết thị trường, thời gian đưa dự án ra vận hành trở thành yếu tố quyết định. Xây dựng theo mô-đun và công nghệ làm mát tiên tiến giúp nhà vận hành tận dụng tốt hơn hạ tầng sẵn có và rút ngắn tiến độ. Khi mật độ tính toán tăng, việc quản lý điện và nước cũng được chú trọng hơn.',
        ],
      },
      {
        heading: 'Điều còn lại phải trả lời',
        paragraphs: [
          'Hạ tầng đang được chuẩn bị, vốn đang tìm đến. Nhưng máy chủ và nguồn điện chưa đủ để tạo ra giá trị. Cần có những người đủ năng lực vận hành, khai thác và làm chủ công nghệ trên nền hạ tầng ấy.',
        ],
      },
    ],
  },
  {
    slug: 'viet-nam-tan-binh-cuoc-dua-trung-tam-du-lieu-ai',
    title: 'Việt Nam: tân binh của cuộc đua trung tâm dữ liệu AI',
    excerpt:
      'Công suất trung tâm dữ liệu Việt Nam chưa bằng 10% Thái Lan hay Malaysia, nhưng nửa đầu 2026 dòng vốn quốc tế vào hạ tầng số tăng đáng kể và nhiều dự án lớn bắt đầu chuyển sang triển khai.',
    date: '2026-09-20',
    category: 'Doanh nghiệp',
    coverImage: '/images/news/25.png',
    sections: [
      {
        paragraphs: [
          'Về quy mô, Việt Nam vẫn đứng sau khá xa. Công suất trung tâm dữ liệu của nước ta chưa bằng 10% so với Thái Lan hay Malaysia. Nhưng trong nửa đầu năm 2026, dòng vốn quốc tế vào hạ tầng số đã tăng đáng kể, và nhiều dự án lớn bắt đầu chuyển từ kế hoạch sang triển khai.',
        ],
      },
      {
        heading: 'Những dự án đã có giấy phép',
        paragraphs: [
          'Cuối tháng 4, TP.HCM cấp chứng nhận đầu tư cho 4 dự án công nghệ cao với tổng vốn hơn 1,23 tỷ USD. Hai dự án trung tâm dữ liệu chiếm hơn 80% số vốn này, xấp xỉ 1 tỷ USD: Tổ hợp trung tâm dữ liệu siêu lớn Starmason với vốn 480,26 triệu USD, công suất thiết kế 60 MW IT Load, phục vụ hạ tầng AI và điện toán đám mây; và Evolution DC VN HCMC — liên danh ba nhà đầu tư Singapore (Evolution, Hathor, Frontier) rót 508,78 triệu USD, công suất 52 MW IT Load, đạt chuẩn Uptime Tier III+ và hướng tới Tier IV.',
          'Ông Darren Webb, Tổng giám đốc Evolution Data Centres, cho biết đơn vị đã chuẩn bị dự án suốt 3 năm trước khi bước vào giai đoạn xây dựng tại Khu công nghệ cao TP.HCM. Ông nhận định Việt Nam có thể bắt kịp, thậm chí dẫn đầu khu vực trong cuộc đua AI.',
        ],
      },
      {
        heading: 'Con số từ báo cáo Cushman & Wakefield',
        paragraphs: [
          'Theo báo cáo cập nhật nửa đầu 2026 của Cushman & Wakefield, quy mô nguồn cung tương lai tại TP.HCM đạt 68 MW, gồm 14 MW đang xây dựng và 54 MW đang quy hoạch. Bên cạnh các dự án đã cấp phép, báo cáo còn nhắc đến thỏa thuận khung 1 tỷ USD giữa G42 (UAE), FPT và Viet Thai Group, cùng một đề xuất trung tâm dữ liệu AI hyperscale trị giá 2 tỷ USD. Hai khoản này mới ở mức thỏa thuận khung và đề xuất, chưa phải vốn đã giải ngân.',
          'Thị trường hiện vẫn ở giai đoạn đầu và được xếp vào nhóm thị trường thứ cấp: công suất đang vận hành 33 MW tại 14 cơ sở do 9 nhà cung cấp khai thác, tập trung chủ yếu ở TP.HCM; tỷ lệ trống của công suất cho thuê chỗ đặt máy chủ là 34,8%, so với mức trung bình 10,3% của châu Á – Thái Bình Dương. Cushman & Wakefield cho rằng các cải cách pháp lý từ năm 2024, trong đó có việc gỡ hạn chế sở hữu nước ngoài, đang giúp nhà đầu tư thêm tin tưởng vào Việt Nam như một điểm đến cho hạ tầng hyperscale, đám mây và AI.',
        ],
      },
      {
        heading: 'Chính sách và kết nối đi kèm',
        paragraphs: [
          'Dòng vốn có thêm lực đỡ từ chính sách. Nghị quyết 57 của Bộ Chính trị đặt mục tiêu đến 2030, Việt Nam nằm trong nhóm 3 nước dẫn đầu Đông Nam Á về nghiên cứu và phát triển AI, và kinh tế số đạt tối thiểu 30% GDP. Giữa tháng 4, Tổ chức Tài chính quốc tế (IFC) cũng nêu kế hoạch đầu tư tới 3 tỷ USD vào Việt Nam, trong đó có hạ tầng số.',
          'Về kết nối, tuyến cáp ngầm MVISTA (Malaysia – Việt Nam – Singapore – Thái Lan) đã bước vào giai đoạn triển khai và thương mại hóa. Tuyến này tạo thêm hành lang nối Việt Nam với Singapore, Johor và các trung tâm dữ liệu trọng điểm của Thái Lan, qua đó tăng sức hút với các dự án hyperscale và hạ tầng AI.',
        ],
      },
      {
        heading: 'Khoảng cách với khu vực',
        paragraphs: [
          'Đông Nam Á chiếm khoảng 50% công suất trung tâm dữ liệu đang xây dựng tại châu Á – Thái Bình Dương. Malaysia dẫn đầu với 1.039 MW, Thái Lan theo sau với 859 MW. Công suất đang xây dựng ở Johor gần như tăng gấp đôi lên 602 MW, còn Bangkok tăng 148%, thuộc nhóm nhanh nhất khu vực. Cushman & Wakefield nhận xét Malaysia thu hút nhiều dự án AI chất lượng cao, trong khi Indonesia và Thái Lan đón phần nhu cầu mở rộng từ những thị trường lớn đang bị hạn chế về quỹ đất và chính sách.',
        ],
      },
      {
        heading: 'Điện năng quyết định bước đi tiếp theo',
        paragraphs: [
          'Ông Andrew Green, Trưởng bộ phận Trung tâm dữ liệu khu vực châu Á – Thái Bình Dương của Cushman & Wakefield, cho rằng thách thức lớn nhất nằm ở hạ tầng điện đủ sức phục vụ thế hệ khối lượng xử lý AI kế tiếp. Trước đây, trung tâm dữ liệu thường tập trung ở nơi kết nối tốt. Nay, làn sóng mở rộng đang dịch chuyển về những thị trường cấp được điện quy mô lớn. Theo ông, giai đoạn tăng trưởng tới sẽ thuộc về những nơi cân bằng được quy mô, nguồn điện và mức độ sẵn sàng hạ tầng dài hạn, và ngày càng nhiều thị trường mới nổi sẽ trở thành điểm đến hấp dẫn.',
        ],
      },
    ],
  },
  {
    slug: 'dau-tu-trung-tam-du-lieu-ai-viet-nam-chi-phi-72-trieu-usd-mw',
    title: 'Đầu tư trung tâm dữ liệu AI tại Việt Nam: lợi thế chi phí 7,2 triệu USD/MW và những bài toán chưa có lời giải',
    excerpt: 'Xây trung tâm dữ liệu tại Hà Nội hoặc TP.HCM khoảng 7,2 triệu USD/MW — thấp hơn nhiều so với Nhật Bản và Singapore — nhưng điện, đất, kết nối và nhân lực vẫn là các nút thắt lớn.',
    date: '2026-09-21',
    category: 'Doanh nghiệp',
    coverImage: '/images/news/26.png',
    sections: [
      {
        paragraphs: [
          'AI đang kéo theo nhu cầu rất lớn về trung tâm dữ liệu, và Việt Nam là một trong những điểm đến được nhắc tới. Tuy vậy, chi phí thấp mới chỉ là điểm khởi đầu. Các chuyên gia trong và ngoài nước chỉ ra nhiều nút thắt về điện, đất, kết nối và cả nhân lực.',
        ],
      },
      {
        heading: 'Lợi thế đầu tiên: chi phí xây dựng cạnh tranh',
        paragraphs: [
          'Theo báo cáo mới của Cushman & Wakefield, xây một trung tâm dữ liệu tại Hà Nội hoặc TP.HCM tốn khoảng 7,2 triệu USD cho mỗi MW công suất, thuộc nhóm thấp của châu Á – Thái Bình Dương. Cùng chỉ số này, Nhật Bản là 19,2 triệu USD/MW và Singapore là 17,9 triệu USD/MW. Chênh lệch lớn như vậy là điểm cộng khi Việt Nam thu hút nhà đầu tư quốc tế.',
          'Thị trường vẫn còn nhiều dư địa. Theo CBRE, công suất vận hành hiện khoảng 104 MW, có thể tăng 5–6 lần lên gần 600 MW vào năm 2030. Thị trường điện toán đám mây tăng khoảng 30% mỗi năm, cao hơn nhiều so với trung bình toàn cầu. Tuy nhiên, thị phần đang nằm trong tay một nhóm nhỏ doanh nghiệp lớn như Viettel IDC, VNPT, CMC và FPT Telecom. Đây vừa là dấu hiệu còn chỗ để phát triển, vừa cho thấy người mới khó gia nhập vì cần nhiều vốn và hạ tầng phức tạp.',
        ],
      },
      {
        heading: 'AI đang viết lại tiêu chuẩn thiết kế',
        paragraphs: [
          'Theo ông Lê Bá Tân, CEO Viettel IDC, mỗi tủ máy chủ trước đây thường chạy ở mức 20–30 kW. Với AI, con số này có thể lên 100 kW, thậm chí trên 200 kW. Mật độ như vậy đòi hỏi cấp điện, làm mát và vận hành liên tục ở tiêu chuẩn cao hơn hẳn.',
          'Dù chiếm tỷ trọng nhỏ, các trung tâm dữ liệu phục vụ AI ngốn điện rất lớn, tạo áp lực lên hệ thống năng lượng và các mục tiêu phát triển bền vững. Vì thế, các trung tâm mới không chỉ cần mở rộng mà phải được thiết kế lại để tiết kiệm năng lượng và sẵn sàng cho tải tính toán mật độ cao. Điện toán đám mây cũng đang thay đổi: ngoài việc giúp doanh nghiệp linh hoạt tài nguyên, đám mây nay còn gắn với bảo mật, nơi đặt dữ liệu, tuân thủ pháp lý và kiểm soát chi phí dài hạn khi AI được triển khai rộng.',
        ],
      },
      {
        heading: 'Những nút thắt phải gỡ',
        paragraphs: [
          'Điện: Ông Thomas Rooney (Savills Hà Nội) cho rằng nguồn cung điện là thách thức hàng đầu, vì trung tâm dữ liệu AI có thể tiêu thụ điện gấp 2–5 lần mô hình truyền thống.',
          'Pháp lý, đất đai, hạ tầng: Ông David Jackson (Avison Young Việt Nam) nhấn mạnh cần rà soát kỹ các yêu cầu pháp lý về đầu tư, xây dựng và vận hành, cùng bài toán quỹ đất phù hợp, chi phí cao và hạ tầng kỹ thuật đồng bộ.',
          'Điện, đất và kết nối: Theo ông Andrew Batson (JLL), Việt Nam phải giải quyết đồng thời ba vấn đề này. Trọng tâm là nguồn điện ổn định (đặc biệt là năng lượng tái tạo), hạ tầng cáp quang và giảm độ trễ mạng.',
          'Nhân lực: Ông Jackson cũng chỉ ra Việt Nam còn thiếu nhân lực chất lượng cao trong vận hành trung tâm dữ liệu, an ninh mạng và quản trị hệ thống. Theo ông, đây là yếu tố quyết định khả năng vận hành ổn định và sức hút với các nhà đầu tư lớn.',
        ],
      },
      {
        heading: 'Lợi thế chi phí chỉ là bước khởi đầu',
        paragraphs: [
          'Trong cuộc cạnh tranh khu vực ngày càng gay gắt, các chuyên gia cùng đi đến một nhận định. Nếu điện năng, quy hoạch và kết nối không được hoàn thiện đồng bộ, lợi thế về chi phí có thể nhanh chóng mất đi. Việt Nam có trở thành điểm đến chiến lược của trung tâm dữ liệu phục vụ AI hay không sẽ phụ thuộc vào việc hoàn thiện hạ tầng và chính sách, và cả việc có đủ người đủ năng lực để vận hành chúng.',
        ],
      },
    ],
  },
  {
    slug: 'cuoc-dua-nhan-luc-ai-toan-cau-sieu-nhan-cong-nghe',
    title: 'Cuộc đua nhân lực AI toàn cầu: Khi các "siêu nhân" công nghệ được săn đón bằng hàng triệu USD',
    excerpt: 'Từ OpenAI, Google đến xAI, các phòng thí nghiệm AI hàng đầu đang cạnh tranh không chỉ về mô hình mà còn để sở hữu những người có khả năng tạo đột phá — với mức đãi ngộ hàng triệu USD mỗi năm.',
    date: '2026-09-22',
    category: 'Thị trường',
    coverImage: '/images/news/27.png',
    sections: [
      {
        paragraphs: [
          'Từ OpenAI, Google đến xAI, các phòng thí nghiệm AI hàng đầu thế giới đang bước vào một cuộc cạnh tranh mới: không chỉ đua về mô hình và năng lực tính toán, mà còn đua để sở hữu những con người có khả năng tạo ra đột phá về AI.',
          'Sau khi ChatGPT tạo ra làn sóng AI tạo sinh từ cuối năm 2022, cuộc cạnh tranh nhân tài trong ngành công nghệ đã bước sang một cấp độ mới. Theo Reuters, hoạt động tuyển dụng các nhà nghiên cứu AI hàng đầu đang diễn ra với mức độ cạnh tranh được ví như thị trường chuyển nhượng của thể thao chuyên nghiệp.',
        ],
      },
      {
        heading: 'Những nhân tài AI đang được định giá bằng hàng triệu USD',
        paragraphs: [
          'Trong cuộc đua phát triển các mô hình AI tiên tiến, các công ty công nghệ đặc biệt săn đón nhóm individual contributors (ICs) – những nhà nghiên cứu và kỹ sư trực tiếp tạo ra các đột phá kỹ thuật. Theo các nguồn được Reuters phỏng vấn, một số nhà nghiên cứu AI hàng đầu tại OpenAI có thể nhận tổng mức đãi ngộ trên 10 triệu USD mỗi năm. Một số nhân sự được cho là từng được đề nghị khoản thưởng giữ chân khoảng 2 triệu USD tiền mặt, cùng với quyền lợi cổ phần trị giá từ 20 triệu USD trở lên.',
          'Google DeepMind cũng được cho là đã đưa ra các gói đãi ngộ lên tới 20 triệu USD mỗi năm cho một số nhà nghiên cứu hàng đầu, đồng thời áp dụng các chính sách cổ phần đặc biệt nhằm thu hút và giữ chân nhân tài AI. Những con số này cho thấy một thực tế đáng chú ý: trong ngành AI, một nhóm rất nhỏ chuyên gia có năng lực đặc biệt đang được xem là nguồn lực chiến lược.',
        ],
      },
      {
        heading: 'Vì sao nhân lực AI lại khan hiếm?',
        paragraphs: [
          'Điểm khác biệt của làn sóng AI hiện nay nằm ở quy mô rất nhỏ của nhóm nhân tài có khả năng dẫn dắt các nghiên cứu tiên tiến. Reuters dẫn lời các nguồn trong ngành cho rằng số lượng những người thuộc nhóm chuyên gia AI tinh hoa này có thể chỉ từ vài chục đến khoảng một nghìn người trên toàn cầu, tùy theo cách xác định. Họ thường sở hữu năng lực kết hợp giữa toán học, khoa học máy tính, machine learning, nghiên cứu mô hình ngôn ngữ và khả năng giải quyết các bài toán phức tạp.',
          'Sam Altman từng dùng cách gọi "10,000x engineers/researchers" để mô tả mức độ ảnh hưởng vượt trội mà một số nhà nghiên cứu AI hàng đầu có thể tạo ra so với mặt bằng chung. Đây là cách diễn đạt mang tính cá nhân của Altman, không phải một thước đo khoa học chính thức.',
        ],
      },
      {
        heading: 'Không chỉ kỹ sư phần mềm: AI đang hút nhân tài từ nhiều lĩnh vực',
        paragraphs: [
          'Sự thiếu hụt nhân lực cũng đang khiến các công ty AI mở rộng phạm vi tìm kiếm. Theo Reuters, một số doanh nghiệp bắt đầu sử dụng các phương pháp phân tích dữ liệu tương tự hoạt động tuyển trạch trong thể thao để phát hiện những nhân tài AI chưa được chú ý. Đáng chú ý, những người có nền tảng vật lý lý thuyết, toán học hoặc điện toán lượng tử cũng đang được các công ty AI quan tâm.',
          'Điều này phản ánh một xu hướng rộng hơn: AI không còn là lĩnh vực chỉ dành cho những người xuất thân thuần túy từ ngành công nghệ thông tin. Các nền tảng về toán học, khoa học, dữ liệu và tư duy thuật toán ngày càng có thể trở thành lợi thế để bước vào lĩnh vực AI.',
        ],
      },
      {
        heading: 'Cuộc chiến nhân tài đang diễn ra ngay trong các phòng lab hàng đầu',
        paragraphs: [
          'OpenAI, Google DeepMind và xAI là những cái tên nổi bật trong cuộc cạnh tranh này. Reuters mô tả cách các lãnh đạo công nghệ trực tiếp tham gia vào quá trình tiếp cận những ứng viên đặc biệt quan trọng. Một số nhà nghiên cứu được nhiều công ty cùng lúc tiếp cận bằng những lời mời làm việc, các cuộc gặp riêng và những gói đãi ngộ rất lớn.',
          'Sự dịch chuyển nhân sự giữa các phòng thí nghiệm AI cũng ngày càng đáng chú ý. Những nhà nghiên cứu rời các công ty lớn có thể thành lập startup mới, kéo theo những đồng nghiệp cũ và hình thành các nhóm nghiên cứu cạnh tranh trực tiếp với nơi họ từng làm việc.',
        ],
      },
      {
        heading: 'Một cuộc đua không chỉ về tiền',
        paragraphs: [
          'Tuy nhiên, tiền không phải yếu tố duy nhất quyết định việc một chuyên gia AI lựa chọn nơi làm việc. Reuters dẫn trường hợp Noam Brown – nhà nghiên cứu từng tham gia các đột phá của OpenAI trong lĩnh vực suy luận toán học và khoa học – cho biết ông lựa chọn OpenAI bởi công ty có nguồn lực về con người và năng lực tính toán để theo đuổi những vấn đề nghiên cứu mà ông quan tâm, dù đó không phải lựa chọn có mức đãi ngộ tài chính cao nhất đối với ông.',
          'Điều này cho thấy cuộc cạnh tranh nhân lực AI thực chất đang diễn ra trên nhiều phương diện: con người → dữ liệu → năng lực tính toán → môi trường nghiên cứu → cơ hội tạo ra đột phá.',
        ],
      },
      {
        heading: 'AI đang tạo ra một "cuộc hút chất xám" mới',
        paragraphs: [
          'Một trong những điểm đáng chú ý nhất của làn sóng AI là sự dịch chuyển nhân lực từ nhiều ngành khác nhau vào lĩnh vực này. Các nhà toán học, vật lý học, chuyên gia machine learning, kỹ sư phần mềm và các nhà nghiên cứu từ nhiều lĩnh vực đang ngày càng tham gia vào AI.',
          'Sébastien Bubeck, người từng phụ trách nghiên cứu GenAI tại Microsoft trước khi gia nhập OpenAI, nhận định rằng tốc độ phát triển của AI đang thu hút những tài năng từ nhiều lĩnh vực khác nhau. Vì vậy, bài toán của ngành AI không đơn giản là "cần thêm kỹ sư phần mềm". Bài toán lớn hơn là: làm thế nào để đào tạo một thế hệ nhân lực có đủ nền tảng toán học, dữ liệu, thuật toán và tư duy AI để tham gia vào cuộc đua công nghệ này?',
        ],
      },
      {
        heading: 'Từ cuộc đua của doanh nghiệp đến bài toán giáo dục',
        paragraphs: [
          'Cuộc cạnh tranh nhân lực AI đang diễn ra ở cấp độ các phòng nghiên cứu hàng đầu, nhưng hệ quả của nó lan xuống cả hệ thống giáo dục. Khi các doanh nghiệp phải cạnh tranh để tìm kiếm một nhóm chuyên gia AI rất nhỏ, việc xây dựng nguồn nhân lực không thể chỉ bắt đầu ở thời điểm một người bước vào thị trường lao động. Nó đặt ra một câu hỏi khác: có thể bắt đầu xây dựng nền tảng AI từ sớm hơn hay không?',
          'Đây cũng là lý do AI ngày càng xuất hiện trong các chương trình giáo dục phổ thông, các cuộc thi quốc tế và các lộ trình đào tạo dành cho học sinh. Cuộc đua AI vì thế không chỉ là cuộc đua giữa các mô hình. Đó còn là cuộc đua về con người – và cuộc đua ấy đang bắt đầu từ rất sớm.',
        ],
      },
    ],
  },
  {
    slug: 'luc-luong-lao-dong-toan-cau-san-sang-ky-nguyen-ai',
    title: 'Lực lượng lao động toàn cầu đã sẵn sàng cho kỷ nguyên AI?',
    excerpt: 'Báo cáo OECD chỉ ra thiếu kỹ năng đang là rào cản lớn khi doanh nghiệp ứng dụng AI — khoảng 40% doanh nghiệp sản xuất và tài chính chưa dùng AI nêu đây là một trong những nguyên nhân chính.',
    date: '2026-09-23',
    category: 'Công nghệ',
    coverImage: '/images/news/28.png',
    sections: [
      {
        paragraphs: [
          'AI đang nhanh chóng trở thành một phần của môi trường làm việc, nhưng tốc độ phát triển của công nghệ đang đặt ra một câu hỏi lớn đối với thị trường lao động: lực lượng lao động toàn cầu đã có đủ kỹ năng để sử dụng và làm việc cùng AI?',
          'AI đang được doanh nghiệp đưa vào ngày càng nhiều công đoạn, từ phân tích dữ liệu, chăm sóc khách hàng đến hỗ trợ sáng tạo và ra quyết định. Tuy nhiên, việc sở hữu công nghệ không đồng nghĩa với khả năng khai thác công nghệ đó hiệu quả. Báo cáo AI and Skills: What We Know So Far của Tổ chức Hợp tác và Phát triển Kinh tế (OECD) chỉ ra rằng thiếu kỹ năng đang trở thành một trong những rào cản đáng kể đối với quá trình ứng dụng AI của doanh nghiệp.',
          'Theo OECD, khoảng 40% doanh nghiệp trong lĩnh vực sản xuất và tài chính chưa sử dụng AI cho biết thiếu kỹ năng là một trong những nguyên nhân chính khiến họ chưa triển khai công nghệ này. Với các doanh nghiệp vừa và nhỏ chưa sử dụng GenAI, hơn một nửa cũng cho rằng khoảng cách kỹ năng đang cản trở việc ứng dụng.',
        ],
      },
      {
        heading: 'AI càng phổ biến, yêu cầu về kỹ năng của người lao động càng thay đổi',
        paragraphs: [
          'Những con số này cho thấy bài toán của AI không chỉ nằm ở công nghệ. Doanh nghiệp có thể tiếp cận các mô hình và công cụ AI mới, nhưng để đưa chúng vào hoạt động thực tế vẫn cần những người có khả năng sử dụng, đánh giá kết quả và kết hợp AI với quy trình công việc.',
          'Theo OECD, chưa đến 1% người lao động cần những kỹ năng AI chuyên sâu như phát triển hoặc lập trình các hệ thống AI. Trong khi đó, phần lớn lực lượng lao động sẽ cần những năng lực rộng hơn, bao gồm kỹ năng số, khả năng sử dụng, phân tích và diễn giải dữ liệu. Các kỹ năng như giải quyết vấn đề, sáng tạo và đổi mới cũng tiếp tục đóng vai trò quan trọng trong môi trường làm việc có AI.',
          'Điều này cho thấy nhu cầu nhân lực trong kỷ nguyên AI không chỉ tập trung vào một nhóm nhỏ kỹ sư và nhà nghiên cứu. Nếu một bộ phận chuyên gia có nhiệm vụ xây dựng AI, thì phần lớn người lao động sẽ cần năng lực để làm việc cùng AI. OECD cũng ghi nhận hơn một nửa doanh nghiệp trong lĩnh vực sản xuất và tài chính cho biết AI đang làm tăng nhu cầu đối với lao động có trình độ học vấn cao.',
        ],
      },
      {
        heading: 'Khoảng cách kỹ năng trở thành điểm nghẽn',
        paragraphs: [
          'Trong bối cảnh đó, đào tạo và đào tạo lại đang được xem là một trong những cách để thu hẹp khoảng cách giữa tốc độ phát triển của công nghệ và năng lực của lực lượng lao động. Theo OECD, hơn một nửa số người lao động đang sử dụng AI cho biết họ đã nhận được đào tạo do doanh nghiệp tài trợ. Những người được đào tạo cũng có xu hướng báo cáo nhiều kết quả tích cực hơn từ việc sử dụng AI, trong đó có cải thiện hiệu suất công việc và điều kiện làm việc.',
          'Đáng chú ý, AI cũng có thể trở thành một phần của lời giải cho chính bài toán thiếu nhân lực. OECD ghi nhận một bộ phận doanh nghiệp vừa và nhỏ cho rằng GenAI giúp họ bù đắp khoảng cách về kỹ năng, trong khi một số doanh nghiệp cũng sử dụng công nghệ này để giảm tác động của tình trạng thiếu lao động.',
          'Điều này tạo ra một vòng lặp mới trên thị trường lao động: thiếu kỹ năng khiến doanh nghiệp khó ứng dụng AI; ứng dụng AI tạo ra nhu cầu về kỹ năng mới; đào tạo giúp người lao động sử dụng AI hiệu quả hơn; và AI lại có thể hỗ trợ doanh nghiệp giải quyết một phần tình trạng thiếu nhân lực. Tuy nhiên, OECD cũng lưu ý rằng việc xác định chính xác những kỹ năng sẽ trở nên quan trọng trong tương lai không phải là bài toán đơn giản — công nghệ thay đổi nhanh trong khi dữ liệu thị trường lao động thường có độ trễ.',
        ],
      },
      {
        heading: 'Từ biết sử dụng AI đến hiểu AI',
        paragraphs: [
          'Trong bối cảnh đó, khái niệm về năng lực AI cũng đang mở rộng. Đối với một nhóm chuyên gia, năng lực AI có thể đồng nghĩa với khả năng phát triển mô hình, xây dựng thuật toán hoặc thiết kế hệ thống. Nhưng với phần lớn người lao động, yêu cầu thực tế có thể bắt đầu từ những năng lực cơ bản hơn: hiểu cách AI hoạt động, biết sử dụng công cụ phù hợp, làm việc với dữ liệu, kiểm tra kết quả và đưa AI vào giải quyết những vấn đề cụ thể.',
          'Khoảng cách giữa "biết dùng một công cụ AI" và "có năng lực làm việc cùng AI" vì thế ngày càng trở nên rõ ràng. Đây cũng là vấn đề đặt ra cho hệ thống giáo dục và đào tạo. Nếu kỹ năng AI chỉ được trang bị khi người học đã bước vào thị trường lao động, khoảng thời gian để thích nghi với những thay đổi của công nghệ sẽ bị rút ngắn. Ngược lại, việc hình thành nền tảng AI, dữ liệu và tư duy giải quyết vấn đề từ sớm có thể tạo tiền đề để người học tiếp tục nâng cao năng lực khi bước vào môi trường nghề nghiệp.',
          'AI đang thay đổi công việc, nhưng đồng thời cũng đang thay đổi chính những kỹ năng cần thiết để con người làm việc trong tương lai. Cuộc đua AI vì thế không chỉ là cuộc đua về mô hình, dữ liệu hay năng lực tính toán. Đó còn là cuộc đua về khả năng chuẩn bị con người cho một thị trường lao động nơi AI ngày càng hiện diện sâu hơn. Câu hỏi đặt ra không còn đơn giản là "AI có thể làm được gì?", mà là "lực lượng lao động toàn cầu đã sẵn sàng để làm việc cùng AI hay chưa?"',
        ],
      },
    ],
  },
  {
    slug: 'viet-nam-15000-vi-tri-ai-chi-8000-ung-vien',
    title: 'Việt Nam có 15.000 vị trí AI cần tuyển, nhưng chỉ 8.000 ứng viên đáp ứng yêu cầu',
    excerpt: 'Theo VINASA, thị trường nhân lực AI Việt Nam lệch pha rõ rệt: khoảng 15.000 vị trí liên quan đến AI cần tuyển nhưng chỉ khoảng 8.000 ứng viên đáp ứng yêu cầu.',
    date: '2026-09-24',
    category: 'Doanh nghiệp',
    coverImage: '/images/news/29.png',
    sections: [
      {
        paragraphs: [
          'Sự phát triển nhanh của trí tuệ nhân tạo đang làm thay đổi nhu cầu nhân lực trong ngành công nghệ Việt Nam. Khi các công việc lập trình cơ bản ngày càng được tự động hóa, nhu cầu lại dịch chuyển sang kỹ sư AI, chuyên gia dữ liệu và nhân sự có khả năng tích hợp AI vào các bài toán thực tế.',
          'Theo ông An Ngọc Thao, Phó Tổng thư ký Hiệp hội Phần mềm và Dịch vụ Công nghệ thông tin Việt Nam (VINASA), thị trường nhân lực AI tại Việt Nam đang xuất hiện sự lệch pha rõ rệt giữa nhu cầu tuyển dụng và nguồn cung. Hiện có khoảng 15.000 vị trí liên quan đến AI cần tuyển, nhưng chỉ khoảng 8.000 ứng viên đáp ứng yêu cầu. Con số này cho thấy bài toán của ngành công nghệ không đơn thuần nằm ở số lượng nhân sự, mà ngày càng tập trung vào chất lượng và năng lực chuyên môn của lực lượng lao động.',
        ],
      },
      {
        heading: 'AI đang thay đổi cơ cấu việc làm trong ngành công nghệ',
        paragraphs: [
          'Sự xuất hiện của các công cụ AI có khả năng hỗ trợ viết mã, kiểm thử và thực hiện nhiều tác vụ lập trình đang khiến một số công việc mang tính thực thi cơ bản chịu áp lực. Tuy nhiên, theo chia sẻ từ VINASA, điều này không đồng nghĩa nhu cầu nhân lực công nghệ giảm xuống.',
          'Ngược lại, khi chi phí và thời gian phát triển phần mềm giảm nhờ AI, nhu cầu triển khai các hệ thống công nghệ mới có xu hướng tăng. Một lập trình viên biết khai thác AI có thể nâng cao đáng kể năng suất, trong khi doanh nghiệp có thêm khả năng nhận và triển khai những dự án trước đây khó thực hiện vì giới hạn về thời gian và nguồn lực.',
          'Sự thay đổi vì vậy nằm nhiều hơn ở loại nhân lực mà thị trường cần. Các vị trí như lập trình cơ bản và kiểm thử thủ công có xu hướng giảm sức hút, trong khi nhu cầu đối với kỹ sư AI, chuyên gia dữ liệu, kỹ sư tích hợp hệ thống, kiến trúc sư dữ liệu và chuyên gia bảo mật AI ngày càng được chú ý.',
        ],
      },
      {
        heading: '15.000 vị trí AI nhưng chỉ 8.000 ứng viên đáp ứng',
        paragraphs: [
          'Khoảng cách cung – cầu nhân lực trở nên rõ ràng khi đặt cạnh số lượng vị trí tuyển dụng hiện nay. Theo thông tin được ông An Ngọc Thao chia sẻ, Việt Nam hiện có khoảng 15.000 vị trí liên quan đến AI đang cần tuyển, trong khi chỉ khoảng 8.000 ứng viên đáp ứng yêu cầu. Như vậy, xét theo hai con số này, thị trường đang có khoảng cách khoảng 7.000 vị trí giữa nhu cầu và số ứng viên đáp ứng yêu cầu.',
          'Đáng chú ý, cuộc cạnh tranh nhân lực AI không còn giới hạn trong các công ty công nghệ. Hơn 40% doanh nghiệp trong các lĩnh vực như ngân hàng, sản xuất và bán lẻ đã đưa AI vào chiến lược phát triển. Khi các doanh nghiệp ngoài ngành công nghệ cũng bắt đầu xây dựng đội ngũ AI nội bộ, phạm vi cạnh tranh để thu hút nhân sự có năng lực tiếp tục mở rộng.',
        ],
      },
      {
        heading: 'Doanh nghiệp không chỉ cần người biết code',
        paragraphs: [
          'Một thay đổi đáng chú ý khác nằm ở cách doanh nghiệp đánh giá ứng viên. Khi AI có thể hỗ trợ tạo mã nguồn, việc chỉ kiểm tra khả năng ghi nhớ cú pháp hay thực hiện những tác vụ lập trình đơn giản không còn đủ để phản ánh năng lực của một kỹ sư.',
          'Theo ông An Ngọc Thao, doanh nghiệp ngày càng chú trọng ba nhóm năng lực: khả năng giải quyết vấn đề, hiểu biết về nghiệp vụ và khả năng sử dụng công cụ AI để nâng cao hiệu quả công việc. Ở cấp độ cao hơn, kỹ sư cần có khả năng thiết kế kiến trúc hệ thống, tích hợp nhiều nền tảng, hiểu dữ liệu và đưa AI vào giải quyết những vấn đề cụ thể của doanh nghiệp.',
          'Ví dụ, thay vì chỉ nhận yêu cầu xây dựng một phần mềm và tính phí theo số lượng nhân sự và thời gian thực hiện, doanh nghiệp công nghệ có thể tham gia sâu hơn vào việc thiết kế hệ thống AI cho nhà máy, kết nối camera, cảm biến IoT, tự động phát hiện lỗi sản phẩm hoặc tối ưu lịch bảo trì máy móc. Khi đó, giá trị không còn nằm ở số giờ lập trình mà ở khả năng làm chủ giải pháp và tạo ra giá trị công nghệ cho khách hàng.',
        ],
      },
      {
        heading: 'AI không chỉ tạo ra nhu cầu nhân lực mới, mà còn nâng chuẩn kỹ sư',
        paragraphs: [
          'Theo bài phỏng vấn, ngành CNTT Việt Nam hiện có khoảng 74.000 doanh nghiệp với hơn 1,2 triệu lao động; lực lượng này được dự báo tiếp tục tăng trong những năm tới. Đồng thời, AI đang thúc đẩy sự dịch chuyển từ mô hình cung cấp nhân lực thực thi sang mô hình cung cấp năng lực công nghệ và đồng sáng tạo giải pháp.',
          'Trong bối cảnh đó, việc đào tạo nhân lực AI không thể chỉ dừng ở việc hướng dẫn sử dụng một vài công cụ. Nền tảng vẫn bao gồm toán ứng dụng, dữ liệu, thuật toán, tư duy hệ thống và kiến thức về kiến trúc công nghệ. Trên nền tảng đó, người học cần tiếp tục phát triển khả năng giải quyết vấn đề, giao tiếp, làm việc nhóm và thích nghi với sự thay đổi liên tục của công nghệ.',
          'Đặc biệt với học sinh, sinh viên – nhóm nhân lực sẽ bước vào thị trường lao động trong những năm tới – việc tiếp cận AI sớm không chỉ nhằm giúp các em biết sử dụng công cụ, mà còn tạo nền tảng để hiểu AI hoạt động như thế nào, dữ liệu được xử lý ra sao và công nghệ có thể được ứng dụng để giải quyết những bài toán thực tế nào. Khoảng cách giữa 15.000 vị trí cần tuyển và khoảng 8.000 ứng viên đáp ứng yêu cầu vì thế đặt ra một bài toán lớn hơn cho hệ thống đào tạo: không chỉ đào tạo thêm nhân lực công nghệ, mà phải chuẩn bị một thế hệ nhân lực có năng lực làm việc ở tầng cao hơn cùng AI.',
        ],
      },
    ],
  },
  {
    slug: 'viet-nam-gianh-7-huy-chuong-ioai-2026',
    title: 'Việt Nam giành 7 huy chương tại Olympic Trí tuệ nhân tạo quốc tế 2026',
    excerpt:
      'Đội tuyển quốc gia Việt Nam giành 7 huy chương tại IOAI 2026 ở Astana, gồm 2 vàng, 1 bạc và 4 đồng, trong lần đầu tham dự theo quy trình tuyển chọn mới của Bộ Giáo dục và Đào tạo.',
    date: '2026-10-01',
    category: 'Giáo dục',
    coverImage: '/images/news/30.png',
    sections: [
      {
        paragraphs: [
          'Đội tuyển quốc gia Việt Nam đã giành 7 huy chương tại Olympic Trí tuệ nhân tạo quốc tế (IOAI) 2026, trong lần đầu tiên tham dự sân chơi này dưới hình thức tuyển chọn mới của Bộ Giáo dục và Đào tạo.',
          'Kỳ thi Olympic Trí tuệ nhân tạo quốc tế lần thứ ba được tổ chức từ ngày 2 đến 8/8/2026 tại Astana, Kazakhstan, quy tụ 108 đội tuyển quốc gia và vùng lãnh thổ, với 471 học sinh tranh tài ở nội dung lập trình AI cá nhân.',
        ],
      },
      {
        heading: 'Bảy huy chương trong lần đầu tiên',
        paragraphs: [
          'Trong 8 thành viên của đội tuyển Việt Nam, có 7 em đoạt huy chương, gồm 2 huy chương vàng, 1 huy chương bạc và 4 huy chương đồng.',
          'Hai huy chương vàng thuộc về Nguyễn Viết Trung Nhân (lớp 11) và Nguyễn Hữu Tuấn (lớp 12), đều là học sinh Trường THPT Chuyên Khoa học Tự nhiên, Trường Đại học Khoa học Tự nhiên, Đại học Quốc gia Hà Nội. Huy chương bạc thuộc về Nguyễn Anh Hùng (lớp 11), cùng trường với hai học sinh đoạt huy chương vàng.',
          'Bốn huy chương đồng được trao cho Phan Đình Triết (THPT Chuyên Lê Quý Đôn, Đà Nẵng), Lê Minh Quân (THPT Chuyên Quang Trung, Đồng Nai), Hà Gia Minh (THPT Chuyên Khoa học Tự nhiên) và Nguyễn Lê Duy Khang (THPT Chuyên Lê Hồng Phong, TP Hồ Chí Minh).',
        ],
      },
      {
        heading: 'Thành tích nổi bật của Nguyễn Hữu Tuấn',
        paragraphs: [
          'Nguyễn Hữu Tuấn là gương mặt gây chú ý nhất trong đội tuyển khi liên tiếp giành huy chương vàng ở hai kỳ Olympic quốc tế chỉ trong vòng một tuần. Sau huy chương vàng IOAI 2026 tại Kazakhstan, em tiếp tục giành huy chương vàng tại Olympic Tin học quốc tế (IOI) 2026 tổ chức tại Uzbekistan.',
          'Tính đến nay, Nguyễn Hữu Tuấn đã có tổng cộng 4 huy chương vàng và 2 huy chương bạc quốc tế, gồm huy chương vàng IOAI các năm 2025, 2026, huy chương vàng APIO 2026, huy chương vàng IOI 2026, cùng huy chương bạc IOI 2024 và APIO 2024.',
        ],
      },
      {
        heading: 'Quy trình tuyển chọn hai vòng lần đầu áp dụng',
        paragraphs: [
          'Năm 2026 là năm đầu tiên Bộ Giáo dục và Đào tạo tổ chức tuyển chọn đội tuyển quốc gia dự IOAI theo hai vòng thi. Vòng sơ tuyển trực tuyến thu hút 1.188 học sinh đến từ 34 tỉnh, thành phố. Sau vòng sơ tuyển, các thí sinh xuất sắc bước vào vòng 2, thi trực tiếp phần lập trình AI trên máy tính, để chọn ra 8 học sinh đại diện Việt Nam tham dự kỳ thi quốc tế.',
          'Theo đánh giá chung, đề thi IOAI 2026 có độ khó cao, yêu cầu thí sinh thực hiện trọn vẹn quy trình giải quyết một bài toán trí tuệ nhân tạo, từ phân tích dữ liệu, lựa chọn phương pháp, lập trình, huấn luyện, tối ưu mô hình cho đến kiểm thử và hoàn thiện sản phẩm.',
          'Kết quả 7/8 thí sinh đoạt giải ngay trong lần đầu tham dự chính thức dưới sự tuyển chọn của Bộ Giáo dục và Đào tạo cho thấy năng lực cạnh tranh của học sinh Việt Nam trong lĩnh vực trí tuệ nhân tạo, đồng thời phản ánh hiệu quả bước đầu của quy trình tuyển chọn hai vòng mới được áp dụng trong năm nay.',
        ],
      },
    ],
  },
  {
    slug: 'phat-dong-cuoc-thi-sang-tao-tre-quoc-gia-ai-2026',
    title: 'Phát động Cuộc thi Sáng tạo trẻ Quốc gia về AI năm 2026',
    excerpt:
      'Trung ương Đoàn phát động Cuộc thi Sáng tạo trẻ Quốc gia về AI năm 2026, mở sân chơi cho học sinh, sinh viên từ 12 đến 22 tuổi trên cả nước.',
    date: '2026-09-30',
    category: 'Giáo dục',
    coverImage: '/images/news/31.png',
    sections: [
      {
        paragraphs: [
          'Trung ương Đoàn vừa phát động Cuộc thi Sáng tạo trẻ Quốc gia trong lĩnh vực Trí tuệ nhân tạo năm 2026, mở ra sân chơi cấp quốc gia cho học sinh, sinh viên từ 12 đến 22 tuổi trên cả nước.',
          'Cuộc thi hướng đến việc phát hiện, bồi dưỡng tài năng trẻ trong lĩnh vực AI và công nghệ số, đồng thời khuyến khích thí sinh vận dụng kiến thức để giải quyết các vấn đề thực tiễn bằng công nghệ AI. Đối tượng tham gia là học sinh THCS, THPT, sinh viên cao đẳng, đại học, học viện hoặc công dân Việt Nam trong độ tuổi từ 12 đến 22.',
        ],
      },
      {
        heading: 'Ba bảng thi theo cấp học',
        paragraphs: [
          'Cuộc thi chia thành ba bảng: Bảng A dành cho học sinh THCS hoặc độ tuổi tương đương, Bảng B dành cho học sinh THPT, Bảng C dành cho sinh viên cao đẳng, đại học, học viện. Mỗi đội thi tối đa 3 thành viên, một thí sinh chỉ được đăng ký ở một đội, một bảng.',
          'Yêu cầu hồ sơ tăng dần theo bảng thi: Bảng A nộp tài liệu dự án tối đa 8 trang, Bảng B tối đa 12 trang, Bảng C tối đa 20 trang, đều kèm video thuyết trình, video demo theo mẫu quy định, cùng minh chứng và kê khai trung thực các công cụ AI đã sử dụng.',
        ],
      },
      {
        heading: 'Lộ trình thi đấu',
        paragraphs: [
          'Hạn đăng ký và hoàn thiện hồ sơ cho đội thi tự do đã được Ban Tổ chức gia hạn đến 23h59 ngày 30/9/2026. Sau vòng loại, các đội bước vào vòng khu vực, chia theo hai đợt.',
          'Vòng khu vực miền Nam diễn ra ngày 10–11/10/2026 tại TP Hồ Chí Minh. Bảng A và B thi ngày 10/10, Bảng C thi hackathon trực tiếp trong 2 ngày. Vòng khu vực miền Bắc và miền Trung diễn ra ngày 17–18/10/2026 tại Hà Nội và Đà Nẵng. Bảng A và B thi ngày 17/10, Bảng C thi hackathon trực tiếp trong 2 ngày.',
          'Vòng chung kết sẽ diễn ra tại Hà Nội với thử thách cải tiến sản phẩm trong 12 giờ và phần phản biện trực tiếp.',
        ],
      },
      {
        heading: 'Giải thưởng và quyền lợi',
        paragraphs: [
          'Ở vòng khu vực, mỗi bảng thi có 5 giải Nhất, 10 giải Nhì, 15 giải Ba và 20 giải Khuyến khích. Vòng chung kết mỗi bảng có 1 giải Nhất, 2 giải Nhì, 5 giải Ba và 7 giải Khuyến khích. Thí sinh đạt giải Nhất, Nhì, Ba được tặng Bằng khen của Ban Chấp hành Trung ương Đoàn.',
          'Ngoài ghi nhận thành tích, thí sinh còn được tham gia các chương trình tập huấn chuyên đề trước vòng khu vực và kết nối với chuyên gia, mentor trong mạng lưới thanh niên sáng tạo.',
        ],
      },
    ],
  },
  {
    slug: 'ai-arena-viet-nam-2026',
    title: 'AI Arena: Viet Nam 2026 — đấu trường ứng dụng AI thực chiến cho sinh viên toàn quốc',
    excerpt:
      'Đại học Quốc gia Hà Nội phối hợp cùng Google phát động AI Arena: Viet Nam 2026, nơi sinh viên dùng Gemini và Google AI Studio để xây dựng sản phẩm trong thời gian giới hạn.',
    date: '2026-09-29',
    category: 'Giáo dục',
    coverImage: '/images/news/32.png',
    sections: [
      {
        paragraphs: [
          'Đại học Quốc gia Hà Nội phối hợp cùng Google vừa chính thức phát động cuộc thi AI Arena: Viet Nam 2026, dành cho sinh viên đang học tại các cơ sở giáo dục đại học trên toàn quốc.',
          'Cuộc thi hướng đến mục tiêu thúc đẩy khả năng ứng dụng AI tạo sinh, kỹ năng thiết kế câu lệnh (prompting) và tư duy sản phẩm. Sinh viên sẽ trực tiếp sử dụng Google Gemini và Google AI Studio để phân tích bài toán, xây dựng ý tưởng và phát triển nhanh các bản thử nghiệm ý tưởng (proof of concept).',
        ],
      },
      {
        heading: 'Thử thách thực chiến, không thiên về lý thuyết',
        paragraphs: [
          'Khác với các cuộc thi thiên về kiến thức lý thuyết, AI Arena: Viet Nam 2026 đặt thí sinh vào những tình huống yêu cầu giải quyết vấn đề trong thời gian giới hạn. Các đội phải nhanh chóng phân tích yêu cầu, xác định hướng tiếp cận, khai thác Google Gemini và Google AI Studio để phát triển sản phẩm, đồng thời trình bày giải pháp một cách rõ ràng và thuyết phục.',
          'Bài thi được chấm theo thang điểm 10 với ba nhóm tiêu chí: tính khả thi (50%), tầm nhìn (30%) và tính sáng tạo (20%).',
        ],
      },
      {
        heading: 'Lịch trình',
        paragraphs: [
          'Cuộc thi mở đăng ký từ ngày 15/9/2026 đến hết ngày 10/10/2026. Sau quá trình chấm và rà soát, 8 đội xuất sắc nhất sẽ giành quyền bước vào vòng chung kết, dự kiến diễn ra tại Đại học Quốc gia Hà Nội.',
        ],
      },
      {
        heading: 'Quyền lợi cho thí sinh',
        paragraphs: [
          'Mọi đội đăng ký tham gia đều được cấp tài nguyên công nghệ từ Google. Riêng 8 đội xuất sắc nhất vào vòng chung kết sẽ nhận thêm đặc quyền cố vấn chuyên môn, cùng hệ thống danh hiệu và phần thưởng kết nối với hệ sinh thái của Google và Đại học Quốc gia Hà Nội dành cho các đội chiến thắng. Chi tiết từng hạng mục giải thưởng sẽ được Ban Tổ chức công bố trong thời gian tới.',
        ],
      },
    ],
  },
  {
    slug: 'ha-noi-day-ai-cho-100-hoc-sinh',
    title: 'Hà Nội dạy AI cho 100% học sinh: giáo viên được chuẩn bị trước, học sinh học sau',
    excerpt:
      'Từ năm học 2026–2027, học sinh Hà Nội từ lớp 1 đến lớp 12 học 12 tiết AI mỗi năm. Giáo viên được bồi dưỡng trước khi học sinh vào các chuyên đề.',
    date: '2026-10-02',
    category: 'Giáo dục',
    coverImage: '/images/news/33.png',
    sections: [
      {
        paragraphs: [
          'Từ năm học 2026–2027, học sinh Hà Nội từ lớp 1 đến lớp 12 đều học 12 tiết về trí tuệ nhân tạo (AI) mỗi năm. Điểm đáng chú ý của kế hoạch là thứ tự triển khai: đội ngũ giáo viên được bồi dưỡng trước khi học sinh vào các chuyên đề.',
          'Theo Kế hoạch số 4758/KH-SGDĐT của Sở Giáo dục và Đào tạo Hà Nội, toàn bộ học sinh phổ thông và học viên giáo dục thường xuyên trên địa bàn được tiếp cận nội dung cốt lõi về AI với thời lượng 12 tiết/lớp/năm học. Nội dung này được lồng vào kế hoạch dạy học hai buổi/ngày, không hình thành môn học mới và không có đầu điểm riêng, nhằm tránh tạo thêm áp lực cho học sinh và giáo viên.',
        ],
      },
      {
        heading: 'Giáo viên đi trước',
        paragraphs: [
          'Kế hoạch được chia thành ba giai đoạn. Trong tháng 9/2026, các đơn vị ban hành kế hoạch, tập huấn giáo viên cốt cán và chuẩn bị kế hoạch dạy học. Mỗi trường có ít nhất một giáo viên cốt cán; toàn thành phố dự kiến có ít nhất 300 người. Từ tháng 9/2026 đến tháng 1/2027, các trường tổ chức dạy chuyên đề, ban hành quy tắc sử dụng AI, rà soát công cụ giảng dạy và sơ kết học kỳ I.',
          'Ngày 18/9, Sở tổ chức hội nghị triển khai kế hoạch với 700 điểm cầu và hơn 20.000 cán bộ, giáo viên tham dự. Việc bồi dưỡng chia theo ba mức: phổ cập 8 tiết cho giáo viên nói chung, tối thiểu 24 tiết cho giáo viên dạy chuyên đề và 40 tiết cho giáo viên cốt cán. Mục tiêu là bồi dưỡng 100% cán bộ quản lý và giáo viên dạy chuyên đề trước ngày 31/10. Theo hướng dẫn, giáo viên tin học giữ vai trò nòng cốt, giáo viên các môn khác đã được bồi dưỡng có thể tham gia.',
        ],
      },
      {
        heading: 'Đạo đức đi cùng kỹ thuật',
        paragraphs: [
          'Chương trình gồm bốn mạch: tư duy lấy con người làm trung tâm, đạo đức AI, kỹ thuật và ứng dụng AI, thiết kế hệ thống AI. Hai mạch đầu chiếm 50% thời lượng cốt lõi và được dạy trước hoặc song song với phần kỹ thuật. Học sinh được học về quyền riêng tư, an toàn dữ liệu cá nhân, nhận biết thông tin giả mạo và cách ứng xử văn minh khi dùng công nghệ.',
          'Kế hoạch cũng đặt ra các yêu cầu về an toàn. Mọi công cụ AI trước khi đưa vào trường học phải qua 8 tiêu chí rà soát bắt buộc. Dữ liệu cá nhân, hình ảnh, giọng nói và kết quả học tập của học sinh không được đưa lên nền tảng chưa được rà soát hoặc dùng làm dữ liệu huấn luyện AI. Từ cấp THCS, học sinh dùng AI hỗ trợ sản phẩm học tập phải kê khai trung thực mục đích và phạm vi hỗ trợ.',
        ],
      },
      {
        heading: 'Ba tầng đồng tâm',
        paragraphs: [
          'Hà Nội tổ chức giáo dục AI theo mô hình ba tầng, phù hợp điều kiện từng địa bàn. Tầng nền là 12 tiết cốt lõi cho mọi học sinh. Tầng mở rộng dự kiến áp dụng tại ít nhất 50 cơ sở đủ hạ tầng và giáo viên, thông qua câu lạc bộ AI, Robotics, STEM và dự án học tập. Tầng chuyên sâu, định hướng nghề nghiệp, triển khai tại bốn trường THPT chuyên và ít nhất 10 trường THPT trọng điểm, với sự tham gia của trường đại học và doanh nghiệp công nghệ.',
          'Việc học AI tại Hà Nội không thu phí và không tổ chức kiểm tra định kỳ hay lấy điểm số.',
        ],
      },
    ],
  },
  {
    slug: 'tap-huan-ai-vao-giang-day',
    title: 'Tập huấn AI vào giảng dạy: hiểu và kiểm chứng AI quan trọng hơn thạo công cụ',
    excerpt:
      'Khi 12 tiết giáo dục AI vào trường từ năm học 2026–2027, trọng tâm không phải thao tác công cụ mà là hiểu cách AI vận hành, biết kiểm chứng và nhận diện rủi ro.',
    date: '2026-10-02',
    category: 'Giáo dục',
    coverImage: '/images/news/34.png',
    sections: [
      {
        paragraphs: [
          'Khi 12 tiết giáo dục AI bắt đầu đi vào trường học từ năm học 2026–2027, một câu hỏi được đặt ra là học sinh cần học gì: thao tác trên công cụ hay hiểu cách AI vận hành? Theo các chuyên gia và kế hoạch triển khai tại Hà Nội, câu trả lời nghiêng về vế sau.',
        ],
      },
      {
        heading: '12 tiết, bốn mạch nội dung',
        paragraphs: [
          'Ngày 18/8/2026, Bộ GD&ĐT ban hành Quyết định 2422/QĐ-BGDĐT kèm Khung nội dung giáo dục trí tuệ nhân tạo cho học sinh phổ thông. Nội dung cốt lõi có thời lượng 12 tiết/lớp/năm học, bên cạnh phần mở rộng do cơ sở giáo dục chủ động bố trí. Khung được xây dựng trên bốn mạch: tư duy lấy con người làm trung tâm, đạo đức AI, kỹ thuật và ứng dụng AI, thiết kế hệ thống AI.',
        ],
      },
      {
        heading: 'Không nhầm giáo dục AI với dùng công cụ AI',
        paragraphs: [
          'Tại buổi tập huấn cho giáo viên Trường Tiểu học Phúc Đồng (Hà Nội), GD&TĐ đưa tin ngày 26/9, TS. Hoàng Thị Mai, Trưởng khoa Toán – Công nghệ thông tin, Trường ĐH Thủ đô Hà Nội, nhấn mạnh rằng giáo dục AI không đồng nghĩa với việc sử dụng công cụ AI. Theo bà, mục tiêu là giúp người học hiểu cơ chế vận hành, biết kiểm chứng kết quả và nhận diện rủi ro như ảo giác hay thiên lệch dữ liệu.',
        ],
      },
      {
        heading: 'Hà Nội: đạo đức đi trước, công cụ phải qua kiểm định',
        paragraphs: [
          'Tinh thần này thể hiện trong kế hoạch của Hà Nội. Theo Kế hoạch số 4758/KH-SGDĐT của Sở GD&ĐT, hai mạch đầu (tư duy lấy con người làm trung tâm và đạo đức AI) chiếm 50% thời lượng cốt lõi, được dạy trước hoặc song song với phần kỹ thuật. Mọi công cụ AI trước khi vào trường học phải qua 8 tiêu chí rà soát bắt buộc; nhà trường chịu trách nhiệm chọn công cụ phù hợp độ tuổi, hướng dẫn và giám sát việc dùng. Từ cấp THCS, học sinh dùng AI hỗ trợ sản phẩm học tập phải kê khai trung thực mục đích và phạm vi sử dụng.',
          'Giáo viên cũng được chuẩn bị theo ba mức: phổ cập 8 tiết, tối thiểu 24 tiết cho giáo viên dạy chuyên đề và 40 tiết cho giáo viên cốt cán. Mục tiêu là bồi dưỡng 100% cán bộ quản lý và giáo viên dạy chuyên đề trước ngày 31/10.',
        ],
      },
      {
        heading: 'Điều phụ huynh và học sinh nên hỏi',
        paragraphs: [
          'Khi công cụ thay đổi nhanh, câu hỏi hữu ích với mỗi gia đình không chỉ là con dùng được công cụ nào. Điều đáng hỏi là con có kiểm tra được câu trả lời của AI không, và có hiểu vì sao nó có thể sai không. Đó là năng lực học sinh mang theo qua mọi công cụ, kể cả những công cụ chưa ra đời.',
        ],
      },
    ],
  },
  {
    slug: 'toan-bo-hoc-sinh-pho-thong-se-hoc-ai',
    title: 'Toàn bộ học sinh phổ thông sẽ học AI từ tháng 9 tới',
    excerpt:
      'Từ năm học 2026–2027, học sinh phổ thông cả nước học 12 tiết AI mỗi năm. Nhà trường chọn công cụ và chịu trách nhiệm an toàn; nội dung cốt lõi không thu phí.',
    date: '2026-10-02',
    category: 'Giáo dục',
    coverImage: '/images/news/35.png',
    sections: [
      {
        paragraphs: [
          'Từ năm học 2026–2027, học sinh phổ thông trên cả nước học 12 tiết nội dung cốt lõi về trí tuệ nhân tạo mỗi năm. Khi AI trở thành nội dung học chính thức, nhiều phụ huynh băn khoăn: có phải mua thêm thiết bị, tài khoản không, và nhà trường đảm bảo an toàn cho con ở mức nào? Theo các quy định và kế hoạch đã ban hành, câu trả lời nằm ở trách nhiệm của nhà trường, còn phụ huynh cần nắm vài câu hỏi đáng đặt ra.',
        ],
      },
      {
        heading: 'Học phí không phải là câu hỏi đầu tiên',
        paragraphs: [
          'Quyết định 2422/QĐ-BGDĐT, ban hành ngày 18/8/2026, quy định giáo dục AI được triển khai đại trà từ năm học 2026–2027 với phần cốt lõi 12 tiết/lớp/năm và phần mở rộng do trường chủ động bố trí. Bộ GD&ĐT yêu cầu việc phối hợp xã hội hóa phải tự nguyện, công khai, minh bạch, không gây áp lực tài chính cho học sinh và cha mẹ. Tại Hà Nội, kế hoạch của Sở nêu rõ đây không phải môn học mới, không thu phí và không kiểm tra lấy điểm.',
        ],
      },
      {
        heading: 'Nhà trường chọn và chịu trách nhiệm về công cụ',
        paragraphs: [
          'Theo quy định, nhà trường có trách nhiệm lựa chọn, rà soát công cụ AI phù hợp độ tuổi, mục tiêu giáo dục và điều khoản sử dụng; khi có sự cố phải báo cáo ngay. Hà Nội đi xa hơn một bước: mọi công cụ AI trước khi vào lớp học phải qua 8 tiêu chí kiểm định, các trường phải ban hành quy tắc sử dụng AI, và dữ liệu cá nhân, hình ảnh, giọng nói, kết quả học tập của học sinh không được đưa lên nền tảng chưa được rà soát.',
        ],
      },
      {
        heading: 'Học sinh học gì, và dùng AI ra sao',
        paragraphs: [
          'Học sinh không chỉ học cách dùng công cụ. Chương trình có bốn mạch, trong đó tư duy lấy con người làm trung tâm và đạo đức AI chiếm một nửa thời lượng cốt lõi tại Hà Nội. Từ cấp THCS, học sinh dùng AI hỗ trợ sản phẩm học tập phải kê khai trung thực mục đích và phạm vi hỗ trợ.',
        ],
      },
      {
        heading: 'Ba câu hỏi phụ huynh có thể đặt với nhà trường',
        paragraphs: [
          'Trường con chọn hình thức nào: chuyên đề riêng, lồng ghép vào môn học hay kết hợp cả hai? Công cụ AI nào đã được trường rà soát và dữ liệu của con được bảo vệ ra sao? Quy tắc dùng AI ở trường là gì, và gia đình nên phối hợp thế nào khi con dùng AI ở nhà? Những câu hỏi này giúp phụ huynh đồng hành cùng nhà trường thay vì chỉ chờ kết quả.',
        ],
      },
    ],
  },
  {
    slug: 'trung-quoc-dua-ai-vao-lop-hoc',
    title: 'Trung Quốc đưa AI vào lớp học: Từ lựa chọn thành nội dung bắt buộc',
    excerpt:
      'Tại Bắc Kinh và một số địa phương, học sinh tiểu học đã học AI như một phần chương trình chính khóa — tín hiệu về cách các nền giáo dục lớn chuẩn bị nhân lực cho thời đại AI.',
    date: '2026-10-06',
    category: 'Giáo dục',
    coverImage: '/images/news/36.png',
    sections: [
      {
        paragraphs: [
          'Tại Bắc Kinh và một số địa phương, học sinh tiểu học đã học AI như một phần chương trình chính khóa. Chính sách này cho thấy cách các nền giáo dục lớn đang chuẩn bị nguồn nhân lực cho thời đại AI.',
        ],
      },
      {
        heading: 'Từ khuyến khích đến yêu cầu',
        paragraphs: [
          'Theo NPR, ở Trung Quốc, AI không còn là nội dung tùy chọn đối với một bộ phận học sinh mà đã trở thành một phần của chương trình do nhà nước quy định. Một giáo viên tin học ở trường tiểu học trực thuộc Đại học Bưu chính Viễn thông Bắc Kinh cho biết Bộ Giáo dục yêu cầu tích hợp các khóa học AI vào chương trình tin học.',
          'Mục tiêu được nêu khá rõ. NPR cho biết giới chức Trung Quốc coi AI là yếu tố thiết yếu đối với an ninh quốc gia và năng lực cạnh tranh kinh tế, và đặt mục tiêu đưa nước này trở thành quốc gia dẫn đầu thế giới về AI trong vòng bốn năm tới. Giáo dục phổ thông vì vậy được xem là nơi hình thành lực lượng nhân lực am hiểu AI từ sớm.',
        ],
      },
      {
        heading: 'Lộ trình theo từng cấp học',
        paragraphs: [
          'Theo Tân Hoa Xã, Bắc Kinh áp dụng cách tiếp cận phân tầng, mỗi học sinh học tối thiểu tám tiết AI trong một năm học. Bậc tiểu học nghiêng về học qua trải nghiệm để hình thành tư duy AI. Bậc trung học cơ sở tập trung vào việc ứng dụng AI trong học tập và đời sống. Bậc trung học phổ thông ưu tiên các dự án thực hành nhằm nuôi dưỡng tính sáng tạo.',
          'Cũng theo Tân Hoa Xã, một thành phố khác của Trung Quốc yêu cầu học sinh lớp 4 và lớp 8 học một tiết AI bắt buộc mỗi tuần, các khối còn lại được khuyến khích xây dựng khóa học riêng hoặc lồng ghép AI vào môn học hiện có.',
          'Cần phân biệt phạm vi chính sách. Những mô tả trên áp dụng cho từng địa phương như Bắc Kinh, trong khi ở cấp quốc gia, Bộ Giáo dục ban hành các hướng dẫn về giáo dục AI cho tiểu học và trung học. Tân Hoa Xã cho biết các hướng dẫn này cấm nộp trực tiếp nội dung do AI tạo ra làm bài tập hay bài thi, đồng thời yêu cầu có biện pháp ngăn việc lạm dụng AI trong các bài sáng tạo.',
        ],
      },
      {
        heading: 'Góc nhìn từ phụ huynh',
        paragraphs: [
          'NPR ghi nhận phụ huynh cũng nhìn chính sách này từ lăng kính tương lai của con. Một phụ huynh được phỏng vấn nhìn chung ủng hộ việc đưa AI vào chương trình bắt buộc, nhưng cho rằng với học sinh lớp 5, lớp 6 thì không nên tiếp xúc quá nhiều. Điều đó cho thấy nhu cầu học AI và mối lo về mức độ phù hợp theo lứa tuổi tồn tại song song.',
        ],
      },
      {
        heading: 'Một xu hướng chung của thế giới',
        paragraphs: [
          'Trung Quốc không phải trường hợp duy nhất. Tháng 6/2026, OECD và Ủy ban châu Âu công bố khung AI literacy dành cho giáo dục tiểu học và trung học, định nghĩa đây là tổ hợp kiến thức, kỹ năng và thái độ để hiểu cách hệ thống AI vận hành, đánh giá kết quả đầu ra một cách có phê phán và sử dụng AI có trách nhiệm.',
          'Tại Việt Nam, Bộ Giáo dục và Đào tạo đã ban hành Quyết định 2422/QĐ-BGDĐT ngày 18/8/2026 về Khung nội dung giáo dục AI. Từ năm học 2026–2027, học sinh phổ thông học nội dung cốt lõi 12 tiết mỗi lớp mỗi năm. Khung này cũng cho phép các cơ sở giáo dục chủ động bố trí phần nội dung mở rộng, tùy theo nhu cầu và điều kiện thực tế.',
        ],
      },
    ],
  },
  {
    slug: 'lao-dong-viet-nam-dan-dau-asean-thanh-thao-ai',
    title: 'Dẫn đầu ASEAN về mức thành thạo AI, nhưng 82% lao động Việt Nam vẫn lo bị tụt lại',
    excerpt:
      'Báo cáo Work Trend Index 2026 của Microsoft: Việt Nam dẫn đầu ASEAN về tỷ lệ nhân sự tiên phong AI (39%), nhưng 82% người dùng lo bị tụt lại nếu không nhanh chóng ứng dụng AI.',
    date: '2026-10-06',
    category: 'Thị trường',
    coverImage: '/images/news/37.png',
    sections: [
      {
        paragraphs: [
          'Báo cáo Work Trend Index 2026 của Microsoft cho thấy người lao động tri thức Việt Nam đang ứng dụng AI nhanh hơn mức trung bình toàn cầu. Cùng lúc đó, áp lực phải thích nghi cũng tăng cao.',
          'Ngày 24/6/2026, Microsoft Việt Nam công bố Báo cáo Chỉ số Xu hướng Công việc 2026 (Work Trend Index 2026). Báo cáo dựa trên phân tích hàng nghìn tỷ tín hiệu năng suất ẩn danh từ Microsoft 365, kết hợp khảo sát 2.000 lao động tri thức tại Việt Nam. Nhận định chung của báo cáo là người lao động đang đi nhanh hơn chính tổ chức của họ trong hành trình ứng dụng AI.',
        ],
      },
      {
        heading: '39% là "nhân sự tiên phong" về AI',
        paragraphs: [
          'Theo Microsoft, Việt Nam dẫn đầu ASEAN về tỷ lệ "Nhân sự Tiên phong về AI" (Frontier Professionals), tức nhóm sử dụng AI thành thạo nhất theo cách phân loại của nghiên cứu. Tỷ lệ này tại Việt Nam là 39%, so với mức trung bình toàn cầu 16%.',
          'Nhóm này không dừng ở các tác vụ cơ bản mà đưa AI vào phân tích thông tin, giải quyết vấn đề phức tạp, đánh giá phương án và phát triển ý tưởng sáng tạo. Báo cáo ghi nhận 76% người dùng AI tại Việt Nam đang tạo ra những kết quả công việc mà một năm trước họ chưa làm được, cao hơn mức 58% toàn cầu. Với nhóm tiên phong, tỷ lệ này là 83%, so với 80% toàn cầu.',
        ],
      },
      {
        heading: 'AI là điểm bắt đầu để suy nghĩ, không phải câu trả lời cuối cùng',
        paragraphs: [
          'Một số liệu đáng chú ý nằm ở cách người dùng nhìn nhận kết quả của AI. Theo báo cáo, 89% người dùng AI tại Việt Nam xem kết quả AI tạo ra là nền tảng để suy nghĩ sâu hơn, thay vì đáp án cuối cùng, nhỉnh hơn mức 86% toàn cầu.',
          'Nhóm tiên phong cũng chủ động giữ vai trò của con người trong công việc: 57% thỉnh thoảng làm một số việc không dùng AI để rèn kỹ năng chuyên môn, so với 41% ở nhóm còn lại; 62% cân nhắc trước khi bắt đầu để xác định phần việc nên do con người làm và phần nào giao cho AI, so với 50% ở nhóm còn lại.',
        ],
      },
      {
        heading: 'Lãnh đạo có định hướng, nhưng áp lực vẫn lớn',
        paragraphs: [
          'Về phía tổ chức, 48% người dùng AI tại Việt Nam cho biết lãnh đạo của họ có định hướng rõ ràng và nhất quán về AI, gần gấp đôi mức 26% toàn cầu. Có 32% cho biết họ được ghi nhận hoặc khen thưởng khi thử cách làm mới với AI, kể cả khi chưa có kết quả ngay, so với 13% toàn cầu.',
          'Tuy vậy, 82% người dùng AI tại Việt Nam lo bị tụt lại nếu không nhanh chóng ứng dụng AI, cao hơn mức 65% toàn cầu. Microsoft gọi tình trạng này là "Nghịch lý Chuyển đổi": người lao động cảm thấy phải thích nghi nhanh, trong khi hệ thống đánh giá, cơ chế khuyến khích và quy trình của tổ chức chưa thay đổi tương ứng.',
        ],
      },
      {
        heading: 'Yếu tố tổ chức quan trọng hơn cá nhân',
        paragraphs: [
          'Theo báo cáo, văn hóa doanh nghiệp, sự hỗ trợ của cấp quản lý và chính sách phát triển nhân tài đóng góp vào hiệu quả ứng dụng AI nhiều hơn gấp hai lần so với tư duy hay mức độ sử dụng AI của từng cá nhân. Trên toàn cầu, chỉ 19% tổ chức được xếp vào nhóm "Tổ chức Tiên phong về AI", phần còn lại vẫn ở giai đoạn chuyển đổi.',
          'Phát biểu tại buổi công bố, ông Dhanawat Suthumpun, Giám đốc Điều hành Microsoft Thái Lan và các Thị trường Mới nổi (trong đó có Việt Nam), cho rằng công nghệ không tự tạo ra chuyển đổi. Theo ông, khi người lao động ngày càng thành thạo, các nhà lãnh đạo cần đổi mới cách vận hành và quản trị để theo kịp.',
        ],
      },
      {
        heading: 'Đọc con số một cách thận trọng',
        paragraphs: [
          'Đây là báo cáo do chính Microsoft thực hiện và công bố. Khái niệm "Nhân sự Tiên phong" là cách phân loại riêng của nghiên cứu này. Mẫu khảo sát gồm 2.000 lao động tri thức, nên các tỷ lệ không đại diện cho toàn bộ lực lượng lao động Việt Nam, dù tiêu đề bản gốc dùng cách diễn đạt rộng hơn.',
        ],
      },
    ],
  },
  {
    slug: 'cuoc-chay-dua-ai-trong-gia-dinh',
    title: '"Cuộc chạy đua" AI trong gia đình: Ai cũng lo, nhưng không ai dám đứng ngoài',
    excerpt:
      'Nghiên cứu cho thấy phụ huynh vẫn mua AI cho con dù biết rủi ro nhận thức — vì sợ con bị tụt lại khi bạn bè xung quanh đều dùng AI.',
    date: '2026-10-05',
    category: 'Giáo dục',
    coverImage: '/images/news/38.png',
    sections: [
      {
        paragraphs: [
          'Cho phụ huynh biết AI có thể làm giảm khả năng tư duy của con, họ vẫn mua AI cho con. Lý do không nằm ở việc họ không tin cảnh báo.',
          'Thử hình dung một bữa cơm gia đình. Bố mẹ vừa đọc một bài cảnh báo rằng học sinh dùng AI nhiều có thể kém đi khả năng tự suy luận. Họ gật gù, thấy có lý. Nhưng sáng hôm sau, nghe nói cả lớp của con đã dùng AI làm bài, họ vẫn mở ví đăng ký cho con một gói AI cao cấp.',
          'Một nghiên cứu mới đã đo đúng khoảnh khắc mâu thuẫn ấy, và kết quả cho thấy vấn đề không nằm ở việc phụ huynh thiếu thông tin.',
        ],
      },
      {
        heading: 'Một thí nghiệm đo nỗi sợ bằng tiền',
        paragraphs: [
          'Nhóm tác giả gồm Leonardo Bursztyn, Alex Imas (Chicago Booth), Rafael Jiménez-Durán, Aaron Leonard và Christopher Roth khảo sát khoảng 2.000 phụ huynh có con từ 13 đến 18 tuổi ở Mỹ, Canada và Anh. Thay vì hỏi suông "bạn có lo không", họ hỏi một câu khó nói dối hơn: bạn sẵn sàng trả bao nhiêu cho gói AI cao cấp ba tháng để con dùng khi làm bài tập, sửa ngữ pháp và tra cứu?',
          'Một nhóm phụ huynh chỉ được nghe điều tích cực rằng AI giúp cải thiện kết quả viết lách trong lúc đang dùng. Nhóm còn lại nghe thêm một thông tin trái chiều: trong một thí nghiệm thực địa với học sinh trung học, những em được dùng GPT để học đã giảm gần 20% điểm tư duy định lượng khi sau đó làm bài mà không có AI.',
        ],
      },
      {
        heading: 'Thứ khiến phụ huynh móc ví không phải là AI, mà là bạn của con',
        paragraphs: [
          'Điều đáng nói nằm ở chỗ mức sẵn sàng chi trả gần như không đổi dù phụ huynh có biết mặt hại hay không. Nhóm nhận cảnh báo tin rằng AI có thể gây hại nhận thức nhiều hơn, thậm chí ủng hộ việc cấm AI ở trường mạnh hơn, nhưng vẫn không bớt hào hứng với việc mua AI cho con.',
          'Cái làm họ thay đổi quyết định là một biến số khác: bao nhiêu thanh thiếu niên xung quanh đang dùng AI. Khi phụ huynh xét các kịch bản mà 20%, 40%, 60% rồi 80% bạn bè của con dùng AI, số tiền họ chấp nhận trả tăng đều, thêm 1,83 USD cho mỗi 10 điểm phần trăm. Ở kịch bản 80%, mức này cao hơn hơn 60% so với kịch bản 20%.',
          'Vì sao? Theo kết quả khảo sát, hơn 70% phụ huynh cho rằng AI giúp con trong ngắn hạn dù có thể có hại về lâu dài, và 20% số người vừa ủng hộ lệnh cấm vừa vẫn cho con dùng nói rằng họ sợ con bị tụt lại. Nhóm nghiên cứu nhận xét phụ huynh không coi AI là tốt cho con, mà coi đó là điều bắt buộc về mặt xã hội.',
        ],
      },
      {
        heading: 'Khi cảnh báo không đủ',
        paragraphs: [
          'Các tác giả gọi đây là "rat-race dynamics", hiện tượng ai cũng bị cuốn vào một cuộc đua dù không ai chắc rằng cuộc đua ấy tốt cho tất cả. Hệ quả là các chiến dịch truyền thông chỉ nhắc rủi ro của AI có thể không đủ để thay đổi hành vi. Theo họ, giải pháp nằm ở những quyết định mang tính tập thể, chẳng hạn trường học đưa vào những công cụ AI có cấu trúc, hoặc các bên cùng thống nhất cách tiếp cận.',
          'Điểm này có thể gợi ý một hướng nhìn cho bối cảnh Việt Nam, dù cần nói rõ nghiên cứu không khảo sát phụ huynh Việt Nam. Từ năm học 2026–2027, Bộ GD&ĐT đưa giáo dục AI vào trường phổ thông với nội dung cốt lõi 12 tiết mỗi lớp mỗi năm, nghĩa là một phần "cuộc chơi chung" đã được nhà trường tổ chức. Nhưng cuộc đua bên ngoài lớp học, từ các cuộc thi đến những khóa học thêm, vẫn phụ thuộc vào quyết định của từng gia đình.',
        ],
      },
    ],
  },
  {
    slug: 'nha-trang-to-chuc-cuoc-thi-ai-presidential-challenge',
    title: 'Nhà Trắng tổ chức cuộc thi AI: Từ ứng dụng làm bài tập đến công cụ cho người khiếm thị',
    excerpt:
      'Hơn 20.000 học sinh Mỹ tham gia Presidential AI Challenge — cuộc thi yêu cầu dùng AI giải quyết vấn đề cộng đồng, đồng thời đặt câu hỏi về nền tảng đạo đức và tư duy phản biện.',
    date: '2026-10-05',
    category: 'Giáo dục',
    coverImage: '/images/news/39.png',
    sections: [
      {
        paragraphs: [
          'Hơn 20.000 học sinh Mỹ tham gia Presidential AI Challenge, cuộc thi yêu cầu các em dùng AI giải quyết vấn đề của chính cộng đồng mình. Cuộc thi được đánh giá là kéo học sinh vào việc "làm", nhưng cũng bị đặt câu hỏi về việc các em đã hiểu nền tảng đến đâu.',
          'Không có đề bài để giải trong một phòng thi. Đề bài của Presidential AI Challenge là một câu hỏi mở: trong trường học hay khu phố của em, vấn đề nào có thể được giải quyết tốt hơn nhờ AI?',
          'Theo EdWeek, đây là mùa đầu tiên của cuộc thi do Nhà Trắng phát động, dành cho học sinh và giáo viên từ mẫu giáo đến lớp 12. Lễ trao giải quốc gia diễn ra ngày 9/6/2026 tại Nhà Trắng, do đệ nhất phu nhân Melania Trump chủ trì. Theo Nhà Trắng, hơn 20.000 học sinh ở cả 50 bang, thủ đô Washington, Puerto Rico và 49 trường của Bộ Quốc phòng Mỹ tại 10 quốc gia đã tham gia.',
        ],
      },
      {
        heading: 'Một cuộc thi của người làm ra sản phẩm',
        paragraphs: [
          'Học sinh có thể chọn hai hướng: đề xuất cách ứng dụng AI cho một vấn đề cộng đồng, hoặc trực tiếp xây dựng giải pháp. Giáo viên thì được yêu cầu đề xuất cách dạy một khái niệm AI mới mẻ, hoặc tạo công cụ AI để quản lý một phần công việc lớp học mà nếu không có công nghệ này sẽ khó làm được.',
          'Danh sách quán quân quốc gia cho thấy cuộc thi rộng đến mức nào. Tiểu học: nhóm học sinh ở Alcoa, bang Tennessee, làm ứng dụng "Homework Helper" hướng dẫn học sinh làm bài tập; một nhóm cộng đồng ở Aldie, bang Virginia, làm chatbot "Friendzone" giúp trẻ mô tả tình huống, hiểu cảm xúc và nhận lời khuyên để phòng chống bắt nạt. Trung học cơ sở: ứng dụng SkillUp khuyến khích sửa chữa thay vì vứt bỏ, và một công cụ dùng ảnh đường phố để giúp thành phố phát hiện khu vực xuống cấp sớm hơn. Trung học phổ thông: công cụ thị giác máy tính giúp điều tra viên xác định khách sạn từ hình ảnh chứng cứ, và IRIS, khung AI chi phí thấp hỗ trợ người khiếm thị di chuyển trong đô thị phức tạp. Giáo viên: một lớp học sinh lớp 2 học machine learning bằng cách huấn luyện AI nhận diện côn trùng địa phương trên Teachable Machine của Google, và một mô-đun Sinh học AP cho học sinh dùng công cụ AI dự đoán cấu trúc protein, mô phỏng sự gắn kết phân tử.',
          'Theo trang chính thức, các đội quán quân trình bày dự án tại Washington D.C. ngày 8/6. Trước đó, ở cấp bang, theo các trường và báo địa phương, hơn 2.500 hồ sơ đã được gửi đi và 328 dự án được chọn vào vòng khu vực.',
        ],
      },
      {
        heading: 'Lời khen: học sinh là người xây dựng',
        paragraphs: [
          'Karim Meghji, chủ tịch kiêm giám đốc điều hành CodeAI (tên trước đây là Code.org), nói với EdWeek rằng điều ông thích nhất là cuộc thi khiến học sinh bắt đầu làm gì đó thật sự. Theo ông, một phần quan trọng của việc học về AI là được tự tay thử nghiệm với công nghệ. Lisa O\'Masta, giám đốc điều hành Learning.com, đánh giá cao việc cuộc thi xem tất cả người thắng cuộc là người xây dựng và giải quyết vấn đề, chứ không chỉ là người dùng công cụ.',
        ],
      },
      {
        heading: 'Câu hỏi còn lại: các em đã hiểu nền tảng chưa?',
        paragraphs: [
          'Cũng chính hai chuyên gia này nêu băn khoăn. O\'Masta chỉ ra nhiều dự án chạm đến các chủ đề nhạy cảm, những chủ đề đòi hỏi học sinh phải hiểu về quyền riêng tư, thiên kiến, độ chính xác và sự giám sát của con người. Bà đặt câu hỏi liệu các em đã thật sự xem xét rủi ro và hậu quả ngoài ý muốn hay chưa. Meghji dùng hình ảnh quen thuộc của môn Vật lý: người ta thường đọc sách trước rồi mới tung đá lên không trung để kiểm chứng. Ông nhận xét cuộc thi mới chỉ "tung đá", còn chuyện kết nối với kiến thức nền tảng thì chưa rõ.',
          'Nhà Trắng từ chối bình luận về những lo ngại rộng hơn này. Tuy vậy, theo EdWeek, sổ tay hướng dẫn của cuộc thi có những câu hỏi yêu cầu học sinh nghĩ về việc dùng AI như thế nào là phù hợp và có trách nhiệm.',
        ],
      },
      {
        heading: 'Bối cảnh: đẩy mạnh AI trong lớp học giữa làn sóng thận trọng',
        paragraphs: [
          'Cuộc thi nằm trong nỗ lực rộng hơn của chính quyền Mỹ sau sắc lệnh hành pháp năm 2025 yêu cầu các cơ quan liên bang hỗ trợ dạy học sinh về AI. Nhưng đi cùng với đó là phản ứng ngược. EdWeek ghi nhận văn phòng Tổng y sĩ Mỹ đã đưa ra cảnh báo hồi tháng 5 về việc giới trẻ dùng màn hình quá nhiều, bang Utah thông qua luật cấm dùng AI để chấm điểm, và hai thượng nghị sĩ đã đề nghị cơ quan giám sát của Quốc hội điều tra việc dùng AI trong trường học. Theo ABC News, hệ thống trường công lớn nhất nước Mỹ, thành phố New York, còn áp dụng lệnh tạm hoãn AI tạo sinh với học sinh từ mầm non đến hết lớp 8 trong năm học 2026–2027.',
        ],
      },
      {
        heading: 'Bài học cho các nước đang đưa AI vào trường học',
        paragraphs: [
          'Presidential AI Challenge cho thấy một cách tiếp cận khác với Olympic: thay vì xếp hạng thí sinh theo điểm số, cuộc thi đánh giá khả năng nhìn ra vấn đề, thiết kế giải pháp và trình bày. Nhưng chính cuộc tranh luận quanh cuộc thi cũng gợi ý rằng trải nghiệm thực hành cần đi cùng nền tảng về đạo đức, quyền riêng tư và tư duy phản biện. Câu hỏi này cũng có thể đặt ra với Việt Nam, nơi từ năm học 2026–2027, giáo dục AI được triển khai đại trà với nội dung cốt lõi 12 tiết mỗi lớp mỗi năm.',
        ],
      },
    ],
  },
  {
    slug: 'ai-vao-truong-hoc-xu-huong-toan-cau',
    title: 'AI vào trường học: Xu hướng giáo dục đang lan rộng trên toàn cầu',
    excerpt:
      'Từ châu Á, châu Âu đến Trung Đông và Bắc Mỹ, ngày càng nhiều quốc gia đưa AI vào giáo dục phổ thông — tập trung vào AI literacy, tư duy phản biện, dữ liệu và đạo đức.',
    date: '2026-10-04',
    category: 'Giáo dục',
    coverImage: '/images/news/40.png',
    sections: [
      {
        paragraphs: [
          'Từ châu Á, châu Âu đến Trung Đông và Bắc Mỹ, ngày càng nhiều quốc gia đưa trí tuệ nhân tạo (AI) vào giáo dục phổ thông. Không chỉ dạy học sinh cách sử dụng công cụ AI, các chương trình mới tập trung vào AI literacy, tư duy phản biện, dữ liệu, đạo đức và khả năng sáng tạo cùng công nghệ.',
          'Trí tuệ nhân tạo đang nhanh chóng trở thành một phần của giáo dục phổ thông trên thế giới. Theo UNESCO, đến năm 2025, 11 quốc gia đã xây dựng và phê duyệt chương trình AI dành cho giáo dục K-12, trong khi nhiều nước khác đang phát triển hoặc thử nghiệm chương trình tương tự.',
          'Xu hướng này cho thấy AI đang chuyển từ một công cụ hỗ trợ học tập thành một năng lực mà học sinh cần được trang bị từ sớm.',
        ],
      },
      {
        heading: 'AI được đưa vào giáo dục từ những năm học đầu tiên',
        paragraphs: [
          'Nhiều quốc gia đang hạ độ tuổi tiếp cận AI, xây dựng nội dung phù hợp với từng cấp học.',
          'UAE là một trong những nước có bước đi mạnh mẽ nhất khi đưa AI thành môn học bắt buộc từ mầm non đến lớp 12. Học sinh được tiếp cận từ khái niệm cơ bản, dữ liệu và thuật toán đến ứng dụng, thiết kế hệ thống và đạo đức AI.',
          'Trung Quốc cũng phát triển chương trình AI literacy theo từng cấp học, trong khi Ấn Độ đưa Computational Thinking và Artificial Intelligence vào chương trình dành cho học sinh từ lớp 3 đến lớp 8. Tại Singapore, học sinh trung học được tìm hiểu về dữ liệu, mô hình ngôn ngữ lớn, AI tạo sinh, chatbot, prompt và những vấn đề như thiên kiến, đạo đức và tác động xã hội.',
          'Những cách tiếp cận này cho thấy giáo dục AI đang được triển khai theo hướng từ làm quen đến hiểu, ứng dụng và đánh giá công nghệ.',
        ],
      },
      {
        heading: 'Không chỉ học về AI, học sinh còn học cùng AI',
        paragraphs: [
          'Một xu hướng khác là AI được tích hợp trực tiếp vào quá trình dạy và học.',
          'Hàn Quốc triển khai AI Digital Textbook nhằm cá nhân hóa việc học. Singapore tích hợp các công cụ AI vào nền tảng học tập quốc gia. Estonia triển khai chương trình AI Leap, cung cấp công cụ AI cho học sinh và giáo viên đồng thời đào tạo giáo viên sử dụng công nghệ. Tại Anh, nhiều trường học cũng đang thử nghiệm AI tạo sinh trong xây dựng giáo án, tài liệu và hỗ trợ công việc của giáo viên.',
          'Theo OECD, khoảng một phần ba giáo viên tại các hệ thống giáo dục OECD đã sử dụng AI trong công việc. Tại Singapore và UAE, tỷ lệ này lên tới khoảng 75%. Điều đó cho thấy AI đang đi vào trường học theo hai hướng: học sinh học về AI, trong khi giáo viên và nhà trường sử dụng AI để thay đổi cách dạy và học.',
        ],
      },
      {
        heading: 'Từ kỹ năng sử dụng công cụ đến năng lực làm chủ AI',
        paragraphs: [
          'Điểm chung trong các chính sách giáo dục AI hiện nay là sự chuyển dịch từ "dạy cách dùng AI" sang "dạy cách hiểu và đánh giá AI". Các chương trình ngày càng chú trọng dữ liệu, tư duy thuật toán, giải quyết vấn đề, kiểm chứng thông tin, nhận diện thiên kiến, đạo đức và an toàn khi sử dụng AI.',
          'OECD và Ủy ban châu Âu cũng đang xây dựng khung AI literacy dành cho học sinh tiểu học và trung học, nhấn mạnh khả năng hiểu cách AI hoạt động, đánh giá đầu ra và sử dụng công nghệ có trách nhiệm.',
          'Trong bối cảnh AI ngày càng tác động đến thị trường lao động, việc trang bị năng lực này từ giáo dục phổ thông đang trở thành một phần trong chiến lược chuẩn bị nguồn nhân lực của nhiều quốc gia. AI đang bước vào trường học không chỉ để thay đổi cách học sinh tiếp cận kiến thức, mà còn để chuẩn bị cho một thế hệ có khả năng hiểu, sử dụng và sáng tạo cùng công nghệ.',
        ],
      },
    ],
  },
  {
    slug: 'ai-phat-trien-nhu-vu-bao-thi-truong-viec-lam',
    title: 'AI phát triển như vũ bão: Thị trường việc làm chao đảo',
    excerpt:
      'WEF dự báo đến 2030 thị trường lao động có thể tạo 170 triệu việc mới và thay thế 92 triệu việc; tại Mỹ, hơn 120.000 lượt cắt giảm liên quan AI đã được công bố trong 9 tháng đầu 2026.',
    date: '2026-10-04',
    category: 'Thị trường',
    coverImage: '/images/news/41.png',
    sections: [
      {
        paragraphs: [
          'Sự phát triển nhanh của trí tuệ nhân tạo đang làm thay đổi cách doanh nghiệp tuyển dụng, phân bổ nhân sự và tổ chức công việc. Một mặt, hàng trăm nghìn vị trí đã được gắn với các kế hoạch cắt giảm nhân sự do AI; mặt khác, hàng triệu việc làm mới liên quan đến AI đang xuất hiện, kéo theo yêu cầu ngày càng cao về kỹ năng.',
        ],
      },
      {
        heading: 'AI không còn là câu chuyện của tương lai',
        paragraphs: [
          'Chỉ trong vài năm, AI đã chuyển từ một công nghệ thử nghiệm thành công cụ được đưa vào ngày càng nhiều hoạt động kinh doanh, từ phát triển phần mềm, chăm sóc khách hàng, marketing đến phân tích dữ liệu và vận hành doanh nghiệp.',
          'Theo World Economic Forum (WEF), đến năm 2030, quá trình chuyển đổi của thị trường lao động có thể tác động tới khoảng 22% số việc làm hiện nay. Các doanh nghiệp được khảo sát dự kiến tạo ra khoảng 170 triệu việc làm mới, đồng thời khiến 92 triệu việc làm hiện tại bị thay thế, tương ứng mức tăng ròng 78 triệu việc làm.',
          'Trong đó, AI và các công nghệ xử lý thông tin được dự báo vừa tạo ra khoảng 11 triệu việc làm, vừa thay thế khoảng 9 triệu việc làm vào năm 2030. Những vị trí liên quan đến AI, dữ liệu lớn và phát triển phần mềm nằm trong nhóm nghề được dự báo tăng trưởng nhanh nhất. Điều này cho thấy tác động của AI không đơn giản là "thêm việc" hay "mất việc", mà đang làm thay đổi cơ cấu của thị trường lao động.',
        ],
      },
      {
        heading: 'Hàng trăm nghìn việc làm đã được gắn với AI',
        paragraphs: [
          'Tại Mỹ, dữ liệu về kế hoạch cắt giảm nhân sự đang cho thấy AI đã trở thành một trong những nguyên nhân được doanh nghiệp nhắc đến ngày càng nhiều. Theo Challenger, Gray & Christmas, tính đến hết tháng 9/2026, doanh nghiệp Mỹ đã công bố 120.136 lượt cắt giảm việc làm có liên quan đến AI, chiếm khoảng 21% tổng số kế hoạch cắt giảm trong năm. Riêng tháng 9, AI được viện dẫn trong 3.961 trường hợp cắt giảm.',
          'Tuy nhiên, dữ liệu cũng cho thấy cần thận trọng khi đồng nhất mọi đợt sa thải với AI. Trong 9 tháng đầu năm 2026, tổng số kế hoạch cắt giảm nhân sự tại Mỹ đạt 573.195, trong khi các nguyên nhân khác như tái cấu trúc, điều kiện kinh tế và đóng cửa doanh nghiệp cũng chiếm tỷ trọng lớn.',
          'Đáng chú ý, các đợt cắt giảm liên quan đến AI thường tập trung ở một số doanh nghiệp lớn thay vì diễn ra đồng đều trên toàn thị trường. Challenger ghi nhận khoảng 60 kế hoạch sa thải lớn được gắn trực tiếp với AI trong 2026; chỉ 21 kế hoạch có quy mô từ 1.000 người trở lên nhưng đã chiếm khoảng 93.000 trường hợp cắt giảm.',
        ],
      },
      {
        heading: 'Một phần việc làm bị thay thế, nhưng phần lớn đang được biến đổi',
        paragraphs: [
          'Nếu chỉ nhìn vào số người mất việc, bức tranh về AI sẽ dễ trở nên cực đoan. Các nghiên cứu quốc tế cho thấy tác động phổ biến hơn có thể là AI thay đổi nhiệm vụ bên trong một công việc, thay vì xóa bỏ hoàn toàn nghề nghiệp đó.',
          'Nghiên cứu của Tổ chức Lao động Quốc tế (ILO) năm 2025 cho thấy khoảng 1/4 lao động trên toàn cầu đang làm việc trong những nghề có mức độ tiếp xúc nhất định với GenAI. Tuy nhiên, ILO nhận định khả năng phổ biến hơn là công việc bị biến đổi, bởi phần lớn nghề nghiệp vẫn bao gồm những nhiệm vụ cần con người thực hiện.',
          'Nhóm lao động văn phòng, hành chính và những công việc có nhiều nhiệm vụ số hóa tiếp tục có mức độ tiếp xúc cao nhất với GenAI. Đồng thời, khả năng tạo văn bản, hình ảnh, âm thanh và video ngày càng tốt của các mô hình AI cũng mở rộng phạm vi tác động sang nhiều nghề chuyên môn khác. Nói cách khác, một nhân viên có thể không bị thay thế hoàn toàn bởi AI, nhưng những nhiệm vụ trước đây chiếm phần lớn thời gian làm việc có thể được AI thực hiện trong vài phút.',
        ],
      },
      {
        heading: 'Thị trường lao động đồng thời tạo ra một lớp việc làm mới',
        paragraphs: [
          'Theo dữ liệu LinkedIn được WEF dẫn lại, nền kinh tế toàn cầu đã xuất hiện khoảng 1,3 triệu việc làm mới liên quan đến AI trong hai năm, bao gồm AI Engineer, Forward-Deployed Engineer và Data Annotator. AI Engineer cũng nằm trong nhóm nghề phát triển nhanh trên LinkedIn trong ba năm gần đây.',
          'IMF cũng nhận định AI đang tạo ra những kỹ năng, nhiệm vụ và nghề nghiệp mới song song với quá trình tự động hóa. Phân tích hàng triệu tin tuyển dụng trực tuyến cho thấy khoảng 1/10 tin tuyển dụng tại các nền kinh tế phát triển và 1/20 tin tuyển dụng tại các nền kinh tế mới nổi hiện yêu cầu ít nhất một kỹ năng mới.',
          'Điều này tạo ra một nghịch lý: doanh nghiệp có thể giảm nhu cầu đối với một số vị trí nhưng đồng thời lại thiếu người có năng lực AI, dữ liệu, tự động hóa và khả năng triển khai công nghệ vào thực tế.',
        ],
      },
      {
        heading: 'Cuộc cạnh tranh mới nằm ở kỹ năng',
        paragraphs: [
          'Khi AI ngày càng có khả năng xử lý những nhiệm vụ trước đây do con người đảm nhiệm, lợi thế trên thị trường lao động đang chuyển từ "biết làm một công việc" sang "biết sử dụng công nghệ để làm công việc đó tốt hơn".',
          'WEF dự báo gần 40% kỹ năng cần thiết trong công việc sẽ thay đổi vào năm 2030. Khoảng 63% doanh nghiệp được khảo sát coi thiếu hụt kỹ năng là rào cản lớn đối với quá trình chuyển đổi. Đáng chú ý, 77% doanh nghiệp dự kiến ưu tiên đào tạo và nâng cấp kỹ năng cho nhân viên, trong khi 41% cho biết có thể giảm nhân sự khi AI tự động hóa một số nhiệm vụ.',
          'Những kỹ năng công nghệ như AI, dữ liệu lớn và an ninh mạng được dự báo tăng nhanh về nhu cầu. Song song với đó, các kỹ năng con người như tư duy phân tích, sáng tạo, khả năng thích nghi, lãnh đạo và hợp tác vẫn giữ vai trò quan trọng.',
        ],
      },
      {
        heading: 'Thị trường lao động đang chuyển từ "AI thay người" sang "người làm việc cùng AI"',
        paragraphs: [
          'Những dữ liệu hiện nay cho thấy chưa có cơ sở để kết luận AI sẽ khiến thị trường lao động toàn cầu mất việc làm trên diện rộng trong thời gian ngắn. Thực tế đang diễn ra phức tạp hơn: một số công việc bị thu hẹp, nhiều công việc thay đổi nhiệm vụ, trong khi những nghề mới liên quan đến AI tiếp tục xuất hiện.',
          'WEF dự báo đến năm 2030, tỷ lệ công việc được thực hiện chủ yếu bởi con người, công nghệ và sự kết hợp giữa người - máy sẽ tiến tới trạng thái gần cân bằng hơn.',
          'Vì vậy, thách thức lớn nhất của thị trường lao động không chỉ là AI có thay thế con người hay không, mà là người lao động có kịp thích nghi với tốc độ thay đổi của công nghệ hay không. Trong cuộc chuyển dịch này, AI literacy, dữ liệu, tư duy công nghệ và khả năng làm việc cùng AI đang dần trở thành những năng lực nền tảng.',
        ],
      },
    ],
  },
  {
    slug: 'hoc-ai-khong-dung-o-viec-dung-cong-cu',
    title: 'Học AI: Không dừng ở việc dùng công cụ',
    excerpt:
      'Thành thạo chatbot và viết prompt mới chỉ là bước đầu. Học sinh cần kiến thức nền tảng để hiểu AI hoạt động thế nào, đánh giá kết quả và tạo ứng dụng với công nghệ này.',
    date: '2026-10-03',
    category: 'Giáo dục',
    coverImage: '/images/news/42.png',
    sections: [
      {
        paragraphs: [
          'Khi AI ngày càng xuất hiện trong lớp học, một câu hỏi mới được đặt ra: liệu hướng dẫn học sinh sử dụng chatbot và viết prompt có thực sự là giáo dục AI? Một số chuyên gia cho rằng, việc thành thạo công cụ chỉ là bước đầu; học sinh cần được trang bị kiến thức nền tảng để hiểu AI hoạt động như thế nào, đánh giá kết quả và chủ động tạo ra các ứng dụng với công nghệ này.',
        ],
      },
      {
        heading: 'Không phải cứ biết dùng ChatGPT là biết AI',
        paragraphs: [
          'Trong khi ngày càng nhiều trường học đưa các công cụ AI tạo sinh vào hoạt động học tập, cách tiếp cận AI trong giáo dục đang đứng trước một bài toán mới: dạy học sinh sử dụng AI hay dạy các em hiểu AI?',
          'Một bài viết trên The Washington Post với tiêu đề "Schools are teaching AI — and making a massive mistake" chỉ ra khoảng cách giữa hai khái niệm này. Theo các tác giả Jenny Anderson và Rebecca Winthrop, nhiều chương trình giáo dục đang đi theo hướng "tools-first", tập trung vào việc hướng dẫn học sinh viết prompt, sử dụng chatbot hoặc kiểm tra thông tin do AI tạo ra.',
          'Những kỹ năng này có giá trị thực tiễn, nhưng theo lập luận của bài viết, chưa đủ để hình thành AI literacy – năng lực hiểu và sử dụng AI một cách toàn diện. Một học sinh có thể biết cách đặt câu hỏi cho chatbot để tạo ra một bài viết, hình ảnh hay đoạn mã. Tuy nhiên, điều đó không đồng nghĩa với việc em hiểu dữ liệu được sử dụng như thế nào, mô hình AI học ra sao, vì sao AI có thể tạo ra thông tin sai hoặc bias có thể xuất hiện ở đâu trong quá trình xử lý.',
        ],
      },
      {
        heading: 'Từ sử dụng công cụ đến hiểu công nghệ',
        paragraphs: [
          'Giáo dục AI vì vậy đang dần được mở rộng khỏi phạm vi hướng dẫn sử dụng các sản phẩm AI. Theo cách tiếp cận được đề cập trong bài viết, học sinh cần được tiếp cận những kiến thức nền tảng như dữ liệu, thuật toán, machine learning, bias, giới hạn của mô hình và tác động xã hội của AI.',
          'Đây cũng là hướng tiếp cận được nhiều tổ chức giáo dục quốc tế thúc đẩy. Khung AI literacy dành cho giáo dục phổ thông của OECD và Ủy ban châu Âu nhấn mạnh rằng người học không chỉ cần khả năng sử dụng AI, mà còn phải có khả năng hiểu, đánh giá và sử dụng AI một cách có trách nhiệm.',
          'Sự khác biệt nằm ở chỗ: nếu chỉ học cách sử dụng một công cụ, kiến thức của học sinh có thể nhanh chóng trở nên lỗi thời khi công nghệ thay đổi. Ngược lại, hiểu những nguyên lý phía sau AI giúp người học thích nghi với nhiều công cụ và mô hình khác nhau.',
        ],
      },
      {
        heading: 'Một mô hình trường học không bắt đầu từ chatbot',
        paragraphs: [
          'The Washington Post dẫn trường Seckinger High School tại Georgia, Mỹ, như một ví dụ về cách tiếp cận khác. Thay vì dành trọng tâm cho việc hướng dẫn học sinh sử dụng chatbot, trường đưa các kiến thức về dữ liệu, thuật toán và machine learning vào quá trình học tập. Những kiến thức này sau đó được kết nối với các môn học khác như Toán, Khoa học xã hội và Tiếng Anh.',
          'Cách tiếp cận này cho thấy giáo dục AI có thể được xây dựng theo hướng từ nền tảng đến ứng dụng: học sinh trước hết hiểu công nghệ, sau đó sử dụng công nghệ để giải quyết vấn đề và tạo ra sản phẩm. Khi đó, AI không còn chỉ là một công cụ hỗ trợ làm bài, mà trở thành một lĩnh vực kiến thức có thể được khám phá, phân tích và sáng tạo.',
        ],
      },
      {
        heading: '"AI literacy" trở thành năng lực mới',
        paragraphs: [
          'Sự khác biệt giữa sử dụng AI và học AI ngày càng trở nên quan trọng khi AI bắt đầu tác động trực tiếp đến thị trường lao động. Những công việc mới liên quan đến AI, dữ liệu và tự động hóa đang xuất hiện, trong khi nhiều công việc hiện hữu cũng thay đổi nhiệm vụ do AI đảm nhận một phần công việc.',
          'Với giáo dục phổ thông, điều đó đặt ra một yêu cầu mới: AI literacy không nên được hiểu đơn giản là khả năng sử dụng ChatGPT hay viết một prompt tốt. Đó là năng lực giúp học sinh hiểu AI, đặt câu hỏi với AI, đánh giá đầu ra của AI và từng bước sử dụng công nghệ để giải quyết những vấn đề thực tế.',
          'Trong bối cảnh AI tiếp tục phát triển với tốc độ nhanh, khoảng cách giữa một người "biết dùng AI" và một người "hiểu AI" có thể trở thành một trong những khác biệt quan trọng về năng lực trong tương lai.',
        ],
      },
    ],
  },
  {
    slug: 'giao-duc-ai-pho-thong-dung-bien-12-tiet-thanh-hoc-prompt',
    title: 'Giáo dục AI phổ thông: Đừng biến 12 tiết thành "học cách viết prompt"',
    excerpt:
      'Từ năm học 2026–2027, mỗi học sinh phổ thông có 12 tiết AI mỗi năm. Theo ThS Trần Triệu Quân, những tiết này cần dẫn từ nền tảng đến chuyên sâu, không phải giờ học viết prompt.',
    date: '2026-10-14',
    category: 'Giáo dục',
    coverImage: '/images/news/43.webp',
    sections: [
      {
        paragraphs: [
          'Từ năm học 2026–2027, mỗi học sinh phổ thông sẽ có 12 tiết học trí tuệ nhân tạo (AI) mỗi năm. Theo ThS Trần Triệu Quân, những tiết học này không nên trở thành giờ học viết prompt (câu lệnh), mà cần dẫn dắt học sinh đi từ hiểu biết nền tảng đến nội dung chuyên sâu.',
        ],
      },
      {
        heading: 'Khung nội dung mới và vấn đề cách dạy',
        paragraphs: [
          'Ngày 18/8/2026, Bộ GD&ĐT ban hành Quyết định số 2422/QĐ-BGDĐT về Khung nội dung giáo dục trí tuệ nhân tạo cho học sinh phổ thông. Theo đó, phần cốt lõi được tổ chức thành chuyên đề bắt buộc với thời lượng 12 tiết mỗi lớp mỗi năm học. Nhà trường được chủ động bổ sung nội dung mở rộng, còn nội dung AI không có bài kiểm tra hay đầu điểm riêng.',
          'Trong bối cảnh đó, ông Quân lưu ý cần tránh biến môn học thành giờ hướng dẫn sử dụng phần mềm. Thay vì dành 12 tiết để dạy cách viết prompt, chương trình nên giúp học sinh hiểu nền tảng của AI trước, rồi mới đi dần đến những nội dung chuyên sâu.',
        ],
      },
      {
        heading: 'Lộ trình theo từng cấp học',
        paragraphs: [
          'Ông Quân đề xuất triển khai theo từng cấp. Bậc tiểu học ưu tiên trải nghiệm. Lên THCS, học sinh chuyển sang tìm hiểu nguyên lý và sử dụng công cụ. Đến THPT, các em hướng tới thiết kế và cải tiến giải pháp. Cách phân chia này khá tương đồng với yêu cầu theo cấp học trong khung nội dung của Bộ.',
        ],
      },
      {
        heading: 'Giáo viên là khâu then chốt',
        paragraphs: [
          'Theo ông, thách thức lớn nhất nằm ở khâu tổ chức dạy học chứ không phải hạ tầng công nghệ. Do đó, đầu tư đào tạo giáo viên cần được xem trọng không kém đầu tư trang thiết bị.',
          'Thực tế tại một số địa phương cho thấy áp lực này. Theo Giáo dục Việt Nam ngày 01/9, một trường vùng cao chỉ có một giáo viên Tin học phụ trách 12 lớp, khiến lãnh đạo nhà trường lo ngại khó bố trí đủ số tiết theo yêu cầu. Bài báo cũng ghi nhận trường chỉ có một phòng máy với 20 máy, cho thấy ở những nơi như vậy, hạ tầng vẫn là bài toán chưa dễ giải.',
        ],
      },
      {
        heading: 'Chuyên đề kết hợp liên môn',
        paragraphs: [
          'Bên cạnh 12 tiết chuyên đề bắt buộc, ông Quân cho rằng các môn Ngữ văn, Ngoại ngữ, Khoa học và Tin học có thể lồng ghép AI phù hợp với bối cảnh riêng của từng môn.',
        ],
      },
      {
        heading: 'Đạo đức xuyên suốt, đánh giá theo quá trình',
        paragraphs: [
          'Đạo đức AI, theo ông, cần được đưa vào xuyên suốt chương trình. Về đánh giá, thay vì ngăn cấm học sinh sử dụng AI, giáo viên nên theo dõi cả quá trình thực hiện bài làm, kết hợp nhật ký, thuyết trình hoặc vấn đáp.',
          'Từ góc nhìn đó, giáo dục AI ở bậc phổ thông không chỉ nhằm giúp học sinh thành thạo một công cụ, mà để các em hiểu AI vận hành ra sao và biết sử dụng công nghệ này một cách có trách nhiệm.',
        ],
      },
    ],
  },
  {
    slug: 'con-khat-nhan-luc-ai-toan-cau',
    title: 'Cơn khát nhân lực AI toàn cầu: Doanh nghiệp vẫn đỏ mắt tìm người',
    excerpt:
      'Nhiều doanh nghiệp Việt sẵn sàng trả đãi ngộ cao cho người ứng dụng AI hiệu quả, nhưng tuyển nhân sự chuyên sâu vẫn kéo dài nhiều tháng. ManpowerGroup: 83% doanh nghiệp sẵn sàng chi trả cao.',
    date: '2026-10-13',
    category: 'Thị trường',
    coverImage: '/images/news/44.webp',
    sections: [
      {
        paragraphs: [
          'Nhiều doanh nghiệp Việt sẵn sàng trả đãi ngộ cao cho người ứng dụng AI hiệu quả, nhưng việc tuyển được nhân sự chuyên sâu vẫn kéo dài nhiều tháng. Theo ManpowerGroup quý III/2026, 83% doanh nghiệp sẵn sàng chi trả cao cho nhóm lao động này.',
        ],
      },
      {
        heading: 'Hiệu quả kinh doanh kéo theo nhu cầu nhân lực',
        paragraphs: [
          'Theo khảo sát của AWS được bài báo dẫn lại, 64% doanh nghiệp ứng dụng AI ghi nhận doanh thu tăng, với mức tăng bình quân khoảng 15%. Có 72% doanh nghiệp thấy năng suất lao động cải thiện rõ rệt, và 78% tổ chức tin AI sẽ tiếp tục là động lực tăng trưởng chính. Tại Việt Nam, báo cáo của ManpowerGroup quý III/2026 cho thấy 70–75% doanh nghiệp cho rằng công cụ AI và việc đào tạo kỹ năng đã giúp tối ưu năng suất trong năm qua.',
          'Về tuyển dụng, 63% doanh nghiệp Việt đánh giá cao ứng viên biết dùng AI khi tìm việc, song vẫn kết hợp đánh giá hồ sơ trực tiếp. Có 83% doanh nghiệp sẵn sàng trả đãi ngộ cao cho người ứng dụng AI hiệu quả và có trách nhiệm; riêng khu vực phía Nam, tỷ lệ này là 88%.',
        ],
      },
      {
        heading: 'Lương cao vẫn khó tìm người',
        paragraphs: [
          'Mức đãi ngộ hấp dẫn chưa đủ để rút ngắn thời gian tuyển dụng. Giám đốc nhân sự của một doanh nghiệp công nghệ quy mô vừa tại Hà Nội (bài không nêu tên) cho biết công ty đưa ra mức lương 45–50 triệu đồng mỗi tháng, trả đủ lương thử việc và cấp sẵn tài khoản dịch vụ AI trả phí để tuyển kỹ sư cho các dự án từ Mỹ và Nhật Bản. Tuy nhiên, yêu cầu trên 3 năm kinh nghiệm, tiếng Anh tốt và từng làm dự án thực tế khiến nhiều vị trí phải chờ nhiều tháng.',
          'Tại Misa, ông Bùi Thanh Minh, Phó Tổng Giám đốc Thường trực kiêm Giám đốc Đổi mới sáng tạo, cho biết công ty có đội ngũ sản phẩm hơn 1.000 người và đang xây dựng mô hình ngôn ngữ lớn "Make in Vietnam". Dù vậy, do thiếu nhân lực chuyên sâu, doanh nghiệp vẫn phải sắp xếp lại thứ tự ưu tiên trong kế hoạch chuyển sang mô hình "AI First".',
          'Bosch Việt Nam có hơn 4.000 kỹ sư tham gia các dự án toàn cầu, ứng dụng AI vào kiểm soát chất lượng và vận hành nhà máy tại Đồng Nai. Bà Trần Lê Ngọc Đoan, Giám đốc Nhân sự Bosch Global Software Technologies Việt Nam, cho biết doanh nghiệp cần người giỏi học máy hoặc khoa học dữ liệu và hiểu nghiệp vụ. Dù đã tuyển hàng trăm vị trí, Bosch vẫn thiếu người và phải tự đào tạo nội bộ.',
          'Từ góc nhìn của đơn vị tuyển dụng, bà Võ Thị Bích Thủy, Giám đốc Vận hành Manpower Việt Nam, nhận định kỹ sư AI hiện là nhóm được săn đón nhiều nhất, với nhu cầu đang mở rộng sang AI tạo sinh, mô hình ngôn ngữ lớn và bảo mật.',
        ],
      },
      {
        heading: 'Mặt bằng lương nhảy vọt',
        paragraphs: [
          'Theo dữ liệu từ ITviec, TopCV và TopDev được bài báo dẫn, kỹ sư AI có 2–4 năm kinh nghiệm nhận 30–60 triệu đồng mỗi tháng, so với 20–35 triệu đồng của kỹ sư công nghệ thông thường. Quản lý mảng AI nhận từ 70–120 triệu đồng trở lên, tùy mức độ chuyên sâu. Nhìn chung, nhân sự AI được trả cao hơn khoảng 20–25% so với đồng nghiệp cùng cấp bậc ở các mảng công nghệ khác, và một số chuyên môn hiếm có thể cao gấp đôi.',
          'Ở cấp cao hơn, theo JT1 và Vietnam IT Salary Guide 2026, kỹ sư AI và học máy có 7–10 năm kinh nghiệm tại TP.HCM nhận khoảng 4.500 USD mỗi tháng, tương đương khoảng 118 triệu đồng. Theo Manpower Việt Nam, giám đốc AI tại doanh nghiệp lớn có thu nhập 15.000–25.000 USD mỗi tháng, tương đương khoảng 390–650 triệu đồng, chưa tính thưởng, bảo hiểm và cổ tức. Ở đầu vào, một công ty giới thiệu việc làm (bài không nêu tên) cho biết sinh viên mới tốt nghiệp ngành AI và công nghệ nhận khoảng 20 triệu đồng mỗi tháng.',
        ],
      },
      {
        heading: 'Thiếu hụt còn kéo dài',
        paragraphs: [
          'Theo Bosch, tình trạng thiếu nhân lực AI sẽ tiếp tục gia tăng trong một đến hai năm tới. Theo số liệu khu vực châu Á – Thái Bình Dương và Trung Đông (APME) được bài báo dẫn lại, 95% tổ chức đang áp dụng đồng thời nhiều giải pháp: 30% đào tạo nội bộ, 22% tìm nhân tài mới, 22% tăng lương thưởng để giữ người, 21% linh hoạt về thời gian làm việc, 20% linh hoạt về địa điểm và 17% dùng tự động hóa hoặc AI để giảm thiếu hụt nhân sự.',
        ],
      },
    ],
  },
  {
    slug: 'biet-dung-cong-cu-ai-chua-du',
    title: 'Biết dùng công cụ AI chưa đủ: Nhà tuyển dụng cần thấy kết quả',
    excerpt:
      'Hơn 52% sinh viên tốt nghiệp Việt Nam tự tin sẵn sàng làm việc cùng AI, nhưng chỉ 15% được nhà tuyển dụng đánh giá xuất sắc — thấp nhất trong sáu thị trường theo báo cáo Pearson và AWS.',
    date: '2026-10-12',
    category: 'Thị trường',
    coverImage: '/images/news/45.webp',
    sections: [
      {
        paragraphs: [
          'Hơn 52% sinh viên tốt nghiệp Việt Nam tham gia khảo sát tự tin sẵn sàng làm việc cùng AI, nhưng tỷ lệ được nhà tuyển dụng đánh giá xuất sắc chỉ ở mức 15%, thấp nhất trong sáu thị trường của báo cáo Pearson và AWS. Theo ông Eklavya Bhave, khoảng cách ấy bắt nguồn từ thước đo: doanh nghiệp quan tâm đến kết quả sinh viên tạo ra, chứ không phải mức độ thành thạo công cụ.',
        ],
      },
      {
        heading: 'Thước đo của nhà tuyển dụng',
        paragraphs: [
          'Theo ông Eklavya Bhave, Giám đốc mảng giáo dục đại học khu vực châu Á – Thái Bình Dương của Pearson, tình trạng sinh viên vững lý thuyết về AI nhưng lúng túng khi áp dụng vào công việc không phải đặc thù của Việt Nam mà là thực trạng chung trên toàn cầu. Ông cho rằng nhà tuyển dụng không xem trọng việc sinh viên hiểu lý thuyết sâu đến đâu, hay sử dụng công cụ AI thường xuyên thế nào. Điều họ cần là khả năng đưa công cụ vào xử lý vấn đề thực tế, được kiểm chứng bằng kết quả, năng suất và kỹ năng giải quyết vấn đề. Theo ông, đây chính là điểm hai bên hiểu khái niệm "năng lực" khác nhau.',
          'Nhận định của đơn vị khảo sát đi cùng hướng. Nhà trường chủ yếu hướng dẫn sinh viên thao tác trên những công cụ AI sẵn có, trong khi nhà tuyển dụng kỳ vọng ở mức vận dụng nâng cao, nơi kỹ năng công nghệ phải gắn với tư duy sáng tạo, tư duy phản biện, phân tích dữ liệu, cùng khả năng giao tiếp và hợp tác để giải quyết bài toán kinh doanh thực tế.',
        ],
      },
      {
        heading: 'Hai bảng điểm trái chiều',
        paragraphs: [
          'Báo cáo được công bố ngày 6/10, khảo sát sáu thị trường gồm Việt Nam, Saudi Arabia, Malaysia, Brazil, Mỹ và Anh.',
          'Ở bảng điểm của người học, sinh viên Việt Nam dẫn đầu: hơn 52% tự chấm mức sẵn sàng làm việc trong môi trường tích hợp AI từ 8 đến 10 trên thang 10. Saudi Arabia (43%), Malaysia (33%), Brazil (29%), Mỹ (20%) và Anh (14%) lần lượt theo sau.',
          'Ở bảng điểm của nhà tuyển dụng, thứ hạng đảo ngược. Saudi Arabia đứng đầu với 44% sinh viên tốt nghiệp được đánh giá xuất sắc khi ứng dụng AI vào công việc. Brazil, Malaysia, Anh và Mỹ nằm trong khoảng 21–27%. Việt Nam xếp cuối với 15%, và mọi chỉ số đánh giá đều thấp hơn mức trung bình chung của các thị trường.',
        ],
      },
      {
        heading: 'Nhà trường đã vào cuộc',
        paragraphs: [
          'Những con số này xuất hiện trong bối cảnh nhiều trường đại học đang đầu tư vào AI. Trong 50 lãnh đạo và giảng viên đại học Việt Nam tham gia khảo sát, 96% cho biết đơn vị đã đầu tư, và 84% thường xuyên làm việc với doanh nghiệp để nắm bắt nhu cầu thị trường. Phía doanh nghiệp có hơn 50 đơn vị và nhà tuyển dụng tham gia.',
        ],
      },
    ],
  },
  {
    slug: 'nebius-nvidia-global-ai-hackathon-2026',
    title: 'Nebius và NVIDIA mở cuộc thi AI toàn cầu, tổng giải thưởng hơn 50.000 USD',
    excerpt:
      'Nebius x NVIDIA Global AI Hackathon 2026 mở cho lập trình viên và startup toàn cầu. Hạn nộp bài 30/10; dự án phải chạy trên hạ tầng Nebius và dùng mô hình mã nguồn mở của NVIDIA.',
    date: '2026-10-11',
    category: 'Công nghệ',
    coverImage: '/images/news/46.webp',
    sections: [
      {
        paragraphs: [
          'Cuộc thi trực tuyến dành cho lập trình viên, nhóm khởi nghiệp và tổ chức trên thế giới. Hạn nộp bài là 30/10. Dự án phải chạy trên hạ tầng Nebius và dùng mô hình mã nguồn mở của NVIDIA.',
          'Nebius, công ty hạ tầng điện toán đám mây AI có trụ sở tại Hà Lan, vừa phối hợp với NVIDIA tổ chức Nebius x NVIDIA Global AI Hackathon 2026. Cuộc thi dành cho những ai muốn biến ý tưởng AI thành sản phẩm chạy được. Thí sinh đăng ký và nộp bài miễn phí trên nền tảng Devpost đến hết ngày 30/10/2026.',
        ],
      },
      {
        heading: 'Bốn hạng mục, một điều kiện kỹ thuật chung',
        paragraphs: [
          'Mọi dự án dự thi phải được xây dựng và vận hành trên Nebius Token Factory hoặc Nebius AI Cloud. Bài dự thi cũng phải dùng ít nhất một mô hình mã nguồn mở của NVIDIA, chẳng hạn dòng Nemotron.',
          'Thí sinh chọn một trong bốn hạng mục: Coding và Agentic Engineering (lập trình và kỹ thuật tác tử AI), Best Apps and Agents (ứng dụng và tác tử tốt nhất), Personal AI (AI cá nhân) và Physical AI (AI vật lý, gắn với robot và thiết bị).',
        ],
      },
      {
        heading: 'Hồ sơ nộp bài',
        paragraphs: [
          'Mỗi bài dự thi cần có dự án đang hoạt động, bản mô tả chi tiết và đường dẫn demo. Riêng hạng mục Physical AI không bắt buộc có demo trực tuyến. Thí sinh cũng phải nộp video giới thiệu công khai trên YouTube, dài dưới ba phút. Mã nguồn phải để công khai kèm giấy phép mã nguồn mở (Apache 2.0, MIT hoặc MPL 2.0) và tệp hướng dẫn README. Ngoài ra, thí sinh cần gửi phản hồi về các công cụ của Nebius và NVIDIA. Nếu dự án đã có từ trước, thí sinh phải giải trình những phần được cập nhật trong thời gian thi.',
        ],
      },
      {
        heading: 'Chấm điểm theo bốn tiêu chí',
        paragraphs: [
          'Ban giám khảo gồm kỹ sư của NVIDIA và Nebius, cùng đại diện Tavily. Các bài được sàng lọc theo yêu cầu hồ sơ trước. Sau đó mỗi bài được chấm theo bốn tiêu chí có trọng số ngang nhau: mức độ triển khai kỹ thuật, thiết kế, tác động tiềm năng và chất lượng ý tưởng.',
          'Theo trang tổng hợp StartupGrantsIndia, vòng chấm diễn ra từ 1 đến 15/12/2026. Kết quả dự kiến được công bố vào khoảng 11/1/2027.',
        ],
      },
      {
        heading: 'Hơn 50.000 USD tiền thưởng',
        paragraphs: [
          'Cũng theo trang này, giải Nhất trị giá 20.000 USD, giải Nhì 10.000 USD và giải Ba 6.000 USD. Giải "Sử dụng Tavily hiệu quả nhất" có giá trị 3.000 USD. Giải "Phản hồi giá trị nhất" là 100 USD. Các giải thành phố mỗi giải 500 USD, không áp dụng tại Ấn Độ. Bốn dự án thắng ở bốn hạng mục còn nhận thêm thiết bị NVIDIA Jetson Orin Nano. Thí sinh cũng có thể tham gia chương trình Nebius Builder Program để nhận tín dụng sử dụng dịch vụ của Nebius, Tavily và Nebius Academy.',
        ],
      },
      {
        heading: 'Ai được dự thi?',
        paragraphs: [
          'Cuộc thi mở cho cá nhân đủ tuổi thành niên theo quy định tại nơi cư trú, cũng như các nhóm và tổ chức như doanh nghiệp, tổ chức phi lợi nhuận. Phần lớn quốc gia đều đủ điều kiện, trừ các vùng lãnh thổ bị cấm vận. Quy định về số thành viên mỗi nhóm chưa được nêu công khai.',
        ],
      },
      {
        heading: 'Sự kiện song hành tại Berlin',
        paragraphs: [
          'Bên cạnh vòng thi trực tuyến, Nebius tổ chức Nebius Build Week Hackathon cùng NVIDIA vào ngày 18/10/2026 tại Delta Campus và CODE University (Berlin, Đức). Sự kiện diễn ra ngay trước thềm GTC Berlin, quy mô khoảng 250 người và xét duyệt người tham dự.',
          'Chương trình gồm tập huấn kỹ thuật, làm việc cùng cố vấn, nộp bài lúc 17h30 và phần trình diễn của các đội chung kết vào buổi tối. Trang của Nebius chưa nêu giá trị giải thưởng của sự kiện này.',
        ],
      },
    ],
  },
  {
    slug: 'tu-bac-kinh-den-ha-noi-ai-thanh-mon-hoc',
    title: 'Từ Bắc Kinh đến Hà Nội: AI thành môn học',
    excerpt:
      'Từ Trung Quốc, UAE đến Ấn Độ, nhiều quốc gia đã đưa AI vào trường học như nội dung bắt buộc. Khoảng cách giữa chính sách và thực tế lớp học mới quyết định thành bại — Việt Nam bắt đầu triển khai từ năm học 2026–2027.',
    date: '2026-10-19',
    category: 'Giáo dục',
    coverImage: '/images/news/48.webp',
    sections: [
      {
        paragraphs: [
          'Từ Trung Quốc, UAE đến Ấn Độ, nhiều quốc gia đã đưa AI vào trường học như một nội dung bắt buộc. Tuy nhiên, các phân tích gần đây cho thấy khoảng cách giữa chính sách trên giấy và thực tế lớp học mới là yếu tố quyết định thành bại. Việt Nam cũng bước vào giai đoạn triển khai từ năm học 2026-2027.',
        ],
      },
      {
        heading: 'Nhiều quốc gia đã đi trước',
        paragraphs: [
          'Theo hãng tin nhà nước WAM của UAE, nước này đưa AI trở thành môn học chính thức tại tất cả trường công lập, từ mầm non đến lớp 12, bắt đầu từ năm học 2025-2026. Analytics Insight (11/7/2026) mô tả đây là chương trình bắt buộc toàn quốc đầu tiên trên thế giới ở bậc K-12.',
          'Tại Trung Quốc, các báo cáo cho biết trường tiểu học và trung học phải dành tối thiểu 8 giờ mỗi năm cho giáo dục AI, có thể dạy riêng hoặc lồng ghép vào môn như khoa học, tin học.',
          'Ấn Độ dự kiến đưa AI và tư duy tính toán thành nội dung bắt buộc từ lớp 3 trong năm 2026-27. Theo Analytics Insight, thách thức lớn nhất là đào tạo khoảng 10 triệu giáo viên.',
        ],
      },
      {
        heading: 'Bài học từ Hàn Quốc',
        paragraphs: [
          'Theo bài phân tích, Hàn Quốc từng lên kế hoạch dùng sách giáo khoa AI bắt buộc từ năm 2025, nhưng mức áp dụng thấp và công đoàn giáo viên cho rằng tiến độ vượt quá khả năng chuẩn bị. Quốc hội sau đó bãi bỏ tư cách chính thức của loại sách này. Seoul sau đó công bố kế hoạch 960 triệu USD để xây dựng các trung tâm nhân tài AI đến năm 2030.',
          'Bài học được rút ra là một chính sách mạnh mẽ vẫn có thể thất bại nếu thiếu đội ngũ giáo viên được đào tạo tương xứng.',
        ],
      },
      {
        heading: 'Giáo dục AI không đồng nghĩa với cho trẻ dùng chatbot thoải mái',
        paragraphs: [
          'Song song với việc đưa AI vào lớp học, giới chuyên gia và tổ chức bảo vệ trẻ em ngày càng lên tiếng về chatbot. Theo khảo sát công bố nhân Ngày Internet An toàn 2026 tại Anh, 81% trẻ từ 11 đến 16 tuổi dùng chatbot AI, và gần một phần ba coi chúng như bạn bè. Common Sense Media khuyến nghị trẻ không nên dùng chatbot AI để hỗ trợ cảm xúc hay làm bạn đồng hành.',
          'Tại Việt Nam, GS.TS Lê Anh Vinh, Viện trưởng Viện Chiến lược và Chính sách giáo dục, cho rằng câu hỏi hiện nay không còn là có nên cấm AI hay không, mà là sử dụng AI như thế nào. Ông khuyến cáo trẻ em không nên tiếp cận rộng rãi với chatbot đa năng không thiết kế riêng cho giáo dục.',
        ],
      },
      {
        heading: 'Việt Nam đã bước vào giai đoạn triển khai',
        paragraphs: [
          'Ngày 18/8/2026, Bộ GD&ĐT ban hành Quyết định 2422/QĐ-BGDĐT về khung nội dung giáo dục AI cho học sinh phổ thông, kèm Công văn 5588 hướng dẫn triển khai. Từ năm học 2026-2027, nội dung này được triển khai đại trà với 12 tiết mỗi lớp mỗi năm, thông qua chuyên đề, lồng ghép vào môn học hoặc hoạt động ngoại khóa.',
          'Khung nội dung gồm bốn mạch: tư duy lấy con người làm trung tâm, đạo đức AI, kỹ thuật và ứng dụng AI, thiết kế hệ thống AI. Bộ cũng lưu ý các trường không được yêu cầu học sinh dùng tài khoản cá nhân hoặc công cụ AI chưa được rà soát. Hà Nội cho biết 100% học sinh phổ thông trên địa bàn sẽ được tiếp cận nội dung cốt lõi về AI từ năm học này.',
        ],
      },
      {
        heading: 'Điều gì quyết định thành công?',
        paragraphs: [
          'Kinh nghiệm quốc tế cho thấy yếu tố then chốt không nằm ở quy mô của thông báo, mà ở việc đào tạo giáo viên, chọn công cụ phù hợp lứa tuổi và có hướng dẫn rõ ràng cho học sinh, phụ huynh. Với Việt Nam, 12 tiết mỗi năm là mức nền tảng chung; việc học sâu hơn sẽ phụ thuộc vào điều kiện của từng trường và từng gia đình.',
        ],
      },
    ],
  },
  {
    slug: 'ai-co-dang-khep-cua-viec-lam-dau-vao',
    title: 'AI có đang khép cửa việc làm đầu vào trên toàn cầu?',
    excerpt:
      'Dữ liệu 2026 cho thấy kỹ năng AI được trả giá cao hơn, trong khi tác động lên người mới ra trường vẫn còn nhiều tranh luận — chưa thể kết luận AI đã lấy mất việc đầu vào.',
    date: '2026-10-18',
    category: 'Thị trường',
    coverImage: '/images/news/47.webp',
    sections: [
      {
        paragraphs: [
          'Trí tuệ nhân tạo đang thay đổi thị trường lao động toàn cầu, nhưng không theo cách đơn giản là "mất việc" hay "nhiều việc hơn". Dữ liệu cho thấy kỹ năng AI được trả giá cao hơn, trong khi tác động lên người mới ra trường vẫn còn nhiều tranh luận.',
          'Câu hỏi "AI có lấy mất việc làm không?" nghe quen, nhưng câu trả lời ngày càng khó gói trong một chữ "có" hay "không". Các nghiên cứu lớn trong năm 2026 cho thấy thị trường lao động đang dịch chuyển theo nhiều hướng cùng lúc.',
        ],
      },
      {
        heading: 'Một thế giới nhiều việc mới, nhiều việc cũ biến mất',
        paragraphs: [
          'Theo báo cáo Future of Jobs của Diễn đàn Kinh tế Thế giới (WEF), đến năm 2030 khoảng 22% số việc làm sẽ chịu biến động. Báo cáo dự báo khoảng 170 triệu việc làm mới được tạo ra, trong khi 92 triệu việc làm bị thay thế, tức tăng ròng khoảng 78 triệu. Các nhà tuyển dụng được WEF khảo sát cũng kỳ vọng 39% kỹ năng cốt lõi của người lao động sẽ thay đổi trong giai đoạn này.',
          'Nói cách khác, bức tranh chung không phải là thiếu việc, mà là việc đang thay đổi nhanh hơn kỹ năng của người làm.',
        ],
      },
      {
        heading: 'Kỹ năng AI được trả giá cao hơn',
        paragraphs: [
          'Báo cáo AI Jobs Barometer 2026 của PwC, phân tích hơn một tỷ tin tuyển dụng tại 27 quốc gia và vùng lãnh thổ, cho thấy những việc làm đòi hỏi kỹ năng AI cụ thể, như kỹ thuật prompt hay học máy, đang tăng nhanh gấp khoảng tám lần thị trường chung (69% so với 9%). Mức chênh lương trung bình dành cho người có kỹ năng AI đạt 62%, tăng từ 57% năm trước. Con số này khác nhau đáng kể giữa các ngành, nên đây là mức trung bình chứ không phải mức áp dụng cho mọi công việc.',
          'WEF cũng ghi nhận lương của các vị trí liên quan đến AI đã tăng khoảng 27% kể từ năm 2019.',
        ],
      },
      {
        heading: 'Người mới ra trường: bức tranh chưa thống nhất',
        paragraphs: [
          'Mối lo lớn nhất hiện nay là việc làm đầu vào. Tại Mỹ, theo Fed New York, tỷ lệ thất nghiệp của nhóm cử nhân 22–27 tuổi mới tốt nghiệp là 5,7% vào tháng 6, cao hơn mức 4,1% của toàn bộ người lao động. Một khảo sát của ZipRecruiter cho thấy 47% sinh viên mới tốt nghiệp tin rằng AI đã ảnh hưởng đến tuyển dụng trong ngành của họ.',
          'Dữ liệu nghiên cứu thì chưa đồng nhất. Nhóm nghiên cứu của Đại học Stanford, dựa trên dữ liệu bảng lương của hãng nhân sự ADP, thấy việc làm của nhóm 22–25 tuổi ở các nghề chịu tác động AI mạnh nhất thấp hơn 19% so với nhóm nghề ít chịu tác động. Khoảng cách này mở rộng từ 13% một năm trước. Theo các tác giả, nguyên nhân chủ yếu là tuyển dụng yếu đi chứ không phải sa thải hàng loạt.',
          'Trái lại, hai nhà nghiên cứu Robert Fairlie và Jane Wu thuộc viện CESifo phân tích dữ liệu khảo sát dân số của Mỹ và thấy tỷ lệ thất nghiệp của cử nhân 22–25 tuổi mùa hè 2026 là 7,3%, nằm trong khoảng của bốn năm trước. Họ không tìm thấy khác biệt đáng kể giữa nhóm nghề chịu tác động AI nhiều và ít, dù cũng cảnh báo còn quá sớm để kết luận. Hai nghiên cứu đo hai thứ khác nhau, một bên là mức việc làm theo nghề, một bên là tỷ lệ thất nghiệp, nên kết quả không nhất thiết mâu thuẫn.',
          'Một số nhà kinh tế còn đưa ra cách giải thích khác. Giáo sư David Deming của Đại học Harvard chỉ ra rằng việc tuyển người mới giảm bắt đầu từ khoảng sáu tháng trước khi ChatGPT ra mắt, và cho rằng làm việc từ xa mới là yếu tố chính, vì doanh nghiệp khó đào tạo nhân viên mới từ xa. Một phân tích của Fed New York cũng không thấy AI giải thích được mức tăng thất nghiệp ở nhóm trẻ. Thêm vào đó, nghiên cứu của Ramp và Revelio Labs trên hơn 21.000 doanh nghiệp Mỹ cho thấy ở các công ty đầu tư nhiều nhất cho AI, số nhân viên cấp đầu vào lại tăng 12% sau hai năm áp dụng.',
        ],
      },
      {
        heading: 'Chuẩn đầu vào đang nâng lên',
        paragraphs: [
          'Dù bức tranh việc làm chưa rõ, có một xu hướng khá nhất quán: yêu cầu đối với người mới đang cao hơn. Theo PwC, các vị trí đầu vào chịu tác động AI mạnh nay có khả năng đòi hỏi những kỹ năng thường gắn với cấp cao, như phán đoán, đạo đức và lãnh đạo, cao gấp bảy lần so với vị trí ít chịu tác động. Số vị trí đầu vào kiểu này tăng khoảng 35% từ năm 2019, trong khi vị trí tương đương không thích nghi giảm 10%. AI đang nhận phần việc lặp lại vốn là nơi người mới học nghề, nên kỳ vọng đặt lên họ đến sớm hơn.',
        ],
      },
      {
        heading: 'Điều này có ý nghĩa gì với học sinh và phụ huynh?',
        paragraphs: [
          'Dữ liệu chưa cho phép kết luận rằng AI đã lấy mất việc của người mới ra trường, nhưng cũng không cho phép yên tâm hoàn toàn. Điều tương đối rõ là kỹ năng AI đang được định giá cao, và kỹ năng của con người như phán đoán, sáng tạo, trách nhiệm vẫn là phần AI khó thay thế. Với học sinh hôm nay, câu hỏi hữu ích không phải là "nghề nào sẽ biến mất", mà là "mình hiểu công cụ này đến đâu và đủ vững để làm chủ nó hay chưa".',
          'Các nhà kinh tế được hỏi đều đồng ý một điều: thay đổi đang diễn ra, và sẽ không êm. Điều đó càng khiến việc hiểu AI từ sớm trở nên đáng giá, cả khi bạn không trở thành kỹ sư AI.',
        ],
      },
    ],
  },
  {
    slug: 'tu-nguoi-dung-den-nguoi-hieu-ai',
    title: 'Từ người dùng đến người hiểu AI: Khoảng cách ở đâu?',
    excerpt:
      'Biết thao tác chatbot không đồng nghĩa với hiểu AI. Ranh giới giữa "dùng AI" và "học AI" quyết định học sinh có làm chủ được công nghệ hay không.',
    date: '2026-10-17',
    category: 'Giáo dục',
    coverImage: '/images/news/50.webp',
    sections: [
      {
        paragraphs: [
          'Ai cũng có thể mở một chatbot và đặt câu hỏi, nhưng biết thao tác không đồng nghĩa với hiểu. Với giáo dục, ranh giới giữa "dùng AI" và "học AI" chính là điều quyết định học sinh có làm chủ được công nghệ hay không.',
          'Công cụ AI ngày càng dễ dùng. Một học sinh lớp 6 cũng có thể nhờ chatbot viết bài văn trong vài giây. Chính vì rào cản thao tác thấp như vậy, câu hỏi quan trọng không còn là "con có biết dùng AI không", mà là "con có hiểu mình đang dùng cái gì không".',
        ],
      },
      {
        heading: 'Dùng AI và học AI: hai việc khác nhau',
        paragraphs: [
          'Dùng AI là vận hành công cụ: gõ câu lệnh, nhận kết quả, chỉnh sửa. Học AI là tìm hiểu cách AI hoạt động, nó sai ở đâu, và ai chịu trách nhiệm khi nó sai.',
          'Chuyên gia về môi trường làm việc số Sharon O\'Dea mô tả sự khác biệt này ở nơi công sở. Theo bà, nhiều tổ chức đang dạy kỹ năng vận hành công cụ rồi gọi đó là AI literacy. Điều khó thực sự không nằm ở thao tác, vì công cụ vốn được thiết kế dễ dùng, mà ở phán đoán: biết khi nào nên tin AI, khi nào cần phản biện, và khi nào nên tự làm. Bà cũng cảnh báo rằng chấp nhận kết quả mà không kiểm chứng sẽ làm kỹ năng đặt câu hỏi mòn dần.',
          'Lập luận này được viết cho người đi làm, nhưng nó đúng với cả học sinh, thậm chí còn đúng hơn, vì các em đang hình thành những kỹ năng nền tảng mà AI có thể làm thay.',
        ],
      },
      {
        heading: 'Học AI là học những gì?',
        paragraphs: [
          'Khung nội dung giáo dục AI của Bộ Giáo dục và Đào tạo không dừng ở việc dạy dùng công cụ. Khung này xây dựng trên bốn mạch kiến thức: tư duy lấy con người làm trung tâm, đạo đức AI, kỹ thuật và ứng dụng AI, thiết kế hệ thống AI. Theo Bộ, các nội dung như đạo đức AI, bảo vệ dữ liệu cá nhân và nhận diện rủi ro được dạy qua thảo luận, tranh biện và nghiên cứu tình huống. Mục tiêu được nêu là giúp học sinh biết dùng AI nhưng cũng biết kiểm soát AI.',
          'Khung của Việt Nam tham chiếu khung năng lực AI cho học sinh của UNESCO, gồm 12 năng lực chia thành ba mức: hiểu, áp dụng và sáng tạo. Nói cách khác, "dùng" mới chỉ là một phần của mức "áp dụng"; phía trên còn có phần hiểu bản chất và phần tự tạo ra.',
          'Quá trình này cũng được định hình theo cấp học. Ở trung học cơ sở, học sinh học dùng công cụ AI để tạo sản phẩm số và giải quyết vấn đề học tập. Ở trung học phổ thông, các em được khuyến khích khám phá, thiết kế và cải tiến những công cụ AI đơn giản qua dự án khoa học, tức là chuyển từ người dùng sang người làm.',
          'Ở Mỹ, sáng kiến AI4K12 do hai tổ chức AAAI và CSTA bảo trợ cũng tổ chức hướng dẫn giảng dạy AI quanh năm ý tưởng lớn: nhận thức, biểu diễn và suy luận, học từ dữ liệu, tương tác tự nhiên, và tác động xã hội. Danh sách này cho thấy cách nhìn chung của các nhà giáo dục: AI là một lĩnh vực kiến thức, không chỉ là một bộ công cụ.',
        ],
      },
      {
        heading: 'Cái giá của việc chỉ biết dùng',
        paragraphs: [
          'Một vấn đề khó thấy là AI trình bày câu trả lời rất tự tin, khiến việc kiểm tra có vẻ thừa. Theo O\'Dea, các nghiên cứu về "thiên kiến tự động hóa" cho thấy con người có xu hướng tin lời khuyên của thuật toán hơn, dù họ nói mình hoài nghi AI.',
          'Với học sinh, rủi ro nằm ở chỗ khác: một bài văn trôi chảy hay lời giải trông hợp lý chưa chắc là bài học sinh hiểu. Khi chưa nắm bản chất vấn đề, các em khó nhận ra một đáp án sai nhưng nghe có vẻ đúng. Vì thế nhiều giáo viên và nhà nghiên cứu nhấn mạnh việc để học sinh tự suy nghĩ trước khi hỏi AI.',
          'Giáo sư Hồ Tú Bảo, theo một bài phỏng vấn, tự đặt cho mình nguyên tắc luôn tự nghĩ lời giải trước khi nhờ tới AI. Ông cũng cho rằng AI tạo sinh không hiểu bản chất của toán theo cách con người hiểu, mà hoạt động dựa trên xác suất.',
        ],
      },
      {
        heading: 'Trong lớp học, học AI trông như thế nào?',
        paragraphs: [
          'Một số trường ở Mỹ đã thử cách tiếp cận khác với việc chỉ cho học sinh dùng công cụ. Tại Trường Kinkaid ở bang Texas, giáo viên lớp 6 bắt đầu bài học về AI bằng việc yêu cầu học sinh viết ra suy nghĩ và cảm nhận của mình trước khi tiếp xúc với công cụ. Sau đó mới giới thiệu các khái niệm cơ bản như dữ liệu, học máy và thiên lệch thuật toán, rồi hướng dẫn dùng AI có trách nhiệm.',
          'Điểm chung của những cách làm này là thứ tự: hiểu trước, dùng sau, và luôn có người lớn hướng dẫn.',
        ],
      },
      {
        heading: 'Phụ huynh có thể bắt đầu từ đâu?',
        paragraphs: [
          'Phụ huynh không cần là chuyên gia công nghệ để giúp con phân biệt "dùng AI" và "học AI". Theo hướng dẫn của Common Sense Media, cha mẹ có thể hỏi con những câu đơn giản như: Con đã tự tìm ra điều gì trước khi hỏi AI? Con không đồng ý với AI ở điểm nào? Nếu không có AI, con sẽ làm khác đi thế nào? Và có thể thêm một câu: Con đã kiểm tra kết quả này bằng cách nào? Những câu hỏi này không nhằm cấm đoán AI, mà đưa phán đoán trở lại tay học sinh. Cách tiếp cận này cũng phù hợp với mục tiêu Bộ Giáo dục và Đào tạo đặt ra cho khung thí điểm giáo dục AI: giúp học sinh biết dùng AI nhưng cũng biết kiểm soát AI, sử dụng công nghệ vì lợi ích chung, an toàn và nhân văn.',
        ],
      },
    ],
  },
  {
    slug: 'san-choi-ai-cho-hoc-sinh-thi-lap-trinh-hay-lam-du-an',
    title: 'Sân chơi AI cho học sinh: Thi lập trình hay làm dự án?',
    excerpt:
      'Từ olympic quốc tế đến cuộc thi làm sản phẩm giải quyết vấn đề thật, học sinh Việt Nam đang có nhiều sân chơi AI hơn bao giờ hết — mỗi loại rèn một năng lực khác nhau.',
    date: '2026-10-16',
    category: 'Giáo dục',
    coverImage: '/images/news/49.webp',
    sections: [
      {
        paragraphs: [
          'Từ các kỳ olympic quốc tế đến những cuộc thi làm sản phẩm giải quyết vấn đề thật, học sinh Việt Nam đang có nhiều sân chơi AI hơn bao giờ hết. Mỗi loại cuộc thi rèn một năng lực khác nhau, và không em nào bắt buộc phải thi.',
          'Chỉ vài năm trước, học sinh muốn thử sức với AI gần như không có đấu trường chuyên biệt. Năm 2026, tình hình đã khác: Việt Nam có đội tuyển tham dự olympic AI quốc tế, các cuộc thi toàn quốc cho học sinh phổ thông, và sắp tới sẽ là nước đầu tiên ở Đông Nam Á đăng cai một kỳ olympic AI quốc tế.',
        ],
      },
      {
        heading: 'Olympic AI: nơi thử sức bằng bài toán thật',
        paragraphs: [
          'Kỳ thi lớn nhất là Olympic Trí tuệ nhân tạo quốc tế (IOAI). Năm 2026, kỳ thi thứ ba diễn ra tại Astana, Kazakhstan từ 2 đến 8/8 với khoảng 470 thí sinh từ 108 quốc gia và vùng lãnh thổ. Đề thi yêu cầu thí sinh đi qua toàn bộ quy trình giải quyết một bài toán AI, từ phân tích dữ liệu, chọn phương pháp, lập trình, huấn luyện, tối ưu mô hình đến kiểm thử và hoàn thiện sản phẩm.',
          'Bảy trong tám học sinh của đội tuyển Việt Nam giành huy chương, gồm 2 vàng, 1 bạc và 4 đồng. Hai huy chương vàng thuộc về Nguyễn Viết Trung Nhân (lớp 11) và Nguyễn Hữu Tuấn (lớp 12), cùng học Trường THPT Chuyên Khoa học Tự nhiên, ĐHQGHN. Năm nay cũng là lần đầu Bộ Giáo dục và Đào tạo tổ chức tuyển chọn đội tuyển quốc gia theo hai vòng. Từ 1.188 học sinh của 34 tỉnh, thành phố ở vòng online, 246 em vào vòng thi trực tiếp và 8 em xuất sắc nhất được chọn.',
          'Trước đó, tại kỳ thi Olympic AI mùa đông (IAIO) ở Ljubljana, Slovenia, với 95 thí sinh từ 24 quốc gia, đoàn Việt Nam lần đầu tham dự đã giành 3 huy chương từ 4 học sinh. Trong đó có em lớp 8, mới 14 tuổi, giành huy chương đồng. Kỳ thi khu vực châu Á – Thái Bình Dương (APOAI) lần đầu tổ chức cũng ghi nhận huy chương vàng của một học sinh Đà Nẵng.',
        ],
      },
      {
        heading: 'Sắp tới: Việt Nam đăng cai',
        paragraphs: [
          'Tháng 7/2026, Trung tâm Đổi mới sáng tạo Quốc gia (NIC) phối hợp cùng UNESCO phát động Olympic Trí tuệ nhân tạo Việt Nam 2027 (VAIO 2027) để chọn đội tuyển. Vòng sơ khảo quốc gia dự kiến ngày 18/10/2026, chung kết quốc gia ngày 10/1/2027 tại Hà Nội. Kỳ thi quốc tế IAIO 2027 dự kiến diễn ra tại Đà Nẵng từ 25/2 đến 2/3/2027, lần đầu tiên Việt Nam và cũng là lần đầu một nước Đông Nam Á đăng cai.',
        ],
      },
      {
        heading: 'Không chỉ thi lập trình: cuộc thi dựa trên dự án',
        paragraphs: [
          'Không phải cuộc thi AI nào cũng là bài thi giải thuật. AI Young Guru, do Trường Đại học FPT tổ chức cho học sinh THPT và trung cấp nghề, đi theo hướng khác. Thí sinh phải học ít nhất ba khóa AI trước khi thi, nộp bài nêu vấn đề, giải pháp, hiệu quả, câu lệnh đã dùng và đường dẫn sản phẩm, rồi tham gia hackathon 24 giờ. Tám đội cuối cùng tranh biện, thuyết trình và demo sản phẩm trước hội đồng. Theo số liệu được công bố, cuộc thi thu hút hơn 26.000 thí sinh và 15.000 đội từ 1.800 trường. Giải Nhất thuộc về đội Neural Ninjas của Trường Dewey (Hà Nội) với Heritage Guessr, một nền tảng AI kết hợp trò chơi để lan tỏa văn hóa Việt Nam.',
          'Cũng theo hướng làm sản phẩm, Cuộc thi Sáng tạo trẻ quốc gia về AI 2026 của Trung ương Đoàn dành cho độ tuổi 12–22, chia ba bảng cho học sinh THCS, THPT và sinh viên. Các vòng thi diễn ra trong tháng 10/2026.',
        ],
      },
      {
        heading: 'Khi AI giúp giải quyết vấn đề của cộng đồng',
        paragraphs: [
          'Ở tầm quốc tế, Intel AI Global Impact Festival lần thứ năm, công bố tháng 10/2025, vinh danh dự án AI của học sinh, sinh viên từ 32 quốc gia, đánh giá theo ba tiêu chí: sáng tạo, trách nhiệm khi dùng AI và tác động xã hội. Các dự án đoạt giải còn được chuyên gia của Intel kiểm tra về đạo đức AI.',
          'Việt Nam có hai dự án được vinh danh. Hai học sinh Hà Ngô (THPT Chuyên Lam Sơn, Thanh Hóa) và Phúc Phan (THPT Chuyên Lê Hồng Phong, TP.HCM) nhận Giải thưởng Khu vực ở nhóm 13–17 tuổi với Hap, một thiết bị gồm kính thông minh và hệ thống rung đeo cổ, dùng AI nhận diện vật thể để báo hướng đi cho người khiếm thị. Thiết kế hướng tới chi phí thấp và hoạt động ngoại tuyến. Ở nhóm trên 18 tuổi, ba sinh viên Trường Đại học Lạc Hồng (Đồng Nai) nhận Giải thưởng Toàn cầu với Your Voice, ứng dụng dịch hai chiều giữa Ngôn ngữ Ký hiệu Việt Nam và văn bản hoặc giọng nói.',
        ],
      },
      {
        heading: 'Cuộc thi nói lên điều gì, và không nói lên điều gì?',
        paragraphs: [
          'Mỗi loại cuộc thi rèn một năng lực khác nhau. Olympic đòi hỏi nền tảng toán, lập trình và khả năng xử lý bài toán dữ liệu bài bản. Cuộc thi dựa trên dự án đòi hỏi xác định vấn đề thật, làm việc nhóm, thuyết trình và cân nhắc đạo đức. Hai hướng này bổ trợ chứ không thay thế nhau.',
          'Với phụ huynh, có ba điều đáng lưu ý. Thứ nhất, các kỳ olympic chọn một nhóm rất nhỏ, nên huy chương không phải thước đo cho mọi học sinh. Thứ hai, nhiều giá trị của cuộc thi nằm ở quá trình học: thí sinh AI Young Guru phải học khóa nền tảng trước khi thi, còn học sinh dự IOAI phải tự học sâu về dữ liệu và mô hình trong thời gian dài. Thứ ba, một cuộc thi tốt không khuyến khích để AI làm thay, mà yêu cầu thí sinh giải thích mình đã làm gì và vì sao.',
        ],
      },
    ],
  },
  {
    slug: 'hong-linh-education-dao-tao-ai-mien-phi-cho-hoc-sinh-thpt',
    title: 'Hồng Lĩnh Education đào tạo AI miễn phí cho học sinh THPT',
    excerpt:
      'Trong tháng 10 và 11/2026, Hồng Lĩnh Education khởi động chuỗi tập huấn và đào tạo AI miễn phí cho 1.000 giáo viên và 10.000 học sinh tại Hà Nội, điểm trường đầu tiên là THPT Nhân Chính.',
    date: '2026-10-26',
    category: 'Giáo dục',
    coverImage: '/images/news/55.webp',
    sections: [
      {
        paragraphs: [
          'Trong tháng 10 và tháng 11 năm 2026, Công ty Cổ phần Đầu tư và Phát triển Giáo dục Hồng Lĩnh (Hồng Lĩnh Education) khởi động chuỗi chương trình tập huấn và đào tạo AI hoàn toàn miễn phí cho 1.000 giáo viên và 10.000 học sinh tại Hà Nội, với điểm trường đầu tiên là THPT Nhân Chính. Chương trình diễn ra đúng vào học kỳ đầu tiên các trường phổ thông áp dụng Khung nội dung giáo dục AI của Bộ Giáo dục và Đào tạo.',
        ],
      },
      {
        heading: 'Tập huấn ứng dụng AI cho giáo viên',
        paragraphs: [
          'Trước định hướng đưa AI vào trường phổ thông theo Quyết định số 2422/QĐ-BGDĐT của Bộ Giáo dục và Đào tạo, việc trang bị năng lực số cho nhà trường và học sinh đang trở thành một nhu cầu cấp thiết. Tuy nhiên, thách thức thực tế lớn nhất đối với nhiều đơn vị không nằm ở chủ trương, mà ở bài toán triển khai: chuẩn bị tâm thế, kỹ năng cho giáo viên như thế nào và tiếp cận ra sao cho phù hợp, hiệu quả.',
          'Hưởng ứng định hướng trên, Hồng Lĩnh Education đã phát triển chuỗi chương trình đồng hành cùng các nhà trường nhằm tháo gỡ trực tiếp những băn khoăn này với ba cấu phần: tập huấn ứng dụng AI cho giáo viên trong soạn giáo án số, thiết kế học liệu và đổi mới kiểm tra, đánh giá; diễn đàn định hướng nghề nghiệp và an toàn số dành cho phụ huynh, học sinh; và lớp Nền tảng AI miễn phí 10 buổi dành cho học sinh THPT.',
          'Tại Trường THPT Nhân Chính (Hà Nội) — điểm trường đầu tiên của chương trình — buổi tập huấn "Ứng dụng AI trong giảng dạy" đã diễn ra trong tháng 10 với sự tham gia của đội ngũ cán bộ, giáo viên nhà trường, ưu tiên giáo viên chủ nhiệm và giáo viên các môn Tin, Toán, Lý, Hóa, Sinh. Trong 120 phút, các thầy cô trực tiếp thực hành dùng AI soạn giáo án, xây dựng ma trận đề và bộ câu hỏi kiểm tra có đáp án; mỗi thầy cô hoàn thiện ngay một sản phẩm cho chính môn học của mình dưới sự hướng dẫn của đội ngũ chuyên gia.',
        ],
      },
      {
        heading: 'Tài trợ khóa học nền tảng AI Foundation 10 buổi cho học sinh',
        paragraphs: [
          'Tiếp nối tập huấn giáo viên là hội thảo định hướng dành cho phụ huynh, học sinh và lớp Nền tảng AI Foundation miễn phí 10 buổi tổ chức ngay tại trường. Điểm khác biệt của lớp học này là cách thiết kế "mỗi buổi một sản phẩm": kết thúc từng buổi, học sinh tự tay làm ra một sản phẩm cụ thể — từ bản đồ AI cá nhân, bộ câu lệnh (prompt) cho môn học tự chọn, đến trợ lý học tập của riêng mình.',
          'Dự kiến tháng 11/2026, học sinh sẽ kết thúc chương trình và nhận chứng nhận hoàn thành khóa học. Mô hình đang tiếp tục được mở rộng tới mạng lưới các trường THPT tại Hà Nội và các tỉnh, thành lân cận trong năm học 2026 – 2027.',
        ],
      },
      {
        heading: 'Định hướng học tập sau khóa nền tảng',
        paragraphs: [
          'Chương trình được đặt trong bối cảnh Nghị quyết số 57-NQ/TW của Bộ Chính trị xác định phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số là đột phá quan trọng hàng đầu, trong đó nguồn nhân lực là yếu tố quyết định. Học sinh hoàn thành lớp nền tảng được định hướng học tiếp lộ trình AI57 — chương trình đào tạo kỹ sư AI gồm 6 module, 4 cấp độ, nơi các em làm dự án thật, tham gia các cuộc thi khoa học kỹ thuật và kết nối với hệ sinh thái nghiên cứu, khởi nghiệp, doanh nghiệp công nghệ.',
          'Ông Nguyễn Đức Long, Chủ tịch Hội đồng Cố vấn chuyên môn chương trình AI57, nhận định: “Nghị quyết 57 đặt ra một bài toán rất rõ: muốn làm chủ công nghệ, phải có người làm ra công nghệ — và những con người đó không thể đợi đến giảng đường đại học mới bắt đầu chuẩn bị. Với mục tiêu tập huấn cho 1.000 giáo viên và trang bị nền tảng AI cho 10.000 học sinh, chúng tôi không đo thành công bằng số lượt người tham dự, mà bằng việc mỗi thầy cô đều biết cách ứng dụng AI hiệu quả vào giảng dạy, mỗi học sinh đều tự tay làm ra được sản phẩm công nghệ cụ thể từ chính những gì đã học. Hội đồng Cố vấn chuyên môn tồn tại để bảo chứng cho đúng điều đó: mọi nội dung đưa vào nhà trường đều phải thực chất, an toàn và đi được đường dài cùng các em.”',
          'Các trường THPT quan tâm chương trình tập huấn – đào tạo miễn phí hoặc học sinh có nhu cầu tham gia lớp Nền tảng AI Foundation miễn phí có thể liên hệ Hồng Lĩnh Education tại hotline 0996 963 399 hoặc ai57foundation.honglinheducation.vn.',
        ],
      },
      {
        paragraphs: [
          'Hồng Lĩnh Education là đơn vị đào tạo AI và STEM cho học sinh, sinh viên Việt Nam, vận hành hệ sinh thái gồm chương trình AI57 (bậc THPT), Học viện AI Việt Nam (bậc đại học) và STEM57 (lớp 1 – 12).',
        ],
      },
    ],
  },
  {
    slug: 'ha-noi-chia-giao-duc-ai-thanh-3-cap-do',
    title: 'Hà Nội chia giáo dục AI thành 3 cấp độ cho mọi học sinh',
    excerpt:
      'Từ năm học 2026–2027, giáo dục AI tại Hà Nội chuyển từ thí điểm sang triển khai chính thức ở mọi cơ sở giáo dục. Mỗi lớp học 12 tiết AI cốt lõi mỗi năm, các trường đủ điều kiện được đi xa hơn.',
    date: '2026-10-26',
    category: 'Giáo dục',
    coverImage: '/images/news/51.webp',
    sections: [
      {
        paragraphs: [
          'Từ năm học 2026–2027, giáo dục trí tuệ nhân tạo (AI) tại Hà Nội chuyển từ thí điểm sang triển khai chính thức ở tất cả cơ sở giáo dục. Mọi lớp học 12 tiết AI cốt lõi mỗi năm, trong khi các trường đủ điều kiện được đi xa hơn qua lộ trình mở rộng và nâng cao.',
          'Sở Giáo dục và Đào tạo Hà Nội vừa ban hành kế hoạch thực hiện giáo dục AI cho học sinh phổ thông và học viên giáo dục thường xuyên trên địa bàn thành phố. Theo Cổng thông tin điện tử Chính phủ, đây là bước chuyển quan trọng của ngành giáo dục Thủ đô: giáo dục AI không còn dừng ở giai đoạn thí điểm mà được triển khai chính thức, toàn diện tại mọi cơ sở giáo dục từ năm học 2026–2027.',
        ],
      },
      {
        heading: 'Một mặt bằng chung cho toàn thành phố',
        paragraphs: [
          'Theo kế hoạch, toàn bộ học sinh phổ thông và học viên giáo dục thường xuyên ở cấp THCS, THPT đều được tiếp cận nội dung AI cốt lõi. Thời lượng được thống nhất ở mức 12 tiết mỗi lớp trong một năm học. Nội dung được tổ chức thành các chuyên đề, lồng vào kế hoạch dạy học hai buổi/ngày và áp dụng đồng đều cho mọi loại hình trường, mọi địa phương, bất kể điều kiện kinh tế – xã hội.',
          'Kế hoạch của Hà Nội được xây dựng trên cơ sở chủ trương chung của ngành. Trước đó, Bộ Giáo dục và Đào tạo ban hành Quyết định số 2422/QĐ-BGDĐT ngày 18/8/2026 về khung nội dung giáo dục AI cho học sinh phổ thông, cùng Công văn số 5588/BGDĐT-GDPT ngày 19/8/2026 hướng dẫn triển khai từ năm học 2026–2027. Theo báo Lao Động, việc triển khai phải bảo đảm tính khoa học, sư phạm và khả thi, không làm thay đổi mục tiêu hay gây quá tải cho chương trình giáo dục phổ thông hiện hành.',
        ],
      },
      {
        heading: 'Vì sao phải chia thành ba cấp độ?',
        paragraphs: [
          'Điều kiện đội ngũ giáo viên và cơ sở vật chất giữa các địa phương không giống nhau. Để bảo đảm tính khả thi, Hà Nội áp dụng mô hình triển khai ba cấp độ: có mức tối thiểu bắt buộc cho tất cả, đồng thời mở đường cho những đơn vị sẵn sàng đi xa hơn.',
          'Cấp độ 1 – Nền tảng. Đây là cấp độ bắt buộc với toàn bộ cơ sở giáo dục, bảo đảm đủ 12 tiết AI cốt lõi cho mỗi lớp. Đây là mức tối thiểu để mọi học sinh trên địa bàn, dù học ở trường nào, đều được tiếp cận những kiến thức AI căn bản.',
          'Cấp độ 2 – Mở rộng. Cấp độ này dành cho các trường chất lượng cao và những trường tự nguyện đăng ký sau khi đáp ứng các điều kiện đặt ra. Trong năm học 2026–2027, thành phố đặt mục tiêu có ít nhất 50 trường tham gia. Khác với Cấp độ 1, việc tham gia ở cấp độ này mang tính tự nguyện và gắn với điều kiện của từng trường.',
          'Cấp độ 3 – Nâng cao và định hướng nghề nghiệp. Đây là cấp độ cao nhất, được triển khai tại 4 trường THPT chuyên và ít nhất 10 trường trọng điểm. Điểm nhấn của cấp độ này là sự phối hợp chặt chẽ giữa nhà trường với các viện nghiên cứu, trường đại học và doanh nghiệp công nghệ, qua đó gắn giáo dục AI với định hướng nghề nghiệp của học sinh.',
        ],
      },
      {
        heading: 'Bốn nhóm năng lực xuyên suốt',
        paragraphs: [
          'Về nội dung, chương trình giáo dục AI được thiết kế xoay quanh bốn nhóm năng lực: tư duy lấy con người làm trung tâm; đạo đức AI; kỹ thuật và ứng dụng AI; thiết kế hệ thống AI. Cách tiếp cận này cho thấy chương trình không chỉ hướng tới việc biết dùng công cụ, mà còn chú trọng tư duy và trách nhiệm khi sử dụng AI.',
        ],
      },
      {
        heading: 'Ba hình thức tổ chức dạy và học',
        paragraphs: [
          'Việc triển khai được thực hiện linh hoạt qua ba hình thức: chuyên đề giáo dục AI bắt buộc; tích hợp, củng cố kiến thức liên quan đến AI trong các môn học hiện có; và câu lạc bộ, dự án học tập AI theo nhu cầu của học sinh. Theo hướng dẫn của Bộ được báo Lao Động đưa tin, các cơ sở giáo dục cũng cần bảo đảm học sinh ở vùng khó khăn, thiếu thiết bị hoặc kết nối vẫn có cơ hội tiếp cận, đồng thời không yêu cầu học sinh phải dùng tài khoản cá nhân hay các công cụ chưa được thẩm định.',
        ],
      },
    ],
  },
  {
    slug: 'co-phieu-ai-bien-dong-manh',
    title: 'Cổ phiếu AI biến động mạnh, lợi nhuận ngành chip vẫn tăng trưởng',
    excerpt:
      'Chứng khoán Mỹ vừa lập đỉnh nhờ làn sóng AI rồi nhanh chóng điều chỉnh. Lợi nhuận ngành chip trong 12 tháng qua tăng nhanh hơn giá cổ phiếu, nhưng lãi suất và độ tập trung của thị trường vẫn là ẩn số.',
    date: '2026-10-26',
    category: 'Thị trường',
    coverImage: '/images/news/52.webp',
    sections: [
      {
        paragraphs: [
          'Chứng khoán Mỹ vừa lập đỉnh nhờ làn sóng AI rồi nhanh chóng điều chỉnh. Số liệu cho thấy lợi nhuận ngành chip trong 12 tháng qua tăng nhanh hơn giá cổ phiếu, nhưng lãi suất và mức độ tập trung của thị trường vẫn là những ẩn số.',
          'Chỉ trong hai tuần, thị trường chứng khoán Mỹ đi từ kỷ lục sang điều chỉnh mạnh ở nhóm cổ phiếu liên quan đến trí tuệ nhân tạo (AI). Dù vậy, các phân tích gần đây cho rằng đợt giảm này chưa phải dấu hiệu lợi nhuận suy yếu.',
        ],
      },
      {
        heading: 'Phố Wall lập đỉnh nhờ công nghệ',
        paragraphs: [
          'Theo báo Al Jazeera, ngày 6/10 chỉ số S&P 500 đóng cửa tăng 0,58%, vượt đỉnh cũ hồi giữa tháng 8. Nasdaq Composite, chỉ số nghiêng nhiều về công nghệ, cũng lập kỷ lục. Tính từ đầu năm, S&P 500 tăng 14% còn Nasdaq tăng 18,78%.',
          'Mức tăng này diễn ra trong bối cảnh giá năng lượng cao do chiến sự liên quan Iran và đợt bán trái phiếu chính phủ Mỹ. Ông Keith Lerner, Giám đốc đầu tư kiêm chiến lược gia thị trường của Truist Advisory Services, cho biết trong tháng 9 chỉ có nhóm công nghệ và truyền thông tăng điểm, trong khi chín nhóm ngành còn lại giảm. Theo ông, công nghệ và AI đang là chủ đề chi phối thị trường.',
          'Ông Lochlan Halloway, chiến lược gia cổ phiếu cấp cao của Morningstar Australia, nhận định nhà đầu tư đang đặt cược rằng khoản tiền đổ vào các trung tâm dữ liệu sẽ sinh lời. Niềm tin này, theo ông, đang lấn át những lo ngại về lãi suất, giá dầu và lợi suất trái phiếu 10 năm trên 5%.',
        ],
      },
      {
        heading: 'Nhóm chip giảm sâu giữa tháng',
        paragraphs: [
          'Tuy nhiên, theo một bài phân tích đăng trên Benzinga ngày 21/10, chỉ số bán dẫn Philadelphia mất khoảng 10% trong sáu phiên đến 14/10, khi số liệu lạm phát nóng hơn dự kiến làm dấy lên lo ngại lãi suất cao hơn. Đến ngày 20/10, quỹ SMH, đại diện cho ngành chip, thấp hơn đỉnh ngày 5/10 khoảng 14%.',
          'Nhóm chip nhớ giảm mạnh nhất. Trong năm phiên đến 15/10, SK Hynix mất 26%, Samsung Electronics mất 22% và Micron mất khoảng 11%. Nguyên nhân là hai lo ngại xuất hiện cùng lúc: nhà sản xuất chip nhớ hàng đầu Trung Quốc CXMT giới thiệu thiết kế chip mật độ cao hơn, và một bài báo Hàn Quốc cảnh báo nguy cơ dư thừa công suất vào năm 2029.',
        ],
      },
      {
        heading: 'Lợi nhuận đi nhanh hơn giá',
        paragraphs: [
          'Điểm then chốt của bài phân tích nằm ở mối quan hệ giữa giá và lợi nhuận. Trong 12 tháng đến 20/10, quỹ SMH mang lại mức sinh lời 58% trong khi lợi nhuận của các công ty trong quỹ tăng 104%. Với quỹ SOXX, các con số tương ứng là 71% và 106%. Do lợi nhuận tăng nhanh hơn giá, chỉ số P/E của SMH giảm từ 39 lần xuống 30 lần.',
          'Tác giả cho rằng bong bóng chỉ hình thành khi giá chạy trước lợi nhuận, còn trong một năm qua ngành chip diễn ra theo chiều ngược lại.',
          'Các doanh nghiệp đầu ngành cũng đưa ra triển vọng tích cực. TSMC, báo cáo ngày 15/10, dự kiến doanh thu quý IV đạt 52,3–54,3 tỷ USD, so với 46,7 tỷ USD của quý III. Giám đốc điều hành ASML Christophe Fouquet cho biết khách hàng đang nâng dự báo nhu cầu, chủ yếu dựa trên đánh giá về quy mô và thời gian của các khoản đầu tư vào AI. Còn Giám đốc điều hành Micron Sanjay Mehrotra nhận định nhu cầu sẽ tiếp tục vượt cung trong năm 2027 và 2028. Bộ phận quản lý tài sản của UBS mô tả đợt giảm vừa qua là sự điều chỉnh kỳ vọng, trong khi câu chuyện đầu tư vào AI vẫn nguyên vẹn.',
        ],
      },
      {
        heading: 'Những ẩn số chưa được giải',
        paragraphs: [
          'Cả hai nguồn đều không loại trừ rủi ro. Ông Lerner cho rằng lãi suất tăng là nguy cơ lớn nhất đối với đà đi lên. Ông Halloway lưu ý thị trường đang tập trung vào một nhóm nhỏ doanh nghiệp, nên triển vọng chứng khoán Mỹ và toàn cầu phụ thuộc vào việc câu chuyện AI có tiếp tục mang lại kết quả hay không.',
          'Tác giả bài trên Benzinga nêu rõ điều kiện khiến lo ngại bong bóng thành hiện thực: lợi nhuận ngừng xuất hiện. Ông dẫn lại giai đoạn đến tháng 10/2022, khi cả SMH và SOXX từng mất khoảng một phần ba giá trị. Mùa công bố kết quả kinh doanh sắp tới được xem là phép thử cho các dự báo hiện tại.',
        ],
      },
    ],
  },
  {
    slug: 'doanh-nghiep-uu-tien-dau-tu-ai',
    title: 'Doanh nghiệp ưu tiên đầu tư AI, giáo dục AI trở nên cần thiết hơn bao giờ',
    excerpt:
      'Gần một nửa nhà quản lý tuyển dụng tại Mỹ muốn đầu tư công cụ AI hơn là tuyển và đào tạo sinh viên mới ra trường. Trong nước, giáo dục AI vào trường phổ thông từ năm học 2026–2027.',
    date: '2026-10-26',
    category: 'Thị trường',
    coverImage: '/images/news/53.webp',
    sections: [
      {
        paragraphs: [
          'Khảo sát 1.000 nhà quản lý tuyển dụng tại Mỹ cho thấy gần một nửa muốn đầu tư công cụ AI hơn là tuyển và đào tạo sinh viên mới ra trường. Trong nước, giáo dục AI được đưa vào trường phổ thông từ năm học 2026–2027, với mục tiêu phổ cập kỹ năng AI đến năm 2030.',
          'Khi doanh nghiệp bắt đầu tính toán lại bài toán nhân sự với sự xuất hiện của trí tuệ nhân tạo (AI), người mới vào nghề là nhóm cảm nhận rõ nhất sự thay đổi. Ở Việt Nam, ngành giáo dục cũng đang có những bước đi đầu tiên để chuẩn bị cho thế hệ học sinh bước vào thị trường lao động đó.',
        ],
      },
      {
        heading: 'Doanh nghiệp tính lại ngân sách tuyển dụng',
        paragraphs: [
          'Theo báo cáo của ResumeTemplates.com, khảo sát 1.000 nhà quản lý tuyển dụng tại các doanh nghiệp từ 101 nhân viên trở lên ở Mỹ và được báo HR Dive đưa tin ngày 22/7/2026, 48% cho biết họ muốn đầu tư công cụ AI hơn là tuyển và đào tạo sinh viên mới tốt nghiệp. Hơn một nửa số công ty (55%) đã chuyển ít nhất một phần ngân sách tuyển dụng đầu vào sang AI, còn 30% nói AI làm giảm nhu cầu tuyển sinh viên mới.',
          'Hệ quả là khối lượng công việc được phân bổ lại. Gần một nửa tổ chức (45%) hiện giao cho một nhân sự cấp cao cùng AI làm phần việc của nhiều người mới vào nghề. Ở 20% số công ty này, nhân sự cấp cao phải đảm nhận từ ba vị trí trở lên.',
          'Yêu cầu với ứng viên cũng khắt khe hơn. Hơn ba phần năm nhà quản lý (61%) cho biết với một số vị trí, họ chỉ cân nhắc ứng viên đã có kinh nghiệm thực tập hoặc không tuyển ứng viên chưa thực tập. Gần 70% nêu ít nhất một mối lo về thái độ làm việc của sinh viên mới ra trường, và 76% nói họ cần được hỗ trợ để hiểu các tài liệu cơ bản như bản ghi nhớ, hợp đồng hay ngân sách.',
        ],
      },
      {
        heading: 'Thị trường chưa đóng cửa',
        paragraphs: [
          'Dù vậy, báo cáo không cho thấy thị trường thu hẹp hoàn toàn. Có 65% nhà quản lý dự kiến tuyển số sinh viên mới tốt nghiệp bằng hoặc nhiều hơn năm trước. Một nghiên cứu khác của Cognizant và Pearson, được HR Dive dẫn lại, cho thấy 94% lãnh đạo nhân sự tin AI sẽ tạo ra việc làm đầu vào mới trong 5 năm tới, và 96% cho rằng các vị trí này sẽ dần chuyển sang quản lý hoặc giám sát AI.',
          'Hai kết quả này cùng chỉ về một hướng: việc làm đầu vào đang đổi tính chất, và người trẻ sẽ phải làm việc cùng AI ngay từ những ngày đầu đi làm.',
        ],
      },
      {
        heading: 'Giáo dục AI vào trường học từ năm học này',
        paragraphs: [
          'Tại Việt Nam, Bộ Giáo dục và Đào tạo ban hành Quyết định số 2422/QĐ-BGDĐT ngày 18/8/2026 về khung nội dung giáo dục AI cho học sinh phổ thông. Theo báo Lao Động, từ năm học 2026–2027, nội dung này được triển khai đại trà trên toàn quốc với thời lượng 12 tiết mỗi lớp mỗi năm học.',
          'Hà Nội công bố kế hoạch cụ thể theo ba cấp độ, theo Cổng thông tin điện tử Chính phủ: nền tảng bắt buộc với mọi cơ sở giáo dục; mở rộng cho các trường đủ điều kiện và tự nguyện đăng ký, với mục tiêu ít nhất 50 trường trong năm học này; và nâng cao, gắn với định hướng nghề nghiệp, tại 4 trường THPT chuyên và ít nhất 10 trường trọng điểm. Ở cấp độ cao nhất, nhà trường phối hợp chặt chẽ với viện nghiên cứu, trường đại học và doanh nghiệp công nghệ.',
        ],
      },
      {
        heading: 'Mục tiêu quốc gia đến năm 2030',
        paragraphs: [
          'Các kế hoạch của ngành giáo dục nằm trong một chương trình ở tầm quốc gia. Ngày 11/8/2026, Phó Thủ tướng Lê Tiến Châu ký Quyết định số 1528/QĐ-TTg phê duyệt Chương trình quốc gia phát triển nhân lực AI đến năm 2030, định hướng đến năm 2035, theo Tạp chí Kinh tế – Tài chính.',
          'Đến năm 2030, chương trình đặt mục tiêu ít nhất 80% học sinh phổ thông và học sinh dự bị đại học được phổ cập kiến thức, kỹ năng cơ bản về AI phù hợp với lứa tuổi; 100% người học đại học được trang bị kiến thức, kỹ năng cơ bản về AI; và ít nhất 80% người học giáo dục nghề nghiệp. Chương trình cũng đặt chỉ tiêu bồi dưỡng chuyên sâu cho tối thiểu 100.000 giáo viên, giảng viên và cán bộ quản lý giáo dục; đào tạo hoặc cập nhật kỹ năng AI cơ bản cho ít nhất 10 triệu lao động; và đào tạo ít nhất 50.000 nhân lực trình độ đại học trở lên có năng lực ứng dụng AI, cùng 10.000 nhân lực AI trình độ cao.',
        ],
      },
      {
        heading: 'Học AI không chỉ là biết dùng công cụ',
        paragraphs: [
          'Khung giáo dục AI tại Hà Nội xoay quanh bốn nhóm năng lực: tư duy lấy con người làm trung tâm, đạo đức AI, kỹ thuật và ứng dụng AI, và thiết kế hệ thống AI. Chương trình quốc gia cũng gắn việc phổ cập AI với tư duy số, tư duy tính toán và việc sử dụng công nghệ an toàn, có trách nhiệm.',
          'Với phụ huynh, mức nền tảng hiện nay là 12 tiết mỗi năm học, áp dụng đồng đều cho mọi trường, còn các cấp độ cao hơn phụ thuộc vào điều kiện từng trường. Tìm hiểu trường của con đang ở cấp độ nào, cùng những chương trình bổ trợ có thể tiếp cận, là bước đầu tiên để chuẩn bị cho một thị trường lao động mà AI ngày càng hiện diện.',
        ],
      },
    ],
  },
  {
    slug: 'hackathon-ai-toan-cau-hack-nation',
    title: 'Hackathon AI toàn cầu: 24 giờ xây sản phẩm, quỹ thưởng từ 35.000 USD',
    excerpt:
      'Global AI Hackathon lần thứ 7 của Hack-Nation diễn ra ngày 3–4/10, thi trực tuyến kết hợp các điểm hub. Người tham gia có 24 giờ để biến ý tưởng AI thành sản phẩm chạy được.',
    date: '2026-10-26',
    category: 'Công nghệ',
    coverImage: '/images/news/54.webp',
    sections: [
      {
        paragraphs: [
          'Global AI Hackathon lần thứ 7 do Hack-Nation tổ chức diễn ra ngày 3–4/10, kết hợp thi trực tuyến và tại các điểm hub ở nhiều thành phố. Cuộc thi dành cho những người muốn biến ý tưởng AI thành sản phẩm chạy được chỉ trong một ngày.',
          'Hơn hai tuần sau cuối tuần đầu tháng 10, Global AI Hackathon lần thứ 7 của Hack-Nation vẫn là một trong những hackathon AI đáng chú ý của tháng. Cuộc thi diễn ra trong hai ngày 3–4/10/2026, với hình thức kết hợp: người tham gia có thể thi hoàn toàn trực tuyến hoặc đến một trong số các điểm hub tại những thành phố được chọn.',
        ],
      },
      {
        heading: '24 giờ từ ý tưởng đến sản phẩm',
        paragraphs: [
          'Theo thông tin đăng tải trên các nền tảng sự kiện, đây là cuộc thi kéo dài 24 giờ, nơi người tham gia cùng xây dựng và hoàn thiện giải pháp AI cho các thử thách thực tế. Thí sinh có thể đăng ký thi cá nhân hoặc theo nhóm tối đa 4 người. Việc tham gia phải đăng ký trước và được ban tổ chức xét duyệt, không nhận người đến trực tiếp mà chưa đăng ký.',
          'Hack-Nation tổ chức cuộc thi cùng MIT Club of Northern California và MIT Club of Germany. Tại điểm hub Mexico City đặt ở Tec de Monterrey, Campus Toluca, ban tổ chức còn phối hợp với MIT Sloan AI Club. Trang sự kiện của hub Vienna (Áo) cũng nằm trong mạng lưới này.',
        ],
      },
      {
        heading: 'Giải thưởng và Venture Track',
        paragraphs: [
          'Quỹ giải thưởng được công bố từ 35.000 USD trở lên, gồm tiền mặt và tín dụng. Bên cạnh đó, cuộc thi có một Venture Track, hướng tới hỗ trợ những dự án có tiềm năng phát triển thành startup. Cách tổ chức này phản ánh xu hướng ngày càng rõ của các hackathon AI: không chỉ dừng ở sản phẩm mẫu trong một cuối tuần mà còn mở đường cho các nhóm tiếp tục gọi vốn và phát triển.',
        ],
      },
      {
        heading: 'Lịch chấm giải',
        paragraphs: [
          'Theo lịch công bố của hub Vienna, các đội nộp bài lúc 15:00 ngày 4/10. Ban tổ chức thông báo danh sách đội vào chung kết ngày 8/10, và vòng thuyết trình chung kết cùng lễ trao giải được tổ chức trực tuyến vào ngày 10/10, từ 18:00 đến 19:00.',
        ],
      },
      {
        heading: 'Một sân chơi cho nhiều đối tượng',
        paragraphs: [
          'Cuộc thi mở cho người tham gia từ nhiều nền tảng khác nhau, miễn là đủ độ tuổi theo quy định tại nơi cư trú. Hình thức kết hợp giúp những người ở xa các trung tâm công nghệ vẫn có thể tham gia trực tuyến. Với người trẻ và những ai làm nội dung, giáo dục về AI, các cuộc thi dạng này cho thấy kỹ năng biến ý tưởng thành sản phẩm đang được đề cao không kém kiến thức lý thuyết.',
        ],
      },
    ],
  },
  {
    slug: 'unicef-tre-dung-ai-nhieu-quyen-rieng-tu-bi-xem-nhe',
    title: 'Báo cáo UNICEF: Trẻ dùng AI nhiều, quyền riêng tư và an toàn bị xem nhẹ',
    excerpt:
      'UNICEF công bố phân tích về trẻ em và AI: sử dụng ngày càng rộng nhưng ít kiểm chứng thông tin, quyền riêng tư dễ bị xem nhẹ và điều kiện tiếp cận giữa các nước chênh lệch lớn.',
    date: '2026-12-03',
    category: 'Giáo dục',
    coverImage: '/images/news/56.webp',
    sections: [
      {
        paragraphs: [
          'Quỹ Nhi đồng Liên Hợp Quốc (UNICEF) ngày 02/02/2026 công bố phân tích về việc trẻ em tiếp cận trí tuệ nhân tạo (AI), chỉ ra thực trạng trẻ sử dụng AI ngày càng rộng nhưng ít kiểm chứng thông tin, quyền riêng tư dễ bị xem nhẹ và điều kiện tiếp cận giữa các nước chênh lệch lớn.',
          'Bài phân tích do hai tác giả Ross Duncan và Steven Vosloo của Văn phòng Chiến lược và Bằng chứng UNICEF Innocenti thực hiện, mở đầu cho sáng kiến “Kỹ năng cho thế giới AI”, tập trung vào trẻ em ở các nước thu nhập thấp và trung bình, đặc biệt là châu Phi. Nội dung dựa trên tổng quan tài liệu và hai buổi tham vấn chuyên gia hồi tháng 10/2025.',
        ],
      },
      {
        heading: 'Trẻ dùng AI để học, sáng tạo và tâm sự',
        paragraphs: [
          'Theo báo cáo, nghiên cứu của UNICEF cho thấy 37% trẻ 9 đến 11 tuổi ở Argentina đã hỏi ChatGPT để tìm thông tin. Tại Brazil, nghiên cứu của Cetic.br ghi nhận 7/10 học sinh trung học có dùng internet đã dùng AI tạo sinh hỗ trợ việc học.',
          'AI cũng được dùng để tìm kiếm sự đồng hành. Ở Mỹ, hơn một nửa thanh thiếu niên 13 đến 17 tuổi thường xuyên dùng AI theo kiểu trò chuyện với “bạn đồng hành”, gần một phần ba cho rằng các cuộc trò chuyện này thỏa mãn không kém hoặc hơn trò chuyện với người thật. Ở Italy, theo khảo sát của Save the Children, hơn 40% thiếu niên 15 đến 19 tuổi tìm đến AI khi buồn, lo lắng hoặc cần ra quyết định quan trọng.',
        ],
      },
      {
        heading: 'Ít kiểm chứng, quyền riêng tư dễ bị xem nhẹ',
        paragraphs: [
          'Báo cáo dẫn khảo sát ở Mexico cho biết chỉ 8% học sinh trung học thường xuyên kiểm tra độ chính xác của thông tin do AI tạo ra. Các chuyên gia cảnh báo trẻ có thể không biết điều gì an toàn để chia sẻ với hệ thống AI, đồng thời đối mặt nguy cơ bị thu thập dữ liệu và tiếp xúc nội dung không phù hợp. UNICEF đề xuất hướng tiếp cận tổng thể, vừa có hệ thống AI bảo vệ trẻ, vừa giáo dục để trẻ hiểu dữ liệu của mình được sử dụng thế nào.',
        ],
      },
      {
        heading: 'Tiếng nói của trẻ vắng bóng trong chính sách',
        paragraphs: [
          'Phân tích hơn 300 chính sách số của 35 quốc gia do Trường Kinh tế và Khoa học Chính trị London (LSE) thực hiện cho thấy trẻ em hiếm khi được tham vấn về cơ hội và rủi ro của công nghệ, càng ít được hỏi về giải pháp. Các tham vấn của UNICEF và Trung tâm Digital Futures for Children đều ghi nhận trẻ muốn tham gia vào thiết kế, quản lý và giám sát AI.',
        ],
      },
      {
        heading: 'Chênh lệch lớn giữa các quốc gia',
        paragraphs: [
          'Theo báo cáo, ở các nước thu nhập thấp, chỉ khoảng một nửa số người sở hữu điện thoại di động và 1/5 sử dụng internet. Các nước này chỉ chiếm khoảng 1% lưu lượng AI tạo sinh toàn cầu. Dữ liệu huấn luyện AI cũng thiên về một số ít ngôn ngữ phổ biến: chỉ 25 trong số 6.900 ngôn ngữ trên thế giới được dùng để huấn luyện các mô hình ngôn ngữ lớn.',
          'Một thiếu niên 16 tuổi ở Kenya cho biết khi yêu cầu hình ảnh một đứa trẻ châu Phi, em nhận được hình một đứa trẻ da trắng.',
          'Bên cạnh đó, AI cũng được ghi nhận có thể hỗ trợ giảm chênh lệch. Ở Ấn Độ, AI giúp cải thiện khả năng tiếp cận việc học tiếng Anh. Tại Uruguay, UNICEF đang thí điểm sách giáo khoa số dùng AI để thêm thuyết minh, chú thích hình ảnh và đơn giản hóa văn bản, giúp nhiều trẻ em, trong đó có trẻ khuyết tật, dễ tiếp cận hơn.',
          'UNICEF Innocenti cho biết sẽ tiếp tục công bố kết quả tham vấn trẻ em về những kỹ năng các em cần trong thời đại AI. Nguồn: UNICEF Innocenti, bài “Skills for an AI world: Where we stand today”, đăng ngày 02/02/2026.',
        ],
      },
    ],
  },
  {
    slug: 'ai-thuc-chien-2026-100-doi-chung-khao-toan-quoc',
    title: 'AI Thực chiến 2026: 100 đội thi xuất sắc chung khảo toàn quốc',
    excerpt:
      'Gần 1.000 đội đăng ký, 80% đội vào Chung khảo có thành tích hoặc sản phẩm mang yếu tố quốc tế. Giải Nhất gồm 1 tỷ đồng tiền mặt cùng suất học bổng, đầu tư trị giá 1 triệu USD.',
    date: '2026-12-03',
    category: 'Công nghệ',
    coverImage: '/images/news/57.webp',
    sections: [
      {
        paragraphs: [
          'Từ ngày 6 đến 8/10, Top 100 đội thi xuất sắc nhất của cuộc thi AI Thực chiến 2026 đã bước vào vòng Chung khảo toàn quốc, hướng tới mục tiêu tìm kiếm thế hệ nhân tài trí tuệ nhân tạo (AI) “đủ Đức, đủ Tài” cho Việt Nam.',
          'Cuộc thi do Đài Truyền hình Việt Nam (VTV), Trung tâm Dữ liệu Quốc gia, Hiệp hội Dữ liệu Quốc gia và Ngân hàng TMCP Kỹ thương Việt Nam (Techcombank) phối hợp tổ chức, dưới sự bảo trợ của Bộ Công an. Mùa đầu tiên thu hút hơn 10 triệu lượt theo dõi trực tiếp trên VTV2 và VTV3. Sang mùa thứ hai, quy mô và chất lượng thí sinh đều tăng đáng kể.',
        ],
      },
      {
        heading: 'Thí sinh trẻ, nhiều thành tích quốc tế',
        paragraphs: [
          'Theo Ban tổ chức, cuộc thi năm nay nhận hồ sơ của gần 1.000 đội, đến từ 62 trường đại học, cao đẳng, trung học phổ thông và gần 200 doanh nghiệp, tổ chức công nghệ. Nhiều thí sinh là người Việt trẻ đang học tập, làm việc tại Australia, Canada, Trung Quốc, Nhật Bản, Singapore.',
          'Độ tuổi trung bình của thí sinh khoảng 22,4, trong đó 60% ở nhóm 18 đến 22 tuổi. Thí sinh nhỏ tuổi nhất mới 15 tuổi.',
          'Đáng chú ý, 80% đội vào vòng Chung khảo sở hữu chứng chỉ, thành tích hoặc sản phẩm có yếu tố quốc tế. Trong số này có đội từng phát triển hệ thống AI y tế đạt chứng nhận FDA 510(k) của Hoa Kỳ, hay công nghệ xác thực khuôn mặt đạt chuẩn iBeta/ISO 30107-3 Level 2 và đang được vận hành trong hệ thống ngân hàng. Một số đội từng có mặt tại NeurIPS 2025 (Mouse vs AI) và Global AI Challenge ở Hong Kong, nơi quy tụ hơn 200 đội từ 26 quốc gia. Một số thành viên có công trình được công bố tại các hội nghị quốc tế như EACL, INLG, NeurIPS.',
          'Nhiều đội cũng đã đưa sản phẩm vào thực tế. Tiêu biểu là PiperTTS với hơn 350.000 người dùng, các mô hình AI tiếng Việt trên Hugging Face đạt hàng chục nghìn lượt tải mỗi tháng, hệ thống Agentic AI hỗ trợ hơn 10.000 nhân sự ngân hàng, hay sản phẩm được giới thiệu tại NVIDIA AI Day 2025. Theo Ban tổ chức, các kết quả này cho thấy cuộc thi hướng tới năng lực ứng dụng AI vào giải quyết bài toán thực tiễn, chứ không dừng ở kiến thức lý thuyết.',
          'Tại vòng Chung khảo, các đội được đánh giá trên nhiều tiêu chí, từ nghiên cứu, thi đấu, phát triển sản phẩm đến đóng góp cho cộng đồng mã nguồn mở. Ban cố vấn, Ban giám khảo có sự tham gia của TS. Thắng Lương, Giám đốc Nghiên cứu Google DeepMind.',
        ],
      },
      {
        heading: 'Lộ trình “100 – 12 – 4 – 1”',
        paragraphs: [
          'AI Thực chiến 2026 được xây dựng theo lộ trình “100 – 12 – 4 – 1”, kết hợp tính cạnh tranh chuyên môn với hình thức gameshow truyền hình.',
          'Ở vòng Chung khảo, 100 đội được chia thành 10 bảng đấu và thực hiện các bài thi kỹ năng trực tuyến. Kết thúc vòng này, 12 đội vào Bán kết, gồm 10 đội nhất bảng và 2 đội nhì có thành tích cao nhất.',
          'Đến tháng 11/2026, 12 đội ghi hình tập trung tại trường quay, giải các bài toán thực tiễn để chọn ra 4 đội vào Chung kết. Tại Chung kết và Gala trao giải, dự kiến diễn ra trong tháng 12/2026 và tháng 1/2027, 4 đội tiếp tục xây dựng mô hình giải pháp AI ứng dụng trong các lĩnh vực trọng điểm của quốc gia.',
        ],
      },
      {
        heading: 'Giải thưởng ở mức kỷ lục',
        paragraphs: [
          'Tổng giá trị giải thưởng năm nay ở mức kỷ lục. Giải Nhất trị giá 1 tỷ đồng tiền mặt, kèm suất học bổng hoặc khoản đầu tư 1 triệu USD trong chương trình “Điều kỳ diệu của Techcombank” dành cho nghiên cứu và phát triển. Giải Nhì trị giá 300 triệu đồng, hai giải Ba trị giá 150 triệu đồng mỗi giải.',
          'Ban tổ chức còn trao 8 giải phụ, mỗi giải 50 triệu đồng, gồm các hạng mục: Ứng dụng Dữ liệu, AI Startup, AI Đẳng cấp Quốc tế, Ý tưởng Xuất sắc, Sử dụng API, AI Sáng tạo, Tài năng Triển vọng và Khán giả Bình chọn.',
        ],
      },
      {
        heading: 'Đề cao an toàn và giá trị nhân văn',
        paragraphs: [
          'Theo quy định, sản phẩm dự thi phải tuân thủ các nguyên tắc về an toàn, bảo mật dữ liệu cá nhân, sử dụng nguồn dữ liệu sạch và không xâm phạm an ninh quốc gia. Bên cạnh năng lực kỹ thuật, Ban tổ chức kỳ vọng các sản phẩm hướng tới giá trị nhân văn và có khả năng triển khai bền vững. Đây cũng là lý do thông điệp “Kiến tạo nhân tài AI” được đặt ở vị trí trung tâm của cuộc thi.',
          'Chuỗi chương trình AI Thực chiến 2026 phát sóng trên VTV2 từ ngày 5/11/2026 đến tháng 1/2027, đồng thời phát lại trên các nền tảng số của VTV. Đêm Gala trao giải dự kiến được truyền hình trực tiếp ngày 10/1/2027 trên VTV2 và VTV3.',
        ],
      },
    ],
  },
  {
    slug: 'day-con-dung-ai-chuyen-gia-harvard',
    title: 'Dạy con dùng AI: Chuyên gia Harvard khuyên gì cho cha mẹ?',
    excerpt:
      'Chuyên gia Harvard khuyên phụ huynh không cần là người am hiểu nhất, nhưng cần cùng con tìm hiểu, đặt ranh giới và giữ AI đúng tầm trong đời sống của trẻ.',
    date: '2026-12-02',
    category: 'Giáo dục',
    coverImage: '/images/news/58.jpg',
    sections: [
      {
        paragraphs: [
          'Từ chatbot, loa thông minh đến ứng dụng học tập, trí tuệ nhân tạo (AI) đang hiện diện trong nhiều gia đình. Công nghệ này mở ra cơ hội học tập mới cho trẻ, nhưng cũng kèm theo những rủi ro đáng kể. Trả lời phỏng vấn UNICEF, bà Ying Xu, Trợ lý Giáo sư về AI trong học tập và giáo dục tại Đại học Harvard, đưa ra những gợi ý thiết thực cho phụ huynh.',
        ],
      },
      {
        heading: 'Bắt đầu từ sự tò mò của con',
        paragraphs: [
          'Theo bà Ying Xu, cha mẹ có thể nói chuyện về AI từ khi con còn nhỏ, bởi nhiều trẻ đã gặp AI qua đồ dùng trong nhà, bạn bè, nhà trường hay truyền thông. Thời điểm phù hợp nhất là khi con tự đặt câu hỏi. Ngay cả trẻ mầm non cũng có thể hiểu những ý đơn giản về việc AI là gì, làm được và không làm được điều gì.',
          'Với trẻ nhỏ, cách dễ hiểu là gắn với đồ vật quen thuộc như robot hút bụi hay loa thông minh. Phụ huynh có thể giải thích rằng các thiết bị này làm theo chỉ dẫn, nhận diện quy luật hay phản hồi giọng nói, nhưng không “nghĩ” hay “cảm nhận” như con người. Cùng con đặt một câu hỏi cho chatbot rồi xem xét câu trả lời cũng là cách hiệu quả để trẻ hiểu AI trả lời thế nào và chỗ nào có thể chưa chính xác.',
        ],
      },
      {
        heading: 'Lợi ích đi kèm nguy cơ ỷ lại',
        paragraphs: [
          'Nghiên cứu cho thấy khi AI được thiết kế để dạy một kỹ năng hoặc kiến thức cụ thể, trẻ có thể học hiệu quả không kém so với học từ giáo viên. Tuy nhiên, bà cảnh báo một số trẻ bắt đầu đẩy trách nhiệm học tập sang AI, làm mất đi “sự vật lộn có ích” vốn cần cho việc học lâu dài. Nguy cơ lớn hơn là thói quen: khi đã quen tìm đến AI để lấy đáp án, trẻ khó bỏ thói quen đó, kể cả khi muốn thay đổi.',
        ],
      },
      {
        heading: 'Quyền riêng tư và mối quan hệ',
        paragraphs: [
          'Trẻ không phải lúc nào cũng nhận ra đâu là thông tin nhạy cảm. Địa chỉ hay số điện thoại thì dễ thấy, nhưng khi hỏi AI về cảm xúc, bạn bè hay sức khỏe, các em có thể tiết lộ nhiều điều rất riêng tư. Bà khuyên phụ huynh cùng con xem lại cài đặt quyền riêng tư, tìm hiểu nền tảng thu thập dữ liệu gì và khuyến khích con “dừng lại trước khi chia sẻ”. Bà cũng nhấn mạnh trách nhiệm không chỉ thuộc về gia đình: doanh nghiệp và nhà hoạch định chính sách cần thiết lập mặc định an toàn hơn cho trẻ.',
          'Về lâu dài, bà lưu ý ba mối lo. Một là trẻ có thể tìm đến AI thay vì tìm đến con người, khi một số thanh thiếu niên cho biết trò chuyện với AI dễ hơn với bạn bè hay người lớn. Hai là các hệ thống AI thường được thiết kế để luôn dễ chịu, khiến trẻ có kỳ vọng thiếu thực tế về các mối quan hệ vốn có bất đồng và nhượng bộ. Ba là trẻ có thể bỏ lỡ cơ hội rèn giao tiếp, thấu cảm và giải quyết xung đột nếu AI chiếm chỗ của trải nghiệm đời thực.',
        ],
      },
      {
        heading: 'Ba dấu hiệu cần để ý',
        paragraphs: [
          'Bà Ying Xu nêu ba dấu hiệu cho thấy việc dùng AI của trẻ chưa lành mạnh: dùng quá mức, khó chịu khi bị yêu cầu dừng; thay đổi hành vi như giấu giếm, lo âu hơn hoặc tìm đến AI để được hỗ trợ cảm xúc thay vì người đáng tin cậy; và AI lấn át giấc ngủ, bài vở, thời gian với bạn bè hay sở thích. Khi gặp những dấu hiệu này, phụ huynh nên bắt đầu bằng câu hỏi nhẹ nhàng thay vì phê phán, sau đó cùng con thống nhất ranh giới đơn giản và kiểm tra định kỳ.',
        ],
      },
      {
        heading: 'Bắt đầu bằng cởi mở, không phải luật lệ',
        paragraphs: [
          'Với chuyện học ở trường, bà cho rằng nếu thông điệp đầu tiên là “không được gian lận bằng AI”, trẻ có thể đóng cửa. Phụ huynh nên hỏi con đang dùng AI thế nào, thấy hữu ích ở đâu, gặp khó khăn gì. Theo nghiên cứu của bà, việc trẻ lạm dụng AI làm bài thường phản ánh sự thiếu hứng thú hoặc khó khăn với môn học, còn việc tìm chatbot làm bạn có thể cho thấy điều gì đó trong đời sống xã hội của các em. Phụ huynh cũng nên hỏi nhà trường về cách đảm bảo AI hỗ trợ việc học, xử lý liêm chính học thuật và quan tâm đến sức khỏe tinh thần học sinh.',
          'Với những phụ huynh ít thời gian tìm hiểu, bà gợi ý tham khảo xếp hạng ứng dụng AI của Common Sense Media hoặc danh sách công cụ AI được nhà trường duyệt dùng trong lớp.',
        ],
      },
      {
        heading: 'Chú ý đến AI, nhưng đặt nó đúng tầm',
        paragraphs: [
          'Thông điệp bà Ying Xu muốn gửi tới phụ huynh là AI quan trọng nhưng không phải toàn bộ câu chuyện. Các mối quan hệ, nếp sinh hoạt, sở thích và hệ thống hỗ trợ của trẻ quan trọng hơn bất kỳ công nghệ đơn lẻ nào. Điều quyết định không phải bản thân công nghệ, mà là môi trường nơi trẻ lớn lên, trong đó cha mẹ là một phần trung tâm.',
        ],
      },
    ],
  },
  {
    slug: 'trung-quoc-chuan-hoa-giao-duc-ai-truong-pho-thong',
    title: 'Trung Quốc chuẩn hóa giáo dục trí tuệ nhân tạo trong trường phổ thông',
    excerpt:
      'Bộ Giáo dục Trung Quốc công bố khung chương trình giáo dục năng lực AI cho học sinh tiểu học và trung học, nhấn mạnh giá trị, kiến thức, kỹ năng và tư duy thay vì chỉ biết dùng công cụ.',
    date: '2026-12-01',
    category: 'Giáo dục',
    coverImage: '/images/news/59.webp',
    sections: [
      {
        paragraphs: [
          'Bộ Giáo dục Trung Quốc ngày 30/11 công bố khung chương trình giáo dục năng lực trí tuệ nhân tạo (AI) dành cho học sinh tiểu học và trung học, nhằm định hướng việc xây dựng chương trình, đổi mới phương pháp dạy học, phát triển học liệu và cải cách công tác đánh giá.',
          'Theo phóng viên TTXVN tại Bắc Kinh, khung chương trình được thiết kế để giải quyết những bất cập trong quá trình các địa phương thúc đẩy giáo dục AI. Văn bản xác định 4 lĩnh vực trọng tâm là giá trị, kiến thức, kỹ năng và tư duy. Cách tiếp cận này nhằm tránh việc hiểu đơn giản rằng năng lực AI chỉ là tiếp thu kiến thức hay vận hành công cụ. Mục tiêu đặt ra là giúp người học hiểu và sử dụng AI đúng đắn, đồng thời tăng cường tư duy độc lập, năng lực giải quyết vấn đề và đổi mới sáng tạo.',
        ],
      },
      {
        heading: 'Yêu cầu khác nhau theo từng cấp học',
        paragraphs: [
          'Khung chương trình đặt ra yêu cầu khác nhau cho từng cấp học. Ở bậc tiểu học, trọng tâm là nhận thức và trải nghiệm, giúp học sinh hình thành hiểu biết ban đầu về AI và nhận thức cơ bản về các ứng dụng của công nghệ này. Lên bậc trung học cơ sở, chương trình nhấn mạnh sự hiểu biết và ứng dụng, khuyến khích học sinh tham gia các hoạt động phối hợp giữa con người và máy móc, đồng thời xây dựng ý thức sử dụng công nghệ có trách nhiệm. Đến bậc trung học phổ thông, trọng tâm chuyển sang đổi mới sáng tạo toàn diện. Học sinh được kỳ vọng thực hiện các đánh giá hệ thống, tham gia hoạt động đổi mới gắn với những nhiệm vụ phức tạp và xem xét tác động của công nghệ từ nhiều góc độ.',
        ],
      },
      {
        heading: 'Bốn lĩnh vực: giá trị, kiến thức, kỹ năng, tư duy',
        paragraphs: [
          'Về nội dung cụ thể, lĩnh vực giá trị hướng tới việc hình thành các giá trị đúng đắn, đề cao vai trò chủ đạo của con người, phát triển công nghệ vì mục đích tốt đẹp, đồng thời ủng hộ sự phát triển công bằng, hòa nhập, xanh, ít carbon, an toàn và có thể kiểm soát. Lĩnh vực kiến thức trang bị những hiểu biết cơ bản về nguyên lý AI và mối quan hệ giữa AI với sự phát triển xã hội, giúp học sinh có cách nhìn hợp lý, khách quan về cả cơ hội lẫn thách thức mà công nghệ này mang lại.',
          'Ở lĩnh vực kỹ năng thực hành, học sinh cần biết chuyển các vấn đề thực tế thành những nhiệm vụ mà AI có thể hỗ trợ giải quyết, phân biệt vai trò giữa con người và máy móc. Các em cũng cần biết hướng dẫn AI hiểu rõ yêu cầu công việc để cải thiện kết quả đầu ra, đồng thời sàng lọc, đánh giá và chỉnh sửa nội dung do AI tạo ra. Với lĩnh vực tư duy, học sinh phải biết phân tích tác động của các ứng dụng AI, nhìn nhận cân bằng ưu điểm và hạn chế, nhận diện rủi ro về đạo đức và an toàn, đồng thời phát triển tư duy hệ thống, tư duy phản biện và tư duy đổi mới sáng tạo.',
        ],
      },
      {
        heading: 'Phòng ngừa rủi ro trong chương trình',
        paragraphs: [
          'Bên cạnh đó, nội dung phòng ngừa rủi ro cũng được đưa vào chương trình. Học sinh sẽ được nhận biết những thách thức tiềm ẩn như tiêu tốn tài nguyên, bóp méo thông tin, bất bình đẳng trong tiếp cận, khoảng cách số và các tác động đến môi trường. Qua đó, các em tránh được cả thái độ tin tưởng mù quáng vào công nghệ lẫn tâm lý bài trừ công nghệ cực đoan.',
        ],
      },
    ],
  },
  {
    slug: 'ai4vn-2026-le-trao-giai-ai-awards',
    title: 'AI4VN 2026: Lễ trao giải AI Awards diễn ra chiều 5/11 tại Đại học Quốc gia Hà Nội',
    excerpt:
      'Ngày hội Trí tuệ nhân tạo Việt Nam 2026 diễn ra chiều 5/11 tại ĐHQGHN, với điểm nhấn lễ trao AI Awards 2026 vinh danh giải pháp, sản phẩm, tài năng và doanh nghiệp AI tiêu biểu.',
    date: '2026-11-05',
    category: 'Công nghệ',
    coverImage: '/images/news/60.webp',
    sections: [
      {
        paragraphs: [
          'Ngày hội Trí tuệ nhân tạo Việt Nam năm nay xoay quanh chủ đề AI tự chủ và tương lai của việc học. Giải thưởng AI Awards 2026 sẽ vinh danh các giải pháp, sản phẩm, tài năng và doanh nghiệp AI tiêu biểu.',
          'Ngày hội Trí tuệ nhân tạo Việt Nam (AI4VN) 2026 sẽ diễn ra từ 13h30 đến 17h00 chiều 5/11 tại Đại học Quốc gia Hà Nội (số 144 Xuân Thủy, phường Cầu Giấy, Hà Nội). Điểm nhấn của chương trình là lễ trao Giải thưởng Trí tuệ nhân tạo Việt Nam - AI Awards 2026, dự kiến diễn ra vào khung giờ 15h50 đến 16h45.',
        ],
      },
      {
        heading: 'Chủ đề AI tự chủ và tương lai của việc học',
        paragraphs: [
          'Năm nay, AI4VN có chủ đề “Agentic AI & The Future of Learning - AI tự chủ và tương lai của việc học”, khám phá những thay đổi mà tác nhân AI tạo ra trong nhiều lĩnh vực của đời sống, đặc biệt là giáo dục. Chương trình gồm AI Summit, AI Workshop, AI Awards, AI Expo và AI Show, với sự tham gia của các doanh nghiệp, tập đoàn lớn thảo luận về xu hướng công nghệ.',
          'AI4VN là sự kiện thường niên từ năm 2018, do Bộ Khoa học và Công nghệ chỉ đạo, Báo VnExpress phối hợp tổ chức. Năm nay, chương trình có sự đồng hành của Đại học Quốc gia Hà Nội và FPT Online, nhằm truyền cảm hứng cho thế hệ trẻ và thúc đẩy định hướng ứng dụng AI. Theo VnExpress International, sự kiện bước sang năm thứ 9. Kỳ AI4VN 2025 tại Trung tâm Hội nghị Quốc gia thu hút hơn 1.300 người tham dự trực tiếp, khoảng 20 diễn giả và 50 doanh nghiệp trong và ngoài nước.',
        ],
      },
      {
        heading: 'AI Awards 2026: 162 hồ sơ, 110 đề cử vào sơ loại',
        paragraphs: [
          'AI Awards 2026 nhận hồ sơ từ ngày 15/7 đến 21/8. Cuộc thi thu hút 162 hồ sơ, trong đó 110 hồ sơ được chọn vào vòng Sơ loại. Nhóm Sản phẩm và Giải pháp AI chiếm 70% số đề cử, bên cạnh các hạng mục Tài năng AI và Doanh nghiệp AI.',
          'Vòng Sơ loại diễn ra từ 7/9 đến 30/9, tính 50% bình chọn của độc giả và 50% điểm của Hội đồng Giám khảo. Mỗi độc giả được bình chọn một lần ở mỗi hạng mục. Sau vòng này, 17 sản phẩm, giải pháp và 16 doanh nghiệp được chọn vào Chung kết. Vòng Chung kết từ 5/10 đến 19/10, kết quả chung cuộc gồm 20% bình chọn của độc giả và 80% điểm của Hội đồng Giám khảo. Các cá nhân hoặc đơn vị vào Chung kết thuyết trình và trình diễn giải pháp trước hội đồng chuyên môn, có thể được yêu cầu trải nghiệm thực tế để phục vụ chấm điểm.',
          'Giải thưởng dự kiến vinh danh ba giải pháp AI xuất sắc, ba sản phẩm AI xuất sắc, năm tài năng AI Việt và năm doanh nghiệp phát triển AI tiêu biểu. Theo thể lệ, giải pháp và sản phẩm dự thi phải do cá nhân, nhóm hoặc tổ chức tại Việt Nam trực tiếp nghiên cứu, phát triển, đã hoàn thiện hoặc triển khai thực tế và có minh chứng về hiệu quả. Hạng mục Tài năng AI Việt dành cho kỹ sư là công dân Việt Nam dưới 35 tuổi. Hạng mục Doanh nghiệp AI hướng đến cả doanh nghiệp phát triển công nghệ AI lẫn đơn vị ứng dụng AI hiệu quả vào thực tế. Theo VnExpress, các hồ sơ năm nay cho thấy AI đang được phát triển để giải quyết những bài toán cụ thể trong doanh nghiệp.',
          'Ngoài cơ hội được vinh danh, các cá nhân và doanh nghiệp tham gia còn có dịp quảng bá sản phẩm trên các kênh truyền thông, kết nối với chuyên gia, nhà đầu tư và cộng đồng công nghệ.',
        ],
      },
    ],
  },
  {
    slug: 'hoc-tap-trong-ky-nguyen-so-giup-con-lam-chu-cong-nghe',
    title: 'Học tập trong kỷ nguyên số: Giúp con làm chủ công nghệ',
    excerpt:
      'Khi AI đưa đáp án chỉ sau vài giây, giáo dục cần trả lời câu hỏi sâu hơn: con phải trưởng thành điều gì mà công nghệ không thể trưởng thành thay?',
    date: '2026-12-08',
    category: 'Giáo dục',
    coverImage: '/images/news/61.webp',
    sections: [
      {
        paragraphs: [
          'Một đứa trẻ hôm nay có thể hỏi máy tính bằng ngôn ngữ đời thường và nhận câu trả lời sau vài giây. Khi đáp án đến quá dễ dàng, giáo dục càng phải trả lời một câu hỏi sâu hơn: con cần trưởng thành điều gì mà công nghệ không thể trưởng thành thay con?',
        ],
      },
      {
        heading: 'Khi công nghệ không còn chỉ là công cụ tra cứu',
        paragraphs: [
          'Internet từng giúp con người tìm thông tin nhanh hơn. AI tạo sinh đi thêm một bước: viết văn bản, tạo hình ảnh, giải thích khái niệm và hỗ trợ lập trình. Ranh giới giữa tìm kiếm và sáng tạo vì thế đang thay đổi.',
          'Sự phát triển ấy mở ra cơ hội lớn. Một học sinh có ý tưởng có thể thử nghiệm sớm hơn, nhận phản hồi nhanh hơn và học từ chính những lần làm chưa đúng.',
          'Nhưng tốc độ không đồng nghĩa với hiểu biết. Một câu trả lời trôi chảy vẫn có thể sai. Một bài làm hoàn chỉnh chưa chắc cho thấy người học đã nắm được vấn đề. Vì vậy, nền tảng toán, ngôn ngữ và tư duy logic không hề cũ đi. Đó là điểm tựa để con đặt câu hỏi đúng và nhận ra khi máy trả lời sai.',
        ],
      },
      {
        heading: 'Môi trường học tập đang mở rộng',
        paragraphs: [
          'Công nghệ giáo dục (EdTech) tại Việt Nam đang phát triển nhanh. Theo Sách trắng Công nghệ Giáo dục Việt Nam 2025, được VTV.vn dẫn lại vào tháng 8/2025, Việt Nam nằm trong top 10 quốc gia tăng trưởng EdTech nhanh nhất thế giới.',
          'Với người học, sự phát triển này mang đến thêm nhiều phần mềm, học liệu và hình thức học tập. Tuy nhiên, công cụ chỉ thực sự có ích khi phục vụ một mục tiêu học tập rõ ràng.',
        ],
      },
      {
        heading: 'Chuyển đổi số và AI trong giáo dục',
        paragraphs: [
          'Giáo dục là một trong những lĩnh vực được ưu tiên trong Chương trình Chuyển đổi số quốc gia. Quyết định 131/QĐ-TTg cũng đặt định hướng ứng dụng công nghệ và chuyển đổi số trong giáo dục đến năm 2030.',
          'AI có thể gợi ý lộ trình và điều chỉnh nội dung theo khả năng của từng học sinh. Nhờ đó, các em có thêm điều kiện học theo nhịp độ của riêng mình.',
          'Bên cạnh lợi ích, Bộ Giáo dục và Đào tạo cũng lưu ý các rủi ro về bảo mật thông tin, sự phụ thuộc công nghệ và đạo văn. Học sinh cần được hướng dẫn để xem AI là công cụ hỗ trợ, không phải người làm bài thay.',
        ],
      },
      {
        heading: 'Đồng hành cùng con: ba thói quen nên hình thành',
        paragraphs: [
          'Tự suy nghĩ trước khi hỏi AI. Con thử nêu cách giải của mình, sau đó mới đối chiếu với gợi ý của công cụ.',
          'Kiểm tra lại thông tin. Cha mẹ có thể cùng con tìm nguồn gốc của một câu trả lời và hỏi: “Vì sao con tin điều này?”',
          'Học qua sản phẩm cụ thể. Một dự án nhỏ giúp con vận dụng kiến thức, nhận ra lỗi sai và kiên trì cải thiện.',
          'Công cụ con dùng hôm nay có thể nhanh chóng được thay bằng công cụ khác. Điều ở lại là sự tò mò, khả năng tự học, óc phản biện và tinh thần trách nhiệm. Giáo dục trong thời đại công nghệ không phải là cuộc đua để trẻ chạy nhanh hơn máy. Đó là hành trình giúp con hiểu mình muốn giải quyết điều gì, và dùng công nghệ để làm điều ấy một cách tử tế.',
        ],
      },
    ],
  },
  {
    slug: 'hoc-cung-ai-cong-nghe-ho-tro-khong-suy-nghi-thay',
    title: 'Học cùng AI: Làm sao để công nghệ hỗ trợ mà không suy nghĩ thay học sinh?',
    excerpt:
      '94% học sinh Việt Nam tham gia PISA 2025 đã dùng AI để học, nhưng chỉ khoảng 70% được học cách đánh giá nội dung do AI tạo ra.',
    date: '2026-12-09',
    category: 'Giáo dục',
    coverImage: '/images/news/62.webp',
    sections: [
      {
        paragraphs: [
          'Trí tuệ nhân tạo (AI) đang trở thành một công cụ học tập quen thuộc. Học sinh có thể nhờ AI giải thích khái niệm, tóm tắt tài liệu hay gợi ý dàn ý chỉ trong vài giây. Sự tiện lợi ấy đặt ra một câu hỏi cho nhà trường và gia đình: dùng AI thế nào để người học vẫn thực sự học?',
        ],
      },
      {
        heading: 'Học sinh Việt Nam đang dùng AI ra sao?',
        paragraphs: [
          'Theo Bộ Giáo dục và Đào tạo, kết quả sơ bộ PISA 2025 cho thấy 94% học sinh Việt Nam tham gia khảo sát đã dùng AI để hỗ trợ học tập. PISA là chương trình đánh giá học sinh 15 tuổi do Tổ chức Hợp tác và Phát triển Kinh tế (OECD) thực hiện.',
          'Cũng theo nguồn này, chỉ khoảng 70% học sinh được học cách đánh giá nội dung do AI tạo ra. Biết sử dụng công cụ mới là bước đầu. Người học còn cần biết đặt nghi vấn, đối chiếu thông tin và nhận ra câu trả lời thiếu căn cứ.',
        ],
      },
      {
        heading: 'Làm bài tốt hơn có đồng nghĩa với học tốt hơn?',
        paragraphs: [
          'Không phải lúc nào cũng vậy. Một thử nghiệm với gần 1.000 học sinh trung học tại Thổ Nhĩ Kỳ cho thấy điều này ở môn toán: khi luyện tập, nhóm dùng công cụ AI giống ChatGPT làm bài tốt hơn nhóm không dùng 48%. Khi thi không có AI, nhóm này lại kém nhóm không dùng 17%. Nhóm dùng AI gia sư, được thiết kế để hạn chế đưa sẵn đáp án, đạt điểm thi tương đương nhóm không dùng.',
          'Nghiên cứu chỉ thực hiện ở một môn, tại một trường, nên chưa thể suy rộng cho mọi trường hợp. Tuy vậy, kết quả gợi ý rằng hoàn thành bài tập và nắm được kiến thức là hai việc khác nhau. Nếu AI làm phần suy luận, học sinh có thể bỏ lỡ cơ hội rèn luyện chính năng lực đó.',
        ],
      },
      {
        heading: 'Bốn thói quen học cùng AI',
        paragraphs: [
          'Tự suy nghĩ trước. Học sinh viết ra cách hiểu hoặc hướng giải của mình rồi mới hỏi AI.',
          'Hỏi để được gợi ý. Thay vì xin đáp án, hãy đề nghị: “Gợi ý cho mình bước tiếp theo, đừng giải hộ”.',
          'Kiểm chứng thông tin. Đối chiếu nội dung quan trọng với sách giáo khoa hoặc nguồn đáng tin cậy.',
          'Giải thích lại bằng lời của mình. Nếu đóng máy mà vẫn trình bày được, người học đã hiểu bài chắc hơn.',
          'Phụ huynh không cần là chuyên gia công nghệ để đồng hành. Một câu hỏi như “Vì sao con tin câu trả lời này đúng?” đã có thể mở ra một cuộc trò chuyện có ích.',
        ],
      },
      {
        heading: 'Giáo dục AI đã vào trường học',
        paragraphs: [
          'Từ năm học 2026–2027, giáo dục AI được triển khai đại trà ở trường phổ thông, với nội dung cốt lõi 12 tiết mỗi lớp trong một năm học. Mục tiêu không chỉ là kỹ năng sử dụng, mà còn gồm tư duy phản biện, kiểm chứng thông tin và sử dụng AI an toàn, có trách nhiệm.',
          'Với học sinh muốn tìm hiểu sâu hơn, AI57 có lộ trình 6 module, bắt đầu từ Nền tảng AI và AI Tạo sinh. Chương trình hướng tới việc giúp người học làm chủ AI, không chỉ dùng AI.',
          'Công nghệ sẽ còn thay đổi nhanh. Thói quen tự suy nghĩ và kiểm chứng là hành trang học sinh có thể mang theo qua mọi công cụ.',
        ],
      },
    ],
  },
  {
    slug: 'trao-giai-cuoc-thi-sang-tao-tre-quoc-gia-ai-2026',
    title: 'Trao giải cuộc thi Sáng tạo trẻ quốc gia về AI 2026',
    excerpt:
      'Tối 28/11 tại Hà Nội, cuộc thi Sáng tạo trẻ quốc gia về AI khép lại mùa đầu tiên với hai giải Nhất thuộc về học sinh THPT chuyên Lê Quý Đôn (Đà Nẵng) và sinh viên Đại học Ngoại thương.',
    date: '2026-11-29',
    category: 'Giáo dục',
    coverImage: '/images/news/63.webp',
    sections: [
      {
        paragraphs: [
          'Tối 28/11/2026 tại Hà Nội, cuộc thi Sáng tạo trẻ quốc gia trong lĩnh vực trí tuệ nhân tạo (AI) đã khép lại mùa đầu tiên với hai giải Nhất, thuộc về học sinh Trường THPT chuyên Lê Quý Đôn (Đà Nẵng) và sinh viên Trường Đại học Ngoại thương.',
          'Cuộc thi do Trung ương Đoàn tổ chức, thu hút 839 thí sinh thuộc 359 đội. Người dự thi đến từ gần 300 trường học, cơ sở giáo dục tại 31/34 tỉnh, thành phố.',
        ],
      },
      {
        heading: 'Sàng lọc qua ba vòng',
        paragraphs: [
          'Sân chơi được chia thành ba bảng: bảng A cho học sinh THCS, bảng B cho học sinh THPT và bảng C cho sinh viên cao đẳng, đại học, học viện. Ở vòng loại quốc gia, ba bảng lần lượt có 158, 96 và 105 đội.',
          'Ban giám khảo chọn 204 đội vào vòng khu vực. Sau đó, 43 đội xuất sắc từ 11 tỉnh, thành phố giành quyền dự chung kết toàn quốc.',
        ],
      },
      {
        heading: 'Sáu giờ hoàn thiện sản phẩm',
        paragraphs: [
          'Trong hai ngày 27 và 28/11, 110 thí sinh bước vào vòng chung kết. Các đội thi theo hình thức Hackathon kéo dài 6 giờ, tự hoàn thiện sản phẩm rồi trình diễn, thuyết trình và bảo vệ trước hội đồng giám khảo.',
          'Đề thi chú trọng khả năng làm chủ công nghệ, sáng tạo, tư duy phản biện và giải quyết vấn đề thực tiễn. Sản phẩm dự thi hướng đến ứng dụng AI trong giáo dục, y tế, an toàn thông tin, dịch vụ công và môi trường.',
        ],
      },
      {
        heading: 'Hai đội giành giải Nhất',
        paragraphs: [
          'Ở bảng B, giải Nhất thuộc về đội AI4Youth gồm Trần Huỳnh Gia Khiêm và Nguyễn Đức Trí (Trường THPT chuyên Lê Quý Đôn). Ở bảng C, đội Vika của Trường Đại học Ngoại thương giành giải cao nhất, với ba thành viên Khương Thị Hà Vi, Phạm Thái Hà và Trần Tuấn Kiệt.',
          'Bên cạnh đó, ban tổ chức trao 7 giải Nhì, 14 giải Ba cùng các giải Khuyến khích.',
          'Theo ban tổ chức, cuộc thi nhằm tạo môi trường để học sinh, sinh viên nghiên cứu, ứng dụng AI, đồng thời phát hiện và bồi dưỡng tài năng trẻ. Đây cũng là hoạt động của Trung ương Đoàn góp phần thực hiện Nghị quyết 57-NQ/TW của Bộ Chính trị về khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số.',
        ],
      },
    ],
  },
  {
    slug: 'sau-gio-lam-san-pham-ai-san-choi-quoc-gia-dau-tien',
    title: 'Sáu giờ làm sản phẩm AI: Học sinh, sinh viên đua tài tại sân chơi quốc gia đầu tiên của Đoàn',
    excerpt:
      'Các đội chung kết phải hoàn thiện sản phẩm AI trong 6 giờ rồi thuyết trình, bảo vệ trước giám khảo. Hai giải Nhất thuộc về học sinh Đà Nẵng và sinh viên Đại học Ngoại thương.',
    date: '2026-11-30',
    category: 'Giáo dục',
    coverImage: '/images/news/64.webp',
    sections: [
      {
        paragraphs: [
          'Không dừng ở ý tưởng, các thí sinh vào chung kết phải hoàn thiện sản phẩm trí tuệ nhân tạo (AI) trong 6 giờ, rồi tự thuyết trình và bảo vệ trước giám khảo. Sau hai ngày tranh tài tại Hà Nội, một đội học sinh Đà Nẵng và một đội sinh viên Trường Đại học Ngoại thương giành giải Nhất.',
          'Tối 28/11, Cuộc thi Sáng tạo trẻ quốc gia trong lĩnh vực AI năm 2026 khép lại mùa đầu tiên. Cuộc thi do Trung ương Đoàn tổ chức, dành cho học sinh THCS, THPT và sinh viên cao đẳng, đại học, học viện. Mùa giải thu hút 359 đội với 839 thí sinh, đến từ gần 300 trường học, cơ sở giáo dục tại 31/34 tỉnh, thành phố.',
        ],
      },
      {
        heading: 'Sàng lọc qua từng vòng',
        paragraphs: [
          'Thí sinh tranh tài ở ba bảng: bảng A cho học sinh THCS, bảng B cho học sinh THPT và bảng C cho sinh viên.',
          'Ở vòng loại quốc gia, bảng A có 158 đội, bảng B có 96 đội và bảng C có 105 đội. Vòng khu vực lần lượt còn 80, 49 và 75 đội. Chung kết có 14 đội bảng A, 14 đội bảng B và 15 đội bảng C, tổng cộng 43 đội từ vòng khu vực 204 đội.',
          'Một điểm đáng chú ý là giám khảo gửi nhận xét về điểm mạnh, hạn chế và hướng hoàn thiện sản phẩm cho tất cả đội có hồ sơ dự thi. Kết thúc vòng khu vực, ban tổ chức xét giải cho 182 đội, gồm 43 giải Nhất, 54 giải Nhì, 65 giải Ba và 20 giải Khuyến khích.',
        ],
      },
      {
        heading: 'Không chỉ nộp sản phẩm',
        paragraphs: [
          'Tại vòng khu vực, mỗi nhóm đối tượng nhận một thử thách khác nhau. Học sinh ở bảng A và B cải tiến sản phẩm dựa trên góp ý của giám khảo. Sinh viên bảng C giải một bài toán mới để chứng minh khả năng vận dụng kiến thức và làm chủ công nghệ.',
          'Cả ba bảng đều có phần phỏng vấn chuyên môn. Mục đích là xác minh thí sinh thực sự nắm được sản phẩm của mình đến đâu.',
        ],
      },
      {
        heading: 'Sáu giờ ở vòng chung kết',
        paragraphs: [
          'Trong hai ngày 27 và 28/11, 110 thí sinh thuộc 43 đội từ 11 tỉnh, thành phố bước vào vòng chung kết. Theo thể thức Hackathon, các đội có 6 giờ để thực hiện nhiệm vụ, hoàn thiện sản phẩm, sau đó trình diễn và bảo vệ trước hội đồng giám khảo.',
          'Bài thi chú trọng khả năng làm chủ công nghệ, sáng tạo, tư duy phản biện và giải quyết vấn đề thực tiễn. Các sản phẩm trong cuộc thi hướng đến giáo dục, y tế, an toàn thông tin, dịch vụ công và môi trường.',
        ],
      },
      {
        heading: 'Những cái tên dẫn đầu',
        paragraphs: [
          'Ban tổ chức trao 2 giải Nhất, 7 giải Nhì, 14 giải Ba và các giải Khuyến khích.',
          'Ở bảng B, hai học sinh Trần Huỳnh Gia Khiêm và Nguyễn Đức Trí (đội AI4Youth, Trường THPT chuyên Lê Quý Đôn, Đà Nẵng) giành giải Nhất.',
          'Ở bảng C, giải Nhất thuộc về đội Vika của Trường Đại học Ngoại thương, gồm Khương Thị Hà Vi, Phạm Thái Hà và Trần Tuấn Kiệt. Theo nhà trường, dự án của đội là ứng dụng huấn luyện thể dục tại nhà. Ứng dụng dùng camera điện thoại nhận diện tư thế, phát hiện lỗi kỹ thuật và nhắc người tập bằng giọng nói tiếng Việt.',
        ],
      },
      {
        heading: 'Lời khuyên sau cuộc thi',
        paragraphs: [
          'PGS.TS Phạm Ngọc Hùng, Chủ tịch Hội đồng Giám khảo, nhận định sản phẩm ở bảng C nổi trội và đồng đều hơn nhờ sinh viên đã có nền tảng chuyên môn. Ông cho rằng các đội cần tiếp tục hoàn thiện sản phẩm, tiếp thu góp ý của chuyên gia và nâng cao năng lực làm chủ công nghệ.',
          'Cuộc thi là một hoạt động của Trung ương Đoàn nhằm thực hiện Nghị quyết 57-NQ/TW của Bộ Chính trị, đồng thời phát hiện, bồi dưỡng tài năng trẻ về AI, khoa học dữ liệu và công nghệ số.',
        ],
      },
    ],
  },
]

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((item) => item.slug === slug)
}

export function formatNewsDate(date: string): string {
  const d = new Date(date + 'T00:00:00')
  return d.toLocaleDateString('vi-VN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
