# pmd-rs — Markdown belgelerini sayfa düzeni doğrulanabilen PMD dosyalarına dönüştüren Rust araçları

**Repo:** https://github.com/portable-markdown/pmd-rs · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
pmd-rs, Portable Markdown (PMD) adlı belge biçiminin Rust ile yazılmış ana aracıdır. PMD, okunabilir metnin yanında sayfaların tam yerleşimini de saklayabilir. Araç Markdown'ı bu biçime çevirir, yerleşimin metinle hâlâ uyuştuğunu denetler ve PDF veya SVG üretir. Form alanı doldurma ve tablo hesaplarını yenileme komutları da var.

Sıradan Markdown sayfanın nerede bölüneceğini bilmez; PDF ise güzel görünür ama metnini düzeltmek zordur. PMD iki bilgiyi aynı dosyada tutar. Metni okuyup değiştirebilirsin, yerleşim bölümü de her satırın sayfadaki yerini kaydeder. Metin değişince eski yerleşim artık uymaz ve araç bunu söyleyip çıktı vermeyi reddeder.

Komutlar kısa işlere bölünmüş: `compile` Markdown'ı çevirir, `check` dosyayı denetler, `record` yerleşimi yazar, `pdf` ile `svg` sayfa üretir. `fill` form alanlarını, `recalc` ise tablodaki formülleri günceller. Hepsi önce yeni dosyayı tamamlayıp sonra eskisinin yerine koyar.

## Kullanım alanları
- Not veya kılavuzu tekrar üretilebilir PDF'ye çevirmek.
- Belgenin son değişiklikten sonra kaydığını yakalamak.
- Form şablonunu komut satırından doldurmak.
- Tarayıcıda sayfaları SVG olarak göstermek.
- İmzalanacak metnin sayfa düzeni ile içeriğinin aynı sürüm olduğunu göstermek.
- Aylık raporda tablo toplamlarını komutla yenilemek.
- Belge yapısını JSON olarak başka programa vermek.

## Avantajlar
- **Uyumsuz yerleşimi engeller:** metin değişmiş ama kayıtlı sayfa eskiyse normal çıktı üretmez.
- **Tek kaynak:** metin ve sayfa düzeni aynı okunabilir dosyada kalabilir.
- **Güvenli yazma:** işlem yarım kalırsa önceki dosya korunuyor.
- **Her yerde kullanılabilir:** komut satırı ve WebAssembly aynı çekirdeği paylaşıyor; lisans MIT.
- **Parçalar ayrı kullanılabilir:** okuyucu, yazı tipi, stil, yerleşim ve web bölümleri ayrı Rust paketleri. Yalnız dosyayı denetleyecek program bütün PDF kodunu almak zorunda değil.
- **Okuyucunun dış bağımlılığı yok:** `pmd-parser` başka paket istemediği için güvenlik incelemesi ve gömülü kullanım kolaylaşıyor.
- **Yazı tipleri dosyayla taşınıyor:** kullanılan harflerin küçük bir kümesi gömüldüğünden belge başka bilgisayarda farklı yazıyla açılıp kaymıyor.
- **Geçiş kuralları yazılı:** başlık bağlantısı, görev listesi, dipnot ve resmin nasıl çevrileceği README'de tek tek anlatılıyor.

