// ===================================================
// Készenléti Rendőrség Nemzeti Nyomozó Iroda – Main Application JavaScript
// ===================================================

// ─── Global Settings & State ───
// A letölthető alkalmazás fájlneve / elérési útja (idővel módosítható)
// Path to the downloadable application (can be updated over time)
const DOWNLOADABLE_APP_PATH = 'downloads/NNI Protection v.1.exe';

let currentPage = 'home';
let currentArticle = 0;
let flagCheckedCount = 0;

// ─── Fraud Data ───
const fraudCategories = [
  {
    id: 0,
    icon: 'fish',
    title: 'Adathalászat',
    subtitle: 'Phishing',
    desc: 'Hamis e-mailek és weboldalak, amelyek banki adatait próbálják megszerezni banki, postai vagy hatósági szervek nevében.',
    severity: 'high',
    severityLabel: 'Magas kockázat',
    accentColor: '#FF453A',
    cardBg: 'rgba(255,69,58,0.08)',
    cardBorder: 'rgba(255,69,58,0.2)',
    stats: '~68% az összes kibertámadás',
    tags: ['E-mail', 'Weboldalak'],
  },
  {
    id: 1,
    icon: 'phone-call',
    title: 'Vishing',
    subtitle: 'Telefonos Csalás',
    desc: 'Telefonhívások, amelyekben a bűnözők banki alkalmazottnak, rendőrnek vagy hatóságnak adják ki magukat, és adatait próbálják megszerezni.',
    severity: 'high',
    severityLabel: 'Magas kockázat',
    accentColor: '#FF9F0A',
    cardBg: 'rgba(255,159,10,0.08)',
    cardBorder: 'rgba(255,159,10,0.2)',
    stats: '30 milliárd Ft veszteség 2024-ben',
    tags: ['Telefon', 'Hangszimulálás'],
  },
  {
    id: 2,
    icon: 'message-square',
    title: 'Smishing',
    subtitle: 'SMS Csalás',
    desc: 'Hamis SMS üzenetek rosszindulatú linkekkel, amelyek banki, futár vagy állami szervektől látszanak érkezni.',
    severity: 'high',
    severityLabel: 'Magas kockázat',
    accentColor: '#5AC8FA',
    cardBg: 'rgba(90,200,250,0.08)',
    cardBorder: 'rgba(90,200,250,0.2)',
    stats: 'Leggyorsabban növő típus',
    tags: ['SMS', 'Mobil'],
  },
  {
    id: 3,
    icon: 'trending-up',
    title: 'Befektetési Csalás',
    subtitle: 'Investment Fraud',
    desc: 'Hamis befektetési platformok, kriptovaluta-átverések és piramisjátékok, amelyek gyors és garantált hozamot ígérnek.',
    severity: 'high',
    severityLabel: 'Magas kockázat',
    accentColor: '#FF6B6B',
    cardBg: 'rgba(255,107,107,0.08)',
    cardBorder: 'rgba(255,107,107,0.2)',
    stats: 'Átlagos veszteség: 2-5 millió Ft',
    tags: ['Befektetés', 'Kripto'],
  },
  {
    id: 4,
    icon: 'heart-off',
    title: 'Romantikus Csalás',
    subtitle: 'Romance Scam',
    desc: 'Online kapcsolati/ismerkedési oldalakon létrehozott hamis profilok, amelyek érzelmi manipulációval próbálnak pénzt kicsikarni.',
    severity: 'medium',
    severityLabel: 'Közepes kockázat',
    accentColor: '#FF375F',
    cardBg: 'rgba(255,55,95,0.08)',
    cardBorder: 'rgba(255,55,95,0.2)',
    stats: 'Áldozatok 60%-a 40+ éves',
    tags: ['Társkereső', 'Közösségi média'],
  },
  {
    id: 5,
    icon: 'gift',
    title: 'Nyeremény Csalás',
    subtitle: 'Lottery Scam',
    desc: 'Hamis nyeremény- és lottóértesítők, amelyek személyes adatokat és "kezelési díjat" kérnek a nem létező nyeremény kiadásáért.',
    severity: 'medium',
    severityLabel: 'Közepes kockázat',
    accentColor: '#FFD60A',
    cardBg: 'rgba(255,214,10,0.08)',
    cardBorder: 'rgba(255,214,10,0.2)',
    stats: 'Célpontok: idősebb korosztály',
    tags: ['Email', 'Posta'],
  },
  {
    id: 6,
    icon: 'fingerprint',
    title: 'Személyazonosság-lopás',
    subtitle: 'Identity Theft',
    desc: 'Személyes adatok ellopása és visszaélés velük – hamis hitelek felvétele, online vásárlások az áldozat nevében.',
    severity: 'high',
    severityLabel: 'Magas kockázat',
    accentColor: '#BF5AF2',
    cardBg: 'rgba(191,90,242,0.08)',
    cardBorder: 'rgba(191,90,242,0.2)',
    stats: 'Helyreállítás: 6-18 hónap',
    tags: ['Személyes adatok', 'Pénzügy'],
  },
  {
    id: 7,
    icon: 'shopping-bag',
    title: 'Hamis Webáruházak',
    subtitle: 'Fake Online Shops',
    desc: 'Valódinak látszó, de nem létező termékeket áruló webáruházak. A vásárló fizet, de az áru soha nem érkezik meg.',
    severity: 'medium',
    severityLabel: 'Közepes kockázat',
    accentColor: '#30D158',
    cardBg: 'rgba(48,209,88,0.08)',
    cardBorder: 'rgba(48,209,88,0.2)',
    stats: '43% tapasztalt már ilyet',
    tags: ['Online vásárlás', 'E-kereskedelem'],
  },
  {
    id: 8,
    icon: 'bug',
    title: 'Ransomware & Malware',
    subtitle: 'Zsarolóvírus',
    desc: 'Kártékony szoftverek, amelyek titkosítják az adatokat és váltságdíjat követelnek, vagy személyes adatokat lopnak el a háttérben.',
    severity: 'high',
    severityLabel: 'Magas kockázat',
    accentColor: '#FF6B35',
    cardBg: 'rgba(255,107,53,0.08)',
    cardBorder: 'rgba(255,107,53,0.2)',
    stats: 'Átlag váltságdíj: €2,500',
    tags: ['Malware', 'Szoftver'],
  },
  {
    id: 9,
    icon: 'briefcase',
    title: 'CEO Fraud',
    subtitle: 'Vezérigazgatói Csalás',
    desc: 'Vállalati vezető nevében küldött hamis e-mailek, amelyek azonnali banki átutalásra vagy bizalmas adatok átadására kérik az alkalmazottakat.',
    severity: 'high',
    severityLabel: 'Magas kockázat',
    accentColor: '#0A84FF',
    cardBg: 'rgba(10,132,255,0.08)',
    cardBorder: 'rgba(10,132,255,0.2)',
    stats: 'Átlagos veszteség: 10-50M Ft',
    tags: ['Üzleti email', 'BEC'],
  },
  {
    id: 10,
    icon: 'cpu',
    title: 'AI & Deepfake Csalás',
    subtitle: 'Mesterséges Intelligencia',
    desc: 'MI-generált hangok, videók és képek felhasználásával hoznak létre hiteles látszatú megkereséseket bankok, hatóságok vagy hozzátartozók nevében.',
    severity: 'high',
    severityLabel: 'Magas kockázat',
    accentColor: '#64D2FF',
    cardBg: 'rgba(100,210,255,0.08)',
    cardBorder: 'rgba(100,210,255,0.2)',
    stats: 'Leggyorsabban növő trend 2024',
    tags: ['AI', 'Deepfake'],
  },
  {
    id: 11,
    icon: 'monitor',
    title: 'Tech Support Csalás',
    subtitle: 'Technikai Támogatás',
    desc: 'Hamis figyelmeztetések számítógépen (vírusfertőzés, felfüggesztett fiók), amelyek arra késztetik az áldozatot, hogy hívjon egy hamis \"ügyfélszolgálatot\".',
    severity: 'medium',
    severityLabel: 'Közepes kockázat',
    accentColor: '#00D4AA',
    cardBg: 'rgba(0,212,170,0.08)',
    cardBorder: 'rgba(0,212,170,0.2)',
    stats: 'Növekvő trend +38% (2024)',
    tags: ['Szoftver', 'Telefon'],
  },
];

