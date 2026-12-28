# tastelab — Kodlama ajanıyla arayüz taslaklarını tarayıcıda karşılaştırma

**Repo:** https://github.com/PostHog/tastelab · **Dil:** Rust · **Lisans:** MIT (Cargo.toml)

## Ne işe yarar?
Yerel MCP sunucusu, ajanın hazırladığı arayüz seçeneklerini tarayıcıda gösteriyor. Metni değiştirip taslak üzerine yorum bırakabiliyorsunuz. Build this seçimi uygulamayı kodlayacak ajana iletiyor.

## Kullanım alanları
- İki fiyatlandırma düzenini karşılaştırmak.
- Boş liste mesajını düzenlemek.
- Menü geçişinin hızını seçmek.
- Bir formda eksik alanı çizerek göstermek.

## Avantajlar
- İki taslağı yan yana gösteriyor.
- Yorumlar ilgili öğenin üzerinde duruyor.
- Düzenlenebilir metinlerde farkları ajana iletiyor.
- Codex ve Claude Code dahil birden fazla istemci destekliyor.

## Dezavantajlar
- MCP istemcisi yapılandırılmalı.
- Karar aşamasında insan yanıtı gerekiyor.
- Satır içi düzenleme için metin alanları işaretlenmeli.
- Bağımsız HTML taslağı uygulamanın gerçek stillerinden sapabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **812** · Fork: **23** · Açık issue/PR: **3** · Son commit: [2026-12-22](https://github.com/PostHog/tastelab/commit/5a83a91710c380f80beda410a48583f079bc51c1) · Son sürüm: [v0.2.1](https://github.com/PostHog/tastelab/releases/tag/v0.2.1) (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/PostHog/tastelab)
- Değerlendirme (2026-12-28): Aktif. MIT bilgisi Cargo.toml dosyasında yer alıyor.

## Best practices
- **Senaryo:** Yerleşim → **Nasıl kullanılır:** İki sürümde aynı metni kullanıp yalnızca sütun sayısını değiştirin.
- **Senaryo:** Çeviri → **Nasıl kullanılır:** En uzun Türkçe düğme metnini dar taslakta deneyin.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Seçilen taslağı gerçek sayfayla aynı ekran genişliğinde karşılaştırın.

## Alternatifler
- **Figma** — Ekipçe ayrıntılı prototip hazırlamak için.
- **Storybook** — Gerçek bileşen durumlarını incelemek için.

## Karar özeti
- ✅ **Kullan:** Ajan kod yazmadan önce görsel seçenekleri değerlendirmek istiyorsan.
- ❌ **Kullanma:** Gerçek uygulama üzerinde otomatik görsel regresyon testi gerekiyorsa.
