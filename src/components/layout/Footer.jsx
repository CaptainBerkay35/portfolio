import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaChevronDown, FaDownload, FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa";

const Footer = ({ isVisible = true }) => {
  const currentYear = new Date().getFullYear();
  const [isResumeMenuOpen, setIsResumeMenuOpen] = useState(false);
  const resumeMenuRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!resumeMenuRef.current?.contains(event.target)) {
        setIsResumeMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsResumeMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    // FOOTER KONTEYNERİ
    // bg-white -> Light mod | dark:bg-zinc-950 -> Dark mod
    // text-zinc-900 -> Light mod | dark:text-white -> Dark mod
    <footer className={`fixed bottom-0 left-0 w-full h-[800px] bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white z-0 flex flex-col justify-between p-8 md:pb-12 md:pl-40 md:pr-40 overflow-hidden transition-colors duration-500 ${isVisible ? "visible" : "invisible"}`}>
      
      {/* Arka Plan Grid Efekti (Her iki moda uygun opaklık) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      {/* --- ÜST KISIM: CALL TO ACTION --- */}
      <div className="flex-1 flex flex-col justify-center items-center text-center z-10 mt-20 md:mt-0">
        
        {/* Başlık: Light modda koyu gri gradient | Dark modda beyaz/şeffaf gradient */}
        <h2 className="text-5xl md:text-8xl font-heading font-bold tracking-tighter mb-12 text-transparent bg-clip-text bg-gradient-to-b from-zinc-900 to-zinc-400 dark:from-white dark:to-white/20">
          İletişim Kur.
        </h2>
        
        {/* BUTON GRUBU */}
        <div className="flex flex-col md:flex-row gap-6 items-center">
            
            {/* 1. MAIL GÖNDER BUTONU */}
            <a href="mailto:kaptanberkay35@hotmail.com">
                <MagneticButton variant="outline">
                    <FaPaperPlane />
                    <span>Mail Yolla</span>
                </MagneticButton>
            </a>

            {/* 2. CV İNDİR MENÜSÜ */}
            <div ref={resumeMenuRef} className="relative z-30">
                <MagneticButton
                    variant="filled"
                    onClick={() => setIsResumeMenuOpen((isOpen) => !isOpen)}
                    aria-expanded={isResumeMenuOpen}
                    aria-controls="resume-download-menu"
                    aria-haspopup="menu"
                >
                    <FaDownload />
                    <span>CV'mi İndir</span>
                    <FaChevronDown className={`text-sm transition-transform duration-300 ${isResumeMenuOpen ? "rotate-180" : ""}`} />
                </MagneticButton>

                {isResumeMenuOpen && (
                    <motion.div
                        id="resume-download-menu"
                        role="menu"
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full mt-3 w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-2 shadow-2xl dark:border-white/10 dark:bg-zinc-900"
                    >
                        <ResumeDownloadLink
                            href="/BerkayKAPTAN_Resume_TR.pdf"
                            filename="BerkayKAPTAN_Resume_TR.pdf"
                            language="Türkçe CV"
                            code="TR"
                            onClick={() => setIsResumeMenuOpen(false)}
                        />
                        <ResumeDownloadLink
                            href="/BerkayKAPTAN_Resume_EN.pdf"
                            filename="BerkayKAPTAN_Resume_EN.pdf"
                            language="English CV"
                            code="EN"
                            onClick={() => setIsResumeMenuOpen(false)}
                        />
                    </motion.div>
                )}
            </div>

        </div>
      
      </div>

      {/* --- ALT KISIM: FOOTER BİLGİLERİ --- */}
      {/* Border rengini modlara göre ayarladık */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-8 z-10 border-t border-zinc-200 dark:border-white/10 pt-8 w-full">
        
        {/* Sol: Copyright & Yer */}
        <div className="text-zinc-500 dark:text-gray-400 text-sm font-medium flex flex-col gap-1 text-right md:text-left w-full md:w-auto">
          <span>&copy; {currentYear} Berkay.dev</span>
          <span className="flex items-center justify-end md:justify-start gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Izmir, Turkiye
          </span>
        </div>

        {/* Sağ: Sosyal Medya */}
        <div className="flex gap-6 justify-center md:justify-end w-full md:w-auto">
          <SocialLink href="https://github.com/CaptainBerkay35" icon={<FaGithub />} label="Github" />
          <SocialLink href="https://www.linkedin.com/in/berkay-kaptan-957156239/" icon={<FaLinkedin />} label="LinkedIn" />
        </div>

      </div>

    </footer>
  );
};

// --- YARDIMCI BİLEŞENLER ---

const MagneticButton = ({ children, onClick, variant = "outline", ...buttonProps }) => {
    // Artik ref ve position state'ine ihtiyacimiz yok, butonu sabitliyoruz.

    const baseStyles = "group relative flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 rounded-full text-lg font-medium overflow-hidden transition-all duration-300";
    
    const variants = {
        outline: "bg-transparent border border-zinc-300 dark:border-white/20 text-zinc-900 dark:text-white hover:border-zinc-900 dark:hover:border-white/50",
        filled: "bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 border border-zinc-900 dark:border-white hover:bg-zinc-700 dark:hover:bg-gray-200"
    };

    return (
        <motion.button
            type="button"
            onClick={onClick}
            {...buttonProps}
            // animate={{ x, y }} kısmını sildik, buton artık X veya Y ekseninde kaymayacak.
            whileTap={{ scale: 0.95 }} // Tıklayınca hafif bir basılma hissi (opsiyonel)
            className={`${baseStyles} ${variants[variant]}`}
        >
            {/* Arka plan dolgu efekti (Sadece aşağıdan yukarı çıkar) */}
            {variant === 'outline' && (
                <div className="absolute inset-0 bg-zinc-900 dark:bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]" />
            )}

            {/* İçerik (Yazı ve İkon) */}
            <div className={`relative z-10 flex items-center gap-3 ${variant === 'outline' ? 'group-hover:text-white dark:group-hover:text-zinc-950 transition-colors duration-500' : ''}`}>
               {children}
            </div>
        </motion.button>
    );
};

const ResumeDownloadLink = ({ href, filename, language, code, onClick }) => (
    <a
        href={href}
        download={filename}
        role="menuitem"
        onClick={onClick}
        className="group flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/10"
    >
        <span className="flex items-center gap-3">
            <FaDownload className="text-zinc-400 transition-colors group-hover:text-zinc-700 dark:group-hover:text-white" />
            {language}
        </span>
        <span className="rounded-md border border-zinc-200 px-2 py-0.5 text-xs text-zinc-400 dark:border-white/10">
            {code}
        </span>
    </a>
);

const SocialLink = ({ href, icon, label }) => {
    return (
        <a 
            href={href} 
            target="_blank"
            rel="noreferrer"
            className="text-2xl text-zinc-400 dark:text-gray-400 hover:text-zinc-900 dark:hover:text-white transition-colors hover:scale-110 transform duration-200"
            aria-label={label}
        >
            {icon}
        </a>
    );
};

export default Footer;
