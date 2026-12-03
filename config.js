/**
 * ============================================================
 *  KONFIGURASI WEBSITE KADO ANNIVERSARY / LDR
 *  Edit file ini untuk mengganti nama, foto, video, musik,
 *  dan isi surat sesuai cerita kalian.
 * ============================================================
 */
window.GIFT_CONFIG = {
  // Nama penerima & judul utama
  recipientName: "SAYANG",
  anniversaryStart: "2023-12-03", // Format YYYY-MM-DD untuk penghitung hari otomatis
  fixedDays: 1096, // Isi null jika ingin menghitung hari otomatis dari anniversaryStart
  viewfinderTitle: "OUR LOVE STORY...",
  heroTitle: "HAPPY ANNIVERSARY!",
  heroSubtitle: "FOR SAYANG",

  // Lagu latar: taruh file MP3 di folder assets/ lalu isi src: "assets/music.mp3"
  // Jika dikosongkan, website otomatis memutar melodi lembut bawaan.
  music: {
    src: "assets/music.mp3?v=20261203h",
    title: "A Thousand Years",
    autoplayOnStart: true,
  },

  // Halaman pembuka chapter
  chapter: {
    superTitle: "OUR LITTLE UNIVERSE",
    title: "The First Spark",
    subtitle: "The beginning of everything.",
    quote: "thank you every smile, every laugh, and every moment together",
  },

  // Daftar Moment (mendukung tipe "image" maupun "video")
  // Untuk foto/video sendiri, taruh di folder assets/ lalu isi src: "assets/foto1.jpg"
  moments: [
    {
      type: "image",
      src: "assets/moment-1.jpg",
      caption: "thank you for being my happiness, my comfort and my favorite person",
      tag: "Photobox #1",
    },
    {
      type: "image",
      src: "assets/moment-2.jpg",
      caption: "Just us, turning ordinary days into core memories.",
      tag: "Photobox #2",
    },
    {
      type: "video",
      src: "assets/moment-3.mp4",
      poster: "assets/moment-1.jpg",
      subtitleOverlay: "after that everything, its still you, always you",
      caption: "after that everything, its still you, always you",
      tag: "Our Video Clip",
    },
  ],

  // Kartu Polaroid & Surat yang dicetak oleh Polaroid Land Camera 1000
  polaroidPrints: [
    {
      id: "first-note",
      date: "18.08",
      to: "",
      title: "Masih ingat moment ini?",
      photo: "assets/polaroid-1.jpg",
      photoCaption: "Pergi menggambar bareng",
      body: [
        "hehe, aku ingat kali dimana hari itu aku ngajak kamu main dan kita pergi menggambar, sebenernya itu cuman akal akalan aku ajak ngajak kamu keluar soalnya malam itu aku ngungkapin sesuatu setelah setahun kita hts, lucuu haha",
      ],
    },
    {
      id: "crescent-lake",
      date: "21.09",
      to: "",
      title: "ini juga masih ingat?",
      photo: "assets/polaroid-2.jpg",
      photoCaption: "Masih canggung tapi suka",
      body: [
        "ini foto acara kampus dan tema batik, dan ini baru beberapa hari dari yg kita jadian haha jadi beneran masih canggung tapi suka foto dan moment nya",
      ],
    },
    {
      id: "plot-twist",
      date: "14.11",
      to: "",
      title: "My Favourite Plot Twist",
      photo: "assets/polaroid-3.jpg",
      photoCaption: "Always us",
      body: [
        "foto paling aku suka sampai sekarang. ah, panjang banget kalau mau ceritain foto ini.",
      ],
    },
  ],

  // Kartu Surat Akhir (Featured Final Letter)
  finalLetter: {
    title: "Happy Anniversary, sayang🤍",
    paragraphs: [
      "uda tiga tahun sayangg. banyak hal yang uda kita lewati, mulai dari bahagia, sedih, tertawa, berantem, sampai hal-hal kecil yang mungkin gak akan pernah kita lupakan. tahun ini banyak banget plot twist nya, hal paling senang adalah pas wisuda aku kemarin, kamu bisa aku ajak jumpa keluarga aku.",
      "tapii, aku ngerasa belakangan ini hubungan kita mungkin gak kaya sebelumnya, gatau ini perasaan aku aja atau kamu juga ngerasa, ada kalanya terasa flat, bosan, atau bahkan bingung harus melakukan apa. ya mungkin karena masalah masalah sepele belakang ini sih ya, tapi satu hal yang mau aku bilang, terima kasih karena sampai hari ini kita masih memilih untuk bertahan dan saling menemani.",
      "terima kasih sudah menjadi salah satu alasan aku tetap semangat menjalani hari-hari. terima kasih karena selalu menjadi tempat aku bercerita, dari awal aku kenal kamu, aku selalu berharap kamu bisa jadi tempat dimana aku bisa cerita semua tentang seharian aku, tetap jadi orang yg teduh buat aku ya, tetap jadi orang sabar ngadepin aku, begitu juga sebaliknya, tetap jadi perempuan ceria dimataku, cerita semuanya ke aku, aku suka bagian kamu yg itu.",
      "aku gak berharap hubungan kita selalu sempurna atau dipenuhi hal-hal romantis setiap harinya. aku cuma berharap kita gak berhenti untuk saling memahami, saling menghargai, bahkan waktu rasa bosan atau jenuh datang.",
      "semoga tiga tahun ini bukan sekadar angka, tapi jadi pengingat kalau kita uda sejauh ini dan masih punya banyak hal yang ingin kita lewati bersama. aku masih ingin kamu ada di cerita-cerita aku selanjutnya, masih ingin berbagi banyak hal sama kamu, dan masih ingin menjadikan kamu orang yang sama untuk aku tuju.",
      "I love you. terima kasih sudah bertahan sejauh ini. mari kita usahakan lagi, bukan untuk kembali seperti dulu, tapi untuk menjadi lebih baik dari sebelumnya❤️",
    ],
    signOff: "Forever yours,",
    sender: "Sayangg 🤍",
    buttonText: "Peluk Jauh 🤍",
  },
};
