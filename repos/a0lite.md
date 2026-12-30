# a0lite — Python standart kütüphanesiyle çalışan terminal ajanı

**Repo:** https://github.com/agent0ai/a0lite · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Agent Zero Lite, bütün işini terminal komutlarıyla yapan küçük bir yapay zekâ ajanıdır. Ayrı dosya okuma veya düzenleme aracı yerine yalnız terminal kullanır. Python standart kütüphanesiyle çalışır, ek paket istemez ve eklentilerle genişletilir. Ayarlar genel, klasör veya tek sohbet için verilebilir. macOS, Linux ve Windows'ta WSL ile kullanılır.

## Kullanım alanları
- Test çıktısını okuyup hatayı araştırmak.
- Dosya düzenleyen küçük görevleri terminalden yapmak.
- Kaynağı okunabilir bir ajanı kendine uyarlamak.
- Az bellekli sunucuda ajan çalıştırmak.

## Avantajlar
- **Sade yapı:** test dışında yaklaşık 5 bin satır kaynak bildiriliyor.
- **Az kaynak:** kendi ölçümünde görev sırasında 34 MiB bellek kullanmış.
- **Derin genişletme:** eklentiler çekirdek işlevleri sarabiliyor veya değiştirebiliyor.
- **Telemetri yok** ve MIT lisanslı.

## Dezavantajlar
- **Terminal yetkisi geniştir:** yanlış komut dosya silebilir; README zorunlu bir yalıtım anlatmıyor.
- **Karşılaştırma kendi testi:** 30 görevde az token harcaması bütün projelerde daha iyi olduğunu kanıtlamaz.
- **Windows'ta WSL gerekir;** pip ile kurulum Python 3.12+ ister.
- **Eklenti çekirdeği değiştirebilir:** topluluk kodunu kurmadan önce okumalısın.
- **Model ücreti ve veri paylaşımı** seçtiğin sağlayıcıya bağlı.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **388** · Fork: **34** · Açık issue/PR: **0** · Son commit: [2026-12-30](https://github.com/agent0ai/a0lite/commit/7bc80ece8d51ed0980325b3174c856cb5568440e) · Son sürüm: [v0.21.4](https://github.com/agent0ai/a0lite/releases/tag/v0.21.4) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/agent0ai/a0lite)
- Değerlendirme (2026-12-30): **aktif** — 9 Aralık 2026'da açıldı, 0.21.4'e geldi ve açık kayıt görünmüyor. README incelendi, ajan çalıştırılmadı.

## Best practices
- **Senaryo:** İlk iş → **Nasıl kullanılır:** Temiz Git deposunun kopyasında tek hatalı testi açıklat, sonra değişikliği `git diff` ile oku.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Ayrı kullanıcı veya kapsayıcı kullan, gizli anahtarları ortamdan çıkar.
- **Senaryo:** Eklenti → **Nasıl kullanılır:** Önce eklentisiz ve eklentili aynı görevi çalıştır, sonuç ile token'ı karşılaştır.

## Alternatifler
- **ponytail** — Var olan ajanına yalnız daha az kod yazma alışkanlığı ekleyeceksen.
- **fcode** — Yalıtımlı komut, masaüstü ve geri alma istiyorsan.
- **Aider** — Git odaklı ve daha yerleşik kod düzenleme arıyorsan.

## Karar özeti
- ✅ **Kullan:** Okuyabileceğin küçük bir terminal ajanını kendi işine göre değiştirmek istiyorsan.
- ❌ **Kullanma:** Zorunlu güvenlik yalıtımı, doğrudan Windows desteği veya hazır görsel arayüz gerekiyorsa.
