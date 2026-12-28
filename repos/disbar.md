# disbar — macOS koruma göstergelerinin görünümünü yöneten menü çubuğu aracı

**Repo:** https://github.com/stuible/disbar · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Disbar, bir uygulama System & App Protection Override yetkisini kullanırken görünen simgeyi ve Canlı Etkinliği yönetir. Göstergenin değişmesi uygulamanın yetkisini değiştirmez.

## Kullanım alanları
- Menü çubuğu kalabalığını azaltmak.
- Büyük bildirimi küçük simgeyle karşılaştırmak.
- Yakın zamanda yetki kullanan uygulamaları incelemek.
- Uyanma sonrası gösterge durumunu kontrol etmek.

## Avantajlar
- Uygulama bazında ayrım sunuyor.
- Durum satırı doğrulama sorunlarını bildiriyor.
- Tam Disk Erişimi gerektirmiyor.
- Dahili kaldırıcı eski görünüm ayarlarını geri yüklüyor.

## Dezavantajlar
- Uyarıları gizlemek beklenmedik kullanımı fark etmeyi zorlaştırır.
- Hazır paket Apple Silicon ve macOS 27.3+ istiyor.
- İki sistem ayar dosyasına erişim istiyor.
- Simgenin durumu her zaman doğrulanamıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **707** · Fork: **23** · Açık issue/PR: **12** · Son commit: [2026-12-26](https://github.com/stuible/disbar/commit/58d79a482e607a08b3ad98d674318652f929ce33) · Son sürüm: [v1.7.2](https://github.com/stuible/disbar/releases/tag/v1.7.2) (2026-12-24) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/stuible/disbar)
- Değerlendirme (2026-12-28): aktif, v1.7.2 sonrasında çeviri güncellemeleri var.

## Best practices
- **Senaryo:** Kişisel Mac → **Nasıl kullanılır:** Tüm uygulamalarda görünür bir gösterge bırakın.
- **Senaryo:** Yetki denetimi → **Nasıl kullanılır:** Beklenmedik bir uygulamayı Sistem Ayarları üzerinden inceleyin.
- **Senaryo:** Geri dönüş → **Nasıl kullanılır:** Önceki ayarları geri almak için dahili kaldırıcıyı kullanın.

## Alternatifler
- **macOS** — yerleşik uyarıları korumak için.
- **Ice** — sıradan menü çubuğu simgelerini düzenlemek için.

## Karar özeti
- ✅ **Kullan:** Kişisel Mac’inde görünür bir uyarıyı daha küçük biçimde tutmak istiyorsan.
- ❌ **Kullanma:** Kurum politikası tüm sistem uyarılarının korunmasını gerektiriyorsa.
