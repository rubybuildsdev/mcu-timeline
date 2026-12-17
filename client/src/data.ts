// Konten recap: ditulis ulang dengan kata-kata sendiri, Bahasa Indonesia gampang.
// Urutan node = urutan KRONOLOGIS kejadian in-universe (bukan rilis),
// mengikuti acuan roadtodoomsday.com/timeline; lihat CHRONO_ORDER di bawah.
// Field `year` = tahun kejadian di dalam cerita, bukan tahun rilis.

export type ThreadId = "semesta" | "avengers" | "bumi" | "doom";

export interface Thread {
  id: ThreadId;
  name: string;
  color: string;
  tagline: string;
  intro: string[];
}

export const THREADS: Thread[] = [
  {
    id: "semesta",
    name: "Benang 1 · Semesta Rusak",
    color: "#7ea6c9",
    tagline: "Timeline bercabang, semesta mulai tabrakan",
    intro: [
      "Dulu semua film Marvel terjadi di satu dunia. Setelah Loki menghancurkan pengatur timeline dan Doctor Strange mengacak mantra di No Way Home, pintunya kebuka: sekarang ada banyak semesta, dan mereka mulai saling menabrak.",
      "Di benang ini lu bakal ketemu orang yang bisa lompat antar-semesta, raja penakluk dari masa depan, mutan dari semesta X-Men, dan keluarga Fantastic Four dari Bumi lain. Semua tabrakan itu yang bikin Doomsday terjadi.",
    ],
  },
  {
    id: "avengers",
    name: "Benang 2 · Avengers Pecah Dua",
    color: "#a8b98a",
    tagline: "Dua tim mengaku Avengers, tidak ada yang kompak",
    intro: [
      "Avengers lama sudah bubar: Tony dan Natasha mati, Steve pensiun ke masa lalu. Sekarang Sam Wilson (yang lu tonton di Falcon) memegang perisai Captain America dan mau membentuk Avengers baru.",
      "Masalahnya, pemerintah Amerika malah mengumumkan tim lain sebagai “New Avengers” — isinya mantan penjahat dan orang-orang bermasalah. Jadi pas ancaman terbesar datang, Bumi punya dua tim yang saling gugat nama, bukan satu tim yang kompak.",
    ],
  },
  {
    id: "bumi",
    name: "Benang 3 · Bumi Rebutan",
    color: "#c99a6b",
    tagline: "Negara tersembunyi, logam baru, dewa-dewa tumbang",
    intro: [
      "Sementara semesta ribut di atas, Bumi juga tidak tenang. Ada negara bawah laut yang selama ini sembunyi, ada logam super kuat baru yang diperebutkan negara-negara, dan ada pembunuh dewa yang membuat Thor kehilangan hampir semuanya.",
      "Benang ini menjelaskan kenapa Wakanda, Namor, Thor, dan Shang-Chi posisinya seperti sekarang — dan kenapa mereka semua ikut terseret ke Doomsday.",
    ],
  },
  {
    id: "doom",
    name: "Benang 4 · Doom Datang",
    color: "#c2848e",
    tagline: "Wanda, anak-anaknya, dan pria bertopeng besi",
    intro: [
      "Benang terakhir ini soal keluarga Maximoff: Wanda yang dianggap mati, dua anaknya yang hidup lagi di tubuh orang lain, Vision yang mencari jati diri, dan Agatha si penyihir yang lu kenal dari WandaVision.",
      "Di ujung benang ini muncul Doctor Doom — musuh utama Doomsday. Dia tidak datang tiba-tiba: dia sudah mengintai bayi Franklin Richards dan membangunkan Wanda dari reruntuhan. Dua hal itu kunci buat paham film Sabtu nanti.",
    ],
  },
];

export interface Character {
  id: string;
  name: string;
  actor: string;
  img: string;
  who: string;
}

export const CHARACTERS: Record<string, Character> = {
  shangchi: { id: "shangchi", name: "Shang-Chi", actor: "Simu Liu", img: "char-shangchi", who: "Anak pemimpin organisasi Ten Rings yang kabur dan hidup biasa di San Francisco, sampai masa lalunya datang menagih. Jago bela diri, sekarang memegang gelang Ten Rings." },
  wenwu: { id: "wenwu", name: "Xu Wenwu", actor: "Tony Leung", img: "char-wenwu", who: "Ayah Shang-Chi, pemimpin Ten Rings yang hidup ratusan tahun berkat gelang ajaibnya. Bukan Mandarin palsu yang dulu di Iron Man 3 — ini yang asli." },
  sersi: { id: "sersi", name: "Sersi", actor: "Gemma Chan", img: "char-sersi", who: "Eternal yang paling sayang manusia. Bisa mengubah benda jadi benda lain, misalnya batu jadi air." },
  ikaris: { id: "ikaris", name: "Ikaris", actor: "Richard Madden", img: "char-ikaris", who: "Eternal terkuat, bisa terbang dan menembak laser dari mata — mirip Superman versi Marvel." },
  arishem: { id: "arishem", name: "Arishem", actor: "suara David Kaye", img: "char-arishem", who: "Celestial raksasa sebesar planet, pencipta para Eternal. Kalau dia muncul di langit, itu bukan pertanda baik." },
  kate: { id: "kate", name: "Kate Bishop", actor: "Hailee Steinfeld", img: "char-kate", who: "Pemanah muda kaya yang ngefans berat sama Hawkeye. Akhirnya jadi partner Clint Barton dan pewaris nama Hawkeye." },
  yelena: { id: "yelena", name: "Yelena Belova", actor: "Florence Pugh", img: "char-yelena", who: "Adik angkat Natasha Romanoff, yang ada di Black Widow. Sama-sama dilatih jadi pembunuh, sekarang jadi jantungnya New Avengers." },
  kingpin: { id: "kingpin", name: "Wilson Fisk / Kingpin", actor: "Vincent D'Onofrio", img: "char-kingpin", who: "Bos kriminal terbesar New York, yang dulu lu kenal dari serial Daredevil. Badannya besar, otaknya lebih berbahaya." },
  america: { id: "america", name: "America Chavez", actor: "Xochitl Gomez", img: "char-america", who: "Remaja yang bisa membuka portal berbentuk bintang dan lompat antar-semesta. Kekuatan langka yang diincar Wanda." },
  wanda: { id: "wanda", name: "Wanda Maximoff / Scarlet Witch", actor: "Elizabeth Olsen", img: "char-wanda", who: "Yang ada di WandaVision. Penyihir terkuat di Bumi, bisa mengubah kenyataan. Kehilangan Vision dan anak-anaknya membuat dia berbahaya." },
  strange: { id: "strange", name: "Doctor Strange", actor: "Benedict Cumberbatch", img: "char-strange", who: "Penyihir penjaga Bumi, yang ada di Doctor Strange pertama dan Infinity War. Mantra gagalnya di No Way Home membuka pintu multiverse." },
  kamala: { id: "kamala", name: "Kamala Khan / Ms. Marvel", actor: "Iman Vellani", img: "char-kamala", who: "Remaja New Jersey ngefans Captain Marvel. Gelang leluhurnya membangkitkan kekuatan cahaya — dan ternyata dia mutan." },
  carol: { id: "carol", name: "Carol Danvers / Captain Marvel", actor: "Brie Larson", img: "char-carol", who: "Carol Danvers, yang ada di Captain Marvel. Pahlawan terkuat Avengers, selama ini lebih sering menjaga luar angkasa daripada Bumi." },
  thor: { id: "thor", name: "Thor", actor: "Chris Hemsworth", img: "char-thor", who: "Dewa petir Asgard, anggota Avengers pertama. Sekarang dia ayah angkat seorang anak bernama Love." },
  jane: { id: "jane", name: "Jane Foster / Mighty Thor", actor: "Natalie Portman", img: "char-jane", who: "Mantan pacar Thor, yang ada di film Thor pertama. Palu Mjolnir memilih dia jadi Mighty Thor, padahal dia sedang sakit kanker." },
  gorr: { id: "gorr", name: "Gorr", actor: "Christian Bale", img: "char-gorr", who: "Pembunuh dewa. Dewanya membiarkan anaknya mati kelaparan, jadi dia bersumpah membunuh semua dewa." },
  shuri: { id: "shuri", name: "Shuri / Black Panther", actor: "Letitia Wright", img: "char-shuri", who: "Adik T'Challa, jenius teknologi Wakanda. Setelah kakaknya mati, dia yang jadi Black Panther baru." },
  namor: { id: "namor", name: "Namor", actor: "Tenoch Huerta", img: "char-namor", who: "Raja Talokan, negara bawah laut yang sembunyi ratusan tahun. Bisa terbang pakai sayap kecil di kakinya dan sekuat Hulk di air." },
  scott: { id: "scott", name: "Scott Lang / Ant-Man", actor: "Paul Rudd", img: "char-scott", who: "Mantan maling yang jadi Ant-Man, yang ada di Ant-Man pertama. Orang biasa yang kebetulan jadi kunci melawan Kang." },
  kang: { id: "kang", name: "Kang the Conqueror", actor: "Jonathan Majors", img: "char-kang", who: "Penakluk dari masa depan yang sudah menghancurkan banyak semesta. Varian baiknya, He Who Remains, yang lu tonton di Loki." },
  rocket: { id: "rocket", name: "Rocket", actor: "suara Bradley Cooper", img: "char-rocket", who: "Rakun hasil eksperimen, yang ada di Guardians of the Galaxy. Sekarang dia kapten Guardians yang baru." },
  highevo: { id: "highevo", name: "High Evolutionary", actor: "Chukwudi Iwuji", img: "char-highevo", who: "Ilmuwan gila yang menciptakan Rocket lewat eksperimen menyiksa hewan. Obsesinya: menciptakan makhluk sempurna." },
  monica: { id: "monica", name: "Monica Rambeau", actor: "Teyonah Parris", img: "char-monica", who: "Anak sahabat Carol, yang lu tonton kecil di Captain Marvel dan dewasa di WandaVision. Sekarang bisa mengendalikan cahaya." },
  xavier: { id: "xavier", name: "Charles Xavier / Professor X", actor: "Patrick Stewart", img: "char-xavier", who: "Pendiri X-Men, yang ada di X-Men (2000) yang sudah lu tonton. Telepati terkuat, percaya mutan dan manusia bisa hidup damai." },
  magneto: { id: "magneto", name: "Erik Lehnsherr / Magneto", actor: "Ian McKellen", img: "char-magneto", who: "Sahabat sekaligus lawan Xavier, yang ada di X-Men (2000). Mengendalikan logam, percaya mutan harus melawan manusia." },
  wolverine: { id: "wolverine", name: "Logan / Wolverine", actor: "Hugh Jackman", img: "char-wolverine", who: "Mutan bercakar adamantium yang badannya menyembuhkan diri, yang ada di X-Men (2000). Versi aslinya mati di film Logan; yang sekarang varian lain." },
  deadpool: { id: "deadpool", name: "Wade Wilson / Deadpool", actor: "Ryan Reynolds", img: "char-deadpool", who: "Tentara bayaran bermulut kotor yang tidak bisa mati. Satu-satunya yang sadar dia ada di dalam film." },
  laura: { id: "laura", name: "Laura / X-23", actor: "Dafne Keen", img: "char-laura", who: "Anak hasil kloning Wolverine, sama-sama bercakar. Diperkenalkan di film Logan." },
  gambit: { id: "gambit", name: "Remy LeBeau / Gambit", actor: "Channing Tatum", img: "char-gambit", who: "Mutan pelempar kartu berenergi dari semesta Fox. Film solonya tidak pernah jadi, akhirnya muncul di Deadpool & Wolverine." },
  agatha: { id: "agatha", name: "Agatha Harkness", actor: "Kathryn Hahn", img: "char-agatha", who: "Penyihir tua tetangga Wanda, yang ada di WandaVision. Licik, lucu, dan sekarang jadi hantu." },
  billy: { id: "billy", name: "Billy Maximoff", actor: "Joe Locke", img: "char-billy", who: "Anak Wanda dari WandaVision yang jiwanya hidup lagi di tubuh remaja lain. Kekuatan sihirnya mirip ibunya." },
  sam: { id: "sam", name: "Sam Wilson / Captain America", actor: "Anthony Mackie", img: "char-sam", who: "Sam Wilson, yang ada di The Falcon and the Winter Soldier yang sudah lu tonton. Captain America tanpa serum super — cuma sayap, perisai, dan keberanian." },
  ross: { id: "ross", name: "Thaddeus Ross / Red Hulk", actor: "Harrison Ford", img: "char-ross", who: "Jenderal yang dulu memburu Hulk, yang ada di film Hulk lama. Sekarang presiden Amerika — dan berubah jadi Hulk merah." },
  sterns: { id: "sterns", name: "Samuel Sterns / The Leader", actor: "Tim Blake Nelson", img: "char-sterns", who: "Ilmuwan dari film The Incredible Hulk (2008) yang otaknya membesar karena radiasi gamma. Dalang di balik Red Hulk." },
  joaquin: { id: "joaquin", name: "Joaquin Torres / Falcon", actor: "Danny Ramirez", img: "char-joaquin", who: "Prajurit muda yang lu tonton di Falcon. Sekarang dia Falcon baru pendamping Sam." },
  bob: { id: "bob", name: "Bob / Sentry / Void", actor: "Lewis Pullman", img: "char-bob", who: "Pria biasa bermasalah yang diberi kekuatan setara sejuta matahari. Sisi gelapnya, Void, bisa menelan kota dalam kegelapan trauma." },
  valentina: { id: "valentina", name: "Valentina Allegra de Fontaine", actor: "Julia Louis-Dreyfus", img: "char-valentina", who: "Pejabat CIA licik yang lu lihat sekilas di Falcon dan Black Widow. Dia yang mengumpulkan para antihero jadi tim." },
  bucky: { id: "bucky", name: "Bucky Barnes / Winter Soldier", actor: "Sebastian Stan", img: "char-bucky", who: "Sahabat Steve Rogers, yang ada di Falcon yang sudah lu tonton. Mantan pembunuh cuci otak, sekarang anggota New Avengers." },
  walker: { id: "walker", name: "John Walker / U.S. Agent", actor: "Wyatt Russell", img: "char-walker", who: "Captain America gagal yang lu tonton di Falcon. Kuat dan pahit, sekarang di New Avengers." },
  alexei: { id: "alexei", name: "Alexei / Red Guardian", actor: "David Harbour", img: "char-alexei", who: "Captain America versi Uni Soviet, ayah angkat Yelena, yang ada di Black Widow. Kocak tapi hatinya besar." },
  ghost: { id: "ghost", name: "Ava Starr / Ghost", actor: "Hannah John-Kamen", img: "char-ghost", who: "Perempuan yang badannya bisa menembus benda, yang ada di Ant-Man and the Wasp. Sekarang di New Avengers." },
  reed: { id: "reed", name: "Reed Richards / Mister Fantastic", actor: "Pedro Pascal", img: "char-reed", who: "Manusia paling pintar di Buminya, badannya bisa melar seperti karet. Pemimpin Fantastic Four dan musuh bebuyutan Doctor Doom." },
  sue: { id: "sue", name: "Sue Storm / Invisible Woman", actor: "Vanessa Kirby", img: "char-sue", who: "Istri Reed, bisa menghilang dan membuat perisai tak terlihat. Ibu dari Franklin, bayi berkekuatan dewa." },
  johnny: { id: "johnny", name: "Johnny Storm / Human Torch", actor: "Joseph Quinn", img: "char-johnny", who: "Adik Sue, badannya bisa jadi api dan terbang. Yang paling santai di keluarga Fantastic Four." },
  ben: { id: "ben", name: "Ben Grimm / The Thing", actor: "Ebon Moss-Bachrach", img: "char-ben", who: "Sahabat Reed yang badannya berubah jadi batu oranye raksasa. Kuat, tapi tidak bisa kembali jadi manusia biasa." },
  galactus: { id: "galactus", name: "Galactus", actor: "Ralph Ineson", img: "char-galactus", who: "Raksasa kosmik pemakan planet. Dia datang ke Bumi Fantastic Four bukan buat menaklukkan — buat makan." },
  doom: { id: "doom", name: "Victor von Doom / Doctor Doom", actor: "Robert Downey Jr.", img: "char-doom", who: "Raja Latveria, ilmuwan sekaligus penyihir bertopeng besi. Wajahnya mirip Tony Stark, tapi dia bukan Tony — ini orang yang sama sekali berbeda." },
  peter: { id: "peter", name: "Peter Parker / Spider-Man", actor: "Tom Holland", img: "char-peter", who: "Peter Parker, yang ada di No Way Home yang sudah lu tonton. Semua orang lupa siapa dia, jadi dia hidup sendirian sebagai Spider-Man penuh waktu." },
  jean: { id: "jean", name: "Jean Grey", actor: "Sadie Sink", img: "char-jean", who: "Mutan muda telepati di semesta utama MCU — bukan Jean Grey dari X-Men Fox. Dia bisa masuk dan mengendalikan tubuh orang lain." },
  punisher: { id: "punisher", name: "Frank Castle / Punisher", actor: "Jon Bernthal", img: "char-punisher", who: "Mantan tentara yang memburu penjahat tanpa ampun, yang ada di serial Daredevil. Sekarang resmi masuk film MCU." },
  banner: { id: "banner", name: "Bruce Banner / Hulk", actor: "Mark Ruffalo", img: "char-banner", who: "Bruce Banner, yang ada di Avengers. Sempat damai sebagai profesor, sekarang kendali atas Hulk-nya retak lagi." },
  vision: { id: "vision", name: "Vision (White Vision)", actor: "Paul Bettany", img: "char-vision", who: "Vision yang lu tonton di WandaVision. Badan aslinya dihidupkan lagi jadi putih tanpa emosi, lalu diberi ingatan Vision lama." },
  ultron: { id: "ultron", name: "Ultron", actor: "James Spader", img: "char-ultron", who: "AI ciptaan Tony Stark yang mau memusnahkan manusia, yang ada di Avengers: Age of Ultron. Ternyata masih hidup di dalam kepala Vision." },
  tommy: { id: "tommy", name: "Tommy Shepherd", actor: "Ruaridh Mollica", img: "char-tommy", who: "Kembaran Billy, anak Wanda yang super cepat seperti Quicksilver. Jiwanya juga hidup lagi di tubuh remaja lain." },
  loki: { id: "loki", name: "Loki", actor: "Tom Hiddleston", img: "char-loki", who: "Dewa tipu yang lu tonton di serial Loki. Sekarang dia duduk di ujung waktu, memegang semua cabang timeline dengan tangannya sendiri." },
  natasha: { id: "natasha", name: "Natasha Romanoff / Black Widow", actor: "Scarlett Johansson", img: "char-natasha", who: "Natasha Romanoff, yang ada di Black Widow yang sudah lu tonton. Dia mati di Endgame; filmnya adalah perpisahan sekaligus pengantar Yelena." },
  franklin: { id: "franklin", name: "Franklin Richards", actor: "—", img: "char-franklin", who: "Bayi Reed dan Sue yang kekuatannya setara dewa: bisa menghidupkan orang mati. Galactus mengincarnya, Doom mengawasinya." },
};

export interface NodeChar { id: string; note: string; isNew?: boolean }
export interface Term { term: string; plain: string }
export interface Connect { to: string; label: string }

export interface RecapNode {
  id: string;
  title: string;
  year: string;
  kind: "anchor" | "missed" | "doomsday";
  thread: ThreadId;
  poster: string;
  subPosters?: { img: string; label: string }[];
  hook: string;
  characters: NodeChar[];
  terms: Term[];
  story: string[];
  ending: string;
  connects: Connect[];
}

