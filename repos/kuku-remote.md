# KuKu Remote — masaüstü paylaşımı ve kalıcı terminal sunan uzaktan erişim aracı

**Repo:** https://github.com/kukuvm/kuku-remote · **Dil:** Rust · **Lisans:** AGPL-3.0-only

## Ne işe yarar?
KuKu Remote bilgisayarınıza başka bir cihazdan veya tarayıcıdan bağlanır. Grafik arayüzle çalışabilir ya da SSH kurmadan terminal oturumu açabilirsiniz.

## Kullanım alanları
- İzinli bir destek oturumunda ekran paylaşmak.
- Tabletten ofis bilgisayarını kullanmak.
- Uzun süren bir derlemeyi terminalden izlemek.

## Avantajlar
- Kendi aktarma sunucunuzu çalıştırabilirsiniz.
- Lite sürümü WebView gerektirmez.
- Resmî paketlerin derleme kaynağı GitHub üzerinden doğrulanabilir.

## Dezavantajlar
- iPhone ve iPad hedef cihazken yalnızca ekran paylaşılır.
- Lite sürümünde görüntü işleme yükü işlemciye kalır.
- Kendi aktarma sunucunuzun bakımını üstlenirsiniz.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/kukuvm/kuku-remote/commit/af5262a659e207f74248dfaf1c9209f38b55e14e) · Yıldız: **1883** · Fork: 221 · Açık issue/PR: 7 · Son sürüm: [v0.1.9.040](https://github.com/kukuvm/kuku-remote/releases/tag/v0.1.9.040) (2026-12-24)
- Değerlendirme (2026-12-27): aktif. Cihaz rollerini sürüm tablosundan kontrol edin.

## Best practices
- **Senaryo:** Eski bilgisayar → **Nasıl kullanılır:** Lite ile kısa bir oturum açıp işlemci kullanımını ölçün.
- **Senaryo:** Bağlantı kesintisi → **Nasıl kullanılır:** Deneme terminalinde bağlantıyı kesip aynı oturuma dönün.
- **Senaryo:** Destek → **Nasıl kullanılır:** Önce yalnızca ekran paylaşarak sorunu birlikte inceleyin.

## Alternatifler
- **RustDesk** — mevcut RustDesk sunucunuza bağlanmak için.
- **tmux + SSH** — yalnızca kalıcı kabuk oturumları için.

## Karar özeti
- ✅ **Kullan:** Farklı cihazlardan hem masaüstüne hem terminale erişmek istiyorsan.
- ❌ **Kullanma:** Uzaktaki iPhone’u doğrudan kontrol etmen gerekiyorsa.
