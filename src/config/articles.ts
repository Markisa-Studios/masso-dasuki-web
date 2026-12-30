export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleContent {
  category: string;
  title: string;
  description: string;
  readingTime: string;
  lead: string;
  sections: ArticleSection[];
  closingNote: string;
}

export interface Article {
  slug: string;
  datePublished: string;
  ms: ArticleContent;
  en: ArticleContent;
}

export const ARTICLES: readonly Article[] = [
  {
    slug: 'designing-reliable-api-integrations',
    datePublished: '2026-01-12',
    ms: {
      category: 'Kejuruteraan Backend',
      title: 'Mereka bentuk integrasi API yang boleh dipercayai',
      description: 'Senarai semak praktikal untuk timeout, retry, idempotency dan observability.',
      readingTime: '4 min baca',
      lead: 'Integrasi yang kukuh direka untuk kegagalan, bukan hanya laluan yang berjalan lancar.',
      sections: [
        {
          heading: '1. Tetapkan timeout secara eksplisit',
          paragraphs: [
            'Setiap permintaan keluar perlu mempunyai timeout sambungan dan respons yang jelas. Tunggu tanpa had boleh mengikat sumber aplikasi dan menukar kebergantungan yang perlahan menjadi gangguan yang lebih besar.',
          ],
        },
        {
          heading: '2. Retry secara terpilih',
          paragraphs: [
            'Retry berguna untuk kegagalan sementara, tetapi boleh menggandakan beban. Gunakan cubaan terhad, backoff dan jitter. Elakkan retry untuk operasi bukan idempotent melainkan permintaan dilindungi oleh strategi idempotency.',
          ],
        },
        {
          heading: '3. Pastikan operasi selamat diulang',
          paragraphs: [
            'Untuk operasi yang mungkin diulang, tentukan bagaimana permintaan berganda dikesan dan dikendalikan. Idempotency key atau perlindungan peringkat perniagaan yang setara boleh mengelakkan kesan berganda.',
          ],
        },
        {
          heading: '4. Perhatikan integrasi',
          paragraphs: [
            'Rakam hasil yang berguna seperti latency, kadar ralat, bilangan timeout dan ketersediaan kebergantungan. Log perlu membantu menjejak permintaan tanpa mendedahkan kredensial atau payload sensitif.',
          ],
        },
        {
          heading: '5. Dokumenkan tingkah laku operasi',
          paragraphs: [
            'Catat kod respons yang dijangka, had kadar, keperluan pengesahan, polisi retry dan laluan eskalasi. Ini membantu penyelenggara masa depan mengendalikan integrasi dengan selamat.',
          ],
        },
      ],
      closingNote:
        'Tulisan ini ialah panduan kejuruteraan umum, bukan penerangan tentang sistem pelanggan atau majikan tertentu.',
    },
    en: {
      category: 'Backend Engineering',
      title: 'Designing reliable API integrations',
      description: 'A practical checklist for timeouts, retries, idempotency and observability.',
      readingTime: '4 min read',
      lead: 'A dependable integration is designed for failure, not just the happy path.',
      sections: [
        {
          heading: '1. Set explicit timeouts',
          paragraphs: [
            'Every outbound request should have deliberate connection and response timeouts. An unbounded wait can tie up application resources and turn a slow dependency into a wider outage.',
          ],
        },
        {
          heading: '2. Retry selectively',
          paragraphs: [
            'Retries are useful for transient failures, but they can amplify load. Use bounded attempts, backoff and jitter. Avoid retrying non-idempotent operations unless the request is protected by an idempotency strategy.',
          ],
        },
        {
          heading: '3. Make operations safe to repeat',
          paragraphs: [
            'For operations that may be retried, define how duplicate requests are detected and handled. An idempotency key or an equivalent business-level safeguard can prevent accidental duplicate effects.',
          ],
        },
        {
          heading: '4. Observe the integration',
          paragraphs: [
            'Capture useful outcomes such as latency, error rate, timeout count and dependency availability. Logs should help trace a request without exposing credentials or sensitive payloads.',
          ],
        },
        {
          heading: '5. Document operational behaviour',
          paragraphs: [
            'Record expected response codes, rate limits, authentication requirements, retry policy and escalation paths. This helps future maintainers operate the integration safely.',
          ],
        },
      ],
      closingNote:
        'This article is general engineering guidance, not a description of a specific client or employer system.',
    },
  },
  {
    slug: 'where-to-start-with-workflow-automation',
    datePublished: '2026-02-02',
    ms: {
      category: 'AI & Automasi',
      title: 'Dari mana untuk mula dengan automasi aliran kerja',
      description: 'Mulakan dengan geseran proses dan hasil yang boleh diukur — bukan alat AI.',
      readingTime: '4 min baca',
      lead: 'Automasi pertama yang terbaik biasanya proses berulang dengan input yang jelas, keputusan yang boleh diramal dan kos kelewatan yang kelihatan.',
      sections: [
        {
          heading: 'Petakan proses semasa',
          paragraphs: [
            'Tulis pencetus, input, langkah, keputusan, pengecualian dan output akhir. Sertakan orang dan sistem yang terlibat.',
          ],
        },
        {
          heading: 'Cari geseran',
          paragraphs: [
            'Cari kemasukan data berulang, penyalinan manual, notifikasi tertunda, pengelasan dokumen atau susulan rutin. Anggarkan kekerapan dan masa yang diambil sebelum memilih penyelesaian.',
          ],
        },
        {
          heading: 'Pilih aliran kerja terkecil yang berguna',
          paragraphs: [
            'Automasikan satu proses terhad dahulu. Kekalkan kelulusan manusia untuk keputusan penting dan reka bentuk laluan alternatif yang jelas untuk hasil yang tidak pasti.',
          ],
        },
        {
          heading: 'Ukur hasil',
          paragraphs: [
            'Jejak masa penyiapan, kadar ralat, sentuhan manual dan kadar pengecualian. Aliran kerja berguna apabila ia meningkatkan hasil operasi — bukan semata-mata kerana ia menggunakan AI.',
          ],
        },
        {
          heading: 'Rancang penyelenggaraan',
          paragraphs: [
            'Tentukan pemilikan, pemantauan, kawalan akses, penyimpanan data dan apa yang berlaku apabila sistem huluan berubah.',
          ],
        },
      ],
      closingNote:
        'Tulisan ini ialah panduan umum. Kesesuaian bergantung kepada proses, data dan risiko yang terlibat.',
    },
    en: {
      category: 'AI & Automation',
      title: 'Where to start with workflow automation',
      description: 'Start with process friction and measurable outcomes — not the AI tool.',
      readingTime: '4 min read',
      lead: 'The best first automation is usually a repetitive process with clear inputs, predictable decisions and a visible cost of delay.',
      sections: [
        {
          heading: 'Map the current process',
          paragraphs: [
            'Write down the trigger, inputs, steps, decisions, exceptions and final output. Include the people and systems involved.',
          ],
        },
        {
          heading: 'Find the friction',
          paragraphs: [
            'Look for repeated data entry, manual copying, delayed notifications, document classification or routine follow-ups. Estimate frequency and time spent before choosing a solution.',
          ],
        },
        {
          heading: 'Choose the smallest useful workflow',
          paragraphs: [
            'Automate one bounded process first. Keep human approval for consequential decisions and design a clear fallback for uncertain results.',
          ],
        },
        {
          heading: 'Measure the outcome',
          paragraphs: [
            'Track completion time, error rate, manual touches and exception rate. A workflow is useful when it improves an operational outcome — not merely because it uses AI.',
          ],
        },
        {
          heading: 'Plan for maintenance',
          paragraphs: [
            'Define ownership, monitoring, access control, data retention and what happens when an upstream system changes.',
          ],
        },
      ],
      closingNote:
        'This article is general guidance. Suitability depends on the process, data and risk involved.',
    },
  },
  {
    slug: 'mengapa-saya-membina-markisa-studio',
    datePublished: '2026-03-15',
    ms: {
      category: 'Perspektif',
      title: 'Mengapa saya membina Markisa Studio',
      description: 'Catatan peribadi tentang teknologi, AI dan hasrat membina perniagaan yang memberi nilai.',
      readingTime: '3 min baca',
      lead: 'Teknologi yang baik bermula dengan soalan yang jelas: masalah apa yang benar-benar perlu diselesaikan?',
      sections: [
        {
          heading: 'Dari masalah, bukan dari alat',
          paragraphs: [
            'Saya melihat banyak perbualan tentang teknologi bermula dengan alat terbaharu. Tetapi nilai sebenar terletak pada keupayaan memahami masalah, menyusun keutamaan dan membina penyelesaian yang benar-benar digunakan.',
            'AI membuka ruang yang luas, tetapi ia tetap perlu berpijak pada keperluan perniagaan, data dan manusia yang akan menggunakannya.',
          ],
        },
        {
          heading: 'Membina dengan disiplin',
          paragraphs: [
            'Markisa Studio ialah kenderaan untuk membawa disiplin kejuruteraan dan pemikiran perniagaan ke dalam kerja sebenar bersama organisasi. Fokusnya ialah perisian tersuai, penyelesaian AI, automasi proses dan produk digital.',
            'Sebagai pengasas, saya mahu studio ini kekal dekat dengan masalah sebenar: mendengar dengan teliti, membina secara berperingkat dan memastikan sistem boleh diselenggara selepas pelancaran.',
          ],
        },
        {
          heading: 'Mengapa ada ruang peribadi ini',
          paragraphs: [
            'Laman ini ialah tempat saya berfikir secara terbuka — menulis tentang kejuruteraan, AI, perniagaan dan perkara yang sedang saya pelajari. Markisa Studio mempunyai jenama dan laman tersendiri untuk kerja komersial.',
            'Jika anda ingin berbincang tentang kerjasama atau projek perniagaan, Markisa Studio ialah pintu yang betul. Jika anda ingin berbual tentang idea, tulisan atau teknologi, saya sentiasa berminat untuk mendengar.',
          ],
        },
      ],
      closingNote:
        'Pandangan di atas ialah pandangan peribadi saya dan boleh berubah apabila saya belajar perkara baharu.',
    },
    en: {
      category: 'Perspective',
      title: 'Why I’m building Markisa Studio',
      description: 'A personal note on technology, AI and the intention to build a business that creates value.',
      readingTime: '3 min read',
      lead: 'Good technology starts with a clear question: what problem actually needs to be solved?',
      sections: [
        {
          heading: 'Start from the problem, not the tool',
          paragraphs: [
            'Many technology conversations start with the latest tool. But real value lies in the ability to understand the problem, prioritise and build solutions that are genuinely used.',
            'AI opens up a wide space, but it still needs to stand on business needs, data and the people who will use it.',
          ],
        },
        {
          heading: 'Building with discipline',
          paragraphs: [
            'Markisa Studio is a vehicle for bringing engineering discipline and business thinking into real work with organisations. Its focus is custom software, AI solutions, process automation and digital products.',
            'As founder, I want the studio to stay close to real problems: listen carefully, build in stages and make sure systems remain maintainable after launch.',
          ],
        },
        {
          heading: 'Why this personal space exists',
          paragraphs: [
            'This website is where I think in the open — writing about engineering, AI, business and what I’m currently learning. Markisa Studio has its own brand and website for commercial work.',
            'If you want to discuss collaboration or business projects, Markisa Studio is the right door. If you want to talk about ideas, writing or technology, I’m always interested to listen.',
          ],
        },
      ],
      closingNote:
        'The views above are my personal views and may change as I learn new things.',
    },
  },
];