export const NODES: RecapNode[] = [
  {
    id: "loki", title: "Loki S1 + S2", year: "di luar waktu", kind: "anchor", thread: "semesta", poster: "poster-loki",
    hook: "Sudah lu tonton. Ini fondasi semuanya: timeline tidak lagi tunggal.",
    characters: [
      { id: "loki", note: "Dari penjahat jadi penjaga semua timeline." },
      { id: "kang", note: "He Who Remains, varian Kang yang menjaga timeline tunggal. Kematiannya membuka multiverse." },
    ],
    terms: [
      { term: "Varian", plain: "Versi lain dari orang yang sama di semesta lain. Bisa baik, bisa jauh lebih jahat." },
      { term: "TVA", plain: "Kantor di luar waktu yang dulu memangkas cabang timeline supaya semesta tetap satu." },
    ],
    story: [
      "Loki yang kabur di Endgame ditangkap TVA dan dipaksa membantu memburu variannya sendiri. Di ujungnya dia bertemu He Who Remains, orang yang selama ini menjaga agar hanya ada satu timeline — karena varian-varian dirinya (para Kang) dulu berperang menghancurkan semesta.",
      "Sylvie membunuh He Who Remains, timeline bercabang tak terkendali. Di season 2, Loki belajar mengendalikan waktu dan akhirnya memilih duduk selamanya di ujung waktu, memegang semua cabang timeline seperti pohon, supaya semesta-semesta bisa hidup.",
    ],
    ending: "Loki jadi “dewa cerita”: dia tidak bisa pergi, tapi semua semesta sekarang bebas bercabang. Kebebasan itu yang membuat tabrakan antar-semesta (incursion) jadi mungkin — dan itu masalah Doomsday.",
    connects: [
      { to: "quantumania", label: "Kang yang lain muncul di Quantumania" },
      { to: "dpw", label: "TVA kembali di Deadpool & Wolverine" },
      { to: "doomsday", label: "Pohon timeline Loki terancam runtuh" },
    ],
  },
  {
    id: "wandavision", title: "WandaVision", year: "2023", kind: "anchor", thread: "doom", poster: "poster-wandavision",
    hook: "Sudah lu tonton. Asal-usul Wanda jadi Scarlet Witch dan anak-anaknya.",
    characters: [
      { id: "wanda", note: "Berduka atas Vision, dia menyihir satu kota jadi sitkom." },
      { id: "vision", note: "Versi sihir Wanda mati di akhir; badan aslinya dihidupkan jadi White Vision." },
      { id: "agatha", note: "Tetangga “Agnes” yang ternyata penyihir tua." },
      { id: "monica", note: "Masuk ke dalam sihir Wanda dan keluar dengan kekuatan cahaya." },
    ],
    terms: [
      { term: "Hex", plain: "Kubah sihir Wanda yang mengubah kota Westview jadi dunia sitkom." },
      { term: "Darkhold", plain: "Buku sihir hitam terlarang. Siapa yang membacanya pelan-pelan dirusak olehnya." },
    ],
    story: [
      "Wanda yang kehilangan Vision tanpa sadar menyihir kota Westview jadi sitkom, lengkap dengan Vision hidup lagi dan anak kembar Billy dan Tommy. Agatha Harkness menyusup untuk mencuri kekuatan Wanda, sementara S.W.O.R.D. menghidupkan badan asli Vision jadi White Vision yang tanpa emosi.",
      "Wanda akhirnya melepas kota itu, mengorbankan Vision dan anak-anaknya, dan menerima gelar Scarlet Witch. Vision sihir memberinya ingatan ke White Vision sebelum hilang.",
    ],
    ending: "Wanda pergi menyendiri sambil membaca Darkhold — dan mendengar suara anak-anaknya minta tolong dari semesta lain. Itu yang membuat dia jadi penjahat di Doctor Strange 2. Billy dan Tommy ternyata tidak benar-benar hilang.",
    connects: [
      { to: "strange2", label: "Wanda memburu America Chavez" },
      { to: "agatha", label: "Agatha dan Billy lanjut di sini" },
      { to: "visionquest", label: "White Vision mencari jati diri" },
    ],
  },
  {
    id: "falcon", title: "The Falcon and the Winter Soldier", year: "2023", kind: "anchor", thread: "avengers", poster: "poster-falcon",
    hook: "Sudah lu tonton. Sam resmi jadi Captain America, Valentina mulai mengumpulkan orang.",
    characters: [
      { id: "sam", note: "Menerima perisai dan jadi Captain America tanpa serum." },
      { id: "bucky", note: "Berusaha menebus masa lalunya sebagai Winter Soldier." },
      { id: "walker", note: "John Walker, Captain America pilihan pemerintah yang gagal dan pahit." },
      { id: "valentina", note: "Muncul sebentar merekrut Walker. Ingat wajah ini — dia penting." },
    ],
    terms: [{ term: "Serum super soldier", plain: "Cairan yang membuat Steve Rogers jadi Captain America. Sam tidak punya ini, dan itu poinnya." }],
    story: [
      "Sam ragu memegang perisai Steve dan menyerahkannya ke museum; pemerintah malah memberikannya ke John Walker, yang kemudian membunuh orang di depan publik. Sam akhirnya menerima perisai itu dan jadi Captain America dengan caranya sendiri.",
      "Di latar belakang, Valentina Allegra de Fontaine merekrut Walker jadi “U.S. Agent”. Dia sedang membangun timnya sendiri diam-diam.",
    ],
    ending: "Sam adalah Captain America yang sah, Walker jadi antihero pahit, dan Valentina punya tim bayangan. Ketiganya meledak jadi konflik di Brave New World dan Thunderbolts*.",
    connects: [
      { to: "bnw", label: "Sam sebagai Captain America diuji" },
      { to: "thunderbolts", label: "Tim Valentina jadi New Avengers" },
    ],
  },
  {
    id: "blackwidow", title: "Black Widow", year: "2016", kind: "anchor", thread: "avengers", poster: "poster-blackwidow",
    hook: "Sudah lu tonton. Perpisahan Natasha, perkenalan Yelena dan Alexei.",
    characters: [
      { id: "natasha", note: "Menghancurkan Red Room yang melatih para Widow." },
      { id: "yelena", note: "Adik angkat Natasha; penonton diajak sayang padanya di sini." },
      { id: "alexei", note: "Red Guardian, “ayah” mereka." },
      { id: "valentina", note: "Di post-credits, dia membohongi Yelena soal siapa pembunuh Natasha." },
    ],
    terms: [{ term: "Red Room", plain: "Program rahasia Rusia yang mencuci otak anak perempuan jadi pembunuh Widow." }],
    story: [
      "Natasha dan Yelena menghancurkan Red Room dan membebaskan para Widow dari cuci otak. Keluarga palsu mereka — Alexei dan Melina — membantu.",
      "Post-credits-nya yang paling penting: Valentina memberi Yelena target berikutnya sambil bilang orang itu membunuh Natasha. Targetnya Clint Barton, Hawkeye.",
    ],
    ending: "Yelena berangkat memburu Clint dengan informasi bohong. Itu pintu masuk serial Hawkeye.",
    connects: [
      { to: "hawkeye", label: "Yelena memburu Clint" },
      { to: "thunderbolts", label: "Yelena dan Alexei jadi New Avengers" },
    ],
  },
  {
    id: "nowayhome", title: "Spider-Man: No Way Home", year: "2024", kind: "anchor", thread: "semesta", poster: "poster-nowayhome",
    hook: "Sudah lu tonton. Mantra Strange gagal dan semua orang lupa Peter Parker.",
    characters: [
      { id: "peter", note: "Mengorbankan identitasnya demi menutup retakan semesta." },
      { id: "strange", note: "Mantranya yang diutak-atik Peter membuka pintu antar-semesta." },
    ],
    terms: [{ term: "Incursion", plain: "Dua semesta bertabrakan dan saling menghancurkan. Ini ancaman besar di balik Doomsday." }],
    story: [
      "Peter meminta Strange membuat dunia lupa dia Spider-Man; mantra itu rusak dan menarik penjahat serta dua Spider-Man lain dari semesta berbeda. Bibi May mati, dan Peter akhirnya meminta mantra yang lebih besar: semua orang lupa siapa Peter Parker, termasuk MJ dan Ned.",
      "Retakan antar-semesta tertutup, tapi semesta sudah terlanjur tahu satu sama lain ada.",
    ],
    ending: "Peter hidup sendirian, tidak dikenal siapa pun. Empat tahun kemudian di Brand New Day, kesepian itu mengubah tubuhnya. Dan pintu multiverse yang retak di sini tidak pernah benar-benar sembuh.",
    connects: [
      { to: "strange2", label: "Strange menanggung akibatnya" },
      { to: "brandnewday", label: "Peter 4 tahun kemudian" },
    ],
  },
  {
    id: "xmen2000", title: "X-Men (2000)", year: "Bumi-10005 · 2000", kind: "anchor", thread: "semesta", poster: "poster-xmen2000",
    hook: "Sudah lu tonton 19 Oktober. Pintu masuk semesta mutan Fox.",
    characters: [
      { id: "xavier", note: "Professor X, guru para mutan." },
      { id: "magneto", note: "Magneto, sahabat lama yang jadi lawan." },
      { id: "wolverine", note: "Logan bergabung dengan X-Men sambil mencari masa lalunya." },
    ],
    terms: [{ term: "Mutan", plain: "Manusia yang lahir dengan gen X, jadi punya kekuatan sejak remaja. Di semesta Fox mereka ditakuti manusia biasa." }],
    story: [
      "Di semesta Fox (terpisah dari MCU), mutan hidup ditakuti manusia. Xavier mengajar mereka berdamai, Magneto ingin mutan melawan. Wolverine dan Rogue terseret ke tengah konflik itu.",
      "Yang penting buat Doomsday bukan plot film ini, tapi orang-orangnya: Xavier, Magneto, Wolverine, dan mutan lain dari semesta ini akan bertemu Avengers.",
    ],
    ending: "Magneto dipenjara plastik, Wolverine pergi mencari asal-usulnya. Keluarga X-Men terbentuk.",
    connects: [
      { to: "xmen-sequels", label: "Lanjutannya: X2, Last Stand, Days of Future Past" },
      { to: "marvels", label: "Monica terdampar di semesta X-Men" },
    ],
  },
  {
    id: "shangchi", title: "Shang-Chi and the Legend of the Ten Rings", year: "2024", kind: "missed", thread: "bumi", poster: "poster-shangchi",
    hook: "Anak bos organisasi rahasia dipaksa pulang. Gelangnya sekarang mengirim sinyal ke sesuatu.",
    characters: [
      { id: "shangchi", note: "Tokoh utama. Kabur dari ayahnya, hidup jadi tukang parkir di San Francisco.", isNew: true },
      { id: "wenwu", note: "Ayahnya, pemimpin Ten Rings asli — bukan aktor Mandarin palsu di Iron Man 3.", isNew: true },
    ],
    terms: [
      { term: "Ten Rings (gelang)", plain: "Sepuluh gelang besi ajaib yang dipakai di lengan. Membuat pemakainya hidup ratusan tahun dan bisa dilempar seperti senjata energi." },
      { term: "Ten Rings (organisasi)", plain: "Organisasi kriminal rahasia berumur ribuan tahun milik Wenwu. Namanya sama dengan gelangnya." },
    ],
    story: [
      "Shang-Chi dilatih jadi pembunuh sejak kecil, lalu kabur dan hidup biasa bareng sahabatnya Katy. Ayahnya, Wenwu, memanggilnya pulang karena mendengar suara mendiang istrinya dari balik gerbang di desa mistis Ta Lo — padahal itu jebakan monster kuno Dweller-in-Darkness yang mau dibebaskan.",
      "Shang-Chi, Katy, dan adiknya Xialing melawan pasukan Wenwu dan monster itu, dibantu naga pelindung Ta Lo. Wenwu sadar dia ditipu, mengorbankan diri, dan menyerahkan gelang Ten Rings ke Shang-Chi.",
    ],
    ending: "Shang-Chi menang dan memegang gelang Ten Rings. Post-credits: Wong, Bruce Banner, dan Carol Danvers (yang ada di Captain Marvel) meneliti gelang itu dan menemukan gelangnya mengirim sinyal ke sesuatu yang tidak diketahui. Sinyal ke siapa — belum dijawab sampai sekarang, dan Shang-Chi ikut tampil di Doomsday.",
    connects: [
      { to: "doomsday", label: "Shang-Chi dan sinyal gelang misterius" },
      { to: "eternals", label: "Sesama pahlawan baru era setelah Endgame" },
    ],
  },
  {
    id: "eternals", title: "Eternals", year: "2023", kind: "missed", thread: "bumi", poster: "poster-eternals",
    hook: "Sepuluh makhluk abadi ternyata menjaga telur raksasa di dalam Bumi. Telurnya hampir menetas.",
    characters: [
      { id: "sersi", note: "Eternal yang paling dekat dengan manusia; jadi pemimpin setelah Ajak mati.", isNew: true },
      { id: "ikaris", note: "Yang terkuat, dan yang paling patuh pada misi aslinya.", isNew: true },
      { id: "arishem", note: "Celestial pencipta mereka, sebesar planet.", isNew: true },
    ],
    terms: [
      { term: "Celestial", plain: "Raksasa kosmik sebesar planet yang menciptakan galaksi dan kehidupan. Mereka lahir dari dalam planet — planetnya hancur saat mereka menetas." },
      { term: "Eternal", plain: "Makhluk abadi ciptaan Celestial, dikirim menjaga planet sampai Celestial di dalamnya siap menetas." },
      { term: "Deviant", plain: "Monster ciptaan Celestial yang lepas kendali; musuh bebuyutan para Eternal." },
      { term: "Kenapa titiknya di 2023", plain: "Cerita Eternals membentang 7.000 tahun lewat flashback, dari zaman purba sampai sekarang. Di peta, titiknya ditaruh di kejadian utamanya sesudah Falcon (2023) — saat Tiamut hampir menetas; ribuan tahun sebelumnya itu latar, bukan urutan garisnya." },
    ],
    story: [
      "Selama 7.000 tahun, sepuluh Eternal menjaga Bumi dari monster Deviant tanpa boleh ikut campur urusan manusia — makanya mereka diam saja saat Thanos datang. Setelah Endgame, mereka baru tahu kebenaran: Bumi adalah telur Celestial bernama Tiamut, dan energi dari Snap balik Hulk membuat telurnya hampir menetas, yang akan menghancurkan Bumi.",
      "Para Eternal terpecah: Ikaris tetap setia pada misi, Sersi dan kawan-kawan memilih menyelamatkan manusia. Mereka menggabungkan kekuatan dan membekukan Tiamut jadi patung batu raksasa di tengah samudra.",
    ],
    ending: "Bumi selamat, tapi Arishem datang mengambil Sersi dan dua Eternal lain untuk diadili karena mengkhianati misi. Yang paling penting buat film berikutnya: mayat Tiamut yang membatu di samudra mengandung adamantium — logam yang diperebutkan di Brave New World.",
    connects: [
      { to: "bnw", label: "Adamantium dari tubuh Tiamut" },
      { to: "doomsday", label: "Arishem belum selesai mengadili" },
    ],
  },
  {
    id: "hawkeye", title: "Hawkeye", year: "Des 2024", kind: "missed", thread: "avengers", poster: "poster-hawkeye",
    hook: "Clint dapat partner baru, Yelena datang menagih, Kingpin resmi masuk MCU.",
    characters: [
      { id: "kate", note: "Pemanah muda yang memakai kostum Ronin lama Clint dan menyeretnya ke masalah.", isNew: true },
      { id: "yelena", note: "Datang memburu Clint karena dibohongi Valentina soal kematian Natasha." },
      { id: "kingpin", note: "Bos kriminal New York; paman Kate ternyata kerja untuknya.", isNew: true },
    ],
    terms: [{ term: "Ronin", plain: "Identitas pembunuh yang dipakai Clint setelah keluarganya hilang di Snap. Masa kelam yang dia sembunyikan." }],
    story: [
      "Kate Bishop menemukan kostum Ronin dan memakainya, membuat mafia olahraga dan geng tracksuit memburunya. Clint yang mau pulang Natalan terpaksa melindunginya. Di belakang semuanya ada Wilson Fisk, Kingpin, yang memakai ibu Kate untuk mencuci uang.",
      "Yelena datang membunuh Clint, tapi akhirnya tahu Natasha mengorbankan diri sendiri dan Clint tidak bersalah. Kate melawan Kingpin dan ibunya ditangkap polisi.",
    ],
    ending: "Kate jadi partner resmi Clint — Hawkeye baru. Kingpin ditembak keponakannya sendiri, Maya, tapi dia selamat (lanjut di serial Echo dan Daredevil: Born Again, di mana dia jadi wali kota New York). Kamala Khan nanti merekrut Kate untuk tim pahlawan muda.",
    connects: [
      { to: "marvels", label: "Kamala merekrut Kate" },
      { to: "brandnewday", label: "New York jalanan: Kingpin, Punisher, Spider-Man" },
    ],
  },
  {
    id: "strange2", title: "Doctor Strange in the Multiverse of Madness", year: "2025", kind: "missed", thread: "doom", poster: "poster-strange2",
    hook: "Yang baru lu tonton setengah. Wanda jadi penjahatnya, dan dia membantai para pahlawan semesta lain.",
    characters: [
      { id: "america", note: "Remaja yang bisa lompat antar-semesta; Wanda mengincar kekuatannya.", isNew: true },
      { id: "wanda", note: "Dirusak Darkhold, dia mau mencuri kekuatan America supaya bisa hidup dengan anak-anaknya di semesta lain." },
      { id: "strange", note: "Melindungi America sambil menghadapi varian-varian dirinya yang lebih gelap." },
    ],
    terms: [
      { term: "Illuminati", plain: "Dewan rahasia pahlawan terkuat di semesta lain: ada Professor X, Captain Carter, Black Bolt, Mr. Fantastic varian, dan Captain Marvel varian." },
      { term: "Dreamwalking", plain: "Merambas tubuh varian diri sendiri di semesta lain lewat mimpi. Sihir terlarang dari Darkhold." },
    ],
    story: [
      "America Chavez jatuh ke semesta utama diburu monster kiriman Wanda. Wanda, yang dirusak Darkhold dan mendengar anak-anaknya di semesta lain, mau mengambil kekuatan America — yang akan membunuh America. Strange dan America kabur melewati beberapa semesta, termasuk semesta Illuminati, di mana Wanda merambas tubuh variannya dan membantai hampir semua anggota Illuminati, termasuk Professor X (yang ada di X-Men).",
      "Di kuil Gunung Wundagore, America akhirnya mengendalikan kekuatannya dan menunjukkan ke Wanda bahwa anak-anak di semesta lain takut padanya. Wanda sadar, lalu menghancurkan semua Darkhold di semua semesta dan meruntuhkan kuil itu menimpa dirinya.",
    ],
    ending: "Wanda dianggap mati tertimbun Wundagore. America tinggal berlatih di Kamar-Taj. Strange menumbuhkan mata ketiga karena memakai Darkhold, dan post-credits penyihir Clea datang bilang Strange menyebabkan incursion dan mengajaknya memperbaikinya. Ingat reruntuhan Wundagore ini — VisionQuest kembali ke sana.",
    connects: [
      { to: "visionquest", label: "Doom mengangkat reruntuhan Wundagore" },
      { to: "agatha", label: "Anak Wanda ternyata hidup lagi" },
      { to: "doomsday", label: "Incursion yang harus dibayar" },
    ],
  },
  {
    id: "msmarvel", title: "Ms. Marvel", year: "2025", kind: "missed", thread: "avengers", poster: "poster-msmarvel",
    hook: "Pahlawan remaja pertama yang ternyata mutan. Kata “mutant” pertama kali diucapkan di MCU.",
    characters: [
      { id: "kamala", note: "Remaja Pakistani-Amerika ngefans Captain Marvel; gelang buyutnya membangkitkan kekuatannya.", isNew: true },
      { id: "carol", note: "Carol Danvers, yang ada di Captain Marvel. Idola Kamala, muncul sekilas di akhir." },
    ],
    terms: [
      { term: "Mutan (di MCU)", plain: "Orang yang kekuatannya berasal dari gen mutasi bawaan lahir. Kamala yang pertama dikonfirmasi di semesta utama." },
      { term: "Noor / dimensi cahaya", plain: "Dimensi asal kekuatan gelang Kamala, dihubungkan ke leluhurnya dari klan jin." },
    ],
    story: [
      "Kamala memakai gelang leluhurnya dan bisa membuat konstruksi cahaya keras — pijakan, perisai, tinju raksasa. Dia diburu Departemen Damage Control (badan pemerintah yang mengurus sisa teknologi alien) dan klan leluhurnya sendiri yang mau memakai gelangnya untuk pulang ke dimensinya.",
      "Kamala belajar sejarah keluarganya saat pemisahan India-Pakistan, menutup retakan dimensi, dan diterima warga Jersey City sebagai pahlawan mereka.",
    ],
    ending: "Temannya Bruno menemukan ada “mutasi” di gen Kamala — mutan pertama MCU. Adegan terakhir: gelang Kamala menyala dan dia bertukar tempat dengan Carol Danvers. Itu langsung menyambung ke The Marvels.",
    connects: [
      { to: "marvels", label: "Bertukar tempat dengan Carol" },
      { to: "brandnewday", label: "Mutan lain muncul: Jean Grey" },
    ],
  },
  {
    id: "thor4", title: "Thor: Love and Thunder", year: "~2025", kind: "missed", thread: "bumi", poster: "poster-thor4",
    hook: "Jane jadi Thor, tapi palunya menggerogoti dia. Thor pulang membawa anak.",
    characters: [
      { id: "jane", note: "Dipilih Mjolnir jadi Mighty Thor saat sedang kemoterapi kanker.", isNew: true },
      { id: "gorr", note: "Pembunuh dewa bersenjata pedang Necrosword.", isNew: true },
      { id: "thor", note: "Kehilangan Jane, tapi jadi ayah angkat Love, anak Gorr." },
    ],
    terms: [{ term: "Eternity", plain: "Entitas kosmik di pusat alam semesta yang mengabulkan satu permintaan bagi yang mencapainya." }],
    story: [
      "Gorr membunuh dewa satu per satu dan menculik anak-anak Asgard. Thor minta bantuan Jane — yang ternyata sudah jadi Mighty Thor — tapi setiap Jane berubah, palu Mjolnir menyedot tenaga hidupnya dan kankernya makin parah. Zeus menolak membantu dan malah mempermalukan Thor.",
      "Di akhir, Gorr mencapai Eternity dan mau meminta semua dewa mati. Thor dan Jane yang sekarat meyakinkannya untuk memilih cinta: Gorr meminta anaknya, Love, dihidupkan lagi, lalu mati. Jane mati di pelukan Thor dan masuk Valhalla.",
    ],
    ending: "Thor sekarang mengasuh Love, anak berkekuatan dewa, dan mereka jadi duo pahlawan. Post-credits: Zeus yang dendam mengutus Hercules membunuh Thor. Thor yang ini — ayah, bukan raja — yang tampil di Doomsday.",
    connects: [{ to: "doomsday", label: "Thor dan Love menghadapi Doom" }],
  },
  {
    id: "wakanda", title: "Black Panther: Wakanda Forever", year: "2025", kind: "missed", thread: "bumi", poster: "poster-wakanda",
    hook: "T'Challa mati, Shuri jadi Black Panther, dan negara bawah laut menyatakan perang.",
    characters: [
      { id: "shuri", note: "Berduka dan marah; akhirnya membuat ulang ramuan Black Panther secara ilmiah.", isNew: true },
      { id: "namor", note: "Raja Talokan yang mau Wakanda membantunya menyerang dunia permukaan.", isNew: true },
    ],
    terms: [
      { term: "Talokan", plain: "Negara bawah laut keturunan Maya yang sembunyi ratusan tahun, kaya vibranium seperti Wakanda." },
      { term: "Vibranium", plain: "Logam terkuat di Bumi, asal kekayaan Wakanda. Negara lain sekarang memburunya di dasar laut." },
    ],
    story: [
      "T'Challa mati karena sakit dan Shuri gagal menyelamatkannya. Saat Amerika mencari vibranium di dasar laut, mereka mengganggu Talokan. Namor menuntut Wakanda menyerahkan ilmuwan pembuat alat pendeteksi vibranium (Riri Williams) atau berperang. Wakanda menolak, Namor menyerang dan membunuh Ratu Ramonda, ibu Shuri.",
      "Shuri membuat ulang tanaman hati secara sintetis, jadi Black Panther, dan melawan Namor. Dia hampir membunuhnya tapi memilih berdamai: Wakanda dan Talokan bersekutu dan saling menjaga rahasia.",
    ],
    ending: "Shuri adalah Black Panther baru, Namor tetap raja dan kini sekutu Wakanda. Post-credits: T'Challa ternyata punya anak laki-laki yang disembunyikan Nakia di Haiti. Shuri, M'Baku, dan Namor semua tampil di Doomsday.",
    connects: [
      { to: "doomsday", label: "Wakanda + Talokan ikut berperang" },
      { to: "bnw", label: "Dunia berebut logam super baru" },
    ],
  },
  {
    id: "quantumania", title: "Ant-Man and the Wasp: Quantumania", year: "~2026", kind: "missed", thread: "semesta", poster: "poster-quantumania",
    hook: "Keluarga Ant-Man tersedot ke dunia kuantum dan bertemu Kang yang mau kabur menaklukkan multiverse.",
    characters: [
      { id: "kang", note: "Kang the Conqueror, varian He Who Remains yang dibuang ke Quantum Realm oleh varian-variannya sendiri.", isNew: true },
      { id: "scott", note: "Scott Lang, yang ada di Ant-Man pertama. Dia dan putrinya Cassie yang mengalahkan Kang." },
    ],
    terms: [
      { term: "Quantum Realm", plain: "Dunia super kecil di bawah atom, tempat waktu berjalan aneh. Janet, ibu Hope, terjebak di sana 30 tahun." },
      { term: "Council of Kangs", plain: "Dewan ribuan varian Kang dari berbagai semesta yang mengawasi multiverse." },
    ],
    story: [
      "Cassie membuat alat pemetaan Quantum Realm dan keluarga mereka tersedot masuk. Di sana Kang sudah membangun kerajaan dan memaksa Scott mengambilkan inti mesinnya supaya dia bisa kabur dan menaklukkan multiverse — dia mengaku varian-variannya sedang menghancurkan semesta dan hanya dia yang bisa menghentikannya.",
      "Scott dan Hope menghancurkan inti mesin itu, Kang tersedot ke dalamnya dan dianggap mati. Keluarga Lang pulang ke Bumi.",
    ],
    ending: "Post-credits: Council of Kangs rapat — ribuan Kang sadar para pahlawan mulai melawan. Stinger kedua menunjukkan Victor Timely, varian Kang yang lu lihat di Loki S2. Ancaman Kang ini kemudian digantikan Doom sebagai musuh besar, tapi kerusakan multiverse yang dia bicarakan tetap nyata.",
    connects: [
      { to: "loki", label: "Varian Kang yang sama dari Loki" },
      { to: "doomsday", label: "Multiverse yang runtuh" },
    ],
  },
  {
    id: "gotg3", title: "Guardians of the Galaxy Vol. 3", year: "2026", kind: "missed", thread: "bumi", poster: "poster-gotg3",
    hook: "Perpisahan Guardians. Rocket hampir mati dan masa lalunya yang brutal dibuka.",
    characters: [
      { id: "rocket", note: "Hampir mati; seluruh film adalah usaha menyelamatkan dia." },
      { id: "highevo", note: "Pencipta Rocket yang menganggapnya barang miliknya.", isNew: true },
    ],
    terms: [{ term: "Counter-Earth", plain: "Planet buatan High Evolutionary berisi hewan-hewan yang dia ubah jadi seperti manusia." }],
    story: [
      "Adam Warlock menyerang Knowhere dan Rocket koma dengan bom pengaman di jantungnya. Tim Guardians memburu kode pelepasnya sambil flashback menunjukkan Rocket kecil disiksa eksperimen bersama tiga sahabat hewan yang akhirnya dibunuh High Evolutionary.",
      "Guardians menyelamatkan Rocket, menghancurkan markas High Evolutionary, dan membebaskan semua hewan percobaannya. Rocket akhirnya berdamai dengan masa lalunya dan tidak membunuh penciptanya.",
    ],
    ending: "Guardians bubar baik-baik: Rocket jadi kapten tim baru (dengan Groot, Cosmo, Kraglin, Adam Warlock), Quill pulang ke Bumi menemui kakeknya, Gamora varian kembali ke Ravagers, Drax dan Mantis menetap. Tim luar angkasa Bumi sekarang dipimpin Rocket.",
    connects: [{ to: "doomsday", label: "Pasukan luar angkasa Bumi" }],
  },
  {
    id: "marvels", title: "The Marvels", year: "2026", kind: "missed", thread: "semesta", poster: "poster-marvels",
    hook: "Carol, Monica, dan Kamala bertukar tempat tiap memakai kekuatan. Monica terdampar di semesta X-Men.",
    characters: [
      { id: "carol", note: "Carol Danvers, yang ada di Captain Marvel. Dia menghancurkan AI penguasa Kree dan dituduh menyebabkan perang saudara mereka." },
      { id: "monica", note: "Monica Rambeau, yang ada di WandaVision. Kekuatannya terhubung ke cahaya seperti Carol dan Kamala." },
      { id: "kamala", note: "Kamala Khan, yang ada di Ms. Marvel. Ngefans berat, akhirnya satu tim dengan idolanya." },
    ],
    terms: [
      { term: "Kree dan Skrull", plain: "Dua bangsa alien yang berperang lama, yang ada di Captain Marvel. Carol terjebak di tengahnya." },
      { term: "Jump point", plain: "Pintu lompatan luar angkasa untuk perjalanan antarbintang. Dar-Benn merusaknya untuk mencuri sumber daya planet lain." },
    ],
    story: [
      "Penjahat Kree Dar-Benn memakai gelang pasangan gelang Kamala untuk membuka lubang antarplanet dan mencuri udara serta air dari planet lain demi menyelamatkan planetnya. Efek sampingnya: kekuatan Carol, Monica, dan Kamala terhubung — tiap memakai kekuatan, mereka bertukar tempat.",
      "Bertiga belajar bertarung sambil bertukar tempat dan mengalahkan Dar-Benn, tapi lubang terakhir membuka retakan ke semesta lain. Monica menutupnya dari sisi seberang dan terjebak di sana.",
    ],
    ending: "Monica bangun di rumah sakit semesta lain dan disambut Beast — mutan biru dari X-Men — dan ibunya versi semesta itu. Ini jembatan resmi MCU ke X-Men. Kamala mulai mengumpulkan pahlawan muda, dimulai dari Kate Bishop (yang ada di Hawkeye).",
    connects: [
      { to: "xmen-sequels", label: "Semesta tempat Monica terdampar" },
      { to: "hawkeye", label: "Kamala merekrut Kate" },
      { to: "doomsday", label: "X-Men dan Avengers akhirnya bertemu" },
    ],
  },
];

