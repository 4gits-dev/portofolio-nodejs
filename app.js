const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;

// --- KONFIGURASI ---
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

// --- DATA PORTOFOLIO ---
const portfolioData = {
    name: "Budi Santoso",
    role: "Fullstack Web Developer",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces",
    about: "Saya adalah pengembang web yang bersemangat dengan pengalaman lebih dari 5 tahun dalam menciptakan solusi digital yang inovatif. Fokus utama saya adalah membangun aplikasi web yang cepat, responsif, dan mudah digunakan dengan menggunakan teknologi JavaScript modern seperti Node.js dan React.",
    experiences: [
        {
            role: "Senior Web Developer",
            company: "Tech Solutions Indonesia",
            year: "2023 - Sekarang",
            desc: "Memimpin tim frontend dalam membangun ulang platform SaaS utama perusahaan menggunakan React dan Node.js."
        },
        {
            role: "Frontend Developer",
            company: "Studio Kreatif Digital",
            year: "2020 - 2023",
            desc: "Berhasil mengirimkan lebih dari 30 website responsif untuk klien dari berbagai industri (E-commerce, Edukasi, dll)."
        },
        {
            role: "Junior Developer Intern",
            company: "Startup Maju Bersama",
            year: "2019 - 2020",
            desc: "Membantu pengembangan fitur backend menggunakan Express.js dan manajemen database MongoDB."
        }
    ],
    projects: [
        {
            title: "E-Commerce Dashboard",
            desc: "Sistem manajemen produk dan pesanan real-time.",
            img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=350&fit=crop",
            tech: ["Node.js", "Express", "MongoDB", "React"]
        },
        {
            title: "Travel Booking App",
            desc: "Aplikasi pemesanan tiket wisata dengan integrasi peta.",
            img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&h=350&fit=crop",
            tech: ["Node.js", "EJS", "PostgreSQL"]
        },
        {
            title: "Real-time Chat API",
            desc: "Backend service untuk aplikasi chatting menggunakan WebSocket.",
            img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=350&fit=crop",
            tech: ["Node.js", "Socket.io", "Redis"]
        }
    ]
};

// --- RUTE ---
app.get('/', (req, res) => {
    res.render('index', portfolioData);
});

// --- JALANKAN SERVER ---
app.listen(PORT, () => {
    console.log(`Server portofolio berjalan di http://localhost:${PORT}`);
});