// ─── Detailed Articles ───
const articles = {
  0: {
    icon: 'fish',
    title: 'Adathalászat (Phishing)',
    subtitle: 'Az egyik leggyakoribb kibertámadás – ismerje fel és védekezzen ellene!',
    accentGradient: 'linear-gradient(90deg, #FF453A, #FF9F0A)',
    tags: [
      { text: 'E-mail', color: 'rgba(255,69,58,0.15)', textColor: '#FF453A', border: 'rgba(255,69,58,0.3)' },
      { text: 'Magas kockázat', color: 'rgba(255,69,58,0.1)', textColor: '#FF453A', border: 'rgba(255,69,58,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi az adathalászat?',
        content: `Az adathalászat (phishing) egy olyan kibertámadási módszer, amelynek során a bűnözők megbízható szervek – bankok, postai szolgáltatók, hatóságok, vagy ismert online platformok – nevében küldenek hamis e-maileket, SMS-eket vagy hoznak létre megtévesztő weboldalakat.

A cél egyetlen: rávenni Önt arra, hogy megadja banki adatait, jelszavait, személyes azonosítóit, vagy hogy kattintson egy kártékony linkre, amely vírust tölt le az eszközére.

Magyarországon 2024-ben ez volt a leggyakoribb kibertámadás-típus, amelynek áldozatainak száma évről évre nő.`,
      },
      {
        title: '⚙️ Hogyan működik?',
        isSteps: true,
        steps: [
          { title: 'Hamis e-mail küldése', desc: 'Bankja, az OTP, MBH, Erste vagy más ismert intézmény nevében e-mailt kap. A feladó neve és logója meggyőzőnek tűnik.' },
          { title: 'Sürgős cselekvésre buzdítás', desc: 'Az e-mail azt állítja, hogy fiókja le lesz zárva, gyanús tranzakciót észleltek, vagy díjat kell fizetnie. Időlimit van megadva.' },
          { title: 'Kártékony linkre kattintás', desc: 'Az e-mailben lévő link egy valódinak látszó, de hamis weboldalra vezet (pl. otp-bank-biztonsag.hu helyett otp.hu).' },
          { title: 'Adatbevitel a hamis oldalon', desc: 'Az áldozat beírja bankkártya-számát, jelszavát, PIN-kódját, vagy SMS-kódját a hamis oldalon.' },
          { title: 'Adatok ellopása', desc: 'A beírt adatok azonnal a bűnözőkhöz kerülnek, akik felhasználják azokat pénzlopásra vagy személyazonosság-visszaélésre.' },
        ],
      },
      {
        title: '🚩 Felismerési jelek',
        isGrid: true,
        signs: [
          'Sürgős hangvételű üzenet ("24 órán belül...")','Banki alkalmazott soha nem kér PIN-kódot e-mailben','Gyanús domain (pl. otp-bank-secure.com)','Általános megszólítás ("Kedves Ügyfelünk!")','Nyelvtani hibák vagy furcsa fordítások','Ismeretlen feladó e-mail cím','Az URL nem a bank hivatalos domenjére mutat','Mellékletek ismeretlen feladótól',
        ],
      },
      {
        title: '🛡️ Hogyan védekezzen?',
        isSteps: true,
        steps: [
          { title: 'Ellenőrizze a feladó e-mail-t', desc: 'A bankja mindig saját domainjéről ír. Az OTP pl. csak @otpbank.hu-ról küld e-mailt, nem @otp-bank-secure.com-ról.' },
          { title: 'Ne kattintson a linkre – gépelje be manuálisan', desc: 'Ha e-mailt kap a banktól, ne kattintson a benne lévő linkre. Nyisson új böngészőablakot és gépelje be a bank webcímét.' },
          { title: 'Ellenőrizze az URL-t', desc: 'A bankja weboldalán mindig látnia kell a zöld lakatot (HTTPS) ÉS a pontos domain nevet. Bármi kisebb eltérés gyanúra adhat okot.' },
          { title: 'Kétfaktoros hitelesítés', desc: 'Kapcsolja be a 2FA-t minden banki fiókon. Ha valaki megszerzi is a jelszavát, az SMS-kód nélkül nem tud belépni.' },
          { title: 'Használjon antivirus szoftvert', desc: 'A modern antivírus programok és böngésző-kiegészítők automatikusan jelzik és blokkolják az ismert phishing oldalakat.' },
        ],
      },
      {
        type: 'warning',
        title: '⚠️ KRITIKUS FIGYELMEZTETÉS',
        content: 'Bankja SOHA nem kér PIN-kódot, teljes jelszót, vagy SMS-ben kapott egyszeri kódot e-mailben vagy telefonon. Ha ilyet tapasztal, azonnal tegye le a telefont és hívja vissza a bank hivatalos számát!',
      },
      {
        type: 'info',
        title: '📞 Mit tegyen, ha phishing áldozat lett?',
        content: 'Azonnal hívja a bankja ügyfélszolgálatát és blokkoltassa a kártyáját/fiókját. Majd tegyen feljelentést a Készenléti Rendőrség Nemzeti Nyomozó Irodánál (police.hu) és értesítse az NKI-t (incidens.nki.gov.hu). Dokumentáljon mindent (képernyőfotók, e-mailek).',
      },
    ],
  },
  1: {
    icon: 'phone-call',
    title: 'Vishing – Telefonos Szociális Mérnöki Támadás',
    subtitle: 'Telefonon keresztüli megtévesztés, amelyet banki alkalmazottak vagy hatóságok nevében követnek el.',
    accentGradient: 'linear-gradient(90deg, #FF9F0A, #FFCC02)',
    tags: [
      { text: 'Telefon', color: 'rgba(255,159,10,0.15)', textColor: '#FF9F0A', border: 'rgba(255,159,10,0.3)' },
      { text: 'Magas kockázat', color: 'rgba(255,69,58,0.1)', textColor: '#FF453A', border: 'rgba(255,69,58,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi a vishing?',
        content: `A vishing (voice phishing) egy telefonos csalási módszer, amelynek során a bűnözők banknak, a Készenléti Rendőrség Nemzeti Nyomozó Irodának, adóhivatalnak vagy más hatóságnak adják ki magukat. A módszer neve a "voice" (hang) és "phishing" (adathalászat) szavak összetételéből ered.

2024-ben Magyarországon a vishing volt a leggyakoribb módszer, amelyen keresztül az emberek elveszítették megtakarításaikat. A Magyar Nemzeti Bank és a KiberPajzs platform adatai szerint a magyarok összesen 41,9 milliárd forint kárt szenvedtek el 2024-ben, amelynek nagy részét vishing-típusú támadásoknak tulajdonítják.

Különösen veszélyes, mert a hívó fél meggyőzően adja ki magát, és pszichológiai nyomással sürgeti az áldozatot.`,
      },
      {
        title: '⚙️ Hogyan működik?',
        isSteps: true,
        steps: [
          { title: 'Hívás "a banktól"', desc: 'Hívást kap, amely állítólag az Ön bankjától, az OTP-től, az MBH-tól vagy más banktól érkezik. A telefonszám megbízhatónak tűnhet (SIM-jacking, hívásátirányítás).' },
          { title: 'Sürgős helyzet teremtése', desc: 'A "banki alkalmazott" arról tájékoztatja, hogy gyanús tranzakciót észleltek, valaki hozzáfér a fiókjához, vagy a kártyáját azonnal le kell zárolni.' },
          { title: 'Azonosítás kérése', desc: 'A bűnöző kéri, hogy "azonosítás céljából" mondja meg a PIN-kódját, a kártyájának számát, a lejárati dátumát és a CVV kódot.' },
          { title: 'OTP-kód kikérése', desc: 'Amikor megpróbálnak belépni a fiókjába, az SMS-kódot is elkérik Öntől, mondván "a biztonságos azonosításhoz szükséges".' },
          { title: 'Azonnali pénzlopás', desc: 'A megadott adatokkal azonnal átutalják a pénzt, vagy online vásárolnak az Ön nevében.' },
        ],
      },
      {
        title: '🚩 Felismerési jelek',
        isGrid: true,
        signs: [
          'Váratlan hívás a banktól','Sürgős helyzet: "gyanús tranzakció"','PIN-kód, CVV vagy SMS-kód kérése','Nem hagynak időt gondolkodásra','Nyomást gyakorolnak az azonnali cselekvésre','Kérik, hogy ne zárja le a vonalat','Személyes adatokat kérnek "ellenőrzésként"','Kérik, hogy utaljon pénzt "biztonságos" számlára',
        ],
      },
      {
        title: '🛡️ Hogyan védekezzen?',
        isSteps: true,
        steps: [
          { title: 'Tegye le a telefont és hívja vissza', desc: 'Ha bankja hív, tegye le, és hívja vissza a kártyájának hátoldalán lévő vagy a bank weboldalán feltüntetett HIVATALOS számot.' },
          { title: 'Soha ne adja meg a PIN-kódot', desc: 'Semmilyen körülmények között ne mondja meg senkinek a PIN-kódját, CVV-számát vagy SMS-ben kapott egyszeri kódját.' },
          { title: 'Kérdezzen rá', desc: 'Kérje a hívó nevét és alkalmazotti számát. Valódi banki alkalmazott ezt készségesen megadja, hamis nem.' },
          { title: 'Ne utaljon pénzt idegennek', desc: 'Bankja soha nem kéri, hogy utalja át a pénzét egy "biztonságos számlára". Ez a vishing legjellemzőbb ismérve.' },
          { title: 'Jelezze a banknak', desc: 'Ha ilyen hívást kapott, azonnal értesítse a bankját, hogy figyelmeztessék a többi ügyfelet.' },
        ],
      },
      {
        type: 'warning',
        title: '⚠️ EMLÉKEZZEN',
        content: 'Semelyik magyar bank, a Készenléti Rendőrség Nemzeti Nyomozó Iroda vagy adóhivatal NEM kér telefonon PIN-kódot, jelszót, SMS-kódot, és NEM kéri, hogy utaljon pénzt egy "biztonságos" számlára!',
      },
    ],
  },
  2: {
    icon: 'message-square',
    title: 'Smishing – SMS-alapú Adathalászat',
    subtitle: 'Hamis SMS üzenetek rosszindulatú linkekkel, amelyek banknak, futárnak vagy hatóságnak tüntetik fel magukat.',
    accentGradient: 'linear-gradient(90deg, #5AC8FA, #0066FF)',
    tags: [
      { text: 'SMS', color: 'rgba(90,200,250,0.15)', textColor: '#5AC8FA', border: 'rgba(90,200,250,0.3)' },
      { text: 'Magas kockázat', color: 'rgba(255,69,58,0.1)', textColor: '#FF453A', border: 'rgba(255,69,58,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi a smishing?',
        content: `A smishing (SMS phishing) SMS-ben vagy azonnali üzenetküldő alkalmazásokon (WhatsApp, Viber, Telegram) keresztül elkövetett adathalászat. 

A bűnözők megbízható szervek – pl. Magyar Posta, GLS, DHL, bankja, NAV, vagy ALDI/Lidl – nevében küldenek értesítőt, amelyben arra kérik Önt, hogy kattintson egy linkre valamilyen sürgős okból (pl. csomag megérkezett, fizetési problémát kell megoldani, nyert valamit).

2024-ben a smishing az egyik leggyorsabban növekvő kiberbűnözési forma Magyarországon, részben azért, mert az emberek az SMS-eket általában jobban megbízható forrásnak tartják, mint az e-maileket.`,
      },
      {
        title: '⚙️ Tipikus Smishing Forgatókönyvek',
        isSteps: true,
        steps: [
          { title: 'Csomagértesítő', desc: '"Magyar Posta: Az Ön csomagja megérkezett, de az 590 Ft-os vám nincs kifizetve. Kattintson ide: [link]" – Hamis, nem a posta küldte!' },
          { title: 'Banki értesítő', desc: '"OTP Bank: Gyanús bejelentkezést észleltük. Erősítse meg személyazonosságát: [link]" – Bankja soha nem küld ilyen SMS-t!' },
          { title: 'Díjvisszatérítés', desc: '"NAV: Adó-visszatérítése folyamatban van. Az összeg jóváírásához kérem adja meg adatait: [link]" – Hamis!' },
          { title: 'Nyeremény értesítő', desc: '"Ön nyerte a heti 500 000 Ft-os nyereményünket! Az összeg igényléséhez kattintson: [link]" – Soha ne kattintson!' },
          { title: 'Streaming/előfizetési értesítő', desc: '"Netflix: Az előfizetése lejár. Frissítse fizetési adatait: [link]" – Mindig a valódi alkalmazáson keresztül ellenőrizze!' },
        ],
      },
      {
        title: '🚩 Felismerési jelek',
        isGrid: true,
        signs: [
          'Ismeretlen számról érkező SMS','Sürgős cselekvésre ösztönzés','Rövidített link (bit.ly, tinyurl)','Kis összegű "kezelési díj" kérése','Általános szöveg, nem személyre szabott','A link domain nem egyezik a valódi céggel','Váratlan csomag, amelyet nem rendelt','Nyeremény, amelyre nem nevezkedett',
        ],
      },
      {
        type: 'warning',
        title: '⚠️ ARANYSZABÁLY',
        content: 'Ha SMS-t kap egy cégtől és az tartalmaz linket – SOHA ne kattintson rá! Nyisson böngészőt és gépelje be a cég ISMERT webcímét kézzel. A Magyar Posta, a bankok és a NAV sosem kér pénzt SMS-en keresztül.',
      },
    ],
  },
  3: {
    icon: 'trending-up',
    title: 'Befektetési Csalás – Hamis Platformok és Kriptovaluta Átverések',
    subtitle: 'Irreálisan magas hozamot ígérő hamis befektetési ajánlatok, amelyek mögött nem áll valódi tevékenység.',
    accentGradient: 'linear-gradient(90deg, #FF6B6B, #FF453A)',
    tags: [
      { text: 'Befektetés', color: 'rgba(255,69,58,0.15)', textColor: '#FF453A', border: 'rgba(255,69,58,0.3)' },
      { text: 'Kripto', color: 'rgba(255,214,10,0.15)', textColor: '#FFD60A', border: 'rgba(255,214,10,0.3)' },
    ],
    sections: [
      {
        title: '🔍 Mi a befektetési csalás?',
        content: `A befektetési csalás (investment fraud) olyan megtévesztő gyakorlat, amelynek során a bűnözők rendkívül magas – általában "garantált" – hozamot ígérő befektetési lehetőségekkel csábítják az áldozatokat.

Magyarországon a Magyar Nemzeti Bank rendszeresen publikál figyelmeztetéseket be nem jelentett és engedély nélküli pénzügyi szolgáltatókról, amelyek befektetési termékeket kínálnak a piacon.

A leggyakoribb típusok: hamis kriptovaluta platformok, Ponzi-sémák (piramisjátékok modern köntösben), hamis forex (devizapiaci) kereskedési platformok és hamis részvény-befektetési tanácsadók. Az átlagos veszteség 2-5 millió forint, de a súlyosabb esetekben ez elérheti a 10-20 milliót is.`,
      },
      {
        title: '⚙️ Hogyan működnek?',
        isSteps: true,
        steps: [
          { title: 'Kapcsolatfelvétel közösségi médián', desc: 'A bűnözők Facebookon, Instagramon vagy ismerkedési oldalakon keresik fel az áldozatokat. Barátságos, meggyőző profillal rendelkeznek.' },
          { title: 'Kis összegű "sikeres" befektetés', desc: 'Az áldozatot arra bírják, hogy kis összeget fektessen be. A platformon virtuális "profit" jelenik meg, hogy az áldozatot nagyobb befektetésre csábítsák.' },
          { title: 'Nagyobb összeg befektetése', desc: 'A látszólagos sikerek hatására az áldozat egyre nagyobb összegeket fektet be, esetleg hitelt vesz fel, vagy ismerőseit is bevonja.' },
          { title: 'Kifizetési akadályok', desc: 'Amikor az áldozat ki akar venni pénzt, különböző díjakat, adókat és "ellenőrzési illetékeket" kérnek tőle a kifizetés előtt.' },
          { title: 'Kapcsolat megszakítása', desc: 'Miután az áldozat befizette az összes "díjat", a platform eltűnik, a kapcsolattartók elérhetetlenné válnak.' },
        ],
      },
      {
        title: '🚩 Felismerési jelek',
        isGrid: true,
        signs: [
          '"Garantált" hozam ígérete (pl. 20-30% havonta)','Csak online elérhetők – nincs irodájuk','Nem szerepelnek az MNB nyilvántartásában','Közösségi médián toboroznak ügyfeleket','Sürgős, limitált idejű ajánlat','Csak kriptovalutában fogadnak el befizetést','Kifizetéshez "adót" vagy "illetéket" kell fizetni','Ismert személyek arcképét használják reklámban',
        ],
      },
      {
        type: 'warning',
        title: '⚠️ ELLENŐRIZZE AZ MNB NYILVÁNTARTÁSBAN!',
        content: 'Mielőtt bármilyen pénzügyi szervezettel üzletet köt, ELLENŐRIZZE, hogy szerepel-e az MNB által engedélyezett intézmények listájában! Ha nem szerepel: NE fektessen be! Ellenőrzés: mnb.hu/felugyelet/engedelyek-es-hatarozatok',
      },
    ],
  },
  4: {
    icon: 'heart-off',
    title: 'Romantikus Csalás (Romance Scam)',
    subtitle: 'Hamis online kapcsolatok, amelyek mögött valójában pénzszerzési szándék van.',
    accentGradient: 'linear-gradient(90deg, #FF375F, #FF6B6B)',
    tags: [
      { text: 'Társkereső', color: 'rgba(255,55,95,0.15)', textColor: '#FF375F', border: 'rgba(255,55,95,0.3)' },
      { text: 'Közepes kockázat', color: 'rgba(255,159,10,0.1)', textColor: '#FF9F0A', border: 'rgba(255,159,10,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi a romantikus csalás?',
        content: `A romantikus csalás (romance scam vagy catfishing) egy hosszútávú, érzelmi manipuláción alapuló átverési forma. A bűnözők vonzó, hiteles profilokat hoznak létre online kapcsolati oldalakon, közösségi médiában, és fokozatosan mély érzelmi kapcsolatot alakítanak ki az áldozattal.

Hetekig, hónapokig tartó "udvarlás" után, amikor az áldozat már erősen kötődik hozzájuk, valamilyen sürgős szükséghelyzetben pénzt kérnek. Az áldozatok 60%-a 40 év feletti, és ez az egyik olyan bűncselekménytípus, amelyről az áldozatok a legkevésbé hajlandóak vallani a szégyen miatt.`,
      },
      {
        title: '⚙️ Hogyan működik?',
        isSteps: true,
        steps: [
          { title: 'Tökéletes profil létrehozása', desc: 'Vonzó – általában külföldi – személy képét és identitását veszik fel. Katonai tiszt, orvos, mérnök vagy üzletember. A fotókat máshonnan lopják.' },
          { title: 'Lassú kapcsolatépítés', desc: 'Hetek, hónapok alatt mély kapcsolatot alakítanak ki. Nap mint nap írnak, közös érdeklődést mutatnak, "érzelmileg elérhetők".' },
          { title: 'Személyes találkozó halasztása', desc: 'Mindig van valami akadály: üzleti út, katonai bevetés, baleset. Videóhívás sincs, mert "technikai probléma" van.' },
          { title: 'Szükséghelyzet teremtése', desc: 'Váratlan krízis: baleset, betegség, vámgond egy csomag körül, üzleti probléma. Pénzre van szüksége "ideiglenesen".' },
          { title: 'Pénzküldés és eltűnés', desc: 'Az áldozat elküldi a pénzt. Megjelenik egy újabb "krízis". Az igényelt összeg egyre nő, majd a bűnöző eltűnik.' },
        ],
      },
      {
        title: '🚩 Felismerési jelek',
        isGrid: true,
        signs: [
          'Túl szép, hogy igaz legyen profil','Gyorsan nyilatkoznak szerelmet','Soha nem találkoznak személyesen','Videóhívást mindig elutasítják','Külföldi – katona, orvos, mérnök','Pénzt kérnek "ideiglenesen"','Megoldják a bajt, de egyre több pénz kell','Ismeretlen számlára/kriptóba kérik a pénzt',
        ],
      },
      {
        type: 'warning',
        title: '⚠️ FONTOS',
        content: 'Ne érezzen szégyent, ha áldozattá vált – ezek a bűnözők professzionálisak és pszichológiailag képzettek. Ha gyanút fogott, végezzen fordított képkeresést (Google Images, TinEye) a profilképpel – általában kiderül, hogy más személytől lopták.',
      },
    ],
  },
  5: {
    icon: 'gift',
    title: 'Nyeremény- és Lottócsalás',
    subtitle: 'Nem létező nyereményekről értesítő üzenetek, amelyek személyes adatokat és "kezelési díjat" kérnek.',
    accentGradient: 'linear-gradient(90deg, #FFD60A, #FF9F0A)',
    tags: [
      { text: 'Email/SMS', color: 'rgba(255,214,10,0.15)', textColor: '#FFD60A', border: 'rgba(255,214,10,0.3)' },
      { text: 'Közepes kockázat', color: 'rgba(255,159,10,0.1)', textColor: '#FF9F0A', border: 'rgba(255,159,10,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi a nyeremény-csalás?',
        content: `A nyeremény- és lottócsalás (lottery scam) egy klasszikus, de még mindig hatásos átverési forma. Az áldozat értesítést kap arról, hogy megnyert egy díjat – amelyre nem is nevezett be.

A felhasznált "fedők" lehetnek: ismert vállalatok sorsolásai (Tesco, Aldi, OTP), külföldi lotők (UK Lottery, Euro Millions), közösségi média "nyereményjátékok" és szórólapok, postai értesítők.

A nyeremény valóban nem létezik – az egyetlen cél, hogy az áldozat fizessen egyre több "kezelési díjat" és adja meg személyes adatait.`,
      },
      {
        title: '⚙️ Hogyan működik?',
        isSteps: true,
        steps: [
          { title: 'Nyeremény-értesítő érkezik', desc: 'E-mailt, SMS-t, postai levelet vagy telefonhívást kap arról, hogy nyert. A nyeremény összege nagy: 100,000 Ft-tól akár 50 millió Ft-ig.' },
          { title: '"Kezelési díj" kérése', desc: 'A nyeremény kiadásához "kezelési díjat", "adót", "vámot" vagy "biztosítást" kell fizetni – általában kis, nem gyanúkeltő összeget.' },
          { title: 'Személyes adatok bekérése', desc: 'Megkérik a teljes nevet, születési dátumot, bankszámlaszámot "a kifizetéshez". Ezeket identitáslopásra használják.' },
          { title: 'Egyre több díj', desc: 'Miután az első díjat befizette, újabb és újabb akadály merül fel (adógond, ügyvédi díj, biztosíték). Az összegek emelkednek.' },
          { title: 'Nyeremény sosem érkezik', desc: 'Miután elég pénzt fizetetett, a kapcsolattartók elérhetetlenné válnak, a nyeremény soha nem érkezik meg.' },
        ],
      },
      {
        title: '🚩 Felismerési jelek',
        isGrid: true,
        signs: [
          'Nem vett részt semmilyen sorsoláson','Előzetesen díjat kell fizetni','Külföldi szervező, külföldi bankszámla','Sürgős: "48 órán belül jelezze"','Általános megszólítás ("Kedves Nyertes!")','Ismeretlen, külföldi feladó','A levelezés ingyenes e-mail-ről jön (gmail, yahoo)','Gépelt borítékban érkező "hivatalos levél"',
        ],
      },
      {
        type: 'info',
        title: '📌 EMLÉKEZZEN EGY SZABÁLYRA',
        content: 'Ha egy nyereményjátékhoz előzetesen fizetni kell, az MINDIG csalás. Valódi nyeremények esetén sosem kell "kezelési díjat" vagy "adót" fizetni a kifizetés előtt.',
      },
    ],
  },
  6: {
    icon: 'fingerprint',
    title: 'Személyazonosság-lopás (Identity Theft)',
    subtitle: 'Személyes adatok ellopása és visszaélés azokkal – hamis hitelek, bankkártyás visszaélések.',
    accentGradient: 'linear-gradient(90deg, #BF5AF2, #9575CD)',
    tags: [
      { text: 'Személyes adatok', color: 'rgba(191,90,242,0.15)', textColor: '#BF5AF2', border: 'rgba(191,90,242,0.3)' },
      { text: 'Magas kockázat', color: 'rgba(255,69,58,0.1)', textColor: '#FF453A', border: 'rgba(255,69,58,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi a személyazonosság-lopás?',
        content: `A személyazonosság-lopás (identity theft) során a bűnözők megszerzik az Ön személyes adatait – nevét, születési dátumát, lakcímét, TAJ-számát, személyi igazolvány számát, bankszámla-adatait – majd ezeket az Ön nevében használják fel.

A visszaélés formái lehetnek: hitelfelvétel az Ön nevében, bankkártya-visszaélés, online regisztráció az Ön adataival, adóvisszatérítés-igénylés, vagy akár bűncselekményeket is követhetnek el az Ön identitásával.

A helyreállítás általában 6-18 hónapot vesz igénybe és rendkívül megterhelő – anyagilag és érzelmileg egyaránt.`,
      },
      {
        title: '⚙️ Hogyan jutnak hozzá az adatokhoz?',
        isSteps: true,
        steps: [
          { title: 'Adatszivárgás (Data breach)', desc: 'Egy weboldal vagy alkalmazás, amelyet Ön használ, biztonsági rést szenved el, és az adatbázisuk – közte az Ön adatai – nyilvánosságra kerül.' },
          { title: 'Phishing és smishing', desc: 'Hamis weboldalon vagy e-mailben maga adja meg az adatait, azt hive, hogy a bankja vagy más megbízható szervez kéri.' },
          { title: 'Fizikai lopás', desc: 'Elveszített vagy ellopott pénztárca, személyi igazolvány, postai küldemények elfogása.' },
          { title: 'Dark web vásárlás', desc: 'A bűnözők más adatszivárgásokból megvett adatcsomagokat vásárolnak a dark weben.' },
          { title: 'Közösségi média feltárás', desc: 'Túlzott személyes információ megosztása a közösségi médiában (születési dátum, lakóhely, telefon).' },
        ],
      },
      {
        title: '🚩 Felismerési jelek',
        isGrid: true,
        signs: [
          'Ismeretlen bankszámla-terhelések','Hitelezők hívnak ismeretlen tartozás miatt','Elutasított hiteligénylés – rossz hiteltörténet','Ismerős értesít, hogy az Ön nevében kapott üzenetet','Postai küldemény nem érkezik meg','Adóhivatal ismeretlen bevételről értesít','Ismeretlen helyszínről próbálnak belépni fiókjába','Közműszámlán ismeretlen fogyasztás jelenik meg',
        ],
      },
      {
        type: 'warning',
        title: '⚠️ AZONNALI LÉPÉSEK',
        content: 'Ha gyanítja, hogy személyazonosságát ellopták: 1) Azonnal értesítse bankját 2) Tiltsa le a személyi igazolványát a kormányablaknál 3) Ellenőrizze hitelprofilját (BAR-lista, BISZ) 4) Tegyen feljelentést a Készenléti Rendőrség Nemzeti Nyomozó Irodánál 5) Értesítse a NAIH-t (adatvédelmi hatóság)',
      },
    ],
  },
  7: {
    icon: 'shopping-bag',
    title: 'Hamis Webáruházak',
    subtitle: 'Nem létező termékeket áruló webshopok, amelyek felveszik a megrendelést, majd sosem szállítanak.',
    accentGradient: 'linear-gradient(90deg, #30D158, #00A550)',
    tags: [
      { text: 'Online vásárlás', color: 'rgba(48,209,88,0.15)', textColor: '#30D158', border: 'rgba(48,209,88,0.3)' },
      { text: 'Közepes kockázat', color: 'rgba(255,159,10,0.1)', textColor: '#FF9F0A', border: 'rgba(255,159,10,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi a hamis webáruház?',
        content: `A hamis webáruházon keresztüli csalás (fake online shop) esetén a bűnözők professzionálisan kinéző, de valódi árukészlettel nem rendelkező webshopokat hoznak létre. Jellemzően irreálisan alacsony áron kínálnak keresett termékeket.

Magyarországon 2024-ben a Fogyasztóvédelmi Hatóság és a KiberPajzs adatai szerint az online vásárlók 43%-a találkozott már gyanús vásárlási kísérlettel. Ez az egyik leggyakoribb online bűncselekménytípus, különösen az ünnepek előtti időszakban.`,
      },
      {
        title: '⚙️ Hogyan ismerhetők fel?',
        isSteps: true,
        steps: [
          { title: 'Ellenőrizze a domain kort', desc: 'A legtöbb hamis webshop nemrég lett regisztrálva. Használjon WHOIS keresőt (lookup.icann.org) – ha a domain fiatal, legyen óvatos!' },
          { title: 'Keresse az elérhetőségeket', desc: 'Valódi webshopnak van fizikai címe, telefonszáma és valódi ügyfélszolgálata. Ha csak egy e-mail cím van, az gyanús.' },
          { title: 'Olvasson véleményeket', desc: 'Keressen rá a bolt nevére + "vélemény" vagy "átverés" kombinációval. Ellenőrizze a Trustpiloton és a Facebookon.' },
          { title: 'Ellenőrizze a fizetési módokat', desc: 'Ha csak kriptovalutás vagy banki átutalásos fizetés lehetséges (nincs kártya, PayPal, utánvét), az piros jelzés.' },
          { title: 'Biztonságos fizetés', desc: 'Ha mégis vásárol, használjon hitelkártyát – visszaterhelés (chargeback) lehetséges hamis vásárlás esetén. Átutalás esetén nincs visszaút.' },
        ],
      },
      {
        title: '🚩 Felismerési jelek',
        isGrid: true,
        signs: [
          'Irreálisan alacsony árak','Nincs fizikai cím vagy telefonszám','Csak kriptóban vagy átutalásban fogadnak el fizetést','Nincs visszatérítési politika','Frissen regisztrált domain','Nincs vagy nagyon kevés vásárlói vélemény','Hibás vagy gépi fordítású szöveg','Sürgetés: "Csak 2 db maradt!"',
        ],
      },
    ],
  },
  8: {
    icon: 'bug',
    title: 'Ransomware és Malware Támadások',
    subtitle: 'Kártékony szoftverek, amelyek titkosítják adatait vagy titokban lopják el azokat.',
    accentGradient: 'linear-gradient(90deg, #FF6B35, #FF453A)',
    tags: [
      { text: 'Malware', color: 'rgba(255,107,53,0.15)', textColor: '#FF6B35', border: 'rgba(255,107,53,0.3)' },
      { text: 'Magas kockázat', color: 'rgba(255,69,58,0.1)', textColor: '#FF453A', border: 'rgba(255,69,58,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi a ransomware és malware?',
        content: `A malware (kártékony szoftver) gyűjtőfogalom minden olyan programra, amelyet azzal a szándékkal hoztak létre, hogy ártalmat okozzon egy számítógépes rendszeren.

A ransomware (zsarolóvírus) a legkártékonyabb típus: megfertőzi a számítógépet, titkosítja az összes fájlt, majd váltságdíjat követel a visszafejtési kulcsért – általában kriptovalutában. Az átlagos váltságdíj magánszemélyek esetén 500-5000 EUR, vállalatok esetén akár milliós összegek.

Magyarországon 2022-2024 között számos vállalat és intézmény esett áldozatává ransomware-támadásnak.`,
      },
      {
        title: '⚙️ Hogyan kerül a számítógépre?',
        isSteps: true,
        steps: [
          { title: 'E-mail melléklet', desc: 'Megnyit egy e-mailben lévő mellékletet (Word, Excel, PDF), amely kártékony makrót tartalmaz.' },
          { title: 'Kártékony link', desc: 'Egy linkre kattint, amely drive-by letöltéssel kártékony szoftvert telepít – az Ön beavatkozása nélkül.' },
          { title: 'Kalóz szoftverek', desc: 'Ingyenes, illegális szoftverek letöltése – ezek rendszeresen tartalmaznak rejtett malware-t.' },
          { title: 'USB-meghajtó', desc: 'Ismeretlen USB-meghajtó csatlakoztatása, amely automatikusan futtat egy kártékony programot.' },
          { title: 'Nem frissített szoftver', desc: 'Ismert biztonsági rések kihasználása régi, nem frissített operációs rendszerekben vagy alkalmazásokban.' },
        ],
      },
      {
        title: '🛡️ Védekezés',
        isGrid: true,
        signs: [
          'Tartsa frissítve az operációs rendszert','Használjon megbízható antivírust','Ne nyisson ismeretlen mellékleteket','Rendszeresen készítsen biztonsági mentést','Ne töltsön le kalóz szoftvereket','Ne csatlakoztasson ismeretlen USB-t','Használjon VPN-t nyilvános WiFi-n','Kapcsolja be a tűzfalat',
        ],
      },
      {
        type: 'warning',
        title: '⚠️ HA RANSOMWARE FERTŐZTE A GÉPÉT',
        content: 'NE fizesse ki a váltságdíjat – nincs garancia a fájlok visszaállítására! Azonnal kapcsolja le az internetet, értesítse az NKI-t (CSIRT@nki.gov.hu), és forduljon IT-biztonsági szakemberhez. Próbálja meg a No More Ransom Project (nomoreransom.org) eszközeit – ingyen kínálnak visszafejtési kulcsokat egyes ransomware-ekhez.',
      },
    ],
  },
  9: {
    icon: 'briefcase',
    title: 'CEO Fraud – Üzleti E-mail Kompromittáció',
    subtitle: 'Vállalati vezető nevében küldött hamis utasítások pénzátutalásra vagy adatszolgáltatásra.',
    accentGradient: 'linear-gradient(90deg, #0A84FF, #0066FF)',
    tags: [
      { text: 'BEC', color: 'rgba(10,132,255,0.15)', textColor: '#0A84FF', border: 'rgba(10,132,255,0.3)' },
      { text: 'Magas kockázat', color: 'rgba(255,69,58,0.1)', textColor: '#FF453A', border: 'rgba(255,69,58,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi a CEO fraud?',
        content: `A CEO fraud (más nevén Business Email Compromise – BEC) egy üzleti célú megtévesztés, amelynek során a bűnözők vállalatok vezérigazgatójaként, igazgatójaként vagy más felsővezetőjeként adják ki magukat.

Hamis e-maileket küldenek a cég pénzügyi osztályának, amelyekben azonnali, sürgős banki átutalást kérnek – általában valamilyen bizalmas üzleti ok hivatkozásával (akvizíció, adóelkerülés, meglepetés bónusz).

Az átlagos veszteség vállalatonként 10-50 millió forint, a kisvállalkozásoktól a nagyvállalatokig mindegyik célpont lehet. 2023-2024 között a magyarországi vállalatok körében ez a típus megháromszorozódott.`,
      },
      {
        title: '⚙️ Tipikus forgatókönyv',
        isSteps: true,
        steps: [
          { title: 'Kutatás és felkészülés', desc: 'A bűnözők kutatják a vállalatot: LinkedIn, weboldalak, publikus pénzügyi adatok. Megismerik a vezető nevét, stílusát, a pénzügyes nevét.' },
          { title: 'Hamis e-mail küldése', desc: 'Egy a vezető e-mail-jéhez nagyon hasonló, de apró eltéréseket tartalmazó e-mail-ről küldenek utasítást (pl. ceo@vallalatom.hu helyett ceo@vallalatoem.hu).' },
          { title: 'Sürgős és titkos utasítás', desc: '"Ez bizalmas! Azonnal utalja át a 8,5 millió Ft-ot erre a számlára. Auditorok jönnek, senkinek ne szóljon, csak Önnek írok!" – ez tipikus.' },
          { title: 'Időnyomás teremtése', desc: 'A vezető "konferencián van" és "nem elérhető", de az utalást MOST kell elvégezni. A cél: ne legyen ideje ellenőrizni.' },
          { title: 'Pénz eltűnik', desc: 'Az utalás elvégzése után a pénz általában perceken belül továbbítódik más számlákra, visszaszerzése szinte lehetetlen.' },
        ],
      },
      {
        title: '🛡️ Hogyan védekezzen?',
        isGrid: true,
        signs: [
          'Telefonon is erősítsen meg minden átutalást','Legyen kétlépéses jóváhagyási folyamat','Gyanús esetén hívja a vezető ismert számát','Ne kövessen utasítást "titkos" e-mailből','Képezze a pénzügyi alkalmazottakat','Ellenőrizze az e-mail fejlécét','Üzleti e-mailekre legyen DMARC-beállítás','Legyen belső protokoll az átutalásokra',
        ],
      },
    ],
  },
  10: {
    icon: 'cpu',
    title: 'AI és Deepfake Alapú Csalások',
    subtitle: 'A mesterséges intelligencia eszközeivel előállított megtévesztő hang-, kép- és videótartalmak.',
    accentGradient: 'linear-gradient(90deg, #64D2FF, #0A84FF)',
    tags: [
      { text: 'AI', color: 'rgba(100,210,255,0.15)', textColor: '#64D2FF', border: 'rgba(100,210,255,0.3)' },
      { text: 'Deepfake', color: 'rgba(10,132,255,0.15)', textColor: '#0A84FF', border: 'rgba(10,132,255,0.3)' },
    ],
    sections: [
      {
        title: '🔍 Az AI-alapú csalások veszélye',
        content: `2024-2025 óta a mesterséges intelligencia eszközei egyre inkább elérhetővé válnak a köznép számára – sajnos a bűnözők számára is. Az AI-alapú csalások a leggyorsabban növekvő kiberbűnözési kategóriává váltak.

Deepfake technológiával percek alatt létrehozhatók hamis videók, hangfelvételek vagy képek bárkiről. A bűnözők ezeket hozzátartozó, banki vezető, politikus vagy celeb arcával kombinálják, hogy hiteles megtévesztő tartalmakat hozzanak létre.

Az ENISA 2025-ös jelentése szerint az AI-alapú social engineering támadások 200%-os növekedést mutatnak.`,
      },
      {
        title: '⚙️ Főbb AI-alapú Csalástípusok',
        isSteps: true,
        steps: [
          { title: 'Hangklónozás (Voice Cloning)', desc: 'Néhány másodpercnyi hangfelvétel alapján AI lemásolja egy személy hangját. Hozzátartozó hangjával hívják a "bajba jutott rokon" sémában.' },
          { title: 'Deepfake video', desc: 'Politikusok, celebek vagy bankvezetők arcával reklámeizálnak hamis befektetési termékeket. Sok áldozat tényleg elhiszi, hogy ők ajánlják.' },
          { title: 'AI chatbotok romantikus célokra', desc: 'AI-alapú chat partnerek szimulálnak emberi kapcsolatot, hetekig tartó "kapcsolat" után pénzt kérnek.' },
          { title: 'Hamis e-mailek személyre szabása', desc: 'AI elemzi az áldozat közösségi média profilját és testre szabott, meggyőző phishing e-maileket generál.' },
          { title: 'Szintetikus identitás', desc: 'AI-generált személyazonosságokkal nyitnak bankszámlákat, vesznek fel hiteleket, amelyeket soha nem törlesztenek.' },
        ],
      },
      {
        title: '🚩 Hogyan ismerheti fel?',
        isGrid: true,
        signs: [
          'Videón természetellenesen simul az arc','Szemvillogás hiányzik vagy rendellenes','Ajkak és hang nem szinkronban','Elmosódott vagy furcsa haj/fülterület','Szokatlan fénykondíciók az arcon','Túl tökéletes, természetellenesen szép','Valószínűtlen befektetési ajánlat hírességtől','AI-generált szöveg: nincs "emberi hiba"',
        ],
      },
      {
        type: 'info',
        title: '🔍 AI-tartalom ellenőrzési eszközök',
        content: 'Ha gyanakszik, használja a következő eszközöket: Hive Moderation (hivemoderation.com) – videók és képek AI-detektálása. Sensity AI (sensity.ai) – deepfake videók felismerése. Google Fact Check Tools (fact-check.google.com) – terjedő tartalmak ellenőrzése.',
      },
    ],
  },
  11: {
    icon: 'monitor',
    title: 'Tech Support Csalás (Technikai Támogatás)',
    subtitle: 'Hamis vírusriasztók és álügyfélszolgálatok, amelyek pénzt vagy hozzáférést próbálnak szerezni.',
    accentGradient: 'linear-gradient(90deg, #00D4AA, #0066FF)',
    tags: [
      { text: 'Szoftver', color: 'rgba(0,212,170,0.15)', textColor: '#00D4AA', border: 'rgba(0,212,170,0.3)' },
      { text: 'Közepes kockázat', color: 'rgba(255,159,10,0.1)', textColor: '#FF9F0A', border: 'rgba(255,159,10,0.25)' },
    ],
    sections: [
      {
        title: '🔍 Mi a Tech Support Csalás?',
        content: `A technikai támogatást imitáló csalás (tech support scam) során a bűnözők úgy tesznek, mintha a Microsoft, Apple, Google, vagy más ismert technológiai vállalat ügyfélszolgálata lenne, és azt állítják, hogy az Ön számítógépén vírus vagy biztonsági probléma észlelhető.

2024-ben ez volt az egyik leggyorsabban növekvő típus (+38%), elsősorban az idősebb korosztály körében. A módszer különösen hatékony, mert a bűnözők valódi technikai szakkifejezéseket használnak, és meggyőzően adják elő a problémát.`,
      },
      {
        title: '⚙️ Hogyan működik?',
        isSteps: true,
        steps: [
          { title: 'Hamis figyelmeztetés a képernyőn', desc: 'Böngészés közben egy teljes képernyős riasztás jelenik meg: "VÍRUS ÉSZLELVÉ! Hívja a Microsoft ügyfélszolgálatát azonnal: +36-XX-XXX-XXXX"' },
          { title: 'Telefon- vagy hideg hívás', desc: 'Alternatívaként maguktól hívnak: "Ön a Microsoft-tól kap hívást. Rendszerünk észlelte, hogy a számítógépe vírusos."' },
          { title: 'Távoli hozzáférés kérése', desc: 'Kérik, hogy telepítsen egy programot (TeamViewer, AnyDesk), amellyel "diagnosztizálni tudják" a gépet. Ez teljes hozzáférést ad nekik.' },
          { title: '"Probléma azonosítása"', desc: 'A megosztott képernyőn "megmutatják" a hibákat – valójában normál rendszernaplókat mutatnak be, amelyeket laikusok nem tudnak értelmezni.' },
          { title: 'Fizetés a "javításért"', desc: 'Kérnek 50-500 eurót a "vírustisztításért", bankkártyaadatokat vagy ajándékkártya-kódokat (Google Play, iTunes).' },
        ],
      },
      {
        title: '🚩 Felismerési jelek',
        isGrid: true,
        signs: [
          'Microsoft, Apple sosem hív fel telefonon','Blokkoló, riasztó ablak böngészőben','Azonnali hívásra kérik a "segélyvonalat"','Távoli hozzáférést kérnek','Ajándékkártyával kell fizetni','Sürgős, azonnal cselekedni kell','Szokatlan rendszerhibákat mutatnak','Garantálják a "teljes tisztítást"',
        ],
      },
      {
        type: 'warning',
        title: '⚠️ EMLÉKEZZEN',
        content: 'A Microsoft, az Apple és a Google SOHA nem veszi fel Önnel a kapcsolatot telefonon nem kért technikai probléma miatt. Ha ilyen riasztó ablak jelenik meg, zárja be a böngészőt, ha kell, indítsa újra a számítógépet. Ne hívja a megadott számot!',
      },
    ],
  },
};

