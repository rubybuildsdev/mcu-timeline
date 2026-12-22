
import { LEGACY_CHARACTERS, LEGACY_NODES } from "./legacyNodes";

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
    tagline: "Timeline bercabang, semesta mulai bertabrakan",
    intro: [
      "Dulu semua film Marvel terjadi di satu dunia. Setelah cabang waktu dibebaskan di Loki dan mantra Doctor Strange rusak di No Way Home, pintunya terbuka: sekarang ada banyak semesta yang mulai saling bertabrakan.",
      "Di benang ini muncul orang yang bisa melompat antar-semesta, penakluk dari masa depan, para mutan dari semesta X-Men, dan keluarga Fantastic Four dari Bumi lain. Tabrakan antar-semesta inilah yang memicu Doomsday.",
    ],
  },
  {
    id: "avengers",
    name: "Benang 2 · Avengers Pecah Dua",
    color: "#a8b98a",
    tagline: "Dua tim mengaku Avengers, tidak ada yang kompak",
    intro: [
      "Avengers lama sudah bubar: Tony dan Natasha mati, sementara Steve pensiun ke masa lalu. Kini Sam Wilson memegang perisai Captain America dan mulai membentuk tim Avengers baru.",
      "Masalahnya, pemerintah Amerika justru mengumumkan tim lain sebagai “New Avengers” yang berisi mantan penjahat dan antihero. Saat ancaman terbesar datang, Bumi punya dua tim yang saling menggugat nama.",
    ],
  },
  {
    id: "bumi",
    name: "Benang 3 · Bumi Rebutan",
    color: "#c99a6b",
    tagline: "Negara tersembunyi, logam baru, dewa-dewa tumbang",
    intro: [
      "Saat multiverse mulai retak, Bumi sendiri juga sedang panas. Negara bawah laut muncul ke permukaan, logam baru yang lebih kuat dari vibranium diperebutkan dunia, dan pembunuh dewa membuat Thor kehilangan hampir segalanya.",
      "Benang ini menjelaskan posisi Wakanda, Namor, Thor, dan Shang-Chi sekarang, sekaligus alasan mereka ikut terseret ke Doomsday.",
    ],
  },
  {
    id: "doom",
    name: "Benang 4 · Doom Datang",
    color: "#c2848e",
    tagline: "Wanda, anak-anaknya, dan pria bertopeng besi",
    intro: [
      "Benang terakhir ini mengikuti keluarga Maximoff: Wanda yang sempat dianggap mati, dua anaknya yang hidup lagi di tubuh remaja lain, Vision yang mencari jati diri, dan Agatha Harkness dari WandaVision.",
      "Di ujung benang ini muncul Doctor Doom, musuh utama Doomsday. Dia sudah mengintai bayi Franklin Richards dan membangunkan Wanda dari reruntuhan Wundagore. Dua kejadian itu jadi kunci utama menuju Avengers: Doomsday.",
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
  wenwu: { id: "wenwu", name: "Xu Wenwu", actor: "Tony Leung", img: "char-wenwu", who: "Ayah Shang-Chi, pemimpin asli Ten Rings yang hidup ratusan tahun berkat gelang ajaibnya. Dia berbeda dari aktor Mandarin palsu di Iron Man 3." },
  sersi: { id: "sersi", name: "Sersi", actor: "Gemma Chan", img: "char-sersi", who: "Eternal yang paling menyayangi manusia. Bisa mengubah materi benda menjadi benda lain, misalnya batu menjadi air." },
  ikaris: { id: "ikaris", name: "Ikaris", actor: "Richard Madden", img: "char-ikaris", who: "Eternal terkuat yang bisa terbang dan menembakkan laser dari mata, sekilas mirip Superman versi Marvel." },
  arishem: { id: "arishem", name: "Arishem", actor: "suara David Kaye", img: "char-arishem", who: "Celestial raksasa sebesar planet, pencipta para Eternal. Kemunculannya di langit selalu membawa penghakiman." },
  kate: { id: "kate", name: "Kate Bishop", actor: "Hailee Steinfeld", img: "char-kate", who: "Pemanah muda berbakat yang mengidolakan Hawkeye. Akhirnya menjadi partner Clint Barton dan pewaris nama Hawkeye." },
  yelena: { id: "yelena", name: "Yelena Belova", actor: "Florence Pugh", img: "char-yelena", who: "Adik angkat Natasha Romanoff dari Black Widow. Sama-sama dilatih sebagai pembunuh, kini jadi jantung emosional New Avengers." },
  kingpin: { id: "kingpin", name: "Wilson Fisk / Kingpin", actor: "Vincent D'Onofrio", img: "char-kingpin", who: "Bos kriminal terbesar New York dari serial Daredevil. Tubuhnya besar, tapi siasat politiknya jauh lebih berbahaya." },
  america: { id: "america", name: "America Chavez", actor: "Xochitl Gomez", img: "char-america", who: "Remaja yang bisa membuka portal berbentuk bintang untuk melompat antar-semesta. Kekuatan langka yang diincar Wanda." },
  wanda: { id: "wanda", name: "Wanda Maximoff / Scarlet Witch", actor: "Elizabeth Olsen", img: "char-wanda", who: "Penyihir terkuat di Bumi yang bisa mengubah realitas. Duka kehilangan Vision dan kedua anaknya membuat kekuatannya sangat berbahaya." },
  strange: { id: "strange", name: "Doctor Strange", actor: "Benedict Cumberbatch", img: "char-strange", who: "Penyihir penjaga Bumi dari Doctor Strange dan Infinity War. Mantranya yang rusak di No Way Home membuka pintu multiverse." },
  kamala: { id: "kamala", name: "Kamala Khan / Ms. Marvel", actor: "Iman Vellani", img: "char-kamala", who: "Remaja New Jersey penggemar berat Captain Marvel. Gelang leluhurnya membangkitkan kekuatan cahaya, dan gennya ternyata mutan." },
  carol: { id: "carol", name: "Carol Danvers / Captain Marvel", actor: "Brie Larson", img: "char-carol", who: "Salah satu pahlawan terkuat Avengers yang lebih sering menjaga luar angkasa ketimbang Bumi." },
  thor: { id: "thor", name: "Thor", actor: "Chris Hemsworth", img: "char-thor", who: "Dewa petir Asgard sekaligus pendiri Avengers. Kini menjadi ayah angkat seorang anak berkekuatan dewa bernama Love." },
  jane: { id: "jane", name: "Jane Foster / Mighty Thor", actor: "Natalie Portman", img: "char-jane", who: "Astrofisikawan sekaligus mantan kekasih Thor. Palu Mjolnir memilihnya menjadi Mighty Thor saat dia sedang berjuang melawan kanker." },
  gorr: { id: "gorr", name: "Gorr", actor: "Christian Bale", img: "char-gorr", who: "Pembunuh dewa. Setelah dewanya membiarkan anaknya mati kelaparan, dia bersumpah membinasakan semua dewa." },
  shuri: { id: "shuri", name: "Shuri / Black Panther", actor: "Letitia Wright", img: "char-shuri", who: "Adik T'Challa sekaligus jenius teknologi Wakanda. Setelah kakaknya wafat, dia meneruskan mantel Black Panther." },
  namor: { id: "namor", name: "Namor", actor: "Tenoch Huerta", img: "char-namor", who: "Raja Talokan, negara bawah laut yang bersembunyi ratusan tahun. Bisa terbang dengan sayap kecil di pergelangan kakinya dan sekuat Hulk di air." },
  scott: { id: "scott", name: "Scott Lang / Ant-Man", actor: "Paul Rudd", img: "char-scott", who: "Mantan pencuri yang menjadi Ant-Man. Orang biasa yang justru jadi kunci perjalanan waktu di Endgame dan perlawanan melawan Kang." },
  kang: { id: "kang", name: "Kang the Conqueror", actor: "Jonathan Majors", img: "char-kang", who: "Penakluk dari masa depan yang sudah menghancurkan banyak semesta. Variannya, He Who Remains, muncul di serial Loki." },
  rocket: { id: "rocket", name: "Rocket", actor: "suara Bradley Cooper", img: "char-rocket", who: "Rakun hasil eksperimen dari Guardians of the Galaxy. Kini dia menjadi kapten tim Guardians baru." },
  highevo: { id: "highevo", name: "High Evolutionary", actor: "Chukwudi Iwuji", img: "char-highevo", who: "Ilmuwan kejam yang menciptakan Rocket lewat eksperimen penyiksaan hewan demi obsesi menciptakan makhluk sempurna." },
  monica: { id: "monica", name: "Monica Rambeau", actor: "Teyonah Parris", img: "char-monica", who: "Anak sahabat Carol Danvers yang muncul kecil di Captain Marvel dan dewasa di WandaVision. Kini bisa menyerap dan mengendalikan energi cahaya." },
  xavier: { id: "xavier", name: "Charles Xavier / Professor X", actor: "Patrick Stewart", img: "char-xavier", who: "Pendiri X-Men dari semesta Fox. Telepati terkuat yang percaya mutan dan manusia bisa hidup berdampingan." },
  magneto: { id: "magneto", name: "Erik Lehnsherr / Magneto", actor: "Ian McKellen", img: "char-magneto", who: "Sahabat lama sekaligus rival Xavier dari semesta Fox. Pengendali logam yang yakin mutan harus melawan demi bertahan hidup." },
  wolverine: { id: "wolverine", name: "Logan / Wolverine", actor: "Hugh Jackman", img: "char-wolverine", who: "Mutan bercakar adamantium dengan kemampuan regenerasi cepat. Versi aslinya mati di film Logan, sementara yang sekarang adalah varian lain." },
  deadpool: { id: "deadpool", name: "Wade Wilson / Deadpool", actor: "Ryan Reynolds", img: "char-deadpool", who: "Tentara bayaran bermulut tajam yang sulit mati dan sadar sepenuhnya bahwa dirinya berada di dalam film." },
  laura: { id: "laura", name: "Laura / X-23", actor: "Dafne Keen", img: "char-laura", who: "Anak kloning Wolverine yang juga memiliki cakar adamantium, pertama kali diperkenalkan di film Logan." },
  gambit: { id: "gambit", name: "Remy LeBeau / Gambit", actor: "Channing Tatum", img: "char-gambit", who: "Mutan pelempar kartu berenergi kinetik dari semesta Fox. Akhirnya debut di Deadpool & Wolverine dan berlanjut ke Doomsday." },
  jeanfox: { id: "jeanfox", name: "Jean Grey (Fox)", actor: "Famke Janssen / Sophie Turner", img: "char-jeanfox", who: "Mutan telepati dan telekinetik dari semesta Fox. Di dalam dirinya ada kekuatan Phoenix yang jauh lebih besar daripada yang bisa dia kendalikan." },
  dani: { id: "dani", name: "Danielle Moonstar / Mirage", actor: "Blu Hunt", img: "char-dani", who: "Remaja mutan yang tanpa sadar mewujudkan ketakutan terbesar orang-orang di sekitarnya menjadi nyata." },
  agatha: { id: "agatha", name: "Agatha Harkness", actor: "Kathryn Hahn", img: "char-agatha", who: "Penyihir tua tetangga Wanda di WandaVision. Licik, tajam, dan kini mendampingi Billy sebagai hantu." },
  billy: { id: "billy", name: "Billy Maximoff", actor: "Joe Locke", img: "char-billy", who: "Anak Wanda dari WandaVision yang jiwanya hidup kembali di tubuh remaja lain. Kekuatan sihirnya mewarisi ibunya." },
  sam: { id: "sam", name: "Sam Wilson / Captain America", actor: "Anthony Mackie", img: "char-sam", who: "Captain America penerus Steve Rogers tanpa serum super soldier, mengandalkan sayap vibranium, perisai, dan keteguhannya." },
  ross: { id: "ross", name: "Thaddeus Ross / Red Hulk", actor: "Harrison Ford", img: "char-ross", who: "Mantan jenderal pemburu Hulk yang kini menjabat presiden Amerika Serikat, lalu berubah menjadi Red Hulk akibat manipulasi Sterns." },
  sterns: { id: "sterns", name: "Samuel Sterns / The Leader", actor: "Tim Blake Nelson", img: "char-sterns", who: "Ilmuwan dari The Incredible Hulk (2008) yang otaknya membesar karena radiasi gamma. Dalang di balik tragedi Red Hulk." },
  joaquin: { id: "joaquin", name: "Joaquin Torres / Falcon", actor: "Danny Ramirez", img: "char-joaquin", who: "Prajurit muda dari The Falcon and the Winter Soldier yang kini meneruskan peran Falcon mendampingi Sam." },
  bob: { id: "bob", name: "Bob / Sentry / Void", actor: "Lewis Pullman", img: "char-bob", who: "Pria biasa bermasalah yang diberi kekuatan setara sejuta matahari. Sisi gelapnya, Void, bisa menelan seluruh kota dalam kegelapan trauma." },
  valentina: { id: "valentina", name: "Valentina Allegra de Fontaine", actor: "Julia Louis-Dreyfus", img: "char-valentina", who: "Direktur CIA licik yang muncul di Falcon dan Black Widow. Dialah yang mengumpulkan para antihero menjadi New Avengers." },
  bucky: { id: "bucky", name: "Bucky Barnes / Winter Soldier", actor: "Sebastian Stan", img: "char-bucky", who: "Sahabat Steve Rogers dan mantan pembunuh cuci otak Hydra. Kini anggota kongres sekaligus anggota New Avengers." },
  walker: { id: "walker", name: "John Walker / U.S. Agent", actor: "Wyatt Russell", img: "char-walker", who: "Mantan Captain America pilihan pemerintah yang dicopot di Falcon. Kuat dan keras kepala, kini bergabung di New Avengers." },
  alexei: { id: "alexei", name: "Alexei / Red Guardian", actor: "David Harbour", img: "char-alexei", who: "Tentara super versi Uni Soviet dan ayah angkat Yelena dari Black Widow. Konyol, tapi hatinya tulus." },
  ghost: { id: "ghost", name: "Ava Starr / Ghost", actor: "Hannah John-Kamen", img: "char-ghost", who: "Perempuan yang tubuhnya bisa menembus benda padat, pertama kali muncul di Ant-Man and the Wasp. Kini anggota New Avengers." },
  reed: { id: "reed", name: "Reed Richards / Mister Fantastic", actor: "Pedro Pascal", img: "char-reed", who: "Manusia paling jenius di Bumi-828 dengan tubuh yang bisa melar elastis. Pemimpin Fantastic Four sekaligus rival intelektual Doctor Doom." },
  sue: { id: "sue", name: "Sue Storm / Invisible Woman", actor: "Vanessa Kirby", img: "char-sue", who: "Istri Reed yang bisa menghilang dan membentuk medan gaya. Ibu dari Franklin, bayi berkekuatan kosmik." },
  johnny: { id: "johnny", name: "Johnny Storm / Human Torch", actor: "Joseph Quinn", img: "char-johnny", who: "Adik Sue yang tubuhnya bisa menyala api dan terbang. Anggota paling santai di keluarga Fantastic Four." },
  ben: { id: "ben", name: "Ben Grimm / The Thing", actor: "Ebon Moss-Bachrach", img: "char-ben", who: "Sahabat Reed yang tubuhnya berubah menjadi batu oranye raksasa. Sangat kuat, meski tak bisa kembali ke wujud manusia." },
  galactus: { id: "galactus", name: "Galactus", actor: "Ralph Ineson", img: "char-galactus", who: "Entitas kosmik pemakan planet yang mendatangi Bumi-828 untuk melahap planet Fantastic Four." },
  doom: { id: "doom", name: "Victor von Doom / Doctor Doom", actor: "Robert Downey Jr.", img: "char-doom", who: "Penguasa Latveria di Bumi-828, ilmuwan sekaligus penyihir bertopeng besi. Wajahnya persis Tony Stark, tapi dia orang yang sama sekali berbeda." },
  peter: { id: "peter", name: "Peter Parker / Spider-Man", actor: "Tom Holland", img: "char-peter", who: "Spider-Man Bumi utama. Setelah mantra No Way Home membuat semua orang melupakannya, dia hidup sendirian sebagai pahlawan penuh waktu." },
  jean: { id: "jean", name: "Jean Grey", actor: "Sadie Sink", img: "char-jean", who: "Mutan telepati muda di semesta utama MCU, berbeda dari versi X-Men Fox. Mampu masuk dan mengendalikan pikiran serta tubuh orang lain." },
  punisher: { id: "punisher", name: "Frank Castle / Punisher", actor: "Jon Bernthal", img: "char-punisher", who: "Mantan tentara yang memburu penjahat tanpa ampun sejak serial Daredevil. Kini resmi bergabung di film layar lebar MCU." },
  banner: { id: "banner", name: "Bruce Banner / Hulk", actor: "Mark Ruffalo", img: "char-banner", who: "Ilmuwan Avengers yang sempat berdamai sebagai Smart Hulk, kini kendalinya atas sisi buas Hulk mulai retak lagi." },
  vision: { id: "vision", name: "Vision (White Vision)", actor: "Paul Bettany", img: "char-vision", who: "Tubuh asli Vision yang dihidupkan kembali berwarna putih tanpa emosi di WandaVision, lalu menerima seluruh ingatan Vision lama." },
  ultron: { id: "ultron", name: "Ultron", actor: "James Spader", img: "char-ultron", who: "AI ciptaan Tony Stark dari Age of Ultron yang dulu ingin memusnahkan manusia. Ternyata masih bertahan hidup di dalam pikiran Vision." },
  tommy: { id: "tommy", name: "Tommy Shepherd", actor: "Ruaridh Mollica", img: "char-tommy", who: "Kembaran Billy, anak Wanda berkekuatan lari super cepat seperti Quicksilver. Jiwanya hidup lagi di tubuh remaja lain." },
  loki: { id: "loki", name: "Loki", actor: "Tom Hiddleston", img: "char-loki", who: "Dewa tipu yang berubah menjadi penjaga multiverse. Kini duduk di ujung waktu sambil menggenggam semua cabang timeline." },
  natasha: { id: "natasha", name: "Natasha Romanoff / Black Widow", actor: "Scarlett Johansson", img: "char-natasha", who: "Anggota pendiri Avengers yang mengorbankan diri di Endgame. Film solonya menjadi perpisahan sekaligus pengantar Yelena." },
  franklin: { id: "franklin", name: "Franklin Richards", actor: "Freddie Morrison", img: "char-franklin", who: "Anak Reed dan Sue yang memiliki kekuatan kosmik setara dewa, bahkan mampu menghidupkan orang mati. Diincar Galactus dan didekati Doom." },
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
    hook: "Fondasi seluruh Multiverse Saga: timeline resmi bercabang dan Loki menjadi penjaganya.",
    characters: [
      { id: "loki", note: "Berubah dari penjahat menjadi penjaga seluruh cabang timeline." },
      { id: "kang", note: "He Who Remains, varian Kang yang menjaga timeline tunggal. Kematiannya membuka multiverse." },
    ],
    terms: [
      { term: "Varian", plain: "Versi lain dari orang yang sama di semesta berbeda. Sifatnya bisa baik atau jauh lebih berbahaya." },
      { term: "TVA", plain: "Organisasi di luar waktu yang dulu memangkas cabang timeline agar semesta tetap satu." },
    ],
    story: [
      "Loki varian 2012 yang kabur membawa Tesseract saat Time Heist Endgame ditangkap TVA dan dipaksa membantu memburu variannya sendiri. Di akhir musim pertama, dia bertemu He Who Remains, sosok yang selama ini menjaga timeline tetap tunggal supaya para varian Kang tidak saling berperang menghancurkan semesta.",
      "Sylvie membunuh He Who Remains sehingga timeline bercabang tanpa kendali. Di musim kedua, Loki menguasai kekuatan lompat waktu dan akhirnya memilih duduk selamanya di ujung waktu, menggenggam semua cabang timeline seperti pohon raksasa agar semua semesta tetap hidup.",
    ],
    ending: "Loki menjadi penjaga pohon multiverse di ujung waktu. Kebebasan cabang inilah yang memungkinkan terjadinya tabrakan antar-semesta (incursion) menuju Doomsday.",
    connects: [
      { to: "quantumania", label: "Varian Kang lain muncul di Quantumania" },
      { to: "dpw", label: "TVA kembali di Deadpool & Wolverine" },
      { to: "doomsday", label: "Pohon timeline Loki terancam runtuh" },
    ],
  },
  {
    id: "wandavision", title: "WandaVision", year: "2023", kind: "anchor", thread: "doom", poster: "poster-wandavision",
    hook: "Wanda resmi menjadi Scarlet Witch, White Vision lahir, dan benih kisah anak kembarnya dimulai.",
    characters: [
      { id: "wanda", note: "Berduka atas Vision, dia tanpa sadar menyihir satu kota menjadi sitkom." },
      { id: "vision", note: "Versi sihir Wanda lenyap di akhir, sedangkan tubuh aslinya dihidupkan sebagai White Vision." },
      { id: "agatha", note: "Tetangga ramah bernama Agnes yang ternyata penyihir tua." },
      { id: "monica", note: "Menembus kubah sihir Wanda dan memperoleh kekuatan energi cahaya." },
    ],
    terms: [
      { term: "Hex", plain: "Kubah sihir Wanda yang mengubah kota Westview menjadi dunia sitkom." },
      { term: "Darkhold", plain: "Buku sihir gelap terlarang yang perlahan merusak pikiran siapa pun pembacanya." },
    ],
    story: [
      "Wanda yang masih terpukul kehilangan Vision tanpa sadar menyihir kota Westview menjadi dunia sitkom, lengkap dengan Vision dan anak kembar Billy serta Tommy. Agatha Harkness menyusup untuk mencuri kekuatannya, sementara S.W.O.R.D. menghidupkan tubuh asli Vision menjadi White Vision tanpa emosi.",
      "Wanda akhirnya melepas kota Westview, mengorbankan keluarga sihirnya, dan menerima takdirnya sebagai Scarlet Witch. Vision sihir sempat mengembalikan ingatan lama ke White Vision sebelum menghilang.",
    ],
    ending: "Wanda menyendiri sambil mempelajari Darkhold lalu mendengar suara anak-anaknya meminta tolong dari semesta lain. Itu yang mendorongnya menjadi musuh di Doctor Strange 2, sementara jiwa Billy dan Tommy ternyata tidak benar-benar hilang.",
    connects: [
      { to: "strange2", label: "Wanda memburu America Chavez" },
      { to: "agatha", label: "Agatha dan Billy lanjut di sini" },
      { to: "visionquest", label: "White Vision mencari jati diri" },
    ],
  },
  {
    id: "falcon", title: "The Falcon and the Winter Soldier", year: "2023", kind: "anchor", thread: "avengers", poster: "poster-falcon",
    hook: "Sam Wilson resmi memegang perisai Captain America, sementara Valentina mulai merekrut tim bayangannya.",
    characters: [
      { id: "sam", note: "Menerima perisai Steve dan menjadi Captain America tanpa serum super." },
      { id: "bucky", note: "Berusaha menebus masa lalunya sebagai Winter Soldier." },
      { id: "walker", note: "John Walker, Captain America pilihan pemerintah yang kehilangan kendali." },
      { id: "valentina", note: "Pejabat CIA yang muncul merekrut Walker diam-diam." },
    ],
    terms: [{ term: "Serum super soldier", plain: "Cairan yang memberi Steve Rogers kekuatan super. Sam memilih meneruskan perisai tanpa serum ini." }],
    story: [
      "Sam awalnya ragu memikul nama Captain America dan menyerahkan perisai ke museum. Pemerintah malah memberikannya kepada John Walker, yang akhirnya membunuh lawan di depan publik. Sam lalu mengambil kembali perisai itu dan tampil sebagai Captain America dengan caranya sendiri.",
      "Di balik layar, Valentina Allegra de Fontaine merekrut Walker sebagai U.S. Agent. Dari sinilah dia mulai menyusun tim antihero versinya sendiri.",
    ],
    ending: "Sam menjadi Captain America yang sah, Walker menjadi antihero yang pahit, dan Valentina mulai membangun tim bayangan. Ketiganya bermuara ke konflik Brave New World dan Thunderbolts*.",
    connects: [
      { to: "bnw", label: "Sam sebagai Captain America diuji" },
      { to: "thunderbolts", label: "Tim Valentina jadi New Avengers" },
    ],
  },
  {
    id: "blackwidow", title: "Black Widow", year: "2016", kind: "anchor", thread: "avengers", poster: "poster-blackwidow",
    hook: "Kisah perpisahan Natasha sekaligus perkenalan Yelena Belova dan Alexei.",
    characters: [
      { id: "natasha", note: "Menghancurkan Red Room yang dulu melatih para Widow." },
      { id: "yelena", note: "Adik angkat Natasha yang kelak meneruskan peran penting di tim New Avengers." },
      { id: "alexei", note: "Red Guardian, sosok ayah angkat mereka." },
      { id: "valentina", note: "Di post-credits, dia membohongi Yelena soal penyebab kematian Natasha." },
    ],
    terms: [{ term: "Red Room", plain: "Program rahasia Rusia yang mencuci otak anak perempuan menjadi pembunuh Widow." }],
    story: [
      "Natasha dan Yelena bekerja sama dengan keluarga angkat mereka, Alexei dan Melina, untuk menghancurkan markas Red Room dan membebaskan para Widow dari cuci otak.",
      "Adegan post-credits menjadi jembatan paling penting: Valentina memberi Yelena target baru, Clint Barton alias Hawkeye, dengan kebohongan bahwa Clint yang menyebabkan kematian Natasha.",
    ],
    ending: "Yelena berangkat memburu Clint dengan informasi palsu. Ini membuka langsung konflik di serial Hawkeye.",
    connects: [
      { to: "hawkeye", label: "Yelena memburu Clint" },
      { to: "thunderbolts", label: "Yelena dan Alexei jadi New Avengers" },
    ],
  },
  {
    id: "nowayhome", title: "Spider-Man: No Way Home", year: "2024", kind: "anchor", thread: "semesta", poster: "poster-nowayhome",
    hook: "Mantra Doctor Strange rusak, tiga Spider-Man bertemu, dan seluruh dunia melupakan Peter Parker.",
    characters: [
      { id: "peter", note: "Mengorbankan seluruh identitasnya demi menutup retakan multiverse." },
      { id: "strange", note: "Mantranya yang terganggu Peter menarik tamu dari semesta lain." },
    ],
    terms: [{ term: "Incursion", plain: "Tabrakan dua semesta yang bisa saling menghancurkan. Ancaman utama di balik Doomsday." }],
    story: [
      "Peter meminta Strange membuat dunia melupakan bahwa dirinya Spider-Man. Mantra itu rusak dan menarik para penjahat serta dua Spider-Man lain dari semesta berbeda. Setelah Bibi May tewas, Peter memilih solusi pahit: menghapus ingatan semua orang tentang Peter Parker, termasuk MJ dan Ned.",
      "Retakan antar-semesta berhasil ditutup, tetapi batas antar-dunia sudah terlanjur terbuka.",
    ],
    ending: "Peter hidup sendirian tanpa dikenal siapa pun. Empat tahun kemudian di Brand New Day, tekanan kesepian ini memicu perubahan besar pada tubuh dan kekuatannya.",
    connects: [
      { to: "strange2", label: "Strange menanggung akibatnya" },
      { to: "brandnewday", label: "Peter 4 tahun kemudian" },
    ],
  },
  {
    id: "xmen2000", title: "X-Men (2000)", year: "Bumi-10005 · 2000", kind: "anchor", thread: "semesta", poster: "poster-xmen2000",
    hook: "Pintu masuk semesta mutan Fox: tempat Xavier, Magneto, dan Wolverine pertama kali diperkenalkan.",
    characters: [
      { id: "xavier", note: "Professor X, pendiri sekolah para mutan." },
      { id: "magneto", note: "Magneto, sahabat lama Xavier yang memilih jalur perlawanan." },
      { id: "wolverine", note: "Logan bergabung dengan X-Men sambil mencari masa lalunya." },
    ],
    terms: [
      { term: "Mutan", plain: "Manusia yang lahir dengan gen X sehingga memiliki kekuatan sejak remaja. Di semesta Fox mereka ditakuti manusia biasa." },
      { term: "Cerebro", plain: "Mesin raksasa penguat telepati Professor X untuk mendeteksi dan melacak mutan di seluruh dunia." },
    ],
    story: [
      "Di semesta Fox yang terpisah dari MCU, para mutan hidup di tengah ketakutan manusia. Xavier mengajarkan perdamaian, sedangkan Magneto yakin mutan harus melawan. Wolverine dan Rogue terseret ke tengah konflik mereka.",
      "Bagi Doomsday, hal paling penting dari film ini adalah para tokohnya: Xavier, Magneto, Cyclops, dan mutan lain dari semesta ini akan berhadapan langsung dengan para Avengers.",
    ],
    ending: "Magneto ditahan di penjara plastik, Wolverine pergi mencari jati dirinya, dan tim inti X-Men terbentuk.",
    connects: [
      { to: "x2", label: "Lanjutannya: X2" },
      { to: "marvels", label: "Monica terdampar di semesta X-Men" },
    ],
  },
  {
    id: "shangchi", title: "Shang-Chi and the Legend of the Ten Rings", year: "2024", kind: "missed", thread: "bumi", poster: "poster-shangchi",
    hook: "Anak bos organisasi rahasia dipaksa pulang, dan gelang Ten Rings kini memancarkan sinyal misterius.",
    characters: [
      { id: "shangchi", note: "Tokoh utama yang kabur dari ayahnya dan bekerja sebagai tukang parkir di San Francisco.", isNew: true },
      { id: "wenwu", note: "Ayahnya sekaligus pemimpin Ten Rings asli, bukan aktor Mandarin palsu di Iron Man 3.", isNew: true },
    ],
    terms: [
      { term: "Ten Rings (gelang)", plain: "Sepuluh gelang logam ajaib di lengan yang memperpanjang usia pemakainya dan bisa dipakai sebagai senjata energi." },
      { term: "Ten Rings (organisasi)", plain: "Organisasi kriminal rahasia berusia ribuan tahun milik Wenwu." },
    ],
    story: [
      "Shang-Chi dilatih menjadi pembunuh sejak kecil, lalu kabur dan hidup biasa bersama sahabatnya Katy. Ayahnya, Wenwu, memanggilnya pulang karena mendengar suara mendiang istrinya dari balik gerbang desa mistis Ta Lo, padahal itu jebakan monster kuno Dweller-in-Darkness.",
      "Shang-Chi, Katy, dan adiknya Xialing melawan pasukan Wenwu serta monster tersebut dengan bantuan naga pelindung Ta Lo. Wenwu sadar dirinya ditipu, mengorbankan diri, lalu mewariskan gelang Ten Rings kepada Shang-Chi.",
    ],
    ending: "Shang-Chi memegang gelang Ten Rings. Di post-credits, Wong, Bruce Banner, dan Carol Danvers menemukan bahwa gelang itu sedang mengirim sinyal ke entitas misterius. Shang-Chi resmi bergabung menghadapi krisis Doomsday.",
    connects: [
      { to: "doomsday", label: "Shang-Chi dan sinyal gelang misterius" },
      { to: "eternals", label: "Sesama pahlawan baru era setelah Endgame" },
    ],
  },
  {
    id: "eternals", title: "Eternals", year: "2023", kind: "missed", thread: "bumi", poster: "poster-eternals",
    hook: "Sepuluh makhluk abadi ternyata menjaga telur Celestial raksasa di dalam Bumi yang hampir menetas.",
    characters: [
      { id: "sersi", note: "Eternal yang paling dekat dengan manusia dan memimpin tim setelah Ajak mati.", isNew: true },
      { id: "ikaris", note: "Eternal terkuat sekaligus yang paling setia pada misi asli Celestial.", isNew: true },
      { id: "arishem", note: "Celestial pencipta mereka, berukuran sebesar planet.", isNew: true },
    ],
    terms: [
      { term: "Celestial", plain: "Raksasa kosmik sebesar planet yang menciptakan galaksi. Mereka lahir dari dalam planet, sehingga planetnya hancur saat mereka menetas." },
      { term: "Eternal", plain: "Makhluk abadi ciptaan Celestial yang dikirim menjaga planet sampai Celestial di dalamnya siap lahir." },
      { term: "Deviant", plain: "Monster ciptaan Celestial yang lepas kendali dan menjadi musuh bebuyutan para Eternal." },
      { term: "Kenapa titiknya di 2023", plain: "Cerita Eternals membentang 7.000 tahun lewat kilas balik. Di peta, posisinya ditaruh pada kejadian utamanya sesudah Falcon (2023) saat Tiamut hampir menetas." },
    ],
    story: [
      "Selama 7.000 tahun, sepuluh Eternal melindungi Bumi dari monster Deviant tanpa boleh mencampuri urusan manusia, sehingga mereka tidak ikut melawan Thanos. Setelah Endgame, mereka tahu kenyataannya: Bumi adalah telur Celestial bernama Tiamut, dan energi Snap balik Hulk membuatnya hampir menetas.",
      "Para Eternal terpecah. Ikaris tetap patuh pada misi, sementara Sersi dan kawan-kawan memilih menyelamatkan umat manusia. Mereka menyatukan kekuatan untuk membekukan Tiamut menjadi patung batu raksasa di tengah samudra.",
    ],
    ending: "Bumi selamat, tetapi Arishem datang membawa Sersi dan dua Eternal lain untuk diadili. Dampak terbesarnya bagi film berikutnya: tubuh Tiamut yang membatu mengandung adamantium, logam yang diperebutkan di Brave New World.",
    connects: [
      { to: "bnw", label: "Adamantium dari tubuh Tiamut" },
      { to: "doomsday", label: "Arishem belum selesai mengadili" },
    ],
  },
  {
    id: "hawkeye", title: "Hawkeye", year: "Des 2024", kind: "missed", thread: "avengers", poster: "poster-hawkeye",
    hook: "Clint melatih penerusnya, Yelena datang menagih dendam, dan Kingpin resmi masuk MCU.",
    characters: [
      { id: "kate", note: "Pemanah muda yang memakai kostum Ronin lama Clint dan terseret ke konflik mafia.", isNew: true },
      { id: "yelena", note: "Datang memburu Clint karena dibohongi Valentina soal kematian Natasha." },
      { id: "kingpin", note: "Bos kriminal New York yang mengendalikan bisnis gelap di belakang ibu Kate.", isNew: true },
    ],
    terms: [{ term: "Ronin", plain: "Identitas gelap Clint saat memburu penjahat setelah keluarganya lenyap di Snap." }],
    story: [
      "Kate Bishop menemukan dan memakai kostum Ronin, membuat geng tracksuit memburunya. Clint yang ingin pulang merayakan Natal terpaksa melindunginya. Di balik semuanya berdiri Wilson Fisk alias Kingpin yang memanfaatkan ibu Kate.",
      "Yelena datang untuk membunuh Clint, tetapi akhirnya mengerti bahwa Natasha mengorbankan diri sendiri. Kate mengalahkan Kingpin dan ibunya ditahan polisi.",
    ],
    ending: "Kate menjadi partner resmi Clint sekaligus penerus Hawkeye. Kingpin ditembak Maya tetapi selamat, lalu berlanjut ke Echo dan menjadi wali kota New York di Daredevil: Born Again.",
    connects: [
      { to: "marvels", label: "Kamala merekrut Kate" },
      { to: "brandnewday", label: "New York jalanan: Kingpin, Punisher, Spider-Man" },
    ],
  },
  {
    id: "strange2", title: "Doctor Strange in the Multiverse of Madness", year: "2025", kind: "missed", thread: "doom", poster: "poster-strange2",
    hook: "Wanda yang dirusak Darkhold memburu America Chavez dan membantai para pahlawan semesta lain.",
    characters: [
      { id: "america", note: "Remaja yang mampu melompat antar-semesta; kekuatannya diincar Wanda.", isNew: true },
      { id: "wanda", note: "Terkorupsi Darkhold, berusaha mencuri kekuatan America demi hidup bersama anak-anaknya di semesta lain." },
      { id: "strange", note: "Melindungi America sambil menghadapi konsekuensi varian dirinya sendiri." },
    ],
    terms: [
      { term: "Illuminati", plain: "Dewan rahasia pahlawan terkuat di Bumi-838: ada Professor X, Captain Carter, Black Bolt, Mr. Fantastic varian, dan Captain Marvel varian." },
      { term: "Dreamwalking", plain: "Sihir terlarang Darkhold untuk merasuki tubuh varian diri sendiri di semesta lain." },
    ],
    story: [
      "America Chavez terlempar ke Bumi utama saat diburu monster kiriman Wanda. Wanda yang terpengaruh Darkhold ingin merebut kekuatan America, meski hal itu akan membunuhnya. Strange dan America kabur melintasi multiverse hingga ke Bumi-838, tempat Wanda merasuki variannya dan membantai hampir seluruh anggota Illuminati.",
      "Di kuil Gunung Wundagore, America akhirnya mengendalikan kekuatannya dan memperlihatkan bahwa anak-anak di semesta lain takut pada Wanda. Tersadar, Wanda menghancurkan semua salinan Darkhold di seluruh multiverse dan meruntuhkan kuil itu menimpa dirinya sendiri.",
    ],
    ending: "Wanda dianggap tewas tertimbun Wundagore, sementara America berlatih di Kamar-Taj. Strange menumbuhkan mata ketiga akibat memakai Darkhold, lalu penyihir Clea datang memperingatkan soal incursion. Reruntuhan Wundagore ini akan kembali penting di VisionQuest.",
    connects: [
      { to: "visionquest", label: "Doom mengangkat reruntuhan Wundagore" },
      { to: "agatha", label: "Anak Wanda ternyata hidup lagi" },
      { to: "doomsday", label: "Incursion yang harus dibayar" },
    ],
  },
  {
    id: "msmarvel", title: "Ms. Marvel", year: "2025", kind: "missed", thread: "avengers", poster: "poster-msmarvel",
    hook: "Pahlawan remaja Jersey City yang menjadi mutan pertama terkonfirmasi di semesta utama MCU.",
    characters: [
      { id: "kamala", note: "Remaja Pakistani-Amerika penggemar Captain Marvel; gelang buyutnya membangkitkan kekuatannya.", isNew: true },
      { id: "carol", note: "Idola Kamala yang muncul di adegan akhir saat mereka bertukar tempat." },
    ],
    terms: [
      { term: "Mutan (di MCU)", plain: "Manusia dengan mutasi genetik bawaan lahir. Kamala adalah yang pertama dikonfirmasi di Bumi-616." },
      { term: "Noor / dimensi cahaya", plain: "Dimensi asal energi gelang Kamala yang terhubung dengan leluhurnya." },
    ],
    story: [
      "Kamala memakai gelang warisan buyutnya dan mampu membentuk cahaya padat menjadi pijakan, perisai, hingga tinju raksasa. Dia diburu Departemen Damage Control dan klan leluhurnya yang ingin memakai gelang itu untuk pulang ke dimensi mereka.",
      "Kamala menyelami sejarah keluarganya saat pemisahan India-Pakistan, menutup retakan dimensi, dan diterima warga Jersey City sebagai pahlawan baru.",
    ],
    ending: "Sahabatnya Bruno menemukan mutasi genetik pada tubuh Kamala, menjadikannya mutan pertama MCU. Di adegan akhir, gelangnya menyala dan membuatnya bertukar tempat dengan Carol Danvers, langsung bersambung ke The Marvels.",
    connects: [
      { to: "marvels", label: "Bertukar tempat dengan Carol" },
      { to: "brandnewday", label: "Mutan lain muncul: Jean Grey" },
    ],
  },
  {
    id: "thor4", title: "Thor: Love and Thunder", year: "~2025", kind: "missed", thread: "bumi", poster: "poster-thor4",
    hook: "Jane menjadi Mighty Thor meski palunya menggerogoti hidupnya, dan Thor pulang sebagai ayah angkat Love.",
    characters: [
      { id: "jane", note: "Dipilih Mjolnir menjadi Mighty Thor saat menjalani kemoterapi kanker.", isNew: true },
      { id: "gorr", note: "Pembunuh dewa bersenjata pedang Necrosword.", isNew: true },
      { id: "thor", note: "Kehilangan Jane, lalu merawat Love, putri Gorr." },
    ],
    terms: [{ term: "Eternity", plain: "Entitas kosmik di pusat alam semesta yang mengabulkan satu permintaan bagi siapa pun yang mencapainya." }],
    story: [
      "Gorr membunuh para dewa satu per satu dan menculik anak-anak Asgard. Thor meminta bantuan Jane yang sudah menjadi Mighty Thor, tetapi setiap perubahan membuat palu Mjolnir menyedot sisa kekuatannya sehingga kankernya makin parah. Zeus menolak membantu dan malah mempermalukan Thor.",
      "Di gerbang Eternity, Gorr bersiap meminta semua dewa musnah. Thor dan Jane yang sekarat meyakinkannya memilih cinta: Gorr meminta putrinya, Love, dihidupkan kembali lalu wafat. Jane meninggal di pelukan Thor dan masuk Valhalla.",
    ],
    ending: "Thor mengasuh Love yang memiliki kekuatan kosmik dan bertualang bersamanya. Di post-credits, Zeus mengutus Hercules untuk memburu Thor. Versi Thor yang membawa tanggung jawab sebagai ayah inilah yang hadir di Doomsday.",
    connects: [{ to: "doomsday", label: "Thor dan Love menghadapi Doom" }],
  },
  {
    id: "wakanda", title: "Black Panther: Wakanda Forever", year: "2025", kind: "missed", thread: "bumi", poster: "poster-wakanda",
    hook: "T'Challa wafat, Shuri menjadi Black Panther baru, dan kerajaan bawah laut Talokan muncul.",
    characters: [
      { id: "shuri", note: "Berduka atas kakaknya, lalu berhasil menciptakan ulang ramuan Black Panther secara sintetis.", isNew: true },
      { id: "namor", note: "Raja Talokan yang mendesak Wakanda bersekutu melawan dunia permukaan.", isNew: true },
    ],
    terms: [
      { term: "Talokan", plain: "Kerajaan bawah laut keturunan Maya yang tersembunyi ratusan tahun dan kaya vibranium." },
      { term: "Vibranium", plain: "Logam paling kuat di Bumi yang kini diburu negara lain hingga ke dasar laut." },
    ],
    story: [
      "T'Challa meninggal karena penyakit yang gagal disembuhkan Shuri. Saat pencarian vibranium Amerika di dasar laut mengganggu Talokan, Namor menuntut Wakanda menyerahkan ilmuwan pembuat detektor vibranium, Riri Williams. Penolakan Wakanda memicu serangan Namor yang menewaskan Ratu Ramonda.",
      "Shuri membuat ulang tanaman hati secara sintetis, menjadi Black Panther, dan bertarung melawan Namor. Dia memilih berdamai alih-alih membunuh Namor, sehingga Wakanda dan Talokan resmi bersekutu.",
    ],
    ending: "Shuri menjadi Black Panther baru, sementara Namor tetap memerintah Talokan sebagai sekutu Wakanda. Di post-credits, terungkap T'Challa memiliki putra yang dibesarkan Nakia di Haiti. Shuri, M'Baku, dan Namor ikut berperang di Doomsday.",
    connects: [
      { to: "doomsday", label: "Wakanda dan Talokan ikut berperang" },
      { to: "bnw", label: "Dunia berebut logam super baru" },
    ],
  },
  {
    id: "quantumania", title: "Ant-Man and the Wasp: Quantumania", year: "~2026", kind: "missed", thread: "semesta", poster: "poster-quantumania",
    hook: "Keluarga Ant-Man tersedot ke Quantum Realm dan berhadapan dengan Kang yang ingin menaklukkan multiverse.",
    characters: [
      { id: "kang", note: "Varian He Who Remains yang dibuang ke Quantum Realm oleh para variannya sendiri.", isNew: true },
      { id: "scott", note: "Scott Lang bersama putrinya Cassie yang akhirnya menghentikan rencana kabur Kang." },
    ],
    terms: [
      { term: "Council of Kangs", plain: "Dewan ribuan varian Kang dari berbagai semesta yang mengawasi multiverse." },
    ],
    story: [
      "Alat pemetaan Quantum Realm buatan Cassie menyedot seluruh keluarga Lang dan Pym ke dunia kuantum. Di sana Kang sudah membangun kekaisaran dan memaksa Scott mengambil inti mesinnya agar bisa kabur dan menaklukkan multiverse, dengan klaim hanya dia yang mampu menghentikan perang antar-variannya.",
      "Scott dan Hope menghancurkan inti mesin tersebut sampai Kang tersedot ke dalamnya dan dianggap tewas. Keluarga Lang berhasil pulang ke Bumi.",
    ],
    ending: "Post-credits memperlihatkan rapat Council of Kangs serta cuplikan Victor Timely yang muncul di Loki S2. Meski ancaman utama multiverse kemudian diambil alih Doctor Doom, retakan multiverse yang diperingatkan Kang tetap terus membesar.",
    connects: [
      { to: "loki", label: "Varian Kang yang sama dari Loki" },
      { to: "doomsday", label: "Multiverse yang runtuh" },
    ],
  },
  {
    id: "gotg3", title: "Guardians of the Galaxy Vol. 3", year: "2026", kind: "missed", thread: "bumi", poster: "poster-gotg3",
    hook: "Perpisahan formasi lama Guardians saat menyelamatkan nyawa Rocket dan membuka masa lalunya.",
    characters: [
      { id: "rocket", note: "Koma di ambang kematian; seluruh misi tim adalah menyelamatkannya." },
      { id: "highevo", note: "Pencipta Rocket yang memperlakukannya sekadar objek eksperimen.", isNew: true },
    ],
    terms: [{ term: "Counter-Earth", plain: "Planet buatan High Evolutionary yang dihuni hewan-hewan hasil rekayasa mirip manusia." }],
    story: [
      "Serangan Adam Warlock di Knowhere membuat Rocket koma dengan pengaman mematikan di jantungnya. Para Guardians memburu kode pelepasnya sambil menguak masa kecil Rocket yang disiksa bersama tiga sahabat hewannya oleh High Evolutionary.",
      "Tim berhasil menyelamatkan Rocket, meruntuhkan markas High Evolutionary, dan membebaskan semua subjek percobaannya. Rocket memilih memaafkan masa lalunya tanpa membunuh penciptanya.",
    ],
    ending: "Formasi lama berpisah baik-baik: Rocket memimpin tim Guardians baru bersama Groot, Cosmo, Kraglin, dan Adam Warlock. Peter Quill pulang ke Bumi menemui kakeknya, Gamora kembali ke Ravagers, sedangkan Drax dan Mantis menetap di Knowhere.",
    connects: [{ to: "doomsday", label: "Pasukan luar angkasa Bumi" }],
  },
  {
    id: "marvels", title: "The Marvels", year: "2026", kind: "missed", thread: "semesta", poster: "poster-marvels",
    hook: "Kekuatan Carol, Monica, dan Kamala saling tertaut, lalu Monica terdampar di semesta X-Men.",
    characters: [
      { id: "carol", note: "Menghancurkan AI penguasa Kree dan dituding memicu perang saudara di planet mereka." },
      { id: "monica", note: "Kekuatan cahayanya terhubung langsung dengan Carol dan Kamala." },
      { id: "kamala", note: "Akhirnya bertarung satu tim bersama idolanya." },
    ],
    terms: [
      { term: "Kree dan Skrull", plain: "Dua bangsa alien yang terlibat konflik panjang sejak Captain Marvel." },
      { term: "Jump point", plain: "Gerbang lompatan antarbintang yang dirusak Dar-Benn untuk mencuri sumber daya planet lain." },
    ],
    story: [
      "Pemimpin Kree, Dar-Benn, memakai pasangan gelang Kamala untuk merobek ruang angkasa dan mencuri udara serta air dari planet lain demi memulihkan planetnya. Akibatnya, kekuatan Carol, Monica, dan Kamala saling terikat sehingga mereka bertukar posisi setiap memakai kekuatan.",
      "Mereka belajar bekerja sama mengalahkan Dar-Benn, tetapi robekan terakhir membuka celah menuju semesta lain. Monica menutup celah itu dari sisi seberang dan terjebak di sana.",
    ],
    ending: "Monica terbangun di rumah sakit semesta lain dan disambut Beast dari X-Men bersama versi lain ibunya. Ini jembatan resmi MCU menuju semesta X-Men. Sementara itu di Bumi, Kamala mulai merekrut pahlawan muda dimulai dari Kate Bishop.",
    connects: [
      { to: "dofp", label: "Semesta tempat Monica terdampar" },
      { to: "hawkeye", label: "Kamala merekrut Kate" },
      { to: "doomsday", label: "X-Men dan Avengers akhirnya bertemu" },
    ],
  },
];

