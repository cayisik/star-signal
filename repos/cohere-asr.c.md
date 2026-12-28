# cohere-asr.c — Cohere Transcribe 2 ve Nano ile yerel ses deşifresi

**Repo:** https://github.com/antirez/cohere-asr.c · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
C ile yazılan motor özgün BF16 model dosyalarını doğrudan okur. Ses kayıtlarını yerel olarak metne çevirir ve isteğe bağlı sözcük zamanları üretir.

## Kullanım alanları
- Görüşme kayıtlarını çevrimdışı işlemek.
- Altyazı için sözcük başlangıçlarını bulmak.
- Birden fazla kaydın çıktısını JSON olarak almak.

## Avantajlar
- Çıkarım için Python veya API anahtarı gerekmez.
- OpenBLAS, CUDA, ROCm ve Metal seçenekleri vardır.
- İndirme aracı model dosyalarının özetlerini doğrular.

## Dezavantajlar
- Nano ağırlıkları 912 MB, büyük model 4,29 GB yer kaplar.
- Her işlem altyapısı için ayrı derleme gerekir.
- Dosya girdisi PCM16 WAV bekler. Akışta WAV tek kanallı ve 16 kHz olmalıdır.
- İndirme betiği Python 3 ve curl ister. Model lisansları ayrıca incelenmelidir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **117** · Fork: **14** · Açık issue/PR: **4** · Son commit: [2026-12-10](https://github.com/antirez/cohere-asr.c/commit/41d2e04e75ed663a369b477e06eda7d29012f14f) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/antirez/cohere-asr.c)
- Değerlendirme (2026-12-28): Yakın zamanda güncellendi. Henüz GitHub sürümü yok.

## Best practices
- **Senaryo:** Model seçimi → **Nasıl kullanılır:** Aynı kayıtta Nano ve 2B için süreyi ve isim hatalarını karşılaştırın.
- **Senaryo:** Dil seçimi → **Nasıl kullanılır:** Kısa İtalyanca kayıtlarda otomatik seçimi --language it ile karşılaştırın.
- **Senaryo:** Altyazı → **Nasıl kullanılır:** --timestamps çıktısını kaydın başında ve sonunda dinleyerek kontrol edin.

## Alternatifler
- **whisper.cpp** — Whisper modellerini yerel çalıştırmak için.
- **faster-whisper** — Python tabanlı toplu işlemler için.

## Karar özeti
- ✅ **Kullan:** Cohere modellerini dönüştürmeden yerel bir C uygulamasında çalıştıracaksan.
- ❌ **Kullanma:** Sıkıştırılmış sesi doğrudan vermek veya derleme yapmadan başlamak istiyorsan.
