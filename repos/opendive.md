# OpenDive — Ses veya metinle uygulamalar arasında çalışan masaüstü ajanı

**Repo:** https://github.com/elreco/opendive · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
OpenDive pencere içeriğini okuyup denetimlere tıklar ve metin girer. Örneğin açık bir Google Sheets tablosundaki sayıları Excalidraw’da düzenlenebilir bir Mermaid şemasına aktarabilir.

## Kullanım alanları
- Tablodan akış şeması çıkarmak.
- Dışa aktarma düğmesini bulmak.
- Başka bir uygulamada yanıt hazırlamak.
- Kod asistanına onaylı ekran erişimi vermek.

## Avantajlar
- Basit komutları yerelde işler.
- Whisper ve Ollama ile çevrimdışı seçenek sunar.
- Geçici tarayıcı açabilir.
- Yerel MCP sunucusu her görüntü ve eylem için ayrı onay ister.

## Dezavantajlar
- Mac paketi Apple noter onayından geçmemiş.
- Linux’ta oturuma uygun araçlar gerekir.
- Codex bağlantısı uygun plan ve CLI ister.
- Canlı video önizlemesi ana ekranı sürekli paylaşır ve ayrıca ücretlendirilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **184** · Fork: **35** · Açık issue/PR: **7** · Son commit: [2026-12-27](https://github.com/elreco/opendive/commit/63f31dd4fd2294032f674ec6a7571be94bb77a02) · Son sürüm: [v1.11.24](https://github.com/elreco/opendive/releases/tag/v1.11.24) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/elreco/opendive)
- Değerlendirme (2026-12-28): aktif. Hedef işletim sisteminde izinleri ve eylem onaylarını sınayın.

## Best practices
- **Senaryo:** Şema → **Nasıl kullanılır:** Örnek tabloyla başlayıp kutulardaki sayıları kaynakla karşılaştırın.
- **Senaryo:** Web denemesi → **Nasıl kullanılır:** Workspace içinden geçici tarayıcı açın.
- **Senaryo:** MCP → **Nasıl kullanılır:** Her görüntü isteğinde görünür pencereleri kontrol edin.

## Alternatifler
- **Playwright** — tekrarlanabilir tarayıcı testleri için.
- **Shortcuts** — Mac’te önceden tanımlı işlemler için.

## Karar özeti
- ✅ **Kullan:** Farklı uygulamalardaki görsel adımları sesle veya yazıyla yönlendirmek istiyorsan.
- ❌ **Kullanma:** Gözetimsiz ve her çalıştırmada aynı sonucu veren işlemler gerekiyorsa.
