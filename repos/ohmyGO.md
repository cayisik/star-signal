# ohmyGO — Go projelerinde ajanların yaptığı değişiklikleri denetleyen araçlar

**Repo:** https://github.com/boracomet/ohmyGO · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
Go geliştirme rehberini bağımsız komut satırı araçlarıyla birleştirir. audit komutu sözdizimi ağacını tarayarak yok sayılan hata değerlerini işaretler.

## Kullanım alanları
- Ajanın yazdığı kodu incele.
- Go’ya taşınan bir işlevin çıktısını karşılaştır.

## Avantajlar
- Araçlar ajansız çalışır.
- Taşıma rehberi önce profil çıkarmayı önerir.

## Dezavantajlar
- Katı lint kuralları eski projelerde çok uyarı üretebilir.
- Statik tarama tüm goroutine sızıntılarını yakalayamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **144** · Fork: **6** · Açık issue/PR: **0** · Son commit: [2026-12-08](https://github.com/boracomet/ohmyGO/commit/da37be8e19d9a715259c2c26d3ee485f0db5c95f) · Son sürüm: [v0.3.1](https://github.com/boracomet/ohmyGO/releases/tag/v0.3.1) (2026-12-07) · Son push: 2026-12-08 · Arşiv: hayır · [GitHub](https://github.com/boracomet/ohmyGO)
- Değerlendirme (2026-12-28): 0.3 serisi yayımlanmış. Kuralları önce tek pakette dene.

## Best practices
- **Senaryo:** Denetim → **Nasıl kullanılır:** BLANK_ERROR_DROP uyarılarında dönüş değerinin türünü incele.
- **Senaryo:** Taşıma → **Nasıl kullanılır:** Eski uygulamanın örnek çıktılarını test verisi olarak sakla.

## Alternatifler
- **go vet** — standart kontroller.
- **golangci-lint** — özelleştirilebilir lint.

## Karar özeti
- ✅ **Kullan:** Ajan ve ekip aynı kontrolleri çalıştıracaksa.
- ❌ **Kullanma:** Yalnızca temel Go kontrolleri yeterliyse.
