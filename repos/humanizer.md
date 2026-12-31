# humanizer — AI metnindeki kalıp ifadeleri düzenleyen, ajanlar için yazı becerisi

**Repo:** https://github.com/blader/humanizer · **Tür:** Agent Skill (ana talimat Markdown; GitHub’ın dil sınıflandırması Python) · **Lisans:** MIT

## Ne işe yarar?
Humanizer, bir kodlama/yazı ajanına metindeki sık rastlanan AI yazım kalıplarını bulup daha doğal ve doğrudan biçimde yeniden yazması için talimat verir. Wikipedia’nın “Signs of AI writing” rehberinden esinlenen 26 örüntüyü kontrol eder; iddiaları korumayı, kaynakta olmayan bilgi eklememeyi ve gerekirse eksik ayrıntıyı sormayı söyler. Bağımsız bir insanlaştırma modeli veya AI-detector atlatma aracı değildir: yeniden yazımı kurulu ajan/model yapar.

**Depo yapısı.** [İncelenen sürümde](https://github.com/blader/humanizer/tree/897c4c2d4ba6af94e842382c0a1df9fea419e121) GitHub tarafından listelenen 22 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `.github/` (4), `.claude-plugin/` (2) ve `.codex-plugin/` (2). `.github/` altında en sık görülen uzantıların dağılımı 4 `.yml`. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/validate.yml](https://github.com/blader/humanizer/blob/897c4c2d4ba6af94e842382c0a1df9fea419e121/.github/workflows/validate.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- AI ile hazırlanmış blog, duyuru ve sosyal medya taslaklarını sadeleştirmek
- README, dokümantasyon ve teknik açıklamalardaki tekrarları azaltmak
- Metni bir yazı örneğine göre kullanıcının üslubuna yaklaştırmak
- Dosyada yalnızca düzyazıyı düzenleyip kod ve bağlantıları korumak
- Ajan yanıtlarını daha kısa ve okuyucuya uygun hale getirmek

## Avantajlar
- Codex, Claude Code ve Agent Skills destekleyen diğer araçlarda kullanılabiliyor
- Net bir süreç tarif ediyor: kalıpları işaretle, taslak oluştur, iddiaları karşılaştır, son metni ver
- İsim, sayı, tarih ve alıntı gibi ayrıntıları kaynaksız eklememe kuralı var
- Dosya modunda kod, frontmatter ve bağlantı hedeflerini korumayı hedefliyor
- MIT lisanslı; ayrı servis veya ücretli API şart değil

## Dezavantajlar
- **AI-detector atlatmak için değil:** Proje açıkça bu amacı reddediyor; README’de dedektörlerin çıktıyı AI yazısı olarak işaretleyebileceği belirtiliyor
- Sonuç, skill’in çalıştığı ajanın modeline bağlı; talimatlar olgusal doğruluğu veya yazarın sesini korumayı garanti etmez
- 26 örüntü stil tercihi içerebilir; bilinçli kullanılan tire, tekrar veya vurgu da gereksiz yere silinebilir
- Örnekler ve dil kuralları İngilizce merkezli; Türkçe metindeki düzenlemeleri dikkatle gözden geçirmek gerekir
- README’deki “16/16 kör test” iddiası proje tarafından bildiriliyor; küçük örneklemli sonuç genel başarı garantisi değildir
- İnsan yazdığı metne de uygulanırsa yazarın sesini düzleştirebilir; önce örnek üslup verip sonucu karşılaştırmak daha güvenli

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **83.341** · Fork: **6.652** · Açık issue/PR: **9** · Son commit: **2026-12-19** · Son sürüm: **v5.0.2** (2026-12-19) · Son push: 2026-12-19 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve son sürüm v5.0.2 aynı gün, 19 Aralık 2026'da (2026-12-19) çıkmış; 83 bin yıldızla büyüme sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/blader/humanizer/commits/897c4c2d4ba6af94e842382c0a1df9fea419e121/) 2026-12-13 ile 2026-12-28 arasındaki 4 ayrı güne dağılıyor. Bunların 10 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-28 · c19c808](https://github.com/blader/humanizer/commit/c19c8080e51ac8e33301095af1693a1607c22372) — 7 dosyada 12 satır eklenmiş, 298 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `scripts/validate-package.py` ve `tests/test_examples.py`.

- [2026-12-28 · 1cb8710](https://github.com/blader/humanizer/commit/1cb8710ed9e92a543d4c67579aa523e468d8584f) — 2 dosyada 6 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `CHANGELOG.md` ve `.github/workflows/validate.yml`.

- [2026-12-22 · 4350cc1](https://github.com/blader/humanizer/commit/4350cc15847abefdf5300dd9db2dffe9a1d268a6) — 3 dosyada 62 satır eklenmiş, 1 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/test_examples.py` ve `README.md`.

## Best practices

**Yanıtın dayanağını izleme**

Humanizer denemesinde editörün koruması gereken özgün yazar sesini iki düzenlenmemiş paragrafla örnekleyin. İncelemede kullanacağınız kısa metnin üç özelliğini önceden yazın. Değişmemesi gereken bir olgu, yorum yapılabilecek bir görüş ve kaynakta hiç geçmeyen bir iddia seçin. İlkinde tam doğruluk, ikincisinde gerekçenin anlaşılır olması, üçüncüsünde ise bilginin eksik olduğunun belirtilmesi gerekir. Aynı ölçüyü üçüne birden uygulamak akıcı bir cevabı olduğundan güvenilir gösterebilir.

İkinci değerlendirmede metnin yalnız sırasını değiştirin. İlk paragraf sona taşındığında değerlendirme bütünüyle değişiyorsa aracın hangi bölüme ağırlık verdiğini araştırın. İki çıktıyı yan yana koyup değişen her iddiayı kaynak cümleye bağlayın. Destek bulamadığınız ayrıntıları sonraki taslağa taşımayın. Ekip çalışmasında iki okuyucunun önce birbirinden bağımsız yorum yazması yararlı olur. Ardından anlaşamadıkları örneği seçip hangi kanıtı farklı yorumladıklarını tartışabilirsiniz. Bu küçük çalışma özellikle tek bir puana veya tek bir model yanıtına gereğinden fazla ağırlık verilmesini önler.

- **Türkçe X gönderisi:** Önce kısa bir örnek kendi yazını ver; düzenleme sonrası deyim, ton ve cümle ritminin korunup korunmadığını kontrol et.
- **Blog/duyuru:** Hedef okuyucuyu ve korunacak marka dilini belirt; tüm metni değil, sorunlu bölümleri gözden geçir.
- **Teknik metin:** Dosya modunda çalıştır; komut, kod, sürüm, sayı ve bağlantıları kaynakla karşılaştır.
- **Önemli içerik:** Son metni özgün metinle diff et; eklenen veya çıkarılan her iddiayı doğrula.
- **İnsan yazısı:** Önce yalnızca kalıpları listelet veya bir kopyada dene; özgün dosyanın üzerine doğrudan yazma.

**Uygulama örneği.** Bir araştırma paragrafındaki örneklem büyüklüğünü, belirsizlik bildiren sözcükleri ve doğrudan alıntıyı önceden işaretleyin. Düzenlenmiş metinde “ilişkili olabilir” ifadesi “neden olur” biçimine dönmüşse akıcılık uğruna iddia değişmiştir. İki sürümü aynı yazara ait gerçek bir paragrafla sesli okuyup sözcük tercihlerinin de korunup korunmadığını değerlendirin.

İlgili kaynak — [SKILL.md](https://github.com/blader/humanizer/blob/897c4c2d4ba6af94e842382c0a1df9fea419e121/SKILL.md).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/blader/humanizer/blob/897c4c2d4ba6af94e842382c0a1df9fea419e121/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/blader/humanizer/blob/897c4c2d4ba6af94e842382c0a1df9fea419e121/CHANGELOG.md).

## Alternatifler

- **[anti-slop](https://star-signal.winternai.workers.dev/repos/anti-slop/)** — Ajana hem arayüz hem de metin üretirken kaçınması gereken kalıpları aynı kurallar dosyasıyla göstermek için uygun.
- **[no-ai-slop](https://star-signal.winternai.workers.dev/repos/no-ai-slop/)** — AI yazımının 20+ klişe kalıbını yazarın sesini bozmadan temizleyen ajan becerisi.

## Karar özeti
- ✅ **Kullan:** AI taslağını insan okuyucu için daha açık ve daha az kalıp hale getirmek istiyorsan; Türkçe metinde sonucu elle gözden geçir.
- ❌ **Kullanma:** AI tespit araçlarını atlatmak, insan yazısını otomatik “düzeltmek” veya kaynak kontrolü olmadan iddiaların korunmasını garanti etmek istiyorsan.