## Dezavantajlar
- **Markdown'dan daha katı:** HTML ve bazı yazımlar düz metne dönüşür; kaynağın biçimi değişir.
- **Dil desteği eksik:** yerleşik yazı tipleri `œ` gibi harfler için belgeyi reddedebiliyor ([#7](https://github.com/portable-markdown/pmd-rs/issues/7)); Çince, Japonca ve Korece yazı tipi yok.
- **Matematik çizimi tamamlanmamış;** katkı PR olarak bekliyor.
- **`--as-recorded` denetimi atlar:** eski yerleşimi yeni metin sanabilirsin.
- **Yeni biçim:** alıcının PMD görüntüleyicisi olmayabilir; paylaşımda PDF gerekir. Hazır sürüm yok.
- **Çeviri tek yönlü düşünülmeli:** HTML içeren Markdown'ın özel biçimi düz yazıya dönebilir. Asıl `.md` dosyasını silersen kaybolan ayrıntıyı PMD'den geri alamazsın.
- **Başlık bağlantılarında Türkçe harf değişir:** kimlikler ASCII yazıldığı için "Für alle" örneğinde olduğu gibi harfler tireye dönebilir; eski bağlantıları kontrol etmelisin.
- **Uzaktaki resim gömülmez:** internet adresli görsel bağlantı olarak kalır. Arşivlenecek belgede dosyayı önce yerele indirmek gerekir.
- **Kaynak kopyası ek adım ister:** örnek ve tanım belgeleri alt modülde. Yalnız normal klonlama yaparsan testler eksik dosya nedeniyle başarısız olabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **512** · Fork: **23** · Açık issue/PR: **5** · Son commit: [2026-12-30](https://github.com/portable-markdown/pmd-rs/commit/049de689500be2c2b7e80f6e6b7f09ac986185f9) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/portable-markdown/pmd-rs)
- Değerlendirme (2026-12-30): **genç, orta tempoda** — 11 Aralık 2026'da açıldı, son değişiklik 23 Aralık. Belgeler ve kayıtlar incelendi, belge derlenmedi.

## Best practices
- **Senaryo:** Türkçe belge → **Nasıl kullanılır:** ğ, ı, İ, ş ve tabloları içeren kısa dosyayı çevir, PDF'yi gözle kontrol et.
- **Senaryo:** Yayın → **Nasıl kullanılır:** PDF'den hemen önce `pmd check` çalıştır; `--as-recorded` seçeneğini otomasyonda kullanma.
- **Senaryo:** Form → **Nasıl kullanılır:** Şablonun üstüne yazma, doldurulmuş kopyayı ayrı dosyaya çıkar.
- **Senaryo:** İlk belge → **Nasıl kullanılır:** Bir sayfalık notu `compile` ile çevir, sonra oluşan `.pmd` dosyasını metin düzenleyicide aç. Neyin değiştiğini görmeden 100 sayfalık kılavuza geçme.
- **Senaryo:** Uyum denetimi → **Nasıl kullanılır:** Yerleşimi kaydet, bir sözcüğü elle değiştir ve `pdf` komutunun reddettiğini gör. Ardından `record` ile yeniden kaydedip çıktıyı al.
- **Senaryo:** Sözleşme → **Nasıl kullanılır:** PMD dosyası, PDF ve ikisinin sağlama toplamını birlikte sakla. Yerleşim denetimi elektronik imza değildir; kimin onayladığını ayrıca kanıtlamalısın.
- **Senaryo:** Kurumsal yazı → **Nasıl kullanılır:** Üçüncü değer olarak kendi stil dosyanı ver ve yazı tipinin gömme iznini kontrol et. Yalnız ekranda doğru görünmesi baskı hakkını göstermez.
- **Senaryo:** Form süreci → **Nasıl kullanılır:** Alan adlarını küçük bir listede tut, eksik alanla da dene. `fill` geçersiz dosya oluşturacaksa yazmayı reddeder; betiğinin bu hatayı gerçekten yakaladığını sına.
- **Senaryo:** Sürüm sabitleme → **Nasıl kullanılır:** Yayınlanmış paket olmadığı için kullandığın commit'i yaz. Alt modülü de aynı noktada tut, yoksa tanım ile araç farklı kurala göre çalışabilir.

## Alternatifler
- **Pandoc** — Word, HTML ve çok sayıda biçim arasında çeviri yapacaksan.
- **Typst** — Güçlü sayfa tasarımı ve matematik istiyorsan.
- **WeasyPrint** — Belgen zaten HTML ve CSS ise.
- **Quarto** — Kod, grafik ve atıf içeren raporu birçok biçimde yayımlayacaksan.
- **Prince** — HTML'den profesyonel baskı için ticari destek istiyorsan.

## Karar özeti
- ✅ **Kullan:** Metin ile sayfa yerleşiminin birlikte saklanıp denetlenmesi senin için önemliyse.
- ❌ **Kullanma:** Herkesin tanıdığı düzenlenebilir biçim, olgun matematik veya bütün diller için hazır yazı tipi gerekiyorsa.
