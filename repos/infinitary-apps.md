# infinitary-apps — Birden çok yapay zekâ ajanını yöneten masaüstü uygulaması

**Repo:** https://github.com/infinitary-labs/infinitary-apps · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Infinitary’de işi sesle veya yazıyla bir koordinatöre anlatırsınız. Koordinatör görevleri ajanlara dağıtır ve karar gerektiren konuları kanıtlarıyla kartlarda toplar.

## Kullanım alanları
- Bir hatayı araştırırken test hazırlatmak.
- Düzenli araştırma görevleri planlamak.
- Mimari seçenekleri karşılaştırmak.

## Avantajlar
- Farklı model sağlayıcılarını birlikte kullanabilirsiniz.
- Ajanlar projenin kendi testlerini çalıştırabilir.
- Karar kartları riskleri ve değişiklikleri özetler.

## Dezavantajlar
- Windows sürümü deneysel.
- İstekler seçtiğiniz sağlayıcıya gider ve kota tüketebilir.
- Özetler kod değişikliklerinin ayrıntılarını atlayabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **2.005** · Fork: **448** · Açık issue/PR: **1.618** · Son commit: [2026-12-28](https://github.com/infinitary-labs/infinitary-apps/commit/5b566f66fbe828d16b479db6ffff3478a766a79e) · Son sürüm: [v0.8.22](https://github.com/infinitary-labs/infinitary-apps/releases/tag/v0.8.22) (2026-12-26) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/infinitary-labs/infinitary-apps)
- Değerlendirme (2026-12-28): Aktif. v0.8.23 alfa yayınları da var.

## Best practices
- **Senaryo:** Hata → **Nasıl kullanılır:** Önce hatayı gösteren bir test isteyin ve düzeltmeden sonra aynı testi tekrarlatın.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Karttaki riskleri dosya farklarıyla karşılaştırın.

## Alternatifler
- **Codex CLI** — terminalde tek görev için.
- **LangGraph** — özel iş akışlarını kodlamak için.

## Karar özeti
- ✅ **Kullan:** Birden çok ajanın sonuçlarını tek ekranda değerlendirmek istiyorsan.
- ❌ **Kullanma:** Windows’ta kararlı destek gerekiyorsa.