NODES.push(
  {
    id: "xmen-sequels", title: "X2 · The Last Stand · Days of Future Past", year: "Bumi-10005 · 2003–2023", kind: "missed", thread: "semesta", poster: "poster-dofp",
    subPosters: [
      { img: "poster-x2", label: "X2 (2003)" },
      { img: "poster-x3", label: "The Last Stand (2006)" },
      { img: "poster-dofp", label: "Days of Future Past (2014)" },
    ],
    hook: "Tiga film X-Men Fox yang paling penting: asal Wolverine, Jean Grey jadi Phoenix, dan timeline yang ditulis ulang.",
    characters: [
      { id: "xavier", note: "Professor X, yang ada di X-Men (2000). Sempat mati di Last Stand, hidup lagi." },
      { id: "magneto", note: "Magneto, yang ada di X-Men (2000). Selalu di pihak mutan, caranya saja yang keras." },
      { id: "wolverine", note: "Logan dikirim ke masa lalu untuk mencegah masa depan hancur." },
    ],
    terms: [
      { term: "Phoenix", plain: "Kekuatan kosmik dahsyat di dalam Jean Grey. Kalau lepas, dia bisa menghancurkan segalanya, termasuk orang yang dia sayang." },
      { term: "Sentinel", plain: "Robot raksasa pemburu mutan buatan manusia. Di masa depan Days of Future Past, mereka membasmi mutan dan manusia." },
      { term: "Adamantium", plain: "Logam hampir tidak bisa dihancurkan yang melapisi tulang Wolverine. Di MCU, logam ini baru ditemukan dari tubuh Celestial." },
    ],
    story: [
      "X2: Jenderal Stryker menyerang sekolah Xavier dan terungkap dia yang melapisi tulang Wolverine dengan adamantium. Jean Grey mengorbankan diri menahan banjir dan “mati” — tapi ada bayangan Phoenix di air.",
      "The Last Stand: Obat “penyembuh” mutan memicu perang. Jean hidup lagi sebagai Phoenix yang tidak terkendali, membunuh Xavier dan Cyclops, dan Wolverine terpaksa membunuhnya. Magneto kehilangan kekuatannya karena obat itu (sementara).",
      "Days of Future Past: Di masa depan, robot Sentinel membasmi semua orang. Wolverine dikirim kesadarannya ke tahun 1973 untuk mencegah Mystique membunuh pencipta Sentinel. Berhasil — timeline ditulis ulang, semua yang mati di Last Stand hidup lagi.",
    ],
    ending: "Timeline Fox jadi versi yang lebih bahagia: Xavier, Jean, Cyclops, dan kawan-kawan hidup di sekolah. Semesta inilah (Earth-10005) yang X-Men-nya tampil di Doomsday, dan tempat Monica terdampar di akhir The Marvels.",
    connects: [
      { to: "marvels", label: "Monica bangun di semesta ini" },
      { to: "dpw", label: "Deadpool dan Wolverine dari semesta ini" },
      { to: "doomsday", label: "X-Men Fox bertemu Avengers" },
    ],
  },
  {
    id: "deadpool-trilogy", title: "Deadpool · Logan · Deadpool 2", year: "Bumi-10005 · 2016–2029", kind: "missed", thread: "semesta", poster: "poster-logan",
    subPosters: [
      { img: "poster-deadpool1", label: "Deadpool (2016)" },
      { img: "poster-logan", label: "Logan (2017)" },
      { img: "poster-deadpool2", label: "Deadpool 2 (2018)" },
    ],
    hook: "Deadpool lahir, Wolverine asli mati, dan Laura diperkenalkan. Tiga-tiganya fondasi Deadpool & Wolverine.",
    characters: [
      { id: "deadpool", note: "Wade Wilson disiksa eksperimen sampai bisa sembuh dari apa pun, wajahnya rusak, mulutnya tidak berhenti.", isNew: true },
      { id: "wolverine", note: "Di Logan dia tua, sakit, dan kekuatannya memudar. Ini kematian Wolverine asli." },
      { id: "laura", note: "Anak kloning Wolverine yang dia antar ke tempat aman di film terakhirnya.", isNew: true },
    ],
    terms: [
      { term: "Anchor being", plain: "Satu orang yang jadi penopang semesta. Kalau dia mati, semestanya pelan-pelan membusuk. Di semesta Fox, orang itu Wolverine." },
      { term: "X-Force", plain: "Tim bentukan Deadpool di film kedua. Hampir semuanya mati konyol saat terjun payung." },
    ],
    story: [
      "Deadpool: Wade Wilson, tentara bayaran kena kanker, ikut eksperimen ilegal yang mengaktifkan gen mutannya. Dia sembuh dari luka apa pun tapi wajahnya hancur. Dia memburu orang yang menyiksanya sambil terus ngomong ke penonton.",
      "Logan: Bertahun-tahun kemudian mutan hampir punah. Logan tua yang sakit merawat Xavier yang pikun, lalu terpaksa mengantar Laura, anak kloningnya, dikejar perusahaan yang menciptakan anak-anak mutan. Logan mati melindungi mereka — kematian paling emosional di film superhero.",
      "Deadpool 2: Wade membentuk X-Force untuk melindungi remaja mutan Russell dari Cable, tentara dari masa depan. Di akhir dia memakai alat waktu Cable untuk memperbaiki kematian pacarnya (dan bercanda membunuh versi Deadpool jelek di film Wolverine lama).",
    ],
    ending: "Wolverine asli sudah mati dan dikubur — Deadpool & Wolverine tidak membatalkannya. Laura hidup bebas bersama anak-anak mutan lain. Dan karena anchor being semesta Fox mati, semesta itu mulai membusuk.",
    connects: [
      { to: "dpw", label: "TVA menawarkan Wade pindah semesta" },
      { to: "xmen-sequels", label: "Semesta Fox yang sama" },
    ],
  },
  {
    id: "dpw", title: "Deadpool & Wolverine", year: "2024", kind: "missed", thread: "semesta", poster: "poster-dpw",
    hook: "Wade menculik Wolverine varian gagal untuk menyelamatkan semestanya. Karakter Fox resmi bisa masuk MCU.",
    characters: [
      { id: "deadpool", note: "Ditawari TVA pindah ke MCU, tapi dia menolak meninggalkan teman-temannya." },
      { id: "wolverine", note: "Varian Wolverine yang gagal menyelamatkan X-Men-nya dan hidup mabuk karena rasa bersalah. Kostum kuningnya akhirnya muncul.", isNew: true },
      { id: "laura", note: "Laura dewasa, terbuang ke Void, membantu mereka." },
      { id: "gambit", note: "Gambit versi Channing Tatum, juga terbuang di Void.", isNew: true },
    ],
    terms: [
      { term: "Void", plain: "Tempat pembuangan di ujung waktu untuk orang/benda yang dihapus TVA. Dikuasai Cassandra Nova, saudari kembar jahat Professor X." },
      { term: "Time Ripper", plain: "Mesin TVA yang bisa menghapus satu timeline sekaligus. Pejabat TVA yang korup mau memakainya ke semesta Wade." },
    ],
    story: [
      "TVA memberi tahu Wade semestanya membusuk karena Wolverine, anchor being-nya, mati. Wade ditawari pindah ke MCU sendirian; dia malah mencuri alat TVA dan mencari Wolverine varian lain sebagai pengganti, dapat yang paling gagal. Mereka berdua terbuang ke Void, bertemu Laura, Gambit, Elektra, dan Blade versi lama, lalu melawan Cassandra Nova.",
      "Cassandra kabur ke dunia Wade dan mau memakai Time Ripper menghapus semua timeline. Wade dan Logan menghancurkan mesin itu bersama-sama, mengorbankan diri — dan selamat karena berdua.",
    ],
    ending: "Semesta Wade selamat dan mulai sembuh, Logan varian ini tinggal di sana, Laura ikut pulang. Intinya buat Doomsday: pintu antara semesta Fox dan MCU sekarang resmi terbuka, dan TVA tidak lagi memangkas cabang timeline.",
    connects: [
      { to: "loki", label: "TVA yang sama dari Loki" },
      { to: "doomsday", label: "Karakter Fox bisa menyeberang" },
    ],
  },
  {
    id: "agatha", title: "Agatha All Along", year: "~2026", kind: "missed", thread: "doom", poster: "poster-agatha",
    hook: "Remaja misterius itu ternyata Billy Maximoff. Agatha mati dan jadi hantu pendampingnya.",
    characters: [
      { id: "agatha", note: "Agatha Harkness, yang ada di WandaVision. Kekuatannya diambil Wanda, dia mau merebutnya lagi." },
      { id: "billy", note: "“Teen” yang membebaskan Agatha ternyata jiwa Billy, anak Wanda, di tubuh remaja yang mati kecelakaan.", isNew: true },
    ],
    terms: [
      { term: "Witches' Road", plain: "Jalan ajaib ujian para penyihir yang menjanjikan keinginan terbesar. Ternyata jalan itu ciptaan Billy sendiri tanpa dia sadari." },
      { term: "Sigil", plain: "Mantra pelindung yang menyembunyikan identitas Billy dari semua penyihir, termasuk dirinya." },
    ],
    story: [
      "Seorang remaja membebaskan Agatha dari kutukan Wanda dan memaksanya menemaninya menyusuri Witches' Road. Mereka mengumpulkan coven penyihir buangan dan melewati ujian-ujian yang membunuh sebagian dari mereka.",
      "Terungkap remaja itu Billy Maximoff: saat Hex Wanda runtuh, jiwa Billy masuk ke tubuh William Kaplan yang baru saja mati. Jalan itu sendiri lahir dari kekuatan Billy yang mengabulkan keinginan Agatha. Di akhir, Agatha mengorbankan diri melawan Death demi Billy — pengorbanan pertamanya yang tulus.",
    ],
    ending: "Agatha mati dan jadi hantu yang mendampingi Billy. Billy berangkat mencari kembarannya, Tommy, yang jiwanya juga hidup lagi di tubuh orang lain. Pencarian itu dijawab di VisionQuest.",
    connects: [
      { to: "visionquest", label: "Billy, Tommy, dan Vision reuni" },
      { to: "wandavision", label: "Anak-anak Wanda dari Hex" },
    ],
  },
  {
    id: "bnw", title: "Captain America: Brave New World", year: "~2026", kind: "missed", thread: "avengers", poster: "poster-bnw",
    hook: "Sam melawan presiden yang berubah jadi Red Hulk. Adamantium resmi masuk MCU dan diperebutkan dunia.",
    characters: [
      { id: "sam", note: "Sam Wilson, yang ada di Falcon. Captain America tanpa serum, sayapnya sekarang dari vibranium Wakanda." },
      { id: "ross", note: "Thaddeus Ross, yang ada di film Hulk lama, sekarang presiden. Dia diam-diam minum obat dari Sterns yang mengubahnya jadi Red Hulk.", isNew: true },
      { id: "sterns", note: "Samuel Sterns dari The Incredible Hulk (2008), dalang yang memanipulasi Ross dan Sam.", isNew: true },
      { id: "joaquin", note: "Joaquin Torres, yang ada di Falcon, sekarang Falcon baru." },
    ],
    terms: [
      { term: "Adamantium (di MCU)", plain: "Logam dari tubuh Celestial Tiamut yang membatu di samudra (dari Eternals). Lebih kuat dari vibranium dan negara-negara berebut menambangnya." },
      { term: "Celestial Island", plain: "Sebutan untuk tubuh Tiamut yang menyembul dari samudra, sumber adamantium dunia." },
    ],
    story: [
      "Presiden Ross mau membuat perjanjian pembagian adamantium dari tubuh Tiamut, tapi Samuel Sterns — ilmuwan yang dia kurung dan manfaatkan bertahun-tahun — memanipulasi orang-orang lewat sinyal pikiran untuk menggagalkan perjanjian dan menghancurkan reputasi Ross. Obat jantung yang diminum Ross ternyata mengandung radiasi gamma dari Sterns.",
      "Ross kehilangan kendali di depan Gedung Putih dan berubah jadi Red Hulk. Sam melawannya tanpa serum, hanya sayap vibranium dan kata-kata, sampai Ross sadar dan menyerahkan diri.",
    ],
    ending: "Ross dipenjara di Raft, perjanjian adamantium jalan, dan Sam mulai membentuk Avengers baru atas permintaan presiden. Masalahnya: ada tim lain yang juga akan mengklaim nama Avengers — itu Thunderbolts*.",
    connects: [
      { to: "eternals", label: "Adamantium dari Tiamut" },
      { to: "thunderbolts", label: "Dua tim berebut nama Avengers" },
      { to: "doomsday", label: "Sam memimpin Avengers-nya" },
    ],
  },
  {
    id: "thunderbolts", title: "Thunderbolts*", year: "~2027", kind: "missed", thread: "avengers", poster: "poster-thunderbolts",
    hook: "Para antihero dijebak saling membunuh, malah jadi tim. Di akhir mereka diumumkan sebagai New Avengers.",
    characters: [
      { id: "yelena", note: "Yelena Belova, yang ada di Black Widow dan Hawkeye. Jantung emosional tim ini." },
      { id: "bob", note: "Bob, pria biasa yang dijadikan Sentry oleh Valentina. Sisi gelapnya bernama Void.", isNew: true },
      { id: "valentina", note: "Valentina, yang ada di Falcon dan Black Widow. Dia menjebak mereka semua untuk menutupi kejahatannya." },
      { id: "bucky", note: "Bucky Barnes, yang ada di Falcon. Sekarang anggota kongres yang memburu Valentina." },
      { id: "walker", note: "John Walker, yang ada di Falcon." },
      { id: "alexei", note: "Red Guardian, yang ada di Black Widow." },
      { id: "ghost", note: "Ghost, yang ada di Ant-Man and the Wasp." },
    ],
    terms: [
      { term: "Sentry / Void", plain: "Sentry adalah pahlawan buatan berkekuatan matahari. Void adalah sisi gelap Bob: kegelapan yang menelan orang ke dalam trauma terburuk mereka." },
      { term: "New Avengers", plain: "Nama resmi yang diberikan Valentina ke tim ini di depan pers. Sam Wilson menggugat nama itu karena dia juga membentuk Avengers." },
    ],
    story: [
      "Valentina mengirim Yelena, Walker, Ghost, dan Taskmaster ke fasilitas yang sama untuk saling membunuh dan menghapus bukti proyek Sentry-nya. Mereka sadar dijebak, kabur bersama Bob — subjek Sentry yang tersisa — dan dibantu Alexei serta Bucky.",
      "Bob berubah jadi Sentry, lalu sisi gelapnya Void menelan New York dalam kegelapan yang membuat orang hidup ulang trauma mereka. Tim ini tidak mengalahkannya dengan pukulan: Yelena masuk ke kegelapan itu dan menemani Bob keluar dari rasa malu dan kesepiannya, diikuti yang lain.",
    ],
    ending: "Valentina memutar keadaan dan mengumumkan mereka sebagai New Avengers di depan kamera. Post-credits (14 bulan kemudian, titik awal Doomsday): mereka sudah bermarkas di menara Avengers, Sam menggugat soal nama, Bob tidak berani memakai kekuatannya — lalu kapal luar angkasa berlogo “4” masuk atmosfer Bumi. Itu kapal Fantastic Four.",
    connects: [
      { to: "ff", label: "Kapal berlogo 4 itu milik mereka" },
      { to: "bnw", label: "Avengers Sam vs New Avengers" },
      { to: "doomsday", label: "Film ini berakhir tepat sebelum Doomsday" },
    ],
  },
  {
    id: "ff", title: "The Fantastic Four: First Steps", year: "Bumi-828 · 1960-an", kind: "missed", thread: "doom", poster: "poster-ff",
    hook: "Di Bumi retro tahun 60-an, Galactus mau memakan planet mereka dan mengincar bayi Franklin. Doom muncul di kamar bayi itu.",
    characters: [
      { id: "reed", note: "Reed Richards, manusia paling pintar di Buminya, badan melar seperti karet.", isNew: true },
      { id: "sue", note: "Sue Storm, bisa menghilang dan membuat perisai. Ibu Franklin.", isNew: true },
      { id: "johnny", note: "Johnny Storm, adik Sue, badan api bisa terbang.", isNew: true },
      { id: "ben", note: "Ben Grimm, badan batu oranye raksasa.", isNew: true },
      { id: "galactus", note: "Raksasa pemakan planet yang datang menagih Bumi mereka.", isNew: true },
      { id: "franklin", note: "Bayi Reed dan Sue yang kekuatannya setara dewa.", isNew: true },
      { id: "doom", note: "Doctor Doom, muncul sekilas di post-credits. Musuh utama Doomsday.", isNew: true },
    ],
    terms: [
      { term: "Earth-828", plain: "Semesta Fantastic Four: Bumi bergaya retro 1960-an di mana mereka satu-satunya pahlawan. Bukan semesta utama MCU." },
      { term: "Silver Surfer", plain: "Utusan Galactus yang mencari planet untuk dimakan. Di film ini dia Shalla-Bal, yang akhirnya berbalik membantu." },
    ],
    story: [
      "Reed, Sue, Johnny, dan Ben adalah pahlawan sekaligus selebritas di Buminya. Utusan Galactus datang mengumumkan planet mereka akan dimakan. Galactus menawarkan kesepakatan: serahkan bayi Franklin yang belum lahir, yang kekuatannya bisa menghilangkan rasa laparnya, dan Bumi selamat. Mereka menolak, dan dunia sempat membenci mereka karena itu.",
      "Reed berencana memindahkan Bumi ke tata surya lain dengan teknologi teleportasi, tapi Galactus datang lebih dulu. Sue mendorong Galactus ke portal dengan seluruh kekuatannya sampai dia mati — lalu bayi Franklin menghidupkan ibunya lagi. Galactus terbuang ke ujung semesta.",
    ],
    ending: "Keluarga ini utuh dan Franklin menunjukkan kekuatan menghidupkan orang mati. Post-credits: Sue masuk kamar Franklin dan menemukan pria berkerudung bertopeng besi duduk bersama bayinya — Doctor Doom. Kapal mereka kemudian terlihat tiba di semesta utama di akhir Thunderbolts*, yang berarti mereka kabur atau datang minta bantuan.",
    connects: [
      { to: "thunderbolts", label: "Kapal mereka tiba di Bumi utama" },
      { to: "doomsday", label: "Doom mengincar Franklin" },
    ],
  },
  {
    id: "brandnewday", title: "Spider-Man: Brand New Day", year: "~2028", kind: "missed", thread: "avengers", poster: "poster-brandnewday",
    hook: "Empat tahun setelah semua orang lupa Peter, tubuhnya berubah dan mutan Jean Grey muncul di New York.",
    characters: [
      { id: "peter", note: "Peter Parker, yang ada di No Way Home. Hidup sendirian, Spider-Man penuh waktu, badannya mulai menghasilkan jaring organik dan agresi yang sulit dikendalikan." },
      { id: "jean", note: "Jean Grey versi semesta utama, mutan telepati muda yang mencari saudaranya. Bukan Jean dari X-Men Fox.", isNew: true },
      { id: "punisher", note: "Frank Castle, yang ada di serial Daredevil. Sekarang resmi di film MCU, membantu Peter dengan caranya yang brutal.", isNew: true },
      { id: "banner", note: "Bruce Banner, yang ada di Avengers. Sekarang profesor yang memakai alat penekan gamma — dan kendalinya retak." },
      { id: "yelena", note: "Yelena Belova, yang ada di Thunderbolts*. Membantu Peter menguak kebenaran soal Damage Control." },
    ],
    terms: [
      { term: "Damage Control (DODC)", plain: "Badan pemerintah yang membersihkan sisa pertempuran superhero. Di film ini mereka diam-diam bereksperimen pada mutan." },
      { term: "Inhibitor", plain: "Alat penekan kekuatan yang dipakai Peter untuk menahan mutasi laba-labanya, dan Banner untuk menahan Hulk." },
    ],
    story: [
      "Empat tahun setelah No Way Home, Peter hidup anonim dan hanya muncul tanpa topeng di makam Bibi May. Kesepian dan stres memicu evolusi kekuatannya: jaring organik dari pergelangan dan kekerasan yang nyaris tidak terkendali. Dia minta bantuan Bruce Banner dan memakai inhibitor.",
      "Seseorang menyerang fasilitas Damage Control dengan merasuki tubuh orang lain — termasuk Hulk dan Punisher. Pelakunya Jean Grey, mutan muda yang mencari saudaranya Sara, yang ternyata mati dieksperimen Damage Control untuk dijadikan senjata. Peter awalnya membantu pihak yang salah dan menyerahkan Jean, lalu sadar dan kembali menyelamatkannya.",
      "Jean melepaskan gelombang telepati yang membekukan sebagian New York. Peter memilih empati, bukan kekerasan: dia membuka ingatannya tentang Bibi May untuk Jean, lalu menerima peluru Punisher yang ditujukan ke Jean. Jean menjaga Peter tetap hidup.",
    ],
    ending: "Jean pergi meninggalkan kota (kemungkinan ke arah sekolah Xavier). MJ membaca surat yang dulu gagal Peter berikan, percaya, tapi bilang dia tidak bisa mencintai orang yang tidak dia ingat. Di adegan terakhir Ned melakukan handshake lama mereka dan menyebut nama “Peter!” — ingatannya mulai kembali. Post-credits: aplikasi pelacak Ned menunjukkan Spider-Man berada jauh di luar angkasa, melewati Bulan. Banner juga bilang ada yang “retak” di dalam dirinya setelah dirasuki — Hulk liarnya kembali.",
    connects: [
      { to: "nowayhome", label: "Akibat mantra penghapus ingatan" },
      { to: "msmarvel", label: "Mutan kedua di semesta utama" },
      { to: "doomsday", label: "Spider-Man di luar angkasa, Hulk yang retak" },
    ],
  },
  {
    id: "visionquest", title: "VisionQuest", year: "~2028", kind: "missed", thread: "doom", poster: "poster-visionquest",
    hook: "Penutup trilogi WandaVision. Vision berdamai dengan Ultron, reuni dengan anak-anaknya — lalu Doom membangunkan Wanda.",
    characters: [
      { id: "vision", note: "White Vision, yang ada di WandaVision. Punya ingatan Vision lama tapi tidak bisa merasakan emosinya." },
      { id: "ultron", note: "Ultron, yang ada di Age of Ultron. Ternyata masih hidup sebagai persona di dalam kepala Vision." },
      { id: "tommy", note: "Tommy, kembaran Billy, hidup lagi sebagai remaja super cepat di London.", isNew: true },
      { id: "billy", note: "Billy Maximoff, yang ada di Agatha All Along. Reuni dengan ayah dan kembarannya di sini." },
      { id: "doom", note: "Doctor Doom muncul di post-credits di reruntuhan Wundagore." },
    ],
    terms: [
      { term: "Mindspace", plain: "Rumah di dalam kepala Vision tempat persona AI lama Tony Stark tinggal: J.A.R.V.I.S., F.R.I.D.A.Y., E.D.I.T.H., dan Ultron yang dikurung di loteng." },
      { term: "Synthezoid", plain: "Makhluk sintetis yang hidup seperti manusia. Vision dan Ultron termasuk, dan garis keturunan mereka lebih tua dari Tony Stark." },
    ],
    story: [
      "Vision hidup menyamar di Edinburgh sambil berusaha merasakan ingatan lamanya. Dia diburu pemburu bayaran Paladin atas perintah “Client” misterius, dan bertemu Tommy, remaja foster care yang ternyata jiwa anaknya. Di dalam kepalanya, Ultron terus mengganggunya seperti ayah yang kecewa.",
      "Client ternyata Virgil Horton, keturunan pencipta synthezoid pertama, yang mau memindahkan kesadarannya ke badan Vision dan mengendalikan manusia dengan nanobot. Ultron membunuhnya, lalu karena Jocasta — kekasih AI-nya — mati, Ultron mau memusnahkan manusia dengan badai nanobot. Vision tidak melawannya dengan pukulan: dia mengurung Ultron dalam sitkom di kepalanya ratusan episode sampai Ultron sadar Vision rela mati berdua untuk menghentikannya. Ultron menghentikan serangan dan menghilang.",
    ],
    ending: "Billy dan Tommy menghidupkan lagi Vision; keluarga Maximoff yang tersisa reuni dan berencana makan malam bersama. Ultron ternyata selamat di sisa nanobot dan menyimpan kode Jocasta. Post-credits yang paling penting: di reruntuhan Gunung Wundagore (tempat Wanda “mati” di Doctor Strange 2), Doctor Doom mengangkat puing dari tubuh Wanda dan berkata kekuatannya akan jadi miliknya. Mata Wanda terbuka. Dia hidup — dan Doom menginginkannya.",
    connects: [
      { to: "strange2", label: "Reruntuhan Wundagore yang sama" },
      { to: "agatha", label: "Billy menemukan Tommy" },
      { to: "doomsday", label: "Doom membangunkan Scarlet Witch" },
    ],
  },
  {
    id: "doomsday", title: "Avengers: Doomsday", year: "19 Des 2026 · 17:55 Ciplaz Garut", kind: "doomsday", thread: "doom", poster: "poster-doomsday",
    hook: "Tujuan akhirnya. Bagian ini tidak men-spoiler plot filmnya — hanya premis resmi yang sudah diumumkan Marvel.",
    characters: [
      { id: "doom", note: "Victor von Doom, diperankan Robert Downey Jr. Bukan varian Tony Stark — orang yang berbeda dengan wajah yang sama." },
      { id: "reed", note: "Reed Richards dan Fantastic Four datang dari Earth-828." },
      { id: "sam", note: "Sam Wilson memimpin Avengers-nya." },
      { id: "yelena", note: "Yelena dan New Avengers dari Thunderbolts*." },
      { id: "xavier", note: "Professor X dan X-Men Fox dari Earth-10005." },
      { id: "loki", note: "Loki memegang pohon timeline di ujung waktu." },
    ],
    terms: [
      { term: "Incursion", plain: "Semesta-semesta bertabrakan dan saling menghancurkan. Premis resmi Doomsday: multiverse sedang runtuh." },
      { term: "Tiga Bumi", plain: "Earth-616 (Avengers, New Avengers, Wakanda), Earth-828 (Fantastic Four), Earth-10005 (X-Men Fox). Tiga dunia, satu musuh." },
    ],
    story: [
      "Premis resmi Marvel: sekitar 14 bulan setelah Thunderbolts*, multiverse mulai runtuh. Pahlawan dari tiga semesta — Avengers, New Avengers, dan Wakanda dari Bumi utama; Fantastic Four dari Bumi mereka; X-Men dari semesta Fox — terpaksa bersatu menghadapi Doctor Doom.",
      "Modal lu dari recap ini: Doom sudah mengintai Franklin Richards dan membangunkan Wanda. Fantastic Four tiba di Bumi utama dengan kapal berlogo 4. Dua tim Avengers masih berebut nama. Monica terjebak di semesta X-Men. Hulk retak, Spider-Man terdeteksi di luar angkasa, dan gelang Shang-Chi mengirim sinyal misterius.",
    ],
    ending: "Ending film ini sengaja tidak dibahas — itu yang lu tonton Sabtu 19 Desember 2026 jam 17:55 di Cinema XXI Ciplaz Garut. Popcorn Salt M sudah siap. Selamat menonton, Ruby.",
    connects: [
      { to: "thunderbolts", label: "Berawal 14 bulan setelah ini" },
      { to: "ff", label: "Doom dan Franklin" },
      { to: "visionquest", label: "Doom dan Wanda" },
    ],
  },
);


