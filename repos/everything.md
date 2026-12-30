# everything — Puter'in tescilli yazılımların yerine geçecek 50+ açık kaynak uygulamayı tek monorepoda topladığı iddialı koleksiyon

**Repo:** https://github.com/HeyPuter/everything · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Puter ekibinin "dünyanın yazılımını sıfırdan yeniden yazıp açık kaynağa açma" iddiasıyla başlattığı monorepo. Excel, Word, PowerPoint, Photoshop, Slack, AutoCAD, CRM, muhasebe ve hatta satranç gibi onlarca uygulamanın web tabanlı alternatifini `src/<uygulama>` altında ayrı ayrı barındırıyor. Her uygulama Node.js 22.12+ ile `npm install && npm run dev` diyerek çalıştırılabiliyor; çoğunun `*.puter.com` altında canlı demosu var. Vaat büyük, kapsam şimdilik derinlikten çok genişlik.

**Depo yapısı.** [İncelenen sürümde](https://github.com/HeyPuter/everything/tree/29453aee8ca22aa6128d7eb7a5e91353de000631) GitHub tarafından listelenen 38227 dosyanın 8 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (38171), `assets/` (44) ve `.github/` (3). `src/` altında en sık görülen uzantıların dağılımı 16165 `.js`, 3714 `.ts` ve 2870 `.json`. Test adlandırmasına uyan 10950 kaynak dosyası arasında [src/crm/test/ai.test.js](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/src/crm/test/ai.test.js) ve [src/wiki/tests/setup.js](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/src/wiki/tests/setup.js) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/.github/workflows/ci.yml) ve [.github/workflows/e2e.yml](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/.github/workflows/e2e.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Excel/Sheets, Word/Docs, PowerPoint/Slides, PDF, Notes, Whiteboard gibi ofis işleri için tarayıcıda çalışan MIT lisanslı alternatifler
- Photo Studio, Video Studio, Vector Studio, Audio/Music Studio, 3D Studio ile medya düzenleme
- CAD, building-design, circuits, parametric gibi mühendislik araçları
- CRM, Help Desk, POS, Inventory, Hiring, Shifts, Childcare, Legal, Fleet, Property Management gibi iş uygulamaları
- Puter ekosistemine (barındırma, dosya sistemi, kullanıcı hesapları) bağlanan örnek web uygulaması kaynağı
- Kendi SaaS'ini tek dosyada deneyip çatallamak (fork) isteyen geliştiriciler için başlangıç noktası

## Avantajlar
- MIT lisansı: ticari kullanım, değiştirme ve dağıtım serbest; lisans kısıtı yok
- Tek monorepo, tek komutla çalışan 51 uygulama dizini ve README'de 52 uygulamanın demosu; hepsi aynı yığın (JavaScript/Vite)
- Çok aktif: Ekim 2026'da açıldı, Aralık 2026'ya kadar neredeyse günlük commit (son commit 18 Aralık 2026)
- Yıldız yağmuru dikkat çekmiş: ilk günlerde 1.398'den 1.790'a çıktı (AC0.AI notu) ve inceleme sırasında 11.2K+ yıldız
- Geniş kapsam: tek repoda ofisten finansa, oyundan CAD'e kadar tekrar eden "ücretli abonelik" kategorileri
- Puter ana platformu ve kendi topluluğuyla uyumlu; uygulamalar bağımsız da çalışabilir

## Dezavantajlar
- Çok genç: ~2 aylık proje; 50+ uygulamanın çoğu muhtemelen ince kabuk (thin shell) veya ilk sürüm. "Photoshop alternatifi" demek çalışan bir Photoshop demek değil
- Derinlik riski: kapsam genişliği kaliteyi yayabilir; kritik iş yükleri için tek tek test/olgunluk kontrolü şart
- Sürüm yok: GitHub'da hiç release yayınlanmamış (API 404); sürüm takibi yalnızca commit geçmişiyle
- Demo eksikleri: README'de en az 4 uygulamanın (Assets, Expenses, Field Service, Property Management) demo linki "Demo URL not yet provided" durumunda
- Bağımlılık: uygulamaların bir kısmı Puter platformuna/hesabına bağlı; tamamen kendi sunucunda çalıştırmak ek iş
- Açık issue/PR 76; hızlı büyümede issue yükü artabilir. Bağımsız topluluk incelemesi neredeyse yok (HN paylaşımı 8 puan, 0 yorum)
- Monorepo boyutu büyük (~490 MB); tüm repoyu klonlamak yavaş

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **11.291** · Fork: **1.270** · Açık issue/PR: **76** · Son commit: **2026-12-18** · Son sürüm: **yok** · Son push: 2026-12-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve son push 2026-12-18; sürüm yayımlanmasa da geliştirme düzenli ilerliyor.

## Best practices
- **Önce demoyu dene, sonra klonla:** İlgilendiğin uygulamanın `*.puter.com` demosunu aç, beklentini karşılıyor mu bak; sonra `src/<uygulama>` klasörünü ayrı klonla. Tüm repoyu indirme.
- **Tek uygulama pilotu:** `cd src/spreadsheet && npm install && npm run dev` ile en olgun görünen uygulamayı (spreadsheet/documents) yerelde çalıştır; Node 22.12+ kullan.
- **Lisans ve katkı kontrolü:** Ticari ürün planlıyorsan MIT olduğunu doğrula ama üçüncü parti kütüphanelerin kendi lisanslarını (`LICENSE` ve uygulama içi notlar) tara.
- **Sürüm sabitleme:** Release olmadığı için üretimde kullanacaksan belirli bir commit hash'ini sabitle, güncellemeleri kendin test et.
- **Topluluk beklentisi:** Hata bulursan issue aç, PR gönder; proje genç olduğu için katkı kabulü hızlı olabilir.

**Uygulama örneği.** Önce tek uygulamanın çevrimdışı açılışını, dosya kaydetmesini ve tekrar açmasını deneyin. Ardından aynı dosyayı paketteki ikinci uygulamaya aktarın. Ortak depoda bulunmak veri biçimlerinin veya oturum yönetiminin uyumlu olduğunu göstermez.

İlgili kaynak — [dev/puter-localhost.mjs](https://github.com/HeyPuter/everything/blob/29453aee8ca22aa6128d7eb7a5e91353de000631/dev/puter-localhost.mjs).

## Alternatifler
- **HeyPuter/puter** — uygulamaların üzerinde çalıştığı bulut işletim sistemi/platformu; Everything uygulamalarını kendi altyapında barındırmak istiyorsan
- **Nextcloud / OnlyOffice / Collabora** — ofis ve işbirliği tarafında olgun, kendini kanıtlamış self-hosted alternatif
- **AppFlowy / AFFiNE** — Notion/Miro benzeri açık kaynak çalışma alanı tek uygulama olarak yeterliyse
- **GIMP / Krita / Inkscape / Penpot / Kdenlive** — fotoğraf, vektör, tasarım ve video için on yıllardır olgunlaşmış araçlar; "Photoshop alternatifi" için Everything'dense bunlar daha güvenli
- **LibreCAD / FreeCAD / OpenSCAD** — CAD tarafında topluluk desteği ve olgunluk isteyenler için
- **Sadece kendi uygulamanı yazmak** — tek bir iş ihtiyacı varsa 50 uygulamalı monorepo yerine hedefli bir kütüphane daha mantıklı

## Karar özeti
- ✅ **Kullan:** MIT lisanslı, tarayıcı tabanlı ofis/üretkenlik uygulamalarının kaynağını incelemek, çatallamak veya prototip için başlangıç noktası aramak istiyorsan; Puter ekosistemine yatırım yapıyorsan; genç ve hareketli bir projeye katkı vermek istiyorsan.
- ❌ **Kullanma:** Üretimde kritik iş yükünü emanet edeceksen (sürüm ve olgunluk yok); Photoshop/CAD/Slack gibi "alternatif" iddialarını ciddiye alıp doğrudan taşınacaksan; bağımsız topluluk kanıtı ve kararlı API arıyorsan; Puter bağımlılığı istemiyorsan.
