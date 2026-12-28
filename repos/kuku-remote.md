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
- **Veri tarihi 2026-12-28:** Yıldız: **1.924** · Fork: **224** · Açık issue/PR: **5** · Son commit: [2026-12-28](https://github.com/kukuvm/kuku-remote/commit/dfbc05ac0b5d56b801a14a4c461fb84845a862a9) · Son sürüm: [v0.1.9.051](https://github.com/kukuvm/kuku-remote/releases/tag/v0.1.9.051) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/kukuvm/kuku-remote)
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
