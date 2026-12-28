# Project Blueprint — Kodlama öncesinde kapsamı ve teslim adımlarını belgeleyen ajan becerisi

**Repo:** https://github.com/ZeeMaicee/project-blueprint · **Dil:** Perl · **Lisans:** MIT

## Ne işe yarar?
Project Blueprint bir fikri veya mevcut kod tabanını aşamalı bir uygulama planına dönüştürür. Gereksinimleri kaynaklarıyla ilişkilendirir ve her aşamada gözden geçiren kişiden onay bekler.

## Kullanım alanları
- Yeni ürünün kapsamını çizmek.
- Figma kararlarını kayda geçirmek.
- Eski sistemi belgelemek.
- Kod ajanına görev sırası hazırlamak.

## Avantajlar
- AGENTS.md üretir.
- Belgeler arası tutarlılığı denetler.
- Gereksinim kontrol listesini inceleyene bırakır.
- Lean ve Custom seçenekleriyle gereksiz belgeler elenebilir.

## Dezavantajlar
- Dört aşamanın onayı zaman alır.
- Tam paket küçük işler için ağır olabilir.
- Belgeler kod değiştikçe bakım ister.
- Güvenlik kontrol listesi çalışan sistemin güvenliğini kanıtlamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **137** · Fork: **16** · Açık issue/PR: **2** · Son commit: [2026-12-26](https://github.com/ZeeMaicee/project-blueprint/commit/4bf1d99297130ce349aa3412e739edf26985b0ea) · Son sürüm: [v1.11.0](https://github.com/ZeeMaicee/project-blueprint/releases/tag/v1.11.0) (2026-12-24) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/ZeeMaicee/project-blueprint)
- Değerlendirme (2026-12-28): aktif. Şablon sürümünü planla birlikte kaydedin.

## Best practices
- **Senaryo:** Arayüzsüz servis → **Nasıl kullanılır:** Lean kipinde 09 belgesini gerekçesiyle N/A işaretleyin.
- **Senaryo:** Mevcut tasarım → **Nasıl kullanılır:** Renk ve yazı tipi kararlarını 09-uiux-spec.md içinde kaynak tasarımla eşleştirin.
- **Senaryo:** Aşama sonu → **Nasıl kullanılır:** validate-docs.sh çıktısını review-digest.sh özetiyle birlikte inceleyin.

## Alternatifler
- **GitHub Issues** — tekil hata takibi için.
- **ADR** — yalnızca mimari kararların gerekçelerini kaydetmek için.

## Karar özeti
- ✅ **Kullan:** Ekip ve ajanların aynı gereksinimlere göre aşamalı çalışması gerekiyorsa.
- ❌ **Kullanma:** Küçük bir düzeltme yapıyorsan veya aşamaları inceleyecek kimse yoksa.
