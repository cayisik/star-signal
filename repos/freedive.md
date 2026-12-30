# Freedive — Android uygulamalarında sesli veya yazılı talimatları adım adım uygulayan asistan

**Repo:** https://github.com/LarryWg/freedive · **Dil:** Kotlin · **Lisans:** MIT

## Ne işe yarar?
Freedive’ın Pip adlı asistanı ekrandaki denetimleri okuyup uygulamalar arasında işlem yapar. Beta sürümünde adımlarını izleyebilir, bekleyen işlemleri durdurabilir veya kontrolü devralabilirsiniz.

Değerlendirme rehberi telefonu hazırlamayı model sunucusunu başlatmaktan ayırıyor. Görevler ayrı bir JSON dosyasında duruyor. Aynı görev tanımını koruyarak cihazı değiştirmek ekran düzeninin etkisini, aynı cihazda sunucuyu değiştirmek ise model seçiminin etkisini incelemeyi kolaylaştırır. İlgili dosyalar — [docs/evaluation.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/docs/evaluation.md) ve [eval/tasks.json](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/eval/tasks.json).

**Depo yapısı.** [İncelenen sürümde](https://github.com/LarryWg/freedive/tree/231a5fb9155ac2b49ae3afd0502310d77be811e8) GitHub tarafından listelenen 699 dosyanın 13 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (533), `website/` (90) ve `docs/` (29). `src/` altında en sık görülen uzantıların dağılımı 336 `.kt`, 163 `.xml` ve 14 `.webp`. Test adlandırmasına uyan 31 kaynak dosyası arasında [test_smoke.py](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/test_smoke.py) ve [eval/test_run.py](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/eval/test_run.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 2 iş akışı tanımı var. [.github/workflows/pages.yml](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/.github/workflows/pages.yml) ve [.github/workflows/android.yml](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/.github/workflows/android.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Android 12 ve üzeri için sunulan beta ile kararlı sürümün indirme bağlantıları ayrı. Bir ekran davranışını bildirirken telefon modeliyle birlikte hangi kanaldan yükleme yaptığınızı yazın.

Durdur düğmesini bir sonraki ekran açılmadan hemen önce deneyin. Yalnız animasyonun durduğunu görmek yerine sonraki ekranda ek bir eylem gerçekleşmediğini de kontrol edin.

## Kullanım alanları
- Saat uygulamasında kronometreyi açmak.
- Ana ekrandaki bir bileşenin ne gösterdiğini sormak.
- Uyumlu bir telefonda Dosyalar’ı ikinci ekranda açmak.

## Avantajlar
- Freedive hesabı açmadan model seçebilirsiniz.
- Normal sohbet için Erişilebilirlik izni gerekmez.
- Android 14 ve üzerinde ekran görüntüsü paylaşımı ayrı bir seçenektir.

## Dezavantajlar
- Ajan modu görünür metin ve denetimleri seçilen modele iletir.
- Model sağlayıcısı ücret alabilir.
- Açılır pencereler akışı bozabilir. Beta bazen işlem bitmeden başarı bildirir.
- Arka planda çalışma için kilidi açık Android 16+ telefon ve uyumlu ekran gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **372** · Fork: **54** · Açık issue/PR: **56** · Son commit: [2026-12-28](https://github.com/LarryWg/freedive/commit/231a5fb9155ac2b49ae3afd0502310d77be811e8) · Son sürüm: [v0.6.2](https://github.com/LarryWg/freedive/releases/tag/v0.6.2) (2026-12-19) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/LarryWg/freedive)
- Değerlendirme (2026-12-27): aktif. [v0.7.0-beta.1](https://github.com/LarryWg/freedive/releases/tag/v0.7.0-beta.1) 22 Aralık’ta yayımlandı.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/LarryWg/freedive/commits/231a5fb9155ac2b49ae3afd0502310d77be811e8/) 2026-12-19 ile 2026-12-28 arasındaki 4 ayrı güne dağılıyor. Bunların 1 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-28 · 231a5fb](https://github.com/LarryWg/freedive/commit/231a5fb9155ac2b49ae3afd0502310d77be811e8) — 1 dosyada 12 satır eklenmiş, 5 satır silinmiş. Değişen dosyalar — `src/androidTestControl/kotlin/dev/freedive/ChatJourneyTest.kt`.

- [2026-12-28 · 70e8cef](https://github.com/LarryWg/freedive/commit/70e8cef990da35a25ba79a7e5970bcccceedbfb2) — 1 dosyada 29 satır eklenmiş, 20 satır silinmiş. Değişen dosyalar — `src/androidTestControl/kotlin/dev/freedive/LiveConversationTest.kt`.

- [2026-12-28 · 860b1e2](https://github.com/LarryWg/freedive/commit/860b1e23ab764ef5d5f994ad9f3cf63718b9b965) — 3 dosyada 19 satır eklenmiş, 3 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/androidTestControl/kotlin/dev/freedive/ModelReviewTest.kt` ve `src/androidTestControl/kotlin/dev/freedive/AgentSessionTest.kt`.

## Best practices

**Ekran değiştiğinde ne olur?**

Freedive denemesinde Android’in geri hareketinden sonra uygulamanın hangi sayfayı yeniden çizdiğini not edin. Bir ekran görevini değerlendirirken gözlem, karar ve uygulama anlarını ayrı kaydedin. Örneğin bir liste ilk açıldığında satırlar boş olabilir. Metin geldikten sonra yeni bir satır başa eklenirse seçim bir sıra aşağı kayar. Ajanın ilk görüntüye göre doğru görünen kararı son görüntüde yanlış olabilir. Böyle bir denemede başarı koşulunu hedefin sıra numarasıyla tanımlamak yerine işlem sonunda görünmesi gereken içeriği yazın.

Telefonu tek elle kullanırken uygulamanın erişilebilir durdurma noktasını bulun. Klavye açıldığında, bildirim geldiğinde ve yön değiştiğinde bu noktanın hâlâ erişilebilir olup olmadığını sınayın. Ardından kayıtlı bir gösterimle kendi cihazınızdaki canlı sonucu ayırın. Bir gösterimde aynı dokunuşların tekrarlanması, farklı ekran boyutunda yeni bir plan üretildiğini kanıtlamaz. Cihaz dili, ekran yoğunluğu ve büyütülmüş metin ayarını da sonuçla birlikte kaydedin.

- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Önce sohbette modeli sınayın, ardından basit bir Saat görevi deneyin.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Ajan moduna geçmeden önce özel bildirimleri kapatın.
- **Senaryo:** İptal → **Nasıl kullanılır:** Kırmızı kareye dokunup uygulamayı kontrol edin. Android kabul ettiği işlemi tamamlayabilir.

**Uygulama örneği.** Bir Android not uygulamasında önce boş sayfa açın, sonra kısa bir başlık yazdırın. Ekran klavyesi açılınca kaydet düğmesi yer değiştiriyorsa ikinci adımın yeni düzeni dikkate alması gerekir. Telefonu yatay çevirip aynı görevi tekrarlayın. İki başlık oluşması yeniden çizim sonrasında işlemin tekrarlandığını düşündürür. Sonucu uygulamayı yeniden açarak sayın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [.github/CONTRIBUTING.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/.github/CONTRIBUTING.md), [.github/SECURITY.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/.github/SECURITY.md) ve [docs/ROADMAP.md](https://github.com/LarryWg/freedive/blob/231a5fb9155ac2b49ae3afd0502310d77be811e8/docs/ROADMAP.md).

## Alternatifler
Her akşam belirli bir saatte aynı işlemi yapmak Tasker için doğal bir kullanım alanıdır. Ekrandaki belirli düğmeyi seçmek Voice Access ile çözülebilir. Freedive için daha ayırt edici deneme, başlangıç sayfası değişse bile aynı hedefe ne kadar az ek yönlendirmeyle ulaşabildiğidir.

- **Voice Access** — Ekrandaki düğmeleri doğrudan sesle seçmek için.
- **Tasker** — Sabit tetikleyicilerle tekrarlanan görevler için.

## Karar özeti
- ✅ **Kullan:** Android’de modelini kendin seçip uygulama adımlarını denetlemek istiyorsan.
- ❌ **Kullanma:** İşlemlerin gözetimsiz ve hatasız tamamlanması gerekiyorsa.
