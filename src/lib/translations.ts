import { ACADEMY_ENGLISH } from "../data/academy";
import { OPENING_ENGLISH } from "./opening-translations";

export const ENGLISH: Record<string, string> = {
  "Tema suara": "Sound Theme",
  "Pratinjau suara": "Preview Sound",
  "Warna panah": "Arrow Colors",
  "Panah klik kanan": "Right-Click Arrows",
  Kayu: "Wood",
  Kaca: "Glass",
  "Analisis sekarang": "Analyze Now",
  "Analisis di background": "Analyze in Background",
  "Analisis batch": "Batch Analysis",
  "Dalam antrean": "Queued",
  "Analisis gagal. Coba lagi.": "Analysis failed. Try again.",
  "Analisis gagal: posisi tidak didukung oleh Stockfish.":
    "Analysis failed: this position is not supported by Stockfish.",
  "Posisi FEN tidak valid.": "Invalid FEN position.",
  "Pion tidak boleh berada di baris 1 atau 8.":
    "Pawns cannot be placed on rank 1 or 8.",
  "Setiap sisi harus memiliki tepat satu raja.":
    "Each side must have exactly one king.",
  "Kedua raja tidak boleh bersebelahan.": "The two kings cannot be adjacent.",
  "Raja lawan tidak boleh sedang skak saat bukan gilirannya.":
    "The side not to move cannot be in check.",
  "Posisi kustom melebihi batas buah catur standar (maks. 16 buah per sisi, termasuk promosi dari pion yang hilang) sehingga tidak dapat dianalisis Stockfish.":
    "Custom position exceeds standard chess piece limits (max 16 pieces per side, including promotions from missing pawns) and cannot be analyzed by Stockfish.",
  Menganalisis: "Analyzing",
  "Gunakan petunjuk?": "Use a Hint?",
  "Gunakan petunjuk": "Use Hint",
  "Menggunakan petunjuk akan memutus streak. Puzzle ini tidak dihitung sebagai penyelesaian tanpa bantuan, meskipun akhirnya berhasil.": "Using a hint will break your streak. This puzzle will not count as an unassisted solve, even if you finish it.",
  "Panduan lawan bot": "Play a Bot Guide",
  "Pilih bot, warna buah, kontrol waktu, dan mode bantuan, lalu mulai permainan. Perkiraan Elo menunjukkan tingkat latihan bot.": "Choose a bot, your color, time control, and assistance mode, then start the game. Estimated Elo indicates the bot's practice level.",
  "Meninjau langkah sebelumnya tidak menghentikan jam atau giliran bot. Gunakan Pause untuk menjeda pada mode bantuan. Kembali ke posisi terbaru untuk melanjutkan langkah Anda.": "Browsing previous moves keeps the clock and the bot's turn running. Pause is available in assisted modes. Return to the latest position to make your next move.",
  "Mode bantuan penuh membuka Engine dan Options, termasuk evaluasi, panah, kategori langkah, dan penanda ancaman lawan. Pengaturan ini terpisah dari Game Analysis.": "Full Assistance unlocks Engine and Options, including evaluation, arrows, move categories, and opponent threats. These settings are separate from Game Analysis.",
  "Saat bot berpikir, Anda dapat mengantre hingga lima langkah. Klik kanan atau tekan Esc untuk membatalkan antrean.": "While the bot thinks, queue up to five moves. Right-click or press Esc to cancel the queue.",
  "Setelah permainan berakhir, Review Game membuka permainan di Game Analysis. Posisi dan notasi juga dapat disalin melalui Copy FEN dan Copy PGN.": "After the game ends, Review Game opens it in Game Analysis. Use Copy FEN and Copy PGN to copy the position or notation.",
  "Navigasi permainan": "Game Navigation",
  "Opsi bantuan": "Assistance Options",
  "Ulasan permainan": "Game Review",
  "Tampilkan koordinat papan": "Show Board Coordinates",
  "Pratinjau papan 3×3": "3×3 Board Preview",
  "Pelajaran sudah selesai dipelajari.": "You've completed this lesson.",
  "Pelajari langkah dan ikuti panah di papan.": "Learn the moves and follow the arrows on the board.",
  "Pelajaran selesai": "Lesson Complete",
  "Notasi pelajaran": "Lesson Notation",
  "Ulangi pelajaran": "Repeat Lesson",
  "Kembali ke opening": "Back to Openings",
  "Kembali ke akademi": "Back to Academy",
  "Materi pelajaran": "Lesson Material",
  "Pelajaran": "Lesson",
  "Ikhtisar": "Overview",
  "Pelajaran berikutnya": "Next Lesson",

  "Profil": "Profile",
  "Memuat akun…": "Loading your account…",
  "Masuk": "Sign In",
  "Buat Akun": "Create Account",
  "3–24 karakter: huruf, angka, atau garis bawah. Username tidak membedakan huruf besar dan kecil.": "3–24 letters, numbers, or underscores. Usernames are case-insensitive.",
  "Konfirmasi Password": "Confirm Password",
  "Konfirmasi password tidak cocok.": "The passwords do not match.",
  "Pindahkan data yang sudah tersimpan di browser ini ke akun baru.": "Import the data already saved in this browser into your new account.",
  "Sudah punya akun? Masuk": "Already have an account? Sign in",
  "Belum punya akun? Daftar": "New here? Create an account",
  "Sembunyikan password": "Hide password",
  "Tampilkan password": "Show password",
  "Bergabung": "Joined",
  "Menyimpan perubahan…": "Saving changes…",
  "Belum tersinkron. Coba lagi.": "Sync pending. Try again.",
  "Semua perubahan tersimpan di akun Anda.": "All changes are saved to your account.",
  "Detail Profil": "Profile Details",
  "Nama Tampilan": "Display Name",
  "Bio": "Bio",
  "Simpan Profil": "Save Profile",
  "Profil diperbarui.": "Your profile has been updated.",
  "Ubah Password": "Change Password",
  "Password Saat Ini": "Current Password",
  "Password Baru": "New Password",
  "Password diperbarui. Sesi lain sudah dikeluarkan.": "Password updated. Other sessions have been signed out.",
  "Keluar dari akun": "Sign Out",
  "Stockfish berjalan di browser. State akun, permainan, catatan, dan progres belajar disimpan di PostgreSQL. Browser menyimpan cache agar perubahan tetap tersedia saat koneksi terputus. Mengambil permainan publik atau puzzle memerlukan koneksi internet.": "Stockfish runs in your browser. Account state, games, notes, and learning progress are stored in PostgreSQL. The browser keeps a cache so changes remain available during a connection interruption. Loading public games or puzzles requires an internet connection.",

  "Tentang": "About",
  "Kembali": "Back",
  "Ruang untuk menganalisis permainan dan berlatih catur, langsung di browser Anda.":
    "A space to analyze games and practice chess, directly in your browser.",
  "Ulas permainan lengkap, jelajahi variasi, dan simpan catatan untuk setiap posisi.":
    "Review full games, explore variations, and keep notes for each position.",
  "Bermain melawan bot dengan pilihan kontrol waktu dan mode bantuan.":
    "Play against a bot with your choice of time control and assistance mode.",
  "Pelajari line opening, berlatih dari ingatan, dan uji kembali line yang sudah dikuasai.":
    "Learn opening lines, practice from memory, and test lines you have mastered.",
  "Selesaikan puzzle Lichess dan pantau waktu, streak, serta riwayat latihan.":
    "Solve Lichess puzzles and track your solving time, streak, and history.",
  "Pelajari gerak buah, aturan catur, taktik, strategi, dan endgame melalui pelajaran interaktif.":
    "Learn piece movement, chess rules, tactics, strategy, and endgames through interactive lessons.",
  "Simpan permainan, tandai favorit, dan salin PGN atau FEN.":
    "Save games, mark favorites, and copy PGN or FEN.",
  "Stockfish berjalan di browser. Permainan, catatan, dan progres belajar disimpan di perangkat ini. Mengambil permainan publik atau puzzle memerlukan koneksi internet.":
    "Stockfish runs in your browser. Games, notes, and learning progress are stored on this device. Loading public games or puzzles requires an internet connection.",
  "SUMBER & TEKNOLOGI": "SOURCES & TECHNOLOGY",
  "Permainan publik, database opening, dan puzzle": "Public games, opening database, and puzzles",
  "Permainan publik, database opening, dan puzzle · CC0": "Public games, opening database, and puzzles · CC0",
  "Impor permainan publik (tidak berafiliasi dengan Chess.com)": "Public game import (not affiliated with Chess.com)",
  "Cburnett & Merida (GPL v2+), Celtic (MIT) via Lichess": "Cburnett & Merida (GPL v2+), Celtic (MIT) via Lichess",
  "Komponen antarmuka berbasis React dan Tailwind · MIT": "Interface components built with React and Tailwind · MIT",
  "Lisensi & Hak Cipta": "License & Copyright",
  "GNU GPL v3 · Atribusi pihak ketiga & sumber kode": "GNU GPL v3 · Third-party attributions & source code",
  "Kuda Chess Studio © 2026 FechL · Lisensi GNU GPL v3. Proyek independen dan tidak berafiliasi dengan Lichess maupun Chess.com.": "Kuda Chess Studio © 2026 FechL · GNU GPL v3 License. Independent project, not affiliated with Lichess or Chess.com.",
  "Permainan publik dan referensi ulasan permainan": "Public games and game review reference",
  "Referensi fitur analisis dan variasi engine": "Analysis features and engine variations reference",
  "Referensi latihan dan motif taktik": "Tactical training and themes reference",
  "Komponen antarmuka berbasis React dan Tailwind": "Interface components built with React and Tailwind",
  "Analisis papan": "Analyze",
  "Kumpulan opening": "Openings",
  "Kembali ke beranda analisis": "Back to Analyze",
  "Permainan belum disimpan": "Unsaved Game",
  "Simpan permainan ke koleksi sebelum kembali?": "Save this game to your library before returning?",
  "Kembali tanpa menyimpan": "Return Without Saving",
  "Simpan dan kembali": "Save and Return",
  "Navigasi utama": "Main navigation",
  "Lainnya": "More",
  Beranda: "Home",
  "Tampilan koleksi": "Library view",
  "Tampilan card": "Card view",
  "Tampilan tabel": "Table view",
  "Tanggal disimpan": "Date saved",
  Aksi: "Actions",
  Pemain: "Players",
  Hasil: "Result",
  "Unduh PGN": "Download PGN",
  "Buka permainan": "Open game",
  Favorit: "Favorites",
  "Tambah ke favorit": "Add to favorites",
  "Hapus dari favorit": "Remove from favorites",
  "Jenis permainan": "Game type",
  "Semua jenis": "All types",
  "Disimpan sejak": "Saved from",
  "Disimpan hingga": "Saved until",
  "Hapus filter": "Clear filters",
  "Coba ubah filter atau kata kunci pencarian.": "Try changing the filters or search keywords.",
  "Permainan pemain tersimpan": "Saved player games",
  "Permainan terbaru": "Recent Games",
  "Tambah pemain": "Add player",
  "Memeriksa pemain…": "Checking player…",
  "Format profil pemain tidak dikenali.": "Unrecognized player profile format.",
  Menang: "Win",
  Remis: "Draw",
  Kalah: "Loss",
  Seri: "Draw",
  "Muat ulang permainan": "Reload games",
  "Muat ulang": "Reload",
  "Platform pemain": "Player platform",
  "Pemain tersimpan": "Saved players",
  "Hapus pemain tersimpan": "Remove saved player",
  "Belum ada permainan untuk ditampilkan.": "No games to display yet.",
  "Tambahkan pemain Chess.com atau Lichess untuk melihat permainan terbarunya.": "Add a Chess.com or Lichess player to see their latest games.",
  "Muat lebih banyak permainan": "Load more games",
  "Muat lebih banyak": "Load More",
  "Halaman koleksi": "Library pages",
  "Halaman permainan terbaru": "Recent game pages",
  "Filter tanggal": "Date filter",
  Terapkan: "Apply",
  "Semua tahun": "All years",
  "Semua bulan": "All months",
  "Semua tanggal": "All days",
  "Hari permainan": "Game day",
  "Bulan permainan": "Game month",
  "Tahun permainan": "Game year",
  Hari: "Day",
  Bulan: "Month",
  Tahun: "Year",
  "Buka koleksi": "Open Library",
  "Tekan Reload untuk memuat permainan sesuai filter.": "Press Reload to fetch games matching the selected filters.",
  "Tidak ada permainan yang cocok dengan filter.": "No games match the selected filters.",
  Halaman: "Page",
  "Satu langkah lebih baik.": "One move better.",
  "Ruang untuk bermain, memahami, dan berkembang.": "A place to play, understand, and improve.",
  "Buka papan analisis": "Open Analysis Board",
  "Telusuri permainan dan temukan langkah yang lebih baik.": "Explore your games and find better moves.",
  "Pilih lawan dan latih permainan dengan ritmemu sendiri.": "Choose an opponent and practice at your own pace.",
  "Asah taktik lewat posisi dari permainan nyata.": "Sharpen your tactics with positions from real games.",
  "Pelajari opening, lalu latih variasinya dari ingatan.": "Learn openings, then practice their lines from memory.",
  "Pelajari dasar catur dan tingkatkan keterampilanmu.": "Learn chess fundamentals and build your skills.",
  ...OPENING_ENGLISH,
  ...ACADEMY_ENGLISH,
  "Vs Bot": "Vs Bot",
  Mode: "Mode",
  "Penjelasan mode bantuan": "Assistance mode details",
  "1 variasi": "1 variation",
  "Mode bantuan": "Assistance mode",
  "Tanpa bantuan": "No assistance",
  Bantuan: "Assisted",
  "Bantuan penuh": "Full assistance",
  "Tanpa petunjuk, undo, atau bantuan engine.":
    "No hints, undo, or engine assistance.",
  "Gunakan petunjuk dan undo, tanpa bantuan engine.":
    "Use hints and undo, without engine assistance.",
  "Petunjuk, undo, serta seluruh opsi dan variasi engine.":
    "Hints, undo, and all engine options and variations.",
  "Tersedia dalam mode bantuan penuh": "Available in Full assistance mode",
  "Main sebagai": "Play as",
  Acak: "Random",
  "Pintasan permainan": "Game shortcuts",
  "Aktifkan pintasan keyboard": "Enable keyboard shortcuts",
  "Reset ke default": "Reset to defaults",
  "Ekspor data": "Export data",
  "Impor data": "Import data",
  "Semua data berhasil diekspor.": "All data exported.",
  "Semua data berhasil diimpor.": "All data imported.",
  "File cadangan tidak valid.": "Invalid backup file.",
  Anda: "You",
  Analisis: "Analyze",
  "Mulai ulang permainan": "Restart game",
  "Kembali ke menu": "Back to menu",
  "Ya, saya menyerah": "Yes, resign",
  "Sisa waktu putih": "White time remaining",
  "Sisa waktu hitam": "Black time remaining",
  "Panah engine": "Engine Arrows",
  "Kategori pada buah": "Piece move ratings",
  Aktif: "On",
  Nonaktif: "Off",
  "Pintasan analisis": "Analysis shortcuts",
  "Pintasan lainnya": "More shortcuts",
  "Panduan pintasan keyboard": "Keyboard Shortcuts",
  "Antrean premove": "Premove queue",
  "Buah dimakan": "Captured pieces",
  "Keunggulan material": "Material advantage",
  "Permainan dijeda": "Game paused",
  "Anda menyerah.": "You resigned.",
  "Waktu putih habis.": "White ran out of time.",
  "Waktu hitam habis.": "Black ran out of time.",
  "Tandai petak ancaman lawan": "Highlight opponent threats",
  "Tampilkan bar evaluasi": "Show evaluation bar",
  "Waktu lanjutan": "Advanced time control",
  "Tanpa batas waktu": "Unlimited",
  "Klik kanan untuk menandai petak, tarik klik kanan untuk panah. Escape menghapus anotasi.":
    "Right-click to mark squares, drag with the right mouse button to draw arrows. Escape clears annotations.",
  "Menit per pemain": "Minutes per player",
  "Tambahan detik per langkah": "Increment in seconds",
  "Gunakan waktu ini": "Apply",
  Jeda: "Pause",
  Lanjutkan: "Resume",
  "Klik papan untuk memulai puzzle.": "Click the board to start the puzzle.",
  "Klik papan untuk melanjutkan.": "Click the board to resume.",
  "Klik papan untuk memulai": "Click the board to start",
  "Dijeda · klik untuk melanjutkan": "Paused · click to resume",
  Kustom: "Custom",
  "≈600 Elo · Masih melewatkan ancaman dan sering memberi peluang taktis.":
    "≈600 Elo · Misses threats and often allows tactical opportunities.",
  "≈1000 Elo · Mengenali tangkapan sederhana, tetapi belum konsisten menjaga buah.":
    "≈1000 Elo · Finds simple captures but does not consistently protect pieces.",
  "≈1400 Elo · Mengembangkan buah dan menemukan kombinasi pendek dengan lebih konsisten.":
    "≈1400 Elo · Develops pieces and finds short combinations more consistently.",
  "≈2000 Elo · Pencarian lebih kuat dengan kesalahan yang lebih jarang.":
    "≈2000 Elo · Stronger search with fewer mistakes.",
  "Batalkan premove": "Cancel premoves",
  "Batalkan mulai langkah ini": "Cancel from this move onward",
  "Premove dibatalkan: langkah tidak lagi legal.":
    "Premove cancelled: the move is no longer legal.",
  "Saat bot berpikir, siapkan hingga 5 langkah. Klik kanan atau Esc untuk membatalkan.":
    "While the bot thinks, queue up to 5 moves. Right-click or press Esc to cancel.",
  "Notasi asli": "Main line",
  Panah: "Arrows",
  Kategori: "Ratings",
  "Analisis permainan": "Game Analysis",
  "Lawan bot": "Play a Bot",
  "Opening explorer": "Opening Explorer",
  "Akademi catur": "Chess Academy",
  "Koleksi permainan": "Game Library",
  "Turnamen live": "Live Broadcasts",
  "Pratinjau puzzle": "Puzzle Preview",
  "Buka puzzle": "Open puzzles",
  "Mulai puzzle": "Solve puzzle",
  "Latihan taktik harian": "Daily tactics training",
  "Kembali ke daftar turnamen": "Back to tournaments",
  "Muat ulang siaran": "Reload broadcasts",
  "Pilih ronde": "Select round",
  "Tidak ada turnamen live saat ini.": "No live tournaments right now.",
  "Belum ada permainan pada ronde ini.": "No games in this round yet.",
  "Halaman turnamen live": "Live broadcast pages",
  "Halaman permainan siaran": "Broadcast game pages",
  "Gagal memuat daftar turnamen live dari Lichess.":
    "Failed to load live tournaments from Lichess.",
  "Gagal memuat ronde turnamen dari Lichess.":
    "Failed to load tournament rounds from Lichess.",
  "Gagal memuat permainan ronde ini dari Lichess.":
    "Failed to load games for this round from Lichess.",
  "Batas permintaan Lichess tercapai. Tunggu sebentar sebelum mencoba lagi.":
    "Lichess rate limit reached. Wait a moment before trying again.",
  Pengaturan: "Settings",
  "Sembunyikan sidebar": "Hide sidebar",
  "Tampilkan sidebar": "Show sidebar",
  "Panduan & referensi": "Guide & References",
  "RUANG BERMAIN": "PLAY",
  "TUMBUH & BELAJAR": "LEARN & IMPROVE",
  "RUANG PRIBADI": "PERSONAL",
  "Satu langkah": "One move",
  "lebih baik, setiap hari.": "better, every day.",
  "Lanjutkan belajar": "Continue Learning",
  "pelajaran selesai": "lessons completed",
  "Ruang untuk berkembang.": "Room to improve.",
  "Buka panduan": "Open guide",
  Ulasan: "Review",
  Catatan: "Notes",
  Opsi: "Options",
  "Ganti engine": "Change Engine",
  Simpan: "Save",
  "Impor permainan": "Import Game",
  Impor: "Import",
  "Analisis Bebas": "Free Analysis",
  "Analisis Bebas (Kustom)": "Free Analysis (Custom)",
  "Analisis bebas": "Free analysis",
  Putih: "White",
  "Giliran pertama": "First Move As",
  Hitam: "Black",
  putih: "white",
  hitam: "black",
  "Pilih engine": "Choose engine",
  "Live engine": "Live engine",
  "Batas depth": "Depth limit",
  "Otomatis · mengikuti waktu": "Automatic · time limit",
  "Waktu analisis": "Analysis time",
  "Tampilkan panah engine": "Show engine arrows",
  "Bar evaluasi": "Evaluation bar",
  "Tampilkan kategori pada buah": "Show move category on pieces",
  "Jumlah variasi": "Number of variations",
  "Buat ruang ini milikmu": "Make this space yours",
  "Preferensi tersimpan otomatis di perangkat ini.":
    "Preferences are saved automatically on this device.",
  Suara: "Sound",
  "Tampilan papan": "Board appearance",
  "Tampilan notasi": "Notation display",
  Huruf: "Letters",
  "Gambar buah": "Piece images",
  Keduanya: "Both",
  Bahasa: "Language",
  "Bahasa Indonesia": "Bahasa Indonesia",
  "Mode tampilan": "Appearance mode",
  Terang: "Light",
  Gelap: "Dark",
  "Tema buah": "Piece theme",
  Klasik: "Classic",
  "Analisis otomatis saat impor": "Analyze automatically on import",
  "Bisukan suara": "Mute sound",
  "Animasi langkah": "Move animations",
  Tutup: "Close",
  "Anda menang!": "You won!",
  "Anda kalah": "You lost",
  "Permainan seri": "Draw",
  "Mulai permainan baru": "Start a new game",
  "Pilih papan awal untuk ruang analisis bebas.":
    "Choose a starting board for free analysis.",
  "Dari posisi awal": "Starting position",
  "Atur buah sendiri": "Custom position",
  "Bawa permainanmu ke sini.": "Bring your game here.",
  "Sumber permainan": "Game source",
  Koleksi: "Library",
  "Tautan PGN": "PGN Link",
  "Tempel satu permainan PGN atau posisi FEN. Semua diproses di perangkat Anda.":
    "Paste one PGN game or FEN position. Everything is processed on your device.",
  "PGN atau FEN": "PGN or FEN",
  "Berkas permainan": "Game file",
  "Unggah berkas": "Upload file",
  "Gunakan contoh Opera Game": "Use the Opera Game example",
  "Buka analisis": "Open analysis",
  "Belum ada permainan tersimpan.": "No saved games yet.",
  "Batas berkas 2 MB. Pilih satu permainan PGN.":
    "File limit is 2 MB. Choose a single PGN game.",
  "Format belum valid. Periksa notasi PGN atau enam bagian FEN dan pastikan semua langkah legal.":
    "Invalid format. Check the PGN notation or the six FEN fields and make sure every move is legal.",
  "Atur buah": "Place pieces",
  "Pilih buah lalu klik petak, atau seret buah ke papan.":
    "Choose a piece, then click a square, or drag it onto the board.",
  "Buah siap diletakkan": "Piece ready to place",
  "Pilih petak berisi buah untuk menghapusnya":
    "Select a piece on the board to delete it",
  "Hapus buah": "Delete piece",
  "Selesai mengatur": "Finish setup",
  Menteri: "Queen",
  Benteng: "Rook",
  Gajah: "Bishop",
  Kuda: "Knight",
  Pion: "Pawn",
  Raja: "King",
  menteri: "queen",
  benteng: "rook",
  gajah: "bishop",
  pion: "pawn",
  raja: "king",
  "Alur permainan": "Game progression",
  "Keluar dari notasi": "Outside the game line",
  Langkah: "Move",
  "Notasi permainan": "Game notation",
  "Variasi terbaik": "Best variations",
  "Variasi dan pengaturan engine": "Engine variations and settings",
  "dari jalur utama": "from the main line",
  "dari Variasi": "from Variation",
  "↳ Variasi": "↳ Variation",
  "· Variasi": "· Variation",
  "Ada variasi": "Has a variation",
  "Ada variasi dari posisi ini": "There is a variation from this position",
  "Anda menjelajahi variasi baru.": "You are exploring a variation.",
  "Kembali ke jalur utama": "Back to the main line",
  "Kembali ke notasi": "Back to game",
  "Kembali ke langkah terakhir notasi asli":
    "Return to the last move of the original game",
  "Ke posisi awal": "Go to the starting position",
  "Ke posisi terakhir": "Go to the final position",
  "Langkah sebelumnya": "Previous move",
  "Langkah berikutnya": "Next move",
  "Balik papan (F)": "Flip board (F)",
  "Posisi awal": "Starting position",
  "Posisi kustom": "Custom position",
  "← → navigasi": "← → navigate",
  "← → Navigasi": "← → Navigate",
  "balik papan": "flip board",
  "Balik papan": "Flip board",
  Engine: "Engine",
  Undo: "Undo",
  "Kategori langkah": "Categories",
  Ancaman: "Threats",
  "Ekspor FEN": "Export FEN",
  "Ekspor PGN": "Export PGN",
  "Salin FEN": "Copy FEN",
  "Salin PGN": "Copy PGN",
  "FEN disalin": "FEN copied",
  "PGN disalin": "PGN copied",
  "Gagal menyalin ke clipboard": "Could not copy to clipboard",
  "Ekspor catatan": "Export Notes",
  "Waktu berpikir": "Thinking time",
  "AKURASI PERMAINAN": "GAME ACCURACY",
  "Metode akurasi": "Accuracy method",
  "Analisis ulang": "Analyze Again",
  "Analisis seluruh permainan": "Analyze full game",
  "Hentikan ulasan": "Stop review",
  "Ringkasan penilaian langkah": "Move rating summary",
  "Book Move": "Book Move",
  Brilian: "Brilliant",
  Terbaik: "Best",
  "Sangat baik": "Excellent",
  Baik: "Good",
  "Peluang terlewat": "Missed opportunity",
  "Kurang tepat": "Inaccuracy",
  Kesalahan: "Mistake",
  Blunder: "Blunder",
  "Catatan pelatih": "Coach notes",
  "Tampilkan catatan pelatih": "Show Coach Notes",
  "Menilai langkah…": "Rating move…",
  "Penilaian tidak tersedia": "Move rating unavailable",
  "Belum dianalisis": "Not analyzed",
  "Jalankan analisis untuk melihat perjalanan permainan.":
    "Run analysis to see the game progression.",
  "Grafik evaluasi permainan": "Game evaluation graph",
  "Tentang analisis": "About analysis",
  "Ide yang layak diingat.": "Ideas worth remembering.",
  "Catatan untuk posisi ini tersimpan otomatis di browser Anda.":
    "Notes for this position are saved automatically in your browser.",
  "Apa rencanamu? Ancaman apa yang perlu diperhatikan?":
    "What is your plan? Which threats should you watch?",
  "Tersimpan di perangkat": "Saved on this device",
  "Mainkan langkah untuk melihat penilaian otomatis.":
    "Make a move to see its automatic rating.",
  "Stockfish sedang menilai langkah ini secara otomatis…":
    "Stockfish is automatically evaluating this move…",
  "Engine sedang menyiapkan variasi…": "The engine is preparing variations…",
  "Aktifkan live engine di tab Opsi untuk menganalisis posisi.":
    "Enable the live engine in Options to analyze this position.",
  "Mainkan beberapa langkah atau impor PGN untuk mengulas permainan.":
    "Play a few moves or import a PGN to review a game.",
  "Papan catur interaktif": "Interactive chessboard",
  "Anotasi papan": "Board annotations",
  "Klik kanan: tandai petak. Klik kanan + tarik: panah. Shift: hijau, Ctrl: merah, Alt: biru. Klik kiri/Esc: hapus.":
    "Right-click: mark a square. Right-click and drag: arrow. Shift: green, Ctrl: red, Alt: blue. Left-click/Esc: clear.",
  "Klik kanan untuk menandai petak, tarik klik kanan untuk panah. Keyboard: fokuskan petak, tekan A di petak asal dan tujuan. Escape menghapus anotasi.":
    "Right-click to mark a square; right-drag to draw an arrow. Keyboard: focus a square, press A at the start and end. Escape clears annotations.",
  "Pilih promosi": "Choose promotion",
  "Promosikan pion": "Promote pawn",
  Batal: "Cancel",
  "Permainan ini sudah ada di koleksi.":
    "This game is already in your library.",
  "Permainan tersimpan di koleksi.": "Game saved to your library.",
  "Permainan dihapus dari koleksi.": "Game removed from your library.",
  "KOLEKSI PRIBADI": "PERSONAL LIBRARY",
  "Halaman untuk perjalananmu.": "A place for your journey.",
  "Simpan permainan yang berarti, dan kunjungi lagi kapan saja.":
    "Save meaningful games and revisit them whenever you like.",
  "permainan tersimpan": "saved games",
  "Cari koleksi": "Search library",
  "Cari pemain atau permainan…": "Search players or games…",
  "Hapus permainan": "Delete game",
  "Hapus dari koleksi?": "Remove from library?",
  "akan dihapus dari penyimpanan koleksi lokal.":
    "will be removed from your local game library.",
  "Koleksi disimpan di browser ini. Salin PGN untuk mencadangkan permainan.":
    "Your library is stored in this browser. Copy PGN to back up your games.",
  "Belum ada yang cocok.": "No matching games.",
  "Coba nama pemain atau kata kunci lain.":
    "Try another player name or keyword.",
  "Buka ruang analisis, lalu klik Simpan. Permainanmu akan tersusun di sini.":
    "Open analysis, then click Save. Your games will appear here.",
  "Impor permainan pertama": "Import your first game",
  Buka: "Open",
  Cari: "Search",
  Username: "Username",
  "Arsip bulan": "Month archive",
  "Permainan impor": "Imported game",
  "Sumber: database puzzle Lichess · CC0 ↗":
    "Source: Lichess puzzle database · CC0 ↗",
  "Puzzle Lichess": "Lichess puzzles",
  "Temukan langkah terbaik dari permainan nyata di Lichess.":
    "Find the best move in real games from Lichess.",
  "puzzle selesai": "puzzles solved",
  "puzzle tersimpan": "cached puzzles",
  "Puzzle berikutnya": "Next Puzzle",
  Navigasi: "Navigate",
  "Riwayat Puzzle": "Puzzle History",
  "Melihat riwayat puzzle": "Reviewing puzzle history",
  "Mainkan ulang puzzle": "Replay puzzle",
  "Kembali ke puzzle aktif": "Return to current puzzle",
  "Lanjutkan Learn": "Continue Learn",
  "Langkah latihan kurang tepat": "Incorrect training move",
  "Klik tautan riwayat untuk meninjau posisi dan solusi. Hingga 100 puzzle disimpan lengkap di perangkat. Timer puzzle aktif berhenti selama meninjau riwayat; streak tidak berubah.":
    "Click a history link to review its position and solution. Up to 100 complete puzzles are saved on this device. The current puzzle's timer stops while reviewing history; your streak is unchanged.",
  "Puzzle #": "Puzzle #",
  "Puzzle terselesaikan": "Solved",
  "Selesai dengan kesalahan": "Solved with mistakes",
  "Puzzle dilewati": "Skipped",
  entri: "entries",
  "Panduan puzzle": "Puzzle guide",
  "Tujuan latihan": "How to solve",
  "Saat lawan membalas, antrekan hingga lima langkah. Langkah dijalankan saat giliranmu jika masih legal dan tetap dinilai sesuai solusi puzzle. Klik kanan atau tekan Esc untuk membatalkan antrean.":
    "While the opponent replies, queue up to five moves. Each move runs on your turn if still legal and is checked against the puzzle solution. Right-click or press Esc to cancel the queue.",
  "Mainkan semua langkah solusi untuk sisi yang ditandai melangkah. Balasan lawan akan bergerak otomatis.":
    "Find the full solution for the side marked to move. The opponent's replies play automatically.",
  "Streak dan rekor": "Streak and best",
  "Penyelesaian tanpa langkah salah menambah streak. Langkah salah atau melewati puzzle mereset streak; rekor terbaik tetap tersimpan.":
    "A clean solve adds to your streak. A wrong move or skipping resets the current streak; your best streak stays saved.",
  "Lanjut otomatis dan lewati": "Auto next and skip",
  "Auto next memuat puzzle berikutnya setelah solusi selesai. Matikan di Opsi jika ingin tetap di posisi akhir. Skip puzzle mencatat durasi lalu mengambil puzzle lain.":
    "Auto next loads another puzzle after a solve. Turn it off in Options to stay on the final position. Skip puzzle records your time before loading another.",
  "Riwayat dan waktu": "History and time",
  "Riwayat di sidebar mencatat puzzle selesai atau dilewati serta waktu sejak puzzle dimuat sampai tindakan tersebut.":
    "The sidebar history lists solved and skipped puzzles, with the time from loading the puzzle to that action.",
  "Rating dan bar evaluasi": "Rating and evaluation bar",
  "Rating adalah perkiraan tingkat puzzle dari Lichess, bukan rating pemain. Bar evaluasi memakai Stockfish lokal dan bisa dimatikan di Opsi.":
    "The rating estimates puzzle difficulty; it is not a player rating. The evaluation bar uses local Stockfish and can be switched off in Options.",
  "Koleksi puzzle": "Puzzle collection",
  "Hingga lima puzzle disimpan sementara di perangkat. Puzzle yang dipakai akan diganti agar antrean terisi kembali.":
    "Up to five puzzles are cached on this device. Used puzzles are replaced to refill the queue.",
  "Lihat puzzle ini di Lichess ↗": "View this puzzle on Lichess ↗",
  "Puzzle yang selesai atau dilewati akan muncul di sini.":
    "Completed and skipped puzzles will appear here.",
  "Lanjut otomatis": "Auto next",
  "Lewati puzzle": "Skip Puzzle",
  "Lewati puzzle ini?": "Skip this puzzle?",
  "Melewati puzzle ini akan memutus streak Anda. Rekor terbaik tetap tersimpan.":
    "Skipping this puzzle will break your current streak. Your best streak will stay saved.",
  "Tetap lewati": "Skip anyway",
  Puzzle: "Puzzle",
  Streak: "Streak",
  Rekor: "Best",
  "streak berjalan": "current streak",
  rekor: "best",
  "Waktu puzzle": "Puzzle time",
  "waktu puzzle": "puzzle time",
  melangkah: "to move",
  "Rating ": "Rating ",
  "Lihat di Lichess ↗": "View on Lichess ↗",
  "Tema puzzle": "Puzzle theme",
  Campuran: "Mixed",
  "Mat dalam 1 langkah": "Mate in 1",
  Garpu: "Fork",
  Ikatan: "Pin",
  Pengorbanan: "Sacrifice",
  Kesulitan: "Difficulty",
  "Sangat mudah": "Very easy",
  Mudah: "Easy",
  Normal: "Normal",
  Sulit: "Hard",
  "Sangat sulit": "Very hard",
  "Temukan langkah terbaik. Periksa skak, tangkapan, dan ancaman.":
    "Find the best move. Check forcing moves, captures, and threats.",
  "Cari langkah yang memaksa balasan lawan.":
    "Look for a move that forces your opponent to respond.",
  "Mengambil puzzle dari Lichess…": "Loading puzzles from Lichess…",
  "Pilih tema untuk memulai puzzle.":
    "Choose a theme to start solving puzzles.",
  "Belum ada puzzle baru. Coba tema lain.":
    "No new puzzles yet. Try another theme.",
  "Coba lagi": "Try Again",
  "Tepat. Lanjutkan idemu!": "Correct. Continue your idea!",
  "Langkah legal, tetapi belum sesuai ide latihan. Periksa petunjuk dan coba lagi.":
    "That move is legal, but it does not solve the exercise. Check the hint and try again.",
  "Langkah puzzle kurang tepat": "Incorrect move",
  "Langkah puzzle tepat": "Correct move",
  "Balasan terbaik lawan:": "Opponent's best reply:",
  ". Coba langkah lain dari posisi semula.":
    ". Try another move from the original position.",
  "Permainan berakhir setelah langkah ini. Coba langkah lain untuk menemukan solusi puzzle.":
    "This move ends the game. Try another move to find the puzzle solution.",
  "Balasan engine belum tersedia. Coba langkah lain dari posisi semula.":
    "The engine reply is unavailable. Try another move from the original position.",
  "Langkah ini belum menyelesaikan puzzle. Sedang mencari balasan terbaik lawan…":
    "This move does not solve the puzzle. Finding the opponent's best reply…",
  "Langkah tepat. Lanjutkan solusi Anda.":
    "Correct move. Continue the solution.",
  "Semua langkah solusi telah ditemukan.":
    "You found every move in the solution.",
  "Jawaban ditampilkan": "Solution revealed",
  "Jalur selesai!": "Line completed!",
  "Lawan membalas…": "Opponent responding…",
  "Jelajahi urutan langkah": "Explore the move sequence",
  Petunjuk: "Hint",
  "Lihat jawaban": "Show solution",
  "Ulangi latihan": "Try Again",
  "Analisis posisi": "Analyze Position",
  Pelajari: "Learn",
  Latihan: "Practice",
  "Kamu sudah mempelajari jalur ini. Ulangi beberapa kali sampai memahami idenya.":
    "You completed this line. Repeat it until you understand the idea.",
  "TEMAN LATIHANMU": "YOUR TRAINING PARTNER",
  "Lawan yang lebih teliti untuk menguji kebiasaan baikmu.":
    "A more careful opponent to test your good habits.",
  "Pemain santai": "Casual player",
  "Pemain klub": "Club player",
  "Teman belajar": "Learning partner",
  "Tantangan penuh": "Full challenge",
  "Siap untuk langkah pertama?": "Ready for the first move?",
  "Stockfish lokal": "Local Stockfish",
  "Pilih tantangan": "Choose a challenge",
  Warna: "Color",
  "● Putih": "● White",
  "● Hitam": "● Black",
  "Waktu permainan": "Time control",
  "Tanpa batas · latihan santai": "Unlimited · casual practice",
  "5 menit per pemain": "5 minutes per player",
  "10 menit per pemain": "10 minutes per player",
  "Mulai permainan": "Start Game",
  "Level adalah preset latihan, bukan rating Elo terkalibrasi. Jam pada mode latihan dapat dipulihkan dengan memulai ulang.":
    "Levels are practice presets, not calibrated Elo ratings. Restarting resets the practice clock.",
  "Sedang berpikir…": "Thinking…",
  "Anda menyerah. Bot menang.": "You resigned. The bot wins.",
  "Permainan berakhir remis.": "The game is drawn.",
  "Ulas permainan": "Review game",
  "Ulang langkah": "Undo move",
  Menyerah: "Resign",
  "Akhiri permainan ini?": "End this game?",
  "Lanjut bermain": "Continue playing",
  "Ubah pengaturan permainan": "Change game settings",
  "Nikmati permainannya.": "Enjoy the game.",
  "Stockfish pada kekuatan penuh dalam batas waktu satu detik.":
    "Full-strength Stockfish with a one-second time limit.",
  "Siap menemukan taktik dan memanfaatkan langkah yang terlewat.":
    "Ready to find tactics and capitalize on missed moves.",
  "Buah putih": "White pieces",
  "Buah hitam": "Black pieces",
  Pemula: "Beginner",
  Menengah: "Intermediate",
  Lanjutan: "Advanced",
  "OPENING EXPLORER": "OPENING EXPLORER",
  "Semua opening": "All openings",
  "Cari opening": "Search openings",
  "Cari opening atau kode ECO…": "Search opening or ECO code…",
  "opening pilihan": "selected openings",
  "Untuk putih": "For white",
  "Untuk hitam": "For black",
  "Opening belum ditemukan": "No openings found",
  "Coba nama, kode ECO, atau filter lain.":
    "Try another name, ECO code, or filter.",
  "Pahami idenya.": "Understand the idea.",
  "Pahami satu ide.": "Understand one idea.",
  "Jangan hanya menghafal. Temukan alasan di balik setiap langkah.":
    "Go beyond memorization. Find the reason behind each move.",
  "Latih urutan opening": "Practice the opening sequence",
  "Lihat di papan": "View on board",
  Terbuka: "Open",
  "Semi-terbuka": "Semi-open",
  Tertutup: "Closed",
  Sistem: "System",
  "Repertoar lokal terkurasi · Jalur contoh untuk belajar, bukan database statistik pertandingan.":
    "Curated local repertoire · Sample lines for learning, rather than game statistics.",
  "Ide yang perlu dibawa.": "Ideas to take away.",
  "AKADEMI KUDA": "KUDA ACADEMY",
  "Belajar dengan ritmemu sendiri": "Learn at your own pace",
  "Pelajaran singkat. Papan interaktif. Pemahaman yang bertahan.":
    "Short lessons. Interactive boards. Lasting understanding.",
  "Perjalanan belajarmu": "Your learning journey",
  "Pelajari sekarang": "Learn now",
  Selesai: "Completed",
  "Luangkan waktu untuk": "Make time for",
  "rasa ingin tahumu.": "your curiosity.",
  "Pelajarannya tinggal": "A lesson is just",
  menit: "minutes",
  "Aturan khusus": "Special rules",
  Dasar: "Basics",
  Taktik: "Tactics",
  Strategi: "Strategy",
  Skakmat: "Checkmate",
  "Belajar dengan memainkan idenya.": "Learn by playing the idea.",
  "Selamat datang di Kuda.": "Welcome to Kuda.",
  "RUANG KECIL UNTUK PERMAINAN BESAR": "A SMALL SPACE FOR GREAT GAMES",
  "Baca posisi, periksa ancaman, lalu coba langkahmu langsung di papan.":
    "Read the position, check threats, then try your move on the board.",
  "Permainan, catatan, dan progres disimpan di localStorage browser. Ekspor PGN untuk salinan cadangan permainan Anda.":
    "Games, notes, and progress are stored in your browser. Export PGN for a backup of your games.",
  "RISET & TEKNOLOGI": "RESEARCH & TECHNOLOGY",
  "Engine lokal WebAssembly · GPL v3": "Local WebAssembly engine · GPL v3",
  "Game review dan latihan kesalahan": "Game review and mistake practice",
  "Analisis, study, opening, dan latihan":
    "Analysis, studies, openings, and practice",
  "Latihan berdasarkan motif taktik": "Practice by tactical theme",
  "Dashboard Shell resmi, React & Tailwind":
    "Official Dashboard Shell, React & Tailwind",
  "12 jalur terkurasi dengan penjelasan dan latihan urutan.":
    "12 curated lines with explanations and move practice.",
  "9 tutorial interaktif tentang dasar, taktik, dan aturan khusus.":
    "9 interactive lessons covering basics, tactics, and special rules.",
  "6 tantangan terkurasi untuk mengenali pola.":
    "6 curated challenges for recognizing patterns.",
  "ulas seluruh permainan, periksa evaluasi dan variasi, tambahkan catatan, lalu latih ulang kesalahan.":
    "review full games, inspect evaluations and variations, add notes, and practice mistakes.",
  "pilih satu dari empat preset, warna, dan waktu. Gunakan petunjuk saat belajar.":
    "choose one of four presets, your color, and a time control. Use hints while learning.",
  "simpan permainan dan ekspor PGN.": "save games and export PGN.",
  "navigasi langkah ·": "move navigation ·",
  "balik papan ·": "flip board ·",
  "tutup dialog": "close dialog",
  "Memahami hasil analisis": "Understanding analysis results",
  "Evaluasi positif menguntungkan putih; negatif menguntungkan hitam. M menunjukkan jarak menuju skakmat menurut engine.":
    "Positive evaluations favor White; negative evaluations favor Black. M indicates the engine's estimated distance to checkmate.",
  "Akurasi adalah estimasi aplikasi berdasarkan perubahan peluang menang dari evaluasi Stockfish, dengan kurva publik yang juga digunakan Lichess. Label langkah memakai ambang aplikasi sendiri dan tidak sama dengan skor resmi platform lain.":
    "Accuracy is an app estimate based on changes in winning chances from Stockfish evaluations, using the public curve also used by Lichess. Move labels use this app's thresholds and do not match official scores from other platforms.",
  "Peluang terlewat menandai kesempatan taktis untuk":
    "A missed opportunity marks a tactical chance to",
  "Peluang terlewat menandai kesempatan taktis berupa tangkapan atau skak yang diabaikan: keunggulan minimal +2 turun di bawah +1, atau posisi sekitar seimbang (−0,5 sampai +0,5) turun ke −2 atau lebih buruk, dari sudut pemain yang melangkah. Kedua evaluasi memerlukan depth minimal 12. Skor akurasi tetap dihitung dari penurunan peluang menang.":
    "A missed opportunity marks an overlooked tactical capture or check: an advantage of at least +2 drops below +1, or a balanced position (−0.5 to +0.5) drops to −2 or worse from the mover's perspective. Both evaluations require depth 12 or higher. Accuracy is still based on the drop in winning chances.",
  "Brilian memakai aturan lokal: pilihan utama engine pada depth minimal 12 yang mengorbankan buah, tetap mempertahankan posisi, dan tidak langsung mendapatkan kembali material dalam variasi utama. Ini perkiraan aplikasi, bukan label resmi platform lain.":
    "Brilliant uses a local rule: the engine's top move at depth 12 or higher sacrifices material while maintaining a strong position, without immediately recovering it in the main variation. This is an app estimate, not an official label from another platform.",
  "Book Move dikenali dari posisi dan langkah dalam database opening Lichess yang tersimpan lokal. Transposisi ikut dikenali. Langkah di luar database belum tentu buruk. Label ini terpisah dari skor akurasi Stockfish.":
    "Book moves are recognized by position and move in the locally stored Lichess opening database. Transpositions are included. A move outside the database is not necessarily bad. This label is separate from Stockfish accuracy.",
  "Ulasan cepat memakai 350 ms per posisi. Posisi rumit atau pengorbanan mungkin membutuhkan pencarian lebih lama. Buka tab Opsi dan naikkan waktu analisis untuk memeriksanya.":
    "Quick review uses 350 ms per position. Complex positions or sacrifices may need longer searches. Open Options and increase the analysis time to investigate.",
  "Stockfish lite memakai jaringan yang lebih kecil daripada versi penuh. Catatan pelatih memakai aturan dan hasil engine, tanpa LLM atau API eksternal.":
    "Stockfish Lite uses a smaller network than the full version. Coach notes use rules and engine results, without an LLM or external API.",
  "Dokumentasi evaluasi Stockfish ↗": "Stockfish evaluation documentation ↗",
  "Ambil kendali pusat": "Take control of the center",
  "Empat petak kecil, pengaruh yang besar.":
    "Four small squares, a big influence.",
  "Kuasai pusat, aktifkan buah, dan jaga raja. Jadikan tiga prinsip ini bagian dari setiap permainan.":
    "Control the center, activate your pieces, and protect your king. Make these three principles part of every game.",
  "Petak e4, d4, e5, dan d5 adalah pusat papan.":
    "The squares e4, d4, e5, and d5 form the center of the board.",
  "Buah yang menguasai pusat memiliki lebih banyak pilihan.":
    "Pieces controlling the center have more options.",
  "Gerakkan buah kecil di opening: kuda dan gajah.":
    "Develop your minor pieces in the opening: knights and bishops.",
  "Kembangkan buahmu": "Develop your pieces",
  "Bawa kuda dan gajah ke permainan.":
    "Bring your knights and bishops into play.",
  "Perkembangan aktif menghubungkan buah dengan pusat dan menyiapkan raja untuk rokade.":
    "Active development connects your pieces to the center and prepares your king to castle.",
  "Hindari menggerakkan buah yang sama berulang kali tanpa alasan.":
    "Avoid moving the same piece repeatedly without a reason.",
  "Kembangkan buah kecil sesegera mungkin.":
    "Develop your minor pieces as soon as possible.",
  "Raja yang aman": "A safe king",
  "Pelajari kapan dan bagaimana melakukan rokade.":
    "Learn when and how to castle.",
  "Klik raja e1, lalu petak g1.": "Click the king on e1, then g1.",
  "Raja dan benteng belum pernah bergerak.":
    "The king and rook must not have moved.",
  "Tidak ada buah di antara keduanya.": "There must be no pieces between them.",
  "Raja tidak sedang skak dan tidak melewati atau mendarat di petak yang diserang.":
    "The king must not be in check, cross an attacked square, or land on one.",
  "Rokade memindahkan raja ke g1 dan benteng ke f1 dalam satu langkah. Raja tidak boleh melewati petak yang diserang.":
    "Castling moves the king to g1 and the rook to f1 in one move. The king must not cross an attacked square.",
  "Tangkap sambil lewat": "Capture en passant",
  "Pahami aturan en passant dengan praktik.":
    "Learn the en passant rule through practice.",
  "Pion e5 dapat mengambil pion d5 dengan melangkah ke d6.":
    "The pawn on e5 can capture the pawn on d5 by moving to d6.",
  "En passant hanya tersedia tepat setelah pion lawan maju dua petak dan mendarat di samping pionmu.":
    "En passant is available only immediately after an enemy pawn advances two squares and lands beside your pawn.",
  "Pionmu bergerak diagonal ke petak yang dilewati pion lawan.":
    "Your pawn moves diagonally to the square the enemy pawn passed through.",
  "Kesempatan en passant harus diambil pada giliran berikutnya.":
    "An en passant capture must be made on the very next move.",
  "Aturan ini tidak berlaku untuk buah selain pion.":
    "This rule applies only to pawns.",
  "Pion menjadi pahlawan": "A pawn becomes a hero",
  "Promosikan pion menjadi buah pilihanmu.":
    "Promote a pawn to the piece of your choice.",
  "Dorong pion a7 ke a8 dan pilih menteri.":
    "Advance the pawn from a7 to a8 and choose a queen.",
  "Pion putih berpromosi di baris 8; pion hitam di baris 1.":
    "White pawns promote on rank 8; Black pawns on rank 1.",
  "Pion yang mencapai baris terakhir wajib dipromosikan menjadi menteri, benteng, gajah, atau kuda.":
    "A pawn reaching the last rank must promote to a queen, rook, bishop, or knight.",
  "Kadang promosi kuda atau benteng diperlukan untuk taktik atau menghindari stalemate.":
    "Sometimes promoting to a knight or rook is needed for a tactic or to avoid stalemate.",
  "Satu kuda, dua ancaman": "One knight, two threats",
  "Fork kuda": "Knight fork",
  "Dua sasaran sekaligus": "Two targets at once",
  "Cari petak yang menjangkau raja dan buah bernilai tinggi.":
    "Look for a square attacking the king and a valuable piece.",
  "Kuda b5 dapat memberi skak sekaligus menyerang benteng a8.":
    "The knight on b5 can check the king and attack the rook on a8 at the same time.",
  "Nc7+ menyerang raja e8 dan benteng a8 sekaligus. Hitam harus menjawab skak terlebih dahulu.":
    "Nc7+ attacks the king on e8 and the rook on a8 simultaneously. Black must respond to the check first.",
  "Fork adalah satu buah yang menyerang dua atau lebih sasaran.":
    "A fork is one piece attacking two or more targets.",
  "Fork dengan skak sangat kuat karena raja harus segera diselamatkan.":
    "A fork with check is especially strong because the king must be protected immediately.",
  "Kekuatan pin": "The power of pins",
  "Batasi gerakan buah yang menjaga rajanya.":
    "Restrict a piece that protects its king.",
  "Absolute pin mengikat buah pada raja.":
    "An absolute pin ties a piece to its king.",
  "Buah yang terikat mutlak tidak boleh bergerak jika rajanya menjadi skak.":
    "An absolutely pinned piece cannot move if doing so exposes its king to check.",
  "Tambahkan tekanan pada buah terikat dengan aman.":
    "Safely increase pressure on the pinned piece.",
  "Kuda e7 terikat pada raja e8. Kuda tidak boleh bergerak meninggalkan lajur e karena akan membuka skak.":
    "The knight on e7 is pinned to the king on e8. It cannot leave the e-file because that would expose the king to check.",
  "Raja tanpa jalan pulang": "A king with no escape",
  "Skakmat baris belakang": "Back-rank mate",
  "Raja di baris belakang sering terkurung pionnya sendiri.":
    "A king on the back rank is often trapped by its own pawns.",
  "Benteng e1 dapat naik langsung ke baris kedelapan.":
    "The rook on e1 can move straight to the eighth rank.",
  "Benteng e1 tetap di lajur e. Majukan satu petak.":
    "Keep the rook on the e-file. Advance it one square.",
  "Re8# memberi skak pada raja g8. Pion f7, g7, dan h7 menutup semua petak pelariannya.":
    "Re8# checks the king on g8. The pawns on f7, g7, and h7 block all escape squares.",
  "Kenali raja yang terkurung pionnya sendiri.":
    "Recognize a king trapped by its own pawns.",
  "Benteng dan menteri bisa memanfaatkan lajur terbuka.":
    "Rooks and queens can use open files.",
  "Berikan petak pelarian kepada raja bila pertahanan membutuhkannya.":
    "Give your king an escape square when the defense needs one.",
  "Seni pengorbanan Morphy": "Morphy's art of sacrifice",
  "Korbankan menteri untuk membuka kombinasi skakmat paksa.":
    "Sacrifice the queen to unleash a forced checkmate combination.",
  "Korbankan menteri di b8 agar kuda meninggalkan d7.":
    "Sacrifice the queen on b8 to lure the knight away from d7.",
  "Qb8+ memaksa Nxb8, lalu Rd8#. Semua buah aktif putih bekerja bersama untuk menutup petak raja.":
    "Qb8+ forces Nxb8, followed by Rd8#. White's active pieces work together to close every escape square.",
  "Kombinasi memaksa dimulai dengan skak, tangkapan, atau ancaman langsung.":
    "Forcing combinations start with checks, captures, or direct threats.",
  "Pengorbanan bernilai bila menghasilkan skakmat paksa.":
    "A sacrifice pays off when it forces checkmate.",
  "Perhatikan koordinasi gajah g5 dan benteng d1.":
    "Notice how the bishop on g5 and rook on d1 work together.",
  "Italian Game. Klasik untuk sebuah alasan.":
    "Italian Game. A classic for a reason.",
  "Kontrol pusat, kembangkan buah, dan amankan raja. Semua dalam satu opening.":
    "Control the center, develop your pieces, and protect your king. All in one opening.",
  "Setelah e4 dan Nf3, aktifkan gajah ke c4.":
    "After e4 and Nf3, develop the bishop to c4.",
  "Latih urutan e4, Nf3, lalu d4. Hitam menjawab otomatis.":
    "Practice e4, Nf3, then d4. Black responds automatically.",
  "Langkah pertama.": "The first move.",
  "Rencana yang lebih besar": "A bigger plan",
  "Kembangkan buah sambil mempertahankan pusat.":
    "Develop your pieces while maintaining the center.",
  "Perkembangan alami, pusat yang kuat, dan tekanan ke f7. Titik awal yang nyaman untuk memahami opening.":
    "Natural development, a strong center, and pressure on f7. A comfortable starting point for understanding openings.",
  "Kuasai pusat dengan e4 dan siapkan d4.":
    "Control the center with e4 and prepare d4.",
  "Kembangkan kuda sebelum menggerakkan menteri.":
    "Develop knights before moving the queen.",
  "Gajah di c4 mengincar petak f7.": "The bishop on c4 targets f7.",
  "Amankan raja dengan rokade pendek.": "Secure the king by castling kingside.",
  "Jangan buru-buru menyerang f7. Selesaikan perkembangan dan perkuat pusat dahulu.":
    "Do not rush to attack f7. Finish development and strengthen your center first.",
  "Jawaban asimetris terhadap 1.e4. Hitam menukar pion sayap untuk mendapatkan permainan aktif di pusat.":
    "An asymmetric answer to 1.e4. Black exchanges a flank pawn for active central play.",
  "c5 mengontrol d4 dari sisi sayap.": "c5 controls d4 from the flank.",
  "Tukar pion c untuk membuka lajur c.":
    "Exchange the c-pawn to open the c-file.",
  "Kembangkan kuda ke f6 untuk menekan e4.":
    "Develop the knight to f6 to put pressure on e4.",
  "a6 pada Najdorf membatasi lompatan ke b5.":
    "In the Najdorf, a6 limits jumps to b5.",
  "Dalam posisi tajam, perhatikan keselamatan raja sebelum memulai serangan sayap.":
    "In sharp positions, check king safety before starting a flank attack.",
  "Tawarkan pion c untuk menantang pusat hitam dan membangun keunggulan ruang.":
    "Offer the c-pawn to challenge Black's center and gain space.",
  "Bangun pusat dengan d4.": "Build a center with d4.",
  "c4 menantang pion d5.": "c4 challenges the d5 pawn.",
  "Pertahankan tekanan sambil mengembangkan buah.":
    "Maintain pressure while developing your pieces.",
  "Keluarkan gajah c1 sebelum memainkan e3.":
    "Develop the c1 bishop before playing e3.",
  "Utamakan perkembangan. Tidak perlu mempertahankan setiap pion dengan mengorbankan tempo.":
    "Prioritize development. You do not need to defend every pawn at the cost of a tempo.",
  "Opening klasik yang menekan pertahanan pion e5 dan mengarah ke pertarungan strategis.":
    "A classic opening that pressures the defense of e5 and leads to a strategic struggle.",
  "Bb5 memberi tekanan pada kuda penjaga e5.":
    "Bb5 pressures the knight defending e5.",
  "Rokade untuk mengamankan raja.": "Castle to secure your king.",
  "Jaga gajah dengan mundur ke a4 dan b3.":
    "Keep the bishop by retreating to a4 and b3.",
  "Re1 memperkuat e4 dan menyiapkan permainan pusat.":
    "Re1 strengthens e4 and prepares central play.",
  "Hindari kehilangan terlalu banyak tempo dengan menteri.":
    "Avoid losing too many tempi with the queen.",
  "Buka pusat lebih awal dan bangun permainan aktif dengan perkembangan cepat.":
    "Open the center early and build active play through rapid development.",
  "d4 membuka pusat saat kedua raja masih di tengah.":
    "d4 opens the center while both kings are still uncastled.",
  "Ambil kembali dengan kuda.": "Recapture with the knight.",
  "Kembangkan buah dengan ancaman.": "Develop pieces with threats.",
  "Rokade sebelum membuka pusat.": "Castle before opening the center.",
  "Dalam pusat terbuka, satu tempo perkembangan sering lebih berharga daripada langkah pion tambahan.":
    "In an open center, one tempo of development is often worth more than an extra pawn move.",
  "Pertahanan solid dengan c6 dan d5. Pelajari cara mengembangkan gajah sebelum menutup strukturnya.":
    "A solid defense with c6 and d5. Learn to develop the bishop before closing the structure.",
  "c6 mendukung dorongan d5.": "c6 supports the d5 advance.",
  "d5 langsung menantang pusat.": "d5 immediately challenges the center.",
  "Kembangkan gajah ke f5 sebelum e6.": "Develop the bishop to f5 before e6.",
  "Perhatikan tekanan hitam melalui c5.": "Watch for Black's pressure with c5.",
  "Rantai pion yang kuat, serangan balik di sayap menteri, dan pertarungan atas pusat putih.":
    "A strong pawn chain, queenside counterplay, and a battle against White's center.",
  "e6 menyiapkan d5.": "e6 prepares d5.",
  "c5 menyerang basis rantai pion d4.":
    "c5 attacks the base of White's pawn chain on d4.",
  "Nc6 menambah tekanan ke d4.": "Nc6 adds pressure on d4.",
  "Qb6 menekan b2 dan d4.": "Qb6 pressures b2 and d4.",
  "Cari cara mengaktifkan gajah c8; jangan membiarkannya terkurung sepanjang permainan.":
    "Find a way to activate the c8 bishop; do not leave it trapped throughout the game.",
  "Pertahanan simetris yang mengajarkan permainan pusat dan ketelitian taktis.":
    "A symmetrical defense that teaches central play and tactical precision.",
  "Nf6 mengontrol e4.": "Nf6 controls e4.",
  "Lawan serangan ke e5 dengan tekanan ke e4.":
    "Meet pressure on e5 by attacking e4.",
  "Usir kuda putih dengan d6 sebelum mengambil e4.":
    "Drive back White's knight with d6 before capturing e4.",
  "Urutan langkah penting: mengambil e4 terlalu cepat dapat mengundang taktik.":
    "Move order matters: capturing e4 too early can allow tactics.",
  "Sistem yang mudah dipelajari dengan gajah aktif di f4 dan struktur pion yang kokoh.":
    "An accessible system with an active bishop on f4 and a solid pawn structure.",
  "Pertahankan struktur pion d4–e3.": "Maintain the d4–e3 pawn structure.",
  "Kembangkan kuda ke f3 dan d2.": "Develop the knights to f3 and d2.",
  "e3 membuka jalur bagi gajah f1.": "e3 opens the diagonal for the f1 bishop.",
  "London tetap membutuhkan respons terhadap lawan. Hindari memainkan urutan hafalan tanpa memeriksa ancaman.":
    "The London still requires responses to the opponent. Avoid playing memorized moves without checking threats.",
  "Biarkan putih membangun pusat lalu tantang dengan buah aktif dan terobosan pion.":
    "Let White build a center, then challenge it with active pieces and pawn breaks.",
  "Fianchetto gajah ke g7.": "Fianchetto the bishop to g7.",
  "Tantang pusat putih pada langkah kedua.":
    "Challenge White's center on the second move.",
  "Gunakan c5 untuk menyerang basis rantai pion.":
    "Use c5 to attack the base of the pawn chain.",
  "Pusat besar putih bukan kelemahan dengan sendirinya. Pilih momen terobosan dengan cermat.":
    "White's large center is not inherently weak. Time your pawn breaks carefully.",
  "Kontrol d5 dari sayap dan pertahankan fleksibilitas struktur pusat.":
    "Control d5 from the flank and keep the center flexible.",
  "c4 menekan d5 tanpa langsung memainkan pion d.":
    "c4 pressures d5 without committing the d-pawn immediately.",
  "Nc3 memperkuat kontrol pusat.": "Nc3 strengthens central control.",
  "Fianchetto ke g2 mengaktifkan diagonal panjang.":
    "A fianchetto to g2 activates the long diagonal.",
  "Pilih struktur pusat sesuai langkah hitam.":
    "Choose your central structure in response to Black's moves.",
  "Opening ini fleksibel dan dapat bertransposisi. Pahami struktur, bukan sekadar urutan.":
    "This opening is flexible and can transpose. Understand the structures, not just the move order.",
  "Langsung tantang e4 dengan d5 dan pelajari keseimbangan antara aktivitas menteri dan tempo.":
    "Challenge e4 immediately with d5 and learn the balance between queen activity and tempo.",
  "e5 menantang pusat putih.": "e5 challenges White's center.",
  "Setelah Qa5, amati serangan terhadap menteri dan diagonal a5–e1.":
    "After Qa5, watch attacks on the queen and the a5–e1 diagonal.",
  "Ruang hitam lebih sempit, sehingga pertukaran buah yang tepat dapat membantu.":
    "Black has less space, so well-timed exchanges can help.",
  "Pertimbangkan keselamatan raja ketika lajur terbuka.":
    "Consider king safety when files open.",
  "Gunakan fork untuk mendapatkan material.": "Use a fork to win material.",
  "Kuda g5 dapat melompat ke f7 dan menyerang h8.":
    "The knight on g5 can jump to f7 and attack h8.",
  "Kuda adalah satu-satunya buah yang dapat melompati pertahanan.":
    "The knight is the only piece that can jump over other pieces.",
  "Raja yang terhimpit": "A trapped king",
  "Smothered mate terjadi saat raja terkurung buah sendiri dan diskak kuda.":
    "A smothered mate occurs when a king trapped by its own pieces is checkmated by a knight.",
  "Kuda memberi skak pada raja yang semua petak sekitarnya dipenuhi buah sendiri.":
    "A knight checks a king whose surrounding squares are occupied by friendly pieces.",
  "Jalan terakhir": "The final path",
  "Giliran hitam bersinar": "Black's turn to shine",
  "Hitam melangkah. Manfaatkan baris pertama.":
    "Black to move. Use the first rank.",
  "Benteng e8 turun ke baris pertama.":
    "The rook on e8 moves down to the first rank.",
  "Re1# memanfaatkan raja putih yang terkurung pion f2, g2, dan h2.":
    "Re1# exploits White's king trapped by the pawns on f2, g2, and h2.",
  "Pola baris belakang berlaku untuk kedua warna.":
    "Back-rank patterns apply to both colors.",
  "Putih melangkah. Temukan skakmat.": "White to move. Find checkmate.",
  "Skakmat 1 langkah": "Mate in 1",
  "Skakmat 2 langkah": "Mate in 2",
  "Gunakan kerja sama raja dan menteri untuk menutup semua petak.":
    "Coordinate the king and queen to cover every square.",
  "Raja sedang skak: tangani ancaman terlebih dahulu.":
    "The king is in check: deal with the threat first.",
  "Langkah ini menangkap buah lawan.": "This move captures an enemy piece.",
  "Rokade mengamankan raja dan mengaktifkan benteng.":
    "Castling secures the king and activates the rook.",
  "Lanjutkan dengan memeriksa ancaman lawan dan aktivitas buah.":
    "Continue by checking the opponent's threats and piece activity.",
  "mempertahankan posisi dengan baik": "maintains a good position",
  "sesuai pilihan utama Stockfish": "matches Stockfish's top choice",
  "mempertahankan keseimbangan": "maintain equality",
  "meraih keunggulan menang": "gain a winning advantage",
  "Skakmat. Putih menang!": "Checkmate. White wins!",
  "Skakmat. Hitam menang!": "Checkmate. Black wins!",
  "Remis karena pengulangan tiga kali.": "Draw by threefold repetition.",
  "Remis karena stalemate.": "Draw by stalemate.",
  "Remis: material tidak cukup.": "Draw: insufficient material.",
  "Remis.": "Draw.",
  "Putih melangkah": "White to move",
  "Hitam melangkah": "Black to move",
  "· Skak!": "· Check!",
  "Sisa waktu": "Time remaining",
  "Evaluasi putih": "White evaluation",
  "Evaluasi sebelumnya": "Previous evaluation",
  "; menunggu posisi baru": "; waiting for the new position",
  "Data puzzle Lichess tidak valid.": "Invalid Lichess puzzle data.",
  "Puzzle Lichess belum dapat diambil. Coba lagi nanti.":
    "Lichess puzzles could not be loaded. Try again later.",
  "Batas permintaan Lichess tercapai. Tunggu satu menit sebelum mencoba lagi.":
    "Lichess rate limit reached. Wait a minute before trying again.",
  "Masukkan PGN atau FEN terlebih dahulu.": "Enter a PGN or FEN first.",
  "Masukkan username, bukan tautan profil.":
    "Enter a username, not a profile link.",
  "Masukkan username": "Enter username",
  "Masukkan tautan PGN yang valid.": "Enter a valid PGN link.",
  "Gunakan tautan HTTPS langsung ke satu permainan PGN.":
    "Use an HTTPS link directly to a single PGN game.",
  "Arsip Chess.com tidak valid.": "Invalid Chess.com archive.",
  "Username atau permainan tidak ditemukan.": "Username or game not found.",
  "Batas permintaan platform tercapai. Tunggu sebentar sebelum mencoba lagi.":
    "Platform rate limit reached. Please wait before trying again.",
  "Data permainan tidak dapat dibaca.": "Game data could not be read.",
  "Data terlalu besar. Gunakan ekspor satu permainan PGN.":
    "The data is too large. Export a single PGN game instead.",
  "Format arsip Chess.com tidak dikenali.":
    "Unrecognized Chess.com archive format.",
  "Format permainan Chess.com tidak dikenali.":
    "Unrecognized Chess.com game format.",
  "Gagal mengambil permainan.": "Could not fetch games.",
  "Tidak dapat menghubungi sumber. Periksa internet; jika situs membatasi akses browser, unduh PGN lalu unggah berkasnya.":
    "Could not reach the source. Check your connection; if browser access is restricted, download the PGN and upload the file.",
  "Tautan harus mengarah langsung ke satu PGN, bukan halaman permainan. Anda juga bisa mengunduh PGN lalu mengunggahnya.":
    "The link must point directly to a single PGN, not a game page. You can also download the PGN and upload it.",
  "Permintaan terlalu lama. Coba lagi sebentar lagi.":
    "The request timed out. Try again shortly.",
  "Tempel tautan langsung ke satu berkas PGN dari platform lain. Situs sumber perlu mengizinkan akses browser.":
    "Paste a direct link to a single PGN file from another platform. The source must allow browser access.",
  "Mengambil permainan…": "Fetching games…",
  "Tidak ada permainan catur standar yang selesai pada hasil ini.":
    "No completed standard chess games were found.",
  "Coba bulan lain.": "Try another month.",
  "Muat permainan lebih lama": "Load older games",
  "Memuat…": "Loading…",
  "Hanya catur standar. Analisis tetap dilakukan oleh Stockfish di perangkat Anda.":
    "Standard chess only. Analysis still runs with Stockfish on your device.",
  "Navigasi Kuda Chess Studio": "Kuda Chess Studio navigation",
  "Buka navigasi": "Open navigation",
  "Tutup navigasi": "Close navigation",
  "Ubah lebar sidebar": "Resize sidebar",
  "Tutup notifikasi": "Dismiss notification",
  "Profil lokal": "Local profile",
  "id-ID": "en-US",
  "9 tutorial interaktif tentang dasar, taktik, skakmat, dan aturan khusus.":
    "9 interactive lessons on basics, tactics, checkmate, and special rules.",
  "Anda dapat langsung mengulas permainan dan belajar dari posisi yang terlewat.":
    "Review your game immediately and learn from missed opportunities.",
  "Belum ada langkah. Mainkan buah di papan untuk memulai.":
    "No moves yet. Move a piece on the board to begin.",
  "Daftar permainan": "Game list",
  "Kuda c6 menambah tekanan ke d4.": "The knight on c6 adds pressure on d4.",
  "Langkah permainan": "Game moves",
  "Lawan bot:": "Play a bot:",
  "Naik satu tingkat": "Move up a level",
  "Periksa taktik pada lajur e.": "Check tactics on the e-file.",
  "Permainan berlalu.": "Games pass.",
  "Permainan hebat dimulai": "Great games start",
  "REKOMENDASI UNTUK MEMULAI": "RECOMMENDED START",
  "Sedikit latihan, setiap hari.": "A little practice, every day.",
  "dari kebiasaan kecil.": "with small habits.",
  dipilih: "selected",
  "e4 dan d4 merebut ruang pusat. Kuda f3 berkembang dengan tempo karena menyerang e5.":
    "e4 and d4 claim central space. The knight develops to f3 with tempo by attacking e5.",
  "memeriksa ancaman lawan": "check the opponent's threats",
  "pada mode latihan. Lawan membalas otomatis sesuai jalur contoh.":
    "in practice mode. The opponent responds automatically along the sample line.",
  "untuk repertoarmu": "for your repertoire",
  "· pilih untuk membuka analisis": "· choose a game to open analysis",
  "Langkah otomatis": "Automatic moves",
  Minat: "Interest",
  "Taktik dasar": "Basic tactics",
  Permainan: "Game",
  "Pengaturan permainan": "Game settings",
};
