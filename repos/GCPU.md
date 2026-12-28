# GCPU — Modeli ve ajan çalışma alanlarını aynı GPU’da çalıştıran sistem

**Repo:** https://github.com/Generated-Computers/GCPU · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
CPU modeli yükleyip bir CUDA grafiği başlatır. Ardından GPU ajanları sıraya alır, model çıktısını üretir ve araç çağrılarını işler.

## Kullanım alanları
- Kısa araç çağrılarının gecikmesini ölçmek.
- Aynı dosyalardan farklı çözüm dalları üretmek.
- Eşzamanlı ajanların bellek tüketimini incelemek.

## Avantajlar
- Araç çağrılarında CPU’ya dönüşleri azaltır.
- Dallar değişmeyen verileri paylaşabilir.
- Python ve SQLite işlemleri GPU çalışma alanında yürütülebilir.

## Dezavantajlar
- CUDA uyumlu NVIDIA donanımına bağımlıdır.
- Model ve çalışma dosyaları aynı GPU belleğini tüketir.
- Yerel git ve cc desteği deneysel aşamada.
- A100’deki tek akış hız kazancı H100’de tekrarlanmadı.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **371** · Fork: **42** · Açık issue/PR: **2** · Son commit: [2026-12-27](https://github.com/Generated-Computers/GCPU/commit/4009191224f969204b3706d911530e62feb7dd62) · Son sürüm: [python-3.12-sm80-3](https://github.com/Generated-Computers/GCPU/releases/tag/python-3.12-sm80-3) (2026-12-18) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/Generated-Computers/GCPU)
- Değerlendirme (2026-12-28): Aktif. Yayın etiketi belirli bir Python derlemesini tanımlıyor.

## Best practices
- **Senaryo:** Kapasite → **Nasıl kullanılır:** Ajan sayısını artırırken boş GPU belleğini kaydedin.
- **Senaryo:** Gecikme → **Nasıl kullanılır:** Aynı model ve istemlerle ilk token süresini karşılaştırın.
- **Senaryo:** Uyumluluk → **Nasıl kullanılır:** Örnek projede gereken derleyici ve Git işlemlerini sınayın.

## Alternatifler
- **vLLM** — yalnızca model sunumu için.
- **Docker** — standart Linux araç zincirleri için.

## Karar özeti
- ✅ **Kullan:** CUDA üzerinde çok sayıda kısa ajan işleminin maliyetini ölçüyorsan.
- ❌ **Kullanma:** Tam Linux uyumluluğu veya farklı GPU markaları gerekiyorsa.
