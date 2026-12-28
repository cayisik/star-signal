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
- **Veri tarihi 2026-12-28:** Yıldız: **3.449** · Fork: **397** · Açık issue/PR: **749** · Son commit: [2026-12-28](https://github.com/stencil-hq/tern/commit/67f5e36973d72de5fd5e83283f3e50d53de649e0) · Son sürüm: [v1.0.6](https://github.com/stencil-hq/tern/releases/tag/v1.0.6) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/stencil-hq/tern)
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
