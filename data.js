/**
 * Data Silsilah & Pola Marga-Marga Suku Simalungun
 * Sumber utama: Bagan "POLA MARGA-MARGA SUKU SIMALUNGUN" (Halaman 279)
 */

window.SIMALUNGUN_DATA = {
  meta: {
    title: "Pola Marga-Marga Suku Simalungun",
    sourcePage: "Halaman 279",
    acronym: "SISADAPUR (Sinaga, Saragih, Damanik, Purba)",
    notes: [
      "Urutan marga-marga ini bukan menunjukkan kedudukan abang-adek.",
      "Sub marga dari setiap marga pokok belum lengkap seluruhnya.",
      "Tutur (sebutan) pergaulan dalam satu marga panggilan abang/bapak bagi yang tertua, panggilan abang timbal balik bagi yang sebaya."
    ]
  },

  margaThemes: {
    simalungun: {
      name: "Simalungun",
      color: "#2B2520",
      soft: "#EFE9DD",
      border: "#8C7A65",
      badgeText: "#FFFFFF"
    },
    damanik: {
      name: "Damanik",
      color: "#8B1E24",
      soft: "#FBF0F0",
      border: "#D89A9D",
      badgeText: "#FFFFFF",
      tagline: "Damanik Tiga Bersaudara — Garis Kerajaan Nagur, Siantar, Sidamanik, Bandar & Timuraya"
    },
    purba: {
      name: "Purba",
      color: "#A87018",
      soft: "#FDF7EA",
      border: "#E1C082",
      badgeText: "#FFFFFF",
      tagline: "Tiga Kelompok Utama — Purba Tambak, Purba Sidasuha, dan Purba Pakpak"
    },
    sinaga: {
      name: "Sinaga",
      color: "#1B4D5C",
      soft: "#EEF6F8",
      border: "#8DB7C4",
      badgeText: "#FFFFFF",
      tagline: "Tiga Kelompok Utama — Sinaga Sidasuhut, Sinaga Hoyong Hataran, dan Sinaga Simandalahi"
    },
    saragih: {
      name: "Saragih",
      color: "#9A4420",
      soft: "#FCF2EC",
      border: "#DFAA91",
      badgeText: "#FFFFFF",
      tagline: "Dua Kelompok Utama — Saragih Sumbayak dan Saragih Garingging (Sipinangsori)"
    }
  },

  tree: {
    id: "root-simalungun",
    name: "SIMALUNGUN",
    originalLabel: "SIMA-LUNGUN",
    type: "root",
    clan: "simalungun",
    subtitle: "4 Marga Pokok (SISADAPUR)",
    description:
      "Pola kekerabatan marga-marga Suku Simalungun yang terdiri atas empat marga pokok: Damanik, Purba, Sinaga, dan Saragih. Urutan pencantuman pada bagan bersifat pengelompokan dan bukan menunjukkan kedudukan abang-adek.",
    children: [
      // ==================== 1. DAMANIK ====================
      {
        id: "marga-damanik",
        name: "DAMANIK",
        originalLabel: "DAMANIK",
        type: "marga_pokok",
        clan: "damanik",
        subtitle: "Damanik Tiga Bersaudara",
        description:
          "Salah satu dari empat marga pokok Suku Simalungun. Pada bagan halaman 279, garis Damanik digambarkan berawal dari 'Damanik Tiga Bersaudara' yang terkait dengan sejarah Kerajaan Nagur.",
        children: [
          {
            id: "damanik-marahsilu",
            name: "Raja Marahsilu Damanik",
            originalLabel: "RAJA MARAHSILU DAMANIK (RAJA NAGUR TERAKHIR) – 1285 m –",
            type: "cabang",
            clan: "damanik",
            subtitle: "Raja Nagur Terakhir (1285 M)",
            era: "1285 M",
            badge: "Damanik Tiga Bersaudara",
            description:
              "Tercatat pada bagan sebagai bagian dari Damanik Tiga Bersaudara dengan keterangan 'Raja Nagur Terakhir – 1285 M –', menurunkan garis Raja Namartuah Damanik.",
            children: [
              {
                id: "damanik-namartuah",
                name: "Raja Namartuah Damanik",
                originalLabel: "RAJA NAMARTUAH DAMANIK (Bariba/Parbapa)",
                type: "generasi",
                clan: "damanik",
                subtitle: "Bariba / Parbapa",
                region: "Bariba / Parbapa",
                description:
                  "Penerus garis Raja Marahsilu Damanik dengan keterangan wilayah/sebutan Bariba / Parbapa, menurunkan empat penguasa pamatang (Pam.).",
                children: [
                  {
                    id: "damanik-uluan",
                    name: "R. Uluan Damanik",
                    originalLabel: "R. Uluan Damanik (Pam. Sipolha)",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Pam. Sipolha",
                    region: "Pamatang Sipolha",
                    description: "Garis Raja Namartuah Damanik yang berkedudukan di Pamatang (Pam.) Sipolha."
                  },
                  {
                    id: "damanik-namaringis",
                    name: "R. Namaringis Damanik",
                    originalLabel: "R. Namaringis Damanik (Pam. Siattar)",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Pam. Siattar",
                    region: "Pamatang Siattar (Siantar)",
                    description: "Garis Raja Namartuah Damanik yang berkedudukan di Pamatang (Pam.) Siattar."
                  },
                  {
                    id: "damanik-torkis",
                    name: "T. Torkis Damanik",
                    originalLabel: "T. Torkis Damanik (Pam. Sidamanik)",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Pam. Sidamanik",
                    region: "Pamatang Sidamanik",
                    description: "Garis Raja Namartuah Damanik yang berkedudukan di Pamatang (Pam.) Sidamanik."
                  },
                  {
                    id: "damanik-bonas-mahata",
                    name: "T. Bonas Mahata Damanik",
                    originalLabel: "T. Bonas Mahata Damanik (Pam. Bandar)",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Pam. Bandar",
                    region: "Pamatang Bandar",
                    description: "Garis Raja Namartuah Damanik yang berkedudukan di Pamatang (Pam.) Bandar."
                  }
                ]
              }
            ]
          },
          {
            id: "damanik-sorotilu",
            name: "Sorotilu Damanik",
            originalLabel: "SOROTILU DAMANIK (NAGUR)",
            type: "cabang",
            clan: "damanik",
            subtitle: "Nagur",
            region: "Nagur",
            badge: "Damanik Tiga Bersaudara",
            description:
              "Cabang kedua dari Damanik Tiga Bersaudara (Nagur), menurunkan garis Raja Jumorlang Damanik di Naga Huta.",
            children: [
              {
                id: "damanik-jumorlang",
                name: "Raja Jumorlang Damanik",
                originalLabel: "RAJA JUMORLANG DAMANIK (NAGA HUTA)",
                type: "generasi",
                clan: "damanik",
                subtitle: "Naga Huta",
                region: "Naga Huta",
                description:
                  "Penerus garis Sorotilu Damanik (Nagur) yang berkedudukan di Naga Huta.",
                children: [
                  {
                    id: "damanik-ariurung",
                    name: "Ariurung Damanik",
                    originalLabel: "Ariurung Damanik glr. Op. Barita (Bah Bolag)",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "glr. Op. Barita · Bah Bolag",
                    region: "Bah Bolag",
                    titleHonorific: "Op. Barita",
                    description: "Keturunan Raja Jumorlang Damanik bergelar Op. Barita di wilayah Bah Bolag."
                  },
                  {
                    id: "damanik-jorlang-huluan",
                    name: "Damanik (Jorlang-Huluan)",
                    originalLabel: "Damanik (Jorlang-Huluan)",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Jorlang-Huluan",
                    region: "Jorlang-Huluan",
                    description: "Cabang keturunan Raja Jumorlang Damanik di wilayah Jorlang-Huluan."
                  },
                  {
                    id: "damanik-panandang",
                    name: "Panandang Damanik",
                    originalLabel: "Panandang Damanik (Repa Sipolha)",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Repa Sipolha",
                    region: "Repa Sipolha",
                    description: "Keturunan Raja Jumorlang Damanik di wilayah Repa Sipolha."
                  }
                ]
              }
            ]
          },
          {
            id: "damanik-timuraya",
            name: "Timuraya Damanik",
            originalLabel: "TIMURAYA DAMANIK (NAGUR)",
            type: "cabang",
            clan: "damanik",
            subtitle: "Nagur",
            region: "Nagur",
            badge: "Damanik Tiga Bersaudara",
            description:
              "Cabang ketiga dari Damanik Tiga Bersaudara (Nagur), menurunkan berbagai sub-marga Damanik di lingkungan Kerajaan Timuraya.",
            children: [
              {
                id: "damanik-kerajaan-timuraya",
                name: "Damanik (Nagur)",
                originalLabel: "DAMANIK (NAGUR) (Kerajaan Timuraya)",
                type: "generasi",
                clan: "damanik",
                subtitle: "Kerajaan Timuraya (+ dan lain-lain)",
                region: "Kerajaan Timuraya",
                hasMoreNote: true,
                description:
                  "Rumpun Damanik (Nagur) dari Kerajaan Timuraya. Pada bagan asli tercantum 10 sub-marga beserta keterangan 'dan lain-lain'.",
                children: [
                  {
                    id: "damanik-rappogos",
                    name: "Damanik Rappogos",
                    originalLabel: "Damanik Rappogos",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  },
                  {
                    id: "damanik-nagur",
                    name: "Damanik Nagur",
                    originalLabel: "Damanik Nagur",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  },
                  {
                    id: "damanik-malayu",
                    name: "Damanik Malayu",
                    originalLabel: "Damanik Malayu",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  },
                  {
                    id: "damanik-usang",
                    name: "Damanik Usang",
                    originalLabel: "Damanik Usang",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  },
                  {
                    id: "damanik-sarasan",
                    name: "Damanik Sarasan",
                    originalLabel: "Damanik Sarasan",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  },
                  {
                    id: "damanik-chola",
                    name: "Damanik Chola",
                    originalLabel: "Damanik Chola",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  },
                  {
                    id: "damanik-rih",
                    name: "Damanik Rih",
                    originalLabel: "Damanik Rih",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  },
                  {
                    id: "damanik-bayu",
                    name: "Damanik Bayu",
                    originalLabel: "Damanik Bayu",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  },
                  {
                    id: "damanik-hajangan",
                    name: "Damanik Hajangan",
                    originalLabel: "Damanik Hajangan",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  },
                  {
                    id: "damanik-simaringga",
                    name: "Damanik Simaringga",
                    originalLabel: "Damanik Simaringga",
                    type: "sub_marga",
                    clan: "damanik",
                    subtitle: "Rumpun Timuraya"
                  }
                ]
              }
            ]
          }
        ]
      },

      // ==================== 2. PURBA ====================
      {
        id: "marga-purba",
        name: "PURBA",
        originalLabel: "PURBA",
        type: "marga_pokok",
        clan: "purba",
        subtitle: "3 Cabang Utama · 16 Sub-Marga",
        description:
          "Salah satu dari empat marga pokok Suku Simalungun. Pada bagan terbagi atas tiga rumpun utama: Purba Tambak, Purba Sidasuha, dan Purba Pakpak.",
        children: [
          {
            id: "purba-tambak",
            name: "Purba Tambak",
            originalLabel: "PURBA TAMBAK",
            type: "cabang",
            clan: "purba",
            subtitle: "7 Sub-Marga tercatat",
            description: "Rumpun Purba Tambak yang menaungi tujuh sub-marga pada bagan halaman 279.",
            children: [
              { id: "purba-t-bawang", name: "Purba T. Bawang", originalLabel: "PURBA T. BAWANG", type: "sub_marga", clan: "purba", subtitle: "Purba Tambak Bawang" },
              { id: "purba-t-tualang", name: "Purba T. Tualang", originalLabel: "PURBA T. TUALANG", type: "sub_marga", clan: "purba", subtitle: "Purba Tambak Tualang" },
              { id: "purba-sigumonrong", name: "Purba Sigumonrong", originalLabel: "PURBA SIGUMONRONG", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Tambak" },
              { id: "purba-t-lombang", name: "Purba T. Lombang", originalLabel: "PURBA T. LOMBANG", type: "sub_marga", clan: "purba", subtitle: "Purba Tambak Lombang" },
              { id: "purba-dologsaribu", name: "Purba Dologsaribu", originalLabel: "PURBA DOLOGSARIBU", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Tambak" },
              { id: "purba-tondang", name: "Purba Tondang", originalLabel: "PURBA TONDANG", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Tambak" },
              { id: "purba-silangit", name: "Purba Silangit", originalLabel: "PURBA SILANGIT", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Tambak" }
            ]
          },
          {
            id: "purba-sidasuha",
            name: "Purba Sidasuha",
            originalLabel: "PURBA SIDASUHA",
            type: "cabang",
            clan: "purba",
            subtitle: "5 Sub-Marga tercatat",
            description: "Rumpun Purba Sidasuha yang menaungi lima sub-marga pada bagan halaman 279.",
            children: [
              { id: "purba-sidasuha-leaf", name: "Purba Sidasuha", originalLabel: "PURBA SIDASUHA", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Sidasuha" },
              { id: "purba-sidagambir", name: "Purba Sidagambir", originalLabel: "PURBA SIDAGAMBIR", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Sidasuha" },
              { id: "purba-sidadolog", name: "Purba Sidadolog", originalLabel: "PURBA SIDADOLOG", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Sidasuha" },
              { id: "purba-girsang", name: "Purba Girsang", originalLabel: "PURBA GIRSANG", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Sidasuha" },
              { id: "purba-tanjung", name: "Purba Tanjung", originalLabel: "PURBA TANJUNG", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Sidasuha" }
            ]
          },
          {
            id: "purba-pakpak",
            name: "Purba Pakpak",
            originalLabel: "PURBA PAKPAK",
            type: "cabang",
            clan: "purba",
            subtitle: "4 Sub-Marga tercatat",
            description: "Rumpun Purba Pakpak yang menaungi empat sub-marga pada bagan halaman 279.",
            children: [
              { id: "purba-pamatang", name: "Purba Pamatang", originalLabel: "PURBA PAMATANG", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Pakpak" },
              { id: "purba-hinalang", name: "Purba Hinalang", originalLabel: "PURBA HINALANG", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Pakpak" },
              { id: "purba-siboro", name: "Purba Siboro", originalLabel: "PURBA SIBORO", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Pakpak" },
              { id: "purba-sigulangbatu", name: "Purba Sigulangbatu", originalLabel: "PURBA SIGULANGBATU", type: "sub_marga", clan: "purba", subtitle: "Rumpun Purba Pakpak" }
            ]
          }
        ]
      },

      // ==================== 3. SINAGA ====================
      {
        id: "marga-sinaga",
        name: "SINAGA",
        originalLabel: "SINAGA",
        type: "marga_pokok",
        clan: "sinaga",
        subtitle: "3 Cabang Utama · 13 Sub-Marga",
        description:
          "Salah satu dari empat marga pokok Suku Simalungun. Pada bagan terbagi atas tiga rumpun utama: Sinaga Sidasuhut, Sinaga Hoyong Hataran, dan Sinaga Simandalahi.",
        children: [
          {
            id: "sinaga-sidasuhut-group",
            name: "Sinaga Sidasuhut",
            originalLabel: "SINAGA SIDASUHUT",
            type: "cabang",
            clan: "sinaga",
            subtitle: "5 Sub-Marga tercatat",
            description: "Rumpun Sinaga Sidasuhut yang menaungi lima sub-marga pada bagan halaman 279.",
            children: [
              { id: "sinaga-girsang", name: "Sinaga Girsang", originalLabel: "SINAGA GIRSANG", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Sinaga Sidasuhut" },
              { id: "sinaga-silangit", name: "Sinaga Silangit", originalLabel: "SINAGA SILANGIT", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Sinaga Sidasuhut" },
              { id: "sinaga-sidahapintu", name: "Sinaga Sidahapintu", originalLabel: "SINAGA SIDAHAPINTU", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Sinaga Sidasuhut" },
              { id: "sinaga-sidabariba", name: "Sinaga Sidabariba", originalLabel: "SINAGA SIDABARIBA", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Sinaga Sidasuhut" },
              { id: "sinaga-sidaulagan", name: "Sinaga Sidaulagan", originalLabel: "SINAGA SIDAULAGAN", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Sinaga Sidasuhut" }
            ]
          },
          {
            id: "sinaga-hoyong-hataran-group",
            name: "Sinaga Hoyong Hataran",
            originalLabel: "SINAGA HOYONG HATARAN",
            type: "cabang",
            clan: "sinaga",
            subtitle: "4 Sub-Marga tercatat",
            description: "Rumpun Sinaga Hoyong Hataran yang menaungi empat sub-marga pada bagan halaman 279.",
            children: [
              { id: "sinaga-hoyong-hataran-leaf", name: "Sinaga Hoyong Hataran", originalLabel: "SINAGA HOYONG HATARAN", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Hoyong Hataran" },
              { id: "sinaga-dadihoyong-bodat", name: "Sinaga Dadihoyong Bodat", originalLabel: "SINAGA DADIHOYONG BODAT", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Hoyong Hataran" },
              { id: "sinaga-porti", name: "Sinaga Porti", originalLabel: "SINAGA PORTI", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Hoyong Hataran" },
              { id: "sinaga-sidasuhut-leaf", name: "Sinaga Sidasuhut", originalLabel: "SINAGA SIDASUHUT", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Hoyong Hataran" }
            ]
          },
          {
            id: "sinaga-simandalahi-group",
            name: "Sinaga Simandalahi",
            originalLabel: "SINAGA SIMANDALAHI",
            type: "cabang",
            clan: "sinaga",
            subtitle: "4 Sub-Marga tercatat",
            description: "Rumpun Sinaga Simandalahi yang menaungi empat sub-marga pada bagan halaman 279.",
            children: [
              { id: "sinaga-sipayung", name: "Sinaga Sipayung", originalLabel: "SINAGA SIPAYUNG", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Sinaga Simandalahi" },
              { id: "sinaga-simanjorang", name: "Sinaga Simanjorang", originalLabel: "SINAGA SIMANJORANG", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Sinaga Simandalahi" },
              { id: "sinaga-simaibang", name: "Sinaga Simaibang", originalLabel: "SINAGA SIMAIBANG", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Sinaga Simandalahi" },
              { id: "sinaga-mandalai", name: "Sinaga Mandalai", originalLabel: "SINAGA MANDALAI", type: "sub_marga", clan: "sinaga", subtitle: "Rumpun Sinaga Simandalahi" }
            ]
          }
        ]
      },

      // ==================== 4. SARAGIH ====================
      {
        id: "marga-saragih",
        name: "SARAGIH",
        originalLabel: "SARAGIH",
        type: "marga_pokok",
        clan: "saragih",
        subtitle: "2 Cabang Utama · 9 Sub-Marga",
        description:
          "Salah satu dari empat marga pokok Suku Simalungun. Pada bagan terbagi atas dua rumpun utama: Saragih Sumbayak dan Saragih Garingging (Sipinangsori).",
        children: [
          {
            id: "saragih-sumbayak-group",
            name: "Saragih Sumbayak",
            originalLabel: "SARAGIH SUMBAYAK",
            type: "cabang",
            clan: "saragih",
            subtitle: "5 Sub-Marga tercatat",
            description: "Rumpun Saragih Sumbayak yang menaungi lima sub-marga pada bagan halaman 279.",
            children: [
              { id: "saragih-turnip", name: "Saragih Turnip", originalLabel: "SARAGIH TURNIP", type: "sub_marga", clan: "saragih", subtitle: "Rumpun Saragih Sumbayak" },
              { id: "saragih-simarmata", name: "Saragih Simarmata", originalLabel: "SARAGIH SIMARMATA", type: "sub_marga", clan: "saragih", subtitle: "Rumpun Saragih Sumbayak" },
              { id: "saragih-sitio", name: "Saragih Sitio", originalLabel: "SARAGIH SITIO", type: "sub_marga", clan: "saragih", subtitle: "Rumpun Saragih Sumbayak" },
              { id: "saragih-sumbayak-leaf", name: "Saragih Sumbayak", originalLabel: "SARAGIH SUMBAYAK", type: "sub_marga", clan: "saragih", subtitle: "Rumpun Saragih Sumbayak" },
              { id: "saragih-pardalan-tapian", name: "Saragih Pardalan Tapian", originalLabel: "SARAGIH PARDALAN TAPIAN", type: "sub_marga", clan: "saragih", subtitle: "Rumpun Saragih Sumbayak" }
            ]
          },
          {
            id: "saragih-garingging-group",
            name: "Saragih Garingging",
            originalLabel: "SARAGIH GARINGGING (SIPINANGSORI)",
            type: "cabang",
            clan: "saragih",
            subtitle: "Sipinangsori · 4 Sub-Marga",
            badge: "Sipinangsori",
            description: "Rumpun Saragih Garingging (Sipinangsori) yang menaungi empat sub-marga pada bagan halaman 279.",
            children: [
              { id: "saragih-garingging-leaf", name: "Saragih Garingging", originalLabel: "SARAGIH GARINGGING", type: "sub_marga", clan: "saragih", subtitle: "Rumpun Sipinangsori" },
              { id: "saragih-munthe", name: "Saragih Munthe", originalLabel: "SARAGIH MUNTHE", type: "sub_marga", clan: "saragih", subtitle: "Rumpun Sipinangsori" },
              { id: "saragih-dajawak", name: "Saragih Dajawak", originalLabel: "SARAGIH DAJAWAK", type: "sub_marga", clan: "saragih", subtitle: "Rumpun Sipinangsori" },
              { id: "saragih-karo", name: "Saragih (Karo)", originalLabel: "SARAGIH (Karo)", type: "sub_marga", clan: "saragih", subtitle: "Rumpun Sipinangsori · Keterkaitan Karo" }
            ]
          }
        ]
      }
    ]
  }
};
