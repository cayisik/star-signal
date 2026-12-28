# ChipCell — tek mikrodenetleyicide LTE bağlantısını gösteren laboratuvar deneyi

**Repo:** https://github.com/whstudio123/ChipCell · **Dil:** C · **Lisans:** GPL-3.0

## Ne işe yarar?
ChipCell, ESP32-S31 üzerinde test SIM’ini doğrular ve telefona LTE üzerinden yerel bir web sayfası sunar. Ekip bu sonucu RF korumalı laboratuvarda iPhone 16 ve vivo S17t ile ayrı ayrı elde etmiş.

## Kullanım alanları
- LTE kayıt sürecini derslerde incelemek.
- Gömülü sistemlerde işlem yükünü tartışmak.
- İki telefonun deney sonuçlarını karşılaştırmak.

## Avantajlar
- Sinyal üretimi ve web sunucusu aynı çipte çalışır.
- Mimari ve ölçüm sonuçları ayrı belgelenmiş.
- Yerel sayfa, bağlantının sonucunu görünür kılar.

## Dezavantajlar
- Yalnızca yetkili, RF korumalı laboratuvarlara uygun.
- Güç verildiğinde veya sıfırlamada yayın başlayabilir.
- Varsayılan demo yalnızca yerel sayfayı sunar.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.290** · Fork: **262** · Açık issue/PR: **1** · Son commit: [2026-12-22](https://github.com/whstudio123/ChipCell/commit/7e934e4a6901b243a9d4ccabe1f371c827599d0b) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/whstudio123/ChipCell)
- Değerlendirme (2026-12-27): aktif deneysel proje. Belgelenen cihaz kapsamı dar.

## Best practices
- **Senaryo:** Ders → **Nasıl kullanılır:** Mimari çiziminde kayıt ve sayfa isteğini ayrı işaretleyin.
- **Senaryo:** Sonuç incelemesi → **Nasıl kullanılır:** Her telefon için kayıt ve sayfa yükleme bulgularını ayrı kaydedin.
- **Senaryo:** Donanımsız çalışma → **Nasıl kullanılır:** Performans belgesinden işlem süresi darboğazlarını çıkarın.

## Alternatifler
- **ns-3** — radyo yayını olmadan ağ simülasyonu için.
- **srsRAN 4G** — bilgisayar tabanlı LTE laboratuvarları için.

## Karar özeti
- ✅ **Kullan:** Tek çipte LTE’nin sınırlarını belgelenmiş bir deney üzerinden incelemek istiyorsan.
- ❌ **Kullanma:** Sahada kullanılacak bir baz istasyonu veya internet erişimi arıyorsan.
