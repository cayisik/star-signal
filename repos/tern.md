# tern — Terminal oturumlarını ve proje dosyalarını aynı pencerede tutar

**Repo:** https://github.com/stencil-hq/tern · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Tern kabukları kullanıcıya özel bir arka plan sürecinde çalıştırır. Pencereyi kapatıp açtığınızda derleme çıktısının yanına kaynak dosyayı ve Markdown notlarını yerleştirebilirsiniz.

## Kullanım alanları
- Uzun bir derlemeyi izlemek.
- Uzak sunucudaki oturuma yeniden bağlanmak.

## Avantajlar
- Editör Git değişikliklerini satır kenarında gösterir.
- Komut satırından bölme açabilir ve çıktıyı yakalayabilirsiniz.

## Dezavantajlar
- Kaydedilen ekran geçmişi hassas çıktı içerebilir.
- Yeniden başlatmada ekranın geri gelmesi çalışan işin sürdüğünü garanti etmez.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/stencil-hq/tern/commit/cdbd31cad1e033cac9196fff70bcde181042297a) · Yıldız: **3409** · Fork: 384 · Açık issue/PR: 647 · Son sürüm: [v1.0.5](https://github.com/stencil-hq/tern/releases/tag/v1.0.5) (2026-12-27)
- Değerlendirme (2026-12-28): Aktif. Oturum koruyan servis güncellemeleri macOS ve Linux için belgelenmiş.

## Best practices
- **Senaryo:** Devamlılık → **Nasıl kullanılır:** Bir sayaç başlatıp pencereyi kapatın. Geri döndüğünüzde sayacın ilerlediğini doğrulayın.
- **Senaryo:** Hata raporu → **Nasıl kullanılır:** tern capture çıktısını paylaşmadan önce özel yolları ayıklayın.

## Alternatifler
- **tmux** — SSH üzerinden metin oturumları için.
- **WezTerm** — Lua ile terminal yapılandırmak için.

## Karar özeti
- ✅ **Kullan:** Kod ve günlükleri kalıcı bölmelerde birlikte inceliyorsan.
- ❌ **Kullanma:** Yalnızca sunucuda çalışan metin tabanlı bir araç arıyorsan.
