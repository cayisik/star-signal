# sketch-svg-match — çizimle SVG simgesi arama

**Repo:** https://github.com/made-in-common/sketch-svg-match · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
sketch-svg-match, elle yapılan kaba çizimi SVG simgeleriyle karşılaştıran küçük bir TypeScript kütüphanesidir. Ev çizince ev simgelerini bulabilir veya var olan simgeye benzeyenleri listeleyebilir. Yapay zekâ servisi kullanmaz; çizim ve ikonları 32 × 32 piksellik biçime indirip dış hatlarını karşılaştırır. Tarayıcı, Web Worker ve Node.js içinde çalışır.

Kütüphane, çizimdeki sırayı veya simgenin adını okumaz. Kullanıcının çizgilerini ortalar, küçük bir siyah-beyaz resme çevirir ve kenarların hangi yöne gittiğini özetler. Aynı işlem ikon paketindeki bütün simgelere önceden yapılır. Arama, bu iki özetin birbirine ne kadar benzediğini puanlamaktır.

Dizini her sayfada yeniden kurmak gerekmez. Bütün paketi derleme sırasında işleyip `SKM1` biçiminde küçük bir ikili dosya saklayabilirsin. Kullanıcı çizince yalnız kendi çizimi hesaplanır, hazır sonuçlarla karşılaştırılır.

## Kullanım alanları
- İkon seçiciye çizerek arama eklemek.
- Adını bilmediğin simgeyi bulmak.
- Farklı ikon paketlerinde benzerleri aramak.
- Bir simgenin çevrilmiş hâlini yakalamak.
- Bir simgeye tıklayınca aynı ailedeki görsel benzerlerini göstermek.
- Tasarım sisteminde neredeyse aynı iki ikonu bulup birini kaldırmak.
- Çocuk uygulamasında yazı bilmeden sembol seçtirmek.

## Avantajlar
- **Yerel ve bağımsız:** dış servis, canvas veya ek paket gerektirmez.
- **Hızlı arama:** proje 16 binden fazla ikonu yaklaşık 2 ms'de aradığını bildiriyor.
- **Hazır dizin:** ikonları önceden işleyip küçük dosyada saklayabilirsin.
- **Çizgi ve dolu stil karşılaştırılabilir;** lisans MIT.
- **Dört karşılaştırma yöntemi var:** kenar yönü, uzaklık, ikisinin karışımı ve çok küçük özet seçilebiliyor. Bellek ile doğruluğu kendi paketinde deneyebilirsin.
- **Iconify dosyasını doğrudan alıyor:** Lucide gibi hazır paketi dönüştürme betiği yazmadan dizine ekleyebiliyorsun.
- **Aşamalı sonuç verebiliyor:** birkaç paket yavaş yüklenirken kullanıcının çizimi bir kez hesaplanıyor; yeni paket geldikçe ilk liste birleştiriliyor.
- **Gerçek ürün kökeni var:** kod Icônes sitesindeki aramadan ayrılmış. Yalnız sıfırdan yazılmış kavram örneği değil.

