const fs = require('fs');
const path = require('path');

const songData = {
  id: "song-nan-santoshakke-6818",
  songNumber: "6818",
  title: "Nan Santoshakke Karana",
  kannadaTitle: "ನನ್ ಸಂತೋಷಕ್ಕೆ ಕಾರಣ ನೀವೇ ಯೇಸಯ್ಯ",
  type: "Worship",
  tempo: 108,
  styleNumber: "75",
  chords: "Gm",
  originalKey: "Gm",
  category: "kannada",
  lyricsImage: null,
  kannadaLyrics: `Gm                Cm
ನನ್ ಸಂತೋಷಕ್ಕೆ ಕಾರಣ ನೀವೇ ಯೇಸಯ್ಯ
F                Gm
ನೀವೇ ಯೇಸಯ್ಯ ನನ್ನ ಆಧಾರ ನೀನೇ
Gm                Cm
ನನ್ ಸಮೃದ್ಧಿಗೆ ಕಾರಣ ನೀವೇ ಯೇಸಯ್ಯ
F                Gm
ನೀವೇ ಯೇಸಯ್ಯ ನನ್ ಐಶ್ವರ್ಯ ನೀನೇ

Gm                     Dm
ನಿನ್ ರಕ್ತಕೋಟೆಯಲ್ಲಿ ನನ್ನ ಮರೆಮಾಡಿದೆ
F              Cm
ಮರೆಮಾಡಿದೆ ದೇವಾ ಕಾಪಾಡಿದೆ
Gm                    Dm
ನಿನ್ ಶಿಲುಬೆಯ ನೆರಳಲ್ಲಿ ಮರೆಮಾಡಿದೆ
F              Cm
ಮರೆಮಾಡಿದೆ ದೇವಾ ಕಾಪಾಡಿದೆ

Gm           Dm
ಸ್ತೋತ್ರ ಸ್ತೋತ್ರ ಯೇಸಯ್ಯ
F            Gm
ಸ್ತೋತ್ರ ಸ್ತೋತ್ರ ಯೇಸಯ್ಯ

Gm
1. ಗಾಯ ಪಟ್ಟು ನಿಂತಾಗ
D#
ಕಣ್ಣೀರಲ್ಲೀ ಇರುವಾಗ
F               C
ನನ್ನನ್ನು ಹುಡುಕಿ ಬಂದೆ || 2

Gm          Cm
ಬೇಟೆಗಾರನ ಬಲೆಯಿಂದಲು
Gm       Cm
ಮರಣಕರ ವ್ಯಾಧಿಯಿಂದಲೂ || 2
Gm          Cm
ತಪ್ಪಿಸಿದವನು ನೀವೇ ಯೇಸಯ್ಯ
Gm / G       Cm
ಕಾಪಾಡಿದವನು ನೀವೇ ಯೇಸಯ್ಯ || 2

Gm
2. ಸಾವಿರಾರು ತಲೆಯವರೆಗೂ
D#
ನನ್ನ ಸಂತತಿಯನ್ನು
F            C
ಕಾಯುವ ದೇವಾ ನೀನೇ || 2

Gm                 Cm
ನಿನ್ನ ಮರೆಹೊಕ್ಕಿರುವ ನನ್ನ ಕುಟುಂಬವು
Gm      Cm
ನಿಜವಾದ ಭಾಗ್ಯವಂತರು || 2
Gm              Cm
ನಿನ್ನ ಆರಾಧಿಸುವ ನಾವೇ ಧನ್ಯರು
Gm / G        Cm
ನಿನ್ನ ಸೇವೆ ಮಾಡುವ ನಾವೇ ಧನ್ಯರು || 2`,
  englishLyrics: `Gm                Cm
Nan santoshakke kaarana neeve Yesayya
F                Gm
Neeve Yesayya nanna aadhaara neene
Gm                Cm
Nan samruddhige kaarana neeve Yesayya
F                Gm
Neeve Yesayya nan aishwarya neene

Gm                     Dm
Nin rakthakoteyalli nanna maremaadide
F              Cm
Maremaadide Devaa kaapaadide
Gm                    Dm
Nin shilubeya neralalli maremaadide
F              Cm
Maremaadide Devaa kaapaadide

Gm           Dm
Stotra stotra Yesayya
F            Gm
Stotra stotra Yesayya

Gm
1. Gaaya pattu nintaaga
D#
Kanneeralli iruvaaga
F               C
Nannannu huduki bande || 2

Gm          Cm
Betegaarana baleyindalu
Gm       Cm
Maranakara vyaadhiyindaloo || 2
Gm          Cm
Tappisidavanu neeve Yesayya
Gm / G       Cm
Kaapaadidavanu neeve Yesayya || 2

Gm
2. Saaviraaru taleyavaregoo
D#
Nanna santatiyannu
F            C
Kaayuva Devaa neene || 2

Gm                 Cm
Ninna marehokkiruva nanna kutumbavu
Gm      Cm
Nijavaada bhaagyavantaru || 2
Gm              Cm
Ninna aaraadhisuva naave dhanyaru
Gm / G        Cm
Ninna seve maaduva naave dhanyaru || 2`,
  lyricsText: `ನನ್ ಸಂತೋಷಕ್ಕೆ ಕಾರಣ ನೀವೇ ಯೇಸಯ್ಯ
ನೀವೇ ಯೇಸಯ್ಯ ನನ್ನ ಆಧಾರ ನೀನೇ
ನನ್ ಸಮೃದ್ಧಿಗೆ ಕಾರಣ ನೀವೇ ಯೇಸಯ್ಯ
ನೀವೇ ಯೇಸಯ್ಯ ನನ್ ಐಶ್ವರ್ಯ ನೀನೇ

ನಿನ್ ರಕ್ತಕೋಟೆಯಲ್ಲಿ ನನ್ನ ಮರೆಮಾಡಿದೆ
ಮರೆಮಾಡಿದೆ ದೇವಾ ಕಾಪಾಡಿದೆ
ನಿನ್ ಶಿಲುಬೆಯ ನೆರಳಲ್ಲಿ ಮರೆಮಾಡಿದೆ
ಮರೆಮಾಡಿದೆ ದೇವಾ ಕಾಪಾಡಿದೆ

ಸ್ತೋತ್ರ ಸ್ತೋತ್ರ ಯೇಸಯ್ಯ
ಸ್ತೋತ್ರ ಸ್ತೋತ್ರ ಯೇಸಯ್ಯ

1. ಗಾಯ ಪಟ್ಟು ನಿಂತಾಗ
ಕಣ್ಣೀರಲ್ಲೀ ಇರುವಾಗ
ನನ್ನನ್ನು ಹುಡುಕಿ ಬಂದೆ || 2

ಬೇಟೆಗಾರನ ಬಲೆಯಿಂದಲು
ಮರಣಕರ ವ್ಯಾಧಿಯಿಂದಲೂ || 2
ತಪ್ಪಿಸಿದವನು ನೀವೇ ಯೇಸಯ್ಯ
ಕಾಪಾಡಿದವನು ನೀವೇ ಯೇಸಯ್ಯ || 2

2. ಸಾವಿರಾರು ತಲೆಯವರೆಗೂ
ನನ್ನ ಸಂತತಿಯನ್ನು
ಕಾಯುವ ದೇವಾ ನೀನೇ || 2

ನಿನ್ನ ಮರೆಹೊಕ್ಕಿರುವ ನನ್ನ ಕುಟುಂಬವು
ನಿಜವಾದ ಭಾಗ್ಯವಂತರು || 2
ನಿನ್ನ ಆರಾಧಿಸುವ ನಾವೇ ಧನ್ಯರು
ನಿನ್ನ ಸೇವೆ ಮಾಡುವ ನಾವೇ ಧನ್ಯರು || 2`
};

const songsFilePath = path.join(__dirname, '..', 'server', 'data', 'songs.json');
let songs = [];
if (fs.existsSync(songsFilePath)) {
  songs = JSON.parse(fs.readFileSync(songsFilePath, 'utf-8'));
}

// Remove any existing duplicate of 6818
songs = songs.filter(s => s.songNumber !== '6818' && s.id !== 'song-nan-santoshakke-6818' && s.id !== 'song-nan-santoshakke');

// Insert song 6818 at the front or appropriate place
songs.unshift({
  ...songData,
  createdAt: new Date().toISOString()
});

fs.writeFileSync(songsFilePath, JSON.stringify(songs, null, 2), 'utf-8');
console.log('Saved song 6818 to songs.json. Total songs:', songs.length);
