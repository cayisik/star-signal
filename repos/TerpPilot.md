# TerpPilot — Windows uygulamalarını sesle yöneten masaüstü asistanı

**Repo:** https://github.com/OnlyTerp/TerpPilot · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
TerpPilot açık pencerelerdeki düğmeleri bulup sesli komutları uygular. Sekme değiştirme gibi kısa komutları doğrudan işler, daha uzun işler için seçtiğiniz modele başvurur.

Örnek ayar dosyasında plan_only seçeneği ve anahtarların dosyaya yazılmaması gerektiği belirtiliyor. Bilgisayar rehberi pencereleri, sesi ve dosyaları ayrı gruplara ayırıyor. İlk değerlendirmeyi yalnız plan üzerinden yapmak istediğiniz işlem kapsamını masaüstüne dokunmadan görmenize yardımcı olur. İlgili dosyalar — [setup.example.toml](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/setup.example.toml) ve [docs/PC.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/docs/PC.md).

**Kurulum notu.** [requirements.txt](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/requirements.txt) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `aiohttp`, `anthropic`, `anyio`, `comtypes` ve `cryptography` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/OnlyTerp/TerpPilot/tree/868e5c9f139a14e0fa427b77ea7c229f93ea30f1) GitHub tarafından listelenen 2744 dosyanın 18 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `lab/` (956), `src/` (609) ve `mac/` (285). `lab/` altında en sık görülen uzantıların dağılımı 696 `.py`, 115 `.html` ve 42 `.txt`. Test adlandırmasına uyan 909 kaynak dosyası arasında [lab/qr_test.py](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/lab/qr_test.py) ve [lab/t3_test.py](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/lab/t3_test.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 14 iş akışı tanımı var. [.github/workflows/arm.yml](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/.github/workflows/arm.yml) ve [.github/workflows/mac.yml](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/.github/workflows/mac.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Kurulum sonrasında ilk gözlem için masaüstünde yalnız bir test klasörü kullanın. Eşleşmeyen dosya adını içeren bir komutta aracın başka bir dosyaya yönelmek yerine belirsizliği bildirmesini bekleyin.

Başarısız bir sesli komutun yazıya dökülen biçimini kullanıcı niyetiyle karşılaştırın. Uygulama adının yanlış duyulması ile doğru uygulamada yanlış öğenin seçilmesi ayrı çözüm yolları gerektirir.

## Kullanım alanları
- Tarayıcıda sayfayı sesle kaydırmak.
- Metin alanına yanıt dikte etmek.
- Ekrana bir süreç şeması çizdirmek.
- Bir işi başka bir yapay zekâ ajanına aktarmak.

## Avantajlar
- Basit komutlar dil modeli gerektirmez.
- Düğmeleri numarayla seçebilirsiniz.
- Arka planda çalışırken fare sizde kalır.
- Ses ve model işlemleri aynı bilgisayarda çalışabilir.

## Dezavantajlar
- Bulut modeli pencere metni ve ekran görüntüsü alabilir.
- Canlı ses modu sesi OpenAI'a gönderir.
- Yerel model yaklaşık 17 GB ek alan isteyebilir.
- Mac sürümü Apple Silicon ve macOS 26 ister. Linux sürümü önizlemedir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **676** · Fork: **87** · Açık issue/PR: **44** · Son commit: [2026-12-27](https://github.com/OnlyTerp/TerpPilot/commit/da3e47eb65b6bf54cdc3326c7e1ecb0a572d3282) · Son sürüm: [v0.4.22](https://github.com/OnlyTerp/TerpPilot/releases/tag/v0.4.22) (2026-12-25) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/OnlyTerp/TerpPilot)
- Değerlendirme (2026-12-27): aktif. En kapsamlı testler Windows 11 üzerinde.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/OnlyTerp/TerpPilot/commits/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/) aynı güne (2026-12-30) ait. Bunların 18 tanesi birden fazla üst commit içeren birleştirme kaydı. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-12-30 · 68d0c8f](https://github.com/OnlyTerp/TerpPilot/commit/68d0c8fad24a7dfaffc6dd7e08833cb6e413ef7e) — 1 dosyada 1 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `src/pilot.py`.

- [2026-12-30 · ba92832](https://github.com/OnlyTerp/TerpPilot/commit/ba92832ccf963f45d56eebffbc28259a404911f1) — 6 dosyada 73 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `lab/handed_on_test.py` ve `src/pilot.py`.

- [2026-12-30 · e52742d](https://github.com/OnlyTerp/TerpPilot/commit/e52742d7ffa7064fcd5da91a2d7bd5e29f682d07) — 3 dosyada 7 satır eklenmiş, 2 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `lab/playit_test.py` ve `src/onhand.py`.

## Best practices

**Ekran değiştiğinde ne olur?**

TerpPilot için büyük simgelerle ayrıntılı dosya görünümünü karşılaştırın. Aynı dosya iki düzende farklı bir noktada görünür. Bir ekran görevini değerlendirirken gözlem, karar ve uygulama anlarını ayrı kaydedin. Örneğin bir liste ilk açıldığında satırlar boş olabilir. Metin geldikten sonra yeni bir satır başa eklenirse seçim bir sıra aşağı kayar. Ajanın ilk görüntüye göre doğru görünen kararı son görüntüde yanlış olabilir. Böyle bir denemede başarı koşulunu hedefin sıra numarasıyla tanımlamak yerine işlem sonunda görünmesi gereken içeriği yazın.

Deneme dosyasının adını iki ayrı biçimde söyleyin. Önce tam adı uzantısıyla verin, sonra yalnızca açıklamasını kullanın. İki benzer dosya varsa seçimin hangi ipucuna dayandığını plan metninden anlamaya çalışın. Bir dosyayı görüntülemek için verilen izin, onu yeniden adlandırma izniyle aynı değildir. Özellikle konuşma gürültü yüzünden bölündüğünde eksik komutun uygulanması yerine kısa bir açıklama beklenmesi uygun olur.

- **Senaryo:** Adsız düğme → **Nasıl kullanılır:** “Show numbers” deyip hedefin numarasını söyleyin.
- **Senaryo:** Dikte → **Nasıl kullanılır:** Taslağa tıklayıp Ctrl+Alt+D tuşlarını basılı tutun.
- **Senaryo:** Gizli belge → **Nasıl kullanılır:** Yerel ses ve yerel model seçip canlı sesi kapatın.

**Uygulama örneği.** Windows ekran ölçeğini değiştirip aynı metin kutusuna kısa bir not yazdırın. İlk denemede mikrofon yerine yazılı bir örnek kullanabiliyorsanız onu seçin. Konuşmanın doğru çözümlendiğini gördükten sonra tıklamanın kutunun içine düşüp düşmediğini inceleyin. Ekran görüntüsündeki piksel konumuyla Windows’un kullandığı mantıksal konum farklı olduğunda doğru plan yanlış noktada uygulanabilir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/OnlyTerp/TerpPilot/blob/868e5c9f139a14e0fa427b77ea7c229f93ea30f1/SECURITY.md).

## Alternatifler

- **[echo](https://star-signal.winternai.workers.dev/repos/echo/)** — Windows uygulamalarını sesli veya yazılı komutlarla yöneten masaüstü ajanı.
- **[wingmode](https://star-signal.winternai.workers.dev/repos/wingmode/)** — Windows masaüstünde sesli komutları ekran görüntüsüyle birlikte yorumlayan ve kalıcı işlemlerde kullanıcı onayı bekleyen bir asistan arıyorsanız.
- **[OpenUltron](https://star-signal.winternai.workers.dev/repos/OpenUltron/)** — Windows ve Android için sesli asistan ve ekran kontrolü.

## Karar özeti
- ✅ **Kullan:** Windows'ta dikteyle uygulama kontrolünü birlikte kullanmak istiyorsan.
- ❌ **Kullanma:** Olgun Linux desteği veya her komutta aynı sonucu gerektiren otomasyon arıyorsan.