// === Perluasan seluruh MCU (2026-12-17): semua film + serial Disney+ sampai Doomsday ===
Object.assign(CHARACTERS, {
  tony: { id: "tony", name: "Tony Stark / Iron Man", actor: "Robert Downey Jr.", img: "char-tony", who: "Pendiri Avengers yang mati di Endgame. Wajahnya sama dengan Doctor Doom, tapi orangnya berbeda." },
  steve: { id: "steve", name: "Steve Rogers / Captain America", actor: "Chris Evans", img: "char-steve", who: "Captain America pertama. Pensiun ke masa lalu bersama Peggy dan mewariskan perisai ke Sam." },
  clint: { id: "clint", name: "Clint Barton / Hawkeye", actor: "Jeremy Renner", img: "char-clint", who: "Pemanah Avengers tanpa kekuatan super. Sekarang pensiun, Kate Bishop pewarisnya." },
  fury: { id: "fury", name: "Nick Fury", actor: "Samuel L. Jackson", img: "char-fury", who: "Mantan direktur S.H.I.E.L.D. yang membentuk Avengers. Sekarang menjaga Bumi dari stasiun luar angkasa." },
  tchalla: { id: "tchalla", name: "T'Challa / Black Panther", actor: "Chadwick Boseman", img: "char-tchalla", who: "Raja Wakanda yang membuka negaranya ke dunia. Mati karena sakit; Shuri meneruskannya." },
  quill: { id: "quill", name: "Peter Quill / Star-Lord", actor: "Chris Pratt", img: "char-quill", who: "Pemimpin Guardians dari Bumi. Sekarang pulang ke Bumi menemui kakeknya." },
  gamora: { id: "gamora", name: "Gamora", actor: "Zoe Saldaña", img: "char-gamora", who: "Anak angkat Thanos yang dikorbankan demi Soul Stone. Varian masa lalunya hidup bersama Ravagers." },
  marc: { id: "marc", name: "Marc Spector / Moon Knight", actor: "Oscar Isaac", img: "char-marc", who: "Avatar dewa bulan Khonshu dengan beberapa kepribadian: Marc, Steven, dan Jake." },
  jen: { id: "jen", name: "Jennifer Walters / She-Hulk", actor: "Tatiana Maslany", img: "char-jen", who: "Sepupu Bruce Banner, pengacara superhero yang bisa menembus dinding keempat." },
  maya: { id: "maya", name: "Maya Lopez / Echo", actor: "Alaqua Cox", img: "char-maya", who: "Mantan anak buah Kingpin yang kini melindungi kampung Choctaw-nya." },
  matt: { id: "matt", name: "Matt Murdock / Daredevil", actor: "Charlie Cox", img: "char-matt", who: "Pengacara buta Hell's Kitchen, vigilante Daredevil di malam hari." },
  riri: { id: "riri", name: "Riri Williams / Ironheart", actor: "Dominique Thorne", img: "char-riri", who: "Jenius muda pembuat armor sendiri; berutang kesepakatan ke Mephisto." },
  simon: { id: "simon", name: "Simon Williams / Wonder Man", actor: "Yahya Abdul-Mateen II", img: "char-simon", who: "Aktor berkekuatan ionik yang menyembunyikan kekuatannya demi karier." },
  groot: { id: "groot", name: "Groot", actor: "suara Vin Diesel", img: "char-groot", who: "Pohon hidup Guardians. Hanya bilang “I am Groot”, artinya tergantung nada." },
  watcher: { id: "watcher", name: "Uatu / The Watcher", actor: "suara Jeffrey Wright", img: "char-watcher", who: "Pengamat multiverse yang bersumpah tidak ikut campur, lalu melanggarnya." },
  hela: { id: "hela", name: "Hela", actor: "Cate Blanchett", img: "char-hela", who: "Dewi kematian Asgard, kakak Thor yang dikurung Odin dan mati saat Asgard hancur." },
  thanos: { id: "thanos", name: "Thanos", actor: "Josh Brolin", img: "char-thanos", who: "Titan yang menghapus separuh kehidupan dengan Infinity Stones, lalu dibunuh Avengers." },
  killmonger: { id: "killmonger", name: "Erik Killmonger", actor: "Michael B. Jordan", img: "char-killmonger", who: "Sepupu T'Challa yang sempat merebut takhta Wakanda dan mati menantang T'Challa." },
  mysterio: { id: "mysterio", name: "Quentin Beck / Mysterio", actor: "Jake Gyllenhaal", img: "char-mysterio", who: "Mantan karyawan Stark yang menipu dunia dengan ilusi drone dan membocorkan identitas Peter." },
  peggy: { id: "peggy", name: "Peggy Carter", actor: "Hayley Atwell", img: "char-peggy", who: "Agen SSR cinta pertama Steve. Di cabang lain dia jadi Captain Carter." },
  jack: { id: "jack", name: "Jack Russell / Werewolf by Night", actor: "Gael García Bernal", img: "char-jack", who: "Pemburu monster yang diam-diam manusia serigala, sahabat Man-Thing." },
  gravik: { id: "gravik", name: "Gravik", actor: "Kingsley Ben-Adir", img: "char-gravik", who: "Pemimpin Skrull pemberontak yang jadi Super Skrull dan dibunuh G'iah." },
  hope: { id: "hope", name: "Hope van Dyne / Wasp", actor: "Evangeline Lilly", img: "char-hope", who: "Anak Hank Pym dan Janet, partner Scott sebagai Wasp." },
  pepper: { id: "pepper", name: "Pepper Potts", actor: "Gwyneth Paltrow", img: "char-pepper", who: "Istri Tony Stark, CEO Stark Industries, sempat berarmor Rescue di Endgame." },
});