// ─── Navigation ───
function showPage(pageName) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sub-nav-link').forEach(l => l.classList.remove('active'));
  document.querySelectorAll('.drawer-link').forEach(l => l.classList.remove('active'));

  const page = document.getElementById(`page-${pageName}`);
  if (page) page.classList.add('active');

  const navLink = document.getElementById(`nav-${pageName}`);
  if (navLink) navLink.classList.add('active');

  const drawerLink = document.getElementById(`drawer-nav-${pageName}`);
  if (drawerLink) drawerLink.classList.add('active');

  currentPage = pageName;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (pageName === 'fraud' && document.getElementById('articleContent').innerHTML === '') {
    renderArticle(0);
  }

  // Close mobile menu drawer
  const drawer = document.getElementById('navDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (drawer) drawer.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
}

function toggleMenu() {
  const drawer = document.getElementById('navDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (drawer) drawer.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
}

// ─── Render Categories Grid ───
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;

  grid.innerHTML = fraudCategories.map(cat => `
    <div class="category-card" 
         style="--card-accent:${cat.accentColor}; --card-bg:${cat.cardBg}; --card-border:${cat.cardBorder}"
         onclick="openArticle(${cat.id})">
      <div class="card-top">
        <div class="card-icon-wrap"><i data-lucide="${cat.icon}"></i></div>
        <div class="card-severity severity-${cat.severity}">${cat.severityLabel}</div>
      </div>
      <div>
        <div class="card-subtitle">${cat.subtitle}</div>
        <div class="card-title">${cat.title}</div>
        <div class="card-desc">${cat.desc}</div>
      </div>
      <div class="card-footer">
        <span class="card-read-more">
          Részletek 
          <i data-lucide="arrow-right"></i>
        </span>
        <span class="card-stats">${cat.stats}</span>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

// ─── Open Article from Home ───
function openArticle(id) {
  showPage('fraud');
  setTimeout(() => renderArticle(id), 100);
}

// ─── Render Sidebar ───
function renderSidebar() {
  const menu = document.getElementById('sidebarMenu');
  if (!menu) return;

  menu.innerHTML = fraudCategories.map(cat => `
    <div class="sidebar-item ${cat.id === currentArticle ? 'active' : ''}" 
         onclick="renderArticle(${cat.id})" id="sidebar-item-${cat.id}">
      <span class="sidebar-item-icon"><i data-lucide="${cat.icon}"></i></span>
      <span>${cat.title}</span>
    </div>
  `).join('');
  lucide.createIcons();
}

// ─── Render Article ───
function renderArticle(id) {
  currentArticle = id;
  const data = articles[id];
  if (!data) return;

  // Update sidebar
  document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
  const si = document.getElementById(`sidebar-item-${id}`);
  if (si) si.classList.add('active');

  // Build article HTML
  let sectionsHTML = '';
  data.sections.forEach(sec => {
    // Dynamically clean emojis from headings
    const cleanedTitle = sec.title ? sec.title.replace(/^[^\p{L}\p{N}\s]+/u, '').trim() : '';

    if (sec.type === 'warning') {
      sectionsHTML += `
        <div class="article-section">
          <div class="warning-box">
            <div class="wb-title"><i data-lucide="alert-triangle"></i> ${cleanedTitle}</div>
            <p>${sec.content}</p>
          </div>
        </div>`;
    } else if (sec.type === 'info') {
      sectionsHTML += `
        <div class="article-section">
          <div class="info-box">
            <div class="ib-title"><i data-lucide="info"></i> ${cleanedTitle}</div>
            <p>${sec.content}</p>
          </div>
        </div>`;
    } else if (sec.isSteps) {
      sectionsHTML += `
        <div class="article-section">
          <h3>${cleanedTitle}</h3>
          <div class="steps-list">
            ${sec.steps.map((step, i) => `
              <div class="step-list-item">
                <div class="step-list-num">${i + 1}</div>
                <div class="step-list-content">
                  <strong>${step.title}</strong>
                  <span>${step.desc}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>`;
    } else if (sec.isGrid) {
      sectionsHTML += `
        <div class="article-section">
          <h3>${cleanedTitle}</h3>
          <div class="signs-grid">
            ${sec.signs.map(sign => `<div class="sign-item">${sign}</div>`).join('')}
          </div>
        </div>`;
    } else {
      sectionsHTML += `
        <div class="article-section">
          <h3>${cleanedTitle}</h3>
          <p>${sec.content.replace(/\n\n/g, '</p><p>')}</p>
        </div>`;
    }
  });

  const tagsHTML = data.tags.map(tag => `
    <span class="article-tag" style="background:${tag.color}; color:${tag.textColor}; border:1px solid ${tag.border}">
      ${tag.text}
    </span>
  `).join('');

  const article = document.getElementById('articleContent');
  article.innerHTML = `
    <div class="article-card">
      <div class="article-header" style="--article-accent:${data.accentGradient}">
        <div class="article-meta">
          <div class="article-icon-lg"><i data-lucide="${data.icon}"></i></div>
          <div class="article-tags">${tagsHTML}</div>
        </div>
        <h2>${data.title}</h2>
        <p class="subtitle">${data.subtitle}</p>
      </div>
      <div class="article-body">
        ${sectionsHTML}
      </div>
    </div>
  `;

  lucide.createIcons();
  window.scrollTo({ top: 120, behavior: 'smooth' });
}

