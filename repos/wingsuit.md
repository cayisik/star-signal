# Wingsuit — Mac uygulamalarında sesli komutlarla işlem yapan yapay zekâ asistanı

**Repo:** https://github.com/loperdev/wingsuit · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Wingsuit sesli isteğinizi uygulama içindeki adımlara çevirir. Wilco adlı asistan macOS Erişilebilirlik arayüzünden düğmeleri ve alanları okuyarak işlemleri yürütür.

Belgelerle çalışan Swift dosyasında hücrelerin ve satır içi içeriğin ele alındığı yollar bulunuyor. Geri alma kodu ise UndoStack ve Step üzerinden ayrı tutuluyor. Bir tablo aralığına yazarken kaç hücrenin değiştiğiyle geçmişte kaç adım göründüğünü ayrı not edin. İlgili dosyalar — [Sources/Docs.swift](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/Sources/Docs.swift) ve [Sources/Undo.swift](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/Sources/Undo.swift).

**Depo yapısı.** [İncelenen sürümde](https://github.com/loperdev/wingsuit/tree/df6657e54c181a479e6945fe6b60652af55022ee) GitHub tarafından listelenen 109 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `Sources/` (43), `Resources/` (24) ve `assets/` (10). `Sources/` altında en sık görülen uzantıların dağılımı 43 `.swift`. Test adlandırmasına uyan 3 kaynak dosyası arasında [tests/Checks.swift](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/tests/Checks.swift) ve [voice/tests/testclient.py](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/voice/tests/testclient.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/test.yml](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/.github/workflows/test.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Mac tarafında Apple silicon ve macOS 26 koşullarını kurulumdan önce kontrol edin. Yerel bir model seçebilmekle uzaktaki sağlayıcı kullanmak arasında yanıt süresinden başka farklar da var. Pencerenin hangi kısmının okunacağını, komutun hangi hizmete iletileceğini ve sesli yanıt için hangi bileşenin çalışacağını ayrı ayrı belirleyin.

Örneğin hücreleri doldurmasını istediğinizde asistanın ilk satırı başlık olarak ayırıp ayırmadığına bakın. Sayısal değerlerin doğru olması yanlış sütuna yazılmış veriyi telafi etmez.

## Kullanım alanları
- Dosyaları klasörlere ayırmak.
- Keynote sunumu hazırlamak.
- Tarayıcıda form doldurmak.

## Avantajlar
- Yerel model veya farklı bulut sağlayıcıları seçilebilir.
- Anahtarsız demo örnek klasörle çalışır.
- Gönderme, ödeme ve silme öncesinde onay ister.

## Dezavantajlar
- Apple Silicon ve macOS 26 veya üzeri gerekir.
- Uygulama kontrolü geniş erişim izinleri gerektirir.
- Bulut modeli kullanırsanız işlem bağlamı sağlayıcıya gidebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **585** · Fork: **65** · Açık issue/PR: **1** · Son commit: [2026-12-17](https://github.com/loperdev/wingsuit/commit/df6657e54c181a479e6945fe6b60652af55022ee) · Son sürüm: [v0.1.4](https://github.com/loperdev/wingsuit/releases/tag/v0.1.4) (2026-12-17) · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/loperdev/wingsuit)
- Değerlendirme (2026-12-27): aktif, erken sürüm. Sık kullandığınız uygulamalarda deneyin.

**Geliştirme geçmişi.** [Ana dalda incelenen 8 kayıt](https://github.com/loperdev/wingsuit/commits/df6657e54c181a479e6945fe6b60652af55022ee/) 2026-12-15 ile 2026-12-17 arasındaki 3 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-17 · df6657e](https://github.com/loperdev/wingsuit/commit/df6657e54c181a479e6945fe6b60652af55022ee) — 42 dosyada 3795 satır eklenmiş, 112 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Sources/Brain.swift` ve `Sources/Film.swift`.

- [2026-12-16 · 57db625](https://github.com/loperdev/wingsuit/commit/57db625df9144817537aed3f29b4167d100088b0) — 8 dosyada 99 satır eklenmiş, 10 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Sources/Vision.swift` ve `Sources/Brain.swift`.

- [2026-12-16 · 7d85f42](https://github.com/loperdev/wingsuit/commit/7d85f42bcea6db389b070dcbe9f4dd93a7906bd1) — 6 dosyada 40 satır eklenmiş, 13 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `extension/background.js` ve `README.md`.

## Best practices

**Konuşma ile sonuç arasındaki fark**

Wingsuit denemesinde sesli komuta bir hücre adresi ve küçük bir tutar ekleyin. Yanlış anlaşılan tek rakam düzenlemenin hedefini değiştirebilir. Deneme metnini üç parçaya bölün. İlk parçada gündelik bir cümle, ikincisinde proje adıyla bir numara, üçüncüsünde anlamı değiştiren bir olumsuzluk olsun. Her parçayı normal hızınızda söyleyin. Daha sonra aynı cümleleri araya kısa duraklamalar koyarak yineleyin. Uzun duraklamanın cümle sonu sayılması, devamındaki düzeltmenin önceki ifadeye bağlanmasını engelleyebilir. Bu yüzden yalnız kelime sayısını tutturmaya bakmak eksik bir ölçü verir.

Bir elektronik tabloda “ilk iki satırı kalın yap” ile “başlıkları kalın yap” komutlarını karşılaştırın. Üstte açıklama satırı varsa iki komut aynı alanı hedeflemeyebilir. Birincisinde satır seçimi, ikincisinde belgenin yapısını yorumlama önemlidir. Asistanın vurguladığı alanı işlemden önce görebiliyorsanız seçim hatasını erken fark edebilirsiniz. Sonuçtan sonra hücre içeriğinin ve sayı biçiminin değişmeden kaldığını da doğrulayın. Yalnız yazı kalınlığı için verilen talimatın diğer biçimleri değiştirmesi yeni bir düzeltme gerektirir.

- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Watch a demo seçeneğiyle örnek klasörde yapılan değişiklikleri inceleyin.
- **Senaryo:** Sunum → **Nasıl kullanılır:** Üç slaytlık bir taslak isteyip rakamları kaynağınızla karşılaştırın.
- **Senaryo:** Form → **Nasıl kullanılır:** Doldurduktan sonra durmasını isteyin ve göndermeden önce alanları okuyun.

**Uygulama örneği.** Bir belgenin kopyasında iki farklı paragrafta aynı şirket adını kullanın. Yalnızca ikinci paragraftaki adı değiştirmesini isteyin. Sonra geri alma işleminin kapsamını sınayın. Arada elle eklediğiniz cümle de siliniyorsa geri alma işlemiyle tek bir ajan değişikliğini ayırmak zorlaşır. Google Docs ile yerel bir düzenleyicide sonucu ayrı değerlendirin. İki uygulamanın düzenleme geçmişi aynı şekilde çalışmayabilir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/CONTRIBUTING.md), [PRIVACY.md](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/PRIVACY.md) ve [SECURITY.md](https://github.com/loperdev/wingsuit/blob/df6657e54c181a479e6945fe6b60652af55022ee/SECURITY.md).

## Alternatifler
Her sabah aynı dosyayı aynı yere taşımak için Kestirmeler daha kolay denetlenir. Her defasında farklı sözcüklerle anlatılan bir belge düzenlemesinde ise doğal dilin esnekliği değer kazanır. Haftalık tekrarlanan komutları listeleyin. Yalnız değişken yorum gerektirenleri asistana ayırmak hatayı azaltabilir.

- **Voice Control** — düğmeleri doğrudan sesle seçmek için.
- **Shortcuts** — her seferinde aynı adımları çalıştırmak için.

## Karar özeti
- ✅ **Kullan:** Mac uygulamalarında çok adımlı işleri sesle başlatıp incelemek istiyorsan.
- ❌ **Kullanma:** Intel Mac kullanıyorsan veya uygulama kontrol izni veremiyorsan.