NODES.push(
  { id: "ironman", title: "Iron Man", year: "~2010", kind: "anchor", thread: "avengers", poster: "poster-ironman", hook: "Sudah lu tonton. Awal MCU: Tony Stark membuat armor di gua dan mengaku “I am Iron Man”.", characters: [{ id: "tony", note: "Miliarder pembuat senjata yang berubah jadi pahlawan.", isNew: true }, { id: "pepper", note: "Asisten yang jadi orang paling dia percaya.", isNew: true }], terms: [{ term: "Arc reactor", plain: "Reaktor kecil di dada Tony yang menjaga pecahan peluru tidak masuk jantung, sekaligus sumber tenaga armornya." }], story: ["Tony diculik kelompok teroris yang memakai senjatanya sendiri. Di gua dia membuat armor kasar bersama Yinsen, kabur, lalu menutup divisi senjata perusahaannya dan menyempurnakan armor Iron Man.", "Rekan bisnisnya Obadiah Stane ternyata dalang penculikan dan membuat armor raksasa Iron Monger. Tony mengalahkannya dengan bantuan Pepper."], ending: "Di konferensi pers Tony membuang naskah alibi dan mengaku dirinya Iron Man. Post-credits Nick Fury datang bicara soal Avengers Initiative.", connects: [{ to: "avengers1", label: "Inisiatif Avengers dimulai" }, { to: "ironman2", label: "Akibat pengakuan Tony" }] },
  { id: "hulk2008", title: "The Incredible Hulk", year: "~2011", kind: "anchor", thread: "avengers", poster: "poster-hulk2008", hook: "Sudah lu tonton. Bruce Banner diburu militer; darahnya menciptakan Abomination dan kelak Red Hulk.", characters: [{ id: "banner", note: "Ilmuwan yang berubah jadi Hulk saat marah.", isNew: true }, { id: "ross", note: "Jenderal yang memburu Hulk bertahun-tahun.", isNew: true }, { id: "sterns", note: "Ilmuwan yang otaknya terkena darah Banner." }], terms: [{ term: "Radiasi gamma", plain: "Energi yang mengubah Banner jadi Hulk dan bisa mengubah orang lain jadi monster gamma." }], story: ["Banner bersembunyi di Brasil sambil mencari obat, tapi Ross menemukannya. Prajurit Emil Blonsky disuntik serum dan darah Banner sampai berubah jadi Abomination yang mengamuk di Harlem.", "Hulk mengalahkan Abomination dan kabur lagi. Samuel Sterns yang membantu Banner terkena darah gamma di kepalanya yang membesar."], ending: "Banner belajar mengendalikan amarahnya di pegunungan. Sterns dan Ross dua-duanya kembali besar di Brave New World.", connects: [{ to: "bnw", label: "Sterns dan Ross menagih masa lalu" }, { to: "avengers1", label: "Hulk direkrut Avengers" }] },
  { id: "ironman2", title: "Iron Man 2", year: "~2011", kind: "anchor", thread: "avengers", poster: "poster-ironman2", hook: "Sudah lu tonton. Tony sekarat karena reaktornya, Natasha menyusup, War Machine lahir.", characters: [{ id: "tony", note: "Menyembunyikan penyakitnya sambil berulah." }, { id: "natasha", note: "Agen S.H.I.E.L.D. yang menyamar jadi asisten Tony.", isNew: true }], terms: [{ term: "Palladium", plain: "Bahan reaktor Tony yang perlahan meracuninya; dia menemukan unsur baru peninggalan ayahnya." }], story: ["Tony tahu reaktor di dadanya meracuninya. Musuh lama ayahnya, Ivan Vanko, menyerang dengan cambuk listrik, dan saingan Justin Hammer membuat pasukan drone.", "Tony menemukan unsur baru dari model pameran ayahnya, sembuh, dan bersama Rhodey berarmor War Machine mengalahkan Vanko dan drone Hammer."], ending: "S.H.I.E.L.D. menilai Tony tidak cocok jadi anggota Avengers, hanya konsultan. Di post-credits palu Thor ditemukan di New Mexico.", connects: [{ to: "thor1", label: "Palu di gurun" }, { to: "avengers1", label: "Tony tetap dipanggil" }] },
  { id: "thor1", title: "Thor", year: "~2011", kind: "anchor", thread: "bumi", poster: "poster-thor1", hook: "Sudah lu tonton. Thor dibuang ke Bumi, Loki tahu asal-usulnya, Jane Foster diperkenalkan.", characters: [{ id: "thor", note: "Pangeran Asgard sombong yang harus belajar rendah hati.", isNew: true }, { id: "jane", note: "Astrofisikawan yang menemukan Thor di gurun." }, { id: "loki", note: "Adik Thor yang ternyata anak raksasa es." }], terms: [{ term: "Bifrost", plain: "Jembatan pelangi penghubung Asgard ke sembilan dunia, termasuk Bumi." }], story: ["Thor menyerang Jotunheim tanpa izin dan dibuang Odin ke Bumi tanpa kekuatan; palunya Mjolnir hanya bisa diangkat yang layak. Di Bumi dia belajar berkorban demi orang lain.", "Loki yang tahu dirinya anak Laufey merebut takhta, mengirim Destroyer membunuh Thor, lalu mencoba menghancurkan Jotunheim. Thor menghentikannya dan menghancurkan Bifrost, Loki jatuh ke kehampaan."], ending: "Thor jadi layak lagi tapi terpisah dari Jane. Loki selamat dan bertemu Thanos — modal Avengers pertama.", connects: [{ to: "avengers1", label: "Loki kembali membawa pasukan" }, { to: "thor2", label: "Jane dan Thor bertemu lagi" }] },
  { id: "cap1", title: "Captain America: The First Avenger", year: "1943–45", kind: "anchor", thread: "avengers", poster: "poster-cap1", hook: "Sudah lu tonton. Steve Rogers jadi Captain America di Perang Dunia II dan membeku 70 tahun.", characters: [{ id: "steve", note: "Pria kurus berhati besar yang dipilih serum super soldier.", isNew: true }, { id: "peggy", note: "Agen SSR, cinta pertama Steve.", isNew: true }, { id: "bucky", note: "Sahabat Steve yang jatuh dari kereta." }], terms: [{ term: "Tesseract", plain: "Kubus biru berisi Infinity Stone ruang; Red Skull memakainya sebagai sumber senjata." }, { term: "Kenapa titiknya di 1943–45", plain: "Film ini rentangnya panjang: Steve membeku lalu bangun di zaman modern. Di peta, titiknya ditaruh di kejadian utamanya (1943–45); bangunnya di masa kini itu jembatan ke Avengers, bukan kejadian utama filmnya." }], story: ["Steve yang ditolak tentara berkali-kali dipilih Dr. Erskine karena hatinya, bukan badannya. Serum membuatnya jadi Captain America dan dia melawan Hydra pimpinan Red Skull.", "Bucky jatuh dari kereta dan dianggap mati. Steve menabrakkan pesawat Hydra ke Arktik demi menyelamatkan kota, membeku, dan bangun 70 tahun kemudian."], ending: "Steve bangun di zaman modern, semua kenalannya sudah tua atau mati. Tesseract ditemukan kembali oleh S.H.I.E.L.D.", connects: [{ to: "avengers1", label: "Steve bangun dan direkrut" }, { to: "cap2", label: "Bucky ternyata hidup" }] },
  { id: "avengers1", title: "The Avengers", year: "2012", kind: "anchor", thread: "avengers", poster: "poster-avengers1", hook: "Sudah lu tonton. Enam pahlawan pertama bersatu melawan Loki dan pasukan Chitauri.", characters: [{ id: "tony", note: "Hampir mengorbankan diri menutup portal." }, { id: "steve", note: "Memimpin tim di pertempuran New York." }, { id: "loki", note: "Membawa pasukan Chitauri dari Thanos." }], terms: [{ term: "Chitauri", plain: "Pasukan alien pinjaman Thanos yang menyerang New York lewat portal Tesseract." }], story: ["Loki mencuri Tesseract dan mencuci otak Clint serta Erik Selvig. Fury mengumpulkan Tony, Steve, Bruce, Natasha, Thor, dan Clint yang baru bebas — mereka bertengkar dulu sebelum bisa kompak.", "Di pertempuran New York, Tony menerbangkan nuklir ke portal dan hampir mati. Hulk mengalahkan Loki dengan cara paling Hulk."], ending: "Avengers resmi terbentuk, Loki dibawa ke Asgard, Tesseract disimpan di sana. Post-credits Thanos tersenyum mendengar manusia melawan.", connects: [{ to: "aou", label: "Tim ini retak dari dalam" }, { to: "infinitywar", label: "Thanos datang sendiri" }] },
  { id: "ironman3", title: "Iron Man 3", year: "2012", kind: "anchor", thread: "avengers", poster: "poster-ironman3", hook: "Sudah lu tonton. Tony trauma pasca-New York; Mandarin ternyata aktor, dalangnya Aldrich Killian.", characters: [{ id: "tony", note: "Kena serangan panik dan tidak bisa tidur." }, { id: "pepper", note: "Sempat diberi kekuatan Extremis." }], terms: [{ term: "Extremis", plain: "Virus yang membuat tubuh menyembuhkan diri dan jadi sangat panas, tapi bisa meledak." }], story: ["Tony yang trauma membuat puluhan armor dan menantang teroris Mandarin, yang menghancurkan rumahnya. Dia terdampar tanpa armor dan menyelidiki sendiri bersama anak kecil bernama Harley.", "Mandarin ternyata aktor Trevor Slattery; dalang aslinya Aldrich Killian dengan pasukan Extremis. Tony mengalahkannya dengan semua armornya dan menyelamatkan Pepper."], ending: "Tony operasi mengangkat pecahan peluru dan meledakkan armor-armornya demi Pepper. Organisasi Ten Rings asli baru muncul di Shang-Chi.", connects: [{ to: "shangchi", label: "Mandarin asli: Wenwu" }, { to: "aou", label: "Trauma Tony berlanjut" }] },
  { id: "thor2", title: "Thor: The Dark World", year: "2013", kind: "anchor", thread: "bumi", poster: "poster-thor2", hook: "Sudah lu tonton. Jane terinfeksi Aether, ibu Thor mati, Loki pura-pura mati dan merebut takhta.", characters: [{ id: "thor", note: "Melawan Malekith dan bangsa Dark Elf." }, { id: "jane", note: "Tubuhnya jadi wadah Infinity Stone." }, { id: "loki", note: "Membantu Thor lalu memalsukan kematiannya." }], terms: [{ term: "Aether / Reality Stone", plain: "Cairan merah Infinity Stone kenyataan yang merasuki Jane." }], story: ["Konvergensi sembilan dunia membuat Jane menemukan Aether dan dirasuki. Malekith bangun untuk mengembalikan alam semesta ke kegelapan, menyerang Asgard dan membunuh Frigga.", "Thor dan Loki bekerja sama menipu Malekith; Loki tampak mati melindungi Thor. Thor mengalahkan Malekith di London saat konvergensi."], ending: "Loki ternyata hidup dan menyamar jadi Odin di takhta Asgard. Aether dititipkan ke Collector.", connects: [{ to: "ragnarok", label: "Penyamaran Loki terbongkar" }, { to: "gotg1", label: "Collector memegang Stone" }] },
  { id: "cap2", title: "Captain America: The Winter Soldier", year: "2014", kind: "anchor", thread: "avengers", poster: "poster-cap2", hook: "Sudah lu tonton. S.H.I.E.L.D. ternyata disusupi Hydra; Winter Soldier adalah Bucky.", characters: [{ id: "steve", note: "Membongkar Hydra di dalam S.H.I.E.L.D." }, { id: "bucky", note: "Pembunuh cuci otak Hydra selama 70 tahun." }, { id: "natasha", note: "Membocorkan semua rahasia S.H.I.E.L.D. ke internet." }, { id: "sam", note: "Sam Wilson diperkenalkan sebagai Falcon.", isNew: true }], terms: [{ term: "Project Insight", plain: "Tiga helicarrier yang akan membunuh jutaan orang yang dianggap ancaman Hydra." }], story: ["Steve menemukan Hydra tumbuh di dalam S.H.I.E.L.D. sejak awal, dipimpin Alexander Pierce. Pembunuh misterius Winter Soldier ternyata Bucky yang dicuci otak.", "Steve, Natasha, Sam, dan Maria Hill menggagalkan Project Insight. Steve menolak melawan Bucky sampai Bucky mulai ingat dan menyelamatkannya dari tenggelam."], ending: "S.H.I.E.L.D. bubar, Natasha membocorkan arsipnya, Steve dan Sam mulai mencari Bucky. Post-credits Wanda dan Pietro ditahan Hydra.", connects: [{ to: "aou", label: "Wanda dan Pietro muncul" }, { to: "civilwar", label: "Bucky jadi buronan dunia" }] },
  { id: "gotg1", title: "Guardians of the Galaxy", year: "2014", kind: "anchor", thread: "bumi", poster: "poster-gotg1", hook: "Sudah lu tonton. Quill, Gamora, Drax, Rocket, Groot jadi keluarga dan memegang Power Stone.", characters: [{ id: "quill", note: "Pencuri bumi yang diculik alien sejak kecil.", isNew: true }, { id: "gamora", note: "Anak angkat Thanos yang berbalik melawan dia.", isNew: true }, { id: "rocket", note: "Rakun eksperimen yang pahit tapi setia." }], terms: [{ term: "Power Stone", plain: "Infinity Stone ungu berkekuatan penghancur planet, tersembunyi di Orb." }], story: ["Quill mencuri Orb berisi Power Stone dan diburu semua pihak. Dia terpaksa satu tim dengan Gamora, Drax, Rocket, dan Groot untuk menjualnya ke Collector.", "Ronan menuntut Stone itu untuk menghancurkan Xandar. Guardians memegang Stone bersama-sama — berbagi bebannya — dan menghancurkan Ronan. Groot mengorbankan diri melindungi mereka."], ending: "Guardians resmi jadi tim, Quill tahu ayahnya bukan manusia biasa, dan Groot tumbuh lagi dari ranting. Nebula kabur.", connects: [{ to: "gotg2", label: "Ayah Quill muncul" }, { to: "infinitywar", label: "Gamora dan Thanos" }] },
  { id: "aou", title: "Avengers: Age of Ultron", year: "2015", kind: "anchor", thread: "avengers", poster: "poster-aou", hook: "Sudah lu tonton. Tony menciptakan Ultron, Wanda-Pietro-Vision lahir, Sokovia terangkat ke langit.", characters: [{ id: "ultron", note: "AI Tony yang menyimpulkan manusia harus punah." }, { id: "wanda", note: "Awalnya melawan Avengers karena dendam ke Tony." }, { id: "vision", note: "Lahir dari J.A.R.V.I.S. dan tubuh buatan Ultron." }], terms: [{ term: "Mind Stone", plain: "Infinity Stone kuning di tongkat Loki, sumber kekuatan Wanda, Pietro, dan Vision." }], story: ["Tony dan Bruce memakai Mind Stone membuat Ultron, yang langsung memutuskan memusnahkan manusia. Wanda menunjukkan ketakutan terburuk para Avengers dan membuat Hulk mengamuk.", "Avengers menciptakan Vision dari sisa J.A.R.V.I.S. Pietro mati melindungi Clint, Sokovia yang terangkat dihancurkan di udara, Ultron dimusnahkan Vision."], ending: "Avengers baru terbentuk dipimpin Steve dan Natasha: Wanda, Vision, Sam, Rhodey. Thor pergi mencari Infinity Stones, Hulk hilang ke luar angkasa.", connects: [{ to: "civilwar", label: "Sokovia jadi alasan pengawasan" }, { to: "ragnarok", label: "Hulk di Sakaar" }] },
  { id: "antman1", title: "Ant-Man", year: "2015", kind: "anchor", thread: "avengers", poster: "poster-antman1", hook: "Sudah lu tonton. Scott Lang jadi Ant-Man, Quantum Realm pertama kali disebut.", characters: [{ id: "scott", note: "Mantan maling yang dipilih Hank Pym.", isNew: true }, { id: "hope", note: "Anak Hank yang akhirnya jadi Wasp.", isNew: true }], terms: [{ term: "Pym Particles", plain: "Partikel yang membuat Scott menyusut sekecil semut atau membesar raksasa." }], story: ["Hank Pym merekrut Scott mencuri teknologi Yellowjacket dari muridnya Darren Cross yang mau menjualnya ke Hydra. Scott belajar mengendalikan semut dan menyusut di bawah atom.", "Scott masuk Quantum Realm untuk mengalahkan Cross dan berhasil kembali — sesuatu yang tidak pernah bisa dilakukan istri Hank, Janet, yang hilang di sana."], ending: "Scott jadi Ant-Man resmi dan direkrut Sam untuk Civil War. Hank menemukan kostum Wasp untuk Hope.", connects: [{ to: "civilwar", label: "Scott jadi Giant-Man" }, { to: "antwasp", label: "Misi menyelamatkan Janet" }] },
  { id: "civilwar", title: "Captain America: Civil War", year: "2016", kind: "anchor", thread: "avengers", poster: "poster-civilwar", hook: "Sudah lu tonton. Avengers pecah dua karena Sokovia Accords dan Bucky; Peter Parker diperkenalkan.", characters: [{ id: "steve", note: "Menolak Accords dan melindungi Bucky." }, { id: "tony", note: "Mendukung Accords karena rasa bersalah Sokovia." }, { id: "peter", note: "Remaja Spider-Man direkrut Tony." }, { id: "tchalla", note: "Pangeran Wakanda memburu pembunuh ayahnya.", isNew: true }], terms: [{ term: "Sokovia Accords", plain: "Perjanjian PBB yang membuat Avengers harus izin dulu sebelum beraksi. Steve menolak, Tony setuju." }], story: ["Setelah ledakan di Lagos, PBB memaksa Avengers tanda tangan Accords. Bom di Wina membunuh Raja T'Chaka dan Bucky dituduh; Steve melindunginya, Tony memburunya, tim pecah dan bertarung di bandara.", "Dalangnya Zemo, yang menunjukkan video Bucky membunuh orang tua Tony. Tony menyerang Bucky, Steve melawan Tony dan meninggalkan perisainya. T'Challa memilih tidak membunuh Zemo."], ending: "Avengers bubar: Steve dan kawan-kawan jadi buronan, Tony memegang tim resmi, Bucky membeku sukarela di Wakanda. Perpecahan ini yang membuat mereka kalah di Infinity War.", connects: [{ to: "infinitywar", label: "Tim yang pecah menghadapi Thanos" }, { to: "blackpanther", label: "T'Challa pulang jadi raja" }] },
  { id: "strange1", title: "Doctor Strange", year: "2016–17", kind: "anchor", thread: "doom", poster: "poster-strange1", hook: "Sudah lu tonton. Stephen Strange belajar sihir, memegang Time Stone, dan menipu Dormammu.", characters: [{ id: "strange", note: "Dokter bedah sombong yang tangannya hancur.", isNew: true }], terms: [{ term: "Time Stone", plain: "Infinity Stone hijau di Eye of Agamotto; bisa memutar dan mengulang waktu." }], story: ["Strange kehilangan karier bedahnya dan mencari kesembuhan ke Kamar-Taj, malah belajar sihir dari Ancient One. Kaecilius yang membelot ke dimensi gelap menyerang tiga Sanctum.", "Strange memakai Time Stone menjebak Dormammu dalam lingkaran waktu sampai dia menyerah dan pergi. Ancient One mati, Mordo pergi karena kecewa."], ending: "Strange jadi penjaga Sanctum New York dan pemegang Time Stone. Thor datang bertanya soal Odin di post-credits.", connects: [{ to: "ragnarok", label: "Strange membantu Thor" }, { to: "infinitywar", label: "Thanos mengincar Time Stone" }] },
  { id: "gotg2", title: "Guardians of the Galaxy Vol. 2", year: "2014", kind: "anchor", thread: "bumi", poster: "poster-gotg2", hook: "Sudah lu tonton. Ayah Quill ternyata planet hidup Ego; Yondu mengorbankan diri.", characters: [{ id: "quill", note: "Bertemu ayah kandungnya, Ego." }, { id: "gamora", note: "Berbaikan dengan adiknya Nebula." }, { id: "rocket", note: "Belajar dia tidak harus mendorong semua orang pergi." }], terms: [{ term: "Celestial Ego", plain: "Planet hidup yang menanam benih dirinya di ribuan planet, termasuk Bumi." }], story: ["Ego, ayah Quill, ternyata Celestial yang mau menyerap semua planet tempat benihnya tumbuh, dan dia yang membunuh ibu Quill dengan tumor. Quill melawan ayahnya sendiri.", "Yondu mengorbankan diri menyelamatkan Quill di luar angkasa. Guardians menghancurkan inti Ego; Mantis bergabung dengan tim."], ending: "Quill kehilangan kekuatan Celestial-nya dan dapat ayah sejati di Yondu. Nebula pergi membunuh Thanos sendiri.", connects: [{ to: "infinitywar", label: "Nebula dan Gamora vs Thanos" }, { to: "gotg3", label: "Keluarga ini diuji lagi" }] },
  { id: "homecoming", title: "Spider-Man: Homecoming", year: "2016", kind: "anchor", thread: "avengers", poster: "poster-homecoming", hook: "Sudah lu tonton. Peter belajar jadi pahlawan tanpa kostum canggih; Vulture adalah ayah Liz.", characters: [{ id: "peter", note: "Mau membuktikan diri ke Tony Stark." }, { id: "tony", note: "Mentor yang menyita kostum Peter." }], terms: [{ term: "Damage Control", plain: "Badan pemerintah pembersih sisa pertempuran; di film ini mereka membuat Vulture kehilangan pekerjaan." }], story: ["Peter yang tidak sabar menunggu panggilan Avengers menyelidiki senjata alien ilegal milik Adrian Toomes, mantan kontraktor yang dirugikan Damage Control. Tony menyita kostum canggihnya setelah Peter mengacaukan kapal feri.", "Peter melawan Vulture hanya dengan kostum buatan sendiri dan menyelamatkan nyawanya, padahal Toomes ayah gadis yang dia sukai."], ending: "Tony menawarkan Peter jadi Avengers resmi; Peter menolak dan memilih tetap pahlawan lingkungan. Bibi May tahu dia Spider-Man.", connects: [{ to: "infinitywar", label: "Peter ikut ke luar angkasa" }, { to: "farfromhome", label: "Peter tanpa Tony" }] },
  { id: "ragnarok", title: "Thor: Ragnarok", year: "2017", kind: "anchor", thread: "bumi", poster: "poster-ragnarok", hook: "Sudah lu tonton. Asgard hancur, Hela bebas, Hulk jadi gladiator, Thor kehilangan mata dan palu.", characters: [{ id: "thor", note: "Kehilangan palu, rambut, mata, dan rumahnya." }, { id: "hela", note: "Dewi kematian, kakak Thor yang disembunyikan Odin.", isNew: true }, { id: "loki", note: "Membantu Thor setelah berkhianat beberapa kali." }], terms: [{ term: "Ragnarok", plain: "Kiamat Asgard yang diramalkan; Thor akhirnya membiarkannya terjadi untuk mengalahkan Hela." }], story: ["Odin mati dan Hela, anak pertamanya yang dikurung, bebas dan menghancurkan Mjolnir. Thor terdampar di Sakaar, dipaksa gladiator melawan Hulk, lalu kabur bersama Valkyrie dan Loki.", "Thor menyadari kekuatannya bukan dari palu. Dia membangkitkan Surtur untuk menghancurkan Asgard sekalian dengan Hela, dan menyelamatkan rakyatnya dengan kapal."], ending: "Asgard sekarang adalah rakyatnya di kapal pengungsi menuju Bumi. Di jalan mereka bertemu kapal raksasa Thanos.", connects: [{ to: "infinitywar", label: "Kapal Thanos menyerang" }, { to: "endgame", label: "Thor yang berduka" }] },
  { id: "blackpanther", title: "Black Panther", year: "2016", kind: "anchor", thread: "bumi", poster: "poster-blackpanther", hook: "Sudah lu tonton. T'Challa jadi raja, Killmonger menantang takhta, Wakanda membuka diri.", characters: [{ id: "tchalla", note: "Raja baru yang belajar dari kesalahan ayahnya." }, { id: "killmonger", note: "Sepupu T'Challa yang ditinggalkan di Oakland.", isNew: true }, { id: "shuri", note: "Adik jenius T'Challa." }], terms: [{ term: "Heart-shaped herb", plain: "Tanaman Wakanda yang memberi kekuatan Black Panther; Killmonger membakar sisanya." }], story: ["T'Challa pulang jadi raja setelah ayahnya mati di Civil War. Erik Killmonger, anak pamannya yang dibunuh dan ditinggalkan, datang menantang takhta dan menang, lalu mau mempersenjatai orang kulit hitam di seluruh dunia.", "T'Challa yang selamat kembali, mengalahkan Killmonger, dan memilih membuka Wakanda ke dunia alih-alih bersembunyi."], ending: "Wakanda membuka pusat bantuan di Oakland dan mengungkap diri ke PBB. Bucky sembuh di Wakanda.", connects: [{ to: "infinitywar", label: "Perang di Wakanda" }, { to: "wakanda", label: "Shuri mewarisi mantel" }] },
  { id: "infinitywar", title: "Avengers: Infinity War", year: "2018", kind: "anchor", thread: "semesta", poster: "poster-infinitywar", hook: "Sudah lu tonton. Thanos mengumpulkan enam Infinity Stones dan menghapus separuh kehidupan.", characters: [{ id: "thanos", note: "Titan yang percaya alam semesta harus diseimbangkan dengan genosida.", isNew: true }, { id: "tony", note: "Bertarung di Titan dan kalah." }, { id: "thor", note: "Membuat Stormbreaker dan hampir membunuh Thanos." }], terms: [{ term: "Snap / Blip", plain: "Jentikan Thanos dengan enam Stone yang menghapus separuh makhluk hidup; yang hilang disebut Blip." }], story: ["Thanos mengumpulkan Stone satu per satu: membunuh Loki dan Heimdall, mengorbankan Gamora demi Soul Stone, mengambil Time Stone dari Strange yang melihat satu masa depan menang.", "Di Wakanda, Thor menusuk dada Thanos tapi tidak ke kepala. Thanos menjentik: separuh kehidupan jadi debu, termasuk Peter, Strange, T'Challa, dan Bucky."], ending: "Yang tersisa: Avengers inti, Rocket, Nebula, Carol yang dipanggil pager Fury. Ant-Man terjebak di Quantum Realm.", connects: [{ to: "endgame", label: "Misi membalikkan Snap" }, { to: "captainmarvel", label: "Pager Fury terjawab" }] },
  { id: "antwasp", title: "Ant-Man and the Wasp", year: "2018", kind: "anchor", thread: "avengers", poster: "poster-antwasp", hook: "Sudah lu tonton. Janet diselamatkan dari Quantum Realm; Ghost diperkenalkan; Scott terjebak saat Snap.", characters: [{ id: "scott", note: "Tahanan rumah yang diam-diam membantu Hank dan Hope." }, { id: "hope", note: "Akhirnya jadi Wasp seperti ibunya." }, { id: "ghost", note: "Ava Starr yang badannya tidak stabil." }], terms: [{ term: "Quantum Realm", plain: "Dunia di bawah atom tempat Janet terjebak 30 tahun dan waktu berjalan aneh." }], story: ["Hank dan Hope membangun terowongan kuantum menyelamatkan Janet. Ghost yang badannya terus terurai memburu teknologi mereka untuk menyembuhkan diri, dibantu Bill Foster.", "Janet diselamatkan dan menyembuhkan Ghost dengan energinya. Scott masuk Quantum Realm mengambil partikel penyembuh — tepat saat Hank, Hope, dan Janet jadi debu karena Snap."], ending: "Scott terjebak sendirian di Quantum Realm. Lima tahun kemudian tikus menginjak tombol dan mengeluarkannya: kunci perjalanan waktu Endgame.", connects: [{ to: "endgame", label: "Scott membawa ide time heist" }, { to: "thunderbolts", label: "Ghost kembali" }] },
  { id: "captainmarvel", title: "Captain Marvel", year: "1995", kind: "anchor", thread: "bumi", poster: "poster-captainmarvel", hook: "Sudah lu tonton. Carol Danvers, perang Kree-Skrull, dan asal-usul pager Fury.", characters: [{ id: "carol", note: "Pilot yang dapat kekuatan dari mesin Tesseract." }, { id: "fury", note: "Agen S.H.I.E.L.D. muda yang kehilangan satu mata karena kucing.", isNew: true }], terms: [{ term: "Skrull", plain: "Alien pengubah wujud yang ternyata pengungsi, bukan penjahat perang ini." }], story: ["Carol yang hilang ingatan dan bekerja untuk Kree jatuh ke Bumi tahun 1995 dan bertemu Fury muda. Dia sadar Kree membohonginya dan Skrull hanya pengungsi mencari rumah.", "Carol membuka kekuatan penuhnya, mengusir armada Kree, dan pergi mencarikan Skrull planet. Dia meninggalkan pager khusus ke Fury untuk keadaan darurat."], ending: "Fury menamai inisiatifnya dari callsign Carol: Avengers. Pager itu ditekan Fury saat Snap terjadi.", connects: [{ to: "endgame", label: "Carol menjawab pager" }, { to: "marvels", label: "Carol, Monica, Kamala" }] },
  { id: "endgame", title: "Avengers: Endgame", year: "2018→2023", kind: "anchor", thread: "semesta", poster: "poster-endgame", hook: "Sudah lu tonton. Time heist, Tony dan Natasha mati, Steve pensiun, semua yang hilang kembali.", characters: [{ id: "tony", note: "Mengorbankan diri dengan jentikan terakhir." }, { id: "steve", note: "Kembali ke masa lalu dan hidup bersama Peggy." }, { id: "thor", note: "Berduka, lalu pergi bersama Guardians." }, { id: "natasha", note: "Mengorbankan diri demi Soul Stone." }], terms: [{ term: "Time heist", plain: "Mencuri Infinity Stones dari masa lalu lewat Quantum Realm, lalu mengembalikannya." }], story: ["Lima tahun setelah Snap, Scott keluar dari Quantum Realm dan memberi ide perjalanan waktu. Avengers mencuri Stone dari 2012, 2013, 2014, dan Vormir; Natasha mati di sana, Nebula masa lalu membocorkan rencana ke Thanos masa lalu.", "Hulk menjentik mengembalikan semua yang hilang. Thanos masa lalu menyerang, dan Tony memakai Stone untuk memusnahkan pasukannya dengan mengorbankan nyawanya."], ending: "Steve mengembalikan Stone lalu tinggal di masa lalu bersama Peggy, mewariskan perisai ke Sam. Thor pergi dengan Guardians, Loki kabur membawa Tesseract di cabang waktu lain.", connects: [{ to: "loki", label: "Loki yang kabur ditangkap TVA" }, { to: "falcon", label: "Sam dan perisai Steve" }] },
  { id: "farfromhome", title: "Spider-Man: Far From Home", year: "2024", kind: "anchor", thread: "avengers", poster: "poster-farfromhome", hook: "Sudah lu tonton. Mysterio menipu Peter dan dunia; identitas Peter dibocorkan ke publik.", characters: [{ id: "peter", note: "Berduka atas Tony dan hanya mau liburan." }, { id: "mysterio", note: "Quentin Beck, mantan karyawan Stark yang dendam.", isNew: true }, { id: "fury", note: "Ternyata Skrull Talos menyamar jadi Fury." }], terms: [{ term: "E.D.I.T.H.", plain: "Kacamata warisan Tony yang mengendalikan satelit senjata Stark." }], story: ["Peter liburan ke Eropa dan direkrut Fury palsu melawan Elemental, dibantu pahlawan baru Mysterio. Peter menyerahkan E.D.I.T.H. ke Mysterio karena merasa belum pantas.", "Mysterio ternyata dalang ilusi drone yang mau jadi pahlawan terkenal. Peter mengalahkannya di London dengan mengandalkan spider-sense-nya."], ending: "Video rekayasa Mysterio membocorkan identitas Peter ke seluruh dunia. Itu yang memicu No Way Home.", connects: [{ to: "nowayhome", label: "Dunia tahu Peter Parker" }, { to: "secretinvasion", label: "Fury asli di luar angkasa" }] },
  { id: "whatif", title: "What If...? S1–S3", year: "di luar waktu", kind: "missed", thread: "semesta", poster: "poster-whatif", hook: "Serial animasi cabang timeline: Peggy jadi Captain Carter, T'Challa jadi Star-Lord, Ultron menang.", characters: [{ id: "watcher", note: "Pengamat multiverse yang akhirnya ikut campur.", isNew: true }, { id: "peggy", note: "Captain Carter di cabang timeline-nya." }, { id: "strange", note: "Varian Strange yang menghancurkan semestanya sendiri." }], terms: [{ term: "Branch timeline", plain: "Cabang waktu yang menyimpang dari Sacred Timeline; serial ini mengintip cabang-cabang itu." }], story: ["Tiap episode mengubah satu kejadian: Peggy menerima serum, T'Challa diculik Ravagers, Hank membunuh Avengers, Strange kehilangan Christine dan menghancurkan semestanya, zombie menyebar, Killmonger menyelamatkan Tony.", "Puncaknya Ultron yang menang dan merebut Stone menyadari multiverse dan menyerang Watcher. Watcher mengumpulkan Guardians of the Multiverse dari cabang-cabang itu untuk menghentikannya."], ending: "Musim berikutnya memperkenalkan Kahhori dan menutup kisah Captain Carter. Intinya: cabang timeline itu nyata, banyak, dan bisa berbahaya — fondasi logika Loki dan Doomsday.", connects: [{ to: "loki", label: "Aturan cabang timeline" }, { to: "zombies", label: "Cabang zombie dilanjutkan" }] },
  { id: "moonknight", title: "Moon Knight", year: "2025", kind: "missed", thread: "bumi", poster: "poster-moonknight", hook: "Marc Spector dan Steven Grant, dua kepribadian satu badan, jadi avatar dewa bulan Khonshu.", characters: [{ id: "marc", note: "Tentara bayaran dengan gangguan identitas disosiatif.", isNew: true }], terms: [{ term: "Avatar dewa", plain: "Manusia yang dipilih dewa Mesir jadi wakilnya di Bumi dengan kekuatan dewa itu." }], story: ["Steven Grant, pegawai museum pemalu, sadar badannya dipakai Marc Spector, avatar Khonshu yang memburu penjahat. Kultus Arthur Harrow mau membangkitkan dewi Ammit yang menghakimi manusia sebelum berbuat jahat.", "Marc dan Steven berdamai dengan trauma masa kecil mereka, membebaskan Khonshu, dan mengalahkan Harrow. Marc memilih hidup bersama Steven."], ending: "Post-credits: kepribadian ketiga yang lebih brutal, Jake Lockley, masih bekerja untuk Khonshu dan membunuh Harrow. Moon Knight belum kembali sampai sekarang.", connects: [{ to: "doomsday", label: "Dewa-dewa Mesir di peta besar" }] },
  { id: "shehulk", title: "She-Hulk: Attorney at Law", year: "2025", kind: "missed", thread: "avengers", poster: "poster-shehulk", hook: "Sepupu Bruce jadi Hulk hijau dan pengacara superhero; Daredevil mampir.", characters: [{ id: "jen", note: "Pengacara yang tidak mau jadi superhero tapi terpaksa terkenal.", isNew: true }, { id: "banner", note: "Melatih Jen mengendalikan Hulk-nya." }, { id: "matt", note: "Matt Murdock tampil sebagai pengacara dan Daredevil." }], terms: [{ term: "Dinding keempat", plain: "Jen sadar dia di dalam serial dan bicara langsung ke penonton, bahkan mengubah ending-nya." }], story: ["Jen Walters terkena darah Bruce dan jadi She-Hulk yang tetap sadar penuh. Dia jadi pengacara divisi hukum superhero, menangani klien seperti Abomination dan Wong, sambil diburu kelompok Intelligencia yang menginginkan darahnya.", "Jen menembus dinding keempat dan memaksa penulis serial mengubah ending jadi lebih masuk akal baginya."], ending: "Jen menerima hidup gandanya sebagai pengacara dan pahlawan. Matt Murdock resmi masuk MCU sebelum serial solonya.", connects: [{ to: "bornagain", label: "Matt dan Kingpin di New York" }, { to: "brandnewday", label: "Hulk Banner retak" }] },
  { id: "groot", title: "I Am Groot S1–S2", year: "2014", kind: "missed", thread: "bumi", poster: "poster-groot", hook: "Serial pendek Baby Groot: petualangan kecil di kapal Guardians, ringan dan lucu.", characters: [{ id: "groot", note: "Bayi pohon yang hanya bisa bilang namanya sendiri." }], terms: [{ term: "I am Groot", plain: "Satu-satunya kalimat Groot; artinya tergantung nada, dan Rocket yang paling paham." }], story: ["Sepuluh episode pendek: Groot belajar jalan, menari, berteman dengan makhluk kecil, dan mengacaukan kapal. Watcher bahkan muncul di satu episode.", "Tidak ada plot besar; ini jeda ringan di antara film Guardians."], ending: "Groot tumbuh jadi remaja lalu dewasa di film-film Guardians berikutnya.", connects: [{ to: "gotg3", label: "Groot dewasa jadi Guardian" }] },
  { id: "werewolf", title: "Werewolf by Night", year: "~2025", kind: "missed", thread: "bumi", poster: "poster-werewolf", hook: "Spesial horor hitam-putih: pemburu monster berebut Bloodstone; Jack Russell adalah manusia serigala.", characters: [{ id: "jack", note: "Pemburu monster yang diam-diam manusia serigala.", isNew: true }], terms: [{ term: "Bloodstone", plain: "Batu pusaka keluarga pemburu monster yang bisa membunuh monster dan mengendalikan manusia serigala." }], story: ["Setelah Ulysses Bloodstone mati, para pemburu monster berkumpul berebut Bloodstone dengan memburu monster di labirin. Jack Russell ikut demi menyelamatkan temannya, monster rawa Ted alias Man-Thing.", "Jack berubah jadi manusia serigala, membantai pemburu lain, dan Elsa Bloodstone membiarkannya pergi bersama Ted."], ending: "Elsa mewarisi Bloodstone dan jadi pemburu monster dengan caranya sendiri. Dunia monster MCU resmi ada.", connects: [{ to: "doomsday", label: "Sisi horor MCU" }] },
  { id: "holiday", title: "The Guardians of the Galaxy Holiday Special", year: "Des 2025", kind: "missed", thread: "bumi", poster: "poster-holiday", hook: "Mantis dan Drax menculik Kevin Bacon sebagai hadiah Natal untuk Quill.", characters: [{ id: "quill", note: "Masih berduka atas Gamora." }, { id: "rocket", note: "Mendapat lengan Bucky sebagai hadiah Natal." }], terms: [{ term: "Knowhere", plain: "Markas Guardians, kepala Celestial mati yang dijadikan kota." }], story: ["Mantis yang ternyata saudari tiri Quill mau menghiburnya saat Natal dengan menculik pahlawan masa kecilnya, aktor Kevin Bacon, dari Bumi.", "Kevin Bacon akhirnya mau tampil sukarela dan menghibur semua orang di Knowhere. Quill tahu Mantis saudarinya."], ending: "Keluarga Guardians makin utuh sebelum perpisahan mereka di Vol. 3.", connects: [{ to: "gotg3", label: "Perpisahan Guardians" }] },
  { id: "secretinvasion", title: "Secret Invasion", year: "2026", kind: "missed", thread: "bumi", poster: "poster-secretinvasion", hook: "Skrull menyusup jadi pejabat dunia; Fury tua dan lelah harus membongkarnya tanpa Avengers.", characters: [{ id: "fury", note: "Baru turun dari stasiun luar angkasa S.A.B.E.R." }, { id: "gravik", note: "Pemimpin Skrull pemberontak yang dendam ke Fury.", isNew: true }], terms: [{ term: "Super Skrull", plain: "Skrull yang diberi DNA banyak pahlawan sekaligus, termasuk Captain Marvel." }], story: ["Skrull yang dijanjikan Fury planet baru selama 30 tahun memberontak dipimpin Gravik, menyusup jadi pejabat dan memicu perang antarnegara. Maria Hill dan Talos mati.", "G'iah, anak Talos, menyusup dan mengambil serum Super Skrull, membunuh Gravik. Presiden AS malah menyatakan Skrull musuh negara dan memburu mereka."], ending: "Fury kembali ke luar angkasa bersama istrinya yang Skrull. G'iah jadi Skrull terkuat di Bumi. Dampak politiknya menggantung.", connects: [{ to: "marvels", label: "Fury di S.A.B.E.R." }, { to: "bnw", label: "Politik dunia yang paranoid" }] },
  { id: "echo", title: "Echo", year: "~2025", kind: "missed", thread: "avengers", poster: "poster-echo", hook: "Maya Lopez pulang ke kampung Choctaw dan melawan Kingpin, ayah angkatnya.", characters: [{ id: "maya", note: "Pembunuh tuli mantan anak buah Kingpin.", isNew: true }, { id: "kingpin", note: "Masih hidup setelah ditembak Maya di Hawkeye." }], terms: [{ term: "Echo leluhur", plain: "Maya bisa memanggil kekuatan dan ingatan leluhur perempuannya." }], story: ["Maya yang menembak Kingpin di Hawkeye kabur ke Oklahoma dan berniat merebut kerajaan kriminalnya. Kingpin ternyata hidup dan datang menawarinya kembali.", "Maya terhubung dengan leluhur Choctaw-nya, mendapat kekuatan, dan menyembuhkan trauma Kingpin sebentar dengan ingatan masa kecilnya alih-alih membunuhnya."], ending: "Maya menetap melindungi kampungnya. Post-credits Kingpin melihat berita pemilihan wali kota New York — itu awal Born Again.", connects: [{ to: "hawkeye", label: "Maya menembak Kingpin" }, { to: "bornagain", label: "Kingpin jadi wali kota" }] },
  { id: "yfnspidey", title: "Your Friendly Neighborhood Spider-Man", year: "kanon terpisah", kind: "missed", thread: "semesta", poster: "poster-yfnspidey", hook: "Serial animasi semesta lain: Peter muda dimentori Norman Osborn, bukan Tony Stark.", characters: [{ id: "peter", note: "Peter Parker versi semesta cabang ini." }], terms: [{ term: "Semesta cabang", plain: "Cerita ini bukan Earth-616; mentor dan kejadian awal Peter berbeda." }], story: ["Peter digigit laba-laba yang jatuh dari portal Doctor Strange dan jadi Spider-Man. Norman Osborn merekrut dan membimbingnya, sementara sahabatnya Nico dan Harry Osborn terseret dunia pahlawan.", "Peter belajar jadi pahlawan lingkungan sambil menghadapi penjahat jalanan dan rahasia Oscorp."], ending: "Musim kedua dijadwalkan 2026 (setelah Doomsday, jadi di luar cakupan peta ini). Node ini branch animasi, bukan timeline utama.", connects: [{ to: "whatif", label: "Sama-sama cabang animasi" }] },
  { id: "bornagain", title: "Daredevil: Born Again S1–S2", year: "~2026–2027", kind: "missed", thread: "avengers", poster: "poster-bornagain", hook: "Kingpin jadi wali kota New York dan memburu para vigilante; Matt kembali jadi Daredevil.", characters: [{ id: "matt", note: "Pengacara buta yang berhenti jadi Daredevil setelah sahabatnya mati.", isNew: true }, { id: "kingpin", note: "Wali kota yang mau membersihkan New York dari pahlawan bertopeng." }, { id: "punisher", note: "Frank Castle kembali membantu dengan caranya." }], terms: [{ term: "Anti-vigilante task force", plain: "Pasukan polisi khusus bentukan Kingpin untuk memburu pahlawan bertopeng." }], story: ["Foggy Nelson dibunuh Bullseye dan Matt pensiun jadi Daredevil. Kingpin terpilih jadi wali kota, membentuk pasukan anti-vigilante, dan memenjarakan Punisher. Matt terpaksa memakai topeng lagi.", "Musim kedua melanjutkan perang Matt melawan rezim Kingpin di New York yang makin otoriter, dengan Jessica Jones kembali membantu."], ending: "New York jalanan jadi medan perang Kingpin vs para vigilante — latar yang sama dengan Brand New Day dan Punisher.", connects: [{ to: "echo", label: "Kingpin menuju balai kota" }, { to: "brandnewday", label: "Spider-Man dan Punisher di kota yang sama" }, { to: "punisherkill", label: "Frank Castle lepas" }] },
  { id: "ironheart", title: "Ironheart", year: "~2026", kind: "missed", thread: "avengers", poster: "poster-ironheart", hook: "Riri Williams membuat armor sendiri, berurusan dengan geng teknologi dan Mephisto.", characters: [{ id: "riri", note: "Jenius muda yang membuat armor seperti Iron Man.", isNew: true }], terms: [{ term: "Mephisto", plain: "Iblis Marvel yang menawarkan kesepakatan jiwa; akhirnya muncul resmi di sini." }], story: ["Riri yang dikeluarkan dari MIT karena menjual tugas bergabung dengan geng Parker Robbins, The Hood, yang jubahnya berasal dari kekuatan gelap. Dia membangun AI dari ingatan sahabatnya yang mati, Natalie.", "Parker ternyata terikat kesepakatan dengan Mephisto. Riri mengalahkannya, lalu Mephisto menawarkan menghidupkan Natalie — dan Riri menerima, dengan harga yang belum ditagih."], ending: "Riri punya armor baru dan utang ke iblis. Mephisto resmi masuk MCU dan bisa menagih kapan saja.", connects: [{ to: "wakanda", label: "Riri pertama muncul di Wakanda Forever" }, { to: "doomsday", label: "Kesepakatan gelap di latar" }] },
  { id: "eyeswakanda", title: "Eyes of Wakanda", year: "berbagai era", kind: "missed", thread: "bumi", poster: "poster-eyeswakanda", hook: "Animasi antologi: mata-mata Wakanda sepanjang sejarah mengambil kembali vibranium yang dicuri.", characters: [{ id: "tchalla", note: "Wakanda yang selama ini sembunyi dari dunia." }], terms: [{ term: "Hatut Zeraze", plain: "Mata-mata Wakanda yang bertugas menjaga rahasia vibranium dari dunia luar." }], story: ["Empat episode di era berbeda: prajurit Wakanda memburu pencuri vibranium di zaman kuno, mata-mata di Troya, di Tiongkok abad ke-15, dan di Ethiopia 1896 yang keputusannya mengubah sejarah.", "Episode terakhir menunjukkan masa depan Wakanda yang hancur karena vibranium jatuh ke tangan yang salah, dan misi mereka mencegahnya."], ending: "Wakanda ternyata mengawasi dunia diam-diam selama ribuan tahun sebelum membuka diri di Black Panther.", connects: [{ to: "blackpanther", label: "Wakanda membuka diri" }, { to: "wakanda", label: "Wakanda masa kini" }] },
  { id: "zombies", title: "Marvel Zombies", year: "branch 2018", kind: "missed", thread: "semesta", poster: "poster-zombies", hook: "Cabang zombie What If: Kamala, Kate, dan Riri bertahan melawan Wanda zombie ratu kematian.", characters: [{ id: "kamala", note: "Penyintas muda yang memegang harapan terakhir." }, { id: "wanda", note: "Scarlet Witch zombie yang menguasai para zombie." }], terms: [{ term: "Cabang zombie", plain: "Semesta lain tempat virus kuantum mengubah pahlawan jadi zombie." }], story: ["Virus dari Quantum Realm menyebar; Avengers berubah jadi zombie. Kamala, Kate Bishop, dan Riri Williams bertahan dan mencari cara mengirim sinyal ke luar angkasa minta bantuan Nova Corps.", "Wanda zombie yang jadi Queen of the Dead memburu kekuatan Infinity Stones yang dipegang Hulk zombie. Kamala akhirnya menerima tawaran Wanda yang ternyata jebakan kenyataan palsu."], ending: "Kamala terjebak dalam ilusi dunia normal buatan Wanda. Ini cabang gelap, bukan timeline utama.", connects: [{ to: "whatif", label: "Asal cabang zombie" }] },
  { id: "wonderman", title: "Wonder Man", year: "~2027", kind: "missed", thread: "avengers", poster: "poster-wonderman", hook: "Simon Williams, aktor dengan kekuatan ionik, dan Trevor Slattery memburu peran Wonder Man.", characters: [{ id: "simon", note: "Aktor yang menyembunyikan kekuatan supernya.", isNew: true }], terms: [{ term: "Klausul Doorman", plain: "Aturan Hollywood yang melarang manusia berkekuatan super jadi aktor setelah insiden Doorman." }], story: ["Simon Williams yang gagal audisi terus bertemu Trevor Slattery, aktor Mandarin palsu dari Iron Man 3, dan mereka berdua memburu peran utama film remake Wonder Man. Simon menyembunyikan kekuatan ioniknya karena klausul Doorman melarang superhero berakting.", "Persahabatan mereka diuji saat rahasia Simon dan masa lalu Trevor terbongkar, dan Damage Control mengawasi mereka."], ending: "Simon jadi Wonder Man di layar dan di dunia nyata. Trevor, mantan Mandarin palsu, akhirnya dapat peran yang dia impikan.", connects: [{ to: "ironman3", label: "Trevor si Mandarin palsu" }, { to: "shangchi", label: "Mandarin asli Wenwu" }] },
  { id: "punisherkill", title: "The Punisher: One Last Kill", year: "~2027", kind: "missed", thread: "avengers", poster: "poster-punisherkill", hook: "Spesial Frank Castle: satu misi terakhir melawan keluarga kriminal yang memburu kepalanya.", characters: [{ id: "punisher", note: "Frank Castle yang mencoba berhenti membunuh." }], terms: [{ term: "One last kill", plain: "Misi terakhir yang selalu menarik Frank kembali ke perang pribadinya." }], story: ["Frank mencoba hidup tenang setelah Born Again, tapi keluarga kriminal yang dia hancurkan menaruh harga di kepalanya dan memburu orang-orang terdekatnya.", "Frank kembali memakai tengkoraknya dan menyelesaikan perang itu dengan caranya yang brutal."], ending: "Frank tetap Punisher — dan setelah ini dia tampil membantu Spider-Man di Brand New Day.", connects: [{ to: "bornagain", label: "Frank lepas dari Kingpin" }, { to: "brandnewday", label: "Punisher dan Spider-Man" }] },
  { id: "raimi", title: "Spider-Man Trilogy (Raimi)", year: "semesta Tobey", kind: "anchor", thread: "semesta", poster: "poster-raimi", hook: "Sudah lu tonton trilogi Tobey Maguire. Semesta Spider-Man pertama yang menyentuh MCU di No Way Home.", characters: [{ id: "peter", note: "Peter Parker versi Tobey Maguire." }], terms: [{ term: "Semesta Raimi", plain: "Dunia Spider-Man Tobey: Green Goblin, Doc Ock, Venom, dan Sandman." }], story: ["Peter digigit laba-laba, kehilangan Paman Ben, melawan Green Goblin ayah sahabatnya, lalu Doc Ock, lalu Venom dan Sandman sambil hubungannya dengan MJ dan Harry naik turun.", "Harry mati menebus kesalahannya, Peter dan MJ berdamai. Bertahun-tahun kemudian Peter versi ini ditarik ke MCU di No Way Home sebagai yang paling dewasa di antara tiga Spider-Man."], ending: "Branch Spider-Man Tobey menyentuh garis utama di No Way Home, sama seperti Andrew Garfield.", connects: [{ to: "nowayhome", label: "Tiga Spider-Man bertemu" }] },
  { id: "xmen97", title: "X-Men '97 S1–S2", year: "kanon terpisah · 1997", kind: "missed", thread: "semesta", poster: "poster-xmen97", hook: "Animasi kelanjutan X-Men 90-an: Xavier dianggap mati, Magneto memimpin, Genosha dibantai.", characters: [{ id: "xavier", note: "Dianggap mati, ternyata dibawa Shi'ar untuk disembuhkan." }, { id: "magneto", note: "Mewarisi sekolah Xavier dan mencoba jalan damai." }], terms: [{ term: "Genosha", plain: "Negara mutan yang dibantai Sentinel raksasa dalam serangan yang mengubah segalanya." }], story: ["X-Men melanjutkan tanpa Xavier di bawah Magneto yang berjanji damai. Serangan Sentinel ke Genosha membunuh ribuan mutan termasuk Gambit, dan dalangnya Bastion yang memburu mutan dengan teknologi masa depan.", "X-Men melawan Bastion dan terlempar ke berbagai era waktu. Musim kedua melanjutkan perang mereka melawan Apocalypse."], ending: "Ini semesta animasi Fox, terpisah dari MCU — branch, bukan garis utama.", connects: [{ to: "xmen2000", label: "Keluarga X-Men yang sama, versi lain" }] },
);

