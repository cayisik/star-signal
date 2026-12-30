# Webxtract — ham HTML’den makale metni ve üstveri çıkaran JavaScript kütüphanesi

**Repo:** https://github.com/taehnkim/webxtract · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Webxtract verdiğiniz HTML içinde başlığı, yazarı, tarihi ve ana metni yerel olarak belirler. Metni doğrudan kullanabilir veya Markdown olarak alabilirsiniz.

Deneysel belge kipinde tablolar, grafikler ve şemalar için ayrı açıklamalar var. Bir haberin gövdesini başarıyla çıkaran ayarın tablo satırlarını da doğru sırada döndüreceğini varsaymayın. Kıyas belgesindeki doğruluk, gecikme ve Markdown uyumluluğu ölçüleri farklı soruları yanıtlıyor. İlgili dosyalar — [docs/benchmarks.md](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/docs/benchmarks.md) ve [docs/document-mode.md](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/docs/document-mode.md).

**Depo yapısı.** [İncelenen sürümde](https://github.com/taehnkim/webxtract/tree/36afdcec9cd31b28c79ef80b6c661b3932c643bb) GitHub tarafından listelenen 154 dosyanın 5 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `packages/` (100), `docs/` (15) ve `site/` (13). `packages/` altında en sık görülen uzantıların dağılımı 45 `.js`, 23 `.mjs` ve 12 `.py`. Test adlandırmasına uyan 19 kaynak dosyası arasında [tests/extraction/test_tiny_v9.py](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/tests/extraction/test_tiny_v9.py) ve [tests/extraction/test_v2_candidates.py](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/tests/extraction/test_v2_candidates.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 2 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/.github/workflows/ci.yml) ve [.github/workflows/release.yml](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

JavaScript paketinin çalışma zamanı bağımlılığı olmaması, depodaki her örneğin aynı ortamı kullandığı anlamına gelmiyor. Python örneğini inceleyenler için ayrı bir pyproject.toml var. Haber arşivinde Markdown çıktısıyla birlikte üstveri istiyorsanız yeni sürümde frontmatter seçeneğini değerlendirin. İki haber aynı başlığı taşıyabildiği için dosya adını seçerken kaynak adresini ayrıca saklayın.

Gerçek yayınlarda görsel alt yazısını kaybetmek haberin bağlamını değiştirebilir. Bir fotoğrafın hangi tarihte çekildiğini yalnız alt yazı söylüyorsa çıktıda bu tarihin makalenin yayımlanma tarihiyle karıştırılmadığını kontrol edin.

## Kullanım alanları
- Haber arşivi oluşturmak.
- Okuma listesine yazar bilgisi eklemek.
- Makaleleri Markdown notlarına dönüştürmek.

## Avantajlar
- Tarayıcıda ve Node.js içinde çalışır.
- Çalışma zamanı bağımlılığı yoktur.
- Kaynak URL ile göreli bağlantıları çözebilir.

## Dezavantajlar
- Sayfayı ayrıca indirmeniz gerekir.
- Betikleri çalıştırmadığı için sonradan yüklenen metin eksik kalabilir.
- Girdi boş olamaz ve 10 MiB sınırını aşamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **990** · Fork: **65** · Açık issue/PR: **6** · Son commit: [2026-12-24](https://github.com/taehnkim/webxtract/commit/36afdcec9cd31b28c79ef80b6c661b3932c643bb) · Son sürüm: [v0.0.7](https://github.com/taehnkim/webxtract/releases/tag/v0.0.7) (2026-12-24) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/taehnkim/webxtract)
- Değerlendirme (2026-12-27): aktif. Kendi yayınlarınızdan örneklerle alan doğruluğunu ölçün.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/taehnkim/webxtract/commits/36afdcec9cd31b28c79ef80b6c661b3932c643bb/) aynı güne (2026-12-24) ait. Bunların 3 tanesi birden fazla üst commit içeren birleştirme kaydı. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-12-24 · 36afdce](https://github.com/taehnkim/webxtract/commit/36afdcec9cd31b28c79ef80b6c661b3932c643bb) — 1 dosyada 13 satır eklenmiş, 22 satır silinmiş. Değişen dosyalar — `site/index.html`.

- [2026-12-24 · 3800652](https://github.com/taehnkim/webxtract/commit/38006526a13b0b398759b68352dcddfe4c781060) — 1 dosyada 13 satır eklenmiş, 3 satır silinmiş. Değişen dosyalar — `site/benchmarks.js`.

- [2026-12-24 · fcc9de8](https://github.com/taehnkim/webxtract/commit/fcc9de8bd330eb1b3c697e41987176a1efe27d03) — 1 dosyada 25 satır eklenmiş, 60 satır silinmiş. Değişen dosyalar — `site/index.html`.

## Best practices

**Arama sonucunu kaynakla karşılaştırma**

Webxtract için bir yazar adı, hem başlıkta hem menüde geçen bir terim ve sayfada bulunmayan bir yayın tarihi seçebilirsiniz. Küçük bir doğrulama kümesine üç farklı soru koyun. Birinin yanıtı yalnız tek bir yerde bulunsun. İkinci soruda aynı sözcük iki farklı anlamda geçsin. Üçüncü sorunun yanıtı kaynakta hiç bulunmasın. Son örnek özellikle değerlidir. Her isteğe mutlaka bir sonuç veren bir sistem, en yakın metni doğru yanıt gibi gösterebilir. Beklenen boş sonucu da baştan kaydedin.

İçerik için iki referans sürüm hazırlayın. İlkinde HTML kaynağındaki gerçek satır düzenini, ikincisinde okuyucunun görmesi gereken metni saklayın. Paragraf sınırları, dipnotlar ve bağlantı hedefleri ikinci sürümde açıkça bulunsun. Çıkarıcı boşlukları normalleştirdiğinde ilk sürümle karakter farkı kaçınılmaz olabilir. Buna karşılık dipnot numarasının kaybolması akademik bir makalede önemli bir eksiktir. Bu nedenle yalnız toplam benzerlik puanıyla karar vermek yerine kaybolmaması gereken alanları tek tek sınayın.

- **Senaryo:** Dizinleme → **Nasıl kullanılır:** Ürün sayfalarını ayırmak için `isArticle` değerini kontrol edin.
- **Senaryo:** Arşiv → **Nasıl kullanılır:** Bağlantıları korumak için `extract(html, { url })` çağırın.
- **Senaryo:** Not aktarımı → **Nasıl kullanılır:** Markdown çıktısında görsellerle açıklamalarını eşleştirin.

**Uygulama örneği.** Bir haberin gövdesinden önce uzun bir kategori menüsü, sonunda fotoğraf altı ve ilgili haberler olsun. Beklenen ilk ve son cümleyi işaretleyin. Sadece metin uzunluğunu ölçerseniz eksilen son paragrafın yerini menü doldurabilir. v0.0.7 notlarında 250 Defuddle örneğinde bire bir Markdown eşleşmesi 207’den 236’ya çıkıyor. Aynı notlarda 986 ürün sayfasının 466’sı hâlâ makale olarak işaretleniyor. Arşive kabul için sayfa türünü ayrıca sınamak gerekir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/taehnkim/webxtract/blob/36afdcec9cd31b28c79ef80b6c661b3932c643bb/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Playwright ile Webxtract aynı hattın ardışık parçaları olabilir. İlk HTML içinde makale yoksa önce sayfayı yetkili bir tarayıcı oturumunda yükleyin. Sonra elde ettiğiniz HTML kopyasını farklı çıkarıcılara verin. Readability ile karşılaştırmada iki aracın aynı anda alınmış aynı içeriği görmesi özellikle önemli.

- **Mozilla Readability** — hazır DOM üzerinden okuyucu görünümü için.
- **Playwright** — içeriği yüklemek için JavaScript çalıştırmak gerektiğinde.

## Karar özeti
- ✅ **Kullan:** Elindeki makale HTML’lerini yerel olarak metne dönüştürmek istiyorsan.
- ❌ **Kullanma:** Tek başına URL açıp dinamik sayfayı işleyecek bir araç arıyorsan.
