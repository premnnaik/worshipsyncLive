const fs = require('fs');
const path = require('path');

const songsFilePath = path.join(__dirname, '..', 'server', 'data', 'songs.json');

const songDSongs = [
  {
    id: 'song-aalvike-maadu-parishuddha',
    songNumber: '',
    title: 'Aalvike Maadu Parishuddha Atmane',
    kannadaTitle: 'ಆಳ್ವಿಕೆ ಮಾಡು ಪರಿಶುದ್ಧ ಆತ್ಮನೇ',
    type: 'Worship',
    tempo: 68,
    styleNumber: '42',
    chords: 'Dm',
    originalKey: 'Dm',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `Dm    Gm     Dm          C
ಆಳ್ವಿಕೆ ಮಾಡು ಪರಿಶುದ್ಧ ಆತ್ಮನೇ
Gm       Dm      E7     A7 Dm
ಬಲಿಯಾಗಿ ತಂದಿರುವೆ ನನ್ನನ್ನೇ ಈಗಲೇ
Dm         A7
ಪರಿಶುದ್ಧ ಆತ್ಮನೇ
    Gm        Dm
ನನ್ನ ಪರಿಶುದ್ಧ ಆತ್ಮನೇ

  Dm                 A
1. ನೆನಪೆಲ್ಲ ನಿನದಾಗಲೀ
Gm           Dm
ಮಾತೆಲ್ಲ ನಿನದಾಗಲೀ
Dm       Gm     Dm
ದಿನವೆಲ್ಲಾ ನನ್ನ ನಡೆಸು
F      Em7 A7     Dm
ನಿನ್ ಚಿತ್ತವಾ ನೆರವೇರಿಸು

  Dm                  A
2. ಅತಿಶಯ ಮಾಡ್ವವನೇ
Gm           Dm
ಸಂತೈಸುವ ಕರ್ತನೇ
Dm       Gm      Dm
ಗಾಯವನ್ನು ಕಟ್ಟುವವನೇ ಮನ
F      Em7 A7    Dm
ಕಣ್ಣೀರೆಲ್ಲಾ ಒರೆಸ್ವವನೇ

  Dm                 A
3. ರೂಪಾಂತರ ನೀಡ್ವವನೇ
Gm         Dm
ನವ ಜೀವ ನೀಡಯ್ಯಾ
Dm     Gm     Dm
ಜಜ್ಜಿ ನನ್ನ ರೂಪಿಸು
F      Em7 A7    Dm
ಚಿತ್ತದಂತೆ ಉಪಯೋಗಿಸು`,
    englishLyrics: `Dm    Gm     Dm          C
Aalvike maadu parishuddha atmane
Gm       Dm      E7     A7 Dm
Baliyaagi tandiruve nannanne eegale
Dm         A7
Parishuddha atmane
    Gm        Dm
Nanna parishuddha atmane

  Dm                 A
1. Nenapella ninadaagalee
Gm           Dm
Maatella ninadaagalee
Dm       Gm     Dm
Dinavellaa nanna nadesu
F      Em7 A7     Dm
Nin chittavaa neraverisu

  Dm                  A
2. Atishaya maadvavane
Gm           Dm
Santaisuva kartane
Dm       Gm      Dm
Gaayavannu kattuvavane mana
F      Em7 A7    Dm
Kanneerellaa oresvavane

  Dm                 A
3. Roopaantara needvavane
Gm         Dm
Nava jeeva needayyaa
Dm     Gm     Dm
Jajji nanna roopisu
F      Em7 A7    Dm
Chittadante upayogisu`,
    lyricsText: `Dm    Gm     Dm          C
ಆಳ್ವಿಕೆ ಮಾಡು ಪರಿಶುದ್ಧ ಆತ್ಮನೇ
Gm       Dm      E7     A7 Dm
ಬಲಿಯಾಗಿ ತಂದಿರುವೆ ನನ್ನನ್ನೇ ಈಗಲೇ`
  },
  {
    id: 'song-yuddhavu-yehovanade',
    songNumber: '',
    title: 'Yuddhavu Yehovanade',
    kannadaTitle: 'ಯುದ್ಧವು ಯೆಹೋವನದೇ',
    type: 'Praise',
    tempo: 116,
    styleNumber: '82',
    chords: 'Em',
    originalKey: 'Em',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `ಯುದ್ಧವು ಯೆಹೋವನದೇ
ಯುದ್ಧವು ಯೆಹೋವನದೇ
ಯುದ್ಧವು ಯೆಹೋವನದೇ
ಯುದ್ಧವು ಯೆಹೋವನದೇ

ರಾಜರು ನಮಗೆ ಯಾರು ಇಲ್ಲ
ವೀರರು ನಮಗೆ ಯಾರು ಇಲ್ಲ ||2
ಸೇನೆಗಳ ಯೆಹೋವನೇ
ನಮ್ಮ ಸಂಗಡ ಇರುವನು ||2

ರಾಜಕೀಯ ಭಯವು ನಮಗೆ ಇಲ್ಲ
ಶತ್ರುವಿನ ಭಯವು ನಮಗೆ ಇಲ್ಲ ||2
ಭಯಂಕರನಾದ ಯೆಹೋವನೇ
ನಮ್ಮ ಸಂಗಡ ಇರುವನು ||2

ಮಾಟಗಾರನ ಭಯವು ನಮಗೆ ಇಲ್ಲ
ಮಂತ್ರಗಾರನ ಭಯವು ನಮಗೆ ಇಲ್ಲ ||2
ಮಹಿಮೆಯ ದೇವರು ಯೇಸು ಸ್ವಾಮಿಯೇ
ನಮ್ಮ ಸಂಗಡ ಇರುವನು ||2

ಅಪಗಾತ ಭಯವು ನಮಗೆ ಇಲ್ಲ
ದುರಾತ್ಮ ಭಯವು ನಮಗೆ ಇಲ್ಲ ||2
ಪರಿಶುದ್ಧಾತ್ಮನಾದ ದೇವರೇ
ನಮ್ಮ ಸಂಗಡ ಇರುವನು ||2

ಸಾವಿನ ಭಯವು ನಮಗೆ ಇಲ್ಲ
ಸೈತಾನನ ಭಯವು ನಮಗೆ ಇಲ್ಲ ||2
ಮೃತ್ಯುಂಜಯನಾದ ಕರ್ತನೇ
ನಮ್ಮ ಸಂಗಡ ಇರುವನು ||2`,
    englishLyrics: `Yuddhavu Yehovanade
Yuddhavu Yehovanade
Yuddhavu Yehovanade
Yuddhavu Yehovanade

Raajaru namage yaaru illa
Veeraru namage yaaru illa ||2
Senegala Yehovane
Namma sangada iruvanu ||2

Raajakeeya bhayavu namage illa
Shatruvina bhayavu namage illa ||2
Bhayankaranaada Yehovane
Namma sangada iruvanu ||2

Maatagaarana bhayavu namage illa
Mantragaarana bhayavu namage illa ||2
Mahimeya devaru Yesu swaamiye
Namma sangada iruvanu ||2

Apagaata bhayavu namage illa
Duraatma bhayavu namage illa ||2
Parishuddhaatmanaada devare
Namma sangada iruvanu ||2

Saavina bhayavu namage illa
Saitaanana bhayavu namage illa ||2
Mrutyunjayanaada kartane
Namma sangada iruvanu ||2`,
    lyricsText: `ಯುದ್ಧವು ಯೆಹೋವನದೇ
ಯುದ್ಧವು ಯೆಹೋವನದೇ`
  },
  {
    id: 'song-jeeva-nadiye-3411',
    songNumber: '3411',
    title: 'Jeeva Nadiye Nanna Hrudayadi',
    kannadaTitle: 'ಜೀವ ನದಿಯೇ ನನ್ನ ಹೃದಯದಿ',
    type: 'Worship',
    tempo: 70,
    styleNumber: '42',
    chords: 'G',
    originalKey: 'G',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `ಜೀವ ನದಿಯೇ ನನ್ನ ಹೃದಯದಿ
ಹಾದು ಹೋಗಲಯ್ಯಾ

ಬಲಹೀನ ಭಾಗವನ್ನೆಲ್ಲಾ
ನಿನ್ನ ಬಲದಿಂದ ತುಂಬಿಸಯ್ಯ

ಮಾಂಸ ಇಚ್ಛೆಗಳೆಲ್ಲಾ
ಇಂದು ಮರೆಯಾಗಿ ಹೋಗಲಯ್ಯಾ

ಪರಲೋಕ ಮಹಿಮೆಯಿಂದ
ನನ್ನ ಹೃದಯವ ತುಂಬಿಸಯ್ಯ

ಆತ್ಮನ ವರಗಳಿಂದ
ನನ್ನ ಅಭಿಷೇಕ ಮಾಡಯ್ಯ

ಸೋತು ಹೋದ ಬಾಳನ್ನು
ನಿನ್ನ ಆತ್ಮನಿಂದ ಬೆಳಗಿಸಯ್ಯಾ`,
    englishLyrics: `Jeeva nadiye nanna hrudayadi
Haadu hogalayyaa

Balaheena bhaagavannellaa
Ninna baladinda tumbisayya

Maamsa icchegalellaa
Indu mareyaagi hogalayyaa

Paraloka mahimeyinda
Nanna hrudayava tumbisayya

Atmana varagalinda
Nanna abhisheka maadayya

Sotu hoda baalannu
Ninna atmaninda belagisayyaa`,
    lyricsText: `ಜೀವ ನದಿಯೇ ನನ್ನ ಹೃದಯದಿ
ಹಾದು ಹೋಗಲಯ್ಯಾ`
  },
  {
    id: 'song-baayaarida-jinke',
    songNumber: '',
    title: 'Baayaarida Jinke Neerannu',
    kannadaTitle: 'ಬಾಯಾರಿದ ಜಿಂಕೆ ನೀರನ್ನು',
    type: 'Worship',
    tempo: 68,
    styleNumber: '42',
    chords: 'G',
    originalKey: 'G',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `ಬಾಯಾರಿದ ಜಿಂಕೆ ನೀರನ್ನು ಹಾರೈಸುವಂತೆ
ನನ್ನ ಹೃದಯ ನಿನಗಾಗಿಯೇ
ಹಾರೈಸುತ್ತದೆ ಯೇಸು.

1. ನೀನು ಇಲ್ಲದ ಜೀವಿತ
   ಬರಡು ಭೂಮಿಯೇ
   ನೀನು ಇಲ್ಲದ ಹೃದಯ
   ಮರುಭೂಮಿಯೇ

2. ನನ್ನ ಹೃದಯ ಇಂಗಿತ
   ನೀನೇ ನೀಗಿಸು
   ನನ್ನ ಹೃದಯ ಆಶೆಯ
   ನೀನೇ ಅನುಗ್ರಹಿಸು

3. ಮುರಿದ ನಿನ್ನ ದೇಹವು
   ಆಹಾರವಾಯಿತು
   ಸುರಿದ ನಿನ್ನ ರಕ್ತವು
   ಪಾನವಾಯಿತು

4. ದೇವ ನನ್ನನ್ನು ಪರಿಕ್ಷಿಸಿ
   ಹೃದಯವಂತಿಳ್ಕೊಂಡಿದ್ದಿ
   ನನ್ನಾಲೋಚನೆ ಎಲ್ಲವ
   ಬಲ್ಲವನಾರುತ್ತಿ.`,
    englishLyrics: `Baayaarida jinke neerannu haaraisuvante
Nanna hrudaya ninagaagiye
Haaraisuttade Yesu.

1. Neenu illada jeevita
   Baradu bhoomiye
   Neenu illada hrudaya
   Marubhoomiye

2. Nanna hrudaya ingita
   Neene neegisu
   Nanna hrudaya aasheya
   Neene anugrahisu

3. Murida ninna dehavu
   Aahaaravaayitu
   Surida ninna raktavu
   Paanavaayitu

4. Deva nannannu parikshisi
   Hrudayavantilkondiddi
   Nannaalochane ellava
   Ballavanaarutti.`,
    lyricsText: `ಬಾಯಾರಿದ ಜಿಂಕೆ ನೀರನ್ನು ಹಾರೈಸುವಂತೆ
ನನ್ನ ಹೃದಯ ನಿನಗಾಗಿಯೇ ಹಾರೈಸುತ್ತದೆ ಯೇಸು.`
  },
  {
    id: 'song-ninnanta-devaru-yaaru-illaa',
    songNumber: '',
    title: 'Ninnanta Devaru Yaaru Illaa',
    kannadaTitle: 'ನಿನ್ನಂತ ದೇವರು ಯಾರು ಇಲ್ಲಾ',
    type: 'Worship',
    tempo: 70,
    styleNumber: '44',
    chords: 'Em',
    originalKey: 'Em',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `ನಿನ್ನಂತ ದೇವರು ಯಾರು ಇಲ್ಲಾ
ನಿನ್ನ ಹಾಗೆ ಪ್ರೀತಿಸುವವರು ಒಬ್ಬರು ಇಲ್ಲಾ ||2
ಯೇಸಯ್ಯಾ ಯೇಸಯ್ಯಾ ನೀನಿಲ್ಲದೆ ನಾನಿಲ್ಲಯ್ಯಾ -2

1. ಪಾಪದ ಮರಣದಲ್ಲಿ ಇದ್ದಂತ ನನ್ನ
ಪ್ರೀತಿಮಾಡಿ ಪ್ರಾಣಕೊಟ್ಟು ಬದುಕಿಸಿದೆ ದೇವಾ ||2
ನಿನ್ನ ಕೃಪೆ ಶಾಶ್ವತ ಎಂದೆಂದೂ ದೇವಾ -2
ನಿನ್ನ ಪ್ರೀತಿಯಿಂದ ನಾನು ಜೀವಿಸುವೇ ದೇವಾ -2

2. ನನ್ನಯ ಜೀವಿತವೆಲ್ಲವನ್ನು ತಿಳಿದಿರುವೆ ನೀನು
ನನ್ನಯ ಕುರಿತು ಹಿತವಾಗಿ ಚಿಂತಿಸುವೆ ನೀನು ||2
ನಿನ್ನಯ ಕರದಿ ಹಿಡಿದು ನನ್ನ ನಡೆಸಿರುವೆ ದೇವಾ -2
ನನ್ನ ಸಹಾಯ ನನ್ನ ಬಂಡೆ ನೀನೇ ಯೇಸಯ್ಯ -2

3. ಕಷ್ಟಗಳಲ್ಲಿ ದುಃಖಗಳಲ್ಲಿ ಜೊತೆಯಾಗಿರುವವನು
ರೋಗದಲ್ಲಿ ಸಂಕಟದಲ್ಲಿ ಬಲವ ಕೊಡುವವನು ||2
ಕೊರತೆಗಳನ್ನು ನೀಗಿಸುವವನು ನೀನೇ ಯೇಸಯ್ಯಾ -2
ಸೋಲುಗಳಲ್ಲಿ ಜಯವನ್ನು ಕೊಡುವ ದೇವಾ ನೀನಯ್ಯಾ -2`,
    englishLyrics: `Ninnanta devaru yaaru illaa
Ninna haage preetisuvavaru obbaru illaa ||2
Yesayyaa Yesayyaa neenillade naanillayyaa -2

1. Paapada maranadalli iddanta nanna
Preetimaadi praanakottu badukiside devaa ||2
Ninna krupe shaashwata endendoo devaa -2
Ninna preetiyinda naanu jeevisuve devaa -2

2. Nannaya jeevitavellavannu tilidiruve neenu
Nannaya kuritu hitavaagi chintisuve neenu ||2
Ninnaya karadi hididu nanna nadesiruve devaa -2
Nanna sahaaya nanna bande neene Yesayya -2

3. Kashtagalalli dukhagalalli joteyaagiruvavanu
Rogadalli sankatadalli balava koduvavanu ||2
Korategalannu neegisuvavanu neene Yesayyaa -2
Solugalalli jayavannu koduva devaa neenayyaa -2`,
    lyricsText: `ನಿನ್ನಂತ ದೇವರು ಯಾರು ಇಲ್ಲಾ
ನಿನ್ನ ಹಾಗೆ ಪ್ರೀತಿಸುವವರು ಒಬ್ಬರು ಇಲ್ಲಾ ||2`
  },
  {
    id: 'song-aaraadhane-immaanuvela',
    songNumber: '',
    title: 'Aaraadhane Immaanuvela',
    kannadaTitle: 'ಆರಾಧನೆ ಇಮ್ಮಾನುವೇಲ',
    type: 'Worship',
    tempo: 72,
    styleNumber: '46',
    chords: 'Em',
    originalKey: 'Em',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `  Em                  D
1. ಆರಾಧನೆ ಇಮ್ಮಾನುವೇಲ
C       D       Em
ಆರಾಧನೆ ಇಮ್ಮಾನುವೇಲ
    C                D
ನಮ್ಮ ಜೊತೆಯಲ್ಲಿ ಇರುವವನೆ
Am           Bm       Em
ನಮ್ಮ ಮಧ್ಯದಲ್ಲಿ ವಾಸಿಸುವವನೆ ||2

  Em        D
ನೀ ಪರಿಶುದ್ಧ ನೀ ಪರಿಶುದ್ಧ
C       Bm  Em
ಇಮ್ಮಾನುವೇಲನೇ ||2

  Em                    D
2. ಎಲ್-ಒಲಾಮ್ ದೇವನೆ ಆರಾಧನೆ
C         D    Em
ನಿರಂತರ ದೇವನೆ ಆರಾಧನೆ
Em          D
ನಿತ್ಯದೇವನು ನೀನೇ
    Am      Bm     Em
ಮಹಾ ಪರಿಶುದ್ಧರಾಜಾ ನೀನೇ

  Em        D
ನೀ ಪರಿಶುದ್ಧ ನೀ ಪರಿಶುದ್ಧ
C       Bm   Em
ಎಲ್-ಒಲಾಮ್ ದೇವನೇ ||2

  Em                    D
3. ಎಲ್-ಶಡಾಯ್ ದೇವನೆ ಆರಾಧನೆ
C         D    Em
ಸರ್ವಶಕ್ತನೆ ಆರಾಧನೆ
Em            D
ನೀ ಸರ್ವಸೃಷ್ಟಿ ಕರ್ತನೇ
    Am        Bm     Em
ಸರ್ವ ಲೋಕವನ್ನು ಆಳುವವನೆ

  Em        D
ನೀ ಪರಿಶುದ್ಧ ನೀ ಪರಿಶುದ್ಧ
C       Bm   Em
ಎಲ್ ಶಡಾಯ್ ದೇವನೇ ||2`,
    englishLyrics: `  Em                  D
1. Aaraadhane Immaanuvela
C       D       Em
Aaraadhane Immaanuvela
    C                D
Namma joteyalli iruvavane
Am           Bm       Em
Namma madhyadalli vaasisuvavane ||2

  Em        D
Nee parishuddha nee parishuddha
C       Bm  Em
Immaanuvelane ||2

  Em                    D
2. El-Olam devane aaraadhane
C         D    Em
Nirantara devane aaraadhane
Em          D
Nityadevanu neene
    Am      Bm     Em
Mahaa parishuddharaajaa neene

  Em        D
Nee parishuddha nee parishuddha
C       Bm   Em
El-Olam devane ||2

  Em                    D
3. El-Shaddai devane aaraadhane
C         D    Em
Sarvashaktane aaraadhane
Em            D
Nee sarvasrushti kartane
    Am        Bm     Em
Sarva lokavannu aaluvavane

  Em        D
Nee parishuddha nee parishuddha
C       Bm   Em
El-Shaddai devane ||2`,
    lyricsText: `  Em                  D
1. ಆರಾಧನೆ ಇಮ್ಮಾನುವೇಲ
C       D       Em
ಆರಾಧನೆ ಇಮ್ಮಾನುವೇಲ`
  },
  {
    id: 'song-appa-appa-yesappa-neene',
    songNumber: '',
    title: 'Appa Appa Yesappa Neene',
    kannadaTitle: 'ಅಪ್ಪಾ ಅಪ್ಪಾ ಯೇಸಪ್ಪ',
    type: 'Worship',
    tempo: 68,
    styleNumber: '42',
    chords: 'C',
    originalKey: 'C',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `C
ಅಪ್ಪಾ ಅಪ್ಪಾ ಯೇಸಪ್ಪ
             G
ನೀನೇ ನನ್ನ ಸರ್ವಸ್ವ
    G
ನಾನು ನಿನ್ನನ್ನು ಬಿಟ್ಟು
    F        C
ಏನೂ ಮಾಡಲಾರೆನು

  C
1. ನನ್ನ ನಡೆಯಿಂದಾಗಲಿ
   Em
ನನ್ನ ನುಡಿಯಿಂದಾಗಲಿ
    Am          A          Dm
ನಿನ್ನ ನಾಮವೊಂದೇ ಮಹಿಮೆ ಹೊಂದಲಿ||
   F
ನನ್ನ ಸರ್ವಾಂಗಗಳು
    G        C
ನಿನ್ನ ಸ್ತುತಿ ಮಾಡಲಿ

  C              Em
2. ಸರ್ವ ಸೃಷ್ಟಿಗೆ ನೀನು ಯಜಮಾನನು
Am           A      Dm
ಸರ್ವ ಲೋಕವು ನಿನಗೆ ಅಡ್ಡ ಬೀಳಲಿ||
   F             G       C
ಸರ್ವ ಜನರು ನಿನ್ನಲ್ಲಿ ಬಂದು ಸೇರಲಿ

  C
3. ಯೇಸು ನಾನು ನಿಮ್ಮಲ್ಲಿ
   Em
ನಿಮ್ಮ ವಾಕ್ಯ ನನ್ನಲ್ಲಿ
    Am         A        Dm
ನಮ್ಮ ಪ್ರಾರ್ಥನೆಯಲಿ ನನಗೆ ಜಯ ಸಿಗಲಿ||
   F
ನಾನು ನಿಮ್ಮಲ್ಲಿ ಇದ್ದು
   G         C
ಬಹಳ ಫಲವ ಕೊಡುವೆನು`,
    englishLyrics: `C
Appa Appa Yesappa
             G
Neene nanna sarvaswa
    G
Naanu ninnannu bittu
    F        C
Enoo maadalaarenu

  C
1. Nanna nadeyindaagali
   Em
Nanna nudiyindaagali
    Am          A          Dm
Ninna naamavonde mahime hondali||
   F
Nanna sarvaangagalu
    G        C
Ninna stuti maadali

  C              Em
2. Sarva srushtige neenu yajamaananu
Am           A      Dm
Sarva lokavu ninage adda beelali||
   F             G       C
Sarva janaru ninnalli bandu serali

  C
3. Yesu naanu nimmalli
   Em
Nimma vaakya nannalli
    Am         A        Dm
Namma praarthaneyali nanage jaya sigali||
   F
Naanu nimmalli iddu
   G         C
Bahala phalava koduvenu`,
    lyricsText: `C
ಅಪ್ಪಾ ಅಪ್ಪಾ ಯೇಸಪ್ಪ
             G
ನೀನೇ ನನ್ನ ಸರ್ವಸ್ವ`
  },
  {
    id: 'song-abrahamaana-devare-ninage',
    songNumber: '',
    title: 'Abrahamaana Devare Ninage Aaraadhane',
    kannadaTitle: 'ಅಬ್ರಹಾಮನ ದೇವರೆ ನಿನಗೆ ಆರಾಧನೆ',
    type: 'Worship',
    tempo: 72,
    styleNumber: '46',
    chords: 'Fm',
    originalKey: 'Fm',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `Fm                        D# C# B7  Fm
ಅಬ್ರಹಾಮನ ದೇವರೆ ನಿನಗೆ ಆರಾಧನೆ
Fm                        D# C# B7  Fm
ಇಸಾಕನ ದೇವರೆ ನಿನಗೆ ಆರಾಧನೆ
Fm          A#m D#       Fm
ಯಾಕೋಬಿನ ದೇವರೆ ನಿನಗೆ -2
C# D#   Fm
ಆರಾಧನೆ -2
G#              D#
ತಂದೆ ಮಗನಿಗೆ ಪವಿತ್ರಾತ್ಮರಿಗೆ
C#        C    Fm
ನಾ ಮಾಡುವೆ ಆರಾಧನೆ
C# D#   Fm
ಆರಾಧನೆ -2

  Fm                       D#
1. ನಾನು ಸುಖವಾಗಿ ಬಾಳಬೇಕೆಂದು
C#     D#        Fm
ನನ್ನನ್ನು ಸೃಷ್ಟಿ ಮಾಡಿದೆ
Fm                     D#
ನಾನು ನಿನ್ನ ಸ್ತುತಿಸಬೇಕೆಂದು
C#       D#    Fm
ಹೆಸರಿಡಿದು ನೀ ಕರೆದೆ ||2
Fm           A#m          Fm
ಕೃಪಾಪೂರ್ಣನೇ ಓ ಕೃಪಾಪೂರ್ಣನೇ -2
G#       D#
ಉಸಿರಿರುವ ದಿನವೆಲ್ಲಾ
C#     D#    Fm
ನಾ ಮಾಡುವೆ ಆರಾಧನೆ ||2

  Fm                       D#
2. ಹೃದಯದ ತುಂಬಾ ನಿನ್ನ ಜ್ಞಾಪಕಾ
C#     D#         Fm
ಅದನ್ನು ಬಿಟ್ಟರೆ ಬೇರೇನಿಲ್ಲಪ್ಪ
Fm                   D#
ಲೋಕವೆಲ್ಲ ಹುಡುಕಿ ನಾ ಬಂದೆ
C#       D#         Fm
ಎಲ್ಲೂ ಸಿಗಲಿಲ್ಲ ನಿನ್ನಂಥ ತಂದೆ ||||2
Fm           A#m          Fm
ಕರುಣಾಮಯನೇ ಓ ಕರುಣಾಮಯನೇ -2
G#       D#
ಬದುಕಿರುವ ದಿನವೆಲ್ಲಾ
C#     D#    Fm
ನಾ ಮಾಡುವೆ ಆರಾಧನೆ ||2`,
    englishLyrics: `Fm                        D# C# B7  Fm
Abrahamaana devare ninage aaraadhane
Fm                        D# C# B7  Fm
Isaakana devare ninage aaraadhane
Fm          A#m D#       Fm
Yaakobina devare ninage -2
C# D#   Fm
Aaraadhane -2
G#              D#
Tande maganige pavitraatmarige
C#        C    Fm
Naa maaduve aaraadhane
C# D#   Fm
Aaraadhane -2

  Fm                       D#
1. Naanu sukhavaagi baalabekendu
C#     D#        Fm
Nannannu srushti maadide
Fm                     D#
Naanu ninna stutisabekendu
C#       D#    Fm
Hesarididu nee karede ||2
Fm           A#m          Fm
Krupaapoornane o krupaapoornane -2
G#       D#
Usiriruva dinavellaa
C#     D#    Fm
Naa maaduve aaraadhane ||2

  Fm                       D#
2. Hrudayada tumbaa ninna jnaapakaa
C#     D#         Fm
Adannu bittare berenillappa
Fm                   D#
Lokavella huduki naa bande
C#       D#         Fm
Elloo sigalilla ninnantha tande ||||2
Fm           A#m          Fm
Karunaamayane o karunaamayane -2
G#       D#
Badukiruva dinavellaa
C#     D#    Fm
Naa maaduve aaraadhane ||2`,
    lyricsText: `Fm                        D# C# B7  Fm
ಅಬ್ರಹಾಮನ ದೇವರೆ ನಿನಗೆ ಆರಾಧನೆ
Fm                        D# C# B7  Fm
ಇಸಾಕನ ದೇವರೆ ನಿನಗೆ ಆರಾಧನೆ`
  },
  {
    id: 'song-aaraadhane-stuti-aaraadhane',
    songNumber: '',
    title: 'Aaraadhane Stuti Aaraadhane',
    kannadaTitle: 'ಆರಾಧನೆ ಸ್ತುತಿ ಆರಾಧನೆ',
    type: 'Worship',
    tempo: 74,
    styleNumber: '44',
    chords: 'Em',
    originalKey: 'Em',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `ಆರಾಧನೆ ಸ್ತುತಿ ಆರಾಧನೆ
ಆರಾಧನೆ ಸ್ತುತಿ ಆರಾಧನೆ
ಆರಾಧನೆ ಸ್ತುತಿ ಆರಾಧನೆ
ಆರಾಧನೆ ಸ್ತುತಿ ಆರಾಧನೆ

ನಿನ್ನಂತೆ ಯಾರು ಒಬ್ಬರು ಇಲ್ಲ ನೀನೇ ಅತಿ ಶ್ರೇಷ್ಠನು
ದೂತ ಸಮೂಹವು ನಿತ್ಯವೂ ಭಜಿಸುವ
ನೀನೆ ಪರಿಶುದ್ಧನು
ನೆನ್ನೆ ಇಂದು ಮಾರ್ಪಡದವ

1. ಅಬ್ರಹಾಮು ಐಸಾಕರು ಬಲಿ ಕೊಟ್ಟು ಆರಾಧನೆ
ಕಲ್ಲೆಸೆದು ಕೊಲ್ಲಲ್ಪಟ್ಟ ಸ್ತೆಪನನ ಆರಾಧನೆ

2. ಹತ್ತು ಸಾವಿರರಲ್ಲಿ ಅತಿ ಸುಂದರನೇ ನಿನಗೆ ಆರಾಧನೆ
ಇಹಪರ ಲೋಕದಲ್ಲೂ ಅತ್ಯುನ್ನತನೆ
ನಿನಗೆ ಸಮಾನನ್ ಯಾರು
ನೆನ್ನೆ ಇಂದು ಮಾರ್ಪಡದವ

3. ದಾನಿಯೇಲ ಸಿಂಹ ಗವಿಯಲ್ಲಿ ಮಾಡಿದ ಆರಾಧನೆ
ಬೀದಿಯಲ್ಲಿ ನಾಟ್ಯವಾಡಿದ ದಾವೀದನ ಆರಾಧನೆ`,
    englishLyrics: `Aaraadhane stuti aaraadhane
Aaraadhane stuti aaraadhane
Aaraadhane stuti aaraadhane
Aaraadhane stuti aaraadhane

Ninnante yaaru obbaru illa neene ati shreshthanu
Doota samoohavu nityavoo bhajisuva
Neene parishuddhanu
Nenne indu maarpadadava

1. Abrahamu Isaakaru bali kottu aaraadhane
Kallesedu kollalpatta Stepanana aaraadhane

2. Hattu saaviraralli ati sundarane ninage aaraadhane
Ihapara lokadalloo atyunnatane
Ninage samaanan yaaru
Nenne indu maarpadadava

3. Daaniyela simha gaviyalli maadida aaraadhane
Beediyalli naatyavaadida Daaveedana aaraadhane`,
    lyricsText: `ಆರಾಧನೆ ಸ್ತುತಿ ಆರಾಧನೆ
ನಿನ್ನಂತೆ ಯಾರು ಒಬ್ಬರು ಇಲ್ಲ ನೀನೇ ಅತಿ ಶ್ರೇಷ್ಠನು`
  },
  {
    id: 'song-ati-begane-neeguvudu',
    songNumber: '',
    title: 'Ati Begane Neeguvudu',
    kannadaTitle: 'ಅತಿ ಬೇಗನೆ ನೀಗುವುದು',
    type: 'Worship',
    tempo: 72,
    styleNumber: '42',
    chords: 'G',
    originalKey: 'G',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `G                 C
ಅತಿ ಬೇಗನೆ ನೀಗುವುದು
  D          G
ಈ ಅಲ್ಪ ಉಪದ್ರವವು
D
ಸೋತು ಹೋಗದಿರು
    D7           G
ಮನ ಸೋತು ಹೋಗದಿರು

  G               C
1. ಆಂತರ್ಯ ಮನುಷ್ಯನು ದಿನ ದಿನವು
D            D7    G
ನೂತನ ಗೊಳ್ಳುವ ವೇಳೆಯಿದು

  G               C
2. ಸರಿ ಸಾಟಿ ಇಲ್ಲದ ಮಹಿಮೆ
D            D7    G
ಇದರಿಂದ ನಮಗೆ ದೊರಕುವುದು

  G               C
3. ಕಾಣುವ ಲೋಕವ ಹುಡುಕಲಿಲ್ಲ
D            D7    G
ಕಾಣದ ಪರಲೋಕ ಬಯಸುವೆನು

  G              C
4. ಕ್ರಿಸ್ತನ ನಿಮಿತ್ತದ ನಿಂದೆಗಳು
D            D7    G
ಭಾಗ್ಯ ನಮಗೆ ಸೌಭಾಗ್ಯವೇ

  G              C
5. ಕರ್ತನ ಮಹಿಮೆಯ ಬರೋಣದಲ್ಲಿ
D            D7    G
ಹರ್ಷಿಸಿ ನಾವು ನಲಿಯುವೆವು`,
    englishLyrics: `G                 C
Ati begane neeguvudu
  D          G
Ee alpa upadravavu
D
Sotu hogadiru
    D7           G
Mana sotu hogadiru

  G               C
1. Aantarya manushyanu dina dinavu
D            D7    G
Nootana golluva veleyidu

  G               C
2. Sari saati illada mahime
D            D7    G
Idarinda namage dorakuvudu

  G               C
3. Kaanuva lokava hudukalilla
D            D7    G
Kaanada paraloka bayasuvenu

  G              C
4. Kristana nimittada nindegalu
D            D7    G
Bhaagya namage saubhaagyave

  G              C
5. Kartana mahimeya baronadalli
D            D7    G
Harshisi naavu naliyuvevu`,
    lyricsText: `G                 C
ಅತಿ ಬೇಗನೆ ನೀಗುವುದು
  D          G
ಈ ಅಲ್ಪ ಉಪದ್ರವವು`
  },
  {
    id: 'song-aaraadhaneyalli-bicchadantha',
    songNumber: '',
    title: 'Aaraadhaneyalli Bicchadantha Bandhanavilla',
    kannadaTitle: 'ಆರಾಧನೆಯಲ್ಲಿ ಬಿಚ್ಚದಂಥ ಬಂಧನವಿಲ್ಲ',
    type: 'Praise',
    tempo: 112,
    styleNumber: '80',
    chords: 'Cm',
    originalKey: 'Cm',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `Cm                      A#      Cm
ಆರಾಧನೆಯಲ್ಲಿ ಬಿಚ್ಚದಂಥ ಬಂಧನವಿಲ್ಲ
Cm                   A#      Cm
ಸ್ತುತಿಯಲ್ಲಿ ಬೀಳದಂಥ ಕೋಟೆಯಿಲ್ಲ
Cm                    A#       Cm
ಪ್ರಾರ್ಥನೆಯಲ್ಲಿ ಆಗದಂಥ ಕಾರ್ಯವಿಲ್ಲ
Cm                    D#   G   Cm
ನೀ ನಂಬಿದರೆ ನಡೆಯದ ಅದ್ಭುತವಿಲ್ಲ ||||2

Cm      F
ಬೇಡಿದರೆ ದೊರೆಯುವುದು
G7       A#
ಹುಡುಕಿದರೆ ಸಿಕ್ಕುವುದು
A#
ತಟ್ಟಿದರೆ ತೆರೆಯುವುದು
D#        Cm
ಮುಚ್ಚಲ್ಪಟ್ಟ ಬಾಗಿಲು ||||2

  Cm                     F          A#
1. ಅಬ್ರಹಾಮನು ದೇವರಲ್ಲಿ ನಂಬಿಕೆಯಿಟ್ಟಾಗ
                        Cm
ಪಾರಂಪರ್ಯ ಬಂಧನವೆಲ್ಲಾ ಮುರಿದೋಯಿತು ||2
Cm                        A#
ಇಸ್ರಾಯೇಲ್ ಮಕ್ಕಳು ಆರ್ಭಟಿಸಿ ಆರಾಧಿಸಿದಾಗ
            Cm
ಯೆರಿಕೋ ಕೋಟೆ ಮುರಿದುಬಿತ್ತು ||2

  Cm                  F         A#
2. ಹನ್ನ ಕಣ್ಣೀರಿಂದ ಪ್ರಾರ್ಥಿಸಲು
                      Cm
ಸಮುವೇಲ್ ಬಾಲಕನನ್ನು ಕೊಟ್ಟನು ದೇವ ||2
Cm                A#
ಎಲೀಷನ ಶಿಷ್ಯನ ಸಾಲಭಾರವ
            Cm
ಎಣ್ಣೆಯಿಂದ ತೀರಿಸಿದ ಯೆಹೋವ ದೇವಾ ||2`,
    englishLyrics: `Cm                      A#      Cm
Aaraadhaneyalli bicchadantha bandhanavilla
Cm                   A#      Cm
Stutiyalli beeladantha koteyilla
Cm                    A#       Cm
Praarthaneyalli aagadantha kaaryavilla
Cm                    D#   G   Cm
Nee nambidare nadeyada adbhutavilla ||||2

Cm      F
Bedidare doreyuvudu
G7       A#
Hudukidare sikkuvudu
A#
Tattidare tereyuvudu
D#        Cm
Muccalpatta baagilu ||||2

  Cm                     F          A#
1. Abrahamanu devaralli nambikeyittaaga
                        Cm
Paaramparya bandhanavellaa muridoyitu ||2
Cm                        A#
Israayel makkalu aarbhatisi aaraadhisidaaga
            Cm
Yeriko kote muridubittu ||2

  Cm                  F         A#
2. Hanna kanneerinda praarthisalu
                      Cm
Samuvel baalakanannu kottanu deva ||2
Cm                A#
Eleeshana shishyana saalabhaarava
            Cm
Enneyinda teerisida Yehova devaa ||2`,
    lyricsText: `Cm                      A#      Cm
ಆರಾಧನೆಯಲ್ಲಿ ಬಿಚ್ಚದಂಥ ಬಂಧನವಿಲ್ಲ
Cm                   A#      Cm
ಸ್ತುತಿಯಲ್ಲಿ ಬೀಳದಂಥ ಕೋಟೆಯಿಲ್ಲ`
  },
  {
    id: 'song-aaraadhanege-naayaka-neene',
    songNumber: '',
    title: 'Aaraadhanege Naayaka Neene',
    kannadaTitle: 'ಆರಾಧನೆಗೆ ನಾಯಕ ನೀನೇ',
    type: 'Worship',
    tempo: 70,
    styleNumber: '46',
    chords: 'Dm',
    originalKey: 'Dm',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `Dm                C
ಆರಾಧನೆಗೆ ನಾಯಕ ನೀನೇ
Am                 Dm
ಆರಾಧನೆಗೆ ಯೋಗ್ಯನು ನೀನೇ
Dm                 C
ಆರಾಧನೆಗೆ ಯಜಮಾನ ನೀನೇ
Am                 Dm
ಆರಾಧನೆಗೆ ಅರಸನು ನೀನೇ
F               C
ಜೀವಿಸುವ ಕಾಲವೆಲ್ಲಾ
Gm              Dm
ನಿನ್ನನ್ನೇ ಆರಾಧಿಸುವೆ

  A#    C     Dm
1. ಪರಿಶುದ್ಧ ದೇವರು ನೀನೇ
A#    C     Dm
ಪರಿಶುದ್ಧ ಆರಾಧನೇ
A#     C      Dm
ಪರಲೋಕದ ತಂದೆ ನೀನೇ
A#    C     Dm
ಮಹಿಮೆಯ ಆರಾಧನೇ
Gm          C
ಮೊಣಕಾಲೂರಿ ಕೈಗಳನೆತ್ತಿ
Gm              A7
ನಿನ್ನನ್ನೇ ಆರಾಧಿಸುವೇ
[2nd time: F C Dm]

  A#     C       Dm
2. ಭಕ್ತರ ಸ್ತೋತ್ರಕ್ಕೆ ಯೋಗ್ಯನೆ
A#    C     Dm
ಆರಾಧನೇ ಆರಾಧನೇ
A#     C        Dm
ದೂತರು ಆರಾಧಿಸುವ ಕರ್ತನೇ
A#    C     Dm
ಆರಾಧನೇ ಆರಾಧನೇ
Gm              C
ಧ್ವಜ ಪ್ರಾಯನೆ ನೀನು ನನ್ನ ಇನಿಯನೆ
Gm              A7
ನಿನ್ನನ್ನೇ ಆರಾಧಿಸುವೇ
[2nd time: F C Dm]

  A#      C       Dm
3. ನನಗಾಗಿ ಬಲಿಯಾದ ಯೇಸುವೇ
A#     C      Dm
ದಿನವೆಲ್ಲಾ ಆರಾಧಿಸುವೇ
A#     C       Dm
ಬೇಗನೆ ಬರಲಿರುವ ಯೇಸುವೇ
A#     C      Dm
ಹರುಷದಿ ಆರಾಧಿಸುವೇ
Gm              C
ಅಭಿಷೇಕದಾತ್ಮನೇ ಆತ್ಮಪ್ರಿಯನೆ
Gm              A7
ನಿನ್ನನ್ನೇ ಆರಾಧಿಸುವೇ
[2nd time: F C Dm]`,
    englishLyrics: `Dm                C
Aaraadhanege naayaka neene
Am                 Dm
Aaraadhanege yogyanu neene
Dm                 C
Aaraadhanege yajamaana neene
Am                 Dm
Aaraadhanege arasanu neene
F               C
Jeevisuva kaalavellaa
Gm              Dm
Ninnanne aaraadhisuve

  A#    C     Dm
1. Parishuddha devaru neene
A#    C     Dm
Parishuddha aaraadhane
A#     C      Dm
Paralokada tande neene
A#    C     Dm
Mahimeya aaraadhane
Gm          C
Monakaaloori kaigalanetti
Gm              A7
Ninnanne aaraadhisuve
[2nd time: F C Dm]

  A#     C       Dm
2. Bhaktara stotrakke yogyane
A#    C     Dm
Aaraadhane aaraadhane
A#     C        Dm
Dootaru aaraadhisuva kartane
A#    C     Dm
Aaraadhane aaraadhane
Gm              C
Dhwaja praayane neenu nanna iniyane
Gm              A7
Ninnanne aaraadhisuve
[2nd time: F C Dm]

  A#      C       Dm
3. Nanagaagi baliyaada Yesuve
A#     C      Dm
Dinavellaa aaraadhisuve
A#     C       Dm
Begane baraliruva Yesuve
A#     C      Dm
Harushadi aaraadhisuve
Gm              C
Abhishekadaatmane aatmapriyane
Gm              A7
Ninnanne aaraadhisuve
[2nd time: F C Dm]`,
    lyricsText: `Dm                C
ಆರಾಧನೆಗೆ ನಾಯಕ ನೀನೇ
Am                 Dm
ಆರಾಧನೆಗೆ ಯೋಗ್ಯನು ನೀನೇ`
  },
  {
    id: 'song-golgotha-guddadalli',
    songNumber: '',
    title: 'Golgotha Guddadalli Saaguttiruva',
    kannadaTitle: 'ಗೊಲ್ಗೊತ್ತಾ ಗುಡ್ಡದಲ್ಲಿ',
    type: 'Worship',
    tempo: 66,
    styleNumber: '42',
    chords: 'Em',
    originalKey: 'Em',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `ಗೊಲ್ಗೊತ್ತಾ ಗುಡ್ಡದಲ್ಲಿ
ಸಾಗುತ್ತಿರುವ ಇವರ್ಯಾರು -2
ಭಾರವಾದ ಶಿಲುಭೆಹೊತ್ತು
ಕಲ್ಲು ಮುಳ್ಳಲಿ ಸಾಗುತ್ತಾರೆ -2

ಬೆಂದು ನೊಂದಾ ಧ್ವನಿಯಿದು
ನನಗಾಗಿ ಅಳಬೇಡೆಂದು -2
ನಿಮ್ಮಗೋಸ್ಕರ ಮಕ್ಕಳಿಗೋಸ್ಕರ
ಅಳಿರೆಂದ ಈತನು
ಘೋರ ಬಿಸಿಲಿನಲ್ಲಿ
ಕ್ರೂರಜನರ ಮಧ್ಯೆ -2
ರಕ್ತ ಸುರಿಸುತ್ತಾ ಸಾಗುತ್ತಾರೆ

ಕಷ್ಟ ಹಿಂಸೆಯ ಮಧ್ಯದಲ್ಲಿ
ತನ್ನ ತಾಯಿಯ ನೋಡುತ್ತಾರೆ -2
ನನ್ನ ದೇವರೆ ನನ್ನ ದೇವರೆ
ಯಾಕೆ ನನ್ನನು ಕೈಬಿಟ್ಟಿದಿ
ಎಂದು ಶಿಲುಭೆಮೇಲೆ ಕೂಗುತ್ತಿರುವನಾತ -2
ನಮಗಾಗಿ ಪ್ರಾಣ ಕೊಡ್ತಾರೆ

ಎಂತ ಪ್ರೀತಿಯ ತ್ಯಾಗವಾ
ಗೊಲ್ಗೊತ್ತದೊಳು ನನ್ನೇಸುವು -2
ಪ್ರೀತಿಯಿಂದಲ್ಲೇ ಸಹಿಸಿದ
ನಮ್ಮ ಪಾಪದ ಹೊರೆಯನ್ನು
ನನ್ನ ಮುದ್ದು ಮಗನೆ, ನನ್ನ ಮುದ್ದು ಮಗಳೆ -2
ಈ ತ್ಯಾಗವ ನಿಮಗಾಗಿಯೇ`,
    englishLyrics: `Golgotha guddadalli
Saaguttiruva ivaryaaru -2
Bhaaravaada shilubhehottu
Kallu mullali saaguttaare -2

Bendu nondaa dhwaniyidu
Nanagaagi alabedendu -2
Nimmagoskara makkaligoskara
Alirenda eethanu
Ghora bisilinalli
Kroorajanara madhye -2
Rakta surisuttaa saaguttaare

Kashta himseya madhyadalli
Tanna taayiya noduttaare -2
Nanna devare nanna devare
Yaake nannanu kaibittidi
Endu shilubhemele kooguttiruvanaata -2
Namagaagi praana kodtaare

Enta preetiya tyaagavaa
Golgothadolu nannesuvu -2
Preetiyindalle sahisida
Namma paapada horeyannu
Nanna muddu magane, nanna muddu magale -2
Ee tyaagava nimagaagiye`,
    lyricsText: `ಗೊಲ್ಗೊತ್ತಾ ಗುಡ್ಡದಲ್ಲಿ
ಸಾಗುತ್ತಿರುವ ಇವರ್ಯಾರು -2`
  },
  {
    id: 'song-entha-olle-devaru-yesayya',
    songNumber: '',
    title: 'Entha Olle Devaru Yesayya',
    kannadaTitle: 'ಎಂಥ ಒಳ್ಳೆ ದೇವರು ಯೇಸಯ್ಯಾ',
    type: 'Worship',
    tempo: 72,
    styleNumber: '46',
    chords: 'Cm',
    originalKey: 'Cm',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `Cm
ಎಂಥ ಒಳ್ಳೆ ದೇವರು ಯೇಸಯ್ಯಾ
                    Fm
ಎಂಥ ಒಳ್ಳೆ ದೇವರು ಯೇಸಯ್ಯಾ
Fm                 D#
ಚಿಂತೆ ಎಲ್ಲಾ ತೀರಿತಯಾ ನಿನ್ನ ಸೇರಲು
Gm                  Cm
ಎಂಥ ಒಳ್ಳೆ ದೇವರು ಯೇಸಯ್ಯಾ - ನನ್ನ ||2

Cm
ಘೋರ ಪಾಪಿಯಾದ ನಾನು
                Fm
ನಿನ್ನಿಂದ ದೂರ ಹೋದಾಗ ||2
Fm           D#
ನಿನ್ನ ಪ್ರೇಮದಿ ನನ್ನ ಅಪ್ಪಿಕೊಂಡು
A#        Gm       Cm
ಕ್ಷಮಿಸಿದಂತ ನನ್ನ ಯೇಸಯ್ಯಾ ||2

Cm
ನನಗಿದ್ದ ನನ್ನವರೆಲ್ಲರೂ
                Fm
ನನ್ನ ಬಿಟ್ಟು ದೂರಹೋದರೂ ||2
Fm                D#
ಎಷ್ಟೆಷ್ಟು ಕಷ್ಟಗಳಿಗೆ ಗುರಿಮಾಡಿದರೂ
A#       Gm      Cm
ನನ್ನ ಬಿಡಲೇ ಇಲ್ಲಾ ಯೇಸಯ್ಯಾ ||2

Cm
ನೀನು ಇಲ್ಲದೆ ನಾನೂ
                Fm
ಈ ಲೋಕದಲ್ಲಿ ಬದುಕಲಾರೆನೂ ||2
Fm            D#
ನನ್ನ ದೇವ ಎಂದಾದರೂ ಬಿಟ್ಟಿರುವೆಯ್ಯಾ
A#       Gm      Cm
ನನ್ನ ಬಿಡಲೇ ಇಲ್ಲಾ ಯೇಸಯ್ಯಾ ||2`,
    englishLyrics: `Cm
Entha olle devaru Yesayyaa
                    Fm
Entha olle devaru Yesayyaa
Fm                 D#
Chinte ellaa teeritayaa ninna seralu
Gm                  Cm
Entha olle devaru Yesayyaa - nanna ||2

Cm
Ghora paapiyaada naanu
                Fm
Ninninda doora hodaaga ||2
Fm           D#
Ninna premadi nanna appikondu
A#        Gm       Cm
Kshamisidanta nanna Yesayyaa ||2

Cm
Nanagidda nannavarellaroo
                Fm
Nanna bittu doorahodaroo ||2
Fm                D#
Eshteshtu kashtagalige gurimaadidaroo
A#       Gm      Cm
Nanna bidale illaa Yesayyaa ||2

Cm
Neenu illade naanoo
                Fm
Ee lokadalli badukalaarenoo ||2
Fm            D#
Nanna deva endaadaru bittiruveyaa
A#       Gm      Cm
Nanna bidale illaa Yesayyaa ||2`,
    lyricsText: `Cm
ಎಂಥ ಒಳ್ಳೆ ದೇವರು ಯೇಸಯ್ಯಾ
                    Fm
ಎಂಥ ಒಳ್ಳೆ ದೇವರು ಯೇಸಯ್ಯಾ`
  },
  {
    id: 'song-ene-aadaru-naa-hege-iddaru',
    songNumber: '',
    title: 'Ene Aadaru Naa Hege Iddaru',
    kannadaTitle: 'ಏನೇ ಆದರೂ ನಾ ಹೇಗೆ ಇದ್ದರೂ',
    type: 'Worship',
    tempo: 72,
    styleNumber: '44',
    chords: 'Em',
    originalKey: 'Em',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `Em               C
ಏನೇ ಆದರೂ ನಾ ಹೇಗೆ ಇದ್ದರೂ
    Am      D     Bm          Em
ನಿನ್ ಪ್ರೀತಿ ನನ್ನಲ್ಲಿ ಬದಲಾಗದು ಯೇಸಪ್ಪ
Em                C
ಯಾರೇ ಇದ್ದರೂ ಇಡೀ ಊರೇ ತೊರೆದರೂ
    Am        D     Bm        Em
ನಿನ್ ಕೃಪೆಯು ನನ್ನನ್ನು ಕೈಬಿಡದು ಯೇಸಪ್ಪ ||2

   C          D
ನನ್ನ ಬಿಟ್ಟು ಕೊಡದ ದೇವ
   C          D
ಪ್ರತಿಕ್ಷಣವೂ ಜೊತೆಯಲ್ಲಿರುವೆ
  Bm            Em
ನಿನ್ನದೆಲ್ಲ ನನ್ನದೇ, ನನ್ನದೇ ಯೇಸುವೇ
   C          D
ನನ್ನ ತಳ್ಳಿ ಬಿಡದ ದೇವಾ
   C          D
ನಿನ್ನ ಬಿಟ್ಟು ಬಾಳೆನಯ್ಯ
  Bm                Em
ನನ್ನದೆಲ್ಲಾ ನಿನ್ನದೇ ನಿನ್ನದೇ ಯೇಸುವೇ ||2

  Em                            Am
1. ಹರಿದ ಬಟ್ಟೆಯೊಳಗೂ ಹರಿಯದಂತ ಮಹಿಮೆಯನ್ನಿಡುವೆ
D          G
ಎಸೆದ ಜಾಗದಲ್ಲೇ ಜನಾಂಗವನ್ನೆಬ್ಬಿಸುವೆ ||2
C             D   Bm        C
ಊಹೆಗೂ ನಿಲುಕದಂತ ಪ್ರೀತಿಯ ನನಗೆ ಕೊಟ್ಟು
   Am       G               Em
ನಿನ್ ಕೃಪೆಯ ಧಾರೆಯೆರೆದು ನನ್ನ ಹೃದಯದಿ ವಾಸಿಸುವೆ ||2

  Em                           Am
2. ಕಷ್ಟ ಕಾಲದಲ್ಲೂ ನೀ ನನ್ನನ್ನು ಕೈಬಿಡಲಿಲ್ಲ
D         G
ಮರಣದ ಹಾದಿಯಲ್ಲೂ ನೀ ನನ್ನನ್ನು ಮರೆಯಲಿಲ್ಲ ||2
C            D   Bm        C
ನನ್ ಕೊರತೆಯೆಲ್ಲ ನೀಗಿಸಿ ದಿನದಿನವೂ ಪೋಷಿಸಿರುವೆ
   Am       D       G         Em
ನಿನ್ ಪ್ರೀತಿ ಕರುಣೆಯಿಂದಲೇ ನಾ ಜೀವಂತವಾಗಿರುವೆ ||2

  Em                           Am
3. ನನ್ನ ನಂಬಿಕೆಯನ್ನು ನೀ ವ್ಯರ್ಥಗೊಳಿಸೋದಿಲ್ಲ
D         G
ನನ್ನ ಜೀವನ ಹೀಗೇ ಇದ್ದಂತೆ ಇರೋದೇ ಇಲ್ಲ ||2
C             D   Bm        C
ನಾ ಸುರಿಸಿದ ಪ್ರತಿ ಕಣ್ಣೀರ ನಿಜ ಕಾರಣ ಅರಿತವನೇ
   Am       D          Bm         Em
ನೀ ಹೇಗೂ ಮಾರ್ಗ ಮಾಡುವೆ ಎಂದು ನಿನ್ನನ್ನೇ ನಂಬಿರುವೆ ||2`,
    englishLyrics: `Em               C
Ene aadaru naa hege iddaru
    Am      D     Bm          Em
Nin preeti nannalli badalaagadu Yesappa
Em                C
Yaare iddaru idee oore toredaru
    Am        D     Bm        Em
Nin krupeyu nannannu kaibidadu Yesappa ||2

   C          D
Nanna bittu kodada deva
   C          D
Pratikshanavoo joteyalliruve
  Bm            Em
Ninnadella nannade, nannade Yesuve
   C          D
Nanna talli bidada devaa
   C          D
Ninna bittu baalenayya
  Bm                Em
Nannadellaa ninnade ninnade Yesuve ||2

  Em                            Am
1. Harida batteyolagoo hariyadanta mahimeyanniduve
D          G
Eseda jaagadalle janaangavannebbisuve ||2
C             D   Bm        C
Oohegoo nilukadanta preetiya nanage kottu
   Am       G               Em
Nin krupeya dhaareyeredu nanna hrudayadi vaasisuve ||2

  Em                           Am
2. Kashta kaaladalloo nee nannannu kaibidalilla
D         G
Maranada haadiyalloo nee nannannu mareyalilla ||2
C            D   Bm        C
Nan korateyella neegisi dinadinavoo poshisiruve
   Am       D       G         Em
Nin preeti karuneyindale naa jeevantavaagiruve ||2

  Em                           Am
3. Nanna nambikeyannu nee vyarthagolisodilla
D         G
Nanna jeevana heege iddante irode illa ||2
C             D   Bm        C
Naa surisida prati kanneera nija kaarana aritavane
   Am       D          Bm         Em
Nee hegoo maarga maaduve endu ninnanne nambiruve ||2`,
    lyricsText: `Em               C
ಏನೇ ಆದರೂ ನಾ ಹೇಗೆ ಇದ್ದರೂ
    Am      D     Bm          Em
ನಿನ್ ಪ್ರೀತಿ ನನ್ನಲ್ಲಿ ಬದಲಾಗದು ಯೇಸಪ್ಪ`
  },
  {
    id: 'song-ella-mahimegoo-ghanategoo',
    songNumber: '',
    title: 'Ella Mahimegoo Ghanategoo Yogyanu Neene',
    kannadaTitle: 'ಎಲ್ಲಾ ಮಹಿಮೆಗೂ ಘನತೆಗೂ ಯೋಗ್ಯನು ನೀನೇ',
    type: 'Worship',
    tempo: 70,
    styleNumber: '46',
    chords: 'Cm',
    originalKey: 'Cm',
    category: 'kannada',
    lyricsImage: null,
    createdAt: new Date().toISOString(),
    kannadaLyrics: `Cm             G#        A#
ಎಲ್ಲಾ ಮಹಿಮೆಗೂ ಘನತೆಗೂ ಯೋಗ್ಯನು ನೀನೇ
    G#        A#       Cm
ನಿನ್ನ ಮನ ತುಂಬಿ ಆರಾಧಿಸುವೆನು
    G#            A#
ಎಲ್ಲಾ ಸ್ತೋತ್ರಕ್ಕೂ ಗೌರವಕ್ಕೂ ಪಾತ್ರನು ನೀನೇ
    G#   A#        Cm
ನಿನ್ನ ಮೇಲೆತ್ತಿ ಆರಾಧಿಸುವೆನು -2

Cm                A#
ಆರಾಧಿಸುವೆನು ನಿನ್ನ ಯೇಸುವೇ
G#   A#    Cm
ಆರಾಧಿಸುವೆನು ನಿನ್ನ -2

  Cm                     G#
1. ಆ ಘೋರ ಶಿಲುಭೆಯಲ್ಲಿ ನನಗಾಗಿ ಜಡಿಯಲ್ಪಟ್ಟೆ
A#              Cm
ನನಗಾಗಿ ಜಜ್ಜಲ್ಪಟ್ಟು ನಿನ್ ಪ್ರಾಣ ನೀಡಿದೆ
D#                 G#
ಎಷ್ಟೊಂದು ಮಮತೆಯನ್ನು ನನ್ನ ಮೇಲೆ ತೋರಿದೆ
A#                  Cm
ದಿನವೆಲ್ಲಾ ನಿನ್ನಯ ಪ್ರೀತಿಯ ಹೊಗಳುವೆ -2

  Cm                     G#
2. ಯೆಹೋವಾ ಯೀರೇಯಾಗಿ ಅಗತ್ಯವ ತೀರಿಸಿದೆ
A#              Cm
ಯೆಹೋವಾ ನಿಸ್ಸಿಯಾಗಿ ಜಯವನ್ನು ನೀಡಿದೆ -2
D#                 G#
ಯೆಹೋವಾ ಶಮ್ಮಾನೀನೇ ಜೊತೆಯಲ್ಲಿ ನಡೆಯುವೆ
A#                  Cm
ಯೆಹೋವಾ ರಾಫಾ, ನೀನೇ ಆರೋಗ್ಯದಾಯಕನೇ -2`,
    englishLyrics: `Cm             G#        A#
Ellaa mahimegoo ghanategoo yogyanu neene
    G#        A#       Cm
Ninna mana tumbi aaraadhisuvenu
    G#            A#
Ellaa stotrakkoo gauravakkoo paatranu neene
    G#   A#        Cm
Ninna meletti aaraadhisuvenu -2

Cm                A#
Aaraadhisuvenu ninna Yesuve
G#   A#    Cm
Aaraadhisuvenu ninna -2

  Cm                     G#
1. Aa ghora shilubheyalli nanagaagi jadiyalpatte
A#              Cm
Nanagaagi jajjalpattu nin praana needide
D#                 G#
Eshtondu mamateyannu nanna mele toride
A#                  Cm
Dinavellaa ninnaya preetiya hogaluve -2

  Cm                     G#
2. Yehova Yeereyaagi agatyava teeriside
A#              Cm
Yehova Nissiyaagi jayavannu needide -2
D#                 G#
Yehova Shammaaneene joteyalli nadeyuve
A#                  Cm
Yehova Raaphaa, neene aarogyadaayakane -2`,
    lyricsText: `Cm             G#        A#
ಎಲ್ಲಾ ಮಹಿಮೆಗೂ ಘನತೆಗೂ ಯೋಗ್ಯನು ನೀನೇ
    G#        A#       Cm
ನಿನ್ನ ಮನ ತುಂಬಿ ಆರಾಧಿಸುವೆನು`
  }
];