NODES.push(
  {
    id: "firstclass", title: "X-Men: First Class", year: "Bumi-10005 · 1962", kind: "missed", thread: "semesta", poster: "poster-firstclass",
    hook: "Xavier dan Magneto muda awalnya sahabat, lalu berpisah karena cara mereka memandang manusia.",
    characters: [
      { id: "xavier", note: "Charles Xavier muda yang mengumpulkan mutan pertama dan masih percaya manusia bisa diajak hidup berdampingan." },
      { id: "magneto", note: "Erik Lehnsherr muda yang memburu pembunuh ibunya dan mulai memilih jalan perlawanan." },
    ],
    terms: [
      { term: "Hellfire Club", plain: "Kelompok mutan berpengaruh pimpinan Sebastian Shaw yang ingin memicu perang nuklir agar mutan berkuasa." },
      { term: "Krisis Rudal Kuba", plain: "Ketegangan nyata Amerika Serikat dan Uni Soviet pada 1962 yang di film ini dimanipulasi Sebastian Shaw." },
    ],
    story: [
      "Charles Xavier dan Erik Lehnsherr bekerja sama merekrut mutan muda untuk menghentikan Sebastian Shaw. Shaw ingin memanipulasi Amerika Serikat dan Uni Soviet sampai saling meluncurkan rudal nuklir, lalu membangun dunia baru yang dikuasai mutan.",
      "Erik akhirnya membunuh Shaw dan mengambil helm anti-telepatinya. Saat peluru yang dia belokkan mengenai Charles, persahabatan mereka runtuh: Charles memilih melindungi manusia, sedangkan Erik pergi bersama Mystique untuk melawan manusia.",
    ],
    ending: "Charles lumpuh dan membuka sekolah untuk mutan, sementara Erik menjadi Magneto. Perpecahan dua sahabat inilah akar konflik X-Men di semesta Fox.",
    connects: [
      { to: "origins", label: "Era berikutnya di branch Fox" },
      { to: "dofp", label: "Xavier dan Magneto muda kembali" },
    ],
  },
  {
    id: "origins", title: "X-Men Origins: Wolverine", year: "Bumi-10005 · 1979", kind: "missed", thread: "semesta", poster: "poster-origins",
    hook: "Asal-usul Logan: eksperimen Stryker melapisi tulangnya dengan adamantium dan menghapus ingatannya.",
    characters: [
      { id: "wolverine", note: "Logan muda yang awalnya bekerja untuk Stryker, lalu menjadi bahan eksperimen Weapon X." },
    ],
    terms: [
      { term: "Adamantium", plain: "Logam sangat keras yang dilapiskan ke kerangka Logan, termasuk cakarnya." },
      { term: "Weapon X", plain: "Program rahasia Stryker yang mengubah mutan menjadi senjata hidup." },
    ],
    story: [
      "Logan dan saudaranya, Victor Creed, hidup sangat lama berkat kemampuan penyembuhan mereka. Setelah bergabung dengan tim khusus Stryker, Logan keluar karena tidak tahan dengan kekerasan tim itu. Stryker lalu memanipulasinya lewat kematian palsu Kayla agar Logan mau mengikuti eksperimen adamantium.",
      "Logan kabur setelah tahu Stryker berniat menghapus ingatannya. Dia melawan Victor dan Weapon XI, versi Wade Wilson gagal yang diberi banyak kekuatan mutan sekaligus. Di akhir, peluru adamantium menembus kepalanya dan menghapus ingatan masa lalunya.",
    ],
    ending: "Logan kehilangan ingatan dan mulai hidup sebagai pengembara. Dari sinilah dia masuk ke X-Men (2000) tanpa tahu siapa Stryker sebenarnya.",
    connects: [
      { to: "xmen2000", label: "Logan tanpa ingatan bergabung" },
      { to: "x2", label: "Stryker kembali memburunya" },
    ],
  },
  {
    id: "x2", title: "X2: X-Men United", year: "Bumi-10005 · 2003", kind: "missed", thread: "semesta", poster: "poster-x2",
    hook: "Stryker menyerbu sekolah Xavier dan masa lalu adamantium Wolverine terungkap.",
    characters: [
      { id: "xavier", note: "Pemimpin X-Men yang diculik Stryker untuk memakai Cerebro melawan mutan." },
      { id: "magneto", note: "Terpaksa bekerja sama dengan X-Men melawan ancaman bersama." },
      { id: "wolverine", note: "Menemukan Stryker adalah orang yang melapisi tulangnya dengan adamantium." },
    ],
    terms: [],
    story: [
      "Jenderal William Stryker menyerbu sekolah Xavier dan menculik Professor X. Ia ingin memakai Cerebro untuk membunuh semua mutan, memaksa X-Men bekerja sama dengan Magneto.",
      "Wolverine menemukan Stryker adalah orang yang mengubahnya menjadi senjata. Jean Grey mengorbankan diri menahan banjir agar timnya bisa kabur, menyisakan bayangan Phoenix di permukaan air.",
    ],
    ending: "Jean dianggap gugur, tetapi kekuatan Phoenix di dalam dirinya mulai bangkit. Itu pintu masuk The Last Stand.",
    connects: [
      { to: "xmen2000", label: "Film X-Men sebelumnya" },
      { to: "x3", label: "Phoenix bangkit" },
    ],
  },
  {
    id: "x3", title: "X-Men: The Last Stand", year: "Bumi-10005 · 2006", kind: "missed", thread: "semesta", poster: "poster-x3",
    hook: "Obat penawar mutan memicu perang, sementara Jean Grey bangkit sebagai Phoenix.",
    characters: [
      { id: "xavier", note: "Gugur di tangan Jean yang dikuasai Phoenix." },
      { id: "magneto", note: "Memimpin Brotherhood melawan obat penawar mutan." },
      { id: "wolverine", note: "Satu-satunya yang bisa mendekati Jean dan menghentikannya." },
    ],
    terms: [
      { term: "Phoenix", plain: "Kekuatan dahsyat di dalam Jean Grey yang lepas kendali dan menghancurkan apa pun di sekitarnya." },
      { term: "Obat penawar mutan", plain: "Serum yang menghilangkan kekuatan mutan, dianggap ancaman oleh Magneto." },
    ],
    story: [
      "Pemerintah menemukan obat yang bisa menghilangkan gen mutan. Magneto menganggapnya awal pemusnahan dan mengumpulkan pasukan untuk menyerang fasilitas pembuatnya.",
      "Jean Grey kembali hidup sebagai Phoenix yang tidak stabil. Ia membunuh Cyclops dan Xavier, lalu bergabung dengan Magneto sebelum akhirnya kehilangan kendali sepenuhnya.",
    ],
    ending: "Wolverine terpaksa membunuh Jean. Timeline kelam ini nantinya diubah lewat Days of Future Past.",
    connects: [
      { to: "x2", label: "Kematian Jean di X2" },
      { to: "dofp", label: "Timeline ini direset" },
    ],
  },
  {
    id: "thewolverine", title: "The Wolverine", year: "Bumi-10005 · 2013", kind: "missed", thread: "semesta", poster: "poster-thewolverine",
    hook: "Logan yang berduka pergi ke Jepang dan untuk pertama kalinya kemampuan penyembuhannya hilang.",
    characters: [
      { id: "wolverine", note: "Masih dihantui kematian Jean dan sempat ingin berhenti hidup selamanya." },
      { id: "jeanfox", note: "Hanya muncul sebagai bayangan dalam mimpi dan rasa bersalah Logan." },
    ],
    terms: [
      { term: "Silver Samurai", plain: "Baju zirah robot raksasa berpedang adamantium yang dipakai Yashida untuk mencuri kemampuan Logan." },
    ],
    story: [
      "Setelah membunuh Jean di The Last Stand, Logan hidup menyendiri. Dia dipanggil ke Jepang oleh Yashida, prajurit yang dulu dia selamatkan dari bom atom Nagasaki. Yashida menawarkan mengambil kemampuan penyembuhan Logan agar Logan bisa menua dan mati seperti manusia biasa.",
      "Logan menolak, lalu dipaksa melindungi cucu Yashida, Mariko, dari yakuza dan keluarganya sendiri. Kemampuan penyembuhannya ternyata ditekan alat kecil di tubuhnya. Di akhir, Yashida yang masih hidup memakai zirah Silver Samurai untuk mencuri kekuatan Logan, tetapi Logan dan Mariko berhasil mengalahkannya.",
    ],
    ending: "Logan memilih terus hidup dan kembali menjadi pelindung. Di adegan post-credits, Xavier dan Magneto memperingatkannya soal senjata baru yang dibuat untuk memusnahkan mutan.",
    connects: [
      { to: "x3", label: "Duka setelah kematian Jean" },
      { to: "dofp", label: "Peringatan soal Sentinel" },
    ],
  },
  {
    id: "dofp", title: "X-Men: Days of Future Past", year: "Bumi-10005 · 1973/2023", kind: "missed", thread: "semesta", poster: "poster-dofp",
    hook: "Kesadaran Wolverine dikirim ke 1973 untuk mencegah mutan dimusnahkan Sentinel.",
    characters: [
      { id: "xavier", note: "Versi muda Xavier yang kehilangan harapan setelah sekolahnya tutup." },
      { id: "magneto", note: "Versi muda Magneto yang dipenjara karena dituduh membunuh Presiden Kennedy." },
      { id: "wolverine", note: "Kesadarannya dikirim ke tubuh mudanya di tahun 1973." },
    ],
    terms: [
      { term: "Sentinel", plain: "Robot pemburu mutan yang di masa depan hampir memusnahkan mutan dan manusia." },
      { term: "Reset timeline", plain: "Mengubah satu kejadian masa lalu sampai masa depan kelamnya tidak pernah terjadi." },
    ],
    story: [
      "Di masa depan, robot Sentinel memburu mutan sampai hampir punah. Kitty Pryde mengirim kesadaran Wolverine ke tahun 1973 untuk mencegah Mystique membunuh pencipta Sentinel, Bolivar Trask.",
      "Wolverine mengumpulkan Xavier dan Magneto muda. Mereka berhasil menghentikan Mystique di depan publik, membuktikan mutan bisa memilih menyelamatkan manusia.",
    ],
    ending: "Timeline berubah. Xavier, Cyclops, Jean, dan tim X-Men hidup kembali di semesta Fox yang baru, tempat Monica terdampar dan asal X-Men di Doomsday.",
    connects: [
      { to: "x3", label: "Timeline lama yang diubah" },
      { to: "marvels", label: "Monica bangun di semesta ini" },
      { to: "doomsday", label: "X-Men Fox bertemu Avengers" },
    ],
  },
  {
    id: "apocalypse", title: "X-Men: Apocalypse", year: "Bumi-10005 · 1983", kind: "missed", thread: "semesta", poster: "poster-apocalypse",
    hook: "Mutan pertama bangkit setelah ribuan tahun dan ingin menghancurkan dunia manusia.",
    characters: [
      { id: "xavier", note: "Diculik Apocalypse agar pikirannya bisa dipakai mengendalikan manusia di seluruh dunia." },
      { id: "magneto", note: "Kehilangan keluarga barunya, lalu direkrut Apocalypse sebagai salah satu pengikutnya." },
      { id: "jeanfox", note: "Jean muda yang kekuatannya jauh lebih besar daripada yang berani dia akui." },
    ],
    terms: [
      { term: "Empat Penunggang Kuda", plain: "Empat mutan pilihan Apocalypse yang kekuatannya dia tingkatkan untuk membantunya menghancurkan dunia." },
    ],
    story: [
      "En Sabah Nur, mutan pertama yang menganggap dirinya dewa, bangkit di Mesir pada 1983. Dia merekrut Magneto, Storm, Psylocke, dan Angel, lalu menculik Xavier untuk memakai telepatinya mengendalikan pikiran manusia dan meluncurkan senjata nuklir dunia ke luar angkasa.",
      "X-Men muda melawan Apocalypse di Kairo. Magneto akhirnya berbalik membantu mereka, dan Jean melepaskan kekuatan Phoenix di dalam dirinya untuk menghancurkan tubuh Apocalypse.",
    ],
    ending: "Sekolah Xavier dibangun ulang dan tim X-Men muda resmi terbentuk. Kekuatan Jean terbukti cukup besar untuk membunuh mutan yang dianggap dewa.",
    connects: [
      { to: "dofp", label: "Timeline baru setelah reset" },
      { to: "darkphoenix", label: "Kekuatan Jean makin besar" },
    ],
  },
  {
    id: "darkphoenix", title: "Dark Phoenix", year: "Bumi-10005 · 1992", kind: "missed", thread: "semesta", poster: "poster-darkphoenix",
    hook: "Jean menyerap kekuatan kosmik dan berubah menjadi ancaman bagi timnya sendiri.",
    characters: [
      { id: "jeanfox", note: "Menyerap kekuatan Phoenix saat misi luar angkasa dan mulai kehilangan kendali." },
      { id: "xavier", note: "Dulu menekan ingatan Jean soal kecelakaan orang tuanya, dan kebohongan itu menghancurkan kepercayaan Jean." },
      { id: "magneto", note: "Awalnya ingin membunuh Jean setelah Mystique gugur, lalu membantunya melawan alien." },
    ],
    terms: [
      { term: "Phoenix Force", plain: "Kekuatan kosmik sangat besar yang memilih Jean sebagai wadahnya dan memperkuat emosi serta kekuatannya." },
      { term: "D'Bari", plain: "Bangsa alien yang planetnya dihancurkan Phoenix Force dan datang ke Bumi untuk merebut kekuatan itu dari Jean." },
    ],
    story: [
      "Saat menyelamatkan astronot di luar angkasa, Jean menyerap kekuatan kosmik yang membuatnya jauh lebih kuat tetapi tidak stabil. Dia mengetahui Xavier selama ini menekan ingatan kecelakaan yang menewaskan ibunya. Dalam keadaan lepas kendali, Jean tanpa sengaja membunuh Mystique dan memecah tim X-Men.",
      "Alien bernama Vuk ingin memakai tubuh Jean untuk menguasai Phoenix Force. Jean akhirnya menyerap kekuatan itu sepenuhnya, menghancurkan Vuk, lalu menghilang ke langit sebagai sosok Phoenix.",
    ],
    ending: "Xavier pensiun dan sekolahnya diganti nama menjadi Jean Grey School. Ini penutup saga utama X-Men versi Fox.",
    connects: [
      { to: "apocalypse", label: "Phoenix pertama kali dilepas Jean" },
      { to: "deadpool1", label: "Branch Fox lanjut ke era Wade" },
    ],
  },
  {
    id: "deadpool1", title: "Deadpool", year: "Bumi-10005 · 2016", kind: "missed", thread: "semesta", poster: "poster-deadpool1",
    hook: "Wade Wilson menjadi Deadpool setelah eksperimen ilegal mengaktifkan gen mutannya.",
    characters: [
      { id: "deadpool", note: "Tentara bayaran yang bisa pulih dari luka apa pun, tetapi wajahnya rusak permanen.", isNew: true },
    ],
    terms: [
      { term: "Gen mutan laten", plain: "Gen tersembunyi yang dipaksa aktif lewat penyiksaan dan eksperimen." },
    ],
    story: [
      "Wade Wilson terkena kanker dan mengikuti program eksperimen ilegal yang menjanjikan kesembuhan. Gen mutannya aktif, memberinya kemampuan regenerasi luar biasa, tetapi wajahnya rusak parah.",
      "Wade menjadi Deadpool dan memburu Ajax, orang yang menyiksanya, sambil berusaha kembali ke Vanessa tanpa membuat dirinya terlihat.",
    ],
    ending: "Ajax gugur dan Vanessa menerima Wade apa adanya. Deadpool resmi lahir di semesta Fox.",
    connects: [
      { to: "deadpool2", label: "Lanjutan Wade" },
      { to: "dpw", label: "Wade menyeberang ke MCU" },
    ],
  },
  {
    id: "deadpool2", title: "Deadpool 2", year: "Bumi-10005 · 2018", kind: "missed", thread: "semesta", poster: "poster-deadpool2",
    hook: "Deadpool membentuk X-Force untuk melindungi Russell dari Cable.",
    characters: [
      { id: "deadpool", note: "Berusaha menjadi pahlawan setelah Vanessa gugur." },
      { id: "laura", note: "Tidak muncul di film ini; masa depannya terhubung lewat Logan dan Deadpool & Wolverine." },
    ],
    terms: [
      { term: "X-Force", plain: "Tim bentukan Deadpool yang hampir seluruh anggotanya gugur konyol saat terjun payung." },
      { term: "Cable", plain: "Prajurit dari masa depan yang kembali untuk membunuh Russell sebelum ia menjadi penjahat." },
    ],
    story: [
      "Setelah Vanessa gugur, Wade bergabung dengan X-Men dan mencoba menyelamatkan remaja mutan Russell. Cable datang dari masa depan untuk membunuh Russell karena versi dewasanya membunuh keluarga Cable.",
      "Wade membentuk X-Force, tetapi hampir semua anggotanya gugur. Ia akhirnya mengorbankan diri untuk membuktikan Russell masih bisa berubah, lalu Cable memakai perjalanan waktu terakhirnya untuk menyelamatkan Wade.",
    ],
    ending: "Wade memakai mesin waktu Cable untuk menyelamatkan Vanessa dan mengacak masa lalu. Kekacauan timeline itu ikut menarik perhatian TVA.",
    connects: [
      { to: "deadpool1", label: "Asal Wade" },
      { to: "dpw", label: "TVA menangkap Wade" },
    ],
  },
  {
    id: "newmutants", title: "The New Mutants", year: "Bumi-10005 · ~2020", kind: "missed", thread: "semesta", poster: "poster-newmutants",
    hook: "Lima remaja mutan dikurung di fasilitas rahasia dan ketakutan mereka mulai menjadi nyata.",
    characters: [
      { id: "dani", note: "Pendatang baru yang kekuatannya mewujudkan ketakutan terbesar orang di sekitarnya.", isNew: true },
    ],
    terms: [
      { term: "Essex Corporation", plain: "Perusahaan rahasia yang meneliti dan memburu mutan muda untuk dijadikan senjata." },
      { term: "Demon Bear", plain: "Beruang raksasa dari ketakutan dan trauma Dani yang akhirnya muncul secara nyata." },
    ],
    story: [
      "Dani Moonstar terbangun di fasilitas tertutup setelah tempat tinggalnya hancur. Dia dikurung bersama Rahne, Sam, Roberto, dan Illyana, remaja mutan yang masing-masing punya trauma dan kekuatan berbahaya. Dokter Reyes mengaku melatih mereka, tetapi sebenarnya bekerja untuk Essex Corporation.",
      "Kekuatan Dani membuat ketakutan mereka muncul sebagai makhluk dan kejadian nyata. Saat Reyes diperintah membunuh Dani, kelimanya bekerja sama melawan Demon Bear. Dani akhirnya berani menghadapi traumanya dan mengendalikan kekuatannya.",
    ],
    ending: "Kelima remaja itu bebas dan pergi bersama dari fasilitas Essex. Cerita mereka tidak pernah dilanjutkan.",
    connects: [
      { to: "logan", label: "Anak mutan juga diburu di masa depan" },
      { to: "deadpool2", label: "Era yang sama di branch Fox" },
    ],
  },
  {
    id: "logan", title: "Logan", year: "Bumi-10005 · 2029", kind: "missed", thread: "semesta", poster: "poster-logan",
    hook: "Logan yang menua melindungi Laura, anak kloningnya, dalam misi terakhir Wolverine asli.",
    characters: [
      { id: "wolverine", note: "Kekuatan penyembuhannya memudar dan adamantium di tubuhnya perlahan meracuninya." },
      { id: "laura", note: "Anak kloning Wolverine yang diburu perusahaan Transigen.", isNew: true },
      { id: "xavier", note: "Sudah sangat tua dan pikun; serangan telepatinya bisa melumpuhkan orang di sekitarnya." },
    ],
    terms: [
      { term: "Anchor being", plain: "Sosok penopang keberadaan satu semesta. Di Bumi-10005, sosok itu Wolverine." },
      { term: "Transigen", plain: "Perusahaan yang menciptakan anak-anak mutan sebagai senjata." },
    ],
    story: [
      "Di masa depan saat mutan hampir punah, Logan bekerja sebagai sopir dan merawat Xavier yang sakit. Ia dipaksa mengantar Laura, anak kloningnya, menjauh dari Transigen.",
      "Logan, Xavier, dan Laura diburu X-24, kloning Wolverine yang lebih muda dan brutal. Xavier gugur, lalu Logan memakai serum terakhir untuk melawan pasukan Transigen.",
    ],
    ending: "Logan gugur melindungi Laura dan anak-anak mutan. Kematian Wolverine asli ini permanen dan membuat semesta Fox mulai membusuk.",
    connects: [
      { to: "dofp", label: "Timeline Fox setelah reset" },
      { to: "dpw", label: "Kematian anchor being memicu krisis" },
    ],
  },
  {
    id: "dpw", title: "Deadpool & Wolverine", year: "2024", kind: "missed", thread: "semesta", poster: "poster-dpw",
    hook: "Wade menarik varian Wolverine gagal demi menyelamatkan semestanya, membuka akses resmi karakter Fox ke MCU.",
    characters: [
      { id: "deadpool", note: "Menolak tawaran TVA pindah sendirian ke MCU demi menyelamatkan orang-orang terdekatnya." },
      { id: "wolverine", note: "Varian Wolverine yang gagal menyelamatkan X-Men di dunianya dan akhirnya mengenakan kostum kuning klasik.", isNew: true },
      { id: "laura", note: "Laura versi dewasa yang ikut membantu mereka di Void." },
      { id: "gambit", note: "Gambit versi Channing Tatum yang terbuang di Void.", isNew: true },
    ],
    terms: [
      { term: "Void", plain: "Tempat pembuangan di ujung waktu untuk cabang yang dipangkas TVA, dikuasai Cassandra Nova." },
      { term: "Time Ripper", plain: "Mesin TVA yang mampu menghapus satu timeline secara instan." },
    ],
    story: [
      "TVA memberi tahu Wade bahwa semestanya membusuk sejak kematian Wolverine. Alih-alih pindah sendirian ke MCU, Wade mencuri alat TVA untuk mencari varian Wolverine pengganti dan malah membawa varian paling terpuruk. Keduanya dibuang ke Void, bertemu Laura, Gambit, Elektra, dan Blade, lalu melawan Cassandra Nova.",
      "Cassandra menyusup ke dunia Wade dan bersiap memakai Time Ripper untuk menghapus semua timeline. Wade dan Logan menghancurkan mesin itu bersama-sama dan berhasil selamat.",
    ],
    ending: "Semesta Wade berhenti membusuk, sementara varian Logan dan Laura ikut tinggal di sana. Jalur antara semesta Fox dan MCU kini resmi terbuka, dan TVA tidak lagi memangkas cabang timeline.",
    connects: [
      { to: "loki", label: "TVA yang sama dari Loki" },
      { to: "doomsday", label: "Karakter Fox bisa menyeberang" },
    ],
  },
  {
    id: "agatha", title: "Agatha All Along", year: "~2026", kind: "missed", thread: "doom", poster: "poster-agatha",
    hook: "Remaja misterius itu ternyata Billy Maximoff, dan Agatha gugur lalu menjadi hantu pendampingnya.",
    characters: [
      { id: "agatha", note: "Berusaha merebut kembali kekuatan sihirnya yang dulu diambil Wanda." },
      { id: "billy", note: "Remaja yang membebaskan Agatha, ternyata jiwa Billy anak Wanda di tubuh William Kaplan.", isNew: true },
    ],
    terms: [
      { term: "Witches' Road", plain: "Jalan ujian mistis bagi para penyihir yang ternyata terwujud dari kekuatan sihir Billy sendiri." },
      { term: "Sigil", plain: "Mantra penyembunyi identitas Billy dari semua penyihir, termasuk dirinya sendiri." },
    ],
    story: [
      "Seorang remaja membebaskan Agatha dari mantra Wanda dan memaksanya memimpin perjalanan menyusuri Witches' Road bersama coven penyihir buangan. Ujian di jalan itu merenggut nyawa sebagian anggota mereka.",
      "Terungkap remaja itu adalah Billy Maximoff yang jiwanya masuk ke tubuh William Kaplan saat Hex Westview runtuh. Di akhir, Agatha memilih mengorbankan diri menghadapi Death demi menyelamatkan Billy.",
    ],
    ending: "Agatha tewas lalu kembali sebagai hantu yang membimbing Billy. Billy pun berangkat mencari kembarannya, Tommy, yang jiwanya juga hidup kembali di tubuh remaja lain. Pencarian ini berlanjut di VisionQuest.",
    connects: [
      { to: "visionquest", label: "Billy, Tommy, dan Vision reuni" },
      { to: "wandavision", label: "Anak-anak Wanda dari Hex" },
    ],
  },
  {
    id: "bnw", title: "Captain America: Brave New World", year: "~2026", kind: "missed", thread: "avengers", poster: "poster-bnw",
    hook: "Sam menghadapi Presiden Ross yang berubah menjadi Red Hulk, adamantium resmi masuk MCU, dan ancaman semesta lain diperingatkan.",
    characters: [
      { id: "sam", note: "Captain America tanpa serum yang kini mengandalkan sayap vibranium Wakanda." },
      { id: "ross", note: "Presiden AS yang diam-diam mengonsumsi obat gamma racikan Sterns hingga berubah menjadi Red Hulk.", isNew: true },
      { id: "sterns", note: "Samuel Sterns dari The Incredible Hulk (2008), dalang di balik krisis adamantium dan Red Hulk.", isNew: true },
      { id: "joaquin", note: "Falcon baru yang mendampingi Sam di lapangan." },
    ],
    terms: [
      { term: "Adamantium (di MCU)", plain: "Logam super kuat dari tubuh Celestial Tiamut di samudra yang kini diperebutkan negara-negara dunia." },
      { term: "Celestial Island", plain: "Tubuh Tiamut yang membatu di samudra dan menjadi sumber tambang adamantium." },
    ],
    story: [
      "Presiden Ross mendorong perjanjian internasional pembagian adamantium dari Celestial Island. Namun Samuel Sterns, ilmuwan yang dulu dikurung Ross, memanipulasi berbagai pihak lewat kendali pikiran untuk menghancurkan reputasi Ross. Obat jantung Ross ternyata sudah dicampur radiasi gamma oleh Sterns.",
      "Ross kehilangan kendali di Gedung Putih dan berubah menjadi Red Hulk. Sam menahannya dengan sayap vibranium dan empati hingga Ross sadar dan menyerahkan diri.",
    ],
    ending: "Ross dipenjara di Raft, perjanjian adamantium berjalan, dan Sam mulai membentuk tim Avengers baru. Di post-credits, Sterns di dalam sel memperingatkan Sam bahwa ada kekuatan dari dunia lain yang sedang datang menuju Bumi mereka, sinyal langsung menuju Doomsday.",
    connects: [
      { to: "eternals", label: "Adamantium dari Tiamut" },
      { to: "thunderbolts", label: "Dua tim berebut nama Avengers" },
      { to: "doomsday", label: "Peringatan Sterns dan Avengers pimpinan Sam" },
    ],
  },
  {
    id: "thunderbolts", title: "Thunderbolts*", year: "~2027", kind: "missed", thread: "avengers", poster: "poster-thunderbolts",
    hook: "Para antihero yang dijebak saling membunuh malah bersatu dan diumumkan sebagai The New Avengers.",
    characters: [
      { id: "yelena", note: "Jantung emosional tim yang membantu Bob keluar dari kegelapan Void." },
      { id: "bob", note: "Pria biasa yang dijadikan Sentry oleh proyek rahasia Valentina, dengan sisi gelap bernama Void.", isNew: true },
      { id: "valentina", note: "Direktur CIA yang menjebak mereka demi menutupi jejak proyek Sentry." },
      { id: "bucky", note: "Anggota kongres yang ikut membongkar permainan Valentina." },
      { id: "walker", note: "John Walker alias U.S. Agent." },
      { id: "alexei", note: "Red Guardian, ayah angkat Yelena." },
      { id: "ghost", note: "Ava Starr alias Ghost." },
    ],
    terms: [
      { term: "Sentry / Void", plain: "Sentry adalah manusia super berkekuatan setara sejuta matahari, sedangkan Void adalah sisi gelap Bob yang menelan orang ke dalam trauma mereka." },
      { term: "New Avengers", plain: "Arti tanda bintang (*) di judul film: Valentina mengumumkan tim ini sebagai The New Avengers, memicu sengketa nama dengan Sam Wilson." },
    ],
    story: [
      "Valentina menjebak Yelena, Walker, Ghost, dan Taskmaster di satu fasilitas agar saling membunuh dan menghapus bukti proyek Sentry. Mereka sadar sedang dijebak, lalu kabur bersama Bob sambil dibantu Alexei dan Bucky.",
      "Bob bangkit sebagai Sentry, tetapi sisi gelapnya, Void, mengambil alih dan menelan New York dalam ruang trauma. Yelena dan timnya tidak mengalahkannya lewat pertarungan fisik; mereka masuk ke kegelapan itu untuk menemani Bob keluar dari rasa kesepiannya.",
    ],
    ending: "Valentina membalikkan keadaan di depan pers dengan mengumumkan mereka sebagai The New Avengers. Di post-credits 14 bulan kemudian (tepat sebelum Doomsday), mereka sudah bermarkas di menara Avengers saat Sam menggugat nama tim, lalu sebuah kapal antardimensi berlogo angka 4 memasuki atmosfer Bumi.",
    connects: [
      { to: "ff", label: "Kapal berlogo 4 itu milik Fantastic Four" },
      { to: "bnw", label: "Avengers Sam vs New Avengers" },
      { to: "doomsday", label: "Berakhir tepat menjelang Doomsday" },
    ],
  },
  {
    id: "ff", title: "The Fantastic Four: First Steps", year: "Bumi-828 · 1964", kind: "missed", thread: "doom", poster: "poster-ff",
    hook: "Di Bumi retro 1964, Galactus menuntut bayi Franklin demi menyisakan planet mereka, lalu Doctor Doom muncul di kamar Franklin.",
    characters: [
      { id: "reed", note: "Ilmuwan paling jenius di Bumi-828 dengan tubuh elastis.", isNew: true },
      { id: "sue", note: "Mampu menghilang dan membuat perisai medan gaya; ibu Franklin.", isNew: true },
      { id: "johnny", note: "Adik Sue yang tubuhnya bisa menyala api dan terbang.", isNew: true },
      { id: "ben", note: "Sahabat Reed bertubuh batu oranye raksasa.", isNew: true },
      { id: "galactus", note: "Entitas kosmik pemakan planet yang mengincar Bumi-828 dan Franklin.", isNew: true },
      { id: "franklin", note: "Bayi Reed dan Sue yang memiliki kekuatan kosmik setara dewa.", isNew: true },
      { id: "doom", note: "Penguasa Latveria di Bumi-828 yang muncul di post-credits; musuh utama Doomsday.", isNew: true },
    ],
    terms: [
      { term: "Earth-828", plain: "Semesta retro-futuristis 1960-an tempat Fantastic Four menjadi satu-satunya tim pahlawan, sekaligus asal Doctor Doom." },
      { term: "Silver Surfer", plain: "Utusan Galactus versi Shalla-Bal yang awalnya menandai Bumi-828 sebelum akhirnya berbalik membantu." },
    ],
    story: [
      "Reed, Sue, Johnny, dan Ben adalah pahlawan kebanggaan Bumi-828. Utusan Galactus datang memperingatkan bahwa planet mereka akan dimakan, kecuali mereka menyerahkan bayi Franklin yang kekuatannya bisa memuaskan lapar Galactus. Mereka menolak, meski publik sempat marah.",
      "Rencana Reed memindahkan Bumi lewat teleportasi terpotong kedatangan Galactus. Sue mengerahkan seluruh tenaganya mendorong Galactus ke portal hingga dirinya gugur, lalu Franklin menghidupkan ibunya kembali. Galactus terlempar ke ujung semesta.",
    ],
    ending: "Keluarga ini utuh dan kekuatan kosmik Franklin terbukti mampu menghidupkan orang mati. Di post-credits, Sue memergoki pria bertopeng besi berjubah hijau, Doctor Doom, duduk tenang bersama Franklin yang tangannya menyentuh wajah Doom. Kapal mereka kelak muncul di Bumi utama pada akhir Thunderbolts*.",
    connects: [
      { to: "thunderbolts", label: "Kapal mereka tiba di Bumi utama" },
      { to: "doomsday", label: "Doom mengincar kekuatan Franklin" },
    ],
  },
  {
    id: "brandnewday", title: "Spider-Man: Brand New Day", year: "~2028", kind: "missed", thread: "avengers", poster: "poster-brandnewday",
    hook: "Empat tahun setelah dunia melupakan Peter, tubuhnya berevolusi dan mutan Jean Grey muncul di New York.",
    characters: [
      { id: "peter", note: "Hidup sendirian sebagai Spider-Man penuh waktu; tubuhnya mulai membentuk jaring organik dan agresi liar." },
      { id: "jean", note: "Mutan telepati muda di semesta utama MCU yang mencari saudaranya.", isNew: true },
      { id: "punisher", note: "Frank Castle yang resmi masuk film MCU dan turun tangan dengan cara brutal.", isNew: true },
      { id: "banner", note: "Membantu Peter dengan alat penekan, tetapi kendalinya atas Hulk ikut retak." },
      { id: "yelena", note: "Membantu Peter membongkar eksperimen gelap Damage Control." },
    ],
    terms: [
      { term: "Damage Control (DODC)", plain: "Badan pemerintah pembersih sisa pertempuran yang diam-diam melakukan eksperimen pada mutan." },
      { term: "Inhibitor", plain: "Alat penekan kekuatan yang dipakai Peter menahan mutasinya dan Banner menahan Hulk." },
    ],
    story: [
      "Empat tahun setelah No Way Home, Peter hidup tanpa dikenal siapa pun. Tekanan dan kesepian memicu evolusi kekuatannya berupa jaring organik serta emosi yang makin sulit dikendalikan, sehingga dia meminta bantuan Bruce Banner.",
      "Fasilitas Damage Control diserang sosok yang mampu merasuki tubuh orang lain, termasuk Hulk dan Punisher. Pelakunya Jean Grey, mutan muda yang memburu kebenaran soal kematian saudaranya akibat eksperimen senjata Damage Control. Peter sempat keliru menyerahkan Jean, lalu berbalik menyelamatkannya.",
      "Saat gelombang telepati Jean membekukan sebagian New York, Peter memilih empati dengan membuka kenangan tentang Bibi May dan menahan peluru Punisher demi melindungi Jean.",
    ],
    ending: "Jean meninggalkan kota, MJ membaca surat lama Peter tapi belum bisa mencintai orang yang tidak dia ingat, sedangkan Ned tiba-tiba memanggil nama Peter saat jabat tangan lama mereka. Di post-credits, pelacak Ned mendeteksi sinyal Spider-Man jauh di luar angkasa melewati Bulan, dan Hulk liar dalam diri Banner mulai bangkit lagi.",
    connects: [
      { to: "nowayhome", label: "Akibat mantra penghapus ingatan" },
      { to: "msmarvel", label: "Mutan kedua di semesta utama" },
      { to: "doomsday", label: "Spider-Man di luar angkasa dan Hulk yang retak" },
    ],
  },
  {
    id: "visionquest", title: "VisionQuest", year: "~2028", kind: "missed", thread: "doom", poster: "poster-visionquest",
    hook: "Penutup trilogi WandaVision: Vision berdamai dengan Ultron, reuni bersama anak-anaknya, lalu Doom membangunkan Wanda.",
    characters: [
      { id: "vision", note: "White Vision yang membawa ingatan lama tetapi belajar merasakan emosinya lagi." },
      { id: "ultron", note: "Ternyata masih hidup sebagai persona AI di dalam kepala Vision." },
      { id: "tommy", note: "Kembaran Billy yang hidup kembali sebagai remaja super cepat di London.", isNew: true },
      { id: "billy", note: "Reuni dengan ayah dan saudara kembarnya di akhir cerita." },
      { id: "doom", note: "Muncul di post-credits untuk membangunkan Wanda di Wundagore." },
    ],
    terms: [
      { term: "Mindspace", plain: "Ruang batin dalam pikiran Vision tempat persona AI lama Tony Stark tinggal: J.A.R.V.I.S., F.R.I.D.A.Y., E.D.I.T.H., dan Ultron." },
      { term: "Synthezoid", plain: "Makhluk sintetis berkesadaran penuh seperti Vision dan Ultron, yang akarnya lebih tua dari proyek Tony Stark." },
    ],
    story: [
      "Vision hidup menyamar sambil mencoba berdamai dengan ingatan lamanya. Dia diburu pemburu bayaran Paladin atas pesanan sosok misterius bernama The Client, lalu bertemu Tommy yang ternyata membawa jiwa putranya. Di dalam kepalanya, Ultron terus mengusiknya.",
      "The Client ternyata Virgil Horton, cucu pencipta synthezoid pertama, yang ingin memindahkan kesadarannya ke tubuh Vision. Setelah kekasih AI-nya Jocasta terancam, Ultron membunuh Virgil dan hampir memusnahkan manusia dengan badai nanobot. Vision menghentikannya tanpa kekerasan dengan mengurung Ultron dalam ratusan episode sitkom batin hingga Ultron sadar dan mundur.",
    ],
    ending: "Vision kembali utuh dan menuju Eastview bersama Tommy untuk menemui Billy. Di mid-credits, Ultron diam-diam menyimpan data Jocasta. Di post-credits paling krusial, Doctor Doom mendatangi reruntuhan Gunung Wundagore dan membangunkan Wanda dengan ucapan bahwa kekuatannya akan menjadi miliknya.",
    connects: [
      { to: "strange2", label: "Reruntuhan Wundagore yang sama" },
      { to: "agatha", label: "Billy menemukan Tommy" },
      { to: "doomsday", label: "Doom membangunkan Scarlet Witch" },
    ],
  },
  {
    id: "doomsday", title: "Avengers: Doomsday", year: "Desember 2026", kind: "doomsday", thread: "doom", poster: "poster-doomsday",
    hook: "Puncak Multiverse Saga sebelum Secret Wars (2027). Tanpa spoiler ending, hanya premis resmi dan posisi semua faksi.",
    characters: [
      { id: "doom", note: "Victor von Doom dari Bumi-828, diperankan Robert Downey Jr. Bukan varian Tony Stark, melainkan penguasa Latveria yang menguasai sains dan sihir gelap." },
      { id: "steve", note: "Steve Rogers kembali beraksi (mengambil peran Nomad) setelah hidup di masa lalu bersama Peggy Carter." },
      { id: "reed", note: "Reed Richards dan keluarga Fantastic Four dari Bumi-828." },
      { id: "sam", note: "Sam Wilson memimpin tim Avengers versinya." },
      { id: "yelena", note: "Yelena Belova dan tim New Avengers dari Thunderbolts*." },
      { id: "xavier", note: "Professor X, Magneto, Cyclops, Beast, dan Gambit dari semesta X-Men Fox." },
      { id: "loki", note: "Loki menjaga pohon timeline di ujung waktu." },
    ],
    terms: [
      { term: "Tiga Bumi", plain: "Earth-616 (Avengers, New Avengers, Wakanda, Talokan), Earth-828 (Fantastic Four dan Doom), serta Earth-10005 (X-Men Fox)." },
    ],
    story: [
      "Premis resmi Marvel: sekitar 14 bulan setelah Thunderbolts*, multiverse mulai runtuh. Para pahlawan dari tiga Bumi, termasuk Avengers pimpinan Sam Wilson, New Avengers, Wakanda dan Talokan, Thor, Shang-Chi, Steve Rogers, Fantastic Four, hingga X-Men Fox, terpaksa bersatu menghadapi Doctor Doom.",
      "Ringkasan bekal dari seluruh peta ini: Doom sudah mendekati bayi Franklin Richards dan membangunkan Wanda di Wundagore. Kapal Fantastic Four tiba di Bumi-616 saat dua tim Avengers masih berselisih nama. Monica masih di semesta X-Men, kendali Hulk retak, Spider-Man terdeteksi di luar angkasa, dan gelang Shang-Chi memancarkan sinyal misterius.",
    ],
    ending: "Plot dan ending film ini sengaja tidak dibocorkan. Ceritanya akan berlanjut langsung ke Avengers: Secret Wars pada Desember 2027.",
    connects: [
      { to: "thunderbolts", label: "Berawal 14 bulan setelah ini" },
      { to: "ff", label: "Doom dan Franklin dari Bumi-828" },
      { to: "visionquest", label: "Doom membangunkan Wanda" },
    ],
  },
);

