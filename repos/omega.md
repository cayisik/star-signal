# omega — Uzun süre çalışan ajan ekipleri için TypeScript çatısı

**Repo:** https://github.com/future-agi/omega · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Omega bir hedefi uzman ajanlara paylaştırır ve ilerlemeyi oturumlar arasında saklar. Bir zamanlama veya webhook geldiğinde ekip kaldığı yerden çalışabilir.

## Kullanım alanları
- Haftalık rapor derlemek.
- Yeni talepleri sınıflandırmak.
- Uzun araştırmaları alt konulara bölmek.

## Avantajlar
- Ekip ortak harcama sınırı kullanabilir.
- Bellek depoları değiştirilebilir.
- Kesintiden sonra görev sürdürülebilir.

## Dezavantajlar
- npm kurulumu Node.js 22.18+ ister.
- Linux kabuk yalıtımı kullanıcı ad alanlarına bağlıdır.
- CI Linux x64 üzerinde çalışıyor, macOS kapsamı eksik.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **7.048** · Fork: **155** · Açık issue/PR: **127** · Son commit: [2026-12-27](https://github.com/future-agi/omega/commit/5b82a030ed72fd9f5fc92b6a71b95264686d288e) · Son sürüm: [v1.15.3](https://github.com/future-agi/omega/releases/tag/v1.15.3) (2026-12-27) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/future-agi/omega)
- Değerlendirme (2026-12-28): Aktif. Hedef sistemde kabuk yalıtımını doğrulayın.

## Best practices
- **Senaryo:** Bütçe → **Nasıl kullanılır:** Tek rapor için harcama sınırı koyup ajan başına tüketimi izleyin.
- **Senaryo:** Kurtarma → **Nasıl kullanılır:** Deneme işini yarıda durdurup yeniden başlatın ve yinelenen çıktıları kontrol edin.

## Alternatifler
- **LangGraph** — açıkça tanımlı durum geçişleri için.
- **Temporal** — dayanıklı iş akışları için.

## Karar özeti
- ✅ **Kullan:** Olaylarla uyanan ve ortak bütçe kullanan ajanlar geliştiriyorsan.
- ❌ **Kullanma:** Tek bir model çağrısı işi bitiriyorsa.
