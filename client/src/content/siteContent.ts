export type Language = "vi" | "en";

export type Localized = Record<Language, string>;

export const contact = {
  phone: "0993296629",
  phoneHref: "tel:0993296629",
  email: "luat.veritas@gmail.com",
  address: {
    vi: "N43B1 Nguyễn Du, Thường Tín, Hà Nội",
    en: "N43B1 Nguyen Du Street, Thuong Tin, Hanoi, Vietnam",
  },
};

export const content = {
  brand: "Veritas",
  navigation: {
    home: { vi: "Trang chủ", en: "Home" },
    about: { vi: "Giới thiệu", en: "About" },
    services: { vi: "Lĩnh vực hoạt động", en: "Practice Areas" },
    team: { vi: "Đội ngũ", en: "Our Team" },
    insights: { vi: "Cẩm nang pháp lý", en: "Legal Insights" },
    faq: { vi: "Câu hỏi thường gặp", en: "FAQs" },
    contact: { vi: "Liên hệ", en: "Contact" },
    admin: { vi: "Quản trị", en: "Administration" },
  },
  hero: {
    eyebrow: { vi: "VERITAS · CÔNG LÝ TRÊN NỀN TẢNG SỰ THẬT", en: "VERITAS · JUSTICE GROUNDED IN TRUTH" },
    title: {
      vi: "Sự minh bạch trong pháp lý. Sự vững tâm cho mỗi quyết định.",
      en: "Clarity in law. Confidence in every decision.",
    },
    description: {
      vi: "Veritas Law Firm đồng hành cùng cá nhân và tổ chức bằng tư duy pháp lý sắc bén, tinh thần trách nhiệm và cam kết bảo vệ quyền, lợi ích hợp pháp của khách hàng.",
      en: "Veritas Law Firm stands beside individuals and organisations with precise legal thinking, unwavering responsibility, and a commitment to safeguarding every client’s lawful rights and interests.",
    },
    primaryCta: { vi: "Yêu cầu tư vấn", en: "Request a consultation" },
    secondaryCta: { vi: "Gọi luật sư ngay", en: "Call a lawyer now" },
    founderLabel: { vi: "Luật sư Đăng Dương · Founder", en: "Dang Duong · Founder" },
    founderQuote: {
      vi: "“Niềm tin được xây dựng từ sự thật, năng lực và trách nhiệm.”",
      en: "“Trust is built on truth, capability, and responsibility.”",
    },
  },
  credibility: [
    { vi: "Tận tâm bảo vệ quyền và lợi ích hợp pháp", en: "Dedicated to protecting lawful rights and interests" },
    { vi: "Tư duy chiến lược, giải pháp minh bạch", en: "Strategic thinking and transparent solutions" },
    { vi: "Đồng hành từ tư vấn đến tranh tụng", en: "Support from counsel through advocacy" },
  ],
  about: {
    eyebrow: { vi: "VỀ VERITAS LAW FIRM", en: "ABOUT VERITAS LAW FIRM" },
    title: { vi: "Nền tảng pháp lý vững chắc cho những việc hệ trọng.", en: "A sound legal foundation for matters that matter." },
    introduction: {
      vi: "Veritas Law Firm được xây dựng với định hướng trở thành đối tác pháp lý đáng tin cậy của khách hàng trong các quyết định có ảnh hưởng dài hạn. Chúng tôi đề cao sự chính trực, chuẩn bị kỹ lưỡng và đối thoại rõ ràng để mỗi phương án pháp lý đều có cơ sở vững chắc.",
      en: "Veritas Law Firm was built to be a trusted legal partner for decisions with long-term consequence. We value integrity, careful preparation, and clear dialogue so that every legal course of action rests on a sound foundation.",
    },
    historyTitle: { vi: "Hành trình hình thành", en: "Our foundation" },
    history: {
      vi: "Từ kinh nghiệm thực tiễn trong tư vấn, tranh tụng và giải quyết các vấn đề pháp lý phức tạp, Veritas được thành lập để mang đến dịch vụ pháp lý chỉn chu, hiệu quả và gần gũi với nhu cầu thật của từng thân chủ.",
      en: "Drawing on practical experience in advisory work, advocacy, and complex dispute resolution, Veritas was established to deliver thoughtful, effective legal services shaped around the real needs of every client.",
    },
    pillars: [
      {
        title: { vi: "Tầm nhìn", en: "Vision" },
        description: { vi: "Trở thành điểm tựa pháp lý đáng tin cậy cho khách hàng trong hành trình tiếp cận công lý và phát triển bền vững.", en: "To be a trusted legal anchor for clients pursuing justice and sustainable growth." },
      },
      {
        title: { vi: "Sứ mệnh", en: "Mission" },
        description: { vi: "Cung cấp giải pháp pháp lý rõ ràng, chủ động và phù hợp với từng bối cảnh, luôn đặt quyền lợi hợp pháp của khách hàng ở vị trí trung tâm.", en: "To provide clear, proactive, context-appropriate legal solutions while keeping clients’ lawful interests at the centre of every engagement." },
      },
      {
        title: { vi: "Giá trị cốt lõi", en: "Core values" },
        description: { vi: "Chính trực trong nguyên tắc; tận tâm trong phục vụ; vững vàng trong chuyên môn; minh bạch trong giao tiếp.", en: "Integrity in principle; dedication in service; rigour in expertise; transparency in communication." },
      },
    ],
  },
  services: {
    eyebrow: { vi: "LĨNH VỰC HÀNH NGHỀ", en: "PRACTICE AREAS" },
    title: { vi: "Năng lực pháp lý toàn diện, định hướng theo lợi ích của khách hàng.", en: "Comprehensive legal capability, directed by client interests." },
    intro: { vi: "Mỗi vụ việc đều được tiếp cận bằng đánh giá thận trọng, chiến lược rõ ràng và kế hoạch hành động phù hợp với bối cảnh pháp lý cụ thể.", en: "Every engagement begins with careful assessment, a clear strategy, and an action plan tailored to its specific legal context." },
    items: [
      {
        number: "01",
        title: { vi: "Tố tụng hình sự", en: "Criminal proceedings" },
        description: { vi: "Tham gia tố tụng với tư cách người bào chữa cho người bị tạm giữ, bị can, bị cáo; đồng thời bảo vệ quyền và lợi ích hợp pháp của người bị hại, nguyên đơn dân sự, bị đơn dân sự và người có quyền lợi, nghĩa vụ liên quan.", en: "Participating as defence counsel for detained persons, suspects, and accused persons; and protecting the lawful rights and interests of victims, civil claimants, civil defendants, and related parties." },
      },
      {
        number: "02",
        title: { vi: "Tố tụng dân sự, thương mại, lao động và hành chính", en: "Civil, commercial, labour and administrative proceedings" },
        description: { vi: "Đại diện hoặc bảo vệ quyền, lợi ích hợp pháp của các bên trong tranh chấp dân sự, hôn nhân và gia đình, kinh doanh, thương mại, lao động, hành chính và các việc theo quy định pháp luật.", en: "Representing or protecting the lawful rights and interests of parties in civil, family, business, commercial, labour, administrative disputes, and other matters permitted by law." },
      },
      {
        number: "03",
        title: { vi: "Tư vấn pháp luật", en: "Legal advisory" },
        description: { vi: "Đánh giá rủi ro, làm rõ quy định áp dụng và đề xuất phương án xử lý có căn cứ để khách hàng chủ động trong các quyết định quan trọng.", en: "Assessing risk, clarifying applicable rules, and recommending well-grounded options so clients can act proactively in important decisions." },
      },
      {
        number: "04",
        title: { vi: "Đại diện ngoài tố tụng", en: "Non-litigation representation" },
        description: { vi: "Đại diện cho khách hàng thực hiện các công việc liên quan đến pháp luật, hỗ trợ đàm phán, trao đổi và bảo vệ vị thế pháp lý trong các giao dịch phù hợp.", en: "Representing clients in legally related matters, supporting negotiations, communications, and the protection of legal standing in appropriate transactions." },
      },
      {
        number: "05",
        title: { vi: "Dịch vụ pháp lý khác", en: "Other legal services" },
        description: { vi: "Cung cấp các dịch vụ pháp lý khác theo quy định của pháp luật, trên cơ sở đánh giá cẩn trọng phạm vi công việc, điều kiện áp dụng và nhu cầu thực tế của khách hàng.", en: "Providing other legal services in accordance with law, following a careful review of scope, applicable conditions, and the client’s practical needs." },
      },
    ],
  },
  founder: {
    eyebrow: { vi: "ĐỘI NGŨ", en: "OUR TEAM" },
    name: "Đăng Dương",
    role: { vi: "Luật sư · Founder of Veritas Law Firm", en: "Attorney · Founder of Veritas Law Firm" },
    title: { vi: "Một người đồng hành pháp lý tận tâm, vững vàng và minh bạch.", en: "A dedicated, steadfast, and transparent legal partner." },
    biography: {
      vi: "Luật sư Đăng Dương là chuyên gia pháp lý giàu kinh nghiệm thực tiễn, tập trung vào các vấn đề dân sự, hình sự, tranh tụng tại Tòa án và tư vấn chiến lược phòng ngừa rủi ro cho doanh nghiệp. Với tư duy pháp lý nhạy bén và sự chuẩn bị kỹ lưỡng, luật sư luôn hướng đến giải pháp rõ ràng, phù hợp và bảo vệ tối đa quyền, lợi ích hợp pháp của thân chủ.",
      en: "Attorney Dang Duong is a legal professional with extensive practical experience across civil and criminal matters, courtroom advocacy, and strategic risk-prevention counsel for businesses. With incisive legal thinking and thorough preparation, he pursues clear, appropriate solutions that safeguard clients’ lawful rights and interests to the fullest extent." },
    credentials: [
      { vi: "Tranh tụng và bảo vệ quyền lợi hợp pháp", en: "Advocacy and protection of lawful interests" },
      { vi: "Tư vấn chiến lược và phòng ngừa rủi ro", en: "Strategic counsel and risk prevention" },
      { vi: "Dân sự, hình sự và giải quyết tranh chấp", en: "Civil, criminal and dispute resolution matters" },
    ],
  },
  consultation: {
    eyebrow: { vi: "BẮT ĐẦU TRAO ĐỔI", en: "START A CONVERSATION" },
    title: { vi: "Hãy để Veritas lắng nghe vấn đề pháp lý của bạn.", en: "Let Veritas understand your legal concern." },
    description: { vi: "Gửi thông tin ban đầu để đội ngũ của chúng tôi tiếp nhận và liên hệ lại trong thời gian phù hợp. Thông tin cung cấp được tiếp nhận với sự thận trọng cần thiết.", en: "Share initial information so our team can review your request and respond at an appropriate time. The information you provide is handled with the discretion it deserves." },
    name: { vi: "Họ và tên", en: "Full name" },
    phone: { vi: "Số điện thoại liên hệ", en: "Telephone number" },
    message: { vi: "Nội dung cần hỗ trợ", en: "How can we help?" },
    submit: { vi: "Gửi yêu cầu tư vấn", en: "Send consultation request" },
    success: { vi: "Yêu cầu của quý khách đã được tiếp nhận. Veritas sẽ liên hệ lại trong thời gian phù hợp.", en: "Your request has been received. Veritas will contact you at an appropriate time." },
    privacy: { vi: "Khi gửi biểu mẫu, quý khách xác nhận đã đọc Chính sách bảo mật của Veritas.", en: "By sending this form, you acknowledge that you have read Veritas’s Privacy Policy." },
  },
  insights: {
    eyebrow: { vi: "TIN TỨC & CẨM NANG PHÁP LÝ", en: "NEWS & LEGAL INSIGHTS" },
    title: { vi: "Kiến thức thực tiễn cho những quyết định có cơ sở.", en: "Practical knowledge for well-grounded decisions." },
    description: { vi: "Các bài viết do Veritas biên tập nhằm hỗ trợ khách hàng hiểu rõ hơn về những vấn đề pháp lý thường gặp.", en: "Articles curated by Veritas to help clients better understand common legal matters." },
    empty: { vi: "Cẩm nang pháp lý đang được Veritas cập nhật. Vui lòng quay lại trong thời gian tới.", en: "Veritas is currently updating its legal insights. Please revisit this section soon." },
    readMore: { vi: "Đọc bài viết", en: "Read insight" },
    back: { vi: "Quay lại cẩm nang", en: "Back to insights" },
  },
  faq: {
    eyebrow: { vi: "CÂU HỎI THƯỜNG GẶP", en: "FREQUENTLY ASKED QUESTIONS" },
    title: { vi: "Thông tin khởi đầu cho một cuộc trao đổi đúng trọng tâm.", en: "A considered starting point for the right conversation." },
    items: [
      { question: { vi: "Tôi nên chuẩn bị gì trước khi trao đổi với luật sư?", en: "What should I prepare before speaking with an attorney?" }, answer: { vi: "Quý khách nên chuẩn bị các tài liệu, mốc thời gian, thông tin liên quan và câu hỏi trọng tâm. Việc cung cấp thông tin đầy đủ, trung thực giúp quá trình đánh giá ban đầu hiệu quả hơn.", en: "Please prepare relevant documents, timelines, background information, and your key questions. Complete and accurate information enables a more effective initial assessment." } },
      { question: { vi: "Veritas có hỗ trợ vụ việc ngoài Hà Nội không?", en: "Can Veritas assist with matters outside Hanoi?" }, answer: { vi: "Tùy tính chất vụ việc và phạm vi công việc, Veritas sẽ trao đổi cụ thể về phương án hỗ trợ phù hợp. Vui lòng gửi yêu cầu tư vấn hoặc liên hệ hotline để được tiếp nhận thông tin ban đầu.", en: "Depending on the matter and scope of work, Veritas will discuss an appropriate support arrangement. Please submit a consultation request or contact our hotline for an initial discussion." } },
      { question: { vi: "Chi phí dịch vụ pháp lý được xác định như thế nào?", en: "How are legal fees determined?" }, answer: { vi: "Chi phí được trao đổi dựa trên phạm vi công việc, tính chất pháp lý, mức độ phức tạp và yêu cầu thực tế của vụ việc. Các nội dung cần thiết sẽ được làm rõ trước khi triển khai dịch vụ.", en: "Fees are discussed based on the scope of work, legal nature, complexity, and practical requirements of the matter. The necessary terms will be clarified before services begin." } },
      { question: { vi: "Thông tin tôi gửi có được bảo mật không?", en: "Will the information I submit remain confidential?" }, answer: { vi: "Veritas tiếp nhận thông tin với sự thận trọng và chỉ sử dụng cho mục đích xem xét, liên hệ về yêu cầu tư vấn của quý khách, phù hợp với Chính sách bảo mật được công bố trên website.", en: "Veritas handles submitted information with care and uses it only to review and follow up on your consultation request, in accordance with the Privacy Policy published on this website." } },
    ],
  },
  contact: {
    eyebrow: { vi: "LIÊN HỆ", en: "CONTACT" },
    title: { vi: "MỘT CUỘC TRAO ĐỔI CÓ THỂ MỞ RA MỘT HƯỚNG ĐI RÕ RÀNG HƠN.", en: "ONE CONVERSATION CAN OPEN A CLEARER PATH FORWARD." },
    hoursLabel: { vi: "Thời gian tiếp nhận", en: "Consultation hours" },
    hours: { vi: "Vui lòng liên hệ trước để sắp xếp lịch hẹn phù hợp.", en: "Please contact us in advance to arrange a suitable appointment." },
    addressLabel: { vi: "Văn phòng", en: "Office" },
    quickLabel: { vi: "Trao đổi nhanh", en: "Quick contact" },
  },
  legal: {
    privacy: {
      title: { vi: "Chính sách bảo mật", en: "Privacy Policy" },
      body: { vi: "Veritas tiếp nhận các dữ liệu liên hệ do quý khách chủ động cung cấp qua biểu mẫu, gồm họ tên, số điện thoại và nội dung cần hỗ trợ. Dữ liệu được sử dụng để tiếp nhận, phản hồi yêu cầu tư vấn và vận hành dịch vụ. Chúng tôi không công bố thông tin này cho mục đích không liên quan đến yêu cầu của quý khách, trừ trường hợp cần thiết theo quy định pháp luật.", en: "Veritas receives contact data that you voluntarily provide through the form, including your name, telephone number, and support request. This data is used to receive and respond to consultation requests and operate our services. We do not disclose this information for purposes unrelated to your request, except where required by law." },
    },
    terms: {
      title: { vi: "Điều khoản sử dụng", en: "Terms of Use" },
      body: { vi: "Việc truy cập và sử dụng website này đồng nghĩa với việc quý khách đồng ý sử dụng nội dung một cách hợp pháp, thiện chí và phù hợp với các điều khoản được công bố. Nội dung, nhãn hiệu và tài sản trí tuệ trên website thuộc quyền sử dụng hợp pháp của Veritas hoặc chủ thể có quyền liên quan.", en: "By accessing and using this website, you agree to use its content lawfully, in good faith, and in accordance with the published terms. Content, trademarks, and intellectual property on this website are used lawfully by Veritas or the relevant rights holders." },
    },
    disclaimer: {
      title: { vi: "Tuyên bố miễn trừ trách nhiệm", en: "Legal Disclaimer" },
      body: { vi: "Nội dung trên website được cung cấp nhằm mục đích thông tin chung và không cấu thành ý kiến tư vấn pháp lý cho bất kỳ tình huống cụ thể nào. Quý khách nên liên hệ trực tiếp với Veritas để được xem xét thông tin và tư vấn phù hợp với hoàn cảnh thực tế.", en: "Content on this website is provided for general informational purposes only and does not constitute legal advice for any particular situation. Please contact Veritas directly so that relevant information can be assessed and advice tailored to your circumstances can be provided." },
    },
  },
  footer: {
    rights: { vi: "Bản quyền thuộc Veritas Law Firm.", en: "Copyright Veritas Law Firm." },
    mobileCall: { vi: "Gọi ngay", en: "Call now" },
  },
};
