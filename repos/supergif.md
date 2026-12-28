# supergif — Sıkıştırma maliyetine göre renk seçen Rust GIF kodlayıcısı

**Repo:** https://github.com/jordanful/supergif · **Dil:** HTML · **Lisans:** MIT

## Ne işe yarar?
Supergif her sahne için bir palet oluşturur ve önceki karenin değişmeyen bölgelerini yeniden kullanır. Çıktı standart GIF89a biçimindedir.

## Kullanım alanları
- README için kısa ekran kayıtlarını küçültmek.
- Aynı klibin farklı boyutlardaki sürümlerini karşılaştırmak.

## Avantajlar
- Projenin 11 kliplik testinde benzer ölçülen kalitede yüzde 26–32 daha az bayt kullanılmış.
- Tek bir --rate ayarıyla ayrıntı ve boyut dengesi değişir.

## Dezavantajlar
- Kazanç içeriğe bağlıdır. Küçük yazılardaki bozulmalar genel kalite puanında kaybolabilir.
- Elle kurulum Python 3.11+ ve FFmpeg gerektirir. GitHub’ın HTML etiketi kodlayıcının dilini yansıtmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **231** · Fork: **7** · Açık issue/PR: **2** · Son commit: [2026-12-25](https://github.com/jordanful/supergif/commit/0ef2ad85e8d61cf0df1fc37758349c32ef53e5e6) · Son sürüm: [v0.1.2](https://github.com/jordanful/supergif/releases/tag/v0.1.2) (2026-12-25) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/jordanful/supergif)
- Değerlendirme (2026-12-28): v0.1.2 paketleri mevcut. Kendi klibinizle kıyaslayın.

## Best practices
- **Senaryo:** Boyut sınırı → **Nasıl kullanılır:** Genişliği ve kare hızını sabitleyip --rate 1 ile 2.5 sonuçlarını karşılaştırın.
- **Senaryo:** Arayüz kaydı → **Nasıl kullanılır:** --rate 0.5 ile ince çizgileri ve yazıyı gerçek boyutta kontrol edin.

## Alternatifler
- **gifski** — kalite odaklı bir karşılaştırma için.
- **FFmpeg** — farklı video biçimleri de gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** GIF zorunluysa ve dosya boyutu önemliyse.
- ❌ **Kullanma:** Her klipte sabit bir tasarruf oranı gerekiyorsa.
