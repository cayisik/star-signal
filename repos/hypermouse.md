# Hypermouse — Fare düğmelerine etkin uygulamaya göre görev atayan masaüstü aracı

**Repo:** https://github.com/Dazfasta/hypermouse · **Dil:** C# · **Lisans:** GPL-3.0

## Ne işe yarar?
Hypermouse odaktaki pencereye göre fare profilini değiştirir. Aynı yan düğme tarayıcıda önceki sayfaya dönebilir, çizim uygulamasında son işlemi geri alabilir.

Mac çekirdeğiyle Windows arayüzü farklı dillerde tutuluyor. Ayar penceresinde aynı etiketin görülmesi iki sistemin düğme olaylarını aynı aşamada yakaladığını garanti etmez. Geçiş sırasında basılı kalan bir değiştirici tuş varsa onu da örneğinize ekleyin. İlgili dosyalar — [mac/Core.swift](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/mac/Core.swift) ve [windows/Ui.cs](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/windows/Ui.cs).

**Depo yapısı.** [İncelenen sürümde](https://github.com/Dazfasta/hypermouse/tree/7611427e0a979ae1c0d2d9fafae456a20be64c5e) GitHub tarafından listelenen 89 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `docs/` (17), `mac/` (16) ve `src/` (15). `docs/` altında en sık görülen uzantıların dağılımı 8 `.png`, 3 `.jpg` ve 2 `.mp4`. Test adlandırmasına uyan 2 kaynak dosyası arasında [mac/Test.swift](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/mac/Test.swift) ve [tests/test_onboard.py](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/tests/test_onboard.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/macos.yml](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/.github/workflows/macos.yml) ve [.github/workflows/windows.yml](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/.github/workflows/windows.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Kısa basma ile basılı tutmayı aynı yan düğmeye atarsanız aradaki zaman eşiği işin parçası olur. Hızlı tıklama, yavaş tıklama ve sürüklemeyi ayrı ayrı sınayın. Özellikle oyunla ofis uygulaması arasında profil değiştirirken sürekli tekrar özelliğinin kapanmış olduğunu kontrol edin.

Tekerleğin bir çentiğine atanan kısayolu hızlı kaydırmada da sınayın. Her çentik yeni bir olay oluşturuyorsa tek bir el hareketi beklenenden fazla sekme değiştirebilir. Uygulamanın kendi fare ayarlarını da karşılaştırın.

## Kullanım alanları
- Her oyun için ayrı tuş düzeni oluşturmak.
- Sık kullanılan editör kısayollarını fareye taşımak.
- Az düğmeli bir fareye ikinci bir komut katmanı eklemek.

## Avantajlar
- Düğmeye bastığınızda ilgili satır görünür.
- Kısa ve uzun basışa farklı görevler atanabilir.
- Makro zamanlamasını ayarlayabilir ve profilleri yedekleyebilirsiniz.

## Dezavantajlar
- DPI ve RGB denetimleri Linux’a özgüdür.
- Donanım ayarları fare modeline bağlıdır.
- Mac’te Erişilebilirlik izni gerekir.
- Pencere değiştiğinde aynı düğme beklenmedik bir komut verebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **201** · Fork: **5** · Açık issue/PR: **0** · Son commit: [2026-12-26](https://github.com/Dazfasta/hypermouse/commit/2cf6fabe96caf973a07f68eddb6762582d4dd6c6) · Son sürüm: [v1.2.9](https://github.com/Dazfasta/hypermouse/releases/tag/v1.2.9) (2026-12-26) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/Dazfasta/hypermouse)
- Değerlendirme (2026-12-27): aktif. Son sürüm tek başına değiştirici tuş atamalarını ele alıyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/Dazfasta/hypermouse/commits/7611427e0a979ae1c0d2d9fafae456a20be64c5e/) 2026-12-19 ile 2026-12-28 arasındaki 8 ayrı güne dağılıyor. Bunların 1 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-28 · 7611427](https://github.com/Dazfasta/hypermouse/commit/7611427e0a979ae1c0d2d9fafae456a20be64c5e) — 1 dosyada 3 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-12-28 · 6d1d6aa](https://github.com/Dazfasta/hypermouse/commit/6d1d6aa6012a4b13f2677bf7689b5ff46d6aa713) — 10 dosyada 229 satır eklenmiş, 125 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `windows/Ui.cs` ve `windows/Look.cs`.

- [2026-12-26 · 2cf6fab](https://github.com/Dazfasta/hypermouse/commit/2cf6fabe96caf973a07f68eddb6762582d4dd6c6) — 7 dosyada 101 satır eklenmiş, 28 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/hm_common.py` ve `src/hypermouse.py`.

## Best practices

**Arayüzü farklı koşullarda sınama**

Hypermouse profilini değerlendirirken fare modeliyle birlikte düğmenin fiziksel yerini ve varsa üretici yazılımındaki atamasını belirtin. Önce sistemin varsayılan yazı ve ekran ölçeğiyle küçük bir örnek kaydedin. Ardından yalnızca bir ayarı değiştirin. Yakınlaştırma, pencere genişliği ve giriş yöntemi aynı anda değişirse hatanın hangi koşulda ortaya çıktığını anlamak güçleşir. Bir ikinci ekrana geçerken işletim sisteminin kendiliğinden değiştirdiği ölçek değerlerini de not alın. Ekran görüntüsünü paylaşırken fiziksel piksel sayısıyla uygulamanın kullandığı mantıksal genişliği ayırın.

Bir çizim aracında basılı tutarak geçici el aracına geçmeyi deneyin. Fareyi bırakmadan başka pencereye geçtiğinizde eski uygulamaya geri dönün ve etkin aracın gerçekten eski hâline döndüğünü doğrulayın. Tuşa basma olayıyla bırakma olayının farklı uygulamalara gitmesi takılı kalmış bir kısayol gibi görünebilir. Bu davranışı ölçmek için yalnız bir profil etkin durumdayken başlayın. Sonra ikinci profili açıp aynı sırayı tekrarlayın.

- **Senaryo:** Çizim → **Nasıl kullanılır:** Pick window ile çizim uygulamasını seçip geri al komutunu boş tuvalde sınayın.
- **Senaryo:** Ortak profil → **Nasıl kullanılır:** Genel profile geri ve ileri atayın, yalnızca gerekli uygulamalarda değiştirin.
- **Senaryo:** Tekrarlı işlem → **Nasıl kullanılır:** Turbo özelliğini açmadan önce acil durdurmayı deneyin.

**Uygulama örneği.** Bir yan düğmeye tarayıcıda geri gitme, çizim programında geri alma görevi verin. Boş bir çizimde tek çizgi çizin, uygulamalar arasında geçin ve düğmeyi bir kez kullanın. Tarayıcı geçmişinin değişmediğini de kontrol edin. Sonra yardımcı pencere açıkken tekrarlayın. Uygulama profili beklediğiniz ana pencereyi izlemiyorsa aynı fiziksel hareket farklı bir komuta dönüşebilir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/CHANGELOG.md) ve [CONTRIBUTING.md](https://github.com/Dazfasta/hypermouse/blob/7611427e0a979ae1c0d2d9fafae456a20be64c5e/CONTRIBUTING.md).

## Alternatifler
Donanım belleğine kaydedilen bir profil fareyi başka bilgisayara taktığınızda da gerekebilir. Uygulamaya göre değişen masaüstü eşlemeleri farklı bir gereksinimdir. Piper veya Karabiner ile karşılaştırırken aynı düğmenin ayrı cihazlarda mı, yoksa aynı bilgisayardaki iki programda mı farklı davranmasını istediğinizi netleştirin.

- **Karabiner-Elements** — Mac’te klavye kurallarını da özelleştirmek için.
- **Piper** — Linux’ta desteklenen farelerin donanım ayarlarına odaklanıyorsanız.

## Karar özeti
- ✅ **Kullan:** Fare düğmelerinin işlevi uygulamayla birlikte değişsin istiyorsan.
- ❌ **Kullanma:** Windows veya macOS üzerinde DPI ve RGB denetimi arıyorsan.
