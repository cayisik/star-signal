# atel — Ajan oturumlarını proje bazında SQLite’a kaydeden araç

**Repo:** https://github.com/grahamhelton/atel · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
Pi, omp ve Codex’in bildirdiği olayları .atel/events.sqlite içine yazar. Oturum kapandıktan sonra bir aracın hangi girdiyi aldığını ve ne döndürdüğünü inceleyebilirsiniz.

## Kullanım alanları
- Başarısız bir derlemeden önceki adımları bulmak.
- Tekrarlanan komutları betiğe dönüştürmek.

## Avantajlar
- Kayıtlar proje dizininde kalır.
- Zaman çizelgesi için ajanın ayrıca günlük yazması gerekmez.

## Dezavantajlar
- Sırları maskelemez ve eski kayıtları silmez.
- Kapsam, ajanın bildirdiği olaylarla sınırlıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **254** · Fork: **29** · Açık issue/PR: **6** · Son commit: [2026-12-15](https://github.com/grahamhelton/atel/commit/ea29a4fff812169c3843ebdc605c0f29469c4d1e) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/grahamhelton/atel)
- Değerlendirme (2026-12-28): Yakın tarihli commit var. Kurulum macOS ve Linux için belgelenmiş.

## Best practices
- **Senaryo:** İlk kayıt → **Nasıl kullanılır:** atel sessions ile oturumu bulun ve atel timeline --session SESSION_ID içinde gerçek bir araç çağrısı arayın.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** .atel dizinini yedeklerden hariç tutun ve silme takvimi belirleyin.

## Alternatifler
- **Langfuse** — ekip çapında izleme.
- **sqlite3** — ham kayıtları SQL ile sorgulama.

## Karar özeti
- ✅ **Kullan:** Yerel ajan oturumlarını sonradan incelemek istiyorsan.
- ❌ **Kullanma:** Otomatik maskeleme veya eksiksiz sistem denetimi gerekiyorsa.
