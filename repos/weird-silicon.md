# weird-silicon — Video çözücülerde, yazı tiplerinde ve PDF’lerde sinir ağı deneyleri

**Repo:** https://github.com/alesha-pro/weird-silicon · **Dil:** Python · **Lisans:** MITNC-1.0

## Ne işe yarar?

Yedi deney, hesaplamayı alışılmadık donanım ve belge işleme ortamlarına taşıyor. Ekip ayrıca beklenen performansı vermeyen TEX-KAN denemesini ölçümleriyle anlatıyor.

## Kullanım alanları

- Derslerde özel amaçlı donanımı anlatma
- H.264 ile görüntü işlemenin sınırlarını tartışma
- Yazı şekillendirme motorlarını karşılaştırma
- Başarısız bir hızlandırma deneyini inceleme

## Avantajlar

- Her deney ayrı klasörde belgelenir.
- Bazı örnekler GPU gerektirmez.
- Donanım tablosu deneyleri işlem birimleriyle eşleştirir.
- Olumsuz sonuçlar da karşılaştırma verisi sunar.

## Dezavantajlar

- Bazı deneyler NVIDIA SM86’ya özgüdür.
- Linux bellek deneyinin platform bağımlılıkları vardır.
- Özel lisans Claude kullanımına kısıt getirir.
- Tek bir gösterimin süresi genel model hızını göstermez.

## Repo sağlığı

- **Veri tarihi 2026-12-28:** Yıldız: **590** · Fork: **82** · Açık issue/PR: **11** · Son commit: [2026-12-21](https://github.com/alesha-pro/weird-silicon/commit/ebcce89e15776bab8c2f66d53dfe10059afea678) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/alesha-pro/weird-silicon)
- Değerlendirme (2026-12-28): aktif.

## Best practices

- **Senaryo:** Seminer → **Nasıl kullanılır:** PDF ve yazı tipi örneklerinde hesabı hangi bileşenin yaptığını çizdirin.
- **Senaryo:** Performans incelemesi → **Nasıl kullanılır:** TEX-KAN tablosunda gecikmeyle birlikte çıktı hatasını okuyun.
- **Senaryo:** Ortam seçimi → **Nasıl kullanılır:** GPU’suz ders için CPU ile doğrulanabilen video örneğini seçin.

## Alternatifler

- **PyTorch** — Standart model eğitimi için.
- **ONNX Runtime** — Uygulamalara model çıkarımı eklemek için.

## Karar özeti

- ✅ **Kullan:** Farklı işlem birimlerinin sınırlarını araştırıyorsanız.
- ❌ **Kullanma:** Tek API ile taşınabilir üretim çıkarımı gerekiyorsa.