Object.assign(CHARACTERS, {
  tony: { id: "tony", name: "Tony Stark / Iron Man", actor: "Robert Downey Jr.", img: "char-tony", who: "Pendiri Avengers yang mati di Endgame. Wajahnya sama dengan Doctor Doom, tapi orangnya berbeda." },
  steve: { id: "steve", name: "Steve Rogers / Captain America", actor: "Chris Evans", img: "char-steve", who: "Captain America pertama yang pensiun ke masa lalu bersama Peggy dan mewariskan perisai ke Sam. Kembali muncul di Avengers: Doomsday." },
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
  { id: "ironman", title: "Iron Man", year: "~2010", kind: "anchor", thread: "avengers", poster: "poster-ironman", hook: "Awal MCU: Tony Stark membuat armor di gua dan mengaku \"I am Iron Man\".", characters: [{ id: "tony", note: "Miliarder pembuat senjata yang berubah jadi pahlawan.", isNew: true }, { id: "pepper", note: "Asisten yang jadi orang paling dia percaya.", isNew: true }], terms: [{ term: "Arc reactor", plain: "Reaktor kecil di dada Tony yang menahan pecahan peluru agar tidak masuk jantung, sekaligus sumber tenaga armornya." }], story: ["Tony diculik kelompok teroris yang memakai senjatanya sendiri. Di gua dia membuat armor kasar bersama Yinsen, kabur, lalu menutup divisi senjata perusahaannya dan menyempurnakan armor Iron Man.", "Rekan bisnisnya, Obadiah Stane, ternyata dalang penculikan dan membangun armor raksasa Iron Monger. Tony mengalahkannya dengan bantuan Pepper."], ending: "Di konferensi pers Tony membuang naskah alibi dan mengaku dirinya Iron Man. Di post-credits, Nick Fury datang bicara soal Avengers Initiative.", connects: [{ to: "avengers1", label: "Inisiatif Avengers dimulai" }, { to: "ironman2", label: "Akibat pengakuan Tony" }] },
  { id: "hulk2008", title: "The Incredible Hulk", year: "~2011", kind: "anchor", thread: "avengers", poster: "poster-hulk2008", hook: "Bruce Banner diburu militer; darahnya menciptakan Abomination dan kelak memicu Red Hulk.", characters: [{ id: "banner", note: "Ilmuwan yang berubah jadi Hulk saat marah.", isNew: true }, { id: "ross", note: "Jenderal yang memburu Hulk bertahun-tahun.", isNew: true }, { id: "sterns", note: "Ilmuwan yang kepalanya terkena darah Banner." }], terms: [{ term: "Radiasi gamma", plain: "Energi yang mengubah Banner jadi Hulk dan bisa mengubah orang lain jadi monster gamma." }], story: ["Banner bersembunyi di Brasil sambil mencari obat, tapi Ross menemukannya. Prajurit Emil Blonsky disuntik serum dan darah Banner sampai berubah jadi Abomination yang mengamuk di Harlem.", "Hulk mengalahkan Abomination dan kabur lagi. Samuel Sterns yang membantu Banner terkena tetesan darah gamma di luka kepalanya."], ending: "Banner belajar mengendalikan amarahnya di pegunungan. Sterns dan Ross kembali membawa dampak besar di Brave New World.", connects: [{ to: "bnw", label: "Sterns dan Ross menagih masa lalu" }, { to: "avengers1", label: "Hulk direkrut Avengers" }] },
  { id: "ironman2", title: "Iron Man 2", year: "~2011", kind: "anchor", thread: "avengers", poster: "poster-ironman2", hook: "Tony sekarat karena reaktornya, Natasha menyusup, dan War Machine lahir.", characters: [{ id: "tony", note: "Menyembunyikan penyakitnya sambil terus berulah." }, { id: "natasha", note: "Agen S.H.I.E.L.D. yang menyamar jadi asisten Tony.", isNew: true }], terms: [{ term: "Palladium", plain: "Bahan reaktor Tony yang perlahan meracuninya sampai dia menemukan unsur baru peninggalan ayahnya." }], story: ["Tony tahu reaktor di dadanya meracuni darahnya. Musuh lama ayahnya, Ivan Vanko, menyerang dengan cambuk listrik, sementara saingannya Justin Hammer membuat pasukan drone.", "Tony menemukan unsur baru dari maket pameran ayahnya, sembuh, lalu bersama Rhodey dalam armor War Machine mengalahkan Vanko dan drone Hammer."], ending: "S.H.I.E.L.D. menilai Tony hanya cocok jadi konsultan, bukan anggota Avengers. Di post-credits, palu Thor ditemukan di gurun New Mexico.", connects: [{ to: "thor1", label: "Palu di gurun" }, { to: "avengers1", label: "Tony tetap dipanggil" }] },
  { id: "thor1", title: "Thor", year: "~2011", kind: "anchor", thread: "bumi", poster: "poster-thor1", hook: "Thor dibuang ke Bumi, Loki tahu asal-usulnya, dan Jane Foster diperkenalkan.", characters: [{ id: "thor", note: "Pangeran Asgard sombong yang harus belajar rendah hati.", isNew: true }, { id: "jane", note: "Astrofisikawan yang menemukan Thor di gurun." }, { id: "loki", note: "Adik Thor yang ternyata anak raksasa es." }], terms: [{ term: "Bifrost", plain: "Jembatan pelangi penghubung Asgard ke sembilan dunia, termasuk Bumi." }], story: ["Thor menyerang Jotunheim tanpa izin dan dibuang Odin ke Bumi tanpa kekuatan. Palunya, Mjolnir, hanya bisa diangkat oleh yang layak. Di Bumi dia belajar berkorban demi orang lain.", "Loki yang tahu dirinya anak Laufey merebut takhta, mengirim Destroyer membunuh Thor, lalu mencoba menghancurkan Jotunheim. Thor menghentikannya dengan menghancurkan Bifrost, sementara Loki jatuh ke kehampaan."], ending: "Thor kembali layak mengangkat Mjolnir, tapi terpisah dari Jane. Loki selamat dan bertemu Thanos, menjadi awal konflik The Avengers.", connects: [{ to: "avengers1", label: "Loki kembali membawa pasukan" }, { to: "thor2", label: "Jane dan Thor bertemu lagi" }] },
  { id: "cap1", title: "Captain America: The First Avenger", year: "1943–45", kind: "anchor", thread: "avengers", poster: "poster-cap1", hook: "Steve Rogers jadi Captain America di Perang Dunia II lalu membeku selama 70 tahun.", characters: [{ id: "steve", note: "Pria kurus berhati besar yang dipilih menerima serum super soldier.", isNew: true }, { id: "peggy", note: "Agen SSR, cinta pertama Steve.", isNew: true }, { id: "bucky", note: "Sahabat Steve yang jatuh dari kereta." }], terms: [{ term: "Tesseract", plain: "Kubus biru berisi Space Stone; Red Skull memakainya sebagai sumber senjata Hydra." }, { term: "Kenapa titiknya di 1943–45", plain: "Rentang film ini panjang karena Steve membeku lalu bangun di zaman modern. Di peta, titiknya ditaruh di kejadian utamanya (1943–45); momen bangunnya jadi jembatan ke The Avengers." }], story: ["Steve yang berkali-kali ditolak tentara dipilih Dr. Erskine karena hatinya. Serum mengubahnya menjadi Captain America dan dia memimpin perlawanan terhadap Hydra pimpinan Red Skull.", "Bucky jatuh dari kereta dan dianggap mati. Steve menabrakkan pesawat Hydra ke Arktik demi menyelamatkan kota, membeku, lalu bangun 70 tahun kemudian."], ending: "Steve bangun di zaman modern saat semua kenalannya sudah tua atau tiada. Tesseract ditemukan kembali oleh S.H.I.E.L.D.", connects: [{ to: "avengers1", label: "Steve bangun dan direkrut" }, { to: "cap2", label: "Bucky ternyata hidup" }] },
  { id: "avengers1", title: "The Avengers", year: "2012", kind: "anchor", thread: "avengers", poster: "poster-avengers1", hook: "Enam pahlawan pertama bersatu melawan Loki dan pasukan Chitauri di New York.", characters: [{ id: "tony", note: "Hampir mengorbankan diri menutup portal." }, { id: "steve", note: "Memimpin tim di pertempuran New York." }, { id: "loki", note: "Membawa pasukan Chitauri dari Thanos." }], terms: [{ term: "Chitauri", plain: "Pasukan alien pinjaman Thanos yang menyerang New York lewat portal Tesseract." }], story: ["Loki mencuri Tesseract dan mencuci otak Clint serta Erik Selvig. Fury mengumpulkan Tony, Steve, Bruce, Natasha, Thor, dan Clint yang baru sadar. Mereka sempat bentrok dulu sebelum bisa kompak.", "Di pertempuran New York, Tony menerbangkan nuklir ke portal dan hampir mati. Hulk membanting Loki sampai tak berdaya."], ending: "Avengers resmi terbentuk, Loki dibawa ke Asgard, dan Tesseract disimpan di sana. Saat Avengers masa depan kembali ke momen 2012 ini di Endgame, varian Loki kabur membawa Tesseract dan memicu cabang serial Loki.", connects: [{ to: "aou", label: "Tim ini retak dari dalam" }, { to: "loki", label: "Cabang Loki 2012 lahir di sini" }, { to: "infinitywar", label: "Thanos datang sendiri" }] },
  { id: "ironman3", title: "Iron Man 3", year: "2012", kind: "anchor", thread: "avengers", poster: "poster-ironman3", hook: "Tony trauma pasca-New York; Mandarin ternyata aktor bayaran, dalangnya Aldrich Killian.", characters: [{ id: "tony", note: "Kena serangan panik dan sulit tidur." }, { id: "pepper", note: "Sempat diberi kekuatan Extremis." }], terms: [{ term: "Extremis", plain: "Virus yang membuat tubuh menyembuhkan diri dan memanas ekstrem, tapi berisiko meledak." }], story: ["Tony yang trauma membuat puluhan armor dan menantang teroris Mandarin, yang kemudian menghancurkan rumahnya. Dia terdampar tanpa armor dan menyelidiki sendiri bersama anak kecil bernama Harley.", "Mandarin ternyata aktor Trevor Slattery; dalang aslinya Aldrich Killian dengan pasukan Extremis. Tony mengalahkannya dengan seluruh armada armornya dan menyelamatkan Pepper."], ending: "Tony menjalani operasi pengangkatan pecahan peluru dan meledakkan armor-armornya demi Pepper. Organisasi Ten Rings asli baru muncul di Shang-Chi.", connects: [{ to: "shangchi", label: "Mandarin asli: Wenwu" }, { to: "aou", label: "Trauma Tony berlanjut" }] },
  { id: "thor2", title: "Thor: The Dark World", year: "2013", kind: "anchor", thread: "bumi", poster: "poster-thor2", hook: "Jane terinfeksi Aether, ibu Thor gugur, dan Loki pura-pura mati untuk merebut takhta.", characters: [{ id: "thor", note: "Melawan Malekith dan bangsa Dark Elf." }, { id: "jane", note: "Tubuhnya jadi wadah Infinity Stone." }, { id: "loki", note: "Membantu Thor lalu memalsukan kematiannya." }], terms: [{ term: "Aether / Reality Stone", plain: "Cairan merah Infinity Stone kenyataan yang merasuki Jane." }], story: ["Konvergensi sembilan dunia membuat Jane menemukan Aether dan dirasuki. Malekith bangun untuk mengembalikan alam semesta ke kegelapan, menyerang Asgard, dan membunuh Frigga.", "Thor dan Loki bekerja sama menipu Malekith; Loki tampak mati melindungi Thor. Thor mengalahkan Malekith di London saat konvergensi memuncak."], ending: "Loki ternyata hidup dan menyamar jadi Odin di takhta Asgard. Aether dititipkan ke Collector.", connects: [{ to: "ragnarok", label: "Penyamaran Loki terbongkar" }, { to: "gotg1", label: "Collector memegang Stone" }] },
  { id: "cap2", title: "Captain America: The Winter Soldier", year: "2014", kind: "anchor", thread: "avengers", poster: "poster-cap2", hook: "S.H.I.E.L.D. ternyata disusupi Hydra sejak awal; Winter Soldier adalah Bucky.", characters: [{ id: "steve", note: "Membongkar Hydra di dalam S.H.I.E.L.D." }, { id: "bucky", note: "Pembunuh cuci otak Hydra selama 70 tahun." }, { id: "natasha", note: "Membocorkan semua rahasia S.H.I.E.L.D. ke internet." }, { id: "sam", note: "Sam Wilson diperkenalkan sebagai Falcon.", isNew: true }], terms: [{ term: "Project Insight", plain: "Tiga helicarrier yang dirancang membunuh jutaan orang yang dianggap ancaman Hydra." }], story: ["Steve menemukan Hydra tumbuh di dalam S.H.I.E.L.D. sejak lama, dipimpin Alexander Pierce. Pembunuh misterius Winter Soldier ternyata Bucky yang dicuci otak.", "Steve, Natasha, Sam, dan Maria Hill menggagalkan Project Insight. Steve menolak melawan Bucky sampai Bucky mulai ingat dan menyelamatkannya dari tenggelam."], ending: "S.H.I.E.L.D. bubar, Natasha membocorkan arsipnya, dan Steve bersama Sam mulai mencari Bucky. Di post-credits, Wanda dan Pietro ditahan Hydra.", connects: [{ to: "aou", label: "Wanda dan Pietro muncul" }, { to: "civilwar", label: "Bucky jadi buronan dunia" }] },
  { id: "gotg1", title: "Guardians of the Galaxy", year: "2014", kind: "anchor", thread: "bumi", poster: "poster-gotg1", hook: "Quill, Gamora, Drax, Rocket, dan Groot jadi keluarga sambil mengamankan Power Stone.", characters: [{ id: "quill", note: "Pencuri dari Bumi yang diculik alien sejak kecil.", isNew: true }, { id: "gamora", note: "Anak angkat Thanos yang berbalik melawannya.", isNew: true }, { id: "rocket", note: "Rakun hasil eksperimen yang ketus tapi setia." }], terms: [{ term: "Power Stone", plain: "Infinity Stone ungu berkekuatan penghancur planet yang tersembunyi di dalam Orb." }], story: ["Quill mencuri Orb berisi Power Stone dan diburu banyak pihak. Dia terpaksa satu tim dengan Gamora, Drax, Rocket, dan Groot untuk menjualnya ke Collector.", "Ronan menuntut Stone itu demi menghancurkan Xandar. Para Guardians memegang Stone bersama-sama untuk membagi energinya dan menghancurkan Ronan. Groot mengorbankan diri melindungi mereka."], ending: "Guardians resmi jadi tim, Quill tahu ayahnya bukan manusia biasa, dan Groot tumbuh lagi dari ranting. Nebula kabur.", connects: [{ to: "gotg2", label: "Ayah Quill muncul" }, { to: "infinitywar", label: "Gamora dan Thanos" }] },
  { id: "aou", title: "Avengers: Age of Ultron", year: "2015", kind: "anchor", thread: "avengers", poster: "poster-aou", hook: "Tony menciptakan Ultron, Wanda-Pietro-Vision lahir, dan Sokovia terangkat ke langit.", characters: [{ id: "ultron", note: "AI ciptaan Tony yang menyimpulkan manusia harus punah." }, { id: "wanda", note: "Awalnya melawan Avengers karena dendam ke Tony." }, { id: "vision", note: "Lahir dari J.A.R.V.I.S. dan tubuh buatan Ultron." }], terms: [{ term: "Mind Stone", plain: "Infinity Stone kuning di tongkat Loki, sumber kekuatan Wanda, Pietro, dan Vision." }], story: ["Tony dan Bruce memakai Mind Stone untuk membuat Ultron, yang langsung memutuskan memusnahkan manusia. Wanda memicu ketakutan terburuk para Avengers dan membuat Hulk mengamuk.", "Avengers menciptakan Vision dari sisa J.A.R.V.I.S. Pietro gugur melindungi Clint, Sokovia yang terangkat dihancurkan di udara, dan Ultron dimusnahkan Vision."], ending: "Avengers baru terbentuk di bawah Steve dan Natasha: Wanda, Vision, Sam, dan Rhodey. Thor pergi mencari Infinity Stones, sedangkan Hulk hilang ke luar angkasa.", connects: [{ to: "civilwar", label: "Sokovia jadi alasan pengawasan" }, { to: "ragnarok", label: "Hulk di Sakaar" }] },
  { id: "antman1", title: "Ant-Man", year: "2015", kind: "anchor", thread: "avengers", poster: "poster-antman1", hook: "Scott Lang jadi Ant-Man dan Quantum Realm pertama kali diperkenalkan.", characters: [{ id: "scott", note: "Mantan pencuri yang dipilih Hank Pym.", isNew: true }, { id: "hope", note: "Anak Hank yang kelak jadi Wasp.", isNew: true }], terms: [{ term: "Pym Particles", plain: "Partikel yang membuat Scott menyusut sekecil semut atau membesar jadi raksasa." }], story: ["Hank Pym merekrut Scott untuk mencuri teknologi Yellowjacket dari muridnya, Darren Cross, yang mau menjualnya ke Hydra. Scott belajar mengendalikan semut dan menyusut di bawah ukuran atom.", "Scott masuk Quantum Realm demi mengalahkan Cross dan berhasil kembali, hal yang belum pernah berhasil dilakukan istri Hank, Janet, yang hilang di sana."], ending: "Scott jadi Ant-Man resmi dan direkrut Sam untuk Civil War. Hank menunjukkan kostum Wasp kepada Hope.", connects: [{ to: "civilwar", label: "Scott jadi Giant-Man" }, { to: "antwasp", label: "Misi menyelamatkan Janet" }] },
  { id: "civilwar", title: "Captain America: Civil War", year: "2016", kind: "anchor", thread: "avengers", poster: "poster-civilwar", hook: "Avengers pecah dua karena Sokovia Accords dan Bucky; Peter Parker serta T'Challa debut.", characters: [{ id: "steve", note: "Menolak Accords dan melindungi Bucky." }, { id: "tony", note: "Mendukung Accords karena rasa bersalah soal Sokovia." }, { id: "peter", note: "Remaja Spider-Man yang direkrut Tony." }, { id: "tchalla", note: "Pangeran Wakanda yang memburu pembunuh ayahnya.", isNew: true }], terms: [{ term: "Sokovia Accords", plain: "Perjanjian PBB yang mewajibkan Avengers meminta izin sebelum beraksi. Steve menolak, Tony setuju." }], story: ["Setelah ledakan di Lagos, PBB memaksa Avengers menandatangani Accords. Bom di Wina membunuh Raja T'Chaka dan Bucky dituduh; Steve melindunginya, Tony memburunya, hingga tim pecah dan bertarung di bandara.", "Dalangnya Zemo, yang memutar video Bucky membunuh orang tua Tony. Tony menyerang Bucky, Steve melawan Tony lalu meninggalkan perisainya. T'Challa memilih tidak membunuh Zemo."], ending: "Avengers bubar: kubu Steve jadi buronan, Tony memegang tim resmi, dan Bucky membeku sukarela di Wakanda. Perpecahan ini membuat mereka kalah di Infinity War.", connects: [{ to: "infinitywar", label: "Tim yang pecah menghadapi Thanos" }, { to: "blackpanther", label: "T'Challa pulang jadi raja" }] },
  { id: "strange1", title: "Doctor Strange", year: "2016–17", kind: "anchor", thread: "doom", poster: "poster-strange1", hook: "Stephen Strange belajar sihir, memegang Time Stone, dan menipu Dormammu.", characters: [{ id: "strange", note: "Dokter bedah sombong yang tangannya hancur akibat kecelakaan.", isNew: true }], terms: [{ term: "Time Stone", plain: "Infinity Stone hijau di Eye of Agamotto; bisa memutar dan mengulang waktu." }], story: ["Strange kehilangan karier bedahnya lalu mencari kesembuhan ke Kamar-Taj, malah belajar sihir dari Ancient One. Kaecilius yang membelot ke dimensi gelap menyerang tiga Sanctum.", "Strange memakai Time Stone untuk menjebak Dormammu dalam lingkaran waktu sampai dia menyerah dan pergi. Ancient One gugur, sedangkan Mordo pergi karena kecewa."], ending: "Strange jadi penjaga Sanctum New York dan pemegang Time Stone. Di post-credits, Thor datang menanyakan keberadaan Odin.", connects: [{ to: "ragnarok", label: "Strange membantu Thor" }, { to: "infinitywar", label: "Thanos mengincar Time Stone" }] },
  { id: "gotg2", title: "Guardians of the Galaxy Vol. 2", year: "2014", kind: "anchor", thread: "bumi", poster: "poster-gotg2", hook: "Ayah Quill ternyata planet hidup Ego; Yondu mengorbankan diri.", characters: [{ id: "quill", note: "Bertemu ayah kandungnya, Ego." }, { id: "gamora", note: "Berbaikan dengan adiknya, Nebula." }, { id: "rocket", note: "Belajar berhenti mendorong semua orang menjauh." }], terms: [{ term: "Celestial Ego", plain: "Planet hidup yang menanam benih dirinya di ribuan planet, termasuk Bumi." }], story: ["Ego, ayah Quill, ternyata Celestial yang ingin menyerap semua planet tempat benihnya tumbuh, dan dia juga yang membunuh ibu Quill dengan tumor. Quill berbalik melawan ayahnya sendiri.", "Yondu mengorbankan diri menyelamatkan Quill di luar angkasa. Para Guardians menghancurkan inti Ego dan Mantis bergabung dengan tim."], ending: "Quill kehilangan kekuatan Celestial-nya, tapi menyadari ayah sejatinya adalah Yondu. Nebula pergi memburu Thanos sendiri.", connects: [{ to: "infinitywar", label: "Nebula dan Gamora vs Thanos" }, { to: "gotg3", label: "Keluarga ini diuji lagi" }] },
  { id: "homecoming", title: "Spider-Man: Homecoming", year: "2016", kind: "anchor", thread: "avengers", poster: "poster-homecoming", hook: "Peter belajar jadi pahlawan tanpa kostum canggih; Vulture ternyata ayah Liz.", characters: [{ id: "peter", note: "Ingin membuktikan diri kepada Tony Stark." }, { id: "tony", note: "Mentor yang menyita kostum canggih Peter." }], terms: [{ term: "Damage Control", plain: "Badan pemerintah pembersih sisa pertempuran; di film ini mereka membuat Vulture kehilangan pekerjaan." }], story: ["Peter yang tidak sabar menunggu panggilan Avengers menyelidiki senjata alien ilegal milik Adrian Toomes, mantan kontraktor yang dirugikan Damage Control. Tony menyita kostum canggihnya setelah insiden kapal feri.", "Peter melawan Vulture hanya dengan kostum buatan sendiri dan menyelamatkan nyawanya, padahal Toomes adalah ayah gadis yang dia sukai."], ending: "Tony menawarkan Peter jadi Avengers resmi, tapi Peter memilih tetap jadi pahlawan lingkungan. Bibi May mengetahui identitasnya sebagai Spider-Man.", connects: [{ to: "infinitywar", label: "Peter ikut ke luar angkasa" }, { to: "farfromhome", label: "Peter tanpa Tony" }] },
  { id: "ragnarok", title: "Thor: Ragnarok", year: "2017", kind: "anchor", thread: "bumi", poster: "poster-ragnarok", hook: "Asgard hancur, Hela bebas, Hulk jadi gladiator, dan Thor kehilangan mata serta palunya.", characters: [{ id: "thor", note: "Kehilangan palu, rambut, mata, dan rumahnya." }, { id: "hela", note: "Dewi kematian, kakak Thor yang disembunyikan Odin.", isNew: true }, { id: "loki", note: "Membantu Thor setelah beberapa kali berkhianat." }], terms: [{ term: "Ragnarok", plain: "Kiamat Asgard yang diramalkan; Thor akhirnya membiarkannya terjadi untuk mengalahkan Hela." }], story: ["Odin wafat dan Hela, anak pertamanya yang dikurung, bebas lalu menghancurkan Mjolnir. Thor terdampar di Sakaar, dipaksa bertarung melawan Hulk sebagai gladiator, lalu kabur bersama Valkyrie dan Loki.", "Thor sadar kekuatannya tidak berasal dari palu. Dia membangkitkan Surtur untuk menghancurkan Asgard beserta Hela, sambil mengevakuasi rakyatnya dengan kapal."], ending: "Asgard kini hidup di dalam rakyatnya yang mengungsi menuju Bumi. Di tengah jalan mereka dicegat kapal raksasa Thanos.", connects: [{ to: "infinitywar", label: "Kapal Thanos menyerang" }, { to: "endgame", label: "Thor yang berduka" }] },
  { id: "blackpanther", title: "Black Panther", year: "2016", kind: "anchor", thread: "bumi", poster: "poster-blackpanther", hook: "T'Challa naik takhta, Killmonger menantangnya, dan Wakanda membuka diri ke dunia.", characters: [{ id: "tchalla", note: "Raja baru yang belajar dari kesalahan ayahnya." }, { id: "killmonger", note: "Sepupu T'Challa yang ditinggalkan di Oakland.", isNew: true }, { id: "shuri", note: "Adik jenius T'Challa." }], terms: [{ term: "Heart-shaped herb", plain: "Tanaman Wakanda pemberi kekuatan Black Panther; Killmonger membakar seluruh sisanya." }], story: ["T'Challa pulang menjadi raja setelah ayahnya tewas di Civil War. Erik Killmonger, anak pamannya yang dibunuh dan ditinggalkan, datang menantang takhta lalu menang dengan niat mempersenjatai kaum tertindas di seluruh dunia.", "T'Challa yang selamat kembali, mengalahkan Killmonger, dan memilih membuka Wakanda ke dunia alih-alih terus bersembunyi."], ending: "Wakanda membuka pusat bantuan di Oakland dan mengungkap diri di PBB. Bucky pulih di Wakanda.", connects: [{ to: "infinitywar", label: "Perang di Wakanda" }, { to: "wakanda", label: "Shuri mewarisi mantel" }] },
  { id: "infinitywar", title: "Avengers: Infinity War", year: "2018", kind: "anchor", thread: "semesta", poster: "poster-infinitywar", hook: "Thanos mengumpulkan enam Infinity Stones dan menghapus separuh kehidupan di semesta.", characters: [{ id: "thanos", note: "Titan yang yakin alam semesta harus diseimbangkan lewat genosida.", isNew: true }, { id: "tony", note: "Bertarung di Titan dan kalah." }, { id: "thor", note: "Membuat Stormbreaker dan hampir membunuh Thanos." }], terms: [{ term: "Snap / Blip", plain: "Jentikan Thanos dengan enam Stone yang menghapus separuh makhluk hidup; peristiwa hilangnya mereka disebut Blip." }], story: ["Thanos mengumpulkan Stone satu per satu: membunuh Loki dan Heimdall, mengorbankan Gamora demi Soul Stone, serta mengambil Time Stone dari Strange yang melihat satu kemungkinan menang.", "Di Wakanda, kapak Thor menancap di dada Thanos, bukan di kepalanya. Thanos menjentikkan jari: separuh kehidupan berubah jadi debu, termasuk Peter, Strange, T'Challa, dan Bucky."], ending: "Yang tersisa adalah Avengers inti, Rocket, Nebula, dan Carol yang dipanggil pager Fury. Ant-Man terjebak di Quantum Realm.", connects: [{ to: "endgame", label: "Misi membalikkan Snap" }, { to: "captainmarvel", label: "Pager Fury terjawab" }] },
  { id: "antwasp", title: "Ant-Man and the Wasp", year: "2018", kind: "anchor", thread: "avengers", poster: "poster-antwasp", hook: "Janet diselamatkan dari Quantum Realm, Ghost diperkenalkan, dan Scott terjebak saat Snap.", characters: [{ id: "scott", note: "Tahanan rumah yang diam-diam membantu Hank dan Hope." }, { id: "hope", note: "Akhirnya jadi Wasp seperti ibunya." }, { id: "ghost", note: "Ava Starr yang tubuhnya tidak stabil." }], terms: [{ term: "Quantum Realm", plain: "Dunia di bawah ukuran atom tempat Janet terjebak 30 tahun dan aliran waktunya berjalan aneh." }], story: ["Hank dan Hope membangun terowongan kuantum untuk menyelamatkan Janet. Ghost yang tubuhnya terus terurai memburu teknologi mereka demi sembuh, dibantu Bill Foster.", "Janet berhasil diselamatkan dan menstabilkan Ghost dengan energinya. Scott masuk Quantum Realm mengambil partikel penyembuh, tepat saat Hank, Hope, dan Janet lenyap karena Snap."], ending: "Scott terjebak sendirian di Quantum Realm. Lima tahun kemudian seekor tikus menginjak tombol dan mengeluarkannya, membuka ide perjalanan waktu di Endgame.", connects: [{ to: "endgame", label: "Scott membawa ide time heist" }, { to: "thunderbolts", label: "Ghost kembali" }] },
  { id: "captainmarvel", title: "Captain Marvel", year: "1995", kind: "anchor", thread: "bumi", poster: "poster-captainmarvel", hook: "Carol Danvers, perang Kree-Skrull, dan asal-usul pager darurat Nick Fury.", characters: [{ id: "carol", note: "Pilot yang mendapat kekuatan dari mesin Tesseract." }, { id: "fury", note: "Agen S.H.I.E.L.D. muda yang kehilangan satu mata karena cakaran kucing alien.", isNew: true }], terms: [{ term: "Skrull", plain: "Alien pengubah wujud yang ternyata pengungsi, bukan penjahat perang ini." }], story: ["Carol yang hilang ingatan dan bekerja untuk Kree jatuh ke Bumi tahun 1995 lalu bertemu Fury muda. Dia sadar Kree membohonginya dan Skrull hanyalah pengungsi pencari rumah.", "Carol membuka kekuatan penuhnya, mengusir armada Kree, dan pergi mencarikan planet bagi Skrull. Dia meninggalkan pager khusus untuk Fury dalam keadaan darurat."], ending: "Fury menamai inisiatifnya dari callsign Carol: Avengers. Pager itu akhirnya ditekan Fury saat Snap terjadi.", connects: [{ to: "endgame", label: "Carol menjawab pager" }, { to: "marvels", label: "Carol, Monica, Kamala" }] },
  { id: "endgame", title: "Avengers: Endgame", year: "2018→2023", kind: "anchor", thread: "semesta", poster: "poster-endgame", hook: "Time heist, Tony dan Natasha gugur, Steve pensiun, dan semua korban Snap kembali.", characters: [{ id: "tony", note: "Mengorbankan diri dengan jentikan terakhir." }, { id: "steve", note: "Kembali ke masa lalu dan hidup bersama Peggy." }, { id: "thor", note: "Berduka, lalu pergi bersama Guardians." }, { id: "natasha", note: "Mengorbankan diri demi Soul Stone." }], terms: [{ term: "Time heist", plain: "Misi mencuri Infinity Stones dari masa lalu lewat Quantum Realm lalu mengembalikannya." }], story: ["Lima tahun setelah Snap, Scott keluar dari Quantum Realm dan membawa ide perjalanan waktu. Avengers mengambil Stone dari 2012, 2013, 2014, dan Vormir; Natasha gugur di sana, sementara Nebula masa lalu membocorkan rencana ke Thanos masa lalu.", "Hulk menjentik mengembalikan semua yang hilang. Thanos masa lalu menyerang, lalu Tony memakai seluruh Stone untuk memusnahkan pasukannya dengan mengorbankan nyawanya."], ending: "Steve mengembalikan Stone lalu tinggal di masa lalu bersama Peggy dan mewariskan perisai ke Sam. Thor pergi dengan Guardians, sedangkan insiden di New York 2012 membuat varian Loki kabur membawa Tesseract dan memicu cabang waktu baru.", connects: [{ to: "loki", label: "Loki 2012 yang kabur ditangkap TVA" }, { to: "falcon", label: "Sam dan perisai Steve" }] },
  { id: "farfromhome", title: "Spider-Man: Far From Home", year: "2024", kind: "anchor", thread: "avengers", poster: "poster-farfromhome", hook: "Mysterio menipu Peter serta dunia, lalu membocorkan identitas Peter Parker ke publik.", characters: [{ id: "peter", note: "Berduka atas Tony dan hanya ingin liburan." }, { id: "mysterio", note: "Quentin Beck, mantan karyawan Stark yang dendam.", isNew: true }, { id: "fury", note: "Ternyata Skrull Talos yang menyamar jadi Fury." }], terms: [{ term: "E.D.I.T.H.", plain: "Kacamata warisan Tony yang mengendalikan satelit senjata Stark." }], story: ["Peter liburan ke Eropa dan direkrut Fury palsu melawan Elemental bersama pahlawan baru Mysterio. Peter menyerahkan E.D.I.T.H. ke Mysterio karena merasa belum pantas.", "Mysterio ternyata dalang ilusi drone yang ingin jadi pahlawan terkenal. Peter mengalahkannya di London dengan mengandalkan spider-sense."], ending: "Video rekayasa Mysterio membocorkan identitas Peter ke seluruh dunia. Kejadian inilah yang langsung memicu No Way Home.", connects: [{ to: "nowayhome", label: "Dunia tahu Peter Parker" }, { to: "secretinvasion", label: "Fury asli di luar angkasa" }] },
  { id: "whatif", title: "What If...? S1–S3", year: "di luar waktu", kind: "missed", thread: "semesta", poster: "poster-whatif", hook: "Serial animasi cabang timeline: Peggy jadi Captain Carter, T'Challa jadi Star-Lord, dan Ultron menang.", characters: [{ id: "watcher", note: "Pengamat multiverse yang akhirnya ikut campur.", isNew: true }, { id: "peggy", note: "Captain Carter di cabang timeline-nya." }, { id: "strange", note: "Varian Strange yang menghancurkan semestanya sendiri." }], terms: [{ term: "Branch timeline", plain: "Cabang waktu yang menyimpang dari Sacred Timeline; serial ini mengintip cabang-cabang itu." }], story: ["Tiap episode mengubah satu kejadian penting: Peggy menerima serum, T'Challa diculik Ravagers, Hank membunuh Avengers, Strange kehilangan Christine hingga menghancurkan semestanya, wabah zombie menyebar, dan Killmonger menyelamatkan Tony.", "Puncaknya, Ultron yang menang dan merebut Stone menyadari keberadaan multiverse lalu menyerang Watcher. Watcher mengumpulkan Guardians of the Multiverse dari berbagai cabang untuk menghentikannya."], ending: "Musim berikutnya memperkenalkan Kahhori dan menutup kisah Captain Carter. Intinya, cabang timeline itu nyata, tak terhitung, dan berbahaya, menjadi fondasi logika Loki dan Doomsday.", connects: [{ to: "loki", label: "Aturan cabang timeline" }, { to: "zombies", label: "Cabang zombie dilanjutkan" }] },
  { id: "moonknight", title: "Moon Knight", year: "2025", kind: "missed", thread: "bumi", poster: "poster-moonknight", hook: "Marc Spector dan Steven Grant, dua kepribadian dalam satu tubuh, jadi avatar dewa bulan Khonshu.", characters: [{ id: "marc", note: "Tentara bayaran dengan gangguan identitas disosiatif.", isNew: true }], terms: [{ term: "Avatar dewa", plain: "Manusia yang dipilih dewa Mesir jadi wakilnya di Bumi dengan kekuatan dewa tersebut." }], story: ["Steven Grant, pegawai museum pemalu, sadar tubuhnya dipakai Marc Spector, avatar Khonshu pemburu penjahat. Kultus Arthur Harrow ingin membangkitkan dewi Ammit yang menghakimi manusia sebelum berbuat jahat.", "Marc dan Steven berdamai dengan trauma masa kecil mereka, membebaskan Khonshu, dan mengalahkan Harrow. Marc memilih hidup berdampingan dengan Steven."], ending: "Di post-credits, kepribadian ketiga yang jauh lebih brutal, Jake Lockley, masih bekerja untuk Khonshu dan membunuh Harrow. Moon Knight belum kembali muncul sejak itu.", connects: [{ to: "doomsday", label: "Dewa-dewa Mesir di peta besar" }] },
  { id: "shehulk", title: "She-Hulk: Attorney at Law", year: "2025", kind: "missed", thread: "avengers", poster: "poster-shehulk", hook: "Sepupu Bruce berubah jadi Hulk hijau sekaligus pengacara superhero; Daredevil ikut tampil.", characters: [{ id: "jen", note: "Pengacara yang enggan jadi superhero tapi terpaksa terkenal.", isNew: true }, { id: "banner", note: "Melatih Jen mengendalikan wujud Hulk-nya." }, { id: "matt", note: "Matt Murdock tampil sebagai pengacara dan Daredevil." }], terms: [{ term: "Dinding keempat", plain: "Jen sadar dia berada di dalam serial dan bicara langsung ke penonton, bahkan mengubah ending-nya." }], story: ["Jen Walters terkena darah Bruce dan menjadi She-Hulk yang tetap sadar penuh. Dia memimpin divisi hukum superhero, menangani klien seperti Abomination dan Wong, sambil diburu kelompok Intelligencia yang mengincar darahnya.", "Jen menembus dinding keempat dan memaksa penulis serial mengubah ending jadi lebih masuk akal baginya."], ending: "Jen menerima hidup gandanya sebagai pengacara dan pahlawan. Matt Murdock resmi masuk MCU sebelum serial solonya.", connects: [{ to: "bornagain", label: "Matt dan Kingpin di New York" }, { to: "brandnewday", label: "Hulk Banner retak" }] },
  { id: "groot", title: "I Am Groot S1–S2", year: "2014", kind: "missed", thread: "bumi", poster: "poster-groot", hook: "Serial pendek Baby Groot: petualangan kecil di kapal Guardians, ringan dan lucu.", characters: [{ id: "groot", note: "Bayi pohon yang hanya bisa mengucapkan namanya sendiri." }], terms: [{ term: "I am Groot", plain: "Satu-satunya kalimat Groot; artinya tergantung nada, dan Rocket yang paling paham." }], story: ["Sepuluh episode pendek tentang Groot yang belajar berjalan, menari, berteman dengan makhluk kecil, dan mengacaukan kapal. Watcher bahkan sempat muncul di satu episode.", "Tidak ada plot besar; ini jeda ringan di antara film Guardians."], ending: "Groot tumbuh menjadi remaja lalu dewasa di film-film Guardians berikutnya.", connects: [{ to: "gotg3", label: "Groot dewasa jadi Guardian" }] },
  { id: "werewolf", title: "Werewolf by Night", year: "~2025", kind: "missed", thread: "bumi", poster: "poster-werewolf", hook: "Spesial horor hitam-putih: pemburu monster berebut Bloodstone, dan Jack Russell adalah manusia serigala.", characters: [{ id: "jack", note: "Pemburu monster yang diam-diam manusia serigala.", isNew: true }], terms: [{ term: "Bloodstone", plain: "Batu pusaka keluarga pemburu monster yang bisa membunuh monster dan mengendalikan manusia serigala." }], story: ["Setelah Ulysses Bloodstone mati, para pemburu monster berkumpul berebut Bloodstone dengan berburu di labirin. Jack Russell ikut demi menyelamatkan temannya, monster rawa Ted alias Man-Thing.", "Jack berubah jadi manusia serigala, melumpuhkan pemburu lain, dan Elsa Bloodstone membiarkannya pergi bersama Ted."], ending: "Elsa mewarisi Bloodstone dan jadi pemburu monster dengan caranya sendiri. Sisi dunia monster MCU resmi dibuka.", connects: [{ to: "doomsday", label: "Sisi horor MCU" }] },
  { id: "holiday", title: "The Guardians of the Galaxy Holiday Special", year: "Des 2025", kind: "missed", thread: "bumi", poster: "poster-holiday", hook: "Mantis dan Drax menculik Kevin Bacon sebagai hadiah Natal untuk Quill.", characters: [{ id: "quill", note: "Masih berduka atas Gamora." }, { id: "rocket", note: "Mendapat lengan Bucky sebagai hadiah Natal." }], terms: [{ term: "Knowhere", plain: "Markas Guardians, kepala Celestial mati yang dijadikan kota." }], story: ["Mantis yang ternyata saudari tiri Quill ingin menghiburnya saat Natal dengan menculik pahlawan masa kecilnya, aktor Kevin Bacon, langsung dari Bumi.", "Kevin Bacon akhirnya tampil sukarela dan menghibur semua orang di Knowhere. Quill tahu bahwa Mantis adalah saudarinya."], ending: "Keluarga Guardians makin erat sebelum perpisahan mereka di Vol. 3.", connects: [{ to: "gotg3", label: "Perpisahan Guardians" }] },
  { id: "secretinvasion", title: "Secret Invasion", year: "2026", kind: "missed", thread: "bumi", poster: "poster-secretinvasion", hook: "Skrull menyusup jadi pejabat dunia; Fury yang menua harus membongkarnya tanpa Avengers.", characters: [{ id: "fury", note: "Baru turun dari stasiun luar angkasa S.A.B.E.R." }, { id: "gravik", note: "Pemimpin Skrull pemberontak yang dendam kepada Fury.", isNew: true }], terms: [{ term: "Super Skrull", plain: "Skrull yang diberi DNA banyak pahlawan sekaligus, termasuk Captain Marvel." }], story: ["Skrull yang dijanjikan planet baru oleh Fury selama 30 tahun memberontak di bawah Gravik, menyusup jadi pejabat, dan memicu perang antarnegara. Maria Hill dan Talos gugur.", "G'iah, anak Talos, menyusup dan mengambil serum Super Skrull lalu membunuh Gravik. Presiden AS malah menyatakan semua alien musuh negara dan memburu mereka."], ending: "Fury kembali ke luar angkasa bersama istrinya yang Skrull, sementara G'iah jadi Skrull terkuat di Bumi. Dampak politiknya masih menggantung.", connects: [{ to: "marvels", label: "Fury di S.A.B.E.R." }, { to: "bnw", label: "Politik dunia yang paranoid" }] },
  { id: "echo", title: "Echo", year: "~2025", kind: "missed", thread: "avengers", poster: "poster-echo", hook: "Maya Lopez pulang ke kampung Choctaw dan menghadapi Kingpin, ayah angkatnya.", characters: [{ id: "maya", note: "Pembunuh tuli mantan anak buah Kingpin.", isNew: true }, { id: "kingpin", note: "Masih hidup setelah ditembak Maya di Hawkeye." }], terms: [{ term: "Echo leluhur", plain: "Kemampuan Maya memanggil kekuatan dan ingatan leluhur perempuannya." }], story: ["Maya yang menembak Kingpin di Hawkeye kabur ke Oklahoma dengan niat merebut kerajaan kriminalnya. Kingpin ternyata masih hidup dan datang menawarinya kembali.", "Maya terhubung dengan leluhur Choctaw-nya, mendapat kekuatan baru, lalu meredakan trauma Kingpin lewat ingatan masa kecilnya alih-alih membunuhnya."], ending: "Maya menetap melindungi kampungnya. Di post-credits, Kingpin melihat berita pemilihan wali kota New York yang langsung memicu Born Again.", connects: [{ to: "hawkeye", label: "Maya menembak Kingpin" }, { to: "bornagain", label: "Kingpin jadi wali kota" }] },
  { id: "yfnspidey", title: "Your Friendly Neighborhood Spider-Man (S2: 2027)", year: "kanon terpisah", kind: "missed", thread: "semesta", poster: "poster-yfnspidey", hook: "Serial animasi semesta cabang: Peter muda dimentori Norman Osborn, bukan Tony Stark.", characters: [{ id: "peter", note: "Peter Parker versi semesta cabang ini." }], terms: [{ term: "Semesta cabang", plain: "Cerita ini bukan Earth-616; mentor dan kejadian awal Peter berbeda." }], story: ["Peter digigit laba-laba yang jatuh dari portal Doctor Strange dan menjadi Spider-Man. Norman Osborn merekrut dan membimbingnya, sementara sahabatnya Nico dan Harry Osborn terseret dunia pahlawan.", "Peter belajar jadi pahlawan lingkungan sambil menghadapi penjahat jalanan dan rahasia Oscorp."], ending: "Musim kedua dijadwalkan tayang Januari 2027, sesudah Doomsday, sehingga berada di luar cakupan peta ini. Node ini berdiri sebagai cabang animasi terpisah.", connects: [{ to: "whatif", label: "Sama-sama cabang animasi" }] },
  { id: "bornagain", title: "Daredevil: Born Again S1–S2 (S3: 2027)", year: "~2026–2027", kind: "missed", thread: "avengers", poster: "poster-bornagain", hook: "Kingpin jadi wali kota New York dan memburu para vigilante; Matt kembali jadi Daredevil.", characters: [{ id: "matt", note: "Pengacara buta yang berhenti jadi Daredevil setelah sahabatnya gugur.", isNew: true }, { id: "kingpin", note: "Wali kota yang ingin membersihkan New York dari pahlawan bertopeng." }, { id: "punisher", note: "Frank Castle kembali membantu dengan caranya." }], terms: [{ term: "Anti-vigilante task force", plain: "Pasukan polisi khusus bentukan Kingpin untuk memburu pahlawan bertopeng." }], story: ["Foggy Nelson dibunuh Bullseye dan Matt pensiun sebagai Daredevil. Kingpin terpilih jadi wali kota, membentuk pasukan anti-vigilante, dan memenjarakan Punisher, memaksa Matt kembali memakai topeng.", "Musim kedua melanjutkan perang Matt melawan rezim Kingpin di New York yang makin otoriter, dengan Jessica Jones kembali membantu."], ending: "Jalanan New York berubah jadi medan perang Kingpin melawan para vigilante, latar yang sama untuk Brand New Day dan spesial Punisher.", connects: [{ to: "echo", label: "Kingpin menuju balai kota" }, { to: "brandnewday", label: "Spider-Man dan Punisher di kota yang sama" }, { to: "punisherkill", label: "Frank Castle lepas" }] },
  { id: "ironheart", title: "Ironheart", year: "~2026", kind: "missed", thread: "avengers", poster: "poster-ironheart", hook: "Riri Williams membangun armor sendiri, lalu terseret geng teknologi dan Mephisto.", characters: [{ id: "riri", note: "Jenius muda pembuat armor seperti Iron Man.", isNew: true }], terms: [{ term: "Mephisto", plain: "Iblis Marvel yang menawarkan kesepakatan jiwa; akhirnya muncul resmi di sini." }], story: ["Riri yang dikeluarkan dari MIT karena menjual tugas bergabung dengan geng Parker Robbins, The Hood, yang jubahnya bersumber dari kekuatan gelap. Dia juga membangun AI dari ingatan mendiang sahabatnya, Natalie.", "Parker ternyata terikat kesepakatan dengan Mephisto. Riri mengalahkannya, lalu Mephisto menawarkan menghidupkan Natalie kembali dan Riri menerimanya dengan harga yang belum ditagih."], ending: "Riri punya armor baru sekaligus utang kepada iblis. Mephisto resmi hadir di MCU dan bisa menagih kapan saja.", connects: [{ to: "wakanda", label: "Riri pertama muncul di Wakanda Forever" }, { to: "doomsday", label: "Kesepakatan gelap di latar" }] },
  { id: "eyeswakanda", title: "Eyes of Wakanda", year: "berbagai era", kind: "missed", thread: "bumi", poster: "poster-eyeswakanda", hook: "Animasi antologi tentang mata-mata Wakanda lintas zaman yang mengambil kembali vibranium curian.", characters: [{ id: "tchalla", note: "Wakanda yang selama ribuan tahun bersembunyi dari dunia." }], terms: [{ term: "Hatut Zeraze", plain: "Mata-mata Wakanda yang bertugas menjaga rahasia vibranium dari dunia luar." }], story: ["Empat episode berlatar era berbeda: prajurit Wakanda memburu pencuri vibranium di zaman kuno, mata-mata di Troya, di Tiongkok abad ke-15, dan di Ethiopia 1896 yang keputusannya mengubah sejarah.", "Episode terakhir memperlihatkan masa depan Wakanda yang hancur karena vibranium jatuh ke tangan yang salah, serta misi mereka mencegahnya."], ending: "Wakanda ternyata mengawasi dunia secara diam-diam selama ribuan tahun sebelum membuka diri di Black Panther.", connects: [{ to: "blackpanther", label: "Wakanda membuka diri" }, { to: "wakanda", label: "Wakanda masa kini" }] },
  { id: "zombies", title: "Marvel Zombies (Spesial: Okt 2027)", year: "branch 2023", kind: "missed", thread: "semesta", poster: "poster-zombies", hook: "Lima tahun setelah wabah cabang What If: Kamala, Kate, dan Riri bertahan melawan Wanda zombie.", characters: [{ id: "kamala", note: "Penyintas muda yang memegang harapan terakhir." }, { id: "wanda", note: "Scarlet Witch zombie yang menguasai pasukan mayat hidup." }], terms: [{ term: "Cabang zombie", plain: "Semesta lain tempat virus kuantum tahun 2018 mengubah para pahlawan jadi zombie." }], story: ["Lima tahun setelah virus dari Quantum Realm mengubah Avengers jadi zombie, Kamala, Kate Bishop, dan Riri Williams bertahan hidup sambil mencari cara mengirim sinyal ke luar angkasa minta bantuan Nova Corps.", "Wanda zombie sebagai Queen of the Dead memburu kekuatan Infinity Stones yang dipegang Hulk zombie. Kamala akhirnya menerima tawaran Wanda yang ternyata jebakan kenyataan palsu."], ending: "Kamala terjebak dalam ilusi dunia normal buatan Wanda. Cerita ini berdiri di cabang gelap tersendiri, bukan di Sacred Timeline.", connects: [{ to: "whatif", label: "Asal cabang zombie" }] },
  { id: "wonderman", title: "Wonder Man", year: "~2027", kind: "missed", thread: "avengers", poster: "poster-wonderman", hook: "Simon Williams, aktor berkekuatan ionik, dan Trevor Slattery memburu peran Wonder Man.", characters: [{ id: "simon", note: "Aktor yang menyembunyikan kekuatan supernya.", isNew: true }], terms: [{ term: "Klausul Doorman", plain: "Aturan Hollywood yang melarang manusia berkekuatan super jadi aktor setelah insiden Doorman." }], story: ["Simon Williams yang berkali-kali gagal audisi bertemu Trevor Slattery, aktor Mandarin palsu dari Iron Man 3, dan keduanya memburu peran utama film remake Wonder Man. Simon menyembunyikan kekuatan ioniknya karena klausul Doorman melarang superhero berakting.", "Persahabatan mereka diuji ketika rahasia Simon dan masa lalu Trevor terbongkar di bawah pengawasan Damage Control."], ending: "Simon menjadi Wonder Man di layar maupun di dunia nyata. Trevor akhirnya mendapatkan peran impiannya.", connects: [{ to: "ironman3", label: "Trevor si Mandarin palsu" }, { to: "shangchi", label: "Mandarin asli Wenwu" }] },
  { id: "punisherkill", title: "The Punisher: One Last Kill", year: "~2027", kind: "missed", thread: "avengers", poster: "poster-punisherkill", hook: "Spesial Frank Castle: satu misi terakhir melawan keluarga kriminal yang memburu kepalanya.", characters: [{ id: "punisher", note: "Frank Castle yang mencoba berhenti membunuh." }], terms: [{ term: "One last kill", plain: "Misi terakhir yang selalu menarik Frank kembali ke perang pribadinya." }], story: ["Frank mencoba hidup tenang setelah Born Again, tapi keluarga kriminal yang pernah dia hancurkan menaruh harga di kepalanya dan memburu orang-orang terdekatnya.", "Frank kembali memakai rompi tengkoraknya dan menuntaskan perang itu dengan caranya yang brutal."], ending: "Frank tetap menjadi Punisher, dan tak lama kemudian dia turun membantu Spider-Man di Brand New Day.", connects: [{ to: "bornagain", label: "Frank lepas dari Kingpin" }, { to: "brandnewday", label: "Punisher dan Spider-Man" }] },
  { id: "spiderman1", title: "Spider-Man (2002)", year: "semesta Tobey · 2002", kind: "anchor", thread: "semesta", poster: "poster-raimi", hook: "Peter Parker digigit laba-laba, kehilangan Paman Ben, dan melawan Green Goblin.", characters: [{ id: "peter", note: "Peter Parker versi Tobey Maguire." }], terms: [{ term: "Semesta Raimi", plain: "Dunia Spider-Man Tobey: Green Goblin, Doc Ock, Venom, dan Sandman." }], story: ["Peter digigit laba-laba hasil rekayasa genetika dan memperoleh kekuatan laba-laba. Setelah Paman Ben gugur karena kelalaiannya, Peter belajar bahwa kekuatan besar membawa tanggung jawab besar.", "Norman Osborn berubah menjadi Green Goblin dan menyerang orang-orang terdekat Peter. Norman gugur oleh glidernya sendiri, tetapi Peter menyembunyikan kebenarannya dari Harry."], ending: "Peter menolak MJ demi melindunginya dan menerima hidup sebagai Spider-Man. Harry mulai membenci Spider-Man karena mengira dialah pembunuh ayahnya.", connects: [{ to: "spiderman2", label: "Harry memburu Spider-Man" }] },
  { id: "spiderman2", title: "Spider-Man 2", year: "semesta Tobey · 2004", kind: "anchor", thread: "semesta", poster: "poster-spiderman2", hook: "Peter hampir berhenti jadi Spider-Man saat Doc Ock mengancam New York.", characters: [{ id: "peter", note: "Hidupnya berantakan karena terus mengorbankan diri sebagai Spider-Man." }], terms: [], story: ["Peter kesulitan kuliah, kerja, dan menjaga hubungan dengan MJ. Kekuatannya mulai hilang karena konflik batin, sampai ia membuang kostum Spider-Man.", "Otto Octavius menjadi Doc Ock setelah lengan mekaniknya menguasai pikirannya. Peter kembali beraksi, menghentikan kereta yang lepas kendali, dan menyadarkan Otto sebelum reaktornya menghancurkan kota."], ending: "Doc Ock mengorbankan diri menenggelamkan reaktor. MJ akhirnya tahu Peter adalah Spider-Man dan memilih tetap bersamanya, sementara Harry menemukan peralatan Green Goblin ayahnya.", connects: [{ to: "spiderman1", label: "Kematian Norman" }, { to: "spiderman3", label: "Harry jadi New Goblin" }] },
  { id: "spiderman3", title: "Spider-Man 3", year: "semesta Tobey · 2007", kind: "anchor", thread: "semesta", poster: "poster-spiderman3", hook: "Symbiote hitam membuat Peter gelap, sementara Sandman dan Venom menyerang bersama.", characters: [{ id: "peter", note: "Symbiote memperkuat kekuatan sekaligus sisi gelapnya." }], terms: [{ term: "Symbiote", plain: "Makhluk alien hitam yang menempel ke tubuh Peter, memperkuatnya, lalu berpindah ke Eddie Brock menjadi Venom." }], story: ["Harry menjadi New Goblin untuk membalas dendam, Flint Marko berubah menjadi Sandman, dan symbiote hitam menempel ke Peter. Kostum hitam membuatnya lebih kuat tetapi juga sombong dan kejam.", "Peter melepaskan symbiote, yang kemudian menempel ke Eddie Brock menjadi Venom. Harry akhirnya membantu Peter melawan Venom dan Sandman, lalu gugur menebus kesalahannya."], ending: "Venom hancur, Sandman dimaafkan, dan Peter berdamai dengan MJ. Bertahun-tahun kemudian Peter versi ini ditarik ke MCU di No Way Home.", connects: [{ to: "spiderman2", label: "Harry menemukan Goblin" }, { to: "nowayhome", label: "Tiga Spider-Man bertemu" }] },
  { id: "xmen97", title: "X-Men '97 S1–S2 (S3: 2027)", year: "kanon terpisah · 1997", kind: "missed", thread: "semesta", poster: "poster-xmen97", hook: "Animasi kelanjutan X-Men 90-an: Xavier dianggap mati, Magneto memimpin, dan Genosha dibantai.", characters: [{ id: "xavier", note: "Dianggap mati, ternyata dibawa bangsa Shi'ar untuk disembuhkan." }, { id: "magneto", note: "Mewarisi sekolah Xavier dan mencoba jalan damai." }], terms: [{ term: "Genosha", plain: "Negara mutan yang dibantai Sentinel raksasa dalam serangan yang mengubah segalanya." },], story: ["X-Men melanjutkan tanpa Xavier di bawah pimpinan Magneto yang berjanji damai. Serangan Sentinel ke Genosha menewaskan ribuan mutan termasuk Gambit, didalangi Bastion yang memburu mutan dengan teknologi masa depan.", "X-Men melawan Bastion lalu terlempar ke berbagai era waktu. Musim kedua melanjutkan perang mereka menghadapi Apocalypse."], ending: "Serial ini berdiri di semesta animasi Fox, terpisah dari MCU sebagai cabang sendiri.", connects: [{ to: "xmen2000", label: "Keluarga X-Men yang sama, versi lain" }] },
);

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

Object.assign(CHARACTERS, LEGACY_CHARACTERS);

NODES.push(
  { id: "agentcarter", title: "Agent Carter S1–S2", year: "1946–47", kind: "missed", thread: "avengers", poster: "poster-agentcarter", hook: "Peggy Carter sesudah Steve hilang: diremehkan kantornya, tapi diam-diam menyelamatkan dunia bersama Jarvis.", characters: [{ id: "peggy", note: "Agen SSR yang dianggap sekadar sekretaris, padahal paling kompeten di kantor.", isNew: true }, { id: "jarvis", note: "Pelayan Howard Stark yang jadi partner lapangan Peggy.", isNew: true }], terms: [{ term: "SSR", plain: "Strategic Scientific Reserve, cikal bakal S.H.I.E.L.D. tempat Peggy bekerja sesudah perang." }, { term: "Zero Matter", plain: "Zat hitam dari dimensi lain di musim kedua yang menyerap apa pun yang disentuhnya." }], story: ["Setahun sesudah Steve Rogers hilang, Peggy bekerja di SSR New York namun hanya diberi tugas remeh. Howard Stark dituduh menjual senjata ke musuh dan meminta Peggy membersihkan namanya secara diam-diam bersama pelayannya, Edwin Jarvis. Ternyata organisasi Leviathan mencuri senjata Stark, termasuk gas pemicu amuk massal.", "Di musim kedua Peggy pindah ke Los Angeles menyelidiki Zero Matter, zat gelap yang merasuki aktris Whitney Frost. Peggy dan timnya menutup retakan dimensinya sebelum menelan kota."], ending: "Peggy diakui sebagai agen sejati dan kelak ikut mendirikan S.H.I.E.L.D. bersama Howard Stark. Jarvis ini menjadi asal nama J.A.R.V.I.S. milik Tony, dan Peggy inilah yang ditemui Steve lagi di akhir Endgame.", connects: [{ to: "cap1", label: "Sesudah Steve membeku" }, { to: "agentsofshield", label: "S.H.I.E.L.D. yang dia dirikan" }] },
  { id: "agentsofshield", title: "Agents of S.H.I.E.L.D. S1–S7", year: "2013–2020", kind: "missed", thread: "avengers", poster: "poster-agentsofshield", hook: "Coulson ternyata hidup. Tim kecilnya melawan Hydra, Inhuman, robot, sampai perjalanan waktu.", characters: [{ id: "coulson", note: "Dihidupkan lagi sesudah mati di The Avengers, memimpin tim agen keliling dunia.", isNew: true }, { id: "daisy", note: "Hacker Skye yang ternyata Inhuman bernama Daisy Johnson.", isNew: true }], terms: [{ term: "Inhuman", plain: "Manusia keturunan eksperimen alien Kree; gennya bangkit saat terkena kabut Terrigen dan memberi kekuatan." }, { term: "Kenapa titiknya di 2013", plain: "Serial ini rentangnya 2013 sampai 2020 dan musim-musimnya menempel ke film-film di antaranya. Di peta, titiknya ditaruh di awal kejadiannya sesudah The Avengers." }], story: ["Coulson yang gugur di The Avengers ternyata dihidupkan S.H.I.E.L.D. lewat proyek rahasia untuk memimpin tim kecil. Musim pertama mereka memburu sisa teknologi alien, lalu membongkar penyusupan Hydra di S.H.I.E.L.D. persis seperti di Winter Soldier. Sesudah itu timnya menjadi buronan, melawan Inhuman, robot LMD, dan dunia virtual Framework.", "Musim-musim akhir makin liar: mereka terlempar ke masa depan Bumi yang hancur, mencegahnya, lalu berkeliling waktu dari 1931 menjaga timeline dari robot Chronicom. Coulson asli akhirnya meninggal karena luka lamanya dan digantikan versi robot LMD yang membawa ingatannya."], ending: "Timnya menempuh jalan masing-masing: Daisy menjelajah luar angkasa, Fitz-Simmons pensiun berkeluarga, dan Mack menjadi direktur S.H.I.E.L.D. Musim awalnya menempel rapi ke film, sementara musim akhir mengabaikan Snap sehingga statusnya kanon dengan catatan dan tidak masuk timeline resmi Disney+.", connects: [{ to: "cap2", label: "Hydra menyusup S.H.I.E.L.D." }, { to: "inhumans", label: "Inhuman yang sama" }, { to: "agentcarter", label: "Akar S.H.I.E.L.D." }] },
  { id: "daredevil", title: "Daredevil S1–S3 (Netflix)", year: "~2015–2017", kind: "missed", thread: "avengers", poster: "poster-daredevil", hook: "Pengacara buta Matt Murdock jadi Daredevil di Hell's Kitchen, tempat Kingpin dan Punisher lahir.", characters: [{ id: "matt", note: "Buta sejak kecil, indra lainnya super tajam. Siang pengacara, malam Daredevil.", isNew: true }, { id: "kingpin", note: "Wilson Fisk, bos kriminal yang ingin menguasai Hell's Kitchen.", isNew: true }, { id: "punisher", note: "Frank Castle muncul di musim kedua memburu geng pembunuh keluarganya." }], terms: [{ term: "Hell's Kitchen", plain: "Kawasan New York tempat Matt tinggal; rusak parah sesudah serangan Chitauri dan menjadi rebutan kriminal." }, { term: "The Hand", plain: "Organisasi ninja kuno musuh Iron Fist yang juga memburu Matt dan Elektra." }], story: ["Musim pertama: Matt melawan Wilson Fisk yang menguasai Hell's Kitchen lewat suap dan pembunuhan hingga Fisk dipenjara. Musim kedua: Frank Castle si Punisher membantai geng kota dan berdebat dengan Matt soal membunuh, sementara Elektra membawa perang melawan ninja The Hand.", "Setelah dianggap mati di The Defenders, Matt pulih di gereja pada musim ketiga. Fisk bebas, mengendalikan FBI, dan memakai Bullseye menyamar jadi Daredevil untuk merusak namanya. Matt mengalahkan Fisk dan memaksanya kembali ke penjara dengan ancaman menyeret istrinya."], ending: "Matt berdamai dengan identitasnya dan kembali jadi Daredevil. Fisk dipenjara tapi tidak kapok, lalu muncul lagi di Hawkeye, Echo, dan menjadi wali kota di Born Again. Serial ini resmi kanon MCU di timeline Disney+.", connects: [{ to: "defenders", label: "Matt bergabung Defenders" }, { to: "punisher", label: "Frank Castle lanjut sendiri" }, { to: "bornagain", label: "Matt vs Wali Kota Fisk" }] },
  { id: "jessicajones", title: "Jessica Jones S1–S3 (Netflix)", year: "~2015–2017", kind: "missed", thread: "avengers", poster: "poster-jessicajones", hook: "Detektif berkekuatan super melawan Kilgrave, pria yang perintah suaranya tak bisa ditolak.", characters: [{ id: "jessica", note: "Detektif swasta berkekuatan super, trauma dan sinis, tapi tak bisa diam melihat orang disakiti.", isNew: true }, { id: "killgrave", note: "Mengendalikan orang hanya lewat suara; dulu menyandera Jessica berbulan-bulan.", isNew: true }, { id: "luke", note: "Luke Cage muncul di sini sebelum serialnya sendiri." }], terms: [{ term: "Alias Investigations", plain: "Kantor detektif swasta Jessica di Hell's Kitchen." }], story: ["Jessica dulu dikendalikan Kilgrave sampai dipaksa membunuh orang. Ketika Kilgrave kembali dan mulai mengendalikan orang-orang di sekitarnya, Jessica memburunya sambil melindungi para korban sementara Kilgrave mencoba memperkuat kendalinya.", "Jessica akhirnya mematahkan leher Kilgrave di depan polisi sebagai satu-satunya cara menghentikannya. Di musim berikutnya dia menyelidiki asal kekuatannya, menemukan ibunya masih hidup sebagai pembunuh berkekuatan sama, lalu melawan pembunuh berantai pembenci manusia super."], ending: "Jessica tetap bekerja sebagai detektif jalanan New York dan kembali membantu Matt di Born Again. Kilgrave mati, tapi trauma kendalinya terus membentuk diri Jessica.", connects: [{ to: "lukecage", label: "Luke Cage lanjut di Harlem" }, { to: "defenders", label: "Jessica ikut Defenders" }, { to: "bornagain", label: "Jessica kembali membantu Matt" }] },
  { id: "lukecage", title: "Luke Cage S1–S2 (Netflix)", year: "~2015–2016", kind: "missed", thread: "avengers", poster: "poster-lukecage", hook: "Pria berkulit antipeluru menjadi pahlawan Harlem, lalu nyaris jadi raja kriminalnya.", characters: [{ id: "luke", note: "Eksperimen penjara membuat kulitnya antipeluru. Ingin hidup tenang, tapi Harlem tak mengizinkan.", isNew: true }], terms: [{ term: "Harlem's Paradise", plain: "Klub malam pusat kekuasaan kriminal Harlem yang diperebutkan Cottonmouth, Mariah, dan Bushmaster." }], story: ["Luke yang kabur dari penjara dan bersembunyi di Harlem terpaksa melawan Cottonmouth dan sepupunya, Mariah Stokes, yang menguasai Harlem lewat kriminal dan politik. Peluru khusus sempat melukainya, tapi dia tetap menang dan namanya dibersihkan.", "Pada musim kedua, Bushmaster dari Jamaika datang membalas dendam ke keluarga Stokes dan merebut Harlem. Mariah tewas, lalu Luke mengambil alih Harlem's Paradise dengan niat menjaga Harlem dari dalam, keputusan yang membuatnya makin menyerupai bos kriminal baru."], ending: "Luke duduk di takhta kriminal Harlem demi mengendalikan kejahatan, akhir menggantung karena serialnya dibatalkan. Dia resmi kanon MCU dan dijadwalkan kembali di Born Again.", connects: [{ to: "jessicajones", label: "Luke pertama muncul di sini" }, { to: "defenders", label: "Luke ikut Defenders" }, { to: "ironfist", label: "Sahabat Danny Rand" }] },
  { id: "ironfist", title: "Iron Fist S1–S2 (Netflix)", year: "~2016", kind: "missed", thread: "avengers", poster: "poster-ironfist", hook: "Danny Rand pulang dari kota mistis K'un-Lun membawa tinju menyala dan musuh The Hand.", characters: [{ id: "danny", note: "Hilang 15 tahun, pulang mengklaim perusahaan keluarganya sambil memburu The Hand.", isNew: true }], terms: [{ term: "K'un-Lun", plain: "Kota mistis tersembunyi tempat Danny dilatih bela diri dan mengalahkan naga demi gelar Iron Fist." }, { term: "Iron Fist", plain: "Gelar penjaga K'un-Lun; chi-nya bisa dipusatkan ke tinju menyala yang mampu menghancurkan apa pun." }], story: ["Danny yang dianggap tewas dalam kecelakaan pesawat pulang ke New York, tapi keluarga Meachum yang menguasai perusahaan ayahnya menolaknya. Dia menemukan The Hand menyusup di perusahaannya dan berperang melawan mereka bersama Colleen Wing, guru bela diri yang ternyata juga pernah dilatih The Hand.", "Pada musim kedua, Danny kehilangan kekuatan Iron Fist ke temannya Davos yang iri, lalu Colleen yang mewarisi tinju menyala itu. Danny pergi berkelana mencari asal-usul Iron Fist lain."], ending: "Colleen menjadi Iron Fist baru dan Danny berdamai dengan masa lalunya. The Hand yang dia buru menjadi musuh bersama di The Defenders.", connects: [{ to: "defenders", label: "The Hand menyerang New York" }, { to: "lukecage", label: "Danny dan Luke bersahabat" }, { to: "daredevil", label: "The Hand juga musuh Matt" }] },
  { id: "defenders", title: "The Defenders (Netflix)", year: "~2016", kind: "missed", thread: "avengers", poster: "poster-defenders", hook: "Daredevil, Jessica, Luke, dan Iron Fist pertama kali satu tim melawan The Hand.", characters: [{ id: "matt", note: "Menyembunyikan identitasnya dari tim sampai terpaksa terbuka." }, { id: "jessica", note: "Paling enggan jadi pahlawan, tapi tetap turun tangan." }, { id: "luke", note: "Perisai utama tim." }, { id: "danny", note: "Incaran The Hand karena tinjunya menjadi kunci membuka pintu bawah tanah mereka." }], terms: [{ term: "Substance", plain: "Zat dari tulang naga yang membuat pimpinan The Hand hidup ratusan tahun; stok terakhirnya berada di bawah New York." }], story: ["The Hand berencana menggali zat keabadian di bawah gedung Midland Circle yang bisa meruntuhkan New York. Empat pahlawan jalanan yang awalnya saling curiga akhirnya bersatu, menghadapi Elektra yang dihidupkan lagi The Hand sebagai senjata bernama Black Sky.", "Di bawah gedung, Matt memilih tinggal menahan Elektra supaya yang lain bisa kabur sebelum gedung diledakkan. Gedung runtuh, Matt dianggap tewas, dan tiga lainnya pulang ke hidup masing-masing."], ending: "Matt ternyata selamat dan dirawat para biarawati, berlanjut ke Daredevil musim ketiga. Ini satu-satunya momen empat Defenders satu tim, dan semuanya resmi kanon MCU.", connects: [{ to: "daredevil", label: "Matt selamat, lanjut musim 3" }, { to: "ironfist", label: "Asal The Hand" }] },
  { id: "punisher", title: "The Punisher S1–S2 (Netflix)", year: "~2016–2017", kind: "missed", thread: "avengers", poster: "poster-punisher", hook: "Frank Castle memburu pembunuh keluarganya, ternyata konspirasinya sampai ke CIA.", characters: [{ id: "punisher", note: "Mantan tentara pasukan khusus yang membalas kematian keluarganya tanpa ampun.", isNew: true }], terms: [{ term: "Operation Cerberus", plain: "Operasi gelap CIA di Kandahar tempat Frank dan timnya dipakai membunuh target ilegal, akar semua masalahnya." }], story: ["Frank mengira pembunuh keluarganya sudah habis, sampai hacker Micro menunjukkan konspirasi lebih besar: atasannya dulu, William Rawlins dari CIA, dan sahabatnya Billy Russo mengkhianatinya demi menutupi operasi ilegal di Afghanistan. Frank memburu mereka satu per satu sambil melindungi keluarga Micro.", "Frank menumbangkan Rawlins dan merusak wajah Billy Russo, yang berubah jadi Jigsaw di musim kedua lalu memburu Frank lagi. Frank akhirnya menerima jati dirinya sebagai Punisher dan berhenti berpura-pura bisa hidup normal."], ending: "Frank resmi menjadi Punisher penuh waktu. Kiprahnya berlanjut di Born Again, spesial One Last Kill, dan Brand New Day bersama Spider-Man.", connects: [{ to: "daredevil", label: "Frank lahir di Daredevil S2" }, { to: "punisherkill", label: "Frank lepas lagi" }, { to: "brandnewday", label: "Punisher bareng Spider-Man" }] },
  { id: "inhumans", title: "Inhumans", year: "~2017", kind: "missed", thread: "bumi", poster: "poster-inhumans", hook: "Keluarga kerajaan Inhuman di Bulan dikudeta dan terdampar di Hawaii.", characters: [{ id: "blackbolt", note: "Raja yang suaranya berupa senjata pemusnah; komunikasinya pakai bahasa isyarat.", isNew: true }, { id: "medusa", note: "Ratu berambut hidup sekaligus juru bicara Black Bolt.", isNew: true }], terms: [{ term: "Attilan", plain: "Kota Inhuman yang tersembunyi di Bulan, jauh dari manusia Bumi." }, { term: "Terrigenesis", plain: "Proses kabut Terrigen membangkitkan gen Inhuman dan memberi kekuatan, atau terkadang tidak memberi apa pun." }], story: ["Black Bolt dan Medusa memerintah Attilan di Bulan dengan sistem kasta ketat. Adik Black Bolt, Maximus, yang tidak mendapat kekuatan, mengkudeta takhta dan membuang keluarga kerajaan ke Bumi hingga terpisah di Hawaii. Mereka harus berkumpul lagi dan merebut Attilan sebelum Maximus menghancurkan kubah kotanya.", "Keluarga kerajaan akhirnya menang, tapi Attilan tak bisa diselamatkan dan para Inhuman mengungsi ke Bumi untuk hidup terbuka di antara manusia."], ending: "Inhuman pindah ke Bumi, lalu serialnya berhenti tanpa pernah disinggung film MCU. Statusnya kanon longgar karena tidak masuk timeline resmi, meski varian Black Bolt sempat muncul di Doctor Strange 2 sebagai anggota Illuminati.", connects: [{ to: "agentsofshield", label: "Inhuman di Bumi" }, { to: "strange2", label: "Black Bolt varian di Illuminati" }] },
  { id: "runaways", title: "Runaways S1–S3", year: "~2017–2018", kind: "missed", thread: "bumi", poster: "poster-runaways", hook: "Enam remaja menemukan orang tua mereka ternyata perkumpulan penjahat pemuja alien.", characters: [{ id: "nico", note: "Penyihir muda pemegang Staff of One; setiap mantra hanya bisa dipakai sekali.", isNew: true }], terms: [{ term: "The Pride", plain: "Perkumpulan orang tua para Runaways yang mengorbankan remaja untuk alien Jonah demi kekayaan dan umur panjang." }], story: ["Enam remaja Los Angeles yang dulu bersahabat memergoki orang tua mereka melakukan ritual pengorbanan sebagai perkumpulan bernama Pride. Mereka kabur dari rumah, menemukan kekuatan masing-masing seperti sihir, dinosaurus telepatik, sarung tangan super, serta cahaya alien, lalu melawan orang tua mereka sendiri.", "Ternyata Pride melayani Jonah, alien yang mencari tubuh baru. Para remaja mengalahkannya, lalu berhadapan dengan penyihir Morgan le Fay dari dimensi gelap yang mengincar Nico. Cloak & Dagger ikut membantu di musim ketiga."], ending: "Para Runaways menempuh jalan masing-masing sambil tetap menjadi keluarga pilihan. Statusnya kanon longgar: menyebut Avengers dan Stark, tapi tidak ada di timeline resmi Disney+.", connects: [{ to: "cloakdagger", label: "Tyrone dan Tandy mampir" }] },
  { id: "cloakdagger", title: "Cloak & Dagger S1–S2", year: "~2017–2018", kind: "missed", thread: "bumi", poster: "poster-cloakdagger", hook: "Dua remaja New Orleans mendapat kekuatan gelap dan cahaya dari ledakan rig minyak yang sama.", characters: [{ id: "tyrone", note: "Bisa teleportasi lewat kegelapan dan merasakan ketakutan orang.", isNew: true }, { id: "tandy", note: "Membuat belati cahaya dan bisa melihat harapan orang.", isNew: true }], terms: [{ term: "Roxxon", plain: "Perusahaan energi kotor yang rig-nya meledak dan memberi Tyrone serta Tandy kekuatan; perusahaan yang sama muncul di film MCU." }], story: ["Tyrone dan Tandy sama-sama selamat dari ledakan rig Roxxon waktu kecil. Saat remaja, kekuatan mereka bangkit: Tyrone berteleportasi lewat bayangan, Tandy membuat belati cahaya. Mereka memburu kebenaran soal ledakan itu, termasuk polisi korup pembunuh kakak Tyrone.", "Pada musim kedua mereka melawan perdagangan manusia dan dewa Loa bernama D'Spayre yang memakan keputusasaan kota. Keduanya menerima peran sebagai Cloak & Dagger dan meninggalkan New Orleans untuk berkelana."], ending: "Mereka menjadi duo pahlawan keliling dan sempat mampir di Runaways musim ketiga. Statusnya kanon longgar, tersambung lewat Roxxon tanpa masuk timeline resmi Disney+.", connects: [{ to: "runaways", label: "Mampir ke Runaways S3" }] },
  { id: "helstrom", title: "Helstrom", year: "~2020", kind: "missed", thread: "doom", poster: "poster-helstrom", hook: "Kakak-beradik anak pembunuh berantai berburu iblis, berdiri di luar kanon MCU.", characters: [{ id: "daimon", note: "Profesor yang diam-diam pengusir iblis dengan kekuatan warisan ayahnya.", isNew: true }, { id: "ana", note: "Adiknya yang memakai kekuatan gelap untuk menghukum orang jahat.", isNew: true }], terms: [{ term: "Kenapa bukan MCU", plain: "Showrunner-nya sendiri menyatakan Helstrom bukan bagian MCU. Awalnya direncanakan jadi serial horor Marvel lalu dilepas ke kontinuitas sendiri, sehingga di peta ditaruh di cabang kecil terpisah." }], story: ["Daimon dan Ana Helstrom adalah anak pembunuh berantai yang dirasuki iblis kuno, sementara ibu mereka dirawat di rumah sakit jiwa karena dirasuki iblis lain. Daimon memburu orang kerasukan demi menyelamatkan mereka, sedangkan Ana membunuh penjahat, sampai keduanya terpaksa bekerja sama saat para iblis berkumpul.", "Mereka mengalahkan iblis yang merasuki ibu mereka, tapi ayah mereka yang jauh lebih kuat mulai bangkit dan Ana memilih mendekati sisi gelapnya."], ending: "Serialnya berhenti di satu musim dan tidak tersambung ke judul MCU mana pun. Tetap dimasukkan ke peta agar lengkap dengan label jujur: bukan MCU.", connects: [{ to: "agentsofshield", label: "Sama-sama era Marvel Television" }] },
);

NODES.push(...LEGACY_NODES);

const ANIMATED_IDS = new Set(["xmen97", "yfnspidey", "eyeswakanda", "zombies", "xmentas", "xmenevolution", "wolverinexmen", "animewolverine", "animexmen", "avengersemh", "avengersassemble", "modok", "hitmonkey"]);
for (let i = NODES.length - 1; i >= 0; i--) {
  if (ANIMATED_IDS.has(NODES[i]!.id)) NODES.splice(i, 1);
}
for (const node of NODES) {
  node.connects = node.connects.filter((c) => !ANIMATED_IDS.has(c.to));
}

export const CHRONO_ORDER: string[] = ["cap1", "agentcarter", "captainmarvel", "ironman", "ironman2", "hulk2008", "thor1", "oneshots", "avengers1", "ironman3", "thor2", "agentsofshield", "cap2", "gotg1", "gotg2", "groot", "daredevil", "jessicajones", "aou", "antman1", "lukecage", "ironfist", "defenders", "civilwar", "blackwidow", "blackpanther", "homecoming", "yfnspidey", "punisher", "strange1", "ragnarok", "inhumans", "runaways", "cloakdagger", "antwasp", "infinitywar", "zombies", "endgame", "helstrom", "loki", "whatif", "modok", "hitmonkey", "wandavision", "falcon", "eternals", "howardduck", "punisher1989", "generationx", "blade1", "blade2", "blade3", "daredevil2003", "elektra2005", "hulk2003", "punisher2004", "punisherwarzone", "manthing", "ff2005", "ff2007", "ff2015", "ghostrider1", "ghostrider2", "xmentas", "xmen97", "firstclass", "origins", "xmen2000", "x2", "x3", "thewolverine", "dofp", "apocalypse", "darkphoenix", "deadpool1", "deadpool2", "newmutants", "logan", "legion", "gifted", "xmenevolution", "wolverinexmen", "animewolverine", "animexmen", "avengersemh", "avengersassemble", "dpw", "farfromhome", "shangchi", "spiderman1", "spiderman2", "spiderman3", "tasm1", "tasm2", "venom1", "venom2", "venom3", "morbius", "madameweb", "kraven", "intospiderverse", "spidernoir", "nowayhome", "hawkeye", "echo", "moonknight", "strange2", "msmarvel", "thor4", "shehulk", "werewolf", "holiday", "wakanda", "ironheart", "quantumania", "gotg3", "secretinvasion", "marvels", "agatha", "bnw", "bornagain", "thunderbolts", "eyeswakanda", "ff", "wonderman", "punisherkill", "visionquest", "brandnewday", "doomsday"].filter((id) => !ANIMATED_IDS.has(id));
NODES.sort((a, b) => { const ia = CHRONO_ORDER.indexOf(a.id); const ib = CHRONO_ORDER.indexOf(b.id); return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib); });

