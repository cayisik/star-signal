# true-story-video — Birincil kaynaklardan kısa belgesel hazırlayan ajan becerisi

**Repo:** https://github.com/EH-bitcoin/true-story-video · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Beceri, ajanı bir soruyla açılış yapmaya ve izleyiciye belgedeki ipucunu bulacak süre tanımaya yönlendirir. Örnek filmde izleyici Harvard Mark II kayıt defterine yapıştırılmış güveyi arar.

## Kullanım alanları
- Arşiv sayfasını kısa bir filme dönüştürmek.
- Müze videosunda küçük bir ayrıntıyı göstermek.
- Kurguyu başka bir editöre devretmek.

## Avantajlar
- Varsayılan teslim MP4 ve düzenleme paketini içerir.
- Temiz görüntü ve ayrı ses katmanları yeniden seslendirmeyi kolaylaştırır.
- Kontrol betiği dışa aktarılan videodan inceleme kareleri çıkarır.

## Dezavantajlar
- Yalnızca metin üreten ajan filmi tamamlayamaz.
- Yerel denetimler Python 3.8+ ve FFmpeg ister.
- Arşiv görsellerinin kullanım hakları ayrıca incelenmeli.
- Teknik rapor tarihsel yorumu doğrulamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **202** · Fork: **13** · Açık issue/PR: **0** · Son commit: [2026-12-11](https://github.com/EH-bitcoin/true-story-video/commit/80d23ce60f2333afbfe858aa9a474c4d97ee22cb) · Son sürüm: [v1.2.1](https://github.com/EH-bitcoin/true-story-video/releases/tag/v1.2.1) (2026-12-08) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/EH-bitcoin/true-story-video)
- Değerlendirme (2026-12-28): Yakın zamanda güncellendi. Örnek filmle teslim kontrolü denenebilir.

## Best practices
- **Senaryo:** Okunabilirlik → **Nasıl kullanılır:** Altyazı açıkken ipucunu örten kareleri işaretleyin.
- **Senaryo:** Doğrulama → **Nasıl kullanılır:** Güve örneğinde olayın tarihiyle bug teriminin ilk kullanımını ayırın.
- **Senaryo:** Devir → **Nasıl kullanılır:** Paketi ayrı bir klasörde açıp anlatımı kapatarak yeniden çıktı alın.

## Alternatifler
- **DaVinci Resolve** — kare kare elle kurgu için.
- **Remotion** — tekrarlanan video şablonlarını React ile üretmek için.

## Karar özeti
- ✅ **Kullan:** Belgedeki kanıtı görünür tutan, yeniden düzenlenebilir kısa filmler istiyorsan.
- ❌ **Kullanma:** Tek başına çalışan bir video düzenleyici arıyorsan.
