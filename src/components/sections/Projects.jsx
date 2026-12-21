import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaMapMarkerAlt, FaGlobeEurope } from "react-icons/fa";
import ProjectModal from "../ui/ProjectModal"; 
import OphionCover from "../ui/OphionCover";

// --- VERİLER ---
const PROJECTS = [
  {
    id: 1,
    title: "TaskManager",
    category: "Full-Stack / .NET & React",
    gridClass: "col-span-1 md:col-span-2 md:row-span-1", 
    image: "/TaskFavIcon.png",
    // Geniş kutuda dikey ikonun onay işareti görünsün
    imagePosition: "center 42%",
    description: `TaskManager, bireysel kullanıcılar ve ekipler için geliştirilmiş, hiyerarşik organizasyon yapısına sahip modern bir görev yönetim platformudur. 

Proje, .NET 8.0 Web API mimarisi üzerine kurulu sağlam bir backend ve React 19 ile güçlendirilmiş hızlı bir frontend deneyimi sunar. Repository Pattern ve JWT tabanlı kimlik doğrulama sistemleriyle güvenli ve ölçeklenebilir bir yapı kurgulanmıştır.

Öne Çıkan Özellikler:
• Üç Katmanlı Organizasyon: Proje → Görev → Alt Görev yapısıyla karmaşık süreçleri yönetme imkanı.
• Dinamik Dashboard: Görev durumları, öncelik seviyeleri ve yaklaşan deadline'lar için görsel raporlama.
• Takvim Entegrasyonu: React Big Calendar ile tüm iş süreçlerini takvim üzerinden takip etme kolaylığı.
• Cascade Deadline Yönetimi: Alt görev ve görev tarihlerinin, ana projenin zaman sınırları içerisinde kalmasını sağlayan otomatik kontrol mekanizması.
• Veritabanı Mimarisi: Supabase üzerinde barındırılan PostgreSQL ile yüksek performanslı veri yönetimi.

Dockerize edilmiş yapısı sayesinde her ortamda kolayca yayına alınabilen bu platform, hem mobil uyumlu arayüzü hem de karanlık mod desteğiyle kullanıcı odaklı bir deneyim sağlar.`,
    tech: [".NET 8.0", "React 19", "PostgreSQL", "Tailwind CSS", "JWT", "Docker"],
    links: {
      demo: "https://taskmanager-frontend-phi.vercel.app/login", 
      github: "https://github.com/CaptainBerkay35/TaskManager"
    }
},
  {
    id: 6,
    title: "Celebim",
    category: "Pazaryeri / Next.js & TypeScript",
    gridClass: "col-span-1 md:col-span-2 md:row-span-1",
    image: "/celebim.jpg",
    cardImage: "/celebim-logo.svg",
    cardBackground: "linear-gradient(135deg, #ffffff, #f5eee8)",
    cardTone: "light",
    description: `Celebim, hayvancılık sektöründeki alıcı ve satıcıların ilan yayınlama, gelişmiş filtreleme, doğrudan mesajlaşma ve güvenli iletişim ihtiyaçlarını tek bir dijital platformda birleştiren web ve mobil uyumlu bir pazaryeridir.

Projede müşteri uygulaması, yönetim paneli, backend servisleri ve canlıya alma süreçlerinde full-stack geliştirme çalışmaları yürüttüm. Kullanıcı engelleme, sohbet ve mesaj şikâyeti, yönetici moderasyon kuyruğu, rol bazlı erişim ve denetlenebilir yönetici kararları geliştirdim. İlan üzerinden mesajlaşma akışındaki yaşam döngüsü ve satıcı doğrulama problemlerini giderdim.

Öne Çıkan Özellikler:
• Kullanıcı engelleme, mesaj şikâyeti ve yönetici moderasyon sistemi.
• Paket, ilan ve kullanıcı yaşam döngüsü kontrolleri.
• Kuyruk ve izin yönetimine sahip WhatsApp mesajlaşma entegrasyonu.
• Rol bazlı yetkilendirme, audit kayıtları ve AI destekli içerik moderasyonu.
• PWA ve Google Play Trusted Web Activity dağıtım altyapısı.

WhatsApp Web tabanlı operasyonel mesajlaşma servisini kalıcı oturum, QR bağlantısı, çoklu kullanıcı seçimi, izin kontrolü ve gönderim kuyruğuyla entegre ettim. Uygulamayı PWA olarak kurulabilir hâle getirip Bubblewrap ve Trusted Web Activity ile Google Play dahili test sürecine hazırladım.`,
    tech: ["Next.js", "React", "TypeScript", "Prisma", "MongoDB Atlas", "Auth.js", "Hono", "Pusher", "Cloudflare R2", "Docker", "WhatsApp Web.js", "PWA", "TWA"],
    links: {
      demo: "https://celebim.com/"
    }
  },
  {
    id: 7,
    title: "Medusa Global",
    category: "Kurumsal Web / Next.js & React",
    gridClass: "col-span-1 md:col-span-1 md:row-span-1",
    image: "/medusa-global.jpg",
    cardImage: "/medusa-global-logo.png",
    cardBackground: "linear-gradient(135deg, #09030f, #1d0830)",
    description: `Medusa Global, dijital danışmanlık şirketinin hizmetlerini, projelerini, blog içeriklerini ve kurumsal kimliğini modern, hareketli ve mobil uyumlu bir deneyimle sunan kurumsal web platformudur.

Projede içerik ve arayüz geliştirme çalışmalarına katkı sağladım. App Router tabanlı sayfa yapısında ortak Header ve Footer bileşenleri, ana sayfa bölümleri, hizmetler, kurumsal sayfalar, projeler ve dinamik blog detay sayfaları üzerinde çalıştım. Blog içeriklerini merkezi TypeScript veri yapısına ekledim ve listeleme sırasını en yeni içerikler üstte görünecek şekilde düzenledim.

Öne Çıkan Özellikler:
• Dinamik blog listeleme ve detay sayfaları.
• Mobil uyumlu, tema destekli ve animasyonlu kurumsal arayüz.
• Yeniden kullanılabilir UI bileşenleri ve merkezi içerik yapısı.
• Yüklenebilir PWA ve bağımsız uygulama görünümü.
• Statik QR kod ve kurumsal e-posta imza varlıkları.

PWA manifesti, uygulama ikonları ve iOS web uygulaması metadata ayarlarını yapılandırdım. Projenin GitHub üzerinden sürümlenmesi ve Vercel üzerinde yayınlanması süreçlerine katkı sağladım.`,
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "GSAP", "Three.js", "Swiper", "PWA", "Vercel"],
    links: {
      demo: "https://medusaglobal.com.tr/"
    }
  },
  {
    id: 8,
    title: "Odimax",
    category: "Sağlık Teknolojileri / Next.js",
    gridClass: "col-span-1 md:col-span-1 md:row-span-1",
    image: "/odimax.jpg",
    cardImage: "/odimax-logo.png",
    cardBackground: "linear-gradient(135deg, #ffffff, #eaf5fb)",
    cardTone: "light",
    description: `Odimax; işitme merkezlerinin hasta, randevu, stok, ÜTS, tedarikçi, finans ve raporlama modüllerini tanıtan, demo talepleri ve sektörel içerikler üzerinden müşteri kazanımını destekleyen kurumsal web platformudur.

Frontend geliştirici olarak mevcut Next.js tabanlı yapıda kullanıcı deneyimi, içerik sunumu ve dönüşüm odaklı bileşenler üzerinde çalıştım. Ana sayfadaki modül tanıtım alanını, dokuz modülü eşit önem seviyesinde sunan responsive ve ürün kimliğiyle uyumlu bir sistem paneline dönüştürdüm.

Öne Çıkan Özellikler:
• Dokuz ürün modülü için responsive tanıtım alanı.
• Modül bazlı çoklu görsel ve açıklama veri yapısı.
• Koşullu görsel slider, ön yükleme ve yumuşak geçişler.
• Dinamik slug tabanlı modül ve blog detay sayfaları.
• Markdown tabanlı sektörel blog içerikleri.

Dinamik modül sayfalarında birden fazla ürün ekran görüntüsünü destekleyen veri yapısı, görsele özel açıklamalar ve sabit görüntü oranları geliştirdim. Sektörel blog içeriklerini mevcut veri modeli ve Markdown gösterimiyle bütünleştirerek içerik altyapısının sürdürülebilirliğini korudum.`,
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Lucide React", "React Markdown", "Nodemailer"],
    links: {
      demo: "https://www.odimax.com.tr/"
    }
  },
  {
    id: 9,
    title: "Altın Kelime",
    category: "Yarışma Platformu / Next.js & React",
    gridClass: "col-span-1 md:col-span-1 md:row-span-1",
    image: "/altin-kelime.jpg",
    cardImage: "/altin-kelime-logo.png",
    cardBackground: "linear-gradient(135deg, #050505, #19140a)",
    description: `Altın Kelime, televizyon ekranından mobil deneyime uzanan; kelime bilgisi, hız ve stratejiyi bir araya getiren yeni nesil yarışma formatının dijital tanıtım platformudur.

Web geliştirici olarak yarışmanın görsel dünyasını dijital ortama taşıyan, farklı ekran boyutlarına uyumlu ve animasyon odaklı arayüzün geliştirilmesine katkı sağladım. Platform; yarışma formatını, oyun kurallarını, yayın akışını ve yarışmacı başvuru sürecini tek bir deneyim içerisinde sunacak şekilde kurgulandı.

Öne Çıkan Özellikler:
• Etkileşimli ve animasyon destekli yarışma tanıtım deneyimi.
• Yarışma formatını adım adım açıklayan oyun akışı.
• Yarışmacı başvuru ve iletişim yönlendirmeleri.
• Yayın programı, SSS ve tanıtım filmi bölümleri.
• Masaüstü ve mobil cihazlara uyumlu responsive tasarım.

Altın, siyah ve sahne ışığı odaklı görsel dil; hareketli hero alanı, oyun kartları ve içerik geçişleriyle desteklendi. Bileşen tabanlı yapı sayesinde tanıtım içerikleri ve yarışma bölümleri sürdürülebilir biçimde yönetilebilir hâle getirildi.`,
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "GSAP", "Three.js", "Swiper", "Vercel"],
    links: {
      demo: "https://altinkelime.com/"
    }
  },
 {
    id: 10,
    title: "Ophion",
    tagline: "Düzeni kuran sistem.",
    category: "İş ve Operasyon Yönetimi / Next.js",
    gridClass: "col-span-1 md:col-span-2 md:row-span-2",
    // Görsel yerine canlı kapak bileşeni kullanılır (kartta ve detay penceresinde)
    Cover: OphionCover,
    image: "linear-gradient(135deg, #0d0412, #1c0624)",
    summary: "Görevleri, ekipleri ve müşteri süreçlerini tek çalışma alanında birleştiren; yapay zekâ destekli analiz ve otomasyonlarla günlük operasyonları kolaylaştıran yönetim platformu.",
    description: `Ophion, Medusa Global'in ekip ve marka operasyonlarını yönetmek için geliştirilen bir web platformudur. Rol bazlı çalışma alanları, görev ve alt görev takibi, şablon iş akışları, planlama ve onay süreçleriyle ekiplerin günlük çalışmalarını düzenler.

Marka bazlı müşteri modülleri; web formları, WhatsApp Business API ve Google Sheets bağlantılarından gelen bilgileri aynı çalışma ortamında toplar. OpenAI destekli mesaj analizi, müşteri taleplerinden önemli bilgileri çıkararak takip sürecini kolaylaştırır.

Öne Çıkan Özellikler:
• Rol bazlı ekip ve görev yönetimi.
• Şablon görevler, alt adımlar ve onay süreçleri.
• Marka ve müşteri takibi.
• WhatsApp ve web formu entegrasyonları.
• Google Sheets bağlantısı.
• Yapay zekâ ile müşteri mesajlarından bilgi çıkarımı.`,
    tech: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "OpenAI API", "WhatsApp Business API", "Google Sheets API"],
    links: {
      demo: "https://ophion.digital/",
      demoLabel: "Projeyi incele"
    }
  },
  {
    id: 2,
    title: "Dorothy",
    category: "Game Development / Unity",
    gridClass: "col-span-1 md:col-span-1 md:row-span-2",
    image: "/unityLogo.jpg", 
    images:["/Dorothy1.JPG","/Dorothy2.JPG"],
    description: `Dorothy, üniversite dönemindeki 'Oyun Programlama' dersi için geliştirilmiş, strateji ve dikkati ön plana çıkaran 2D platform-bulmaca oyunudur.

Unity oyun motoru kullanılarak tasarlanan bu projenin temel hedefi, oyuncuyu sürekli denemeye ve hatalarından ders çıkarmaya zorlayan yüksek bir zorluk seviyesi sunmaktır. 

Öne Çıkan Özellikler:
• Platform & Puzzle Dinamikleri: Oyuncunun reflekslerini ve mantıksal çözüm yeteneğini aynı anda test eden bölümler.
• İlerlemeli Zorluk Tasarımı: Göründüğünden çok daha zorlayıcı bir deneyim sunan, oyuncuyu sürekli aktif tutan oyun mekanikleri.
• Mimari Yapı: Unity üzerinde kurgulanan nesne tabanlı programlama prensipleri ve oyun fiziği entegrasyonu.

Bu proje, bir oyunun sadece eğlence değil, aynı zamanda zorluk ve başarı hissi üzerinden nasıl bir kullanıcı motivasyonu yaratabileceğine dair teknik bir çalışmadır.`,
    tech: ["Unity", "C#", "2D Physics", "Game Design"],
    links: {
       demo: "https://play.unity.com/en/games/10b0057a-fd6a-4336-b332-f97d851692a0/dorothy",
      github: "https://github.com/CaptainBerkay35/DorothyReleased" 
    }
},
  {
    id: 3,
    title: "Fitio",
    category: "Fitness & Sağlıklı Yaşam",
    gridClass: "col-span-1 md:col-span-1 md:row-span-1", 
    image: "/fitio.png", // Public klasöründeki görselin
    description: `Fitio, kullanıcılara kişiselleştirilmiş antrenman programları ve bilimsel temelli beslenme rehberleri sunan kapsamlı bir fitness platformudur.

  React 19 ve TypeScript mimarisiyle geliştirilen uygulama, interaktif anket sistemi sayesinde kullanıcıların hedeflerine ve fitness seviyelerine özel bir yol haritası çıkartır.

  Öne Çıkan Özellikler:
  • Dinamik Antrenman Programları: Full-body ve split antrenman seçenekleri ile video destekli egzersiz rehberliği.
  • Beslenme ve PDF Entegrasyonu: Makro besin analizleri ve indirilebilir "Fit Tarifler" rehberi.
  • İnteraktif Analiz: Kullanıcı verilerini işleyen anket sistemi ve hedeflere göre özelleştirilmiş öneriler.
  • Veri Yönetimi: XLSX entegrasyonu ile dosya işleme ve tsParticles ile zenginleştirilmiş modern kullanıcı arayüzü.

  Framer Motion animasyonları ve Tailwind CSS ile harmanlanan bu proje, hem eğitim kaynakları hem de kişiselleştirilmiş araçları ile bütünsel bir sağlıklı yaşam deneyimi sunar.`,
      tech: ["React 19", "TypeScript", "Framer Motion", "Tailwind CSS", "XLSX", "tsParticles"],
      links: {
        demo: "https://fitio-nu.vercel.app/",
        github: "https://github.com/CaptainBerkay35/fitio" // GitHub reposu adını kontrol etmeyi unutma
      }
  },
  {
    id: 5,
    title: "Mehmet Bekir Website",
    category: "WordPress / Web Development",
    gridClass: "col-span-1 md:col-span-1 md:row-span-1", 
    image: "linear-gradient(to bottom left, #18181b, #27272a)", 
    description: `Mehmet Bekir için geliştirilen, tamamen kullanıcı talepleri ve marka kimliği doğrultusunda kurgulanmış profesyonel bir kurumsal web sitesidir.

PenDigital staj sürecindeki deneyimlerimle paralel olarak; modern arayüz tasarımı, yüksek mobil uyumluluk ve arama motoru optimizasyonu (SEO) odaklı bir altyapı üzerine inşa edilmiştir.

Öne Çıkan Özellikler:
• Özel Tema Yapılandırması: PHP ve CSS özelleştirmeleri ile marka kimliğine tam uyumlu tasarım süreçleri.
• Performans Odaklı Yapı: Hızlı yükleme süreleri için optimize edilmiş veritabanı ve görsel yönetim altyapısı.
• SEO ve Erişilebilirlik: Arama motorlarında üst sıralarda yer almayı hedefleyen semantik kod yapısı ve içerik stratejisi.
• Yönetilebilir İçerik: Kullanıcının teknik bilgiye ihtiyaç duymadan güncelleyebileceği dinamik bir yönetim paneli entegrasyonu.

Proje, kurumsal bir varlığın dijital dünyada estetik ve işlevsel bir şekilde temsil edilmesini sağlayan uçtan uca bir geliştirme sürecidir.`,
    tech: ["WordPress", "PHP", "MySQL", "SEO Optimization", "CSS3"],
    links: {
      demo: "https://labiaplastyturkey.com/tr/",
      github: "https://github.com/CaptainBerkay35/Mehmet-Bekir-Website-wp-based"
    }
},
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projeler" className="py-12 md:py-24 bg-white dark:bg-brand-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Başlık Bölümü - Mobilde alt alta, Webde yan yana */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-100 dark:border-gray-800 pb-10">
          <div className="space-y-4">
            <span className="text-sm font-bold text-gray-500 dark:text-gray-400 tracking-widest  md:text-sm ftracking-[0.3em] uppercase block">
              Portfolyom
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold  mt-2 lg:text-6xl  text-gray-900 dark:text-brand-white tracking-tighter leading-none">
              Projeler
            </h2>
          </div>
          <p className="max-w-xs text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed font-light">
            Modern teknolojiler ve kullanıcı odaklı tasarım prensipleriyle geliştirdiğim seçkin çalışmalarım.
          </p>
        </div>

        {/* --- GRID (Responsive Tasarım) --- */}
        {/* Mobilde 1 sütun, Tablette 2 sütun, Masaüstünde 4 sütun */}
        <div className="grid grid-flow-dense grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[320px] md:auto-rows-[300px] border-t border-l border-gray-100 dark:border-gray-800">

          {PROJECTS.slice(0, 4).map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
          ))}

          {/* --- FILLER CARD: LOCATION --- */}
          <div className="col-span-1 border-b border-r border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-zinc-900/30 relative group overflow-hidden flex flex-col justify-between p-8">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                 <FaGlobeEurope className="absolute -right-8 -bottom-8 text-[150px] text-gray-400 dark:text-white" />
              </div>
              <div className="relative z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 w-fit">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-300">Müsait</span>
              </div>
              <div className="relative z-10">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Lokasyon</p>
                  <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-gray-400" />
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">İzmir, TR</h4>
                  </div>
              </div>
          </div>

          {PROJECTS.slice(4).map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
          ))}

        </div>
        
        {/* Modal bileşeni aynı kalabilir */}
        <ProjectModal selectedProject={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
};