export interface TourStep {
  title: string;
  body: string;
  focus?: string;
  thread?: ThreadId;
}

export const TOUR: TourStep[] = [
  {
    title: "Gambar besarnya dulu",
    body: "Peta ini disusun urut kronologis kejadian cerita, bukan urutan rilis. Paling kiri ada Captain America: The First Avenger (1943–45), lalu Captain Marvel (1995), Iron Man (~2010), sampai Brand New Day (~2028) dan Doomsday di ujung kanan. Mengikuti aturan serial Loki, cabang semesta lain mengalir terbuka ke kanan tanpa menyatu kembali, sementara jembatan emas menandai persimpangan dan incursion. Poster bertanda hijau adalah judul yang sudah kamu tandai selesai ditonton.",
  },
  {
    title: "Benang 1 · Semesta Rusak",
    body: THREADS[0]!.intro.join(" "),
    thread: "semesta",
  },
  {
    title: "Titik awalnya: Loki dan No Way Home",
    body: "Dua judul ini yang membuka pintu multiverse. Cabang Loki lahir dari momen pencurian Tesseract di The Avengers (2012) saat Time Heist Endgame lalu melayang di luar waktu bersama What If...?. Mantra Strange yang rusak di No Way Home kemudian membuat semesta saling mengenal. Tanpa keduanya, tidak ada Doomsday.",
    focus: "loki",
    thread: "semesta",
  },
  {
    title: "Kang, penakluk yang gagal",
    body: "Di Quantumania, varian Kang yang dibuang hampir kabur menaklukkan multiverse dan dewan ribuan Kang mulai waspada. Ancaman Kang kemudian digeser Doom, tapi kerusakan multiverse yang dia peringatkan tetap berjalan.",
    focus: "quantumania",
    thread: "semesta",
  },
  {
    title: "Pintu ke X-Men terbuka",
    body: "Monica Rambeau terdampar di semesta X-Men di akhir The Marvels, dan Deadpool & Wolverine membuktikan karakter Fox bisa menyeberang lewat jembatan multiverse. Itulah sebabnya Professor X dan Magneto bisa satu layar dengan Avengers.",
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
    body: "Sam membentuk Avengers resmi, sedangkan Valentina mengumumkan tim antihero-nya sebagai The New Avengers. Di post-credits Thunderbolts*, 14 bulan kemudian mereka sudah saling menggugat hak nama, tepat sebelum kapal Fantastic Four muncul di atmosfer Bumi.",
    focus: "thunderbolts",
    thread: "avengers",
  },
  {
    title: "Peter sendirian, mutan muncul",
    body: "Di Brand New Day, Peter hidup tanpa dikenal siapa pun, Jean Grey muncul sebagai mutan di semesta utama, Hulk retak, dan post-credits menunjukkan pelacak Ned mendeteksi Spider-Man di luar angkasa melewati Bulan.",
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
    body: "Eternals meninggalkan mayat Celestial berisi adamantium yang diperebutkan di Brave New World, tempat Samuel Sterns juga memberi peringatan soal dunia lain yang datang. Wakanda kini dipimpin Shuri dan bersekutu dengan Namor, Thor mengasuh Love, dan gelang Shang-Chi mengirim sinyal misterius.",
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
    body: "Wanda dianggap tewas di Doctor Strange 2, sementara anak-anaknya hidup lagi di Agatha dan VisionQuest. Di post-credits VisionQuest, Doom mengangkat reruntuhan Wundagore dan membangunkan Wanda karena menginginkan kekuatannya.",
    focus: "visionquest",
    thread: "doom",
  },
  {
    title: "Fantastic Four dan bayi Franklin",
    body: "Di Bumi-828 (1964), Galactus mengincar bayi Franklin yang mampu menghidupkan orang mati. Di post-credits, Doom sudah duduk di kamar Franklin dan bocah itu menyentuh wajah Doom. Setelah itu kapal Fantastic Four tiba di Bumi utama.",
    focus: "ff",
    thread: "doom",
  },
  {
    title: "Semuanya ketemu di sini",
    body: "Tiga Bumi, dua kubu Avengers, kembalinya Steve Rogers, X-Men, Fantastic Four, Wanda yang dibangunkan Doom, dan multiverse yang runtuh. Semua bertemu di Avengers: Doomsday menuju Avengers: Secret Wars (Desember 2027). Klik poster mana pun untuk detailnya, atau uji pemahaman lewat kuis.",
    focus: "doomsday",
  },
];

