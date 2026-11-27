import type { GalleryCategory, SiteContent } from '../types/content.ts';

export interface GallerySectionMeta {
  id: GalleryCategory;
  badge: string;
  partLabel: string;
  title: string;
  heading: string;
  description: string;
  leftSummaryLabel: string;
  leftSummaryValue: string;
  rightSummaryLabel: string;
  rightSummaryValue: string;
}

export const GALLERY_SECTIONS_META: GallerySectionMeta[] = [
  {
    id: 'darat',
    badge: 'Galeri 01 · Transportasi Darat',
    partLabel: 'Bagian 01 / 04',
    title: 'Armada Truk & Transportasi Darat',
    heading: 'Kesiapan Unit Tractor Head, Lowbed & Trucking Lintas Wilayah',
    description:
      'Dokumentasi armada darat PT Armada Transport Logistik meliputi unit UD Quester Tractor Head, Lowbed Multi-Axle Trailer, hingga armada Hino 500 Series untuk mobilisasi muatan Oversize Load, Over Dimensional Cargo (ODC), konstruksi baja, dan mesin industri di seluruh jalur darat Indonesia.',
    leftSummaryLabel: 'Jenis Armada Darat',
    leftSummaryValue:
      'UD Quester Tractor Head, Hino 500 Series, Flatbed & Multi-Axle Lowbed Trailer',
    rightSummaryLabel: 'Kapasitas Penanganan',
    rightSummaryValue:
      'Muatan Berat, Over Dimensional (ODC), Turbin, Mesin Tambang & Gelagar Baja',
  },
  {
    id: 'laut',
    badge: 'Galeri 02 · Transportasi Laut',
    partLabel: 'Bagian 02 / 04',
    title: 'Armada Kapal, LCT & Tongkang',
    heading: 'Dukungan Seafreight Antarpulau, Kapal LCT, Tugboat & Tongkang Proyek',
    description:
      'Layanan transportasi laut ARTALOG mengandalkan kapal Landing Craft Tank (LCT), armada tugboat penarik tongkang baja, floating crane barge, serta kapal kargo Ro-Ro yang terdokumentasi dengan spesifikasi teknis (Ship Particular) lengkap untuk menjangkau pelabuhan dan lokasi proyek terpencil.',
    leftSummaryLabel: 'Spesifikasi Kapal LCT',
    leftSummaryValue:
      'LCT Empat Saudara 07 (GT 518 · 59,10 m) & LCT Empat Saudara 06 (GT 475 · 55,45 m)',
    rightSummaryLabel: 'Operasi Maritim',
    rightSummaryValue:
      'Tug & Barge, Floating Crane Barge, Ro-Ro Deck Stowage & Lashing Muatan Proyek',
  },
  {
    id: 'bongkar-muat',
    badge: 'Galeri 03 · Stevedoring & Lifting',
    partLabel: 'Bagian 03 / 04',
    title: 'Operasional Bongkar Muat & Heavy Lifting',
    heading: 'Presisi Penanganan Muatan Berat via Mobile Crane, Crawler Crane & Forklift',
    description:
      'Setiap proses pemuatan dan pembongkaran (stevedoring/PBM) serta instalasi unit berat dijalankan dengan perhitungan titik angkat (rigging plan), alat bantu spreader beam bersertifikat, crawler crane, mobile crane, dan forklift berkapasitas besar di bawah pengawasan kru keselamatan.',
    leftSummaryLabel: 'Peralatan Bongkar Muat',
    leftSummaryValue:
      'Crawler Crane SKP 08, SANY Mobile Crane, Heavy Spreader Beam & Forklift 50 Ton',
    rightSummaryLabel: 'Standar Keselamatan',
    rightSummaryValue:
      'Sertifikasi Sling/Shackle, Tandem Rigging Plan & Pengawasan Rigger Bersertifikat',
  },
  {
    id: 'rekayasa',
    badge: 'Galeri 04 · Rekayasa Logistik & Site',
    partLabel: 'Bagian 04 / 04',
    title: 'Rekayasa Rute, Alat Berat & Site Proyek',
    heading: 'Perencanaan Logistik End-to-End, Penanganan Alat Berat & Serah Terima Lapangan',
    description:
      'Keberhasilan proyek berskala besar ditopang oleh pemetaan rute logistik yang akurat (route survey & method statement), kesiapan pengemasan flat-rack alat berat tambang dan dredging, hingga koordinasi tim K3 pada tahap akhir pembongkaran dan serah terima di lokasi proyek.',
    leftSummaryLabel: 'Rekayasa & Perencanaan',
    leftSummaryValue:
      'Flowchart Piling Gresik–Tarakan, Route Survey Pelsart–Basirih & Stowage Plan',
    rightSummaryLabel: 'Implementasi Lapangan',
    rightSummaryValue:
      'Site Powerhouse, Samboja Kaltim, Flat-Rack Drilling & Inspeksi Pipa Marine',
  },
];

