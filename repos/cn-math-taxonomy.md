# cn-math-taxonomy — Çin K–12 müfredatına hizalı 13 derslik JSON bilgi grafiği, ön koşul ağı ve soru bankası

**Repo:** https://github.com/xiaoyang111222/cn-math-taxonomy · **Dil:** Python · **Lisans:** CC BY-NC 4.0 (API'de NOASSERTION; LICENSE ve package.json CC BY-NC 4.0 diyor)

## Ne işe yarar?
Çin'deki ilk ve orta öğretim (1–12. sınıf) için 13 dersin (matematik, Çince, İngilizce, fizik, kimya, biyoloji, tarih, coğrafya, siyaset, ahlak-hukuk, fen, yapay zekâ okuryazarlığı, programlama) öğrenme noktalarını, aralarındaki "önce bunu bil" (ön koşul) bağlarını ve her nokta için soruları JSON olarak sunar. Resmî müfredat standartlarına ve People's Education Press (PEP) / birleştirilmiş baskı ders kitaplarının bölüm sırasına göre etiketlenmiştir; Şanghay (沪教), Jiangsu, Beijing gibi farklı kitap baskıları için eşleme dosyaları içerir. Veri setinin yanında doğrulama betikleri, testler ve docs bulunur; web sitesi/diagnostik uygulamasının kaynak kodu 25 Kasım 2026'da özel bir depoya taşınmıştır.

## Kullanım alanları
- Çince K–12 içeriği için alıştırma/quiz uygulamasında öğrenme haritası ve "eksik ön koşulu bul" tanı akışı
- Eğitim analitiği ve öğrenme yolu (learning path) önerisi: `dependencies.json` üzerinden topolojik sıralama, eksik kavram tespiti
- LLM/RAG tabanlı öğretmen asistanına ders, sınıf ve bölüm etiketiyle yapılandırılmış müfredat bağlamı beslemek
- Kendi soru bankanı veya kitap eşlemesini ekleyip mevcut 4.422 noktalık grafiğe bağlamak (`mappings/`, `id-aliases.json`, `scripts/validate.py`)
- Çin müfredat standartlarıyla hizalama araştırması: 1.158 müfredat maddesi ve her noktadaki `standards` referansları
- Türev veri seti/araştırma için Citation.cff ile atıf yapılabilir, sürümlü veri paketi (release zip)

## Avantajlar
- Geniş ve güncel kapsam: 4.422 öğrenme noktası, 7.077 ön koşul bağı (3.811 `hard`, 3.266 `soft`), 17.856 soru, 13 ders, 1.158 müfredat maddesi; matematik tek başına 883 nokta ve 3.700 soru
- Saf JSON + standart kütüphaneyle çalışan Python araç zinciri: `python3 scripts/validate.py` döngü, tekrar kenar, öksüz düğüm ve müfredat referansı kontrolü yapar; `npm test` veri testleri + soru doğrulama + doc sayı kontrolünü koşturur
- Şeffaf kaynak ve sınırlama dokümantasyonu: hangi kitap hacminin resmî kaynaktan doğrulandığı, hangisinin üçüncü taraf/doğrulanmamış olduğu README ve docs'ta tek tek yazılı; `CHANGELOG.md` tarihsel id değişikliklerini izliyor
- Kararlı kimlikler ve ders bazlı ayırma: `cnm_`, `cne_`, `cnc_`, `cna_` gibi önekler, `id-aliases.json` ile eski id eşlemeleri, soruların derse göre bölünmüş hâli (`data/questions/`)
- Sürümlü veri paketleri: `v2026.12.11` gibi tarihli tag'ler ve ~5,7 MB zip release; site kodu ayrılsa da veri tek başına kullanılabilir
- Aktif geliştirme: neredeyse her gün veri commit'i, CI (`ci.yml`), issue/PR şablonları, katkı rehberi ve aktif topluluk ilgisi (11.373 yıldız, 3.076 fork)