// --- PROJE KARTI ---
const ProjectCard = ({ project, onClick }) => {
  const Cover = project.Cover;
  const cardImage = project.cardImage || project.image;
  const hasDedicatedLogo = Boolean(project.cardImage) || Boolean(Cover);
  const hasLightCard = project.cardTone === "light";
  const isImage = cardImage.startsWith("/");

  const backgroundStyle = hasDedicatedLogo
    ? project.cardBackground
    : isImage
      ? `url(${cardImage}) ${project.imagePosition || "center"}/cover no-repeat`
      : cardImage;

  return (
    <motion.div
      layoutId={`card-${project.id}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`${project.title} projesinin detaylarını aç`}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
      className={`relative group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gray-900 dark:focus-visible:outline-white border-b border-r border-gray-200 dark:border-gray-800 overflow-hidden ${project.gridClass}`}
    >
      <div 
        className={`absolute inset-0 transition-transform duration-700 group-hover:scale-105 ${hasDedicatedLogo ? "" : "dark:opacity-60"}`}
        style={Cover ? undefined : { background: backgroundStyle }}
      >
        {Cover ? (
          <Cover />
        ) : hasDedicatedLogo && (
          <img
            src={cardImage}
            alt={`${project.title} logosu`}
            className="w-full h-full object-contain p-12 md:p-16"
          />
        )}
      </div>
      
      {hasDedicatedLogo ? (
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent group-hover:from-black/70 transition-colors duration-500" />
      ) : isImage ? (
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
      ) : (
        <div className="absolute inset-0 bg-transparent dark:bg-zinc-950/40 group-hover:dark:bg-zinc-950/20 transition-colors duration-500" />
      )}
      
      {/* İçerik Katmanı */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
        
        {/* Üst Kısım */}
        <div className="flex justify-between items-start">
          <span className={`text-xs font-mono px-2 py-1 rounded-full backdrop-blur-md border ${hasLightCard ? "text-zinc-800 border-black/15 bg-black/5" : "text-white/90 border-white/30 bg-black/10 dark:text-white/60 dark:border-white/20"}`}>
            {project.category}
          </span>
          <div className="bg-white/20 dark:bg-white/10 p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <FaArrowRight className={`${hasLightCard ? "text-zinc-800" : "text-white"} text-sm`} />
          </div>
        </div>

        {/* Alt Kısım: Başlık ve Açıklama */}
        <div className="relative">
          <motion.h3 
            layoutId={`title-${project.id}`}
            className="text-2xl md:text-3xl font-heading font-bold text-white leading-tight drop-shadow-lg"
          >
            {project.title}
          </motion.h3>

          <p className="text-gray-100 dark:text-gray-300 text-sm mt-3 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-0 group-hover:translate-y-0 ease-out font-medium">
             {project.summary || project.description}
          </p>
        </div>
      </div>
      
      {/* Hover Parlama/Işıltı Efekti */}
      <div className="absolute inset-0 bg-white/5 dark:bg-white/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20" />
    </motion.div>
  );
};
export default Projects;
