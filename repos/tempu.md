# TEMPU — Mac’te ses kayıtları ve MIDI partilerini yapay zekâ ile düzenleyen müzik stüdyosu

**Repo:** https://github.com/ethanplusai/tempu · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
TEMPU çok kanallı düzenleme ekranının yanına bir sohbet alanı koyar. Bir melodi mırıldanıp Ollama, Codex veya Claude Code’dan eşlik isteyebilir, ardından notaları tek tek değiştirebilirsiniz.

## Kullanım alanları
- Vokal taslağına bas partisi yazmak.
- MIDI klavyeyle bir motif kaydetmek.
- Aynı kayıtta farklı perde düzeltme ayarlarını dinlemek.

## Avantajlar
- Komut diktesi Mac’te işlenir ve gönderimden önce düzeltilebilir.
- Piyano rulosunda ajanın önerdiği notaları düzenleyebilirsiniz.
- Ses yerine nota ve zamanlama taslağı paylaşabilirsiniz.

## Dezavantajlar
- Uygulama macOS’a özgü.
- Sistem girişini tek kanallı 24 bit WAV olarak kaydeder.
- Serbest kayıt beş dakika, komut diktesi iki dakika ile sınırlı.
- Canlı dinlemede cihaz gecikmesine yaklaşık 16 ms işlem süresi eklenir.

## Repo sağlığı
- Son commit: [2026-12-22](https://github.com/ethanplusai/tempu/commit/5969b5148eb88bdd7b88506c5a6950fdf067a0ad) · Yıldız: **198** · Fork: 32 · Açık issue/PR: 1 · Son sürüm: Yok
- Değerlendirme (2026-12-27): aktif, henüz GitHub sürümü yok.

## Best practices
- **Senaryo:** Vokal kaydı → **Nasıl kullanılır:** Kablolu kulaklıkla kısa bir deneme yapıp Offset ile zamanlamayı düzeltin.
- **Senaryo:** Melodi paylaşımı → **Nasıl kullanılır:** Draft for chat ile çıkarılan en fazla 64 notayı göndermeden inceleyin.
- **Senaryo:** Perde düzeltme → **Nasıl kullanılır:** Tek sesli kayıtta Natural ayarını özgün kayıtla karşılaştırın.

## Alternatifler
- **GarageBand** — Hazır sanal enstrümanlarla hızlı kayıt için.
- **Logic Pro** — Uzun ve çok mikrofonlu kayıtlar için.

## Karar özeti
- ✅ **Kullan:** Mac’te kısa müzik fikirlerini ajanla geliştirip notalara müdahale etmek istiyorsan.
- ❌ **Kullanma:** Kesintisiz uzun stereo giriş kaydı gerekiyorsa.
