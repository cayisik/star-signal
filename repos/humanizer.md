# humanizer — AI metnindeki kalıp ifadeleri düzenleyen, ajanlar için yazı becerisi

**Repo:** https://github.com/blader/humanizer · **Tür:** Agent Skill (ana talimat Markdown; GitHub’ın dil sınıflandırması Python) · **Lisans:** MIT

## Ne işe yarar?
Humanizer, bir kodlama/yazı ajanına metindeki sık rastlanan AI yazım kalıplarını bulup daha doğal ve doğrudan biçimde yeniden yazması için talimat verir. Wikipedia’nın “Signs of AI writing” rehberinden esinlenen 26 örüntüyü kontrol eder; iddiaları korumayı, kaynakta olmayan bilgi eklememeyi ve gerekirse eksik ayrıntıyı sormayı söyler. Bağımsız bir insanlaştırma modeli veya AI-detector atlatma aracı değildir: yeniden yazımı kurulu ajan/model yapar.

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

## Best practices
- **Türkçe X gönderisi:** Önce kısa bir örnek kendi yazını ver; düzenleme sonrası deyim, ton ve cümle ritminin korunup korunmadığını kontrol et.
- **Blog/duyuru:** Hedef okuyucuyu ve korunacak marka dilini belirt; tüm metni değil, sorunlu bölümleri gözden geçir.
- **Teknik metin:** Dosya modunda çalıştır; komut, kod, sürüm, sayı ve bağlantıları kaynakla karşılaştır.
- **Önemli içerik:** Son metni özgün metinle diff et; eklenen veya çıkarılan her iddiayı doğrula.
- **İnsan yazısı:** Önce yalnızca kalıpları listelet veya bir kopyada dene; özgün dosyanın üzerine doğrudan yazma.

## Alternatifler
- **No AI Slop** — yeniden yazmadan önce kalıpları raporlayan “tespit et ama dokunma” akışı istiyorsan.
- **Ajanın yerleşik editörlüğü** — birkaç cümleyi düzenlemek ve ayrı skill yüklememek istiyorsan.

## Karar özeti
- ✅ **Kullan:** AI taslağını insan okuyucu için daha açık ve daha az kalıp hale getirmek istiyorsan; Türkçe metinde sonucu elle gözden geçir.
- ❌ **Kullanma:** AI tespit araçlarını atlatmak, insan yazısını otomatik “düzeltmek” veya kaynak kontrolü olmadan iddiaların korunmasını garanti etmek istiyorsan.
