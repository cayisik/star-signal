# airglide — Sesle veya yazıyla masaüstü uygulamalarını yöneten asistan

**Repo:** https://github.com/castor639/airglide · **Dil:** C# · **Lisans:** MIT

## Ne işe yarar?
airglide, sesle veya yazıyla uygulama açan, sekme değiştiren, sayfa kaydıran ve ekranda yer gösteren bir masaüstü asistanıdır. Mac ve Windows sürümleri var. Hesaplama, grafik, saat ve basit kısayollar model olmadan çalışır. Daha karmaşık isteklerde bulut modeli, yerel model veya kendi sunucunu seçersin.

## Kullanım alanları
- Tarayıcıda sesle sekme açmak ve kaydırmak.
- Bir ayarın yerini ekranda göstermek.
- Basit hesap ve grafik hazırlamak.
- Yerel modelle masaüstü komutu denemek.

## Avantajlar
- **Temel komut ücretsiz:** birçok günlük iş model çağırmıyor.
- **Metin modeliyle de çalışabilir:** uygulamanın bildirdiği düğme adlarını kullanıyor.
- **Kurulum denetimi:** Mac'te "check my setup" eksik izni bulmaya yardım eder.
- **Kendi modelini seçersin;** lisans MIT.

## Dezavantajlar
- **Paketler tam imzalı değil:** Mac ve Windows ilk açılışta güvenlik uyarısı verir.
- **Yalnız Apple silicon Mac ve x64 Windows için hazır paket var;** Linux PR aşamasında.
- **Etiketsiz düğmeyi bulamayabilir:** metin yolu uygulamanın erişilebilirlik bilgisine bağlı.
- **Bulut modeli ekran görüntüsü alabilir;** hassas belgede ekran bağlamını kapat.
- **10/10 karşılaştırması sınırlı:** testi geliştirici seçmiş; rakip farklı modelle ve yalnız bir kez denenmiş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **350** · Fork: **34** · Açık issue/PR: **2** · Son commit: [2026-12-21](https://github.com/castor639/airglide/commit/bcf369ae420cce96260c71ec3f9ee6dd64bc7592) · Son sürüm: [v0.2.3](https://github.com/castor639/airglide/releases/tag/v0.2.3) (2026-12-17) · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/castor639/airglide)
- Değerlendirme (2026-12-30): **aktif değil, kullanılabilir** — 15 Aralık 2026'da açıldı, 0.2.3 yayımlandı, son değişiklik 21 Aralık. Belgeler incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk kullanım → **Nasıl kullanılır:** Modeli bağlamadan "new tab" ve "scroll down" komutlarını zararsız sayfada dene.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Ekran bağlamını kapat, Ollama kullan ve hangi pencerenin açık olduğunu kontrol et.
- **Senaryo:** Çok adım → **Nasıl kullanılır:** "Aç, yaz, kaydet" işini parçalara böl; göndermeden önce sonucu gözle doğrula.

## Alternatifler
- **opensky** — İmzalı paket ve daha sık bakım istiyorsan.
- **Raycast** — Mac'te klavyeyle hızlı komut yetiyorsa.
- **Power Automate Desktop** — Windows'ta aynı adımları güvenilir biçimde tekrarlayacaksan.

## Karar özeti
- ✅ **Kullan:** Basit masaüstü komutlarını model kotası harcamadan sesle yapmak istiyorsan.
- ❌ **Kullanma:** Linux, Intel Mac, imzalı kurumsal kurulum veya her zaman aynı çalışan otomasyon gerekiyorsa.
