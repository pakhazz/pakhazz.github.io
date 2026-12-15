/* @file: materi.js
   URUTAN MATERI. Tiap kelas mengikuti daftar ini dari atas ke bawah, sesuai mapel dan tingkatnya.
   id    : sama dengan PAPAN_ID di file slide
   url   : alamat slide; kosongkan ('') bila materi belum punya slide
   ringkas : satu kalimat untuk halaman depan
   tp    : tujuan pembelajaran singkat, dipakai untuk menandai "perlu diulang"
   soal  : soal pembuka. t = soal, j = jawaban, tp = nomor tujuan (mulai 0),
           sesudah = soal baru muncul setelah kelas melewati slide nomor ini */
const MATERI = [
  {
    id: 'translasi', mapel: 'Matematika', tingkat: 'IX', judul: 'Translasi (Pergeseran)', url: 'translasi/index.html',
    ringkas: 'Memindahkan titik, garis, dan bangun datar pada bidang Kartesius, mulai dari denah madrasah.',
    tp: ['Bayangan titik', 'Bayangan garis dan bangun datar', 'Soal cerita'],
    soal: [
      { tp: 0, sesudah: 4, t: 'Titik A(2, 5) ditranslasi oleh T(3, −1). Tentukan A′.', j: 'A′(5, 4)' },
      { tp: 0, sesudah: 4, t: 'Titik P(−4, 1) ditranslasi oleh T(6, 2). Tentukan P′.', j: 'P′(2, 3)' },
      { tp: 0, sesudah: 4, t: 'T(−2, 5) menggeser titik ke arah mana, dan berapa satuan?', j: '2 satuan ke kiri dan 5 satuan ke atas' },
      { tp: 0, sesudah: 5, t: 'Apa beda objek dan bayangan pada translasi?', j: 'Objek: sebelum digeser. Bayangan: hasil setelah digeser.' },
      { tp: 1, sesudah: 6, t: 'Sebuah segitiga digeser. Apa yang berubah, dan apa yang tetap?', j: 'Letaknya berubah. Bentuk, ukuran, dan arah hadapnya tetap.' },
      { tp: 0, sesudah: 7, t: 'B(1, 4) berpindah ke B′(−2, 6). Tentukan translasinya.', j: 'T(−3, 2)' },
      { tp: 0, sesudah: 7, t: 'C′(5, 0) adalah bayangan titik C oleh T(2, −3). Tentukan C.', j: 'C(3, 3)' },
      { tp: 2, sesudah: 7, t: 'Pada sebuah denah, Ali berjalan dari (−2, 3) ke (4, −1). Tulis perpindahannya sebagai translasi.', j: 'T(6, −4)' },
      { tp: 1, sesudah: 8, t: 'Segitiga K(0, 0), L(4, 0), M(0, 3) ditranslasi oleh T(−1, 2). Tentukan bayangannya.', j: 'K′(−1, 2), L′(3, 2), M′(−1, 5)' },
      { tp: 1, sesudah: 11, t: 'Untuk menggambar bayangan sebuah garis, paling sedikit berapa titik yang perlu digeser?', j: 'Dua titik' }
    ]
  }
];
