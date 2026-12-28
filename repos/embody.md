# embody — Ajanlara bulutta gerçek telefon ve test makinesi sağlayan TestMu araçları

**Repo:** https://github.com/LambdaTest/embody · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Embody ile ajan, barındırılan MCP sunucusundan cihaz kiralar, uygulamayı açar ve ekranı inceleyebilir. Web testlerinde Playwright veya Puppeteer doğrudan buluttaki Chrome'a bağlanabilir.

## Kullanım alanları
- Android kurulum akışını sınamak.
- iOS Simulator ile gerçek iPhone'u karşılaştırmak.
- Linux masaüstünde hata üretmek.
- Chrome'da ödeme formunu test verileriyle denemek.

## Avantajlar
- Canlı panel oturumları birlikte gösterir.
- Ekran kaydı hata raporunu destekler.
- Ajan cihaz günlüklerini okuyabilir.
- Kiralama bitince ortam temizlenir.

## Dezavantajlar
- Bulut bağlantısı gerekir.
- Tarayıcı ve cihazlar aynı kredi havuzunu tüketir.
- Gerçek telefonlarda masaüstündeki komut araçları bulunmaz.
- Temizlikten önce gerekli kayıtları dışarı almalısınız.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **130** · Fork: **6** · Açık issue/PR: **6** · Son commit: [2026-12-23](https://github.com/LambdaTest/embody/commit/fffa5f3365588f8ff9a0b01f4bf6d0338e29e08f) · Son sürüm: [cli-v0.1.6](https://github.com/LambdaTest/embody/releases/tag/cli-v0.1.6) (2026-12-23) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/LambdaTest/embody)
- Değerlendirme (2026-12-28): Aktif. CLI sürümü ve bulut hizmetinin özelliklerini ayrı izleyin.

## Best practices
- **Senaryo:** İlk test → **Nasıl kullanılır:** Emülatörde giriş ekranının görüntüsünü alın.
- **Senaryo:** Cihaz farkı → **Nasıl kullanılır:** Aynı derlemeyi simülatörde ve telefonda deneyin.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Günlükleri kaydedip kiralamayı hemen sonlandırın.

## Alternatifler
- **Appium** — Kendi cihaz havuzunda test otomasyonu için.
- **Playwright** — Yerel tarayıcı testleri için.

## Karar özeti
- ✅ **Kullan:** Ajanın farklı cihazlarda uygulama davranışını gözlemlemesi gerekiyorsa.
- ❌ **Kullanma:** Derlemelerin kurum dışına çıkamıyorsa.