export const PDF_IMAGE_LIBRARY: { label: string; url: string; category: string }[] = [
  { label: 'Logo Resmi ARTALOG', url: '/images/artalog/logo_artalog.png', category: 'Identitas' },
  { label: 'Cover & Bongkar Muat Pelabuhan', url: '/images/artalog/hero_stevedoring_main.jpg', category: 'Beranda' },
  { label: 'Armada Lowbed Transportasi Darat', url: '/images/artalog/service_trucking.jpg', category: 'Layanan' },
  { label: 'Transportasi Laut LCT & Tug-Barge', url: '/images/artalog/service_seafreight.jpg', category: 'Layanan' },
  { label: 'Tugboat & Tongkang Proyek', url: '/images/artalog/visi_tugboat.jpg', category: 'Visi & Misi' },
  { label: 'Crane Heavy Lifting Proyek', url: '/images/artalog/visi_crane_loading.jpg', category: 'Visi & Misi' },
  { label: '01 · UD Quester HT 08 & Lowbed Pelabuhan', url: '/images/artalog/gal_01.jpg', category: 'Galeri Darat' },
  { label: '02 · Mobilisasi Modul ODC KT 9142 KU', url: '/images/artalog/gal_02.jpg', category: 'Galeri Darat' },
  { label: '03 · UD Quester Muatan Silo Drum Besar', url: '/images/artalog/gal_03.jpg', category: 'Galeri Darat' },
  { label: '04 · Lowbed Pengangkut Turbin & Peti Voith', url: '/images/artalog/gal_04.jpg', category: 'Galeri Darat' },
  { label: '05 · Angkutan Mesin Winch Konstruksi', url: '/images/artalog/gal_05.jpg', category: 'Galeri Darat' },
  { label: '06 · Armada Hino 500 Distribusi Antar Kota', url: '/images/artalog/gal_06.jpg', category: 'Galeri Darat' },
  { label: '07 · Unit Hino 500 FG235TI Siap Operasi', url: '/images/artalog/gal_07.jpg', category: 'Galeri Darat' },
  { label: '08 · Kesiapan Armada Distribusi Malam', url: '/images/artalog/gal_08.jpg', category: 'Galeri Darat' },
  { label: '09 · Angkutan Gelagar Baja Panjang', url: '/images/artalog/gal_09.jpg', category: 'Galeri Darat' },
  { label: '10 · LCT Empat Saudara 07 (GT 518)', url: '/images/artalog/gal_10.jpg', category: 'Galeri Laut' },
  { label: '11 · LCT Empat Saudara 06 (GT 475)', url: '/images/artalog/gal_11.jpg', category: 'Galeri Laut' },
  { label: '12 · Tugboat TB. Rahayu Armada Penarik', url: '/images/artalog/gal_12.jpg', category: 'Galeri Laut' },
  { label: '13 · Tongkang Baja Nusa Jaya di Galangan', url: '/images/artalog/gal_13.jpg', category: 'Galeri Laut' },
  { label: '14 · Crane Barge BWI Kalimantan X', url: '/images/artalog/gal_14.jpg', category: 'Galeri Laut' },
  { label: '15 · Loading Sisi Kapal Mutia Ladjoni', url: '/images/artalog/gal_15.jpg', category: 'Galeri Laut' },
  { label: '16 · Penataan Multi-Axle di Dek Kapal Ro-Ro', url: '/images/artalog/gal_16.jpg', category: 'Galeri Laut' },
  { label: '17 · Lashing Struktur Jacket di Dek Tongkang', url: '/images/artalog/gal_17.jpg', category: 'Galeri Laut' },
  { label: '18 · Pemuatan Hopper Baja ke Tongkang', url: '/images/artalog/gal_18.jpg', category: 'Galeri Laut' },
  { label: '19 · Instalasi Tangki LPG 30.000 Kg', url: '/images/artalog/gal_19.jpg', category: 'Galeri Bongkar Muat' },
  { label: '20 · Pengangkatan Struktur Jacket Offshore', url: '/images/artalog/gal_20.jpg', category: 'Galeri Bongkar Muat' },
  { label: '21 · Unloading Casing Turbin Air Berat', url: '/images/artalog/gal_21.jpg', category: 'Galeri Bongkar Muat' },
  { label: '22 · Pembongkaran Silinder Mesin Industri', url: '/images/artalog/gal_22.jpg', category: 'Galeri Bongkar Muat' },
  { label: '23 · Lifting Dredge Cutter via Spreader Beam', url: '/images/artalog/gal_23.jpg', category: 'Galeri Bongkar Muat' },
  { label: '24 · Loading Rangka Piling & Rig ke Truk', url: '/images/artalog/gal_24.jpg', category: 'Galeri Bongkar Muat' },
  { label: '25 · Pemuatan Aerial Boom Lift ke Trailer', url: '/images/artalog/gal_25.jpg', category: 'Galeri Bongkar Muat' },
  { label: '26 · Forklift Komatsu 50 Penanganan Muatan', url: '/images/artalog/gal_26.jpg', category: 'Galeri Bongkar Muat' },
  { label: '27 · Sinergi Crane, Forklift & Lowbed Gudang', url: '/images/artalog/gal_27.jpg', category: 'Galeri Bongkar Muat' },
  { label: '28 · Alur Proyek Transportasi Piling (9 Tahap)', url: '/images/artalog/gal_28.jpg', category: 'Galeri Rekayasa' },
  { label: '29 · Peta Rute Alat Berat Pelsart - Basirih', url: '/images/artalog/gal_29.jpg', category: 'Galeri Rekayasa' },
  { label: '30 · Rigging Excavator Drilling pada Flat-Rack', url: '/images/artalog/gal_30.jpg', category: 'Galeri Rekayasa' },
  { label: '31 · Mobilisasi Clamshell Grab Bucket Raksasa', url: '/images/artalog/gal_31.jpg', category: 'Galeri Rekayasa' },
  { label: '32 · Inspeksi Teknis Rangkaian Pipa Marine', url: '/images/artalog/gal_32.jpg', category: 'Galeri Rekayasa' },
  { label: '33 · Bongkar Muat di Area Sanipah, Kaltim', url: '/images/artalog/gal_33.jpg', category: 'Galeri Rekayasa' },
  { label: '34 · Koordinasi K3 & Penurunan Kargo Proyek', url: '/images/artalog/gal_34.jpg', category: 'Galeri Rekayasa' },
  { label: '35 · Penataan Peti & Mesin di Powerhouse', url: '/images/artalog/gal_35.jpg', category: 'Galeri Rekayasa' },
  { label: '36 · Penanganan Unit Winch via Forklift', url: '/images/artalog/gal_36.jpg', category: 'Galeri Rekayasa' },
  { label: 'Sertifikat NIB 1405240089587', url: '/images/artalog/legal_nib_cert.png', category: 'Legalitas' },
  { label: 'Lampiran KBLI 52291', url: '/images/artalog/legal_kbli_lampiran.png', category: 'Legalitas' },
  { label: 'Kartu NPWP Sisi Depan', url: '/images/artalog/legal_npwp_front.png', category: 'Legalitas' },
  { label: 'Kartu NPWP Sisi Belakang', url: '/images/artalog/legal_npwp_back.png', category: 'Legalitas' },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  contact: {
    companyName: 'PT ARMADA TRANSPORT LOGISTIK',
    brandShort: 'ARTALOG',
    tagline: 'Your Business Growth Partner',
    specialtyBadge: 'Oversize Load & Over Dimensional Cargo Specialist',
    establishedYear: '2022',
    country: 'Indonesia',
    headOfficeAddress:
      'Jalan Raya Sidodadi, Perumahan Shaistanaya City Blok C2 Nomor 27, Jambangan, Kec. Candi, Kab. Sidoarjo, Jawa Timur',
    phone: '082131615307',
    emails: ['operation@artalog.co.id', 'zain@artalog.co.id', 'artalog.pt@gmail.com'],
    logoUrl: '/images/artalog/logo_artalog.png',
  },
  heroIntervalSeconds: 4,
  heroSlides: [
    {
      id: 'slide-1',
      tag: 'Bongkar Muat & Stevedoring',
      title: 'Solusi Transportasi Darat & Laut Terintegrasi di Seluruh Indonesia',
      subtitle:
        'Penanganan kargo proyek, alat berat, dan struktur baja berskala besar dari pelabuhan hingga lokasi proyek dengan standar keselamatan tinggi.',
      imageUrl: '/images/artalog/gal_15.jpg',
      locationLabel: 'Operasi Dermaga & Kapal Kargo · NIB 1405240089587',
    },
    {
      id: 'slide-2',
      tag: 'Transportasi Darat ODC',
      title: 'Armada Tractor Head, Lowbed & Multi-Axle Trailer Berkapasitas Tinggi',
      subtitle:
        'Didukung unit UD Quester Tractor Head, Lowbed Multi-Axle, dan Hino 500 Series dengan perencanaan rute serta pengawalan khusus.',
      imageUrl: '/images/artalog/gal_01.jpg',
      locationLabel: 'Terminal Peti Kemas & Jalur Lintas Proyek',
    },
    {
      id: 'slide-3',
      tag: 'Seafreight LCT & Tug-Barge',
      title: 'Mobilisasi Material Proyek Antarpulau via Kapal LCT & Tongkang',
      subtitle:
        'Menjangkau pelabuhan umum maupun site terpencil di seluruh Nusantara dengan armada Landing Craft Tank, Tugboat, dan Floating Crane Barge.',
      imageUrl: '/images/artalog/gal_14.jpg',
      locationLabel: 'Jalur Pelayaran Jawa – Kalimantan – Seluruh Indonesia',
    },
    {
      id: 'slide-4',
      tag: 'Heavy Lifting & Engineering',
      title: 'Presisi Rigging, Heavy Lifting & Rekayasa Rute End-to-End',
      subtitle:
        'Eksekusi terukur mulai dari survei lapangan, method statement, pengurusan izin lintas, hingga serah terima aman di lokasi proyek.',
      imageUrl: '/images/artalog/gal_20.jpg',
      locationLabel: 'Standar Keselamatan Zero-Incident & Rigger Bersertifikat',
    },
  ],
  about: {
    heading: 'Tentang Perusahaan',
    leadParagraph:
      'PT Armada Transport Logistik merupakan perusahaan jasa transportasi laut dan darat dengan spesialisasi pada pengangkutan barang Oversize Load dan Over Dimensional Cargo (ODC).',
    paragraphs: [
      'Didirikan pada tahun 2022, perusahaan ini hadir untuk menjawab tantangan dalam dunia logistik modern yang membutuhkan keahlian khusus dalam menangani pengiriman barang berukuran besar, berat, dan tidak standar.',
      'Sejak awal berdiri, PT Armada Transport Logistik berkomitmen untuk memberikan solusi transportasi yang aman, efisien, dan profesional bagi pelanggan dari berbagai sektor industri seperti manufaktur, konstruksi, pertambangan, migas, dan proyek-proyek infrastruktur skala besar lainnya. Kami memahami bahwa pengangkutan barang oversize dan overweight bukan sekadar proses pemindahan, namun memerlukan perencanaan logistik yang matang, izin khusus, serta armada dan tenaga kerja yang berpengalaman.',
      'Dengan dukungan armada transportasi darat dan laut yang lengkap dan modern, serta tim profesional yang terlatih, kami memastikan setiap proses pengiriman dilakukan dengan standar keamanan tertinggi dan ketepatan waktu. PT Armada Transport Logistik juga secara aktif membangun jaringan dan kemitraan strategis untuk memperluas cakupan layanan di seluruh wilayah Indonesia.',
    ],
    callout:
      'Sebagai perusahaan yang terus berkembang, kami mengedepankan inovasi dan peningkatan mutu pelayanan guna memberikan nilai tambah bagi setiap pelanggan. Kami percaya bahwa kepercayaan dan kepuasan pelanggan adalah fondasi utama dalam menjalankan usaha kami.',
    imageUrl: '/images/artalog/service_trucking.jpg',
    stats: [
      { label: 'Tahun Berdiri', value: '2022' },
      { label: 'Spesialisasi', value: 'Oversize & ODC' },
      { label: 'Moda Angkutan', value: 'Darat & Laut' },
      { label: 'Wilayah Operasi', value: 'Seluruh Indonesia' },
    ],
  },
  vision: {
    quote:
      'Menjadi perusahaan transportasi terdepan di Indonesia dalam layanan pengangkutan barang oversize dan overweight, yang mengutamakan keselamatan, efisiensi, dan profesionalisme dalam setiap pengiriman.',
    supportingImages: [
      {
        url: '/images/artalog/visi_tugboat.jpg',
        caption: 'Operasi Penarikan Tongkang & Armada Tugboat Antarpulau',
      },
      {
        url: '/images/artalog/visi_crane_loading.jpg',
        caption: 'Koordinasi Tandem Crane & Penanganan Struktur Proyek',
      },
    ],
  },
  missions: [
    {
      id: 'misi-1',
      number: '01.',
      text: 'Menyediakan solusi transportasi darat dan laut yang aman, tepat waktu, dan sesuai dengan kebutuhan pelanggan, khususnya untuk barang berukuran besar dan tidak standar.',
    },
    {
      id: 'misi-2',
      number: '02.',
      text: 'Meningkatkan kualitas layanan secara berkelanjutan melalui pengembangan teknologi, pelatihan SDM, dan penerapan sistem kerja yang efisien.',
    },
    {
      id: 'misi-3',
      number: '03.',
      text: 'Menjalin kemitraan strategis dengan berbagai pihak untuk memperluas jaringan dan cakupan layanan di seluruh Indonesia.',
    },
    {
      id: 'misi-4',
      number: '04.',
      text: 'Mengutamakan aspek keselamatan, kepatuhan terhadap regulasi, dan perlindungan lingkungan dalam setiap aktivitas operasional.',
    },
    {
      id: 'misi-5',
      number: '05.',
      text: 'Menjadi mitra logistik terpercaya yang mampu mendukung kelancaran proyek-proyek berskala besar dan berkontribusi terhadap pembangunan nasional.',
    },
  ],
  values: {
    intro:
      'Di PT Armada Transport Logistik, kami percaya bahwa kekuatan utama perusahaan terletak pada nilai-nilai yang menjadi landasan setiap langkah dan keputusan. Nilai-nilai ini kami pegang teguh sebagai kompas dalam menjalankan operasional dan membangun hubungan jangka panjang dengan para pelanggan, mitra, serta seluruh pemangku kepentingan.',
    items: [
      {
        id: 'val-1',
        number: '01',
        title: 'Keamanan & Keselamatan',
        description:
          'Keselamatan adalah prioritas utama kami. Kami memastikan bahwa seluruh pengiriman memenuhi standar keamanan yang ketat, dengan perhatian khusus terhadap regulasi dan potensi risiko di lapangan.',
        pillar: 'Zero-Incident & Kepatuhan Regulasi',
      },
      {
        id: 'val-2',
        number: '02',
        title: 'Profesional',
        description:
          'Kami bekerja dengan integritas, tanggung jawab, dan komitmen tinggi. Setiap proses pengangkutan direncanakan dan dilaksanakan oleh tim yang berpengalaman serta berorientasi pada hasil terbaik.',
        pillar: 'Integritas & Tim Bersertifikasi',
      },
      {
        id: 'val-3',
        number: '03',
        title: 'Efisiensi',
        description:
          'Kami berupaya memberikan solusi transportasi yang efisien, baik dari segi waktu, biaya, maupun sumber daya. Setiap pengiriman dirancang untuk berjalan lancar dan tepat sasaran.',
        pillar: 'Optimalisasi Waktu, Biaya & Rute',
      },
      {
        id: 'val-4',
        number: '04',
        title: 'Kepuasan Pelanggan',
        description:
          'Kami menjadikan kepuasan pelanggan sebagai tujuan utama. Dengan komunikasi yang terbuka dan pelayanan yang responsif, kami berusaha membangun kepercayaan dan hubungan jangka panjang dengan setiap mitra kerja.',
        pillar: 'Kemitraan Terbuka & Responsif',
      },
    ],
  },
  services: {
    intro:
      'PT Armada Transport Logistik (ARTALOG) menyediakan layanan transportasi dan logistik proyek melalui jalur darat dan laut, serta layanan bongkar muat pelabuhan. Kami berkomitmen menghadirkan solusi logistik yang aman, efisien, dan tepat waktu untuk mendukung kebutuhan berbagai sektor industri dan proyek.',
    items: [
      {
        id: 'srv-1',
        code: 'Layanan 01 · Transportasi Darat',
        categoryLabel: 'Project Logistik (Trucking)',
        title: 'Transportasi Project Logistik',
        subtitle: 'Transportasi Darat via Trucking',
        description:
          'Melayani pengangkutan barang, material konstruksi, alat berat, mesin industri, dan kebutuhan proyek lainnya menggunakan armada trucking dengan dukungan perencanaan rute dan koordinasi operasional.',
        imageUrl: '/images/artalog/service_trucking.jpg',
        scopes: [
          'Pengangkutan material dan peralatan proyek.',
          'Transportasi alat berat dan mesin industri.',
          'Distribusi barang dan material konstruksi.',
          'Pengangkutan barang oversize dan overweight sesuai spesifikasi armada.',
        ],
      },
      {
        id: 'srv-2',
        code: 'Layanan 02 · Transportasi Laut',
        categoryLabel: 'Seafreight (LCT & Tug-Barge)',
        title: 'Transportasi Seafreight Project',
        subtitle: 'Transportasi Laut via LCT dan Tug & Barge',
        description:
          'Menyediakan layanan pengangkutan barang dan material proyek antarpulau menggunakan armada LCT serta Tugboat & Barge untuk mendukung kebutuhan logistik industri dan proyek.',
        imageUrl: '/images/artalog/service_seafreight.jpg',
        scopes: [
          'Pengangkutan alat berat dan mesin industri.',
          'Pengiriman material konstruksi dan komoditas.',
          'Transportasi muatan proyek antarpulau.',
          'Pengiriman menuju pelabuhan dan lokasi proyek.',
          'Koordinasi kegiatan pemuatan dan pembongkaran.',
        ],
      },
      {
        id: 'srv-3',
        code: 'Layanan 03 · Bongkar Muat Pelabuhan',
        categoryLabel: 'Stevedoring / PBM',
        title: 'Stevedoring / PBM Jawa – Kalimantan',
        subtitle: 'Layanan Bongkar Muat Pelabuhan (Public Port)',
        description:
          'Menyediakan layanan bongkar muat barang di pelabuhan umum wilayah Jawa–Kalimantan, meliputi penanganan, pemindahan, dan pengaturan muatan kapal dengan mengutamakan keselamatan serta efisiensi operasional.',
        imageUrl: '/images/artalog/hero_stevedoring_main.jpg',
        scopes: [
          'Kegiatan bongkar muat kapal.',
          'Pemindahan barang dari kapal ke dermaga dan sebaliknya.',
          'Penanganan material proyek dan barang industri.',
          'Bongkar muat alat berat dan muatan khusus.',
          'Koordinasi operasional kegiatan pelabuhan.',
        ],
      },
    ],
    integratedTitle: 'Integrated Project Logistics Solutions',
    integratedDescription:
      'Kami memahami bahwa setiap proyek memiliki kebutuhan logistik dan tantangan operasional yang berbeda. Oleh karena itu, ARTALOG menghadirkan layanan transportasi darat, transportasi laut, serta bongkar muat pelabuhan sebagai solusi terintegrasi untuk mendukung kelancaran rantai pasok dan kegiatan proyek pelanggan.',
  },
  advantages: {
    intro:
      'Sebagai perusahaan yang fokus pada jasa transportasi laut dan darat untuk barang oversize dan overweight, PT Armada Transport Logistik hadir dengan berbagai keunggulan yang menjadikan kami mitra logistik yang terpercaya untuk proyek-proyek berskala besar dan kompleks di seluruh Indonesia.',
    summaryBanner:
      'Keunggulan-keunggulan ini menjadikan kami pilihan utama untuk kebutuhan pengiriman kendaraan dan muatan proyek yang aman dan berkualitas tinggi.',
    items: [
      {
        id: 'adv-1',
        number: '01',
        kicker: 'SDM Ahli',
        title: 'Tim Profesional dan Berpengalaman',
        description:
          'Didukung oleh tim ahli di bidang logistik dan transportasi proyek, kami mampu menangani setiap pengiriman dengan presisi dan perencanaan matang.',
      },
      {
        id: 'adv-2',
        number: '02',
        kicker: 'Kepatuhan',
        title: 'Kepatuhan Regulasi dan Legalitas Lengkap',
        description:
          'Setiap pengiriman dijalankan dengan memenuhi semua persyaratan perizinan dan standar keselamatan, baik untuk pengangkutan darat maupun laut.',
      },
      {
        id: 'adv-3',
        number: '03',
        kicker: 'Keselamatan',
        title: 'Komitmen terhadap Keselamatan dan Ketepatan Waktu',
        description:
          'Kami menjadikan keselamatan muatan dan ketepatan waktu pengiriman sebagai prioritas utama dalam menjaga kepercayaan klien.',
      },
      {
        id: 'adv-4',
        number: '04',
        kicker: 'Armada',
        title: 'Armada Lengkap dan Modern',
        description:
          'Kami memiliki berbagai jenis kendaraan dan alat angkut darat dan laut seperti lowbed, multi axle trailer, kapal LCT, dan tongkang untuk muatan berat dan panjang.',
      },
      {
        id: 'adv-5',
        number: '05',
        kicker: 'Jangkauan',
        title: 'Jangkauan Layanan Luas',
        description:
          'Kami melayani pengiriman ke seluruh wilayah Indonesia, termasuk area terpencil dan lokasi proyek yang sulit dijangkau melalui jalur darat maupun laut.',
      },
      {
        id: 'adv-6',
        number: '06',
        kicker: 'Fleksibilitas',
        title: 'Layanan Pelanggan Responsif dan Fleksibel',
        description:
          'Kami selalu siap menyesuaikan layanan dengan kebutuhan khusus proyek pelanggan, dengan komunikasi yang cepat, terbuka, dan solusi yang solutif.',
      },
      {
        id: 'adv-7',
        number: '07',
        kicker: 'Spesialisasi',
        title: 'Spesialisasi Barang Oversize & Overweight',
        description:
          'Fokus utama kami adalah pengangkutan barang dengan ukuran dan bobot tidak standar. Keahlian ini menjadikan kami mitra terpercaya untuk proyek kompleks.',
      },
      {
        id: 'adv-8',
        number: '08',
        kicker: 'End-to-End',
        title: 'Layanan Terintegrasi dari Perencanaan hingga Eksekusi',
        description:
          'Kami menyediakan layanan menyeluruh mulai dari survei lapangan, engineering logistik, pengurusan izin, hingga pengawalan dan monitoring perjalanan.',
      },
    ],
  },
  legal: {
    nibNumber: '1405240089587',
    kbliCode: '52291',
    kbliRisk: 'Menengah Tinggi',
    kbliTitle: 'Jasa Pengurusan Transportasi (JPT)',
    investmentStatus: 'PMDN',
    nibIssueDate: '14 Mei 2024',
    ossScope: 'Berlaku di Seluruh Wilayah Negara Kesatuan Republik Indonesia',
    operationalRights: 'Akses Kepabeanan, Jaminan Sosial & Wajib Lapor Ketenagakerjaan (WLKP)',
    nibCertImage: '/images/artalog/legal_nib_cert.png',
    kbliLampiranImage: '/images/artalog/legal_kbli_lampiran.png',
    npwp15: '20.437.582.8-617.000',
    npwp16: '0204 3758 2861 7000',
    npwpRegisteredDate: '14 Mei 2024',
    taxOffice: 'KPP Pratama Sidoarjo Selatan',
    taxpayerName: 'PT ARMADA TRANSPORT LOGISTIK',
    taxpayerAddress: 'Perumahan Shaistanaya City Blok C2 No. 27, Sidodadi, Candi, Kab. Sidoarjo',
    npwpFrontImage: '/images/artalog/legal_npwp_front.png',
    npwpBackImage: '/images/artalog/legal_npwp_back.png',
    taxComplianceNote:
      'Kepemilikan NPWP Badan resmi memastikan setiap transaksi pengangkutan darat, laut, maupun bongkar muat pelabuhan bersama ARTALOG berjalan transparan, akuntabel, serta sesuai dengan ketentuan administrasi perpajakan dan pengadaan mitra industri di seluruh Indonesia.',
  },
  gallery: [
    // 01-09 Transportasi Darat
    {
      id: 'gal-01',
      number: '01',
      category: 'darat',
      tag: 'Tractor Head · Lowbed',
      title: 'UD Quester HT 08 & Lowbed Pelabuhan',
      description:
        'Unit tractor head UD Quester dengan lowbed trailer bersiap di area terminal peti kemas untuk pengangkutan muatan berat.',
      imageUrl: '/images/artalog/gal_01.jpg',
    },
    {
      id: 'gal-02',
      number: '02',
      category: 'darat',
      tag: 'Multi-Axle ODC',
      title: 'Mobilisasi Modul ODC KT 9142 KU',
      description:
        'Pengangkutan modul industri berdimensi besar terbungkus terpal pengaman di atas trailer multi-axle pada jalur lintas proyek.',
      imageUrl: '/images/artalog/gal_02.jpg',
    },
    {
      id: 'gal-03',
      number: '03',
      category: 'darat',
      tag: 'Oversize Lowbed',
      title: 'UD Quester Muatan Silo Drum Besar',
      description:
        'Trailer lowbed mengangkut komponen silinder industri berdiameter lebar dari area pelabuhan menuju lokasi pabrik.',
      imageUrl: '/images/artalog/gal_03.jpg',
    },
    {
      id: 'gal-04',
      number: '04',
      category: 'darat',
      tag: 'Turbin & Mesin',
      title: 'Lowbed Pengangkut Turbin & Peti Voith',
      description:
        'Pengiriman unit turbin pembangkit dan peti mesin industri Voith dengan dudukan rangka baja dan pengikatan rantai.',
      imageUrl: '/images/artalog/gal_04.jpg',
    },
    {
      id: 'gal-05',
      number: '05',
      category: 'darat',
      tag: 'Heavy Flatbed',
      title: 'Angkutan Mesin Winch Konstruksi',
      description:
        'Pengawalan pengiriman mesin winch dan komponen mekanikal berat menggunakan truk flatbed di jalur pegunungan.',
      imageUrl: '/images/artalog/gal_05.jpg',
    },
    {
      id: 'gal-06',
      number: '06',
      category: 'darat',
      tag: 'Hino 500 FL235TI',
      title: 'Armada Hino 500 Distribusi Antar Kota',
      description:
        'Armada truk bak besi Hino 500 FL235TI melayani pengiriman material konstruksi dan logistik proyek jarak jauh.',
      imageUrl: '/images/artalog/gal_06.jpg',
    },
    {
      id: 'gal-07',
      number: '07',
      category: 'darat',
      tag: 'Fleet Readiness',
      title: 'Unit Hino 500 FG235TI Siap Operasi',
      description:
        'Inspeksi pra-operasi armada truk logistik guna menjamin keandalan kendaraan sebelum pemberangkatan muatan.',
      imageUrl: '/images/artalog/gal_07.jpg',
    },
    {
      id: 'gal-08',
      number: '08',
      category: 'darat',
      tag: 'Night Dispatch',
      title: 'Kesiapan Armada Distribusi Malam',
      description:
        'Unit truk pengangkut bersiaga di area depot gudang untuk jadwal pengiriman malam hari sesuai regulasi rute.',
      imageUrl: '/images/artalog/gal_08.jpg',
    },
    {
      id: 'gal-09',
      number: '09',
      category: 'darat',
      tag: 'Steel Structure',
      title: 'Angkutan Gelagar Baja Panjang',
      description:
        'Tim lapangan melakukan penataan dan pengikatan balok struktur baja berdimensi panjang di atas bak truk angkut.',
      imageUrl: '/images/artalog/gal_09.jpg',
    },
    // 10-18 Transportasi Laut
    {
      id: 'gal-10',
      number: '10',
      category: 'laut',
      tag: 'Ship Particular',
      title: 'LCT Empat Saudara 07 (GT 518)',
      description:
        'Spesifikasi teknis Landing Craft Tank panjang 59,10 m, lebar 12,80 m, dan ramp door 9 x 8 m untuk muatan berat antarpulau.',
      imageUrl: '/images/artalog/gal_10.jpg',
    },
    {
      id: 'gal-11',
      number: '11',
      category: 'laut',
      tag: 'Ship Particular',
      title: 'LCT Empat Saudara 06 (GT 475)',
      description:
        'Data teknis armada LCT berbendera Indonesia panjang 55,45 m bermesin ganda Mitsubishi 2 x 650 PK.',
      imageUrl: '/images/artalog/gal_11.jpg',
    },
    {
      id: 'gal-12',
      number: '12',
      category: 'laut',
      tag: 'Tugboat Fleet',
      title: 'Tugboat TB. Rahayu Armada Penarik',
      description:
        'Unit kapal tunda pendukung pelayaran dan penarikan tongkang muatan proyek di perairan sungai maupun laut.',
      imageUrl: '/images/artalog/gal_12.jpg',
    },
    {
      id: 'gal-13',
      number: '13',
      category: 'laut',
      tag: 'Barge Vessel',
      title: 'Tongkang Baja Nusa Jaya di Galangan',
      description:
        'Pemeliharaan dan kesiapan struktur lambung tongkang baja berkapasitas besar untuk angkut material tambang dan konstruksi.',
      imageUrl: '/images/artalog/gal_13.jpg',
    },
    {
      id: 'gal-14',
      number: '14',
      category: 'laut',
      tag: 'Floating Crane',
      title: 'Crane Barge BWI Kalimantan X',
      description:
        'Operasi pengangkatan pipa baja raksasa di perairan lepas pantai menggunakan crane berkapasitas tinggi di atas tongkang.',
      imageUrl: '/images/artalog/gal_14.jpg',
    },
    {
      id: 'gal-15',
      number: '15',
      category: 'laut',
      tag: 'Port Quayside',
      title: 'Loading Sisi Kapal Mutia Ladjoni',
      description:
        'Sinergi trailer lowbed memuat unit winch dan grab bucket tepat di sisi lambung kapal kargo di dermaga pelabuhan.',
      imageUrl: '/images/artalog/gal_15.jpg',
    },
    {
      id: 'gal-16',
      number: '16',
      category: 'laut',
      tag: 'Ro-Ro Stowage',
      title: 'Penataan Multi-Axle di Dek Kapal Ro-Ro',
      description:
        'Pengikatan trailer muatan berat dan komponen winch di dalam dek tertutup kapal Ro-Ro untuk pelayaran aman antarpulau.',
      imageUrl: '/images/artalog/gal_16.jpg',
    },
    {
      id: 'gal-17',
      number: '17',
      category: 'laut',
      tag: 'Barge Deck Cargo',
      title: 'Lashing Struktur Jacket di Dek Tongkang',
      description:
        'Rangka baja pipa tubular berskala raksasa tertata rapi dengan steel lashing kuat di atas dek tongkang pengangkut.',
      imageUrl: '/images/artalog/gal_17.jpg',
    },
    {
      id: 'gal-18',
      number: '18',
      category: 'laut',
      tag: 'Hopper Loading',
      title: 'Pemuatan Hopper Baja ke Tongkang',
      description:
        'Crane teleskopik menurunkan struktur hopper pabrik berdimensi besar langsung ke atas bak tongkang di dermaga proyek.',
      imageUrl: '/images/artalog/gal_18.jpg',
    },
    // 19-27 Bongkar Muat & Heavy Lifting
    {
      id: 'gal-19',
      number: '19',
      category: 'bongkar-muat',
      tag: 'Crawler Crane',
      title: 'Instalasi Tangki LPG 30.000 Kg',
      description:
        'Crawler crane SKP 08 mengangkat dan menempatkan tangki bertekanan LPG Pertamina tepat di atas dudukan beton.',
      imageUrl: '/images/artalog/gal_19.jpg',
    },
    {
      id: 'gal-20',
      number: '20',
      category: 'bongkar-muat',
      tag: 'Mobile Crane',
      title: 'Pengangkatan Struktur Jacket Offshore',
      description:
        'Mobile crane mengangkat kerangka pipa baja berat dipandu tim rigger menggunakan tagline untuk menjaga kestabilan beban.',
      imageUrl: '/images/artalog/gal_20.jpg',
    },
    {
      id: 'gal-21',
      number: '21',
      category: 'bongkar-muat',
      tag: 'Turbine Rigging',
      title: 'Unloading Casing Turbin Air Berat',
      description:
        'Penurunan komponen casing turbin pembangkit berwarna biru dari atas trailer multi-axle dengan pengawasan teknis penuh.',
      imageUrl: '/images/artalog/gal_21.jpg',
    },
    {
      id: 'gal-22',
      number: '22',
      category: 'bongkar-muat',
      tag: 'Crane & Lowbed',
      title: 'Pembongkaran Silinder Mesin Industri',
      description:
        'Koordinasi unit crane HF Hand Cranes dan truk lowbed Hino menurunkan bejana silinder baja ke area gudang proyek.',
      imageUrl: '/images/artalog/gal_22.jpg',
    },
    {
      id: 'gal-23',
      number: '23',
      category: 'bongkar-muat',
      tag: 'Spreader Beam',
      title: 'Lifting Dredge Cutter via Spreader Beam',
      description:
        'Penggunaan spreader beam khusus untuk mendistribusikan beban alat keruk saat dipindahkan dari flat-rack container.',
      imageUrl: '/images/artalog/gal_23.jpg',
    },
    {
      id: 'gal-24',
      number: '24',
      category: 'bongkar-muat',
      tag: 'SANY Crane',
      title: 'Loading Rangka Piling & Rig ke Truk',
      description:
        'Operasi pemuatan komponen mesin pancang berdimensi panjang oleh crane SANY menuju armada pengangkutan darat.',
      imageUrl: '/images/artalog/gal_24.jpg',
    },
    {
      id: 'gal-25',
      number: '25',
      category: 'bongkar-muat',
      tag: 'Equipment Lift',
      title: 'Pemuatan Aerial Boom Lift ke Trailer',
      description:
        'Proses loading unit alat kerja ketinggian (boom lift XCMG) ke atas trailer flatbed TL-12 di area kawasan industri.',
      imageUrl: '/images/artalog/gal_25.jpg',
    },
    {
      id: 'gal-26',
      number: '26',
      category: 'bongkar-muat',
      tag: 'Forklift 50 Ton',
      title: 'Forklift Komatsu 50 Penanganan Muatan',
      description:
        'Operator forklift berat Komatsu 50 memindahkan komponen struktur terbungkus terpal biru bersama pemandu lapangan.',
      imageUrl: '/images/artalog/gal_26.jpg',
    },
    {
      id: 'gal-27',
      number: '27',
      category: 'bongkar-muat',
      tag: 'Warehouse Handling',
      title: 'Sinergi Crane, Forklift & Lowbed Gudang',
      description:
        'Pembongkaran terpadu peti mesin industri Voith menggunakan kombinasi forklift Lonking dan mobile crane di terminal.',
      imageUrl: '/images/artalog/gal_27.jpg',
    },
    // 28-36 Rekayasa Logistik & Site
    {
      id: 'gal-28',
      number: '28',
      category: 'rekayasa',
      tag: 'Logistics Flowchart',
      title: 'Alur Proyek Transportasi Piling (9 Tahap)',
      description:
        'Diagram metode kerja end-to-end mulai persiapan pabrik Mojokerto, Pelabuhan Gresik, tongkang ke Tarakan hingga BAST site.',
      imageUrl: '/images/artalog/gal_28.jpg',
    },
    {
      id: 'gal-29',
      number: '29',
      category: 'rekayasa',
      tag: 'Route Engineering',
      title: 'Peta Rute Alat Berat Pelsart – Basirih',
      description:
        'Pemetaan titik staging Batulicin & Satui-Kintap, mitigasi bahaya jalan, dan rencana pengikatan rantai dump truck Volvo A40F.',
      imageUrl: '/images/artalog/gal_29.jpg',
    },
    {
      id: 'gal-30',
      number: '30',
      category: 'rekayasa',
      tag: 'Flat-Rack 45FT',
      title: 'Rigging Excavator Drilling pada Flat-Rack',
      description:
        'Pengemasan excavator pengeboran VKS beserta pelindung terpal di atas container flat-rack 45 feet siap pelayaran.',
      imageUrl: '/images/artalog/gal_30.jpg',
    },
    {
      id: 'gal-31',
      number: '31',
      category: 'rekayasa',
      tag: 'Marine Equipment',
      title: 'Mobilisasi Clamshell Grab Bucket Raksasa',
      description:
        'Pengangkutan perangkat grab bucket pengerukan berukuran ekstra besar beserta unit tenaga hidrolik di kawasan galangan.',
      imageUrl: '/images/artalog/gal_31.jpg',
    },
    {
      id: 'gal-32',
      number: '32',
      category: 'rekayasa',
      tag: 'Technical Inspection',
      title: 'Inspeksi Teknis Rangkaian Pipa Marine',
      description:
        'Pemeriksaan langsung flange dan sambungan pipa flexible pengerukan berat sebelum dimobilisasi ke lokasi proyek.',
      imageUrl: '/images/artalog/gal_32.jpg',
    },
    {
      id: 'gal-33',
      number: '33',
      category: 'rekayasa',
      tag: 'Kalimantan Site',
      title: 'Bongkar Muat di Area Sanipah, Kaltim',
      description:
        'Operasional penurunan peti kayu muatan proyek dari armada KT 9142 KU bersama mobile crane di Kutai Kartanegara.',
      imageUrl: '/images/artalog/gal_33.jpg',
    },
    {
      id: 'gal-34',
      number: '34',
      category: 'rekayasa',
      tag: 'HSE Supervision',
      title: 'Koordinasi K3 & Penurunan Kargo Proyek',
      description:
        'Pengawasan keselamatan kerja tim proyek saat persiapan bongkar peti material di lokasi pembangunan fasilitas industri.',
      imageUrl: '/images/artalog/gal_34.jpg',
    },
    {
      id: 'gal-35',
      number: '35',
      category: 'rekayasa',
      tag: 'Site Staging',
      title: 'Penataan Peti & Mesin di Powerhouse',
      description:
        'Penempatan rapi peti kayu dan unit penggerak mekanikal di area lantai bangunan konstruksi rangka baja biru.',
      imageUrl: '/images/artalog/gal_35.jpg',
    },
    {
      id: 'gal-36',
      number: '36',
      category: 'rekayasa',
      tag: 'Field Unloading',
      title: 'Penanganan Unit Winch via Forklift',
      description:
        'Pembongkaran mesin penggerak winch berwarna kuning dari bak truk proyek menggunakan forklift lapangan di area kerja.',
      imageUrl: '/images/artalog/gal_36.jpg',
    },
  ],
  portfolios: [
    {
      id: 'pf-1',
      code: 'Proyek 01 · End-to-End Multimoda',
      sector: 'Infrastruktur & Piling',
      title: 'Mobilisasi Proyek Transportasi Piling (9 Tahap)',
      route: 'Pabrik Mojokerto – Pelabuhan Gresik – Tarakan, Kaltara',
      fleet: 'Trucking Trailer, Stevedoring Pelabuhan & Tongkang',
      summary:
        'Eksekusi logistik proyek 9 tahap mulai dari pemuatan material piling di pabrik Mojokerto, pengangkutan darat menuju Pelabuhan Gresik, pemuatan ke tongkang hingga serah terima (BAST) di site Tarakan.',
      deliverables: [
        'Penyusunan method statement & diagram alur kerja 9 tahap',
        'Koordinasi truk angkutan darat dan izin operasional pelabuhan',
        'Pelayaran tongkang antarpulau hingga verifikasi BAST lokasi proyek',
      ],
      imageUrl: '/images/artalog/gal_28.jpg',
      imageUrls: [
        '/images/artalog/gal_28.jpg',
        '/images/artalog/gal_24.jpg',
        '/images/artalog/gal_09.jpg',
        '/images/artalog/gal_13.jpg',
      ],
    },
    {
      id: 'pf-2',
      code: 'Proyek 02 · Route Engineering & Tambang',
      sector: 'Pertambangan & Alat Berat',
      title: 'Mobilisasi Dump Truck Volvo A40F & Alat Berat Tambang',
      route: 'Pelsart – Batulicin – Satui-Kintap – Pelabuhan Basirih',
      fleet: 'Lowbed Multi-Axle Trailer & Escort Pengawalan',
      summary:
        'Perencanaan rekayasa rute (route survey) komprehensif untuk pemindahan unit dump truck berat dan alat pertambangan melalui jalur lintas Kalimantan dengan mitigasi risiko jalan dan titik staging terukur.',
      deliverables: [
        'Pemetaan titik staging Batulicin & Satui-Kintap serta mitigasi bahaya rute',
        'Perhitungan rencana pengikatan rantai (lashing plan) di atas trailer',
        'Pengawalan tim K3 dan monitoring perjalanan hingga pelabuhan tujuan',
      ],
      imageUrl: '/images/artalog/gal_29.jpg',
      imageUrls: [
        '/images/artalog/gal_29.jpg',
        '/images/artalog/gal_02.jpg',
        '/images/artalog/gal_05.jpg',
        '/images/artalog/gal_30.jpg',
      ],
    },
    {
      id: 'pf-3',
      code: 'Proyek 03 · Heavy Lifting & Energi',
      sector: 'Migas & Pembangkit Listrik',
      title: 'Instalasi Tangki LPG 30.000 Kg & Pengangkatan Struktur Jacket',
      route: 'Terminal Pelabuhan – Lokasi Industri & Powerhouse',
      fleet: 'Crawler Crane SKP 08, SANY Mobile Crane & Multi-Axle Lowbed',
      summary:
        'Penanganan kargo berdimensi ekstrem meliputi pengangkatan tangki bertekanan LPG 30 ton, casing turbin air, dan struktur jacket offshore menggunakan tandem rigging plan serta rigger bersertifikat.',
      deliverables: [
        'Rigging plan bersertifikat, spreader beam, dan sertifikasi sling/shackle',
        'Pengangkatan presisi ke dudukan beton dan lantai powerhouse',
        'Zero-incident execution di bawah pengawasan ketat tim HSE',
      ],
      imageUrl: '/images/artalog/gal_19.jpg',
      imageUrls: [
        '/images/artalog/gal_19.jpg',
        '/images/artalog/gal_20.jpg',
        '/images/artalog/gal_21.jpg',
        '/images/artalog/gal_22.jpg',
        '/images/artalog/gal_35.jpg',
      ],
    },
    {
      id: 'pf-4',
      code: 'Proyek 04 · Seafreight & Stevedoring',
      sector: 'Maritim & Konstruksi Baja',
      title: 'Seafreight LCT, Ro-Ro & Bongkar Muat Jawa–Kalimantan',
      route: 'Jawa Timur – Kalimantan Timur (Sanipah, Samboja, Kaltim)',
      fleet: 'LCT Empat Saudara 06/07, Tugboat TB. Rahayu & Floating Crane',
      summary:
        'Pengangkutan struktur baja tubular, hopper pabrik, excavator drilling flat-rack 45ft, serta peralatan marine dredging antar pelabuhan umum dan dermaga proyek terpencil di Kalimantan.',
      deliverables: [
        'Operasi LCT ramp door 9x8 m & stowage dek tertutup kapal Ro-Ro',
        'Lashing baja dek tongkang dan pemuatan sisi kapal (quayside loading)',
        'Bongkar muat PBM & koordinasi operasional di area Sanipah, Kaltim',
      ],
      imageUrl: '/images/artalog/gal_15.jpg',
      imageUrls: [
        '/images/artalog/gal_15.jpg',
        '/images/artalog/gal_14.jpg',
        '/images/artalog/gal_16.jpg',
        '/images/artalog/gal_17.jpg',
        '/images/artalog/gal_33.jpg',
      ],
    },
  ],
};