## Dezavantajlar
- **Anlam bilmez:** "ayarlar" ile şekli benzeyen başka simgeyi karıştırabilir.
- **İnce ayrıntı kaybolur:** 32 piksele indirme küçük işaretleri siler.
- **Hızı tek başına doğruluk sayma:** ilk on sonuç başarısı README'nin ana bölümünde açık değil.
- **Dönme ve aynalama ek yanlış sonuç getirebilir;** gerekmiyorsa kapat.
- **Yalnız eşleştirir:** ikon paketinin lisansını ve kullanım hakkını sen kontrol etmelisin.
- **Puan yüzde doğruluk değildir:** 0,96 benzerlik, sonucun yüzde 96 ihtimalle doğru olduğunu söylemez. Kullanıcıya bu sayıyı güven oranı gibi gösterme.
- **Karmaşık SVG farklı çıkabilir:** yazı, filtre, gömülü resim veya özel CSS kullanan logo, basit yol ve şekillerden oluşan ikon gibi okunmayabilir.
- **Çok benzer sonuç kalabalık yapar:** ev simgesinin on farklı paketteki sürümü ilk sayfayı doldurup başka fikirleri saklayabilir.
- **Kullanıcı kötü başlayabilir:** çizim alanının küçük köşesine atılan iki çizgiyle arama yapmak rastgele sonuç üretir; ne zaman arayacağını tasarlamalısın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **415** · Fork: **19** · Açık issue/PR: **1** · Son commit: [2026-12-11](https://github.com/made-in-common/sketch-svg-match/commit/3dc66666df8bae9fc1eeaf464520d6b90c31c398) · Son sürüm: [v0.1.1](https://github.com/made-in-common/sketch-svg-match/releases/tag/v0.1.1) (2026-12-11) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/made-in-common/sketch-svg-match)
- Değerlendirme (2026-12-30): **durgun, küçük kapsamlı** — 9 Aralık 2026'da açıldı, 0.1.1 yayımlandı, son değişiklik 11 Aralık. Belgeler incelendi, başarı oranı ölçülmedi.

## Best practices
- **Senaryo:** İkon seçici → **Nasıl kullanılır:** Çizim sonucunu ada göre arama ile birlikte göster.
- **Senaryo:** Kalite → **Nasıl kullanılır:** 30 kullanıcı çizimi topla, doğru ikonun ilk on içinde olma oranını ölç.
- **Senaryo:** Büyük paket → **Nasıl kullanılır:** `SKM1` dizinini derlemede üret, aramayı Web Worker'da çalıştır.
- **Senaryo:** Çizim alanı → **Nasıl kullanılır:** Kalem kalktıktan yaklaşık 200 milisaniye sonra ara. Her noktada yeniden sıralama yaparsan sonuçlar kullanıcının eli altında sürekli yer değiştirir.
- **Senaryo:** Sonuç sunumu → **Nasıl kullanılır:** Aynı temel ada sahip ikonları grupla, sonra farklı paketleri aç. Seçilen simgenin adını ve lisansını hemen yanında göster.
- **Senaryo:** Döndürme → **Nasıl kullanılır:** Ok aramasında dönmeyi kapat, çünkü sağ ve sol farklı anlam taşır. Dekoratif desende aç ve kullanıcının bunu görmesini sağla.
- **Senaryo:** Dizin sürümü → **Nasıl kullanılır:** İkon paketi, kütüphane ve algoritma sürümünü dosya adına yaz. Yalnız ikonları yenileyip eski ikili dizini bırakırsan seçilen simge bulunmayabilir.
- **Senaryo:** Mobil test → **Nasıl kullanılır:** Parmak ve kalemle 20 aynı simgeyi çizdir. İlk on başarıyı masaüstü faresinden ayrı hesapla; parmak çizgisi daha kalın ve titrek olur.
- **Senaryo:** Boş durum → **Nasıl kullanılır:** Tek nokta veya çok kısa çizgide arama yapma. "Biraz daha çiz" mesajı göster ve klavyeyle ad arama yolunu her zaman bırak.

## Alternatifler
- **Icônes** — Hazır sitede ikon aramak yetiyorsa.
- **Fuse.js** — İkonları ad ve etikete göre bulacaksan.
- **CLIP tabanlı arama** — Şekilden çok anlam benzerliği gerekiyorsa.
- **@xenova/transformers** — Tarayıcıda model kullanarak anlam ve görüntü benzerliğini birlikte arayacaksan.
- **Iconify** — Çizim değil, geniş ikon koleksiyonlarına tek biçimle erişmek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Tarayıcıda gizliliği koruyan, hızlı bir "çiz ve ikon bul" özelliği eklemek istiyorsan.
- ❌ **Kullanma:** Karmaşık çizim, fotoğraf veya anlam araması yapacaksan.
