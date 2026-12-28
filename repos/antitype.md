# Antitype — Mac’te görev yürüten ajanla kendi sesiniz ve avatarınız üzerinden görüntülü görüşme aracı

**Repo:** https://github.com/dominikbraun/antitype · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Antitype tek fotoğraftan canlı avatar oluşturur ve kısa bir kayıttan sesinizi üretir. Ajan Mac’te fare ve klavyeyi kullanırken telefondan arayıp görevin durumunu sorabilirsiniz.

## Kullanım alanları
- TextEdit’te kısa bir özet hazırlatmak.
- Masaüstü görevini telefondan takip etmek.
- Kendi sesinizle konuşan bir arayüz denemek.
- Görüntülü görüşmede ajan etkileşimini araştırmak.

## Avantajlar
- Qwen3-TTS ses üretimini Mac’te yapar.
- LiveKit üzerinden telefon ve bilgisayardan görüşme yapılabilir.
- Uygulama engelleme listesi ve acil durdurma sunar.
- Kurulum ve ses denemesi için ayrı komutlar vardır.

## Dezavantajlar
- Apple Silicon işlemcili Mac gerekir.
- LiveKit Cloud, Anam ve Anthropic anahtarları gerekir.
- Fotoğraf Anam’a gider. Claude API ekranı inceleyebilir.
- Masaüstü kontrolü ve durdurma için geniş macOS izinleri ister.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **295** · Fork: **56** · Açık issue/PR: **1** · Son commit: [2026-12-21](https://github.com/dominikbraun/antitype/commit/65582c621203494d7992ea0baf300fd8b4ef4f97) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/dominikbraun/antitype)
- Değerlendirme (2026-12-27): aktif. Paketlenmiş sürüm olmadığı için denediğiniz commit’i kaydedin.

## Best practices
- **Senaryo:** Ses hazırlığı → **Nasıl kullanılır:** 8–12 saniyelik mono 24 kHz kayıtla birebir dökümünü eşleştirip `uv run antitype test-voice` çalıştırın.
- **Senaryo:** İlk açılış → **Nasıl kullanılır:** `prefetch` ardından `onboard` ile modelleri ve izinleri kontrol edin.
- **Senaryo:** Kontrol denemesi → **Nasıl kullanılır:** Hassas uygulamaları engelleyip boş bir TextEdit belgesinde durdurmayı sınayın.

## Alternatifler
- **LiveKit Agents** — görüşme akışını kendiniz tasarlamak için.
- **macOS Kestirmeler** — önceden tanımlı yerel görevler için.

## Karar özeti
- ✅ **Kullan:** Apple Silicon Mac’te görüntülü görüşmeyle takip edebileceğin bir ajan prototipi istiyorsan.
- ❌ **Kullanma:** Fotoğrafın ve ekran içeriğinin cihazda kalması gerekiyorsa.