const existing = JSON.parse(fs.readFileSync(songsFilePath, 'utf8'));
const existingIds = new Set(existing.map(s => s.id));

// Add stanza 4 to #306 Halleluya Sthuthi Maadiri if missing
const halleluya = existing.find(s => s.id === 'song-halleluya-sthuthi-maadiri');
if (halleluya && !halleluya.kannadaLyrics.includes('ತೀರಲು ಭೂಯಾತ್ರೆ')) {
  halleluya.kannadaLyrics += `

Em                   C
4. ತೀರಲು ಭೂಯಾತ್ರೆ ನಿನ್ನ ಬಳಿ ನಾ ಬರುವೆನು
D                    C          Em
ನಿತ್ಯ ಬಿಡಾರದಿ ನಿನ್ನಯ ಸ್ತುತಿಸುತ ನಿತ್ಯವೂ ವಾಸಿಸುವೆ ||2
Em      D        C        Em
ಹಾ ಹಲ್ಲೇಲೂಯಾ ಹಲ್ಲೇಲೂಯಾ ಹಲ್ಲೇಲೂಯಾ -2`;
  if (halleluya.englishLyrics && !halleluya.englishLyrics.includes('Teeralu bhooyaatre')) {
    halleluya.englishLyrics += `

Em                   C
4. Teeralu bhooyaatre ninna bali naa baruvenu
D                    C          Em
Nitya bidaaradi ninnaya stutisuta nityavoo vaasisuve ||2
Em      D        C        Em
Haa halleluya halleluya halleluya -2`;
  }
  console.log('Updated song-halleluya-sthuthi-maadiri with Stanza 4.');
}

const toAdd = songDSongs.filter(s => !existingIds.has(s.id));
const combined = [...existing, ...toAdd];
fs.writeFileSync(songsFilePath, JSON.stringify(combined, null, 2), 'utf8');
console.log(`Added ${toAdd.length} new songs from song-d. Total songs in library: ${combined.length}`);
