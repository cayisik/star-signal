# sketch-svg-match — çizimle SVG simgesi arama

**Repo:** https://github.com/made-in-common/sketch-svg-match · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
sketch-svg-match, elle yapılan kaba çizimi SVG simgeleriyle karşılaştıran küçük bir TypeScript kütüphanesidir. Ev çizince ev simgelerini bulabilir veya var olan simgeye benzeyenleri listeleyebilir. Yapay zekâ servisi kullanmaz; çizim ve ikonları 32 × 32 piksellik biçime indirip dış hatlarını karşılaştırır. Tarayıcı, Web Worker ve Node.js içinde çalışır.

## Kullanım alanları
- İkon seçiciye çizerek arama eklemek.
- Adını bilmediğin simgeyi bulmak.
- Farklı ikon paketlerinde benzerleri aramak.
- Bir simgenin çevrilmiş hâlini yakalamak.

## Avantajlar
- **Yerel ve bağımsız:** dış servis, canvas veya ek paket gerektirmez.
- **Hızlı arama:** proje 16 binden fazla ikonu yaklaşık 2 ms'de aradığını bildiriyor.
- **Hazır dizin:** ikonları önceden işleyip küçük dosyada saklayabilirsin.
- **Çizgi ve dolu stil karşılaştırılabilir;** lisans MIT.

## Dezavantajlar
- **Anlam bilmez:** "ayarlar" ile şekli benzeyen başka simgeyi karıştırabilir.
- **İnce ayrıntı kaybolur:** 32 piksele indirme küçük işaretleri siler.
- **Hızı tek başına doğruluk sayma:** ilk on sonuç başarısı README'nin ana bölümünde açık değil.
- **Dönme ve aynalama ek yanlış sonuç getirebilir;** gerekmiyorsa kapat.
- **Yalnız eşleştirir:** ikon paketinin lisansını ve kullanım hakkını sen kontrol etmelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **415** · Fork: **19** · Açık issue/PR: **1** · Son commit: [2026-12-11](https://github.com/made-in-common/sketch-svg-match/commit/3dc66666df8bae9fc1eeaf464520d6b90c31c398) · Son sürüm: [v0.1.1](https://github.com/made-in-common/sketch-svg-match/releases/tag/v0.1.1) (2026-12-11) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/made-in-common/sketch-svg-match)
- Değerlendirme (2026-12-30): **durgun, küçük kapsamlı** — 9 Aralık 2026'da açıldı, 0.1.1 yayımlandı, son değişiklik 11 Aralık. Belgeler incelendi, başarı oranı ölçülmedi.

## Best practices
- **Senaryo:** İkon seçici → **Nasıl kullanılır:** Çizim sonucunu ada göre arama ile birlikte göster.
- **Senaryo:** Kalite → **Nasıl kullanılır:** 30 kullanıcı çizimi topla, doğru ikonun ilk on içinde olma oranını ölç.
- **Senaryo:** Büyük paket → **Nasıl kullanılır:** `SKM1` dizinini derlemede üret, aramayı Web Worker'da çalıştır.

## Alternatifler
- **Icônes** — Hazır sitede ikon aramak yetiyorsa.
- **Fuse.js** — İkonları ad ve etikete göre bulacaksan.
- **CLIP tabanlı arama** — Şekilden çok anlam benzerliği gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Tarayıcıda gizliliği koruyan, hızlı bir "çiz ve ikon bul" özelliği eklemek istiyorsan.
- ❌ **Kullanma:** Karmaşık çizim, fotoğraf veya anlam araması yapacaksan.