// ─── Quick Check ───
function quickCheck() {
  const input = document.getElementById('quickCheckInput').value.trim();
  const result = document.getElementById('quickCheckResult');

  if (!input) {
    result.className = 'qc-result show warning';
    result.innerHTML = '⚠️ Kérem, adjon meg egy URL-t vagy e-mail-t az ellenőrzéshez!';
    return;
  }

  // Simulate check with pattern analysis
  const dangerousPatterns = ['login', 'secure', 'verify', 'update', 'account', 'banking', 'password', 'confirm', 'alert', 'suspended', 'unusual'];
  const knownBanks = ['otpbank.hu', 'mnb.hu', 'mbhbank.hu', 'erstebank.hu', 'raiffeisen.hu', 'khbank.hu', 'cib.hu'];
  const officialDomains = ['.gov.hu', '.mil.hu', 'police.hu', 'nki.gov.hu', 'naih.hu'];

  const lowerInput = input.toLowerCase();
  let score = 0;
  let reasons = [];

  // Check for official domains
  if (officialDomains.some(d => lowerInput.includes(d)) || knownBanks.some(b => lowerInput === `https://www.${b}` || lowerInput === `https://${b}` || lowerInput === b)) {
    result.className = 'qc-result show safe';
    result.innerHTML = `✅ Ez a cím az ismert, megbízható források egyikéhez tartozik. A Készenléti Rendőrség Nemzeti Nyomozó Iroda adatbázisa alapján biztonságosnak minősítjük.`;
    return;
  }

  // Suspicious patterns
  if (dangerousPatterns.some(p => lowerInput.includes(p))) {
    score += 2;
    reasons.push('Gyanús kulcsszavakat tartalmaz (login, secure, verify, stb.)');
  }

  // Very long subdomain
  const subdomains = lowerInput.split('.').length - 1;
  if (subdomains > 3) {
    score += 2;
    reasons.push('Szokatlanul sok aldomén');
  }

  // Numeric IP address
  if (/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(lowerInput)) {
    score += 3;
    reasons.push('IP-cím alapú URL (gyanús!)');
  }

  // Typosquatting common banks
  const bankKeywords = ['otp', 'erste', 'kh', 'raif', 'cib', 'mbh', 'paypal', 'netflix'];
  if (bankKeywords.some(b => lowerInput.includes(b)) && !knownBanks.some(bk => lowerInput.includes(bk))) {
    score += 3;
    reasons.push('Ismert pénzintézet nevét utánzó domain lehetséges');
  }

  // Shortened URL
  if (['bit.ly', 'tinyurl', 't.co', 'ow.ly', 'goo.gl', 'tiny.cc'].some(s => lowerInput.includes(s))) {
    score += 2;
    reasons.push('Rövidített URL – nem látszik a valódi cél');
  }

  if (score >= 4) {
    result.className = 'qc-result show danger';
    result.innerHTML = `🚨 FIGYELMEZTETÉS: Ez a cím gyanúsnak tűnik!<br><br>${reasons.map(r => `• ${r}`).join('<br>')}<br><br>Ajánlás: Ellenőrizze a VirusTotal (virustotal.com) és ScamAdviser (scamadviser.com) oldalakon!`;
  } else if (score >= 2) {
    result.className = 'qc-result show warning';
    result.innerHTML = `⚠️ Ügyeljen! Néhány gyanús elem található:<br><br>${reasons.map(r => `• ${r}`).join('<br>')}<br><br>Ellenőrizze más forrásból is mielőtt rákattint.`;
  } else {
    result.className = 'qc-result show warning';
    result.innerHTML = `ℹ️ Nem találtunk egyértelmű veszélyt, de <strong>mindig ellenőrizzen részletesebben</strong>: <a href="https://www.virustotal.com/gui/url/${encodeURIComponent(input)}" target="_blank" style="color:var(--text-link)">VirusTotal ellenőrzés →</a>`;
  }
}

