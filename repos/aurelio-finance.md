# aurelio-finance — Kendi bilgisayarında çalışan, net değer ve portföy odaklı kişisel finans uygulaması (isteğe bağlı AI danışmanlı)

**Repo:** https://github.com/LosaLosSantos/aurelio-finance · **Dil:** Python (backend) + TypeScript (frontend) · **Lisans:** MIT

## Ne işe yarar?
Aurelio, kayıtlarını senin bilgisayarında (tek bir SQLite dosyasında) tutan bir servet yönetimi ve finansal planlama uygulamasıdır. Banka/broker varlıklarını, portföyünü (maliyet, kazanç, temettü), ETF'lerin gerçek içeriğini (look-through), borç/gayrimenkul ve nakit akışını tek yerde toplar. İsteğe bağlı AI danışman ("Ask Aurelio"), kendi OpenRouter anahtarınla çalışır ve her değişiklik önerisini onay kartı olarak sunar.

**Depo yapısı.** [İncelenen sürümde](https://github.com/LosaLosSantos/aurelio-finance/tree/5c4d41bc6106746c5e9075d3c7895abb54391eec) GitHub tarafından listelenen 451 dosyanın 6 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `backend/` (246), `frontend/` (174) ve `wiki/` (18). `backend/` altında en sık görülen uzantıların dağılımı 239 `.py`, 1 `.example` ve 1 `.ini`. Test adlandırmasına uyan 194 kaynak dosyası arasında [backend/tests/test_fx.py](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/backend/tests/test_fx.py) ve [backend/tests/conftest.py](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/backend/tests/conftest.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/.github/workflows/ci.yml) ve [.github/workflows/publish-wiki.yml](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/.github/workflows/publish-wiki.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Net değer takibi: bankalar, brokerlar, nakit ve borçların tek ekranda toplanması
- Portföy takibi: pozisyon maliyeti, kâr/zarar, temettüler
- ETF X-ray: fonların ülke, sektör, şirket ve para birimi kırılımı; fon çakışması analizi
- Finansal planlama: düzenli yatırımlar, ev/borç planları, tasarruf oranı, hedeflerin gerektirdiği getiri
- AI danışmanlık: kayıtlarından yanıtlayan sohbet, web aramalı analiz; "analist + sırdaş" tartışması ve sentez
- Gizlilik odaklı kullanım: AI'yı hiç açmadan tamamen yerel takip

## Avantajlar
- Kayıtlar tamamen yerelde; tek `data.db` dosyası kolay yedeklenir, bulut bağımlılığı yok
- MIT lisans; `./start.sh --demo` ile icat edilmiş veride sıfır riskli deneme imkânı, macOS/Linux/Windows desteği
- AI opsiyonel ve maliyet şeffaflığı yüksek: README, soru başına $0.007–$0.64 arası gerçek ölçüm tablosu veriyor
- Klasik bütçe uygulamalarından farklı konumlanma: bütçe değil, servet/portföy + ETF içerik analizi
- Dokümantasyon ciddi: wiki rehberleri + "How Aurelio reasons" (14 KB) anlatım dokümanı; CI, pytest ve npm test mevcut
- Kurulum ve güncelleme basit: `git clone` + tek script; şema değişiminden önce otomatik veritabanı kopyası

## Dezavantajlar
- Çok genç proje: repo 6 Ekim 2026'da açıldı (9 günlük), 0 release var; veri şeması/API değişebilir, olgunluk kanıtı yok
- Tek geliştirici (bus factor ≈ 1): "Loris" adlı bireysel hesaplar yürütüyor; topluluk katkısı henüz görünmüyor
- "Yerel" yalnızca depolama için geçerli: AI açıkken finansal kayıtlar OpenRouter üzerinden model sağlayıcılarına gider — depolama ve AI işleme ayrı güven sınırları
- AI kullanımı ücretli (kendi OpenRouter bakiyesi); varsayılan model Claude Opus 5.5 pahalı, bir analiz ~$0.64
- Kurulum geliştirici dostu (Node 22+, uv, git); Docker imajı/paketli sürüm yok, teknik olmayan kullanıcı zorlanır
- Piyasa verisi kaynağı README'de net anlatılmıyor; veri sağlayıcı limitleri/ücretleri ileride sorun çıkarabilir
- Banka entegrasyonu yok: veriler elle giriliyor
- 3.4k yıldızın neredeyse tamamı son 9 günde geldi — viral sıçrama, olgunluk değil

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **332** · Fork: **46** · Açık issue/PR: **0** · Son commit: **2026-10-30** · Son sürüm: **yok** · Son push: 2026-10-30 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — son commit ve son push 30 Ekim 2026 (2026-10-30), sürüm yok ve açık issue/PR 0; 332 yıldız/46 fork ile iki aydır geliştirme durmuş.

## Best practices
- **Aurelio'yu değerlendirmek isteyen yeni kullanıcı:** `./start.sh --demo` ile icat edilmiş hanede dene; kendi verini girmeden arayüz ve rakamlara güvenip güvenemeyeceğine karar ver.
- **Gizliliği en üstte tutmak isteyen:** OpenRouter anahtarı hiç ekleme; AI bölümünü kapalı tut, sadece yerel net değer/portföy takibi için kullan.
- **AI'yı maliyet bilinciyle kullanmak isteyen:** Rutin sorular için sohbette ucuz model seç, pahalı analizi haftada bir gibi seyrek çalıştır; README'deki maliyet tablosunu bütçe referansı al.
- **Kendi gerçek verisiyle kullanan:** `backend/data.db`'yi düzenli yedekle (git'e ekleme); otomatik güncelleme öncesi kopya alınsa da yedeği sen de tut.
- **ETF yatırımcısı:** Look-through ekranıyla fon çakışması kontrolü yap; Finary benzeri ücretli araçların yerel alternatifi olarak değerlendir.
- **Erken benimseyen:** Tek ve birincil finans aracı yapma; önce paralel kullan, sürüm çıkışlarını takip ederek geçiş yap.