## Dezavantajlar
- **Lisans kısıtı:** CC BY-NC 4.0; ticari kullanım (ücretli uygulama/kurs, kurumsal ücretli hizmet) için ayrı izin gerekiyor. Açık issue #18'de bir kullanıcı ücretsiz WeChat mini-programı için uygunluk sormuş; ticari kullanmayı planlıyorsan hukuki netlik yok
- **İnsan denetimi yok:** README açıkça söylüyor: ön koşul bağları, `hard`/`soft` ayrımı, soru zorluğu ve çeldiriciler AI üretimi ve öğretmen/öğrenci verisiyle doğrulanmamış; sorular öğretmen onayından geçmemiş
- **Veri seti ağırlıklı depo:** 2026-11-25'teki ayrılmadan sonra web sitesi/diagnostik kodu burada yok (özel depo); siteyi yeniden üretmek isteyen hazır uygulama bulamaz, yalnızca veri + veri betikleri var
- **Açıklama/metin tutarsızlığı:** GitHub açıklaması hâlâ "11 ders, 4.234 nokta, 6.671 bağ, 17.104 soru" diyor; README ve `package.json` ise 13 ders / 4.422 / 7.077 / 17.856. Sayıları kaynaktan (dosyalardan) doğrulamak gerekiyor
- **Kapsam ve doğruluk boşlukları:** bazı kitap hacimleri (ör. 9. sınıf 2. dönem, bazı ilkokul ciltleri) üçüncü taraf kaynaktan, "resmî değil, doğrulanacak"; lise matematik A baskısı taslak ve doğrulama sonrası değişebilir; Çin dışı K–12 içerikleri kapsamıyor
- **Dil ve hedef kitle:** içerik, dokümanlar ve commit mesajları ağırlıklı Çince; Türkçe/İngilizce kullanım için alan çevirisi ve eşleme emeği gerekir. Soru başına 4–5 soru sınırlı bir banka; tanıda en fazla 2 soru soruluyor, tam ölçme aracı değil
- Çok sayıda açık PR birikmiş (14 açık issue/PR'nin çoğu PR); katkı kabulü yavaş olabilir. Depo 369 commit'in 357'si tek yazar

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **11.373** · Fork: **3.076** · Açık issue/PR: **14** · Son commit: 2026-12-21 · Son sürüm: **v2026.12.11** (2026-12-11)
- **Canlı ek:** Açılış 2026-10-18 · Son push 2026-12-21 · 369 commit · 57 izleyici · GitHub lisans alanı NOASSERTION, LICENSE dosyası CC BY-NC 4.0 · CI: `ci.yml` var
- Değerlendirme: **aktif** — 2 ayda 11.373 yıldız; veri neredeyse günlük güncelleniyor, tarihli release'ler çıkıyor, CI ve testler mevcut; ancak içerik denetimi ve kapsam boşlukları devam ediyor.

## Best practices
- **Senaryo: kendi sınav/quiz uygulamana Çin müfredatı haritası eklemek** → `gh api repos/xiaoyang111222/cn-math-taxonomy/releases/latest` ile tarihli zip'i indir, `data/topics.json` + `data/dependencies.json` + `data/questions/<ders>.json` dosyalarını al; `main` dalı release'ten daha yeni olabilir, üretimde tag'li sürümü sabitle.
- **Senaryo: veri bütünlüğünü doğrulamak** → repo kökünde `python3 scripts/validate.py` çalıştır; ticari/üretim öncesi `npm test` (validate + `check_figures` + `verify_questions` + `check_doc_numbers`) çalıştır. Sadece standart kütüphane gerekir.
- **Senaryo: "bu öğrenci neden zorlanıyor?" tanısı** → bir `topicId` seç, `dependencies.json`'da `topicId`'ye gelen `prerequisiteId`'leri topla, `hard` kenarları önceliklendir; örnek README'de: `cnm_221` (配方法) için ön koşullar. Grafikte `root_reason` olan kök düğümlerden başla.
- **Senaryo: farklı ders kitabı baskısını eşlemek** → `data/mappings/` altındaki varyant dosyalarını (ör. `hukeji-math-junior.json`, `beijing-math.json`) incele, kendi baskını `docs/edition-mappings.md` kurallarına göre ekle; yeni id uydurma, `id-aliases.json` ile geriye uyumu koru.
- **Senaryo: ticari ürün planı** → CC BY-NC 4.0 nedeniyle önce issue üzerinden veya README'deki e-posta/X ile yazılı izin al; alternatif olarak açık lisanslı türevlere bak (lisanslarını kendin doğrula).

## Alternatifler
- **sijie-yin/pure-math-taxonomy** — Bu depodan türetilmiş, matematik/Çince/İngilizce/fizik odaklı "temiz" sürüm; daha küçük ve sade veriyle başlamak istiyorsan (açıklamasında upstream'i "MIT" diye anıyor; bu repodaki lisans CC BY-NC 4.0, türev lisansı kullanmadan önce doğrula)
- **haojing8312/cn-k12-math-knowledge-graph** — Yalnız 1–9. sınıf Çin matematik ön koşul grafiği ve 3B gezinti isteyene daha odaklı seçenek
- **os-taxonomy (açık K–12 müfredat grafiği)** — Çin dışı (uluslararası) müfredat ve İngilizce içerik gerekiyorsa bu Çin odaklı veri seti yerine bakılmalı
- **Kendi veri setin + `validate.py` kalıbı** — Lisans/ticari kullanım tamamen senin kontrolünde olsun istiyorsan: topoloji kurallarını bu repodaki doğrulama yaklaşımından esinlenip kendi içeriğini üret
- **Khan Academy / EdGraph türü ticari müfredat servisleri** — Hazır API ve öğretmen denetimli içerik önceliksli; bu repodaki AI üretimi veriyi doğrulamak istemeyen ekipler için

## Karar özeti
- ✅ **Kullan:** Çince K–12 içeriği için bilgi grafiği/ön koşul verisi arıyorsan; bütçesi sıfır, JSON tabanlı, kendi denetimini yapacak teknik ekip varsa; ticari olmayan araştırma, prototip, eğitim aracı veya LLM RAG bağlamı kuracaksan; tarihli sürüm ve doğrulama betikleriyle şeffaf kaynak istiyorsan.
- ❌ **Kullanma:** Ücretli uygulama/kurs gibi ticari kullanım düşünüyorsan (CC BY-NC 4.0, ayrı izin şart); öğretmen onaylı, hazır soru bankasını olduğu gibi üretime alacaksan; Türkçe/İngilizce hazır müfredat arıyorsan; hazır web/diagnostik uygulama kodu bekliyorsan (özel depoya taşındı); düşük yıldız/az bilinen farklı bir proje arıyorsan bu proje 11 bin yıldızlı ve topluluk ilgisi yüksek.
