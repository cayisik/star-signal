# Tables — Mac’te yerel tabloları formüllerle veya bir yapay zekâ ajanıyla düzenleme

**Repo:** https://github.com/taylorotwell/tables · **Dil:** Rust · **Lisans:** Belirtilmemiş

## Ne işe yarar?
Tables küçük hesap tablolarını Mac’te seçtiğiniz klasörde tutar. Hücreleri kendiniz düzenleyebilir veya yerleşik MCP sunucusu üzerinden Codex ya da Claude Code’a bir tablo hazırlatabilirsiniz.

## Kullanım alanları
- Üç tedarikçinin tekliflerini aynı para biriminde karşılaştırmak.
- CSV dosyasındaki harcamaları sıralamak.
- Ürün koduna göre fiyat bulmak.

## Avantajlar
- SUM, IF ve XLOOKUP dahil 100’den fazla işlev sunar.
- Tabloları yerelde, iCloud Drive’da veya Dropbox’ta tutabilirsiniz.
- Ajanın değişikliklerini izleyip Command-Z ile adım adım geri alabilirsiniz.

## Dezavantajlar
- Hazır uygulama Apple Silicon Mac gerektirir.
- README’de XLSX aktarımı belgelenmemiş.
- CSV dışa aktarımı hücre biçimlerini korumaz.
- Depoda açık bir lisans belirtilmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **420** · Fork: **41** · Açık issue/PR: **0** · Son commit: [2026-12-24](https://github.com/taylorotwell/tables/commit/48d81e6c27143803a7b525fbbc9ddf62899baf59) · Son sürüm: [v0.2.0](https://github.com/taylorotwell/tables/releases/tag/v0.2.0) (2026-12-24) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/taylorotwell/tables)
- Değerlendirme (2026-12-27): aktif, v0.2.0 henüz erken bir sürüm.

## Best practices
- **Senaryo:** CSV aktarımı → **Nasıl kullanılır:** Başında sıfır olan ürün kodlarını içe aktardıktan sonra doğrulayın.
- **Senaryo:** Ajan bağlantısı → **Nasıl kullanılır:** Tables’ı Applications klasörüne taşıyıp README’deki MCP komutunu çalıştırın.
- **Senaryo:** Teklif analizi → **Nasıl kullanılır:** Ajana toplam sütunu ekletin ve ilk satırı elle hesaplayın.

## Alternatifler
- **Numbers** — Mac’te hazır grafik şablonları için.
- **Excel** — Makrolu çalışma kitapları için.

## Karar özeti
- ✅ **Kullan:** Mac’te küçük tabloları yerel olarak saklayıp ajanla düzenlemek istiyorsan.
- ❌ **Kullanma:** Intel Mac kullanıyorsan veya Excel dosyalarını tüm özellikleriyle koruman gerekiyorsa.