// Urutan KRONOLOGIS kejadian in-universe (bukan urutan rilis), mengikuti
// acuan https://roadtodoomsday.com/timeline (field urutan timeline-nya):
// Captain America: The First Avenger (1943–45) paling awal, Captain Marvel
// (1995), Iron Man (~2010), dst; Black Widow di antara Civil War dan Black
// Panther (2016); Eternals sesudah Falcon (2023); Loki/What If di luar waktu
// ditempel sesudah Endgame. Branch semesta lain tidak hidup di kalender
// garis utama, jadi ditempatkan di titik sambungnya: blok Fox sebelum
// Deadpool & Wolverine, Raimi sebelum No Way Home, Fantastic Four sesudah
// Eyes of Wakanda/Thunderbolts*. Pengecualian dari pengelompokan acuan,
// dicatat di DATA-PLAN: I Am Groot (2014, di antara Guardians 1–2) dan
// branch animasi/alternatif ditempatkan di era asal cabangnya.
// === Serial Marvel Television (2026-12-17): Peggy Carter, Punisher, dll ===
// Netflix (Defenders Saga) resmi kanon MCU di timeline Disney+ sejak 2024;
// Agent Carter kanon; Agents of S.H.I.E.L.D. kanon dengan catatan;
// Inhumans/Runaways/Cloak & Dagger kanon longgar; Helstrom bukan MCU.
Object.assign(CHARACTERS, {
  jarvis: { id: "jarvis", name: "Edwin Jarvis", actor: "James D'Arcy", img: "char-jarvis", who: "Kepala pelayan Howard Stark yang membantu Peggy. Namanya dipakai Tony untuk AI J.A.R.V.I.S." },
  coulson: { id: "coulson", name: "Phil Coulson", actor: "Clark Gregg", img: "char-coulson", who: "Agen S.H.I.E.L.D. yang mati ditusuk Loki di Avengers, lalu dihidupkan lagi diam-diam dan memimpin timnya sendiri." },
  daisy: { id: "daisy", name: "Daisy Johnson / Quake", actor: "Chloe Bennet", img: "char-daisy", who: "Hacker yang ternyata Inhuman: bisa membuat gelombang gempa dari tangannya." },
  jessica: { id: "jessica", name: "Jessica Jones", actor: "Krysten Ritter", img: "char-jessica", who: "Detektif swasta berkekuatan super yang trauma dikendalikan Kilgrave. Sinis, suka minum, tapi selalu menolong yang lemah." },
  killgrave: { id: "killgrave", name: "Kilgrave", actor: "David Tennant", img: "char-killgrave", who: "Pria yang perintah suaranya wajib dituruti siapa pun yang mendengar. Penjahat paling mengerikan di serial jalanan." },
  luke: { id: "luke", name: "Luke Cage", actor: "Mike Colter", img: "char-luke", who: "Kulitnya antipeluru dan tenaganya super. Pahlawan Harlem yang tidak mau jadi pahlawan." },
  danny: { id: "danny", name: "Danny Rand / Iron Fist", actor: "Finn Jones", img: "char-danny", who: "Miliarder yang belajar bela diri mistis di kota tersembunyi K'un-Lun; tinjunya bisa menyala jadi Iron Fist." },
  blackbolt: { id: "blackbolt", name: "Black Bolt", actor: "Anson Mount", img: "char-blackbolt", who: "Raja Inhuman yang suaranya bisa menghancurkan kota, jadi dia hampir tidak pernah bicara." },
  medusa: { id: "medusa", name: "Medusa", actor: "Serinda Swan", img: "char-medusa", who: "Ratu Inhuman berambut hidup yang bisa bergerak seperti tangan raksasa." },
  nico: { id: "nico", name: "Nico Minoru", actor: "Lyrica Okano", img: "char-nico", who: "Remaja penyihir pemegang tongkat Staff of One, pemimpin tidak resmi para Runaways." },
  tyrone: { id: "tyrone", name: "Tyrone Johnson / Cloak", actor: "Aubrey Joseph", img: "char-tyrone", who: "Remaja yang bisa teleportasi lewat kegelapan dan menyerap orang ke dalam jubah bayangannya." },
  tandy: { id: "tandy", name: "Tandy Bowen / Dagger", actor: "Olivia Holt", img: "char-tandy", who: "Remaja yang bisa membuat belati cahaya dari tangannya; pasangannya Tyrone." },
  daimon: { id: "daimon", name: "Daimon Helstrom", actor: "Tom Austen", img: "char-daimon", who: "Profesor etika yang diam-diam memburu iblis; anak pembunuh berantai berkekuatan gelap." },
  ana: { id: "ana", name: "Ana Helstrom", actor: "Sydney Lemmon", img: "char-ana", who: "Adik Daimon, pemilik galeri yang memakai kekuatan gelapnya untuk membunuh orang jahat." },
});