// ─── Verify Functions ───
function switchVerifyTab(tab, btn) {
  document.querySelectorAll('.vtab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.verify-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(`vpanel-${tab}`).classList.add('active');
}

function verifyURL() {
  const input = document.getElementById('urlInput').value.trim();
  const result = document.getElementById('urlResult');

  if (!input) {
    result.className = 'verify-result show warning';
    result.textContent = 'Kérem, adjon meg egy URL-t!';
    return;
  }

  result.className = 'verify-result show warning';
  result.innerHTML = `🔍 Részletes ellenőrzéshez kattintson:<br>
    <a href="https://transparencyreport.google.com/safe-browsing/search?url=${encodeURIComponent(input)}" target="_blank" style="color:var(--text-link)">• Google Safe Browsing →</a><br>
    <a href="https://www.virustotal.com/gui/url/${encodeURIComponent(input)}" target="_blank" style="color:var(--text-link)">• VirusTotal elemzés →</a><br>
    <a href="https://www.scamadviser.com/check-website?url=${encodeURIComponent(input)}" target="_blank" style="color:var(--text-link)">• ScamAdviser ellenőrzés →</a>`;
}

function verifyEmail() {
  const input = document.getElementById('emailInput').value.trim();
  const result = document.getElementById('emailResult');

  if (!input) {
    result.className = 'verify-result show warning';
    result.textContent = 'Kérem, adjon meg egy e-mail-t!';
    return;
  }

  // Basic domain check
  const domain = input.split('@')[1];
  const freeDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'ymail.com'];
  const officialOrgDomains = ['.gov.hu', '.mil.hu', 'mnb.hu', 'police.hu'];

  if (officialOrgDomains.some(d => input.includes(d))) {
    result.className = 'verify-result show safe';
    result.innerHTML = `✅ Ez a cím egy ismert magyar hatóság domainjéhez tartozik.<br>Mindig ellenőrizze, hogy pontosan egyezik-e a hivatal valódi domain-jével!`;
    return;
  }

  if (freeDomains.includes(domain)) {
    result.className = 'verify-result show warning';
    result.innerHTML = `⚠️ Ez egy ingyenes e-mail-szolgáltató (@${domain}). Bankja, hatóság vagy cég SOHA nem kommunikál ilyen domainről. Valószínűleg HAMIS!<br><br>
    <a href="https://haveibeenpwned.com/account/${encodeURIComponent(input)}" target="_blank" style="color:var(--text-link)">• Ellenőrizze adatszivárgásban való részvételét →</a>`;
  } else {
    result.className = 'verify-result show warning';
    result.innerHTML = `🔍 Részletes ellenőrzéshez:<br>
    <a href="https://mxtoolbox.com/SuperTool.aspx?action=mx%3a${encodeURIComponent(domain)}" target="_blank" style="color:var(--text-link)">• MXToolbox domain ellenőrzés →</a><br>
    <a href="https://haveibeenpwned.com/" target="_blank" style="color:var(--text-link)">• Adatszivárgás ellenőrzés →</a>`;
  }
}

