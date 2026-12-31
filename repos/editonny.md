# editonny — Claude Code ve Codex için yerel, konuşmayla yönetilen video düzenleme skill’i

**Repo:** https://github.com/soumatheusgomes/editonny · **Dil:** Python · **Lisans:** MIT (birinci taraf kod; üçüncü taraf medya ve bileşenlerin lisansları ayrı)

## Ne işe yarar?
editonny, Claude Code veya Codex’e doğal dille talimat vererek video düzenleme iş akışını çalıştıran, bilgisayarda kurulan açık kaynak bir skill’dir. Duraklama ve hataları kesme, altyazı ekleme, sesi düzenleme, kadrajı değiştirme ve konuşmadan hareketli sahneler oluşturma özellikleri sunar. Transkripsiyon ve render yerel çalışacak şekilde tasarlanmış; harici üreticiler isteğe bağlıdır ve kullanıcı onayı gerektirir.

**Kurulum notu.** [package.json](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node ^22.13.0 || >=24.0.0`. Paketin tanımladığı betikler arasında `dev`, `build`, `check:icons` ve `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/soumatheusgomes/editonny/tree/49714f2fba6eafb76b903376e1fe9f50b685506a) GitHub tarafından listelenen 2561 dosyanın 17 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `skills/` (2107), `design-system/` (182) ve `web/` (144). `skills/` altında en sık görülen uzantıların dağılımı 1391 `.png`, 171 `.wav` ve 160 `.html`. Test adlandırmasına uyan 80 kaynak dosyası arasında [tests/test_cli.py](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/tests/test_cli.py) ve [tests/test_voice.py](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/tests/test_voice.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/verify.yml](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/.github/workflows/verify.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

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
- **Veri tarihi 2026-12-22:** Yıldız: **868** · Fork: **109** · Açık issue/PR: **14** · Son commit: **2026-10-21** · Son sürüm: **yok** · Son push: 2026-10-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — son commit 2026-10-21, son push aynı gün; 90 günlük durgunluk sınırına yaklaşan sessizlik var ve GitHub Release yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 27 kayıt](https://github.com/soumatheusgomes/editonny/commits/49714f2fba6eafb76b903376e1fe9f50b685506a/) 2026-10-19 ile 2026-10-21 arasındaki 3 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-10-21 · 49714f2](https://github.com/soumatheusgomes/editonny/commit/49714f2fba6eafb76b903376e1fe9f50b685506a) — 17 dosyada 145 satır eklenmiş, 24 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/test_engine.py` ve `web/src/features/request/prompt.test.ts`.

- [2026-10-20 · f7719de](https://github.com/soumatheusgomes/editonny/commit/f7719deae2efc1df77f3a5ef2de90616d564bafb) — 58 dosyada 1238 satır eklenmiş, 384 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `skills/editonny/engine/uv.lock` ve `tests/integration/test_ai_in_cut.py`.

## Best practices
- **Senaryo:** İlk kez kurulum → **Nasıl kullanılır:** README’deki ajan kurulum isteğini veya terminal kurulumunu uygula; `doctor` ve sentetik örnek kontrolleri başarılı olmadan gerçek medyada çalıştırma.
- **Senaryo:** Önemli veya müşteri videosu → **Nasıl kullanılır:** Orijinalleri koru, önce kopya üzerinde çalış, düzenleme ayarlarını gözden geçir ve dış servise medya göndermeden önce açıkça onay ver.
- **Senaryo:** Altyazı ve kesme doğruluğu → **Nasıl kullanılır:** Kısa örnek render’ı izle; sözcüklerin, zamanlamanın ve anlamın korunmasını dışa aktarmadan önce kontrol et.
- **Senaryo:** Projeyi paylaşma/dağıtma → **Nasıl kullanılır:** Üçüncü taraf medya, font, model ve kütüphanelerin lisanslarını MIT kod lisansından ayrı incele.

**Uygulama örneği.** İki kesim ve bir altyazı eklediğiniz projede ortadaki isteği geri alın. Sonraki altyazının hâlâ doğru konuşmaya denk gelip gelmediğini izleyin. Ayrı bir katmanı kaldırabilmek zamana bağlı sonraki kararların da kendiliğinden düzeldiğini göstermez. Dışa aktarımdan önce kesim çevresindeki birkaç saniyeyi sesli oynatın.

İlgili kaynak — [PRODUCT.md](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/PRODUCT.md).

## Alternatifler

- **[Concat](https://star-signal.winternai.workers.dev/repos/Concat/)** — Kurguyu yerel bir zaman çizelgesinde yapıp bazı işlemleri MCP üzerinden ajana bırakmak istiyorsanız.
- **[scarlet](https://star-signal.winternai.workers.dev/repos/scarlet/)** — sohbetle kurgu yapıp her değişikliği orijinaliyle karşılaştırmanı sağlayan açık kaynak AI video editörü.
- **[toolkit-video-ia](https://star-signal.winternai.workers.dev/repos/toolkit-video-ia/)** — Claude Code'u yerel video editörüne çeviren, 106 hazır tarzı kopyalayıp uygulayan İspanyolca ajan kiti.
- **[ffmpeg-skill](https://star-signal.winternai.workers.dev/repos/ffmpeg-skill/)** — kodlama ajanlarına yerel FFmpeg ile video kurgulama, altyazı ve platform çıktısı veren Agent Skill.

## Karar özeti
- ✅ **Kullan:** Yerel işlemeyi tercih ediyor, Claude Code/Codex kullanıyor ve kurulum/çıktı kontrolünü kendin yapabiliyorsan.
- ❌ **Kullanma:** Kurulumsuz, olgun profesyonel kurgu sistemi, belirli zaman çizelgesi araçları veya doğrulanmış kurumsal destek gerekiyorsa.
- ↻ **2026-12-03 kontrolü:** 21 Ekim'den beri commit yok (43 gün), release yok; yıldız 341 → **851**. «Aktif, erken aşama» yerine «tek seferlik yayın, durgun» daha doğru. Karar değişmedi.