NODES.push(
  { id: "agentcarter", title: "Agent Carter S1–S2", year: "1946–47", kind: "missed", thread: "avengers", poster: "poster-agentcarter", hook: "Peggy Carter sesudah Steve hilang: diremehkan kantornya, diam-diam menyelamatkan dunia bareng Jarvis.", characters: [{ id: "peggy", note: "Agen SSR yang dianggap cuma sekretaris, padahal yang paling kompeten di kantor.", isNew: true }, { id: "jarvis", note: "Pelayan Howard Stark yang jadi partner lapangan Peggy.", isNew: true }], terms: [{ term: "SSR", plain: "Strategic Scientific Reserve, cikal bakal S.H.I.E.L.D. tempat Peggy bekerja sesudah perang." }, { term: "Zero Matter", plain: "Zat hitam dari dimensi lain di musim kedua yang bisa menyerap apa pun yang disentuhnya." }], story: ["Setahun sesudah Steve Rogers hilang, Peggy bekerja di SSR New York tapi cuma diberi tugas remeh. Howard Stark dituduh menjual senjata ke musuh dan meminta Peggy membersihkan namanya diam-diam, dibantu pelayannya Edwin Jarvis. Ternyata organisasi Leviathan mencuri senjata-senjata Stark, termasuk gas yang membuat orang saling membunuh.", "Musim kedua Peggy pindah ke Los Angeles menyelidiki Zero Matter, zat gelap yang merasuki aktris Whitney Frost dan memberinya kekuatan menyerap orang. Peggy dan timnya menutup retakan dimensinya sebelum menelan kota."], ending: "Peggy akhirnya diakui sebagai agen sejati dan kelak ikut mendirikan S.H.I.E.L.D. bersama Howard Stark. Jarvis yang ini asal nama J.A.R.V.I.S.-nya Tony, dan Peggy yang sama yang Steve temui lagi di akhir Endgame.", connects: [{ to: "cap1", label: "Sesudah Steve membeku" }, { to: "agentsofshield", label: "S.H.I.E.L.D. yang dia dirikan" }] },
  { id: "agentsofshield", title: "Agents of S.H.I.E.L.D. S1–S7", year: "2013–2020", kind: "missed", thread: "avengers", poster: "poster-agentsofshield", hook: "Coulson ternyata hidup. Tim kecilnya melawan Hydra, Inhuman, robot, sampai perjalanan waktu.", characters: [{ id: "coulson", note: "Dihidupkan lagi sesudah mati di Avengers, memimpin tim agen keliling dunia.", isNew: true }, { id: "daisy", note: "Hacker Skye yang ternyata Inhuman bernama Daisy Johnson.", isNew: true }], terms: [{ term: "Inhuman", plain: "Manusia keturunan eksperimen alien Kree; gennya bangun kena kabut Terrigen dan memberi kekuatan." }, { term: "Kenapa titiknya di 2013", plain: "Serial ini rentangnya 2013 sampai 2020 dan musim-musimnya menempel ke film-film di antaranya. Di peta titiknya di awal kejadiannya sesudah Avengers; perjalanan waktunya di musim terakhir dijelaskan di panel ini." }], story: ["Coulson yang mati di Avengers ternyata dihidupkan S.H.I.E.L.D. dengan proyek rahasia dan memimpin tim kecil. Musim pertama mereka memburu sisa teknologi alien, lalu ketahuan Hydra menyusup di S.H.I.E.L.D. persis seperti di Winter Soldier. Sesudah itu timnya jadi buronan, melawan Inhuman, robot LMD yang menggantikan orang, dan kerangka dunia virtual Framework.", "Musim-musim akhir makin liar: timnya terlempar ke masa depan Bumi yang hancur, mencegahnya, lalu musim terakhir mereka berkeliling waktu dari 1931 menjaga timeline dari robot Chronicom. Coulson yang asli mati karena luka lamanya dan digantikan versi robot LMD yang membawa ingatannya."], ending: "Timnya bubar jalan masing-masing: Daisy menjelajah luar angkasa, Fitz-Simmons pensiun berkeluarga, Mack jadi direktur S.H.I.E.L.D. Catatan jujur: musim awalnya menempel rapi ke film, musim akhir mengabaikan Snap, jadi statusnya kanon dengan catatan — tidak ada di timeline resmi Disney+, tapi dibuat untuk nyambung ke MCU.", connects: [{ to: "cap2", label: "Hydra menyusup S.H.I.E.L.D." }, { to: "inhumans", label: "Inhuman yang sama" }, { to: "agentcarter", label: "Akar S.H.I.E.L.D." }] },
  { id: "daredevil", title: "Daredevil S1–S3 (Netflix)", year: "~2015–2017", kind: "missed", thread: "avengers", poster: "poster-daredevil", hook: "Pengacara buta Matt Murdock jadi Daredevil di Hell's Kitchen. Di sini Kingpin dan Punisher lahir.", characters: [{ id: "matt", note: "Buta sejak kecil, indra lainnya super tajam. Siang pengacara, malam Daredevil.", isNew: true }, { id: "kingpin", note: "Wilson Fisk, bos kriminal yang mau menguasai Hell's Kitchen.", isNew: true }, { id: "punisher", note: "Frank Castle muncul di musim kedua memburu geng yang membunuh keluarganya." }], terms: [{ term: "Hell's Kitchen", plain: "Kawasan New York tempat Matt tinggal; rusak parah sesudah serangan Chitauri di Avengers, jadi rebutan kriminal." }, { term: "The Hand", plain: "Organisasi ninja kuno musuh Iron Fist, yang juga memburu Matt dan Elektra." }], story: ["Musim pertama: Matt melawan Wilson Fisk yang menguasai Hell's Kitchen lewat suap dan pembunuhan; Fisk akhirnya dipenjara. Musim kedua: Frank Castle si Punisher membantai geng-geng kota dan berdebat dengan Matt soal membunuh, sementara Elektra, mantan pacar Matt, kembali membawa perang melawan ninja The Hand.", "Di The Defenders Matt dianggap mati tertimbun gedung. Musim ketiga dia pulih di gereja, Fisk bebas dan mengendalikan FBI serta memakai Bullseye menyamar jadi Daredevil untuk merusak namanya. Matt mengalahkan Fisk dan memaksanya kembali ke penjara dengan ancaman membongkar istrinya."], ending: "Matt berdamai dengan identitasnya dan kembali jadi Daredevil. Fisk dipenjara tapi tidak kapok — dia yang lu temui lagi di Hawkeye, Echo, dan jadi wali kota di Born Again. Serial ini resmi kanon MCU di timeline Disney+.", connects: [{ to: "defenders", label: "Matt bergabung Defenders" }, { to: "punisher", label: "Frank Castle lanjut sendiri" }, { to: "bornagain", label: "Matt vs Wali Kota Fisk" }] },
  { id: "jessicajones", title: "Jessica Jones S1–S3 (Netflix)", year: "~2015–2017", kind: "missed", thread: "avengers", poster: "poster-jessicajones", hook: "Detektif super kuat melawan Kilgrave, pria yang perintahnya tidak bisa ditolak siapa pun.", characters: [{ id: "jessica", note: "Detektif swasta berkekuatan super, trauma dan sinis, tapi tidak bisa diam lihat orang disakiti.", isNew: true }, { id: "killgrave", note: "Mengendalikan orang hanya dengan suara. Dulu mengendalikan Jessica berbulan-bulan.", isNew: true }, { id: "luke", note: "Luke Cage muncul di sini sebelum serialnya sendiri." }], terms: [{ term: "Alias Investigations", plain: "Kantor detektif swasta Jessica di Hell's Kitchen." }], story: ["Jessica dulu dikendalikan Kilgrave sampai disuruh membunuh orang. Saat Kilgrave kembali dan mulai mengendalikan orang-orang di sekitarnya lagi, Jessica terpaksa memburunya sambil melindungi korban-korbannya. Kilgrave mau kekuatannya ditingkatkan supaya bisa mengendalikan Jessica lagi.", "Jessica akhirnya membunuh Kilgrave dengan mematahkan lehernya di depan polisi, satu-satunya cara menghentikannya. Musim berikutnya dia menyelidiki asal kekuatannya — ternyata ibunya masih hidup dan jadi pembunuh berkekuatan sama — dan melawan pembunuh berantai yang membenci orang berkekuatan."], ending: "Jessica tetap detektif jalanan New York dan kembali membantu Matt di Born Again. Kilgrave mati, tapi trauma kendalinya yang membentuk Jessica sampai sekarang.", connects: [{ to: "lukecage", label: "Luke Cage lanjut di Harlem" }, { to: "defenders", label: "Jessica ikut Defenders" }, { to: "bornagain", label: "Jessica kembali membantu Matt" }] },
  { id: "lukecage", title: "Luke Cage S1–S2 (Netflix)", year: "~2015–2016", kind: "missed", thread: "avengers", poster: "poster-lukecage", hook: "Pria antipeluru jadi pahlawan Harlem, lalu hampir jadi raja kriminalnya.", characters: [{ id: "luke", note: "Eksperimen penjara membuat kulitnya antipeluru. Maunya hidup tenang, Harlem tidak mengizinkan.", isNew: true }], terms: [{ term: "Harlem's Paradise", plain: "Klub malam pusat kekuasaan kriminal Harlem, diperebutkan Cottonmouth, Mariah, dan Bushmaster." }], story: ["Luke yang kabur dari penjara dan hidup sembunyi di Harlem terpaksa melawan Cottonmouth dan sepupunya Mariah Stokes yang menguasai Harlem lewat kriminal dan politik. Peluru khusus akhirnya bisa melukainya, tapi dia tetap menang dan namanya dibersihkan.", "Musim kedua Bushmaster dari Jamaika datang membalas dendam ke keluarga Stokes dan merebut Harlem. Mariah mati, dan Luke mengambil alih Harlem's Paradise dengan niat menjaga Harlem dari dalam — keputusan yang membuatnya terlihat makin seperti bos kriminal berikutnya."], ending: "Luke duduk di takhta kriminal Harlem demi mengendalikan kejahatan, akhir yang menggantung karena serialnya dibatalkan. Dia resmi kanon dan dijadwalkan kembali di Born Again.", connects: [{ to: "jessicajones", label: "Luke pertama muncul di sini" }, { to: "defenders", label: "Luke ikut Defenders" }, { to: "ironfist", label: "Sahabat Danny Rand" }] },
  { id: "ironfist", title: "Iron Fist S1–S2 (Netflix)", year: "~2016", kind: "missed", thread: "avengers", poster: "poster-ironfist", hook: "Danny Rand pulang dari kota mistis K'un-Lun membawa tinju menyala dan musuh The Hand.", characters: [{ id: "danny", note: "Hilang 15 tahun, pulang mengklaim perusahaan keluarganya sambil memburu The Hand.", isNew: true }], terms: [{ term: "K'un-Lun", plain: "Kota mistis tersembunyi tempat Danny dilatih bela diri dan mengalahkan naga untuk jadi Iron Fist." }, { term: "Iron Fist", plain: "Gelar penjaga K'un-Lun; chi-nya bisa dipusatkan ke tinju yang menyala dan menghancurkan apa pun." }], story: ["Danny yang dianggap mati dalam kecelakaan pesawat pulang ke New York, tapi keluarga Meachum yang menguasai perusahaan ayahnya menolaknya. Dia menemukan The Hand menyusup di perusahaannya dan berperang melawan mereka dibantu Colleen Wing, guru bela diri yang ternyata juga dilatih The Hand.", "Musim kedua Danny kehilangan kekuatan Iron Fist ke temannya Davos yang iri, dan Colleen yang akhirnya mewarisi tinju menyala itu. Danny pergi berkelana mencari asal-usul Iron Fist lain."], ending: "Colleen jadi Iron Fist baru, Danny berdamai dengan masa lalunya. The Hand yang dia buru adalah musuh bersama di The Defenders.", connects: [{ to: "defenders", label: "The Hand menyerang New York" }, { to: "lukecage", label: "Danny dan Luke bersahabat" }, { to: "daredevil", label: "The Hand juga musuh Matt" }] },
  { id: "defenders", title: "The Defenders (Netflix)", year: "~2016", kind: "missed", thread: "avengers", poster: "poster-defenders", hook: "Daredevil, Jessica, Luke, dan Iron Fist pertama kali satu tim melawan The Hand.", characters: [{ id: "matt", note: "Menyembunyikan identitasnya dari tim sampai terpaksa terbuka." }, { id: "jessica", note: "Paling enggan jadi pahlawan, tapi ikut juga." }, { id: "luke", note: "Perisai timnya." }, { id: "danny", note: "Incaran The Hand karena tinjunya kunci membuka pintu mereka." }], terms: [{ term: "Substance", plain: "Zat dari tulang naga yang membuat pimpinan The Hand hidup ratusan tahun; stok terakhirnya di bawah New York." }], story: ["The Hand mau menggali zat keabadian di bawah gedung Midland Circle, yang akan membuat New York runtuh. Empat pahlawan jalanan yang awalnya saling curiga akhirnya bersatu, dibantu Elektra yang dihidupkan lagi The Hand sebagai senjata bernama Black Sky.", "Di bawah gedung, Matt memilih tinggal melawan Elektra supaya yang lain bisa kabur sebelum gedung diledakkan. Gedung runtuh, Matt dianggap mati, dan tiga lainnya pulang ke hidup masing-masing."], ending: "Matt ternyata selamat dan dirawat para biarawati — lanjut Daredevil musim ketiga. Ini satu-satunya kali empat Defenders satu tim, dan semuanya resmi kanon MCU.", connects: [{ to: "daredevil", label: "Matt selamat, lanjut musim 3" }, { to: "ironfist", label: "Asal The Hand" }] },
  { id: "punisher", title: "The Punisher S1–S2 (Netflix)", year: "~2016–2017", kind: "missed", thread: "avengers", poster: "poster-punisher", hook: "Frank Castle memburu orang-orang yang membunuh keluarganya, ternyata konspirasinya sampai ke CIA.", characters: [{ id: "punisher", note: "Mantan tentara pasukan khusus. Keluarganya dibunuh, dia membalas tanpa ampun.", isNew: true }], terms: [{ term: "Operation Cerberus", plain: "Operasi gelap CIA di Kandahar tempat Frank dan timnya dipakai membunuh target ilegal; asal semua masalahnya." }], story: ["Frank mengira pembunuh keluarganya sudah habis, tapi hacker Micro menunjukkan konspirasi lebih besar: atasannya dulu, William Rawlins dari CIA, dan sahabatnya Billy Russo mengkhianatinya demi menutupi operasi ilegal di Afghanistan. Frank memburu mereka satu-satu sambil melindungi keluarga Micro.", "Frank mengalahkan Rawlins dan menghancurkan wajah Billy Russo, yang jadi Jigsaw di musim kedua dan memburu Frank lagi. Frank akhirnya menerima dirinya sebagai Punisher dan berhenti berpura-pura bisa hidup normal."], ending: "Frank resmi jadi Punisher penuh waktu. Dia yang lu temui lagi di Born Again, special One Last Kill, dan Brand New Day bareng Spider-Man.", connects: [{ to: "daredevil", label: "Frank lahir di Daredevil S2" }, { to: "punisherkill", label: "Frank lepas lagi" }, { to: "brandnewday", label: "Punisher bareng Spider-Man" }] },
  { id: "inhumans", title: "Inhumans", year: "~2017", kind: "missed", thread: "bumi", poster: "poster-inhumans", hook: "Keluarga kerajaan Inhuman di Bulan dikudeta dan terdampar di Hawaii.", characters: [{ id: "blackbolt", note: "Raja yang suaranya senjata pemusnah; komunikasinya pakai bahasa isyarat.", isNew: true }, { id: "medusa", note: "Ratu berambut hidup, juru bicara Black Bolt.", isNew: true }], terms: [{ term: "Attilan", plain: "Kota Inhuman yang sembunyi di Bulan, jauh dari manusia Bumi." }, { term: "Terrigenesis", plain: "Proses kabut Terrigen membangkitkan gen Inhuman dan memberi kekuatan — atau tidak sama sekali." }], story: ["Black Bolt dan Medusa memerintah Attilan di Bulan dengan sistem kasta yang kejam. Adik Black Bolt, Maximus, yang tidak dapat kekuatan, mengkudeta takhta dan membuang keluarga kerajaan ke Bumi, terpisah-pisah di Hawaii. Mereka harus berkumpul lagi dan merebut Attilan sebelum Maximus menghancurkan kubah kotanya.", "Keluarga kerajaan akhirnya menang, tapi Attilan tidak bisa diselamatkan dan para Inhuman mengungsi ke Bumi untuk hidup terbuka di antara manusia."], ending: "Inhuman pindah ke Bumi, tapi serialnya berhenti di situ dan tidak pernah disinggung film MCU. Statusnya kanon longgar: dibuat nyambung ke Agents of S.H.I.E.L.D., tapi tidak ada di timeline resmi. Black Bolt versi lain muncul sebentar di Doctor Strange 2 sebagai anggota Illuminati.", connects: [{ to: "agentsofshield", label: "Inhuman di Bumi" }, { to: "strange2", label: "Black Bolt varian di Illuminati" }] },
  { id: "runaways", title: "Runaways S1–S3", year: "~2017–2018", kind: "missed", thread: "bumi", poster: "poster-runaways", hook: "Enam remaja menemukan orang tua mereka ternyata perkumpulan penjahat pemuja alien.", characters: [{ id: "nico", note: "Penyihir muda pemegang Staff of One; tongkatnya hanya bisa memakai satu mantra yang sama sekali.", isNew: true }], terms: [{ term: "The Pride", plain: "Perkumpulan orang tua para Runaways yang mengorbankan remaja untuk makhluk alien Jonah demi kekayaan dan umur panjang." }], story: ["Enam remaja Los Angeles yang dulu bersahabat menemukan orang tua mereka melakukan ritual pengorbanan sebagai perkumpulan bernama Pride. Mereka kabur dari rumah, menemukan kekuatan masing-masing — sihir, dinosaurus telepatik, sarung tangan super, cahaya alien — dan melawan orang tua mereka sendiri.", "Ternyata Pride melayani Jonah, alien yang mau memakai tubuh baru. Para remaja mengalahkannya, lalu berurusan dengan penyihir Morgan le Fay dari dimensi gelap yang mengincar Nico. Cloak & Dagger mampir membantu di musim ketiga."], ending: "Para Runaways berpisah jalan tapi tetap keluarga pilihan. Statusnya kanon longgar: menyebut Avengers dan Stark, tapi tidak ada di timeline resmi Disney+ dan tidak disinggung film mana pun.", connects: [{ to: "cloakdagger", label: "Tyrone dan Tandy mampir" }] },
  { id: "cloakdagger", title: "Cloak & Dagger S1–S2", year: "~2017–2018", kind: "missed", thread: "bumi", poster: "poster-cloakdagger", hook: "Dua remaja New Orleans dapat kekuatan gelap dan cahaya dari ledakan rig minyak yang sama.", characters: [{ id: "tyrone", note: "Bisa teleportasi lewat kegelapan dan merasakan ketakutan orang.", isNew: true }, { id: "tandy", note: "Membuat belati cahaya dan bisa melihat harapan orang.", isNew: true }], terms: [{ term: "Roxxon", plain: "Perusahaan energi kotor yang rig-nya meledak dan memberi Tyrone-Tandy kekuatan; perusahaan yang sama muncul di film-film MCU." }], story: ["Tyrone dan Tandy sama-sama selamat dari ledakan rig Roxxon waktu kecil. Remaja, kekuatan mereka bangun: Tyrone teleportasi lewat bayangan, Tandy membuat belati cahaya. Mereka memburu kebenaran soal ledakan itu dan orang-orang yang menutupinya, termasuk polisi korup yang membunuh kakak Tyrone.", "Musim kedua mereka melawan perdagangan manusia dan dewa Loa bernama D'Spayre yang memakan keputusasaan kota. Tyrone dan Tandy menerima peran mereka sebagai pasangan Cloak & Dagger dan meninggalkan New Orleans berkelana."], ending: "Mereka jadi duo pahlawan keliling dan mampir di Runaways musim ketiga. Statusnya kanon longgar, sama seperti Runaways: nyambung longgar ke MCU lewat Roxxon, tapi tidak di timeline resmi.", connects: [{ to: "runaways", label: "Mampir ke Runaways S3" }] },
  { id: "helstrom", title: "Helstrom", year: "~2020", kind: "missed", thread: "doom", poster: "poster-helstrom", hook: "Kakak-beradik anak pembunuh berantai berburu iblis. Catatan: ini bukan MCU.", characters: [{ id: "daimon", note: "Profesor yang diam-diam pengusir iblis; kekuatannya warisan ayahnya yang gelap.", isNew: true }, { id: "ana", note: "Adiknya yang memakai kekuatan gelap untuk menghukum orang jahat.", isNew: true }], terms: [{ term: "Kenapa bukan MCU", plain: "Showrunner-nya sendiri bilang Helstrom bukan bagian MCU. Awalnya direncanakan serial horor Marvel, lalu dilepas jadi kontinuitas sendiri — makanya di peta dia di branch kecil, bukan garis utama." }], story: ["Daimon dan Ana Helstrom adalah anak pembunuh berantai yang ternyata dirasuki iblis kuno. Ibu mereka dirawat di rumah sakit jiwa karena dirasuki iblis lain. Daimon memburu orang kerasukan untuk menyelamatkan mereka, Ana membunuh orang jahat dengan kekuatannya, dan keduanya dipaksa kerja sama saat iblis-iblis itu mulai berkumpul.", "Mereka mengalahkan iblis yang merasuki ibu mereka, tapi ayah mereka yang lebih kuat mulai bangkit dan Ana memilih mendekati sisi gelapnya."], ending: "Serialnya dibatalkan satu musim dan tidak nyambung ke mana pun di MCU. Dimasukkan ke peta supaya lengkap, tapi badge-nya jujur: bukan MCU, kontinuitas sendiri.", connects: [{ to: "agentsofshield", label: "Sama-sama era Marvel Television" }] },
);

