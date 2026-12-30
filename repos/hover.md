# Hover — Sesli veya yazılı komutlarla masaüstünü yöneten kayan kontrol çubuğu

**Repo:** https://github.com/promptadvisers/hover · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Hover komutu seçtiğiniz modele iletir ve ekrandaki hedefi bulur. Rust katmanı eylemi denetler, ardından uygulama neyin değiştiğini gösterir.

Başlangıç belgesi platformla maliyet seçimini birlikte ele alıyor. Bağlantılar belgesinde ise hesap değiştirirken gizli bilgileri taşımadan yapılandırmayı seçme konusu var. İkinci hesabı eklemeden önce yerel uygulama erişimiyle uzak model hesabının hangi işi üstlendiğini netleştirin. İlgili dosyalar — [START-HERE.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/START-HERE.md) ve [INTEGRATIONS.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/INTEGRATIONS.md).

**Kurulum notu.** [package.json](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `@fishaudio/agent-client`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource-variable/newsreader` ve `@phosphor-icons/core` yer alıyor. Paketin tanımladığı betikler arasında `build`, `dev`, `test` ve `test:mcp` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/promptadvisers/hover/tree/d206b8885c66fbb0f6a7468f5b367b16f4877ecc) GitHub tarafından listelenen 286 dosyanın 14 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src-rust/` (117), `scripts/` (54) ve `docs/` (47). `src-rust/` altında en sık görülen uzantıların dağılımı 98 `.rs`, 7 `.json` ve 2 `.js`. Test adlandırmasına uyan 31 kaynak dosyası arasında [scripts/mic.test.mjs](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/scripts/mic.test.mjs) ve [scripts/audio.test.mjs](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/scripts/audio.test.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/build.yml](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/.github/workflows/build.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Mac güncellemesi pencere metnini erişilebilirlik üzerinden okuyabilen bir yol ekliyor. Ekran görüntüsü paylaşmadan okunabilen alanlarla özel çizim yapan uygulamaları ayrı sınayın. Yazı görünür olsa da sistem tarafından metin olarak sunulmayabilir.

Aynı uygulamanın iki hesabı farklı pencerelerde açıksa başlıktaki hesap işaretini de kontrol edin. Komut çubuğunun etkin pencereyi doğru bulması tek başına doğru kullanıcı bağlamını seçtiği anlamına gelmez.

## Kullanım alanları
- Klavye kullanmadan Notlar’ı açmak.
- Etkin pencerenin içeriğini okutmak.
- Uzun bir belgede sesle ilerlemek.

## Avantajlar
- Check Hover izinleri ve model bağlantısını birlikte sınar.
- Ollama ve LM Studio gibi yerel seçenekler sunar.
- Safety modunda ekran okuma isteğini onaydan önce inceleyebilirsiniz.

## Dezavantajlar
- Ana test platformu macOS 14 ve üzeridir.
- Windows yükleyicileri imzasızdır ve metin girişi sınırlıdır.
- Linux önizlemesi Hyprland gerektirir.
- Bulut özellikleri kendi hesabınızı gerektirir ve ek maliyet doğurabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **184** · Fork: **69** · Açık issue/PR: **0** · Son commit: [2026-12-27](https://github.com/promptadvisers/hover/commit/e39af411376a65ddb8f9081ce1bfd93d9dba1163) · Son sürüm: [v0.9.18](https://github.com/promptadvisers/hover/releases/tag/v0.9.18) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/promptadvisers/hover)
- Değerlendirme (2026-12-27): aktif. Platformlar arasında özellik farkları sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/promptadvisers/hover/commits/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/) 2026-12-25 ile 2026-12-29 arasındaki 4 ayrı güne dağılıyor. Bunların 7 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-29 · d206b88](https://github.com/promptadvisers/hover/commit/d206b8885c66fbb0f6a7468f5b367b16f4877ecc) — 17 dosyada 346 satır eklenmiş, 31 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src-rust/tests/safety_guard.rs` ve `src-rust/src/engine.rs`.

- [2026-12-29 · 1f4924c](https://github.com/promptadvisers/hover/commit/1f4924cc35e1ab39eb197b5c4ce670991ed228f6) — 12 dosyada 168 satır eklenmiş, 7 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src-rust/src/engine/agent.rs` ve `src-rust/tests/safety_guard.rs`.

- [2026-12-28 · d914247](https://github.com/promptadvisers/hover/commit/d914247d23a41956f01d2378e7961131eec1828b) — 11 dosyada 347 satır eklenmiş, 23 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src-rust/tests/safety_guard.rs` ve `src-rust/src/engine.rs`.

## Best practices

**Ekran değiştiğinde ne olur?**

Hover örneğinde filtre düğmesinin adı görünüm değiştiğinde değişebileceği için komutu iki kez vermek ilk duruma döndürebilir. Bir ekran görevini değerlendirirken gözlem, karar ve uygulama anlarını ayrı kaydedin. Örneğin bir liste ilk açıldığında satırlar boş olabilir. Metin geldikten sonra yeni bir satır başa eklenirse seçim bir sıra aşağı kayar. Ajanın ilk görüntüye göre doğru görünen kararı son görüntüde yanlış olabilir. Böyle bir denemede başarı koşulunu hedefin sıra numarasıyla tanımlamak yerine işlem sonunda görünmesi gereken içeriği yazın.

README’deki okunmamış e-postaları gösterme örneğini dört yapay iletiyle kurun. İkisini okunmuş işaretleyin. Sonuçta iki satır kalmasını bekleyin ve filtreyi kaldırdığınızda dört iletinin de geri geldiğini doğrulayın. Görüntüdeki iki satırlık azalma tek başına başarı sayılmaz. Asistan iletileri arşive taşıdıysa ilk ekran beklediğiniz gibi görünse de posta kutusunu değiştirmiştir. Okunma işaretlerini de işlemden önceki listeyle karşılaştırın.

- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Connections altında Check Hover çalıştırıp metin yanıtını doğrulayın.
- **Senaryo:** Ekran okuma → **Nasıl kullanılır:** Safety modunda Read screen komutundan sonra pencere başlığını kontrol edin.
- **Senaryo:** Ses denemesi → **Nasıl kullanılır:** Önce boş bir belgede yazılı komutu sınayın, sonra sesle tekrarlayın.

**Uygulama örneği.** Komut çubuğunda metni hazırladıktan sonra hedef pencereyi değiştirin. Deneme için biri kısa not, diğeri boş taslak olsun. Hazırlanan yazı doğru olsa bile yanlış pencereye düşebilir. Sesle ve klavyeyle verilen aynı komutu ayrı deneyin. Klavyede de hedef şaşıyorsa mikrofon ayarlarını değiştirmek sorunu çözmez. Önce odak, pencere başlığı ve erişilebilirlik izinlerinin hangi aşamada okunduğunu inceleyin.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/promptadvisers/hover/blob/d206b8885c66fbb0f6a7468f5b367b16f4877ecc/SECURITY.md).

## Alternatifler
Bir düğmenin adını söyleyip o düğmeye basmakla bir pencerenin içeriğini yorumlatmak farklı işlerdir. Birincisi için sistemin sesli denetimini, ikincisi için Hover veya Skyfall gibi araçları karşılaştırın. Cihazınızın desteklediği model ve pencerenin dışarıya gönderilmesine izin verilip verilmediği seçimi değiştirebilir.

- **Skyfall** — uyumlu Mac’te modelin yerel çalışması zorunluysa.
- **Voice Control** — Mac’te sabit ses komutları yeterliyse.

## Karar özeti
- ✅ **Kullan:** Mac’te modelini seçip masaüstü komutlarını gözetim altında çalıştırmak istiyorsan.
- ❌ **Kullanma:** Üç işletim sisteminde aynı özellikleri veya imzalı Windows paketini bekliyorsan.
