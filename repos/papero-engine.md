# Papero Engine — taranmış sayfaları tarayıcıda düzelten TypeScript kütüphanesi

**Repo:** https://github.com/joshpuckett/papero-engine · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Papero Engine bir sayfa fotoğrafını veya taramasını okuyup eğimi, kenar boşluklarını ve gölgeleri düzeltir. Sonucu yeni bir Canvas yüzeyine çizer ve özgün görüntüyü korur.

## Kullanım alanları
- Eğik kitap taramalarını düzeltmek.
- Bir bölüm boyunca kenar boşluklarını eşitlemek.
- Eski sayfalardaki sararmayı azaltmak.
- Tarayıcıda önce ve sonra görünümü sunmak.

## Avantajlar
- Ağ çağrısı yapmadan çalışır.
- Çalışma zamanı bağımlılığı veya model indirmesi yoktur.
- Varsayılan ayarlar kâğıdın rengini korur.
- Açı ve yatay konum elle düzeltilebilir.

## Dezavantajlar
- Girdi okunabilir, opak bir 2B Canvas olmalıdır.
- PDF sayfalarını önce görüntüye dönüştürmek gerekir.
- PDF dışa aktarımı ve işlerin arka planda dağıtımı kapsam dışıdır.
- Diskten açılan demodaki hazır örnekler kayıtlı sonuçları gösterir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **162** · Fork: **13** · Açık issue/PR: **2** · Son commit: [2026-12-21](https://github.com/joshpuckett/papero-engine/commit/1092297f351e31c83bda948208a4d1546ea53ea7) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/joshpuckett/papero-engine)
- Değerlendirme (2026-12-27): aktif. Sürüm yayımlanmamış, kaynak ve tarayıcı betiği mevcut.

## Best practices
- **Senaryo:** Yerel test → **Nasıl kullanılır:** `index.html` dosyasını açıp Open image ile kendi taramanızı seçin.
- **Senaryo:** Kitap → **Nasıl kullanılır:** `analyzePage` ile sayfaları ölçüp `register` ile benzer düzenleri gruplandırın.
- **Senaryo:** Renk → **Nasıl kullanılır:** `restorePage` sonucunu varsayılan ayarlarda inceleyip sararma için `deyellow` değerini kademeli artırın.

## Alternatifler
- **ScanTailor Advanced** — masaüstünde etkileşimli toplu düzenleme için.
- **OCRmyPDF** — aranabilir metin katmanı olan PDF üretmek için.

## Karar özeti
- ✅ **Kullan:** Web uygulamana yerel sayfa düzeltme eklemek istiyorsan.
- ❌ **Kullanma:** Tek başına PDF okuyan, metin tanıyan ve PDF yazan bir çözüm gerekiyorsa.