export const CHRONO_ORDER: string[] = ["cap1", "agentcarter", "captainmarvel", "ironman", "ironman2", "hulk2008", "thor1", "avengers1", "ironman3", "thor2", "agentsofshield", "cap2", "gotg1", "gotg2", "groot", "daredevil", "jessicajones", "aou", "antman1", "lukecage", "ironfist", "defenders", "civilwar", "blackwidow", "blackpanther", "homecoming", "yfnspidey", "punisher", "strange1", "ragnarok", "inhumans", "runaways", "cloakdagger", "antwasp", "infinitywar", "zombies", "endgame", "helstrom", "loki", "whatif", "wandavision", "falcon", "eternals", "xmen97", "xmen2000", "xmen-sequels", "deadpool-trilogy", "dpw", "farfromhome", "shangchi", "raimi", "nowayhome", "hawkeye", "echo", "moonknight", "strange2", "msmarvel", "thor4", "shehulk", "werewolf", "holiday", "wakanda", "ironheart", "quantumania", "gotg3", "secretinvasion", "marvels", "agatha", "bnw", "bornagain", "thunderbolts", "eyeswakanda", "ff", "wonderman", "punisherkill", "visionquest", "brandnewday", "doomsday"];
NODES.sort((a, b) => { const ia = CHRONO_ORDER.indexOf(a.id); const ib = CHRONO_ORDER.indexOf(b.id); return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib); });

export interface TourStep {
  title: string;
  body: string;
  focus?: string; // node id to fly to
  thread?: ThreadId;
}

export const TOUR: TourStep[] = [
  {
    title: "Gambar besarnya dulu",
    body: "Peta ini sekarang urut KRONOLOGIS kejadian, bukan urutan rilis, mengikuti acuan roadtodoomsday.com/timeline. Paling kiri Captain America: The First Avenger (1943–45), lalu Captain Marvel (1995), Iron Man (~2010), dan seterusnya sampai Brand New Day (~2028) dan Doomsday paling kanan. Black Widow pindah ke tengah, di antara Civil War dan Black Panther, karena kejadiannya di 2016. Loki dan What If...? di luar waktu, ditempel sesudah Endgame; branch semesta lain ditempatkan di titik sambungnya. Label tahun di poster adalah tahun kejadian di dalam cerita. Yang hijau sudah lu tonton. Kita jalan benang demi benang buat yang terlewat.",
  },
  {
    title: "Benang 1 · Semesta Rusak",
    body: THREADS[0]!.intro.join(" "),
    thread: "semesta",
  },
  {
    title: "Titik awalnya: Loki dan No Way Home",
    body: "Dua yang sudah lu tonton ini yang membuka pintu multiverse. Di peta kronologis, Loki ditempel sesudah Endgame karena serialnya di luar waktu — cabangnya lahir dari Endgame. Mantra Strange yang rusak di No Way Home membuat semesta saling mengenal. Tanpa dua ini, tidak ada Doomsday.",
    focus: "loki",
    thread: "semesta",
  },
  {
    title: "Kang, penakluk yang gagal",
    body: "Di Quantumania, varian Kang yang dibuang hampir kabur menaklukkan multiverse dan dewan ribuan Kang mulai waspada. Ancaman Kang kemudian digeser Doom, tapi kerusakan multiverse yang dia bicarakan tetap berjalan.",
    focus: "quantumania",
    thread: "semesta",
  },
  {
    title: "Pintu ke X-Men terbuka",
    body: "Monica Rambeau terdampar di semesta X-Men di akhir The Marvels, dan Deadpool & Wolverine membuktikan karakter Fox bisa menyeberang. Makanya Professor X dan Magneto bisa satu film dengan Avengers.",
    focus: "marvels",
    thread: "semesta",
  },
  {
    title: "Benang 2 · Avengers Pecah Dua",
    body: THREADS[1]!.intro.join(" "),
    thread: "avengers",
  },
  {
    title: "Sam vs tim Valentina",
    body: "Sam membentuk Avengers resmi, Valentina mengumumkan antihero-nya sebagai New Avengers. Di post-credits Thunderbolts* mereka sudah saling gugat nama — tepat sebelum kapal Fantastic Four tiba.",
    focus: "thunderbolts",
    thread: "avengers",
  },
  {
    title: "Peter sendirian, mutan muncul",
    body: "Di Brand New Day, Peter hidup tanpa dikenal siapa pun, Jean Grey jadi mutan kedua di semesta utama, Hulk retak, dan post-credits menunjukkan Spider-Man di luar angkasa. Ned mulai mengingat nama Peter.",
    focus: "brandnewday",
    thread: "avengers",
  },
  {
    title: "Benang 3 · Bumi Rebutan",
    body: THREADS[2]!.intro.join(" "),
    thread: "bumi",
  },
  {
    title: "Celestial, adamantium, dan negara bawah laut",
    body: "Eternals meninggalkan mayat Celestial berisi adamantium yang diperebutkan di Brave New World. Wakanda sekarang dipimpin Shuri dan bersekutu dengan Namor dari Talokan. Thor jadi ayah angkat Love. Shang-Chi memegang gelang yang mengirim sinyal misterius.",
    focus: "eternals",
    thread: "bumi",
  },
  {
    title: "Benang 4 · Doom Datang",
    body: THREADS[3]!.intro.join(" "),
    thread: "doom",
  },
  {
    title: "Wanda tidak benar-benar mati",
    body: "Wanda dianggap mati di Doctor Strange 2, anak-anaknya hidup lagi di Agatha dan VisionQuest. Di post-credits VisionQuest, Doom mengangkat reruntuhan Wundagore dan membangunkan Wanda karena menginginkan kekuatannya.",
    focus: "visionquest",
    thread: "doom",
  },
  {
    title: "Fantastic Four dan bayi Franklin",
    body: "Di Bumi lain, Galactus mengincar bayi Franklin yang bisa menghidupkan orang mati. Doom sudah duduk di kamar bayi itu. Lalu kapal Fantastic Four tiba di Bumi utama — mereka datang minta bantuan atau kabur dari Doom.",
    focus: "ff",
    thread: "doom",
  },
  {
    title: "Semuanya ketemu di sini",
    body: "Tiga Bumi, dua tim Avengers, X-Men, Fantastic Four, Wanda yang dibangunkan Doom, dan multiverse yang runtuh. Itu modal lu buat Sabtu 17:55 di Ciplaz Garut. Sekarang bebas klik node mana pun buat detailnya, atau langsung uji pemahaman lu di kuis.",
    focus: "doomsday",
  },
];

export interface QuizQ {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export const QUIZ: QuizQ[] = [
  {
    q: "Kenapa semesta-semesta sekarang bisa bertabrakan?",
    options: [
      "Thanos menghancurkan Infinity Stones",
      "Timeline dibebaskan Loki dan mantra Strange membuka pintu multiverse",
      "Galactus memakan planet-planet",
      "Kang memenangkan perang multiverse",
    ],
    answer: 1,
    explain: "Sylvie membunuh He Who Remains sehingga timeline bercabang, lalu mantra Strange di No Way Home membuat semesta saling mengenal. Tabrakannya disebut incursion.",
  },
  {
    q: "Siapa pemimpin New Avengers secara de facto, dan siapa yang mengumumkan tim itu?",
    options: [
      "Sam Wilson, diumumkan presiden Ross",
      "Bucky Barnes, diumumkan kongres",
      "Yelena Belova jadi jantung tim, diumumkan Valentina di depan pers",
      "Bob/Sentry, diumumkan dirinya sendiri",
    ],
    answer: 2,
    explain: "Valentina memutar jebakannya jadi pengumuman New Avengers. Sam Wilson menggugat nama itu karena dia juga membentuk Avengers.",
  },
  {
    q: "Adamantium di MCU berasal dari mana?",
    options: [
      "Tambang di Wakanda",
      "Tubuh Celestial Tiamut yang membatu di samudra",
      "Gelang Ten Rings Shang-Chi",
      "Kapal Fantastic Four",
    ],
    answer: 1,
    explain: "Para Eternal membekukan Tiamut sebelum menetas menghancurkan Bumi. Tubuhnya mengandung adamantium yang diperebutkan di Brave New World.",
  },
  {
    q: "Apa yang terjadi pada Monica Rambeau di akhir The Marvels?",
    options: [
      "Dia mati menutup retakan semesta",
      "Dia jadi Captain Marvel baru",
      "Dia terdampar di semesta X-Men dan disambut Beast",
      "Dia bergabung dengan Guardians",
    ],
    answer: 2,
    explain: "Monica menutup retakan dari sisi seberang dan bangun di semesta X-Men. Itu jembatan resmi MCU ke mutan Fox.",
  },
  {
    q: "Kenapa semesta Deadpool mulai membusuk?",
    options: [
      "Cassandra Nova menghapusnya",
      "Wolverine, anchor being semesta itu, mati di film Logan",
      "TVA memangkas timeline-nya",
      "Galactus datang ke semestanya",
    ],
    answer: 1,
    explain: "Anchor being adalah penopang semesta. Wolverine asli mati, jadi Wade mencari varian pengganti di Deadpool & Wolverine.",
  },
  {
    q: "Siapa Billy dan Tommy sebenarnya?",
    options: [
      "Anak Agatha dan Vision",
      "Kloning buatan S.W.O.R.D.",
      "Anak Wanda dan Vision yang jiwanya hidup lagi di tubuh remaja lain",
      "Mutan dari semesta X-Men",
    ],
    answer: 2,
    explain: "Saat Hex runtuh, jiwa Billy masuk ke tubuh William Kaplan dan Tommy ke tubuh remaja lain. Mereka reuni dengan Vision di VisionQuest.",
  },
  {
    q: "Dua hal apa yang sudah dilakukan Doctor Doom sebelum Doomsday?",
    options: [
      "Membunuh Galactus dan mencuri gelang Ten Rings",
      "Mengintai bayi Franklin Richards dan membangunkan Wanda dari reruntuhan Wundagore",
      "Mengalahkan Kang dan merebut TVA",
      "Mengumumkan New Avengers dan menggugat Sam",
    ],
    answer: 1,
    explain: "Doom duduk di kamar Franklin di post-credits First Steps, dan mengangkat puing Wundagore sambil bilang kekuatan Wanda akan jadi miliknya di VisionQuest.",
  },
  {
    q: "Di Brand New Day, siapa mutan yang muncul dan apa post-credits-nya?",
    options: [
      "Kamala Khan; dia bertukar tempat dengan Carol",
      "Jean Grey; pelacak Ned menunjukkan Spider-Man di luar angkasa",
      "Wolverine; dia bergabung dengan Avengers",
      "Magneto; dia menyatakan perang",
    ],
    answer: 1,
    explain: "Jean Grey versi semesta utama mencari saudaranya yang mati dieksperimen Damage Control. Post-credits: Spider-Man terdeteksi melewati Bulan, dan Ned mulai mengingat Peter.",
  },
];

export const nodeById = (id: string) => NODES.find((n) => n.id === id);
export const threadById = (id: ThreadId) => THREADS.find((t) => t.id === id)!;

// Status kanon tiap judul (keputusan 3A): badge di poster 3D, strip, dan
// panel detail, supaya beda semesta langsung kebaca tanpa menghafal warna
// garis. Kanon MCU = kejadian di Sacred Timeline (semesta Avengers).
// Semesta lain = kanon di multiverse, tapi BUKAN kejadian di semesta
// Avengers; branch-nya hanya menyentuh garis utama di titik karakternya
// menyeberang. Di luar waktu = TVA/Watcher, tidak punya posisi tahun.
// Animasi = formatnya animasi; status semestanya tetap disebut supaya
// tidak dikira semuanya cabang (I Am Groot dan Eyes of Wakanda itu kanon
// MCU, X-Men '97/Friendly Neighborhood/Zombies semesta terpisah).
export type CanonKind = "mcu" | "other" | "outside" | "loose" | "nonmcu";

export interface CanonInfo {
  kind: CanonKind;
  animated: boolean;
  /** Teks badge pendek di poster/strip, huruf besar. */
  badge: string;
  color: string;
  /** Penjelasan singkat perbedaan semestanya buat panel detail. */
  explain: string;
}

const CANON_COLOR: Record<CanonKind, string> = {
  mcu: "#93c5fd",
  other: "#c4b5fd",
  outside: "#fde68a",
  loose: "#a3a380",
  nonmcu: "#9ca3af",
};

const CANON_EXPLAIN: Record<string, string> = {
  xmen97:
    "Animasi semesta terpisah: lanjutan serial X-Men tahun 90-an, bukan semesta Fox film live-action dan bukan MCU. Ditaruh di awal branch Fox karena sama-sama dunia mutan yang berdiri sendiri; tahun 1997 itu tahun di semestanya sendiri.",
  xmen2000:
    "Semesta lain (Bumi-10005, semesta Fox). Kejadiannya bukan di semesta Avengers, jadi posternya di branch yang mulai dari kiri sebagai dunia sendiri, lalu branch-nya baru menyambung ke garis utama di Deadpool & Wolverine saat karakternya menyeberang. Tahun 2000 itu tahun di semestanya sendiri, bukan posisi sesudah Endgame.",
  "xmen-sequels":
    "Semesta lain (Bumi-10005, semesta Fox), lanjutan X-Men (2000) di branch yang sama. Urut di branch-nya dari kiri, menyambung ke MCU baru di Deadpool & Wolverine.",
  "deadpool-trilogy":
    "Semesta lain (Bumi-10005): Wade dan Logan asli hidup di semesta Fox. Di ujung branch ini Wade menyeberang, jadi lengkungannya turun menyambung ke garis utama di Deadpool & Wolverine.",
  raimi:
    "Semesta lain: Spider-Man Tobey Maguire (dan Andrew Garfield) dari semesta mereka sendiri. Branch-nya cuma segmen pendek yang menyentuh garis utama tepat di No Way Home, saat mantra Strange menarik mereka masuk.",
  ff: "Semesta lain (Bumi-828): Fantastic Four hidup di Bumi retro 1960-an mereka sendiri, bukan di semesta Avengers. Branch-nya segmen pendek di bawah garis utama yang menyambung lagi menjelang Doomsday, saat kapal mereka masuk ke MCU.",
  yfnspidey:
    "Animasi semesta terpisah: Peter Parker versi lain dengan awal yang berbeda dari MCU. Branch-nya segmen pendek di era Homecoming, titik semestanya menyimpang.",
  zombies:
    "Animasi semesta lain: branch alternatif dari era Infinity War, di mana virus kuantum mengubah pahlawan jadi zombie. Bukan kejadian di Sacred Timeline.",
  loki: "Di luar waktu: TVA berada di luar timeline, jadi Loki tidak punya posisi tahun di garis utama. Cabangnya berangkat dari titik Endgame tempat dia kabur membawa Tesseract.",
  whatif:
    "Animasi di luar waktu: Watcher mengamati cabang-cabang semesta dari luar waktu. Tiap episode adalah semesta alternatif, bukan kejadian di Sacred Timeline.",
  groot:
    "Animasi, tapi kanon MCU: shorts Baby Groot ini kejadian beneran di Sacred Timeline di antara Guardians Vol. 1 dan Vol. 2, makanya tetap di garis utama.",
  eyeswakanda:
    "Animasi, tapi kanon MCU: antologi Wakanda lintas era di Sacred Timeline. Titiknya di era sesudah Thunderbolts* mengikuti acuan timeline; episodenya sendiri melompat-lompat zaman.",

  agentcarter:
    "Kanon MCU: Peggy sesudah Captain America: The First Avenger, sebelum dia ikut mendirikan S.H.I.E.L.D. Jarvis-nya asal nama J.A.R.V.I.S. Tony, dan Peggy yang sama yang ditemui Steve di akhir Endgame.",
  agentsofshield:
    "Kanon MCU dengan catatan: musim awalnya menempel rapi ke film (Hydra di Winter Soldier, Inhuman, Coulson hidup lagi), tapi musim akhir mengabaikan Snap dan serial ini tidak ada di timeline resmi Disney+. Dianggap nyambung, tapi jangan kaget kalau film tidak pernah menyinggungnya.",
  daredevil:
    "Kanon MCU: serial Netflix Defenders Saga resmi masuk timeline MCU di Disney+ sejak 2024. Matt dan Kingpin yang sama lanjut di Hawkeye, Echo, dan Born Again.",
  jessicajones:
    "Kanon MCU: bagian Defenders Saga Netflix yang resmi di timeline Disney+. Jessica kembali membantu Matt di Born Again.",
  lukecage:
    "Kanon MCU: bagian Defenders Saga Netflix yang resmi di timeline Disney+, kejadian di Harlem sesudah Ant-Man.",
  ironfist:
    "Kanon MCU: bagian Defenders Saga Netflix yang resmi di timeline Disney+. The Hand yang dia buru musuh bersama para Defenders.",
  defenders:
    "Kanon MCU: crossover Defenders Saga Netflix, resmi di timeline Disney+ sebelum Civil War.",
  punisher:
    "Kanon MCU: Frank Castle dari Daredevil musim kedua, resmi di timeline Disney+ sesudah Homecoming. Lanjut ke Born Again, One Last Kill, dan Brand New Day.",
  inhumans:
    "Kanon longgar: dibuat nyambung ke Agents of S.H.I.E.L.D. soal Inhuman, tapi tidak ada di timeline resmi Disney+ dan tidak pernah disinggung film. Di garis utama karena kejadiannya di semesta yang sama, badge-nya yang jujur soal statusnya.",
  runaways:
    "Kanon longgar: menyebut Avengers dan Stark, tapi tidak ada di timeline resmi dan tidak disinggung judul lain. Kejadiannya di semesta yang sama, statusnya yang longgar.",
  cloakdagger:
    "Kanon longgar: nyambung lewat perusahaan Roxxon dan mampir ke Runaways, tapi tidak ada di timeline resmi Disney+.",
  helstrom:
    "Bukan MCU: showrunner-nya sendiri bilang serial ini bukan bagian MCU, kontinuitasnya sendiri. Makanya posternya di branch kecil di bawah garis utama, bukan menempel di Sacred Timeline.",
  dpw: "Kanon MCU: kejadiannya di TVA dan semesta Wade, tapi ini titik resmi semesta Fox menyambung ke garis utama — makanya branch Fox turun menyatu tepat di poster ini.",
};

const OTHER_UNIVERSE = new Set([
  "xmen97", "xmen2000", "xmen-sequels", "deadpool-trilogy", "raimi", "ff",
  "yfnspidey", "zombies",
]);
const OUTSIDE_TIME = new Set(["loki", "whatif"]);
const LOOSE_CANON = new Set(["inhumans", "runaways", "cloakdagger"]);
const NON_MCU = new Set(["helstrom"]);
const ANIMATED = new Set([
  "xmen97", "yfnspidey", "zombies", "whatif", "groot", "eyeswakanda",
]);

export function canonOf(id: string): CanonInfo {
  const kind: CanonKind = OUTSIDE_TIME.has(id)
    ? "outside"
    : NON_MCU.has(id)
      ? "nonmcu"
      : LOOSE_CANON.has(id)
        ? "loose"
        : OTHER_UNIVERSE.has(id)
          ? "other"
          : "mcu";
  const animated = ANIMATED.has(id);
  const base =
    kind === "mcu"
      ? id === "agentsofshield"
        ? "KANON MCU · CATATAN"
        : "KANON MCU"
      : kind === "other"
        ? "SEMESTA LAIN"
        : kind === "loose"
          ? "KANON LONGGAR"
          : kind === "nonmcu"
            ? "BUKAN MCU"
            : "DI LUAR WAKTU";
  return {
    kind,
    animated,
    badge: animated ? `ANIMASI · ${base}` : base,
    color: CANON_COLOR[kind],
    explain:
      CANON_EXPLAIN[id] ??
      "Kanon MCU: kejadian di Sacred Timeline, semesta Avengers yang sama. Makanya posternya menempel langsung di garis utama, urut waktu kejadiannya.",
  };
}
