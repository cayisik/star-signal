# inboxctl — macOS için klavyeyle yönetilen, yerel aramalı e-posta istemcisi

**Repo:** https://github.com/exlee/inboxctl · **Dil:** Rust · **Lisans:** MIT-NoClaude (MITNC-1.0)

## Ne işe yarar?
inboxctl, IMAP, JMAP ve POP3 hesaplarını yerel bir veritabanına eşitler. Aramada denediğiniz bir koşulu gelen iletileri otomatik düzenleyen bir kurala dönüştürebilirsiniz.

Örnek yapılandırma ile MCP belgesini birlikte okuyun. MCP rehberi parola yenileme, dosyanın tutulduğu yer ve sunulan araçları ayrı başlıklarda anlatıyor. Günlük posta kullanımında gereken erişimi bir ajana açılan araçların kapsamından bağımsız seçin. İlgili dosyalar — [config.toml](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/config.toml) ve [docs/mcp.md](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/docs/mcp.md).

**Kurulum notu.** [Cargo.toml](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `ab_glyph`, `chrono`, `cosmic-text`, `dirs` ve `documented-toml` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/exlee/inboxctl/tree/d32a85819bff8e7f31c42aee7be50e239b9dd7eb) GitHub tarafından listelenen 371 dosyanın 11 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (253), `tests/` (47) ve `dev/` (18). `src/` altında en sık görülen uzantıların dağılımı 252 `.rs` ve 1 `.toml`. Test adlandırmasına uyan 49 kaynak dosyası arasında [tests/perf.rs](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/tests/perf.rs) ve [tests/mcp_send.rs](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/tests/mcp_send.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 4 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/.github/workflows/ci.yml) ve [.github/workflows/release.yml](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Arama ile kural dili ortak olduğu için yeni kuralınızı önce arama olarak deneyin. Beklediğiniz iletileri ve özellikle dışarıda bırakılması gerekenleri kontrol ettikten sonra dosyalama işlemini ekleyin. Geri alma sunucu durumunu da etkileyebilir.

Görüntü kurallarından birini kapattığınızda yalnız satırın görünümü değişmeli. Postanın hangi klasörde bulunduğunu da kontrol ederek sunucuya işlenen taşıma eylemiyle yerel görsel ayrımı karıştırmadığınızı doğrulayın.

## Kullanım alanları
- GitHub bildirimlerini ayrı klasöre taşımak.
- Test sonuçlarını gelen kutusunda renkle ayırmak.
- Markdown ile yanıt hazırlamak.
- Seçili iletileri MCP üzerinden bir ajana okutmak.

## Avantajlar
- Arama ve kurallar aynı ifadeleri kullanır.
- Görünüm kuralları liste satırlarını özelleştirir.
- Yanıtı yazarken önizleyebilirsiniz.
- Uzak görseller siz yükleyene kadar engellenir.

## Dezavantajlar
- Ana hedef macOS. Linux panosu için açık bir özellik talebi var.
- Yerel posta kopyaları diskte yer kaplar.
- Geri alma işlemi sunucuya da yansır.
- Özel lisans Anthropic’i kapsam dışında bırakır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **168** · Fork: **13** · Açık issue/PR: **3** · Son commit: [2026-12-23](https://github.com/exlee/inboxctl/commit/d32a85819bff8e7f31c42aee7be50e239b9dd7eb) · Son sürüm: [v1.0.9](https://github.com/exlee/inboxctl/releases/tag/v1.0.9) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/exlee/inboxctl)
- Değerlendirme (2026-12-27): aktif. Hesap kurulum ekranında metin kesilmesi bildirilmiş.

**Geliştirme geçmişi.** [Ana dalda incelenen 27 kayıt](https://github.com/exlee/inboxctl/commits/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/) 2026-12-22 ile 2026-12-23 arasındaki 2 ayrı güne dağılıyor. Bunların 2 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-23 · d32a858](https://github.com/exlee/inboxctl/commit/d32a85819bff8e7f31c42aee7be50e239b9dd7eb) — 1 dosyada 3 satır eklenmiş, 3 satır silinmiş. Değişen dosyalar — `.github/workflows/release.yml`.

- [2026-12-23 · f72f7db](https://github.com/exlee/inboxctl/commit/f72f7db7b1484cb8d1b3bf954942408c0b38ea2f) — 1 dosyada 9 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `CHANGELOG`.

- [2026-12-23 · 7506e54](https://github.com/exlee/inboxctl/commit/7506e5457d1aa24b59c630bfef2d95b00aedbeb2) — 1 dosyada 89 satır eklenmiş, 24 satır silinmiş. Değişen dosyalar — `src/gui/widgets/wizard.rs`.

## Best practices

**Kesinti sonrası tutarlılık**

inboxctl için yerel veritabanındaki etiketle sunucudaki klasör durumunu iki farklı istemciden gözleyin. Bir bağlantı koptuğunda son gördüğünüz ekranla karşı uçta saklanan durum farklı olabilir. Deneme kaydına işlemin başlamasını, karşı taraftan gelen ilk işareti ve son doğrulamayı ayrı zamanlarla yazın. Ekran daha ilk yanıt gelmeden kapanırsa işlemin başarısız olduğunu varsaymak aynı isteği iki kez göndermenize yol açabilir. Önce bağımsız bir görünümden son durumu okuyun.

Bir iletiye yerel etiket ekleyip bağlantı yokken görünümünü değiştirin. Aynı iletiyi başka istemcide farklı klasöre taşıdığınız bir deneme hesabında, eşitleme sonrası hangi işlemin kaldığını inceleyin. Protokole göre klasör ve etiket kavramları farklı temsil edilebilir. Özellikle aynı iletiyi birden çok görünümde gösteren hesaplarda toplam satır sayısını gerçek ileti sayısı sanmayın. Konu satırları aynıysa iletinin tarihi ve gönderenini de karşılaştırın.

- **Senaryo:** Filtre → **Nasıl kullanılır:** Önce from:notifications@github.com aramasını deneyin, sonra taşıma kuralını ekleyin.
- **Senaryo:** Liste → **Nasıl kullanılır:** Konu satırını kısaltırken proje adını görünür bırakın.
- **Senaryo:** MCP → **Nasıl kullanılır:** Tek bir deneme iletisini paylaşın ve ajanın erişebildiği listeyi kontrol edin.

**Uygulama örneği.** İki deneme hesabına aynı konuyla farklı iletiler bırakın. Yerel aramada bir göndereni seçip sonuçları hesap ve tarih üzerinden ayırın. Çevrimdışı görünür olan gövdeyle yalnız başlığı indirilen iletiyi ayrı sayın. Yeniden bağlandığınızda okunma işaretinin hangi hesapta değiştiğini doğrulayın. Bu deneme arama hızını, yerel kopyanın kapsamını ve sunucuyla eşitlemeyi birbirinden ayırır.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/CONTRIBUTING.md).

## Alternatifler
Apple Mail ile aynı test hesabını açıp ilk eşitlemeyi ve sonraki aramaları ayrı ölçün. Thunderbird seçiminin önemli olduğu durum aynı klasör düzeninin farklı işletim sistemlerinde kullanılabilmesidir. Inboxctl tarafındaki klavye akışının yararını değerlendirirken bir sorgudan doğru iletiye kaç adımda ulaştığınıza bakın.

- **Thunderbird** — birden çok masaüstü işletim sistemi için.
- **Apple Mail** — macOS ile gelen istemciyi tercih ediyorsanız.

## Karar özeti
- ✅ **Kullan:** Mac’te yoğun bildirim trafiğini klavye ve kurallarla yönetiyorsan.
- ❌ **Kullanma:** Postanın yerel veritabanında tutulmasına izin verilmiyorsa.