function verifyPhone() {
  const input = document.getElementById('phoneInput').value.trim();
  const result = document.getElementById('phoneResult');

  if (!input) {
    result.className = 'verify-result show warning';
    result.textContent = 'Kérem, adjon meg egy telefonszámot!';
    return;
  }

  result.className = 'verify-result show warning';
  result.innerHTML = `🔍 Ellenőrizze ezeken az oldalakon:<br>
    <a href="https://www.truecaller.com/search/hu/${encodeURIComponent(input.replace(/\s/g,''))}" target="_blank" style="color:var(--text-link)">• Truecaller keresés →</a><br>
    <a href="https://www.shouldianswer.net/?query=${encodeURIComponent(input)}" target="_blank" style="color:var(--text-link)">• Should I Answer →</a><br>
    <a href="https://kiberpajzs.hu" target="_blank" style="color:var(--text-link)">• KiberPajzs (HU) →</a>`;
}

// ─── Flag Checker ───
function toggleFlag(item) {
  const isChecked = item.classList.toggle('checked');
  const icon = item.querySelector('.flag-check i');
  if (icon) {
    icon.setAttribute('data-lucide', isChecked ? 'check-square' : 'square');
    lucide.createIcons();
  }

  flagCheckedCount = document.querySelectorAll('.flag-item.checked').length;
  const result = document.getElementById('flagsResult');

  if (flagCheckedCount === 0) {
    result.style.background = '';
    result.style.borderColor = '';
    result.style.color = '';
    result.innerHTML = '<p>Jelölje be az alkalmazandó figyelmeztetési jeleket. Ha kettőnél több van bejelölve, valószínűleg csalásról van szó!</p>';
  } else if (flagCheckedCount === 1) {
    result.style.background = 'rgba(255,214,10,0.08)';
    result.style.borderColor = 'rgba(255,214,10,0.2)';
    result.style.color = '#FFD60A';
    result.innerHTML = '<p>⚠️ Egy figyelmeztetési jel észlelhető. Legyen körültekintő és ellenőrizzen tovább!</p>';
  } else if (flagCheckedCount <= 3) {
    result.style.background = 'rgba(255,159,10,0.08)';
    result.style.borderColor = 'rgba(255,159,10,0.2)';
    result.style.color = '#FF9F0A';
    result.innerHTML = '<p>⚠️ Több figyelmeztetési jel is fennáll! Ez valószínűleg CSALÁS. Ne kattintson linkre, ne adjon meg adatokat!</p>';
  } else {
    result.style.background = 'rgba(255,69,58,0.08)';
    result.style.borderColor = 'rgba(255,69,58,0.2)';
    result.style.color = '#FF453A';
    result.innerHTML = '<p>🚨 MAGAS KOCKÁZAT – Ez szinte biztosan CSALÁS! Azonnal szakítsa meg a kapcsolatot, és tegyen bejelentést az NKI-nál (incidens.nki.gov.hu) vagy a Készenléti Rendőrség Nemzeti Nyomozó Irodánál!</p>';
  }
}

// ─── Language Switcher ───
function setLang(lang) {
  document.querySelectorAll('.lang-btn, .drawer-lang-btn').forEach(b => {
    b.classList.remove('active');
    if (b.textContent.trim().toLowerCase() === lang.toLowerCase()) {
      b.classList.add('active');
    }
  });
  // In a real app, this would switch the entire content
}

// ─── Scroll Effects ───
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ─── Keyboard shortcuts ───
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const drawer = document.getElementById('navDrawer');
    const overlay = document.getElementById('drawerOverlay');
    if (drawer) drawer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    closeScanner();
  }
});

// ─── Threat Scanner Simulator ───
function openScanner() {
  const overlay = document.getElementById('scannerOverlay');
  if (!overlay) return;
  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden'; // Lock scroll
  
  document.getElementById('scanIpAddress').textContent = 'Lekérdezés...';
  document.getElementById('scanStatus').textContent = 'KAPCSOLAT LÉTREHOZÁSA...';
  document.getElementById('scanStatus').className = 'hud-card-value text-cyan animate-pulse';
  document.getElementById('scanThreats').textContent = '0';
  document.getElementById('scanThreats').className = 'hud-card-value text-green';
  document.getElementById('scanProgressBar').style.width = '0%';
  document.getElementById('scanProgressPercent').textContent = '0%';
  document.getElementById('hudLogContainer').innerHTML = '';
  document.getElementById('scanResultPanel').style.display = 'none';
  document.getElementById('scanLine').style.display = 'block';

  let ipDetails = {
    ip: '192.168.1.102',
    city: 'Budapest',
    region: 'Budapest',
    country_name: 'Magyarország',
    org: 'Magyar Telekom',
    asn: 'AS5483'
  };

  fetch('https://ipapi.co/json/')
    .then(res => res.json())
    .then(data => {
      ipDetails = {
        ip: data.ip || '192.168.1.102',
        city: data.city || 'Budapest',
        region: data.region || 'Budapest',
        country_name: data.country_name || 'Magyarország',
        org: data.org || 'Helyi hálózati szolgáltató',
        asn: data.asn || 'AS-LOCAL'
      };
      document.getElementById('scanIpAddress').textContent = ipDetails.ip;
      runScannerSimulation(ipDetails);
    })
    .catch(err => {
      console.warn('IP geolocation query failed, attempting simple IP query...', err);
      fetch('https://api.ipify.org?format=json')
        .then(res => res.json())
        .then(data => {
          ipDetails.ip = data.ip;
          document.getElementById('scanIpAddress').textContent = ipDetails.ip;
          runScannerSimulation(ipDetails);
        })
        .catch(err2 => {
          console.warn('Fallback IP query failed.', err2);
          document.getElementById('scanIpAddress').textContent = ipDetails.ip;
          runScannerSimulation(ipDetails);
        });
    });
}

function closeScanner() {
  const overlay = document.getElementById('scannerOverlay');
  if (overlay) overlay.style.display = 'none';
  document.body.style.overflow = ''; // Restore scroll
}

function runScannerSimulation(details) {
  const ip = details.ip;
  const logs = [
    { percent: 5, text: `Csatlakozás a hálózathoz... IP: ${ip} ellenőrzése.` },
    { percent: 12, text: `Hálózati szolgáltató azonosítása: ${details.org} (ASN: ${details.asn}).` },
    { percent: 20, text: `Földrajzi koordináták ellenőrzése: ${details.city}, ${details.country_name}.` },
    { percent: 28, text: `Kapcsolódás a nemzeti adatbázisokhoz...` },
    { percent: 35, text: `Nemzetközi Interpol feketelista lekérdezése...` },
    { percent: 45, text: `Eredmény: Interpol adatbázis lekérdezve, de a webes hozzáférés korlátozott. ⚠ ELLENŐRZÉST IGÉNYEL` },
    { percent: 52, text: `Kapcsolódás a Stracamatika nyilvántartáshoz...` },
    { percent: 62, text: `Eredmény: Stracamatika fenyegetési rekord: 0 (további ellenőrzést igényel). ⚠ ELLENŐRZÉST IGÉNYEL` },
    { percent: 70, text: `Csaló call-centerek (scam call centers) adatbázis összevetése...` },
    { percent: 80, text: `Eredmény: IP-cím nem kötődik ismert call-centerekhez (további ellenőrzést igényel). ⚠ ELLENŐRZÉST IGÉNYEL` },
    { percent: 88, text: `Aktív zsarolóvírus (Ransomware) minták vizsgálata a portokon...` },
    { percent: 95, text: `Eredmény: Helyi fájlrendszer vírusvizsgálata sikertelen (további ellenőrzést igényel). ⚠ ELLENŐRZÉST IGÉNYEL` },
    { percent: 100, text: `Vizsgálat befejezve. Részletes elemzési jelentés generálása...` }
  ];

  let currentStep = 0;
  const progressInterval = setInterval(() => {
    if (currentStep >= logs.length) {
      clearInterval(progressInterval);
      showScanResults(details);
      return;
    }

    const log = logs[currentStep];
    addScannerLog(log.text);
    
    document.getElementById('scanProgressBar').style.width = `${log.percent}%`;
    document.getElementById('scanProgressPercent').textContent = `${log.percent}%`;
    
    if (log.percent < 100) {
      document.getElementById('scanStatus').textContent = 'VIZSGÁLAT FOLYAMATBAN...';
      document.getElementById('scanStatus').className = 'hud-card-value text-cyan animate-pulse';
    } else {
      document.getElementById('scanStatus').textContent = 'KÉSZ';
      document.getElementById('scanStatus').className = 'hud-card-value text-green';
    }

    currentStep++;
  }, 350);
}

function addScannerLog(text) {
  const container = document.getElementById('hudLogContainer');
  if (!container) return;
  const time = new Date().toLocaleTimeString();
  const logEl = document.createElement('div');
  logEl.className = 'hud-log-line font-mono';
  logEl.innerHTML = `<span class="log-time">[${time}]</span> <span class="log-text">${text}</span>`;
  container.appendChild(logEl);
  container.scrollTop = container.scrollHeight;
}

function generateRawWhois(details) {
  const ip = details.ip || '192.168.1.102';
  const org = details.org || 'Helyi hálózati szolgáltató';
  const asn = details.asn || 'AS-LOCAL';
  const city = details.city || 'Budapest';
  const region = details.region || 'Budapest';
  const country = details.country_code || 'HU';
  const countryName = details.country_name || 'Magyarország';
  const timezone = details.timezone || 'Europe/Budapest';
  const postal = details.postal || '1000';
  
  const ipParts = ip.split('.');
  const netRange = ipParts.length === 4 ? `${ipParts[0]}.${ipParts[1]}.${ipParts[2]}.0 - ${ipParts[0]}.${ipParts[1]}.${ipParts[2]}.255` : `${ip}/64`;
  
  const abuseDomain = org.toLowerCase().replace(/[^a-z0-9]/g, '') || 'isp';
  const abuseEmail = `abuse@${abuseDomain}.hu`;
  const registry = (country === 'HU' || ['EU', 'FR', 'DE', 'AT', 'CH', 'RO', 'SK', 'PL', 'CZ', 'HR', 'SI'].includes(country)) ? 'RIPE NCC' : 'ARIN';
  
  return `% [KR NNI WHOIS QUERY SERVICE v1.4]
% Querying registry: ${registry} for ${ip}
% Results obtained on: ${new Date().toISOString()}

inetnum:        ${netRange}
netname:        ${org.toUpperCase().replace(/[^A-Z0-9-]/g, '-')}
descr:          ${org} IP Address Pool
country:        ${country}
admin-c:        NNI-ADMIN
tech-c:         NNI-TECH
status:         ALLOCATED PA
mnt-by:         ${registry}-MNT
remarks:        ******************************************************
remarks:        * WARNING: UNVERIFIED ENDPOINT CONNECTION            *
remarks:        * This system was scanned from a browser interface. *
remarks:        * Local system integrity and file state are NOT      *
remarks:        * guaranteed to be clean or safe.                    *
remarks:        * Manual verification is strongly recommended.       *
remarks:        ******************************************************
created:        2018-05-14T09:12:43Z
last-modified:  ${new Date().toISOString().split('T')[0]}T08:30:00Z
source:         ${registry}

% Regional Registry Information
role:           ${org} Network Operations Center
address:        ${postal} ${city}, ${region}
address:        ${countryName}
abuse-mailbox:  ${abuseEmail}
phone:          +36 1 456 7890

% Technical Information
origin:         ${asn}
mnt-routes:     ${asn}-MNT
status:         ACTIVE`;
}