export interface QuizQ {
  q: string;
  options: string[];
  answer: number;
  explain: string;
  thread: ThreadId;
  nodeId: string;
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
    thread: "semesta",
    nodeId: "loki",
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
    thread: "avengers",
    nodeId: "thunderbolts",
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
    thread: "bumi",
    nodeId: "eternals",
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
    thread: "semesta",
    nodeId: "marvels",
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
    thread: "semesta",
    nodeId: "dpw",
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
    thread: "doom",
    nodeId: "agatha",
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
    thread: "doom",
    nodeId: "visionquest",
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
    thread: "avengers",
    nodeId: "brandnewday",
  },
];

export const nodeById = (id: string) => NODES.find((n) => n.id === id);
export const threadById = (id: ThreadId) => THREADS.find((t) => t.id === id)!;

export type CanonKind = "mcu" | "other" | "outside" | "loose" | "nonmcu";

export interface CanonInfo {
  kind: CanonKind;
  animated: boolean;
  badge: string;
  color: string;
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
    "Animasi semesta terpisah: lanjutan serial X-Men tahun 90-an, bukan semesta Fox film live-action dan bukan MCU. Ditaruh di jalur atas bersama cabang mutan; tahun 1997 adalah tahun di semestanya sendiri.",
  xmen2000:
    "Semesta lain (Bumi-10005, semesta Fox). Cabangnya mengalir terbuka ke kanan sebagai dunia sendiri, lalu terhubung lewat jembatan emas saat crossover di Deadpool & Wolverine dan incursion di Doomsday. Tahun 2000 adalah tahun di semestanya sendiri.",
  firstclass: "Semesta lain (Bumi-10005, semesta Fox): awal persahabatan dan perpecahan Xavier muda dengan Magneto muda di timeline lama.",
  origins: "Semesta lain (Bumi-10005, semesta Fox): asal-usul Logan dan eksperimen adamantium Stryker di timeline lama.",
  thewolverine: "Semesta lain (Bumi-10005, semesta Fox): Logan di Jepang setelah The Last Stand, sebelum peringatan soal Sentinel.",
  apocalypse: "Semesta lain (Bumi-10005, semesta Fox): X-Men muda melawan mutan pertama di timeline baru setelah reset Days of Future Past.",
  darkphoenix: "Semesta lain (Bumi-10005, semesta Fox): penutup saga utama X-Men Fox saat Jean menyerap Phoenix Force sepenuhnya.",
  newmutants: "Semesta lain (Bumi-10005, semesta Fox): lima remaja mutan melawan Essex Corporation, berdiri sendiri tanpa lanjutan.",
  x2: "Semesta lain (Bumi-10005, semesta Fox), lanjutan X-Men (2000) di cabang terbuka yang sama.",
  x3: "Semesta lain (Bumi-10005, semesta Fox). Timeline kelam ini kemudian diubah lewat Days of Future Past.",
  dofp: "Semesta lain (Bumi-10005, semesta Fox) setelah timeline direset. Karakter Fox menyeberang lewat jembatan emas di Deadpool & Wolverine dan Doomsday.",
  deadpool1: "Semesta lain (Bumi-10005): asal Wade Wilson di semesta Fox, sebelum ia menyeberang lewat TVA.",
  logan: "Semesta lain (Bumi-10005): masa depan semesta Fox tempat Wolverine asli gugur dan Laura diperkenalkan.",
  deadpool2: "Semesta lain (Bumi-10005): Wade mengacak masa lalu dengan mesin waktu Cable sebelum TVA menangkapnya.",
  spiderman1: "Semesta lain (semesta Raimi/Tobey): asal Peter Parker versi Tobey Maguire.",
  spiderman2: "Semesta lain (semesta Raimi/Tobey): Peter melawan Doc Ock dan hampir berhenti jadi Spider-Man.",
  spiderman3: "Semesta lain (semesta Raimi/Tobey): symbiote, Sandman, dan Venom. Peter versi ini kemudian menyeberang di No Way Home.",
  ff: "Semesta lain (Bumi-828, 1964): Fantastic Four hidup di Bumi retro-futuristik mereka sendiri. Cabangnya mengalir terbuka di bawah garis utama, lalu jembatan emas menandai kapal mereka masuk ke semesta MCU menjelang Doomsday.",
  yfnspidey:
    "Animasi semesta terpisah: Peter Parker versi lain yang menyimpang dari era Homecoming. Cabangnya mengalir terbuka ke kanan, tidak kembali ke Sacred Timeline.",
  zombies:
    "Animasi semesta lain: cabang alternatif yang menyimpang dari era Infinity War saat virus kuantum mengubah pahlawan jadi zombie. Cabangnya mengalir terbuka di luar Sacred Timeline.",
  loki: "Di luar waktu: TVA berada di luar timeline, sehingga Loki tidak terikat posisi tahun di garis utama. Cabangnya berangkat dari titik The Avengers (2012) saat Time Heist Endgame membuat Loki kabur membawa Tesseract, lalu melayang di atas sambil menggenggam semua cabang multiverse.",
  whatif:
    "Animasi di luar waktu: Watcher mengamati cabang-cabang semesta dari luar aliran waktu. Tiap episode adalah cabang alternatif di luar Sacred Timeline.",
  groot:
    "Animasi, tapi kanon MCU: kumpulan cerita pendek Baby Groot ini terjadi langsung di Sacred Timeline di antara Guardians Vol. 1 dan Vol. 2.",
  eyeswakanda:
    "Animasi, tapi kanon MCU: antologi Wakanda lintas era di Sacred Timeline. Posisinya ditaruh sesudah Thunderbolts* mengikuti acuan timeline, sementara tiap episodenya melompati zaman.",
  agentcarter:
    "Kanon MCU: kisah Peggy sesudah Captain America: The First Avenger, sebelum ikut mendirikan S.H.I.E.L.D. Jarvis-nya adalah asal nama J.A.R.V.I.S. milik Tony, dan Peggy inilah yang ditemui Steve di akhir Endgame.",
  agentsofshield:
    "Kanon MCU dengan catatan: musim awalnya menempel rapi ke film (Hydra di Winter Soldier, Inhuman, Coulson hidup lagi), tapi musim akhir mengabaikan Snap dan serial ini tidak masuk timeline resmi Disney+.",
  daredevil:
    "Kanon MCU: serial Netflix Defenders Saga resmi masuk timeline MCU di Disney+ sejak 2024. Matt dan Kingpin yang sama berlanjut ke Hawkeye, Echo, dan Born Again.",
  jessicajones:
    "Kanon MCU: bagian Defenders Saga Netflix yang resmi di timeline Disney+. Jessica kembali membantu Matt di Born Again.",
  lukecage:
    "Kanon MCU: bagian Defenders Saga Netflix yang resmi di timeline Disney+, berlatar Harlem sesudah Ant-Man.",
  ironfist:
    "Kanon MCU: bagian Defenders Saga Netflix yang resmi di timeline Disney+. The Hand yang dia buru menjadi musuh bersama para Defenders.",
  defenders:
    "Kanon MCU: crossover Defenders Saga Netflix yang resmi di timeline Disney+ sebelum Civil War.",
  punisher:
    "Kanon MCU: Frank Castle dari Daredevil musim kedua, resmi di timeline Disney+ sesudah Homecoming. Berlanjut ke Born Again, One Last Kill, dan Brand New Day.",
  inhumans:
    "Kanon longgar: dibuat nyambung ke Agents of S.H.I.E.L.D. soal Inhuman, tapi tidak ada di timeline resmi Disney+ dan tak pernah disinggung film. Tetap di garis utama dengan label jujur.",
  runaways:
    "Kanon longgar: menyebut Avengers dan Stark, tapi tidak ada di timeline resmi Disney+ dan tidak disinggung judul lain.",
  cloakdagger:
    "Kanon longgar: tersambung lewat perusahaan Roxxon dan mampir ke Runaways, tapi tidak ada di timeline resmi Disney+.",
  helstrom:
    "Bukan MCU: showrunner-nya sendiri menyatakan serial ini berada di kontinuitas terpisah. Posternya ditaruh di cabang kecil bawah agar tidak tercampur dengan Sacred Timeline.",
  oneshots: "Kanon MCU: delapan film pendek yang mengisi celah di antara film-film MCU, dari Peggy 1946 sampai Team Thor. Ditaruh di cabang kecil dekat era Phase 1 karena rentangnya menyebar.",
  tasm1: "Semesta lain (Bumi-120703): Peter Parker versi Andrew Garfield, yang menyeberang ke MCU di No Way Home.",
  tasm2: "Semesta lain (Bumi-120703): kematian Gwen Stacy yang dibawa Peter Andrew ke No Way Home.",
  venom1: "Semesta lain (Bumi-688, Sony): asal Eddie Brock dan Venom versi Tom Hardy.",
  venom2: "Semesta lain (Bumi-688, Sony): adegan kreditnya memindahkan Eddie ke MCU, jembatan ke No Way Home.",
  venom3: "Semesta lain (Bumi-688, Sony): penutup trilogi Venom, Knull belum terhubung ke MCU.",
  ff2005: "Semesta lain (Bumi-121698): Fantastic Four lama, Johnny Storm-nya Chris Evans yang kembali di Deadpool & Wolverine.",
  ff2007: "Semesta lain (Bumi-121698): Silver Surfer dan Galactus versi awan kosmik.",
  daredevil2003: "Semesta lain (Bumi-701306): Daredevil versi Ben Affleck dan Elektra versi Jennifer Garner.",
  elektra2005: "Semesta lain (Bumi-701306): Elektra hidup lagi, menjelaskan kehadirannya di Deadpool & Wolverine.",
  blade1: "Semesta lain (Bumi-26320): Blade versi Wesley Snipes, pendahulu era film Marvel modern.",
  blade2: "Semesta lain: Blade bekerja sama dengan vampir melawan Reaper.",
  blade3: "Semesta lain: penutup trilogi Blade, Dracula asli bangkit.",
  xmentas: "Animasi semesta terpisah (Bumi-92131): serial X-Men 90-an yang dilanjutkan langsung oleh X-Men '97.",
  legion: "Semesta lain: serial mutan Fox paralel, bukan kontinuitas film X-Men.",
  gifted: "Semesta lain: serial mutan Fox paralel setelah X-Men menghilang.",
  modok: "Animasi bukan MCU: komedi dewasa Marvel Television di semesta sendiri.",
  hitmonkey: "Animasi bukan MCU: animasi dewasa Marvel Television di semesta sendiri.",
  morbius: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  madameweb: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  kraven: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  intospiderverse: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  acrossspiderverse: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  spidernoir: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  ff2015: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  ghostrider1: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  ghostrider2: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  hulk2003: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  punisher1989: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  punisher2004: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  punisherwarzone: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  howardduck: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  manthing: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  generationx: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  xmenevolution: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  wolverinexmen: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  animewolverine: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  animexmen: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  avengersemh: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  avengersassemble: "Semesta lain: judul legacy/animasi di luar Sacred Timeline, dimasukkan untuk kelengkapan katalog multiverse.",
  dpw: "Kanon MCU: berlatar TVA dan semesta Wade, menjadi titik resmi semesta Fox bersilangan dengan MCU lewat jembatan emas tanpa menggabungkan kedua semesta.",
};

