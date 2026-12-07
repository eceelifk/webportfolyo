# Elif Kavak – Kişisel Portfolyo Web Sitesi

BLG331 Web Teknolojileri dönem projesi kapsamında **React.js (Vite)** kullanılarak geliştirilmiş kişisel portfolyo web uygulamasıdır.

## Kullanılan Teknolojiler

- **React 18** (Vite)
- **React Router DOM** (Sayfa yönlendirmeleri)
- **Context API** (Tema ve çoklu dil yönetimi)
- **CSS3 Custom Properties** (Dark/Light tema değişkenleri ve geçiş animasyonları)
- **Local Storage** (Tema ve dil tercihlerinin saklanması)
- **React Icons** (Sosyal medya ve teknoloji ikonları)

## Özellikler

- **Sayfalar:**
  - `/` – Ana Sayfa (Hero bölümü, profil fotoğrafı, kısa tanıtım, sosyal medya bağlantıları, PDF CV indirme)
  - `/hakkimda` – Hakkımda (Biyografi, eğitim, staj deneyimi, sertifikalar, ilgi alanları)
  - `/yetenekler` – Yetenekler (4 kategori altında 16 teknik beceri, ikon ve yüzde göstergeli seviye çubukları)
  - `/projeler` – Projeler (7 proje, kategori ve teknolojiye göre filtreleme, proje detay modalı, GitHub linkleri)
  - `/iletisim` – İletişim (Form validasyonu, gönderim simülasyonu ve sosyal medya bağlantıları)
- **Tema Değiştirme (Dark/Light Mode):** Navbar üzerinden tek tıkla tema değiştirilebilir; tercih `localStorage` üzerinde `theme` anahtarı ile saklanır.
- **Çoklu Dil Desteği (TR/EN):** Tüm içerik Türkçe ve İngilizce olarak desteklenir; dil tercihi `localStorage` üzerinde `language` anahtarı ile saklanır.
- **Responsive Tasarım:** Masaüstü, tablet ve mobil ekranlara uyumludur; mobilde hamburger menü kullanılır.

## Kurulum ve Çalıştırma

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev

# Üretim (production) derlemesi alın
npm run build
```

## Proje Yapısı

```text
webportfolyo/
├── public/
│   ├── Elif_Kavak_CV.pdf
│   └── images/
│       ├── avatar.jpg
│       └── projects/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── Navbar.jsx
│   │   ├── sections/
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Projects.jsx
│   │   │   └── Skills.jsx
│   │   └── ui/
│   │       ├── ContactForm.jsx
│   │       ├── LanguageSwitcher.jsx
│   │       ├── Modal.jsx
│   │       ├── ProjectCard.jsx
│   │       ├── SkillBar.jsx
│   │       ├── SocialLinks.jsx
│   │       └── ThemeToggle.jsx
│   ├── context/
│   │   ├── LanguageContext.jsx
│   │   └── ThemeContext.jsx
│   ├── data/
│   │   ├── locales/
│   │   │   ├── en.json
│   │   │   └── tr.json
│   │   ├── profile.json
│   │   ├── projects.json
│   │   └── skills.json
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── ProjectsPage.jsx
│   │   └── SkillsPage.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```
