export const portfolioData = {
  identity: {
    name: "Aldy Putra Manurung",
    title: "Mahasiswa Teknik Elektro | IoT & Embedded System Enthusiast",
    campus: "Institut Teknologi Del",
    location: "Institut Teknologi Del, Laguboti, Sumatera Utara",
    focus: ["IoT", "Embedded System", "Robotika", "AI Dashboard", "ESP32", "Arduino", "RFID", "Sensor", "Jaringan Komputer"],
    github: "Aldy0125",
    linkedin: "aldy-putra-manurung-1baa65367",
    email: "aldyputramanurung@gmail.com",
    heroImage: "/images/aldy-manurung-cutout.png"
  },

  navbar: ["Beranda", "Tentang Saya", "Keahlian", "Proyek", "Pengalaman", "Pendidikan", "Kontak"],

  hero: {
    headline: "Aldy Putra Manurung",
    subtitle: "Mahasiswa Teknik Elektro | IoT & Embedded System Enthusiast",
    highlight: "Robotika • ESP32 • Arduino • RFID • Jaringan Komputer • AI Dashboard",
    description:
      "Saya adalah mahasiswa Teknik Elektro di Institut Teknologi Del yang memiliki minat pada IoT, embedded system, robotika, jaringan komputer, TCP/IP, HTTP/REST API, socket programming, sensor, dan dashboard AI untuk menyelesaikan masalah nyata secara praktis.",
    buttons: ["Lihat Proyek", "Hubungi Saya", "Download CV"]
  },

  about:
    "Saya tertarik pada IoT, embedded system, robotika, jaringan komputer, dan pengembangan sistem berbasis sensor. Saya senang membangun proyek yang menggabungkan perangkat keras dan perangkat lunak seperti ESP32, Arduino, RFID, TCP/IP, HTTP/REST API, socket programming, sensor lingkungan, sistem kontrol, dan visualisasi data berbasis web. Selain proyek teknis, saya juga aktif dalam kegiatan pameran IoT, workshop robotika, dan organisasi mahasiswa.",

  skills: {
    "Embedded System & IoT": ["Arduino", "ESP32", "RFID", "Sensor", "MQTT", "Embedded Programming", "Control System"],
    "Computer Networks & Web": ["Jaringan Komputer", "TCP/IP", "HTTP / REST API", "Socket Programming", "Python", "JavaScript", "Web Dashboard"],
    "Programming & Dashboard": ["Python", "C/C++", "JavaScript", "REST API", "Web Dashboard", "Data Visualization", "AI Dashboard"],
    "Design & Communication": ["Adobe Illustrator", "Desain Logo", "Visual Identity", "Technical Presentation", "Documentation", "Mentoring"]
  },

  projectFilters: ["Semua", "AI Dashboard", "IoT & Embedded", "Robotika & Kontrol", "Web & Database", "Machine Learning"],

  projects: [
    {
      id: "geosense-ai",
      title: "GeoSense AI",
      image: "/images/geosense-ai-dashboard.png",
      category: "AI Dashboard",
      categoryLabel: "AI Dashboard • BMKG Data • Earthquake & Weather Monitoring",
      shortDescription:
        "Dashboard interaktif berbasis web untuk monitoring gempa, status potensi tsunami, dan prakiraan cuaca BMKG dengan modul AI/ML.",
      problem: "Data gempa, cuaca, dan kebencanaan sulit dipahami jika hanya berupa data mentah.",
      solution: "Dashboard visual dengan peta, grafik, card informasi, data BMKG, dan AI/ML analysis.",
      features: [
        "Data gempa terbaru BMKG",
        "15 gempa terkini",
        "Gempa dirasakan",
        "Peta Leaflet.js",
        "Status potensi tsunami",
        "Cuaca 33 wilayah Sumatera Utara",
        "K-Means Clustering",
        "Isolation Forest + Z-Score",
        "Forecasting 3-Month Moving Average",
        "Risk Score"
      ],
      tech: ["HTML", "CSS", "JavaScript", "Leaflet.js", "Chart.js", "Node.js", "Express.js", "Python", "Scikit-learn", "BMKG Open Data"],
      role: "Merancang konsep dashboard, struktur informasi, tampilan visual, dan penyajian data agar mudah dipahami.",
      featured: true
    },
    {
      id: "smart-traffic",
      title: "Smart Traffic Monitoring AI",
      image: "/images/smart-traffic-monitoring-ai.png",
      category: "AI Dashboard",
      categoryLabel: "AI Dashboard • Smart City",
      shortDescription: "Dashboard AI untuk monitoring lalu lintas, prediksi kemacetan, clustering kendaraan, dan deteksi anomali.",
      problem: "Data lalu lintas perlu divisualisasikan agar kondisi jalan dan kemacetan mudah dianalisis.",
      solution: "Dashboard interaktif dengan visualisasi volume kendaraan, kecepatan, kepadatan, dan prediksi kemacetan.",
      features: ["Prediksi kemacetan", "Clustering kendaraan", "Anomaly detection", "Traffic map", "Scorecards", "Filter interaktif"],
      tech: ["Python", "Pandas", "Scikit-learn", "Flask", "Looker Studio", "Google Sheets"],
      role: "Menyusun konsep dashboard, struktur data, dan visualisasi lalu lintas."
    },
    {
      id: "enviro-ai",
      title: "Enviro AI Dashboard",
      image: "/images/enviro-ai-dashboard.png",
      category: "AI Dashboard",
      categoryLabel: "AI Dashboard • Environmental Monitoring",
      shortDescription: "Dashboard monitoring lingkungan dengan anomaly detection untuk suhu, kelembapan, PM2.5, CO2, cahaya, dan kebisingan.",
      problem: "Data lingkungan perlu dipantau agar kondisi abnormal dapat dikenali lebih cepat.",
      solution: "Dashboard dengan statistik, grafik time-series, tabel data, dan insight AI.",
      features: ["Time-series data", "Preprocessing", "Isolation Forest", "Flask dashboard", "AI insight"],
      tech: ["Python", "Pandas", "Scikit-learn", "Flask", "HTML", "CSS", "JavaScript"],
      role: "Membuat konsep dashboard dan menyusun visualisasi data lingkungan."
    },
    {
      id: "disaster-watch",
      title: "DisasterWatch AI",
      image: "/images/bmkg-disaster-ai-dashboard.png",
      category: "AI Dashboard",
      categoryLabel: "Disaster Dashboard • BMKG Open Data",
      shortDescription: "Dashboard kebencanaan berbasis data BMKG untuk monitoring cuaca, gempa, risk classification, dan anomaly detection.",
      problem: "Informasi kebencanaan perlu ditampilkan cepat, jelas, dan visual.",
      solution: "Dashboard dengan peta, grafik, tabel, dan alert card.",
      features: ["BMKG data", "Weather monitoring", "Earthquake monitoring", "Risk classification", "Alert cards"],
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "Chart.js", "Leaflet.js"],
      role: "Mengembangkan konsep dashboard dan visualisasi informasi kebencanaan."
    },
    {
      id: "rfid-lock",
      title: "RFID Smart Lock System",
      image: "/images/rfid-smartlock-system.png",
      category: "IoT & Embedded",
      categoryLabel: "IoT & Embedded • RFID Security",
      shortDescription: "Sistem kunci pintu otomatis berbasis RFID menggunakan Arduino Uno, MFRC522, servo, dan LED indikator.",
      problem: "Kunci manual tidak dapat memverifikasi identitas pengguna secara elektronik.",
      solution: "Sistem membaca UID RFID dan membuka akses jika kartu terdaftar.",
      features: ["RFID UID reading", "Access granted/denied", "Servo lock", "LED indicator", "Serial Monitor", "Wokwi simulation"],
      tech: ["Arduino Uno", "MFRC522", "Servo", "LED", "Embedded C"],
      role: "Menyusun logika akses dan integrasi RFID dengan mikrokontroler."
    },
    {
      id: "esp32-lock",
      title: "ESP32 Smart Door Lock System",
      image: "/images/esp32-door-lock-system.png",
      category: "IoT & Embedded",
      categoryLabel: "IoT & Embedded • ESP32 Security",
      shortDescription: "Sistem kunci pintu berbasis password menggunakan ESP32, keypad 4x4, LCD I2C, dan servo.",
      problem: "Sistem penguncian manual dapat dikembangkan menjadi sistem elektronik yang lebih fleksibel.",
      solution: "ESP32 membaca password dari keypad dan mengontrol servo untuk lock/unlock.",
      features: ["Password input", "LCD status", "Servo actuator", "Reset input", "Wokwi simulation"],
      tech: ["ESP32", "Keypad", "LCD I2C", "Servo", "Embedded System"],
      role: "Merancang logika password dan kontrol smart door lock."
    },
    {
      id: "iot-monitoring",
      title: "ESP32 IoT Smart Monitoring & Control System",
      image: "/images/iot-smart-monitoring-control.png",
      category: "IoT & Embedded",
      categoryLabel: "IoT & Embedded • MQTT",
      shortDescription: "Sistem IoT ESP32 untuk monitoring suhu dan kelembapan serta kontrol LED, servo, dan NeoPixel melalui MQTT.",
      problem: "Monitoring dan kontrol perangkat perlu dilakukan secara real-time dan jarak jauh.",
      solution: "ESP32 mengirim data sensor ke MQTT broker dan menerima perintah kontrol dari dashboard/aplikasi.",
      features: ["DHT22 monitoring", "MQTT publish/subscribe", "LED control", "Servo control", "NeoPixel control"],
      tech: ["ESP32", "DHT22", "MQTT", "HiveMQ", "Servo", "NeoPixel"],
      role: "Merancang alur IoT dua arah antara sensor, cloud, dan perangkat."
    },
    {
      id: "smart-trash",
      title: "Smart Trash Bin IoT",
      image: "/images/smart-trash-bin-iot.png",
      category: "IoT & Embedded",
      categoryLabel: "IoT & Embedded • Automation",
      shortDescription: "Tempat sampah pintar berbasis Arduino yang membuka otomatis saat objek terdeteksi.",
      problem: "Tempat sampah manual kurang higienis karena perlu disentuh langsung.",
      solution: "Sensor mendeteksi objek, servo membuka tutup, LCD menampilkan status, dan counter mencatat penggunaan.",
      features: ["Auto lid", "Ultrasonic sensor", "LCD status", "Usage counter", "Smart city concept"],
      tech: ["Arduino", "HC-SR04", "Servo", "LCD 16x2"],
      role: "Merancang sistem otomatis berbasis sensor dan servo."
    },
    {
      id: "auto-trash",
      title: "Automatic Trash Bin System",
      image: "/images/automatic-trash-bin-system.png",
      category: "IoT & Embedded",
      categoryLabel: "IoT & Embedded • Automation",
      shortDescription: "Sistem tempat sampah otomatis dengan deteksi objek, monitoring level sampah, dan buzzer alert.",
      problem: "Tempat sampah perlu lebih higienis dan mampu memberi peringatan saat penuh.",
      solution: "Dua sensor ultrasonik digunakan untuk membuka tutup dan mendeteksi level sampah.",
      features: ["Object detection", "Trash level monitoring", "Servo lid", "Buzzer alert"],
      tech: ["Arduino Uno", "2x HC-SR04", "Servo", "Buzzer"],
      role: "Mendesain sistem deteksi dan logika monitoring level sampah."
    },
    {
      id: "elevator",
      title: "Smart Elevator Control System",
      image: "/images/smart-elevator-control-system.png",
      category: "Robotika & Kontrol",
      categoryLabel: "Robotika & Kontrol • Arduino",
      shortDescription: "Simulasi lift 3 lantai berbasis Arduino dengan tombol lantai, LED indikator, dan pintu servo otomatis.",
      problem: "Sistem lift membutuhkan logika kontrol untuk membaca input dan mengatur pergerakan.",
      solution: "Arduino membaca tombol lantai, mengatur indikator posisi, dan mengontrol pintu servo.",
      features: ["3-floor selection", "LED floor indicator", "Servo door", "Movement simulation", "Control logic"],
      tech: ["Arduino Uno", "Wokwi", "Servo", "Push Button", "LED", "Embedded C/C++"],
      role: "Membuat logika kontrol lift dan simulasi otomasi."
    },
    {
      id: "fan-controller",
      title: "Automatic Cooling Fan Controller",
      image: "/images/automatic-fan-controller.png",
      category: "IoT & Embedded",
      categoryLabel: "IoT & Embedded • Basic Electronics",
      shortDescription: "Rangkaian kipas otomatis menggunakan transistor BD139 dan sensor suhu LM35.",
      problem: "Kipas dapat dikontrol otomatis berdasarkan perubahan suhu atau tegangan input.",
      solution: "BD139 digunakan sebagai saklar elektronik untuk mengontrol kipas DC.",
      features: ["Transistor switching", "LM35 sensor", "DC fan control", "Potentiometer adjustment", "Breadboard prototype"],
      tech: ["BD139", "LM35", "DC Fan 12V", "Potentiometer", "Resistor", "Breadboard"],
      role: "Merancang wiring, menguji rangkaian, dan memahami prinsip transistor sebagai saklar."
    },
    {
      id: "temp-oled",
      title: "Temperature & Humidity OLED Monitoring",
      image: "/images/temp-humidity-oled-monitoring.png",
      category: "IoT & Embedded",
      categoryLabel: "IoT & Embedded • Sensor",
      shortDescription: "Sistem monitoring suhu dan kelembapan real-time menggunakan sensor DHT dan OLED display.",
      problem: "Suhu dan kelembapan perlu ditampilkan langsung pada perangkat embedded.",
      solution: "Arduino membaca data DHT dan menampilkannya pada OLED serta Serial Monitor.",
      features: ["Temperature monitoring", "Humidity monitoring", "OLED display", "Serial output", "Wokwi simulation"],
      tech: ["Arduino Uno", "DHT11/DHT22", "OLED I2C", "Embedded C"],
      role: "Mengintegrasikan sensor DHT dan OLED untuk monitoring real-time."
    },
    {
      id: "clock",
      title: "Arduino Digital Clock Dot Matrix",
      image: "/images/arduino-digital-clock-dotmatrix.png",
      category: "IoT & Embedded",
      categoryLabel: "IoT & Embedded • Display System",
      shortDescription: "Jam digital Arduino dengan dot matrix MAX7219, RTC DS1307, DHT22, dan animasi teks.",
      problem: "Sistem display digital membutuhkan tampilan waktu dan data lingkungan yang stabil.",
      solution: "Arduino mengontrol dot matrix untuk menampilkan waktu, suhu, dan kelembapan.",
      features: ["RTC clock", "MAX7219 dot matrix", "DHT22", "Text animation", "Wokwi simulation"],
      tech: ["Arduino Uno", "MAX7219", "DHT22", "RTC DS1307", "MD_Parola"],
      role: "Mengembangkan sistem display jam digital dan data lingkungan."
    },
    {
      id: "simon-game",
      title: "Simon Memory Game with Arduino",
      image: "/images/simon-memory-game-arduino.png",
      category: "IoT & Embedded",
      categoryLabel: "IoT & Embedded • Game Logic",
      shortDescription: "Game memori berbasis Arduino dengan LED, tombol, buzzer, 7-segment display, dan shift register.",
      problem: "Pembelajaran embedded system membutuhkan proyek yang melatih logika input-output.",
      solution: "Arduino membuat urutan LED acak dan pemain mengulang urutan melalui tombol.",
      features: ["Random sequence", "Button input", "Buzzer feedback", "7-segment score", "74HC595", "Wokwi simulation"],
      tech: ["Arduino Uno", "LED", "Button", "Buzzer", "7-Segment", "74HC595"],
      role: "Mengembangkan logika game, input-output, dan sistem skor."
    },
    {
      id: "air-quality",
      title: "Air Quality Dashboard",
      image: "/images/air-quality-dashboard.png",
      category: "Web & Database",
      categoryLabel: "Web & Database • Data Visualization",
      shortDescription: "Dashboard web untuk visualisasi data AQI Kota Medan menggunakan tabel, ringkasan, dan grafik.",
      problem: "Data kualitas udara perlu divisualisasikan agar mudah dipahami.",
      solution: "Dashboard menampilkan tren AQI, perbandingan harian, tabel data, dan ringkasan statistik.",
      features: ["Line chart", "Bar chart", "Data table", "Summary cards", "Modern card layout"],
      tech: ["HTML5", "CSS3", "JavaScript", "Chart.js"],
      role: "Membuat dashboard dan visualisasi data kualitas udara."
    },
    {
      id: "database-project",
      title: "Proyek Akhir Basis Data",
      image: "/images/database-project.png",
      category: "Web & Database",
      categoryLabel: "Web & Database • Information System",
      shortDescription: "Proyek sistem informasi yang berfokus pada perancangan dan pengelolaan database.",
      problem: "Sistem informasi membutuhkan struktur data yang rapi.",
      solution: "Merancang database, relasi tabel, dan pengelolaan data.",
      features: ["Database design", "Table relation", "Data management", "Information system structure"],
      tech: ["Database", "SQL", "Information System"],
      role: "Merancang struktur database dan konsep sistem informasi."
    },
    {
      id: "codingcamp",
      title: "CodingCamp Mini Project",
      image: "/images/codingcamp-mini-project.png",
      category: "Web & Database",
      categoryLabel: "Web & Database • Learning Project",
      shortDescription: "Mini project pembelajaran web development untuk melatih struktur halaman dan antarmuka.",
      problem: "Kemampuan web development perlu dilatih melalui proyek langsung.",
      solution: "Membangun layout, komponen, dan tampilan responsif.",
      features: ["Web layout", "Frontend practice", "Responsive design", "UI components"],
      tech: ["HTML", "CSS", "JavaScript"],
      role: "Mengerjakan latihan web development dan struktur halaman."
    },
    {
      id: "genomic-ml",
      title: "Genomic ML Pipeline",
      image: "/images/genomic-ml-pipeline.png",
      category: "Machine Learning",
      categoryLabel: "Machine Learning • Python",
      shortDescription: "Pipeline machine learning untuk klasifikasi bakteri berdasarkan DNA sequencing menggunakan K-mers dan Random Forest.",
      problem: "Data DNA perlu diubah menjadi fitur numerik agar dapat diklasifikasikan oleh model ML.",
      solution: "Pipeline mengambil data, ekstraksi fitur K-mers, training Random Forest, dan evaluasi model.",
      features: ["NCBI data ingestion", "K-mers feature extraction", "Random Forest", "Model evaluation"],
      tech: ["Python", "Biopython", "Scikit-learn", "Pandas", "NumPy"],
      role: "Membangun pipeline dari data ingestion sampai evaluasi model."
    }
  ],

  experience: [
    {
      id: "robotics-assistant",
      title: "Robotics Workshop Assistant",
      image: "/images/robotics-workshop-students.png",
      description: "Membantu workshop robotika dan menjelaskan konsep dasar robot, perangkat, serta sistem kerja kepada peserta."
    },
    {
      id: "exhibition-presenter",
      title: "Exhibition Presenter – Robotics Exhibition",
      image: "/images/robotics-exhibition-team.png",
      description: "Menjadi presenter pameran robotika dan menjelaskan sistem kerja proyek kepada audiens."
    },
    {
      id: "robotics-closeup",
      title: "Robotics Project Close-up",
      image: "/images/robotics-closeup-new.png",
      description: "Dokumentasi pengalaman langsung dengan robot, simulasi, dan sistem kontrol."
    },
    {
      id: "iot-presenter",
      title: "IoT Exhibition Presenter",
      image: "/images/robotics-exhibition-project.png",
      description: "Menjelaskan konsep IoT kepada siswa, guru, dan pengunjung pameran secara sederhana."
    },
    {
      id: "hme-member",
      title: "Member of Communication and Information Division, HME IT Del",
      image: "/images/hme-member-photo.png",
      description: "Berkontribusi dalam komunikasi, dokumentasi, desain, dan publikasi organisasi mahasiswa."
    }
  ],

  education: [
    {
      school: "Institut Teknologi Del",
      major: "Teknik Elektro",
      period: "Januari 2024 – September 2028",
      logo: "🎓"
    },
    {
      school: "SMA N 1 Siantar Narumonda",
      major: "IPA",
      period: "Juli 2021 – Juni 2024",
      logo: "🏫"
    }
  ]
}
