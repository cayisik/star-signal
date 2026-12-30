# Skyfall — Mac ekranını yerel modellerle okuyup bir sonraki işlemi öneren masaüstü ajanı

**Repo:** https://github.com/PycKamil/skyfall · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Skyfall sesli veya yazılı isteğinizi ekrandaki öğelerle eşleştirir. Gemma modeli adımları Mac üzerinde planlar. Ajan bir uygulamada ilk kez işlem yapmadan önce izin ister.

Tuş eşlemeleri ayrı bir JSON dosyasında, bellek sınırını izleyen yardımcı komut ise betikler altında. Yardımcı betiğin varlığı her paketli uygulama oturumunun aynı sınırla çalıştığını göstermez. Kendi başlatma biçiminizde hangi ayarın geçerli olduğunu araştırın. İlgili dosyalar — [keymap.json](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/keymap.json) ve [scripts/memguard.sh](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/scripts/memguard.sh).

**Depo yapısı.** [İncelenen sürümde](https://github.com/PycKamil/skyfall/tree/fb40d3ca6edafb5065503752a7f766ccd5384650) GitHub tarafından listelenen 424 dosyanın 8 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `swift/` (302), `bench/` (57) ve `scripts/` (26). `swift/` altında en sık görülen uzantıların dağılımı 275 `.swift`, 20 `.strings` ve 2 `.c`. Test adlandırmasına uyan 105 kaynak dosyası arasında [scripts/test_bench_compare.py](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/scripts/test_bench_compare.py) ve [swift/Tests/SkyfallAppTests/CursorTests.swift](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/swift/Tests/SkyfallAppTests/CursorTests.swift) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/.github/workflows/ci.yml) ve [.github/workflows/release.yml](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Kurulumda indirilen 3,2 GB model için ağ ve disk payı ayırın. Bu başlangıç maliyetini her önerinin yanıt süresine eklemek cihaz üzerindeki çalışmayı yanlış temsil eder.

Klavye eşlemelerini düzenlemeden önce işletim sisteminde aynı kısayola atanmış bir işlev olup olmadığına bakın. Yerel modelin kararını değerlendirmek için komutun uygulamaya gerçekten ulaştığını doğrulayın.

## Kullanım alanları
- Finder’da klasör oluşturma adımlarını izlemek.
- Karmaşık bir pencerede istenen denetimi bulmak.
- Bulut modeli kullanmadan sesli masaüstü komutları denemek.

## Avantajlar
- Model indirildikten sonra çıkarım cihazda yapılır.
- Görsel tanıma, Erişilebilirlik ağacında görünmeyen öğeleri bulmaya yardımcı olur.
- Geri alınamaz işlemler onay gerektirir ve genel durdurma kısayolu vardır.

## Dezavantajlar
- Apple Silicon ve macOS 27 veya üzeri gerekir.
- İlk kurulumda yaklaşık 3,2 GB model indirilir.
- İsteğe bağlı Parakeet ses modeli yaklaşık 500 MB daha gerektirir.
- Alfa aşamasında yanlış ekran öğesi seçilebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **3.228** · Fork: **256** · Açık issue/PR: **42** · Son commit: [2026-12-28](https://github.com/PycKamil/skyfall/commit/1ad4f55f857daa96a5574798e670410ab648572b) · Son sürüm: [v0.4.0](https://github.com/PycKamil/skyfall/releases/tag/v0.4.0) (2026-12-25) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/PycKamil/skyfall)
- Değerlendirme (2026-12-27): aktif, alfa aşamasında. Son değişiklik Fransızca komut tanımayla ilgili.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/PycKamil/skyfall/commits/fb40d3ca6edafb5065503752a7f766ccd5384650/) 2026-12-28 ile 2026-12-30 arasındaki 3 ayrı güne dağılıyor. Bunların 17 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · a0fdd9d](https://github.com/PycKamil/skyfall/commit/a0fdd9da1257955202df6e114c9a75f4047a25eb) — 3 dosyada 54 satır eklenmiş, 6 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `swift/Tests/SkyfallCoreTests/VisionCacheTests.swift` ve `swift/Sources/SkyfallCore/ScreenText.swift`.

- [2026-12-29 · 192532b](https://github.com/PycKamil/skyfall/commit/192532b02b96f0057f197fbf694bd4b3ba7def21) — 3 dosyada 4 satır eklenmiş, 2 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `swift/Sources/SkyfallL10n/Resources/ko.lproj/Settings.strings` ve `swift/Sources/SkyfallL10n/Resources/zh-Hans.lproj/Settings.strings`.

- [2026-12-29 · 861b893](https://github.com/PycKamil/skyfall/commit/861b893b6565d876831e800712004705f009d074) — 8 dosyada 188 satır eklenmiş, 26 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `swift/Sources/SkyfallSession/AgentRelay.swift` ve `swift/Tests/SkyfallSessionTests/AgentTests.swift`.

## Best practices

**Ekran değiştiğinde ne olur?**

Skyfall önerisi çıktığında etkin uygulamanın ve seçili metnin önceki görüntüden beri değişip değişmediğine bakın. Bir ekran görevini değerlendirirken gözlem, karar ve uygulama anlarını ayrı kaydedin. Örneğin bir liste ilk açıldığında satırlar boş olabilir. Metin geldikten sonra yeni bir satır başa eklenirse seçim bir sıra aşağı kayar. Ajanın ilk görüntüye göre doğru görünen kararı son görüntüde yanlış olabilir. Böyle bir denemede başarı koşulunu hedefin sıra numarasıyla tanımlamak yerine işlem sonunda görünmesi gereken içeriği yazın.

Ekranda iki dilde aynı işi yapan menüler bulunuyorsa görünür etiketi aynen yazarak bir deneme yapın. İkinci denemede eylemi tarif edin. Birinde doğru seçenek önerilip diğerinde önerilmiyorsa görsel tanıma ile dil yorumunu ayrı ele alın. Yerel çalışmanın ek bir avantajı da aynı görev üzerinde ağ bağlantısının etkisini sınayabilmenizdir. Model dosyaları hazır olduktan sonra denemeyi çevrimdışı yineleyin ve hangi aşamanın dış hizmet istediğini not edin.

- **Senaryo:** İlk görev → **Nasıl kullanılır:** Finder’da boş bir deneme dizini açıp yeni klasörün konumunu onaydan önce kontrol edin.
- **Senaryo:** Sesli kullanım → **Nasıl kullanılır:** Aynı kısa isteği önce yazarak sonra söyleyerek önerilen adımları karşılaştırın.
- **Senaryo:** Hatalı hedef → **Nasıl kullanılır:** Durdurma kısayolunu deneme görevinde sınayın ve yanlış pencere seçilirse görevi durdurun.

**Uygulama örneği.** Bir not penceresinin yalnız başlığını değiştirin ve önerinin güncellenmesini bekleyin. Ardından aynı başlıkla farklı içerik açın. Yerel model eski öneriyi sürdürüyorsa ekranın hangi bölümünün ne zaman yenilendiğini araştırın. Bellek baskısında ilk yanıtın süresini sonraki önerilerden ayrı tutun. Modelin yeniden yüklenmesi günlük kullanımda kısa görevlerin toplam süresini belirleyebilir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/PycKamil/skyfall/blob/fb40d3ca6edafb5065503752a7f766ccd5384650/SECURITY.md).

## Alternatifler
Bir uygulama belirli bir kısayolu doğrudan destekliyorsa önce onu deneyin. Ekrandaki yazının yorumlanması gerektiğinde yerel modelin bellek maliyeti anlam kazanır. Hover ile karşılaştırırken aynı pencereyi ve dili kullanın. İlk yükleme süresiyle art arda alınan önerilerdeki beklemeyi birbirine karıştırmayın.

- **Hover** — Intel Mac veya harici model seçeneği gerekiyorsa.
- **macOS Kestirmeler** — adımları önceden bilinen rutinler için.

## Karar özeti
- ✅ **Kullan:** Uyumlu bir Mac’te ekranı yerel olarak yorumlayan bir ajanı denetleyerek kullanacaksan.
- ❌ **Kullanma:** Eski bir Mac kullanıyorsan veya gözetimsiz ve tekrarlanabilir otomasyon gerekiyorsa.