**Uygulama örneği.** İki deneme hesabı arasındaki aktarımı örnek veriyle kaydedin. Toplam varlık değişmeden hesap bakiyelerinin ters yönde hareket etmesini bekleyin. Aynı işlemi tekrar içe aktarıp çift kayıt oluşmadığını doğrulayın.

İlgili kaynak — [backend/pyproject.toml](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/backend/pyproject.toml).

## Alternatifler
- **Ghostfolio** — olgun, self-hosted portföy takibi; AI sohbet ve harcama takibi istemiyorsan
- **Wealthfolio** — masaüstü (Tauri) portföy uygulaması; daha basit kurulum, AI'sız yerel deneyim
- **Portfolio Performance** — ücretsiz masaüstü araç; Avrupa ETF analizinde kanıtlanmış, self-host gerektirmez
- **Firefly III / Actual Budget** — asıl ihtiyaç günlük bütçe/harcama takibiyse
- **Finary (ticari)** — kurulumla uğraşmadan barındırılan "net worth + AI" deneyimi istiyorsan

## Karar özeti
- ✅ **Kullan:** Verin yerelde kalsın isteyen, net değer + ETF/portföy odaklı, AI danışmanı merak eden ve erken benimsemeye/geri bildirim vermeye açık teknik kullanıcılar; demo ve kişisel deneme için ideal.
- ❌ **Kullanma:** Kalıcı finans kaydını tek araca emanet etmek isteyenler (çok genç, sürüm yok), AI dahil her şeyin lokal kalmasını isteyenler (AI buluta kayıt gönderir), asıl ihtiyacı bütçe takibi olanlar (Firefly III/Actual Budget), kurulumla uğraşmak istemeyenler.
- ↻ **2026-12-03 kontrolü:** yıldız 3.372 → **338**, fork 448 → **68** (−%90). Repo adı ve URL aynı; nedeni API'den anlaşılamıyor (olası GitHub yıldız/fork temizliği ya da analizdeki sayının hatalı olması). Karar maddeleri değiştirilmedi; sayıyı doğrulamadan kullanma.