const OTHER_UNIVERSE = new Set([
  "xmen97", "firstclass", "origins", "xmen2000", "x2", "x3", "thewolverine", "dofp", "apocalypse", "darkphoenix", "deadpool1", "deadpool2", "newmutants", "logan", "spiderman1", "spiderman2", "spiderman3", "ff",
  "yfnspidey", "zombies",
  "tasm1", "tasm2", "venom1", "venom2", "venom3", "morbius", "madameweb", "kraven", "intospiderverse", "acrossspiderverse", "spidernoir", "ff2005", "ff2007", "ff2015", "daredevil2003", "elektra2005", "blade1", "blade2", "blade3", "ghostrider1", "ghostrider2", "hulk2003", "punisher1989", "punisher2004", "punisherwarzone", "howardduck", "manthing", "generationx", "xmentas", "legion", "gifted", "xmenevolution", "wolverinexmen", "animewolverine", "animexmen", "avengersemh", "avengersassemble",
]);
const OUTSIDE_TIME = new Set(["loki", "whatif"]);
const LOOSE_CANON = new Set(["inhumans", "runaways", "cloakdagger"]);
const NON_MCU = new Set(["helstrom", "modok", "hitmonkey"]);
const ANIMATED = new Set([
  "xmen97", "yfnspidey", "zombies", "whatif", "groot", "eyeswakanda",
  "xmentas", "xmenevolution", "wolverinexmen", "animewolverine", "animexmen", "avengersemh", "avengersassemble", "modok", "hitmonkey", "intospiderverse", "acrossspiderverse",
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


export const SAWERIA_URL = "https://saweria.co/ruby80";

export type MediaType = "movie" | "series" | "special";

export interface NodeMeta {
  mediaType: MediaType;
  releaseYear: number;
  releaseOrder: number;
  imdb: number | null;
  fastTrack: boolean;
  optional: boolean;
}

const NODE_META: Record<string, NodeMeta> = {
  firstclass: { mediaType: "movie", releaseYear: 2011, releaseOrder: 27, imdb: 7.7, fastTrack: false, optional: true },
  origins: { mediaType: "movie", releaseYear: 2009, releaseOrder: 24, imdb: 6.5, fastTrack: false, optional: true },
  thewolverine: { mediaType: "movie", releaseYear: 2013, releaseOrder: 34, imdb: 6.7, fastTrack: false, optional: true },
  apocalypse: { mediaType: "movie", releaseYear: 2016, releaseOrder: 49, imdb: 6.9, fastTrack: false, optional: true },
  darkphoenix: { mediaType: "movie", releaseYear: 2019, releaseOrder: 71, imdb: 5.7, fastTrack: false, optional: true },
  newmutants: { mediaType: "movie", releaseYear: 2020, releaseOrder: 73, imdb: 5.3, fastTrack: false, optional: true },
  xmen2000: { mediaType: "movie", releaseYear: 2000, releaseOrder: 5, imdb: 7.3, fastTrack: true, optional: false },
  spiderman1: { mediaType: "movie", releaseYear: 2002, releaseOrder: 7, imdb: 7.4, fastTrack: false, optional: true },
  spiderman2: { mediaType: "movie", releaseYear: 2004, releaseOrder: 12, imdb: 7.5, fastTrack: false, optional: true },
  spiderman3: { mediaType: "movie", releaseYear: 2007, releaseOrder: 19, imdb: 6.3, fastTrack: false, optional: true },
  x2: { mediaType: "movie", releaseYear: 2003, releaseOrder: 9, imdb: 7.4, fastTrack: false, optional: true },
  x3: { mediaType: "movie", releaseYear: 2006, releaseOrder: 17, imdb: 6.7, fastTrack: false, optional: true },
  ironman: { mediaType: "movie", releaseYear: 2008, releaseOrder: 21, imdb: 7.9, fastTrack: false, optional: false },
  hulk2008: { mediaType: "movie", releaseYear: 2008, releaseOrder: 22, imdb: 6.6, fastTrack: false, optional: false },
  ironman2: { mediaType: "movie", releaseYear: 2010, releaseOrder: 25, imdb: 6.9, fastTrack: false, optional: false },
  thor1: { mediaType: "movie", releaseYear: 2011, releaseOrder: 26, imdb: 7.0, fastTrack: false, optional: false },
  cap1: { mediaType: "movie", releaseYear: 2011, releaseOrder: 28, imdb: 6.9, fastTrack: false, optional: false },
  avengers1: { mediaType: "movie", releaseYear: 2012, releaseOrder: 31, imdb: 8.0, fastTrack: true, optional: false },
  ironman3: { mediaType: "movie", releaseYear: 2013, releaseOrder: 33, imdb: 7.1, fastTrack: false, optional: false },
  agentsofshield: { mediaType: "series", releaseYear: 2013, releaseOrder: 35, imdb: 7.5, fastTrack: false, optional: true },
  thor2: { mediaType: "movie", releaseYear: 2013, releaseOrder: 36, imdb: 6.7, fastTrack: false, optional: false },
  cap2: { mediaType: "movie", releaseYear: 2014, releaseOrder: 37, imdb: 7.7, fastTrack: true, optional: false },
  dofp: { mediaType: "movie", releaseYear: 2014, releaseOrder: 39, imdb: 7.9, fastTrack: false, optional: true },
  gotg1: { mediaType: "movie", releaseYear: 2014, releaseOrder: 40, imdb: 8.0, fastTrack: false, optional: false },
  agentcarter: { mediaType: "series", releaseYear: 2015, releaseOrder: 41, imdb: 7.9, fastTrack: false, optional: true },
  daredevil: { mediaType: "series", releaseYear: 2015, releaseOrder: 42, imdb: 8.6, fastTrack: false, optional: true },
  aou: { mediaType: "movie", releaseYear: 2015, releaseOrder: 43, imdb: 7.3, fastTrack: true, optional: false },
  antman1: { mediaType: "movie", releaseYear: 2015, releaseOrder: 44, imdb: 7.2, fastTrack: false, optional: false },
  jessicajones: { mediaType: "series", releaseYear: 2015, releaseOrder: 46, imdb: 7.9, fastTrack: false, optional: true },
  deadpool1: { mediaType: "movie", releaseYear: 2016, releaseOrder: 47, imdb: 8.0, fastTrack: false, optional: true },
  logan: { mediaType: "movie", releaseYear: 2017, releaseOrder: 53, imdb: 8.1, fastTrack: false, optional: true },
  deadpool2: { mediaType: "movie", releaseYear: 2018, releaseOrder: 65, imdb: 7.6, fastTrack: false, optional: true },
  civilwar: { mediaType: "movie", releaseYear: 2016, releaseOrder: 48, imdb: 7.8, fastTrack: true, optional: false },
  lukecage: { mediaType: "series", releaseYear: 2016, releaseOrder: 50, imdb: 7.2, fastTrack: false, optional: true },
  strange1: { mediaType: "movie", releaseYear: 2016, releaseOrder: 51, imdb: 7.5, fastTrack: false, optional: false },
  ironfist: { mediaType: "series", releaseYear: 2017, releaseOrder: 54, imdb: 6.4, fastTrack: false, optional: true },
  gotg2: { mediaType: "movie", releaseYear: 2017, releaseOrder: 55, imdb: 7.6, fastTrack: false, optional: false },
  homecoming: { mediaType: "movie", releaseYear: 2017, releaseOrder: 56, imdb: 7.4, fastTrack: false, optional: false },
  defenders: { mediaType: "series", releaseYear: 2017, releaseOrder: 57, imdb: 7.2, fastTrack: false, optional: true },
  inhumans: { mediaType: "series", releaseYear: 2017, releaseOrder: 58, imdb: 4.9, fastTrack: false, optional: true },
  ragnarok: { mediaType: "movie", releaseYear: 2017, releaseOrder: 60, imdb: 7.9, fastTrack: false, optional: false },
  punisher: { mediaType: "series", releaseYear: 2017, releaseOrder: 61, imdb: 8.4, fastTrack: false, optional: true },
  runaways: { mediaType: "series", releaseYear: 2017, releaseOrder: 62, imdb: 6.9, fastTrack: false, optional: true },
  blackpanther: { mediaType: "movie", releaseYear: 2018, releaseOrder: 63, imdb: 7.3, fastTrack: false, optional: false },
  infinitywar: { mediaType: "movie", releaseYear: 2018, releaseOrder: 64, imdb: 8.4, fastTrack: true, optional: false },
  cloakdagger: { mediaType: "series", releaseYear: 2018, releaseOrder: 66, imdb: 6.6, fastTrack: false, optional: true },
  antwasp: { mediaType: "movie", releaseYear: 2018, releaseOrder: 67, imdb: 7.0, fastTrack: false, optional: false },
  captainmarvel: { mediaType: "movie", releaseYear: 2019, releaseOrder: 69, imdb: 6.8, fastTrack: false, optional: false },
  endgame: { mediaType: "movie", releaseYear: 2019, releaseOrder: 70, imdb: 8.4, fastTrack: true, optional: false },
  farfromhome: { mediaType: "movie", releaseYear: 2019, releaseOrder: 72, imdb: 7.4, fastTrack: false, optional: false },
  helstrom: { mediaType: "series", releaseYear: 2020, releaseOrder: 74, imdb: 6.7, fastTrack: false, optional: true },
  wandavision: { mediaType: "series", releaseYear: 2021, releaseOrder: 75, imdb: 7.9, fastTrack: true, optional: false },
  falcon: { mediaType: "series", releaseYear: 2021, releaseOrder: 76, imdb: 7.1, fastTrack: true, optional: false },
  loki: { mediaType: "series", releaseYear: 2021, releaseOrder: 78, imdb: 8.2, fastTrack: true, optional: false },
  blackwidow: { mediaType: "movie", releaseYear: 2021, releaseOrder: 79, imdb: 6.6, fastTrack: false, optional: false },
  whatif: { mediaType: "series", releaseYear: 2021, releaseOrder: 89, imdb: 7.4, fastTrack: false, optional: true },
  shangchi: { mediaType: "movie", releaseYear: 2021, releaseOrder: 80, imdb: 7.4, fastTrack: true, optional: false },
  eternals: { mediaType: "movie", releaseYear: 2021, releaseOrder: 81, imdb: 6.3, fastTrack: true, optional: false },
  hawkeye: { mediaType: "series", releaseYear: 2021, releaseOrder: 83, imdb: 7.5, fastTrack: false, optional: true },
  nowayhome: { mediaType: "movie", releaseYear: 2021, releaseOrder: 84, imdb: 8.2, fastTrack: true, optional: false },
  moonknight: { mediaType: "series", releaseYear: 2022, releaseOrder: 85, imdb: 7.3, fastTrack: false, optional: true },
  strange2: { mediaType: "movie", releaseYear: 2022, releaseOrder: 87, imdb: 6.9, fastTrack: true, optional: false },
  msmarvel: { mediaType: "series", releaseYear: 2022, releaseOrder: 88, imdb: 6.2, fastTrack: false, optional: true },
  thor4: { mediaType: "movie", releaseYear: 2022, releaseOrder: 90, imdb: 6.2, fastTrack: false, optional: false },
  groot: { mediaType: "series", releaseYear: 2022, releaseOrder: 102, imdb: 6.7, fastTrack: false, optional: true },
  shehulk: { mediaType: "series", releaseYear: 2022, releaseOrder: 91, imdb: 5.3, fastTrack: false, optional: true },
  werewolf: { mediaType: "special", releaseYear: 2022, releaseOrder: 92, imdb: 7.2, fastTrack: false, optional: true },
  wakanda: { mediaType: "movie", releaseYear: 2022, releaseOrder: 93, imdb: 6.7, fastTrack: true, optional: false },
  holiday: { mediaType: "special", releaseYear: 2022, releaseOrder: 94, imdb: 6.9, fastTrack: false, optional: true },
  quantumania: { mediaType: "movie", releaseYear: 2023, releaseOrder: 95, imdb: 6.0, fastTrack: true, optional: false },
  gotg3: { mediaType: "movie", releaseYear: 2023, releaseOrder: 96, imdb: 7.9, fastTrack: false, optional: false },
  secretinvasion: { mediaType: "series", releaseYear: 2023, releaseOrder: 97, imdb: 5.9, fastTrack: false, optional: true },
  marvels: { mediaType: "movie", releaseYear: 2023, releaseOrder: 98, imdb: 5.5, fastTrack: true, optional: false },
  echo: { mediaType: "series", releaseYear: 2024, releaseOrder: 99, imdb: 6.0, fastTrack: false, optional: true },
  xmen97: { mediaType: "series", releaseYear: 2024, releaseOrder: 112, imdb: 8.8, fastTrack: false, optional: true },
  dpw: { mediaType: "movie", releaseYear: 2024, releaseOrder: 101, imdb: 7.6, fastTrack: true, optional: false },
  agatha: { mediaType: "series", releaseYear: 2024, releaseOrder: 103, imdb: 7.2, fastTrack: true, optional: false },
  yfnspidey: { mediaType: "series", releaseYear: 2025, releaseOrder: 117, imdb: 7.5, fastTrack: false, optional: true },
  bnw: { mediaType: "movie", releaseYear: 2025, releaseOrder: 106, imdb: 5.9, fastTrack: true, optional: false },
  bornagain: { mediaType: "series", releaseYear: 2025, releaseOrder: 107, imdb: 8.1, fastTrack: false, optional: true },
  thunderbolts: { mediaType: "movie", releaseYear: 2025, releaseOrder: 108, imdb: 7.5, fastTrack: true, optional: false },
  ironheart: { mediaType: "series", releaseYear: 2025, releaseOrder: 109, imdb: 6.1, fastTrack: false, optional: true },
  ff: { mediaType: "movie", releaseYear: 2025, releaseOrder: 110, imdb: 7.6, fastTrack: true, optional: false },
  eyeswakanda: { mediaType: "series", releaseYear: 2025, releaseOrder: 123, imdb: 6.8, fastTrack: false, optional: true },
  zombies: { mediaType: "series", releaseYear: 2025, releaseOrder: 124, imdb: 7.1, fastTrack: false, optional: true },
  wonderman: { mediaType: "series", releaseYear: 2026, releaseOrder: 112, imdb: 7.0, fastTrack: false, optional: true },
  punisherkill: { mediaType: "special", releaseYear: 2026, releaseOrder: 113, imdb: 7.4, fastTrack: false, optional: true },
  brandnewday: { mediaType: "movie", releaseYear: 2026, releaseOrder: 115, imdb: 7.8, fastTrack: true, optional: false },
  visionquest: { mediaType: "series", releaseYear: 2026, releaseOrder: 116, imdb: 7.6, fastTrack: true, optional: false },
  doomsday: { mediaType: "movie", releaseYear: 2026, releaseOrder: 117, imdb: null, fastTrack: true, optional: false },
  tasm1: { mediaType: "movie", releaseYear: 2012, releaseOrder: 32, imdb: 7.0, fastTrack: false, optional: true },
  tasm2: { mediaType: "movie", releaseYear: 2014, releaseOrder: 38, imdb: 6.6, fastTrack: false, optional: true },
  venom1: { mediaType: "movie", releaseYear: 2018, releaseOrder: 68, imdb: 6.6, fastTrack: false, optional: true },
  venom2: { mediaType: "movie", releaseYear: 2021, releaseOrder: 82, imdb: 5.9, fastTrack: false, optional: true },
  venom3: { mediaType: "movie", releaseYear: 2024, releaseOrder: 104, imdb: 6.0, fastTrack: false, optional: true },
  morbius: { mediaType: "movie", releaseYear: 2022, releaseOrder: 86, imdb: 5.1, fastTrack: false, optional: true },
  madameweb: { mediaType: "movie", releaseYear: 2024, releaseOrder: 100, imdb: 4.1, fastTrack: false, optional: true },
  kraven: { mediaType: "movie", releaseYear: 2024, releaseOrder: 105, imdb: 5.5, fastTrack: false, optional: true },
  intospiderverse: { mediaType: "movie", releaseYear: 2018, releaseOrder: 77, imdb: 8.4, fastTrack: false, optional: true },
  acrossspiderverse: { mediaType: "movie", releaseYear: 2023, releaseOrder: 111, imdb: 8.5, fastTrack: false, optional: true },
  spidernoir: { mediaType: "series", releaseYear: 2026, releaseOrder: 114, imdb: 7.6, fastTrack: false, optional: true },
  ff2005: { mediaType: "movie", releaseYear: 2005, releaseOrder: 16, imdb: 5.7, fastTrack: false, optional: true },
  ff2007: { mediaType: "movie", releaseYear: 2007, releaseOrder: 20, imdb: 5.6, fastTrack: false, optional: true },
  ff2015: { mediaType: "movie", releaseYear: 2015, releaseOrder: 45, imdb: 4.3, fastTrack: false, optional: true },
  daredevil2003: { mediaType: "movie", releaseYear: 2003, releaseOrder: 8, imdb: 5.3, fastTrack: false, optional: true },
  elektra2005: { mediaType: "movie", releaseYear: 2005, releaseOrder: 14, imdb: 4.7, fastTrack: false, optional: true },
  blade1: { mediaType: "movie", releaseYear: 1998, releaseOrder: 4, imdb: 7.1, fastTrack: false, optional: true },
  blade2: { mediaType: "movie", releaseYear: 2002, releaseOrder: 6, imdb: 6.7, fastTrack: false, optional: true },
  blade3: { mediaType: "movie", releaseYear: 2004, releaseOrder: 13, imdb: 5.8, fastTrack: false, optional: true },
  ghostrider1: { mediaType: "movie", releaseYear: 2007, releaseOrder: 18, imdb: 5.3, fastTrack: false, optional: true },
  ghostrider2: { mediaType: "movie", releaseYear: 2012, releaseOrder: 30, imdb: 4.4, fastTrack: false, optional: true },
  hulk2003: { mediaType: "movie", releaseYear: 2003, releaseOrder: 10, imdb: 5.7, fastTrack: false, optional: true },
  punisher1989: { mediaType: "movie", releaseYear: 1989, releaseOrder: 2, imdb: 5.7, fastTrack: false, optional: true },
  punisher2004: { mediaType: "movie", releaseYear: 2004, releaseOrder: 11, imdb: 6.4, fastTrack: false, optional: true },
  punisherwarzone: { mediaType: "movie", releaseYear: 2008, releaseOrder: 23, imdb: 5.9, fastTrack: false, optional: true },
  howardduck: { mediaType: "movie", releaseYear: 1986, releaseOrder: 1, imdb: 4.7, fastTrack: false, optional: true },
  manthing: { mediaType: "movie", releaseYear: 2005, releaseOrder: 15, imdb: 4.1, fastTrack: false, optional: true },
  generationx: { mediaType: "special", releaseYear: 1996, releaseOrder: 3, imdb: 4.4, fastTrack: false, optional: true },
  xmentas: { mediaType: "series", releaseYear: 1992, releaseOrder: 3, imdb: 8.4, fastTrack: false, optional: true },
  legion: { mediaType: "series", releaseYear: 2017, releaseOrder: 52, imdb: 8.1, fastTrack: false, optional: true },
  gifted: { mediaType: "series", releaseYear: 2017, releaseOrder: 59, imdb: 7.2, fastTrack: false, optional: true },
  xmenevolution: { mediaType: "series", releaseYear: 2000, releaseOrder: 7, imdb: 7.8, fastTrack: false, optional: true },
  wolverinexmen: { mediaType: "series", releaseYear: 2009, releaseOrder: 26, imdb: 8.0, fastTrack: false, optional: true },
  animewolverine: { mediaType: "series", releaseYear: 2011, releaseOrder: 30, imdb: 6.1, fastTrack: false, optional: true },
  animexmen: { mediaType: "series", releaseYear: 2011, releaseOrder: 31, imdb: 6.7, fastTrack: false, optional: true },
  avengersemh: { mediaType: "series", releaseYear: 2010, releaseOrder: 29, imdb: 8.3, fastTrack: false, optional: true },
  avengersassemble: { mediaType: "series", releaseYear: 2013, releaseOrder: 40, imdb: 7.0, fastTrack: false, optional: true },
  modok: { mediaType: "series", releaseYear: 2021, releaseOrder: 85, imdb: 6.3, fastTrack: false, optional: true },
  hitmonkey: { mediaType: "series", releaseYear: 2021, releaseOrder: 92, imdb: 7.7, fastTrack: false, optional: true },
  oneshots: { mediaType: "special", releaseYear: 2011, releaseOrder: 29, imdb: 6.9, fastTrack: false, optional: true },
};

const DEFAULT_META: NodeMeta = {
  mediaType: "movie",
  releaseYear: 2026,
  releaseOrder: 999,
  imdb: null,
  fastTrack: false,
  optional: false,
};

export const metaOf = (id: string): NodeMeta => NODE_META[id] ?? DEFAULT_META;

/**
 * Prioritas menonton dipisahkan dari status kanon.
 * - core: jalur inti tracker
 * - supporting: kanon MCU atau semesta lain yang relevan sebagai pendukung
 * - optional: kanon longgar, non-MCU, cabang animasi terpisah, atau tontonan sampingan
 */
export type WatchPriority = "core" | "supporting" | "optional";

const OPTIONAL_PRIORITY = new Set([
  "inhumans",
  "runaways",
  "cloakdagger",
  "helstrom",
  "xmen97",
  "yfnspidey",
  "zombies",
  "groot",
  "werewolf",
  "holiday",
  "eyeswakanda",
  "ff2015", "morbius", "madameweb", "kraven", "intospiderverse", "acrossspiderverse", "spidernoir", "ghostrider1", "ghostrider2", "hulk2003", "punisher1989", "punisher2004", "punisherwarzone", "howardduck", "manthing", "generationx", "xmenevolution", "wolverinexmen", "animewolverine", "animexmen", "avengersemh", "avengersassemble", "modok", "hitmonkey",
]);

export function priorityOf(id: string): WatchPriority {
  if (!metaOf(id).optional) return "core";
  if (OPTIONAL_PRIORITY.has(id)) return "optional";
  return "supporting";
}

export const PRIORITY_LABEL: Record<WatchPriority, string> = {
  core: "Jalur inti",
  supporting: "Pendukung",
  optional: "Opsional",
};

export const PRIORITY_EXPLAIN: Record<WatchPriority, string> = {
  core: "Bagian dari jalur inti tracker menuju Doomsday.",
  supporting:
    "Pendukung: status kanonnya ditampilkan terpisah di atas. Judul ini tetap relevan untuk konteks karakter atau semesta lain, tetapi bukan jalur inti.",
  optional:
    "Opsional: boleh dilewati untuk jalur utama. Status kanonnya tetap ditampilkan terpisah di atas.",
};

export const RELEASE_ORDER: string[] = [...NODES]
  .sort((a, b) => metaOf(a.id).releaseOrder - metaOf(b.id).releaseOrder)
  .map((n) => n.id);

export interface ComingSoonItem {
  id: string;
  title: string;
  phase: "phase6" | "phase7";
  mediaType: MediaType;
  releaseDate: string;
  status: string;
  note: string;
}

export const COMING_SOON: ComingSoonItem[] = ([
  {
    id: "yfnspidey-s2",
    title: "Your Friendly Neighborhood Spider-Man S2",
    phase: "phase6",
    mediaType: "series",
    releaseDate: "13 Jan 2027",
    status: "Dalam produksi",
    note: "Lanjutan semesta animasi cabang Peter Parker dengan kehadiran Daredevil, Spider-Gwen, dan Venom.",
  },
  {
    id: "bornagain-s3",
    title: "Daredevil: Born Again S3",
    phase: "phase6",
    mediaType: "series",
    releaseDate: "Maret 2027",
    status: "Pasca-produksi",
    note: "Musim penutup kisah Matt Murdock melawan kekuasaan Wilson Fisk di New York.",
  },
  {
    id: "xmen97-s3",
    title: "X-Men '97 S3",
    phase: "phase6",
    mediaType: "series",
    releaseDate: "Musim Gugur 2027",
    status: "Dalam pengembangan",
    note: "Melanjutkan petualangan mutan era 90-an setelah konflik Apocalypse di musim kedua.",
  },
  {
    id: "zombies-ws",
    title: "Marvel Zombies: The Winter Soldier",
    phase: "phase6",
    mediaType: "special",
    releaseDate: "Okt 2027",
    status: "Dalam produksi",
    note: "Spesial dua episode yang memperluas cabang semesta zombie setelah musim pertama.",
  },
  {
    id: "secretwars",
    title: "Avengers: Secret Wars",
    phase: "phase6",
    mediaType: "movie",
    releaseDate: "17 Des 2027",
    status: "Sedang syuting",
    note: "Penutup resmi Phase 6 dan Multiverse Saga, lanjutan langsung dari Avengers: Doomsday.",
  },
  {
    id: "xmen-mcu",
    title: "X-Men",
    phase: "phase7",
    mediaType: "movie",
    releaseDate: "5 Mei 2028",
    status: "Pra-produksi",
    note: "Pembuka Phase 7 dan era Mutant Saga yang disutradarai Jake Schreier.",
  },
  {
    id: "ghostrider-mcu",
    title: "Ghost Rider",
    phase: "phase7",
    mediaType: "movie",
    releaseDate: "28 Jul 2028",
    status: "Terkonfirmasi",
    note: "Film solo Ghost Rider garapan Shawn Levy dengan Ryan Gosling sebagai pemeran utama.",
  },
  {
    id: "bp3",
    title: "Black Panther 3",
    phase: "phase7",
    mediaType: "movie",
    releaseDate: "15 Des 2028",
    status: "Dalam pengembangan",
    note: "Penutup trilogi Ryan Coogler bersama David Jonsson, Letitia Wright, dan Winston Duke.",
  },
  {
    id: "zodiac-series",
    title: "Zodiac",
    phase: "phase7",
    mediaType: "series",
    releaseDate: "2028",
    status: "Terkonfirmasi",
    note: "Serial thriller spionase live-action Marvel Television yang diumumkan di NYCC 2026.",
  },
] as ComingSoonItem[]).filter((item) => !["yfnspidey-s2", "xmen97-s3", "zombies-ws"].includes(item.id));
