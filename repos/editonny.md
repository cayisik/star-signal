# editonny — Claude Code ve Codex için yerel, konuşmayla yönetilen video düzenleme skill’i

**Repo:** https://github.com/soumatheusgomes/editonny · **Dil:** Python · **Lisans:** MIT (birinci taraf kod; üçüncü taraf medya ve bileşenlerin lisansları ayrı)

## Ne işe yarar?
editonny, Claude Code veya Codex’e doğal dille talimat vererek video düzenleme iş akışını çalıştıran, bilgisayarda kurulan açık kaynak bir skill’dir. Duraklama ve hataları kesme, altyazı ekleme, sesi düzenleme, kadrajı değiştirme ve konuşmadan hareketli sahneler oluşturma özellikleri sunar. Transkripsiyon ve render yerel çalışacak şekilde tasarlanmış; harici üreticiler isteğe bağlıdır ve kullanıcı onayı gerektirir.

## Kullanım alanları
- Konuşmalı videolardan sessizlikleri ve hatalı tekrarları temizlemek
- Yerel transkripsiyonla altyazı eklemek ve kontrol etmek
- Dikey/yatay formatlar için kadrajı yeniden düzenlemek
- Ses üzerinde düzeltmeler yapmak
- Konuşmanın bölümlerini katalogdaki hareketli sahnelere dönüştürmek
- Claude Code veya Codex’ten doğal dille düzenleme talep etmek

## Avantajlar
- Kurgu akışını ajanla konuşarak yönetmeyi hedefliyor; ilk düzenlemeden önce ayarları onaya sunuyor
- README’ye göre transkripsiyon ve render yerel; harici servisler isteğe bağlı ve onay gerektiriyor
- Örnek video üzerinde sentetik kontrol, tanılama ve çıktı doğrulaması için yönergeler var
- Proje, altyazı, hareket ve medya varlıklarını ayrı bir iş klasöründe tutmayı öneriyor
- MIT lisanslı birinci taraf kod ve birden fazla dilde rehber sunuyor

## Dezavantajlar
- Erken aşamadaki, büyük ve çok bileşenli bir araç; kurulum Python, uv, FFmpeg/ffprobe, Node.js ve OCR gibi ek araçlar gerektiriyor
- Bazı özellikler platforma veya yerel araçlara bağlı; OCR için macOS Vision ya da Tesseract gerekiyor
- Claude Code/Codex entegrasyonu, ajanın becerilerine ve yerel yürütme ortamına bağlı; her sistemde aynı sonuç garanti değil
- Depo büyük ve hazır medya/renderer bileşenleri içeriyor; depolama, indirme ve bakım yükü var
- Üçüncü taraf modeller, yazı tipleri ve medya birinci taraf MIT lisansına otomatik olarak dahil değil; yeniden dağıtımda ayrı lisanslara bakılmalı

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **851** · Fork: **105** · Açık issue/PR: **12** · Son push: 2026-10-21 · Son sürüm: yok
- Son commit: 21 Ekim 2026 · Yıldız: 341 · Açık issue: 6 · Son sürüm: Yok
- Değerlendirme: **Aktif, erken aşamada** — repo 19 Ekim 2026’da oluşturulmuş ve son commit 21 Ekim’de yapılmış. Henüz GitHub Release yayımlanmamış; kararlılık ve uzun dönemli bakım geçmişi sınırlı. Veriler 23 Ekim 2026’da GitHub API’den alındı.

## Best practices
- **Senaryo:** İlk kez kurulum → **Nasıl kullanılır:** README’deki ajan kurulum isteğini veya terminal kurulumunu uygula; `doctor` ve sentetik örnek kontrolleri başarılı olmadan gerçek medyada çalıştırma.
- **Senaryo:** Önemli veya müşteri videosu → **Nasıl kullanılır:** Orijinalleri koru, önce kopya üzerinde çalış, düzenleme ayarlarını gözden geçir ve dış servise medya göndermeden önce açıkça onay ver.
- **Senaryo:** Altyazı ve kesme doğruluğu → **Nasıl kullanılır:** Kısa örnek render’ı izle; sözcüklerin, zamanlamanın ve anlamın korunmasını dışa aktarmadan önce kontrol et.
- **Senaryo:** Projeyi paylaşma/dağıtma → **Nasıl kullanılır:** Üçüncü taraf medya, font, model ve kütüphanelerin lisanslarını MIT kod lisansından ayrı incele.

## Alternatifler
- DaVinci Resolve — profesyonel, görsel arayüzlü ve manuel zaman çizelgesi kontrolü gerektiğinde.
- Shotcut veya Kdenlive — açık kaynak masaüstü kurgu araçlarıyla geleneksel düzenleme tercih edildiğinde.
- FFmpeg — arayüz veya ajan yerine betiklerle tekrarlanabilir dönüşüm/kesme işleri gerektiğinde.

## Karar özeti
- ✅ **Kullan:** Yerel işlemeyi tercih ediyor, Claude Code/Codex kullanıyor ve kurulum/çıktı kontrolünü kendin yapabiliyorsan.
- ❌ **Kullanma:** Kurulumsuz, olgun profesyonel kurgu sistemi, belirli zaman çizelgesi araçları veya doğrulanmış kurumsal destek gerekiyorsa.
- ↻ **2026-12-03 kontrolü:** 21 Ekim'den beri commit yok (43 gün), release yok; yıldız 341 → **851**. «Aktif, erken aşama» yerine «tek seferlik yayın, durgun» daha doğru. Karar değişmedi.