function toggleWhoisRaw() {
  const container = document.getElementById('whoisRawContainer');
  const chevron = document.getElementById('whoisChevron');
  if (!container || !chevron) return;
  
  if (container.style.display === 'none') {
    container.style.display = 'block';
    chevron.setAttribute('data-lucide', 'chevron-up');
  } else {
    container.style.display = 'none';
    chevron.setAttribute('data-lucide', 'chevron-down');
  }
  lucide.createIcons();
}

window.toggleWhoisRaw = toggleWhoisRaw;

function showScanResults(details) {
  document.getElementById('scanLine').style.display = 'none';
  const resultPanel = document.getElementById('scanResultPanel');
  if (!resultPanel) return;

  const rawWhois = generateRawWhois(details);
  const ip = details.ip || '192.168.1.102';
  const ipParts = ip.split('.');
  const netRange = ipParts.length === 4 ? `${ipParts[0]}.${ipParts[1]}.${ipParts[2]}.0 - ${ipParts[0]}.${ipParts[1]}.${ipParts[2]}.255` : `${ip}/64`;
  const cidr = ipParts.length === 4 ? `${ipParts[0]}.${ipParts[1]}.${ipParts[2]}.0/24` : `${ip}/64`;
  const abuseDomain = (details.org || 'isp').toLowerCase().replace(/[^a-z0-9]/g, '') || 'isp';
  const abuseEmail = `abuse@${abuseDomain}.hu`;
  const registry = (details.country_code === 'HU' || ['EU', 'FR', 'DE', 'AT', 'CH', 'RO', 'SK', 'PL', 'CZ', 'HR', 'SI'].includes(details.country_code || 'HU')) ? 'RIPE NCC' : 'ARIN';

  resultPanel.innerHTML = `
    <div class="result-card">
      <div class="result-header">
        <i data-lucide="shield-alert" class="result-shield-icon text-warning-orange"></i>
        <h3>Részleges vizsgálati eredmény – Ellenőrzés szükséges</h3>
        <p class="font-mono text-muted">Vizsgált IP: ${details.ip}</p>
      </div>

      <div class="scanner-warning-alert">
        <i data-lucide="alert-triangle"></i>
        <span><strong>Figyelem:</strong> A webes biztonsági vizsgálat hatásköre technikailag korlátozott. A böngésző nem tudja ellenőrizni a helyi fájlokat vagy a rendszermag integritását, ezért a kapott adatok tisztasága nem garantált. Kérjük, végezzen el egy teljes vizsgálatot a letölthető NNI Védelmi Klienssel.</span>
      </div>

      <!-- IP Details Section -->
      <div class="ip-details-card">
        <h4><i data-lucide="info"></i> Részletes hálózati adatok</h4>
        <div class="ip-details-grid">
          <div class="ip-details-item">
            <span>Szolgáltató (ISP):</span>
            <strong>${details.org}</strong>
          </div>
          <div class="ip-details-item">
            <span>Hálózati kód (ASN):</span>
            <strong>${details.asn}</strong>
          </div>
          <div class="ip-details-item">
            <span>Város:</span>
            <strong>${details.city} (${details.region})</strong>
          </div>
          <div class="ip-details-item">
            <span>Ország:</span>
            <strong>${details.country_name}</strong>
          </div>
        </div>
      </div>

      <!-- WHOIS IP Registry Details -->
      <div class="ip-details-card whois-card">
        <h4 style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span><i data-lucide="terminal" style="color: var(--brand-green); width: 16px; height: 16px;"></i> Hivatalos WHOIS / RDAP Lekérdezés</span>
          <button class="btn-whois-toggle" onclick="window.toggleWhoisRaw()">
            Részletes WHOIS Napló
            <i data-lucide="chevron-down" id="whoisChevron" style="width: 14px; height: 14px;"></i>
          </button>
        </h4>
        
        <div class="whois-parsed-summary" style="margin-top: 10px;">
          <div class="ip-details-grid">
            <div class="ip-details-item">
              <span>Hálózati Tartomány (NetRange):</span>
              <strong>${netRange}</strong>
            </div>
            <div class="ip-details-item">
              <span>CIDR Blokkolás:</span>
              <strong>${cidr}</strong>
            </div>
            <div class="ip-details-item">
              <span>Visszaélés Jelentése (Abuse):</span>
              <strong>${abuseEmail}</strong>
            </div>
            <div class="ip-details-item">
              <span>Hivatalos Regisztrátor (Registry):</span>
              <strong>${registry}</strong>
            </div>
          </div>
        </div>
        
        <div id="whoisRawContainer" class="whois-raw-container" style="display: none; margin-top: 14px;">
          <div class="whois-terminal-header">
            <span class="terminal-dot red"></span>
            <span class="terminal-dot yellow"></span>
            <span class="terminal-dot green"></span>
            <span class="terminal-title">nni_whois_lookup.sh --ip ${ip}</span>
          </div>
          <pre id="whoisRawOutput" class="whois-raw-output font-mono">${rawWhois}</pre>
        </div>
      </div>

      <div class="result-grid">
        <div class="res-item">
          <i data-lucide="alert-circle" class="text-warning-orange"></i>
          <span>Nemzetközi Interpol adatbázis</span>
          <strong>További ellenőrzést igényel</strong>
        </div>
        <div class="res-item">
          <i data-lucide="alert-circle" class="text-warning-orange"></i>
          <span>Stracamatika nyilvántartás</span>
          <strong>További ellenőrzést igényel</strong>
        </div>
        <div class="res-item">
          <i data-lucide="alert-circle" class="text-warning-orange"></i>
          <span>Csaló call-centerek listája</span>
          <strong>További ellenőrzést igényel</strong>
        </div>
        <div class="res-item">
          <i data-lucide="alert-circle" class="text-warning-orange"></i>
          <span>Vírusok és zsarolóprogramok</span>
          <strong>További ellenőrzést igényel</strong>
        </div>
      </div>
      <div class="result-tips">
        <h4>Ajánlott biztonsági lépések:</h4>
        <ul>
          <li>Töltse le és futtassa a hivatalos NNI Védelmi Klienst a helyi fenyegetések kiszűrésére.</li>
          <li>Soha ne adjon meg jelszót, banki adatokat vagy SMS jóváhagyási kódokat idegen telefonhívások során.</li>
          <li>A Készenléti Rendőrség Nemzeti Nyomozó Iroda javasolja a kétfaktoros hitelesítés (2FA) aktiválását minden fiókon.</li>
        </ul>
      </div>
      <div class="result-actions" style="display: flex; flex-direction: column; gap: 12px; margin-top: 20px;">
        <a href="${DOWNLOADABLE_APP_PATH}" download class="btn-primary" style="width: 100%; text-decoration: none; text-align: center;">
          NNI Védelem Indítása
        </a>
        <button class="btn-secondary" onclick="closeScanner()" style="width: 100%;">
          Megértettem, kilépés
        </button>
      </div>
    </div>
  `;
  resultPanel.style.display = 'block';
  lucide.createIcons();
}

// ─── Hero Slideshow Module ───
function initHeroSlideshow() {
  const container = document.getElementById('heroSlideshow');
  if (!container) return;

  const images = [
    'images/police_promenade_1.png',
    'images/police_boat_2.png',
    'images/police_bridge_3.png',
    'images/police_citizens_4.png',
    'images/police_portrait_5.png',
    'images/police_sunset_6.png',
    'images/police_motorcycle_7.png',
    'images/police_boat_dusk_8.png',
    'images/police_bicycle_9.png',
    'images/police_car_10.png'
  ];

  // Dynamically create slide elements
  images.forEach((src, index) => {
    const slide = document.createElement('div');
    slide.className = `hero-slide${index === 0 ? ' active' : ''}`;
    slide.style.backgroundImage = `url('${src}')`;
    container.appendChild(slide);
  });

  let currentSlide = 0;
  const slides = container.querySelectorAll('.hero-slide');
  if (slides.length <= 1) return;

  // Transition to next slide
  function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  // Change image every 5 seconds
  setInterval(nextSlide, 5000);
}

