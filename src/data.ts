import { Translations, Language } from './types';

export const BUSINESS_INFO = {
  website: 'https://shopdino.id.vn/',
  phone: '0768850193',
  phoneDisplay: '0768 850 193',
  zalo: '0768850193'
};

export const MARQUEE_ROW_1 = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif'
];

export const MARQUEE_ROW_2 = [
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif'
];

export const CORNER_IMAGES = {
  topLeftMoon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  bottomLeftObj: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  topRightLego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  bottomRightGrp: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png'
};

export const HERO_PORTRAIT = 'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png';

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'en', label: 'English' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'zh', label: '中文' }
];

export const TRANSLATIONS: Record<Language, Translations> = {
  vi: {
    nav: {
      about: 'Giới Thiệu',
      price: 'Bảng Giá',
      projects: 'Dự Án',
      contact: 'Liên Hệ'
    },
    hero: {
      heading: "Hi, i'm dino",
      description: 'một nhà sáng tạo 3d tràn đầy nhiệt huyết tạo ra những dự án nổi bật và đáng nhớ',
      portraitAlt: 'Chân dung Dino 3D Creator'
    },
    about: {
      heading: 'Về Tôi',
      text: 'Với hơn năm năm kinh nghiệm trong lĩnh vực thiết kế, tôi tập trung vào xây dựng thương hiệu, thiết kế website và trải nghiệm người dùng. Tôi yêu thích việc đồng hành cùng các doanh nghiệp muốn tạo sự khác biệt và xây dựng hình ảnh chuyên nghiệp. Hãy cùng nhau tạo nên những điều tuyệt vời.'
    },
    services: {
      heading: 'Dịch Vụ',
      items: [
        {
          id: 's1',
          number: '01',
          name: 'Thiết Kế 3D',
          description: 'Tạo các vật thể, nhân vật hoặc môi trường chi tiết được điều chỉnh cho các nhu cầu cụ thể của khách hàng, lý tưởng cho trò chơi, sản phẩm và mô phỏng trực quan.'
        },
        {
          id: 's2',
          number: '02',
          name: 'Kết Xuất Hình Ảnh',
          description: 'Các kết xuất hình ảnh chất lượng cao, chân thực hiển thị các thiết kế với ánh sáng, kết cấu và vật liệu tùy chỉnh để đưa các ý tưởng vào cuộc sống.'
        },
        {
          id: 's3',
          number: '03',
          name: 'Thiết Kế Chuyển Động',
          description: 'Các hoạt ảnh năng động và đồ họa chuyển động giúp tăng thêm năng lượng và truyền tải câu chuyện cho thương hiệu, sản phẩm và trải nghiệm kỹ thuật số.'
        },
        {
          id: 's4',
          number: '04',
          name: 'Nhận Diện Thương Hiệu',
          description: 'Xây dựng các bộ nhận diện hình ảnh nhất quán -- từ logo đến toàn bộ hệ thống thương hiệu -- để truyền đi một thông điệp rõ ràng và đáng nhớ.'
        },
        {
          id: 's5',
          number: '05',
          name: 'Thiết Thiết Kế Website',
          description: 'Thiết kế các trang web sạch sẽ, hiện đại và tập trung vào chuyển đổi với sự chú ý tỉ mỉ đến bố cục, kiểu chữ và trải nghiệm người dùng.'
        }
      ]
    },
    projects: {
      heading: 'Dự Án',
      liveProjectLabel: 'Xem Dự Án',
      items: [
        {
          id: 'p1',
          number: '01',
          category: 'Khách hàng',
          name: 'Nextlevel Studio',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p2',
          number: '02',
          category: 'Cá nhân',
          name: 'Aura Brand Identity',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p3',
          number: '03',
          category: 'Khách hàng',
          name: 'Solaris Digital',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        }
      ]
    },
    footer: {
      websiteLabel: 'Trang web',
      phoneLabel: 'Điện thoại / Zalo',
      connectWithMe: 'KẾT NỐI VỚI DINO',
      copyright: 'Bản quyền © 2026 SHOP DINO. Đã đăng ký bản quyền.'
    },
    buttons: {
      contactMe: 'Liên Hệ Ngay',
      liveProject: 'Xem Dự Án'
    }
  },
  en: {
    nav: {
      about: 'About',
      price: 'Price',
      projects: 'Projects',
      contact: 'Contact'
    },
    hero: {
      heading: "Hi, i'm dino",
      description: 'a 3d creator driven by crafting striking and unforgettable projects',
      portraitAlt: 'Portrait of Dino 3D Creator'
    },
    about: {
      heading: 'About me',
      text: "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"
    },
    services: {
      heading: 'Services',
      items: [
        {
          id: 's1',
          number: '01',
          name: '3D Modeling',
          description: 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.'
        },
        {
          id: 's2',
          number: '02',
          name: 'Rendering',
          description: 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.'
        },
        {
          id: 's3',
          number: '03',
          name: 'Motion Design',
          description: 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.'
        },
        {
          id: 's4',
          number: '04',
          name: 'Branding',
          description: 'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.'
        },
        {
          id: 's5',
          number: '05',
          name: 'Web Design',
          description: 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.'
        }
      ]
    },
    projects: {
      heading: 'Project',
      liveProjectLabel: 'Live Project',
      items: [
        {
          id: 'p1',
          number: '01',
          category: 'Client',
          name: 'Nextlevel Studio',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p2',
          number: '02',
          category: 'Personal',
          name: 'Aura Brand Identity',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p3',
          number: '03',
          category: 'Client',
          name: 'Solaris Digital',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        }
      ]
    },
    footer: {
      websiteLabel: 'Website',
      phoneLabel: 'Phone / Zalo',
      connectWithMe: 'CONNECT WITH DINO',
      copyright: 'Copyright © 2026 SHOP DINO. All rights reserved.'
    },
    buttons: {
      contactMe: 'Contact Me',
      liveProject: 'Live Project'
    }
  },
  ja: {
    nav: {
      about: '紹介',
      price: '価格',
      projects: 'プロジェクト',
      contact: '連絡'
    },
    hero: {
      heading: "Hi, i'm dino",
      description: '印象的で忘れられないプロジェクトの作成に情熱を注ぐ3Dクリエイター',
      portraitAlt: 'ディノ3Dクリエーターの肖像'
    },
    about: {
      heading: '私について',
      text: 'デザインにおいて5年以上の経験を持ち、ブランディング、ウェブデザイン、ユーザーエクスペリエンスに注力しています。際立ち、最高のイメージを提示することを目指す企業とのコラボレーションを心から楽しんでいます。一緒に素晴らしいものを築き上げましょう！'
    },
    services: {
      heading: 'サービス',
      items: [
        {
          id: 's1',
          number: '01',
          name: '3Dモデリング',
          description: 'ゲーム、製品、ビジュアライゼーションに最適な、クライアントの特定のニーズに合わせた詳細なオブジェクト、キャラクター、または環境の作成。'
        },
        {
          id: 's2',
          number: '02',
          name: 'レンダリング',
          description: 'カスタムの照明、テクスチャ、マテリアルを使用してデザインを演出し、コンセプトに命を吹き込む高品質でリアルなレンダリング。'
        },
        {
          id: 's3',
          number: '03',
          name: 'モーションデザイン',
          description: 'ブランド、製品、デジタル体験にエネルギーとストーリーテリングを吹き込むダイナミックなアニメーションとモーショングラフィックス。'
        },
        {
          id: 's4',
          number: '04',
          name: 'ブランディング',
          description: 'ロゴからフルブランドシステムまで、明確で印象的な存在感を伝える、一貫性のあるビジュアルアイデンティティの創出。'
        },
        {
          id: 's5',
          number: '05',
          name: 'ウェブデザイン',
          description: 'レイアウト、タイポグラフィ、ユーザーエクスペリエンスにこだわり、クリーンでモダン、かつコンバージョン重視のウェブサイトを構築。'
        }
      ]
    },
    projects: {
      heading: '開発実績',
      liveProjectLabel: '詳細を見る',
      items: [
        {
          id: 'p1',
          number: '01',
          category: 'クライアント',
          name: 'Nextlevel Studio',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p2',
          number: '02',
          category: '個人開発',
          name: 'Aura Brand Identity',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p3',
          number: '03',
          category: 'クライアント',
          name: 'Solaris Digital',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        }
      ]
    },
    footer: {
      websiteLabel: 'ウェブサイト',
      phoneLabel: '電話 / Zalo',
      connectWithMe: 'DINOとつながる',
      copyright: 'Copyright © 2026 SHOP DINO. All rights reserved.'
    },
    buttons: {
      contactMe: '今すぐ連絡',
      liveProject: 'プロジェクトを見る'
    }
  },
  ko: {
    nav: {
      about: '소개',
      price: '가격',
      projects: '프로젝트',
      contact: '연락처'
    },
    hero: {
      heading: "Hi, i'm dino",
      description: '인상적이고 잊지 못할 프로젝트를 만드는 데 열정을 쏟는 3D 크리에이터',
      portraitAlt: 'Dino 3D 크리에이터의 초상'
    },
    about: {
      heading: '소개',
      text: '5년 이상의 디자인 경력으로 브랜딩, 웹 디자인, 사용자 경험에 초점을 맞추고 있습니다. 차별화를 꾀하고 최고의 이미지를 보여주고자 하는 기업들과 함께 고민하고 일하는 것을 무척 좋아합니다. 우리 함께 놀라운 결과물을 만들어봐요!'
    },
    services: {
      heading: '서비스',
      items: [
        {
          id: 's1',
          number: '01',
          name: '3D 모델링',
          description: '게임, 제품 및 시각화에 적합한 고객의 구체적인 요구에 맞춘 상세한 오브젝트, 캐릭터 또는 환경 제작.'
        },
        {
          id: 's2',
          number: '02',
          name: '렌더링',
          description: '아이디어를 현실로 구현하기 위해 맞춤형 조명, 텍스처, 원 자재로 디자인을 보여주는 고품질 실사 렌더링.'
        },
        {
          id: 's3',
          number: '03',
          name: '모션 디자인',
          description: '브랜드, 제품 및 디지털 경험에 생동감과 스토리텔링을 불어넣는 역동적인 애니메이션과 모션 그래픽.'
        },
        {
          id: 's4',
          number: '04',
          name: '브랜딩',
          description: '명확하고 기억에 남을 만한 존재감을 전달하는 로고에서부터 전체 브랜드 시스템에 이르는 통일감 있는 비주얼 아이덴티티 구축.'
        },
        {
          id: 's5',
          number: '05',
          name: '웹 디자인',
          description: '레이아웃, 타이포그래피, 사용자 경험을 세심하게 고려하여 깔끔하고 모던하며 전환율이 높은 웹사이트 디자인.'
        }
      ]
    },
    projects: {
      heading: '프로젝트',
      liveProjectLabel: '상세 보기',
      items: [
        {
          id: 'p1',
          number: '01',
          category: '클라이언트',
          name: 'Nextlevel Studio',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p2',
          number: '02',
          category: '개인 작업',
          name: 'Aura Brand Identity',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p3',
          number: '03',
          category: '클라이언트',
          name: 'Solaris Digital',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        }
      ]
    },
    footer: {
      websiteLabel: '웹사이트',
      phoneLabel: '전화 / Zalo',
      connectWithMe: 'DINO와 연결',
      copyright: 'Copyright © 2026 SHOP DINO. All rights reserved.'
    },
    buttons: {
      contactMe: '문의하기',
      liveProject: '프로젝트 보기'
    }
  },
  zh: {
    nav: {
      about: '关于',
      price: '价格',
      projects: '项目',
      contact: '联系'
    },
    hero: {
      heading: "Hi, i'm dino",
      description: '一个致力于打造引人注目且令人难忘的项目的设计师',
      portraitAlt: 'Dino 3D 创作者肖像'
    },
    about: {
      heading: '关于我',
      text: '拥有五年以上的设计经验，我专注于品牌设计、网页设计和用户体验。我非常享受与那些旨在脱颖而出并展示最佳形象的企业合作。让我们一起创造令人赞叹的作品吧！'
    },
    services: {
      heading: '服务',
      items: [
        {
          id: 's1',
          number: '01',
          name: '3D 建模',
          description: '根据客户的具体需求定制详细的对象、角色或环境，非常适合游戏、产品和可视化展示。'
        },
        {
          id: 's2',
          number: '02',
          name: '渲染',
          description: '高质量、逼真的渲染，通过定制光影、纹理和材质展示设计，将概念转化为现实。'
        },
        {
          id: 's3',
          number: '03',
          name: '动态设计',
          description: '动态的动画和运动图形，为品牌、产品和数字体验增添活力与故事感。'
        },
        {
          id: 's4',
          number: '04',
          name: '品牌设计',
          description: '精心打造统一的视觉形象 —— 从标志到完整的品牌系统 —— 传递清晰且令人难忘的品牌价值。'
        },
        {
          id: 's5',
          number: '05',
          name: '网页设计',
          description: '设计简洁、现代且注重转化率的网站，关注布局、排版和用户体验。'
        }
      ]
    },
    projects: {
      heading: '项目',
      liveProjectLabel: '查看项目',
      items: [
        {
          id: 'p1',
          number: '01',
          category: '客户',
          name: 'Nextlevel Studio',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p2',
          number: '02',
          category: '个人项目',
          name: 'Aura Brand Identity',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        },
        {
          id: 'p3',
          number: '03',
          category: '客户',
          name: 'Solaris Digital',
          col1Image1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
          col1Image2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
          col2Image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
          projectUrl: 'https://shopdino.id.vn/'
        }
      ]
    },
    footer: {
      websiteLabel: '网址',
      phoneLabel: '电话 / Zalo',
      connectWithMe: '与 DINO 建立联系',
      copyright: 'Copyright © 2026 SHOP DINO. 最终解释权归 SHOP DINO 所有。'
    },
    buttons: {
      contactMe: '立即联系',
      liveProject: '查看项目'
    }
  }
};
