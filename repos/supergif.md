# supergif — Sıkıştırma maliyetine göre renk seçen Rust GIF kodlayıcısı

**Repo:** https://github.com/jordanful/supergif · **Dil:** Rust, Python · **Lisans:** MIT

## Ne işe yarar?
Supergif, videodan daha küçük GIF hazırlamaya çalışan komut satırı aracıdır. Renkleri yalnız görünüşe göre değil, dosyada ne kadar yer kaplayacağına göre seçer. Önceki kareden değişmeyen bölgeleri tekrar kullanır. Boyut ile ayrıntı dengesini `--rate` ayarıyla değiştirirsin. Çıktı normal GIF olduğu için yaygın uygulamalarda açılır.

## Kullanım alanları
- README'ye küçük ekran kaydı koymak.
- E-postada GIF zorunluysa boyutu azaltmak.
- Aynı klibin üç kalite sürümünü karşılaştırmak.
- GIF sıkıştırma yöntemini incelemek.

## Avantajlar
- **Belirgin yayımlanmış kazanç:** 11 klipte rakiplerden ortalama %26-32 küçük dosya bildiriliyor.
- **Tek ana ayar:** düşük `rate` ayrıntıyı, yüksek `rate` boyutu öne çıkarır.
- **Ham sonuç ve tekrar yolu açık;** rapor yalnız başlık sayısı vermiyor.
- **Homebrew kurulumu** ve MIT lisansı var.

## Dezavantajlar
- **Her videoda aynı kazanç yok:** renkli çekim ve ekran kaydı farklı davranır.
- **Küçük yazı bozulabilir:** genel kalite puanı ince harfi yakalamayabilir.
- **Geçici alan ister:** 854 × 480 ve 20 FPS'de dakika başına yaklaşık 1,5 GB kullanıyor.
- **Windows paketi belirtilmiyor;** elle kurulum Python 3.11+ ve ffmpeg gerektirir.
- **Değişken kare hızlı video desteği PR'da;** telefon kaydında zamanlamayı kontrol et.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **244** · Fork: **7** · Açık issue/PR: **2** · Son commit: [2026-12-25](https://github.com/jordanful/supergif/commit/0ef2ad85e8d61cf0df1fc37758349c32ef53e5e6) · Son sürüm: [v0.1.2](https://github.com/jordanful/supergif/releases/tag/v0.1.2) (2026-12-25) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/jordanful/supergif)
- Değerlendirme (2026-12-30): **aktif, erken sürüm** — 18 Aralık 2026'da açıldı, 0.1.2 yayımlandı, son değişiklik 25 Aralık. Belgeler incelendi, kendi GIF testimiz yapılmadı.

## Best practices
- **Senaryo:** Ekran kaydı → **Nasıl kullanılır:** 5 saniyeyi geçme, 640 piksel ve `--rate 0.5` ile başlayıp küçük yazıyı oku.
- **Senaryo:** Dosya sınırı → **Nasıl kullanılır:** Aynı genişlikte `rate` 1 ve 2,5 sonuçlarını yan yana izle.
- **Senaryo:** Telefon videosu → **Nasıl kullanılır:** Önce sabit FPS'li MP4'e çevir, sonra GIF süresini özgünle karşılaştır.

## Alternatifler
- **gifski** — Daha yerleşik ve kalite odaklı araç istiyorsan.
- **WebP / AVIF** — Hedef site hareketli modern biçimleri kabul ediyorsa.
- **MP4** — Ses, küçük dosya veya uzun video gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** GIF kullanmak zorundaysan ve kısa klipte dosya boyutunu gerçek örnekle düşürmek istiyorsan.
- ❌ **Kullanma:** Video biçimi serbestse, uzun kayıt yapacaksan veya Windows'ta hazır kurulum gerekiyorsa.
