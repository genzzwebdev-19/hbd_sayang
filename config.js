/**
 * ============================================================
 *  KONFIGURASI WEBSITE KADO ANNIVERSARY / LDR
 *  Edit file ini untuk mengganti nama, foto, video, musik,
 *  dan isi surat sesuai cerita kalian.
 * ============================================================
 */
window.GIFT_CONFIG = {
  // Nama penerima & judul utama
  recipientName: "LEYA",
  anniversaryStart: "2025-08-18", // Format YYYY-MM-DD untuk penghitung hari otomatis
  viewfinderTitle: "OUR LOVE STORY...",
  heroTitle: "HAPPY ANNIVERSARY!",
  heroSubtitle: "FOR LEYA",

  // Lagu latar: taruh file MP3 di folder assets/ lalu isi src: "assets/music.mp3"
  // Jika dikosongkan, website otomatis memutar melodi lembut bawaan.
  music: {
    src: "",
    title: "Waking Up Together With You",
    autoplayOnStart: true,
  },

  // Halaman pembuka chapter
  chapter: {
    superTitle: "OUR LITTLE UNIVERSE",
    title: "The First Spark",
    subtitle: "The beginning of everything.",
    quote: "It started simple, then somehow became everything.",
  },

  // Daftar Moment (mendukung tipe "image" maupun "video")
  // Untuk foto/video sendiri, taruh di folder assets/ lalu isi src: "assets/foto1.jpg"
  moments: [
    {
      type: "image",
      src: "assets/moment-1.svg",
      caption: "It started simple, then somehow became everything.",
      tag: "Photobox #1",
    },
    {
      type: "image",
      src: "assets/moment-2.svg",
      caption: "Just us, turning ordinary days into core memories.",
      tag: "Gallery Date",
    },
    {
      type: "video",
      // Ganti dengan path video MP4 kalian, misal: "assets/moment-3.mp4"
      // Jika poster/preview dipakai saat video belum diisi, sistem akan menampilkan animasi kenangan interaktif
      src: "",
      poster: "assets/moment-3.svg",
      subtitleOverlay: "After everything, it's still you. Always you.",
      caption: "After everything, it's still you. Always you.",
      tag: "Our Video Clip",
    },
  ],

  // Kartu Polaroid & Surat yang dicetak oleh Polaroid Land Camera 1000
  polaroidPrints: [
    {
      id: "first-note",
      date: "18.08",
      to: "To: Mey,",
      title: "Remember this first?",
      photo: "assets/polaroid-1.svg",
      photoCaption: "Your brightest smile",
      body: [
        "I still remember how nervous I was at the beginning, pretending to be calm while my heart was racing every time your name popped up on my screen.",
        "Distance made us wait longer than most people, but it also taught me how loud love can be even across miles.",
      ],
    },
    {
      id: "crescent-lake",
      date: "21.09",
      to: "Note #2",
      title: "3:13 - Crescent Lake View",
      photo: "assets/polaroid-2.svg",
      photoCaption: "Late night call",
      body: [
        "Even when we are in different cities, looking at the same night sky at 3:13 AM somehow makes the distance feel smaller.",
        "Thank you for always staying on the line until one of us falls asleep.",
      ],
    },
    {
      id: "plot-twist",
      date: "14.11",
      to: "Note #3",
      title: "My Favourite Plot Twist",
      photo: "assets/polaroid-3.svg",
      photoCaption: "Always us",
      body: [
        "Out of all the random timelines and unexpected turns, meeting you will always be my favourite plot twist.",
        "No matter how busy life gets, you are still the first person I want to tell everything to.",
      ],
    },
  ],

  // Kartu Surat Akhir (Featured Final Letter)
  finalLetter: {
    title: "Still Choosing You",
    paragraphs: [
      "Kalau aku boleh choose again and again, I'd still choose you. Bukan karena semuanya selalu perfect, tapi karena sama kamu, even the ordinary days feel special. Kita tumbuh, belajar, ketawa, kadang capek, kadang overthinking, tapi somehow tetap saling pulang.",
      "So here we are — another chapter, another memory, another reason to love you even more. Thank you for staying. Thank you for being you. And thank you for making 'us' feel this beautiful.",
    ],
    signOff: "Forever yours,",
    sender: "Sayangg 🤍",
    buttonText: "Peluk Jauh 🤍",
  },
};
