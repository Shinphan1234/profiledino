import React, { useState } from 'react';
import { Translations, Language } from '../types';
import { BUSINESS_INFO } from '../data';
import ContactButton from './ContactButton';
import FadeIn from './FadeIn';
import { 
  Phone, 
  Globe, 
  MessageSquare, 
  Send, 
  Check, 
  ArrowUpRight, 
  Mail 
} from 'lucide-react';

interface FooterSectionProps {
  t: Translations;
  currentLang: Language;
}

export default function FooterSection({ t, currentLang }: FooterSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact || !formData.message) return;

    setIsSending(true);
    // Simulate API request
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
      setFormData({ name: '', contact: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5100); // Reset toast
    }, 1100);
  };

  // Translations for internal elements
  const localTexts = {
    vi: {
      formTitle: 'Gửi Lời Nhắn Cho Dino',
      formDesc: 'Hãy trò chuyện về dự án tiếp theo của bạn! Hoặc bấm gọi / nhắn Zalo trực tiếp.',
      placeholderName: 'Tên của bạn',
      placeholderContact: 'Số điện thoại / Email của bạn',
      placeholderMessage: 'Bạn đang cần thiết kế hay mô phỏng ý tưởng gì?',
      sending: 'Đang gửi...',
      successTitle: 'Gửi lời nhắn thành công!',
      successDesc: 'Cảm ơn bạn đã liên hệ. Dino sẽ phản hồi lại ngay qua Zalo hoặc Số điện thoại của bạn!',
      quickLinks: 'Liên Kết Nhanh',
      services: 'Dịch Vụ',
      projects: 'Dự Án',
      backToTop: 'Về đầu trang'
    },
    en: {
      formTitle: 'Send a Message to Dino',
      formDesc: "Let's discuss your next project! Or call / message directly via Zalo.",
      placeholderName: 'Your Name',
      placeholderContact: 'Your Phone or Email address',
      placeholderMessage: 'What 3D ideas or project can we build together?',
      sending: 'Sending...',
      successTitle: 'Message sent successfully!',
      successDesc: 'Thank you for reaching out. Dino will contact you shortly!',
      quickLinks: 'Quick Links',
      services: 'Services',
      projects: 'Projects',
      backToTop: 'Back to top'
    },
    ja: {
      formTitle: 'ディノにメッセージを送る',
      formDesc: '次のプロジェクトについて話し合いましょう！または、お電話 / Zaloで直接お問い合わせください。',
      placeholderName: 'お名前',
      placeholderContact: 'お電話番号 / メールアドレス',
      placeholderMessage: 'どのような3D作品やプロジェクトをご検討中ですか？',
      sending: '送信中...',
      successTitle: 'メッセージを送信しました！',
      successDesc: 'お問い合わせありがとうございます。ディノよりご連絡いたします。',
      quickLinks: 'クイックリンク',
      services: 'サービス',
      projects: '実績',
      backToTop: 'トップへ戻る'
    },
    ko: {
      formTitle: 'Dino에게 메시지 보내기',
      formDesc: '다음 프로젝트에 대해 이야기를 나누어 보세요! 또는 전화 / Zalo로 직접 연락 주셔도 좋습니다.',
      placeholderName: '이름',
      placeholderContact: '연락처 (전화번호 / 이메일)',
      placeholderMessage: '어떤 3D 컨셉이나 외주 프로젝트가 필요하신가요?',
      sending: '전송 중...',
      successTitle: '성공적으로 전송되었습니다!',
      successDesc: '연락해 주셔서 감사합니다. 빠른 시일 내에 연락드리겠습니다!',
      quickLinks: '빠른 링크',
      services: '서비스',
      projects: '프로젝트',
      backToTop: '맨 위로'
    },
    zh: {
      formTitle: '给 Dino 发送留言',
      formDesc: '来聊聊您的下一个创意项目吧！或者也可以直接通过电话 / Zalo 与我建立联系。',
      placeholderName: '您的姓名',
      placeholderContact: '您的电话 / 邮箱地址',
      placeholderMessage: '您有什么 3D 构想或项目需要我协助设计吗？',
      sending: '正在发送...',
      successTitle: '留言发送成功！',
      successDesc: '感谢您的联系。Dino 将尽快与您取得联系！',
      quickLinks: '快捷链接',
      services: '服务',
      projects: '项目成果',
      backToTop: '回到顶部'
    }
  };

  const currentLocalText = localTexts[currentLang] || localTexts.vi;

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact-section" className="relative bg-[#0C0C0C] text-[#D7E2EA] pt-24 pb-12 px-5 sm:px-8 md:px-12 lg:px-16 border-t border-[#D7E2EA]/10 overflow-hidden z-20">
      {/* Dynamic Background Accents */}
      <div className="absolute right-[-10%] top-[-10%] w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] rounded-full bg-[#B600A8]/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-[-5%] bottom-[-5%] w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full bg-[#7621B0]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Business branding & Clickable Contacts (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-10 lg:space-y-16">
          <FadeIn delay={0.0} x={-40} y={0}>
            <div className="space-y-6">
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-white bg-linear-to-b from-[#BBCCD7] to-[#646973] bg-clip-text text-transparent inline-block">
                SHOP DINO
              </h2>
              <p className="text-[#D7E2EA]/70 text-base sm:text-lg uppercase tracking-wide max-w-md font-light leading-relaxed">
                {t.hero.description}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} x={-40} y={0} className="w-full">
            <div className="space-y-4">
              <p className="text-[#D7E2EA]/40 text-xs sm:text-sm uppercase tracking-widest font-semibold">
                {t.footer.connectWithMe}
              </p>
              
              <div className="flex flex-col gap-3">
                {/* Website contact */}
                <a 
                  href={BUSINESS_INFO.website}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/15 hover:border-[#B600A8]/50 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-[#B600A8]" />
                    <div className="flex flex-col">
                      <span className="text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest leading-none mb-1">
                        {t.footer.websiteLabel}
                      </span>
                      <span className="font-mono text-sm sm:text-base tracking-wide font-medium">
                        shopdino.id.vn
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </a>

                {/* Zalo / Phone Contact */}
                <a 
                  href={`https://zalo.me/${BUSINESS_INFO.zalo}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/15 hover:border-[#7621B0]/50 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#7621B0]" />
                    <div className="flex flex-col">
                      <span className="text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest leading-none mb-1">
                        {t.footer.phoneLabel}
                      </span>
                      <span className="font-mono text-sm sm:text-base tracking-wide font-medium">
                        {BUSINESS_INFO.phoneDisplay} (Zalo)
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold bg-[#7621B0]/20 text-[#D7E2EA] px-3 py-1.5 rounded-full select-none group-hover:bg-[#7621B0]/40 transition-colors">
                    CHAT ZALO
                  </span>
                </a>
                
                {/* Traditional Call */}
                <a 
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="group flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/15 hover:border-[#BE4C00]/50 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#BE4C00]" />
                    <div className="flex flex-col">
                      <span className="text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest leading-none mb-1">
                        Hotline 24/7
                      </span>
                      <span className="font-mono text-sm sm:text-base tracking-wide font-medium">
                        {BUSINESS_INFO.phoneDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Mini consultation / feedback form (7 cols) */}
        <div className="lg:col-span-7">
          <FadeIn delay={0.1} x={40} y={0}>
            <div className="border border-white/10 bg-white/5 rounded-[40px] p-6 sm:p-8 md:p-10 relative">
              
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-2 uppercase">
                {currentLocalText.formTitle}
              </h3>
              <p className="text-sm text-[#D7E2EA]/60 font-light mb-8 max-w-lg">
                {currentLocalText.formDesc}
              </p>

              {isSubmitted ? (
                <div className="bg-white/5 border border-green-500/30 rounded-3xl p-6 flex flex-col items-center text-center space-y-4 animate-fade-in">
                  <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-white text-lg font-medium tracking-tight">
                    {currentLocalText.successTitle}
                  </h4>
                  <p className="text-sm text-[#D7E2EA]/70 max-w-sm leading-relaxed">
                    {currentLocalText.successDesc}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-2">
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={currentLocalText.placeholderName}
                        className="w-full font-sans text-sm sm:text-base py-3.5 px-4 rounded-2xl bg-white/5 border border-white/10 focus:border-[#B600A8] focus:outline-none focus:bg-white/10 transition-all text-white placeholder-[#D7E2EA]/30"
                      />
                    </div>
                    <div className="flex flex-col space-y-2">
                      <input
                        type="text"
                        required
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        placeholder={currentLocalText.placeholderContact}
                        className="w-full font-sans text-sm sm:text-base py-3.5 px-4 rounded-2xl bg-white/5 border border-white/10 focus:border-[#B600A8] focus:outline-none focus:bg-white/10 transition-all text-white placeholder-[#D7E2EA]/30"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={currentLocalText.placeholderMessage}
                      className="w-full font-sans text-sm sm:text-base py-3.5 px-4 rounded-2xl bg-white/5 border border-white/10 focus:border-[#B600A8] focus:outline-none focus:bg-white/10 transition-all resize-none text-white placeholder-[#D7E2EA]/30"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <ContactButton
                      label={isSending ? currentLocalText.sending : t.buttons.contactMe}
                      className="w-full sm:w-auto"
                    />
                  </div>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Decorative Full Width Divider & Footer Copyright */}
      <div className="max-w-7xl mx-auto mt-16 sm:mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <FadeIn delay={0.2} y={15} className="text-center sm:text-left select-none text-xs sm:text-sm text-[#D7E2EA]/40 tracking-wider">
          {t.footer.copyright}
        </FadeIn>
        
        <FadeIn delay={0.25} y={15} className="flex gap-6 items-center">
          <button 
            onClick={handleScrollToTop}
            className="text-xs uppercase font-medium tracking-widest text-[#D7E2EA]/50 hover:text-white transition-colors duration-200"
          >
            {currentLocalText.backToTop} ↑
          </button>
        </FadeIn>
      </div>
    </footer>
  );
}