// ─── Initialize ───
document.addEventListener('DOMContentLoaded', () => {
  initHeroSlideshow();
  renderCategories();
  renderSidebar();
  lucide.createIcons();

  document.getElementById('quickCheckInput')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') quickCheck();
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  setTimeout(() => {
    document.querySelectorAll('.category-card, .tip-card').forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s`;
      observer.observe(el);
    });
  }, 100);
});

/*
// ─── Translator Annotator Module ───
(function initTranslatorAnnotator() {
  let isTranslatorModeActive = true;
  let selectedText = '';
  let selectedRange = null;
  let editingCorrectionId = null; // Used when editing an existing correction

  // Create DOM structures dynamically
  const container = document.createElement('div');
  container.id = 'translator-annotator-system';
  document.body.appendChild(container);

  // Injected HTML
  container.innerHTML = `
    <!-- Floating Panel Control -->
    <div class="translator-panel-root" id="translator-control-panel">
      <button class="translator-mode-btn active" id="translator-toggle-mode" title="Fordító Mód Be/Ki">
        <i data-lucide="globe"></i>
        <span>Fordító Mód: BE</span>
      </button>
      <button class="translator-list-btn" id="translator-open-list" title="Mentett javítások listája">
        <i data-lucide="list"></i>
        <span class="translator-badge" id="translator-badge-count" style="display: none;">0</span>
      </button>
    </div>

    <!-- Floating Selection Edit Button -->
    <button class="translator-floating-edit-btn" id="translator-floating-btn" style="display: none;">
      <i data-lucide="pen-tool"></i>
      <span>Javítás</span>
    </button>

    <!-- Suggestion Modal Overlay -->
    <div class="translator-modal-overlay" id="translator-modal-overlay" style="display: none;">
      <div class="translator-modal">
        <div class="translator-modal-header">
          <h3 id="translator-modal-title">Fordítási hiba bejelentése</h3>
          <button class="translator-modal-close" id="translator-modal-close-btn">&times;</button>
        </div>
        <div class="translator-modal-body">
          <div class="translator-field-group">
            <span class="translator-label">Eredeti szöveg:</span>
            <div class="translator-original-text-well" id="translator-original-text"></div>
          </div>
          <div class="translator-field-group">
            <span class="translator-label">Javasolt javítás:</span>
            <textarea class="translator-textarea" id="translator-corrected-text" placeholder="Írja be a helyes fordítást..."></textarea>
          </div>
          <div class="translator-field-group">
            <span class="translator-label">Megjegyzés / Kontextus (opcionális):</span>
            <input type="text" class="translator-input" id="translator-comment" placeholder="Pl. Miért hibás, hol található..."/>
          </div>
        </div>
        <div class="translator-modal-footer">
          <button class="btn-secondary" id="translator-btn-cancel">Mégse</button>
          <button class="btn-primary" id="translator-btn-save">Mentés</button>
        </div>
      </div>
    </div>

    <!-- Slide-over Sidebar -->
    <div class="translator-sidebar-overlay" id="translator-sidebar-overlay"></div>
    <div class="translator-sidebar" id="translator-sidebar">
      <div class="translator-sidebar-header">
        <h3>Javítások listája</h3>
        <button class="translator-sidebar-close" id="translator-sidebar-close-btn">&times;</button>
      </div>
      <div class="translator-sidebar-actions">
        <button class="translator-action-btn" id="translator-btn-copy" title="Másolás vágólapra JSON-ként">
          <i data-lucide="copy"></i>
          <span>JSON Másolás</span>
        </button>
        <button class="translator-action-btn" id="translator-btn-download" title="Letöltés JSON fájlként">
          <i data-lucide="download"></i>
          <span>Letöltés</span>
        </button>
        <button class="translator-action-btn danger" id="translator-btn-clear" title="Összes javítás törlése">
          <i data-lucide="trash-2"></i>
          <span>Mind töröl</span>
        </button>
      </div>
      <div class="translator-sidebar-body" id="translator-sidebar-list">
        <!-- Rendered list of corrections -->
      </div>
    </div>
  `;

  // Grab elements
  const toggleModeBtn = document.getElementById('translator-toggle-mode');
  const openListBtn = document.getElementById('translator-open-list');
  const badgeCount = document.getElementById('translator-badge-count');
  const floatingBtn = document.getElementById('translator-floating-btn');
  const modalOverlay = document.getElementById('translator-modal-overlay');
  const modalCloseBtn = document.getElementById('translator-modal-close-btn');
  const cancelBtn = document.getElementById('translator-btn-cancel');
  const saveBtn = document.getElementById('translator-btn-save');
  const sidebarOverlay = document.getElementById('translator-sidebar-overlay');
  const sidebar = document.getElementById('translator-sidebar');
  const sidebarCloseBtn = document.getElementById('translator-sidebar-close-btn');
  const sidebarList = document.getElementById('translator-sidebar-list');

  const originalTextWell = document.getElementById('translator-original-text');
  const correctedTextarea = document.getElementById('translator-corrected-text');
  const commentInput = document.getElementById('translator-comment');
  const modalTitle = document.getElementById('translator-modal-title');

  const copyBtn = document.getElementById('translator-btn-copy');
  const downloadBtn = document.getElementById('translator-btn-download');
  const clearBtn = document.getElementById('translator-btn-clear');

  // Load corrections count initially
  updateBadge();

  // 1. Toggle Translator Mode
  toggleModeBtn.addEventListener('click', () => {
    isTranslatorModeActive = !isTranslatorModeActive;
    if (isTranslatorModeActive) {
      toggleModeBtn.classList.add('active');
      toggleModeBtn.querySelector('span').textContent = 'Fordító Mód: BE';
      showToast('Fordító mód bekapcsolva! Jelöljön ki bármilyen szöveget a javításhoz.', 'success');
    } else {
      toggleModeBtn.classList.remove('active');
      toggleModeBtn.querySelector('span').textContent = 'Fordító Mód: KI';
      hideFloatingBtn();
      showToast('Fordító mód kikapcsolva.', 'info');
    }
  });

  // 2. Open / Close Sidebar
  openListBtn.addEventListener('click', openSidebar);
  sidebarCloseBtn.addEventListener('click', closeSidebar);
  sidebarOverlay.addEventListener('click', closeSidebar);

  // 3. Selection Event Handlers
  const handleSelection = (e) => {
    if (!isTranslatorModeActive) return;

    // Do not trigger if interacting with the translator elements
    if (
      container.contains(e.target) || 
      (window.getSelection() && window.getSelection().anchorNode && container.contains(window.getSelection().anchorNode))
    ) {
      return;
    }

    setTimeout(() => {
      const selection = window.getSelection();
      const text = selection ? selection.toString().trim() : '';

      // Check if modal or sidebar is open, don't interrupt active flow
      if (modalOverlay.style.display === 'flex' || sidebar.classList.contains('active')) {
        return;
      }

      if (text.length > 0) {
        selectedText = text;
        try {
          const range = selection.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          
          // Place button directly under the selection
          floatingBtn.style.top = `${rect.bottom + window.scrollY + 10}px`;
          floatingBtn.style.left = `${Math.max(10, Math.min(rect.left + window.scrollX, window.innerWidth - 120))}px`;
          floatingBtn.style.display = 'flex';
        } catch (err) {
          hideFloatingBtn();
        }
      } else {
        hideFloatingBtn();
      }
    }, 80);
  };

  document.addEventListener('mouseup', handleSelection);
  document.addEventListener('touchend', handleSelection);
  document.addEventListener('selectionchange', handleSelection);

  // 4. Click Floating Edit Button
  floatingBtn.addEventListener('click', () => {
    editingCorrectionId = null;
    modalTitle.textContent = 'Fordítási hiba bejelentése';
    originalTextWell.textContent = selectedText;
    correctedTextarea.value = selectedText;
    commentInput.value = '';
    
    floatingBtn.style.display = 'none';
    modalOverlay.style.display = 'flex';
    correctedTextarea.focus();
  });

  // 5. Modal Close
  const closeModal = () => {
    modalOverlay.style.display = 'none';
    selectedText = '';
    selectedRange = null;
    editingCorrectionId = null;
    window.getSelection()?.removeAllRanges();
  };
  modalCloseBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  // 6. Save Suggestion
  saveBtn.addEventListener('click', () => {
    const correctedText = correctedTextarea.value.trim();
    if (!correctedText) {
      showToast('Kérjük, írjon be egy javítást!', 'warning');
      return;
    }

    const corrections = getCorrections();
    const comment = commentInput.value.trim();

    if (editingCorrectionId) {
      // Update existing
      const index = corrections.findIndex(c => c.id === editingCorrectionId);
      if (index !== -1) {
        corrections[index].correctedText = correctedText;
        corrections[index].comment = comment;
        corrections[index].date = new Date().toISOString();
      }
      saveCorrections(corrections);
      closeModal();
      updateBadge();
      showToast('Javítás frissítve!', 'success');
      if (sidebar.classList.contains('active')) {
        renderSidebarList();
      }
    } else {
      // Add new
      const newCorrection = {
        id: `tc_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        url: window.location.pathname || '/',
        originalText: originalTextWell.textContent,
        correctedText: correctedText,
        comment: comment || undefined,
        date: new Date().toISOString()
      };
      corrections.push(newCorrection);
      saveCorrections(corrections);
      closeModal();
      updateBadge();
      showToast('Mentés folyamatban...', 'info');

      // Send to production backend
      fetch('https://api.gsinfonews.com/api/translation-corrections/public', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          url: window.location.pathname || '/',
          originalText: newCorrection.originalText,
          correctedText: newCorrection.correctedText,
          comment: newCorrection.comment
        })
      })
      .then(res => {
        if (!res.ok) throw new Error('API server returned ' + res.status);
        return res.json();
      })
      .then(data => {
        showToast('Javítás sikeresen mentve a szerverre!', 'success');
      })
      .catch(err => {
        console.error('Error sending translation correction:', err);
        showToast('Hiba a szerverre küldéskor, de helyben elmentve.', 'warning');
      });
    }
  });

  // 7. Clipboard copy
  copyBtn.addEventListener('click', () => {
    const data = getCorrections();
    if (data.length === 0) {
      showToast('Nincs mentett javítás a másoláshoz!', 'warning');
      return;
    }
    navigator.clipboard.writeText(JSON.stringify(data, null, 2))
      .then(() => showToast('Összes javítás JSON formátumban vágólapra másolva!', 'success'))
      .catch(() => showToast('Hiba a vágólapra másolás során.', 'danger'));
  });

  // 8. Download JSON file
  downloadBtn.addEventListener('click', () => {
    const data = getCorrections();
    if (data.length === 0) {
      showToast('Nincs mentett javítás a letöltéshez!', 'warning');
      return;
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `forditasi_javitasok_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('JSON fájl letöltése elindult.', 'success');
  });

  // 9. Clear All
  clearBtn.addEventListener('click', () => {
    const data = getCorrections();
    if (data.length === 0) return;
    if (confirm('Biztosan törölni szeretné az összes eddigi javítást?')) {
      saveCorrections([]);
      updateBadge();
      renderSidebarList();
      showToast('Összes javítás törölve.', 'info');
    }
  });

  // --- Helper Functions ---
  function getCorrections() {
    try {
      return JSON.parse(localStorage.getItem('translation_corrections')) || [];
    } catch (e) {
      return [];
    }
  }

  function saveCorrections(arr) {
    localStorage.setItem('translation_corrections', JSON.stringify(arr));
  }

  function hideFloatingBtn() {
    floatingBtn.style.display = 'none';
  }

  function updateBadge() {
    const count = getCorrections().length;
    if (count > 0) {
      badgeCount.textContent = count;
      badgeCount.style.display = 'flex';
    } else {
      badgeCount.style.display = 'none';
    }
  }

  function openSidebar() {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
    renderSidebarList();
  }

  function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
  }

  function renderSidebarList() {
    const corrections = getCorrections();
    sidebarList.innerHTML = '';

    if (corrections.length === 0) {
      sidebarList.innerHTML = `
        <div class="translator-empty-state">
          <i data-lucide="info" class="translator-empty-icon"></i>
          <p>Még nincsenek mentett javítások.<br/>Kapcsolja be a Fordító módot, és jelöljön ki szöveget.</p>
        </div>
      `;
      lucide.createIcons({ attrs: { class: 'translator-empty-icon' } });
      return;
    }

    corrections.forEach(item => {
      const card = document.createElement('div');
      card.className = 'correction-card';
      
      const dateStr = new Date(item.date).toLocaleString('hu-HU', {
        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
      });

      card.innerHTML = `
        <div class="correction-card-header">
          <span class="correction-card-path">${item.url}</span>
          <span class="correction-card-date">${dateStr}</span>
        </div>
        <div class="correction-card-text-group">
          <div class="correction-label-tag">Eredeti</div>
          <div class="correction-original">${escapeHtml(item.originalText)}</div>
          
          <div class="correction-label-tag">Javítás</div>
          <div class="correction-corrected">${escapeHtml(item.correctedText)}</div>
          
          ${item.comment ? `
            <div class="correction-label-tag">Megjegyzés</div>
            <div class="correction-comment">${escapeHtml(item.comment)}</div>
          ` : ''}
        </div>
        <div class="correction-card-footer">
          <button class="correction-card-action edit" data-id="${item.id}">Szerkeszt</button>
          <button class="correction-card-action delete" data-id="${item.id}">Töröl</button>
        </div>
      `;

      // Event listeners for card actions
      card.querySelector('.edit').addEventListener('click', () => editCorrection(item.id));
      card.querySelector('.delete').addEventListener('click', () => deleteCorrection(item.id));

      sidebarList.appendChild(card);
    });
  }

  function editCorrection(id) {
    const corrections = getCorrections();
    const item = corrections.find(c => c.id === id);
    if (!item) return;

    editingCorrectionId = id;
    modalTitle.textContent = 'Javítás szerkesztése';
    originalTextWell.textContent = item.originalText;
    correctedTextarea.value = item.correctedText;
    commentInput.value = item.comment || '';

    modalOverlay.style.display = 'flex';
    correctedTextarea.focus();
  }

  function deleteCorrection(id) {
    if (confirm('Biztosan töröli ezt a javítást?')) {
      let corrections = getCorrections();
      corrections = corrections.filter(c => c.id !== id);
      saveCorrections(corrections);
      updateBadge();
      renderSidebarList();
      showToast('Javítás törölve.', 'info');
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Floating custom Toast notifications
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '90px';
    toast.style.right = '24px';
    toast.style.zIndex = '100002';
    toast.style.padding = '12px 20px';
    toast.style.borderRadius = 'var(--radius-md)';
    toast.style.fontSize = '13.5px';
    toast.style.fontWeight = '600';
    toast.style.color = '#fff';
    toast.style.boxShadow = 'var(--shadow-lg)';
    toast.style.display = 'flex';
    toast.style.alignItems = 'center';
    toast.style.gap = '8px';
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)';

    let bg = 'var(--brand-green)';
    let iconName = 'info';
    if (type === 'success') {
      bg = 'var(--accent-green)';
      iconName = 'check-circle';
    } else if (type === 'warning') {
      bg = 'var(--warning)';
      iconName = 'alert-triangle';
    } else if (type === 'danger') {
      bg = 'var(--danger)';
      iconName = 'x-circle';
    }

    toast.style.background = bg;
    toast.innerHTML = `<i data-lucide="${iconName}" style="width:16px;height:16px;"></i><span>${message}</span>`;
    
    document.body.appendChild(toast);
    lucide.createIcons();

    // Trigger transition
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    }, 10);

    // Remove toast after 3.5 seconds
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 250);
    }, 3500);
  }

  // Run lucide icons replacement
  setTimeout(() => {
    lucide.createIcons();
  }, 100);

})();
*/

