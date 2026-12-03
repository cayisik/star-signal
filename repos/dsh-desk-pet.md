# dsh-desk-pet — ajanın durumunu gösteren, macOS'a özel, Python ve sıfır bağımlılıklı masaüstü hayvanı

**Repo:** https://github.com/anneheartrecord/dsh-desk-pet · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
`dsh web` başlarken sayfaya gömülü bir bileşen değil, gerçek bir macOS penceresi açıyor: her zaman üstte, tam ekran Space'lerin üzerine çıkabilen, sürüklenebilen bir masaüstü hayvanı. Ajanın durumunu yerel DSH oturumlarından okuyup altı duruma eşliyor: boşta, çalışıyor, seni bekliyor (onay/izin), hata, mutlu (tur bitti, 3,2 saniye sonra döner) ve uyku (ajan ve fare 90 saniye sessizse). Tıklayınca oturum listesini, sağ tıkla menüyü açıyor. DSH tarafında `webServer` servisini yalnızca kapı olarak enjekte ediyor; böylece başsız çalışmalarda ekrana pencere düşmüyor.

## Kullanım alanları
- Uzun ajan turlarında "bitti mi, takıldı mı?" sorusunu ekranın köşesinden izlemek.
- Tam ekran editör veya toplantı paylaşımı sırasında ajanın onay beklediğini fark etmek.
- Birden çok DSH oturumu açıkken hangisinin çalıştığını tıklayıp görmek.
- Kendi kedinin fotoğrafından deri üretmek (eğlence ve demo değeri).

## Avantajlar
- Gerçek AppKit penceresi; sayfaya enjekte edilen bir `<div>` ile ulaşılamayan "her şeyin üstünde" davranışını veriyor.
- Sistem Python'u ve `ctypes` ile AppKit'e bağlanıyor; pip paketi, ffmpeg veya derleme adımı yok.
- Altı durum gerçek DSH olaylarına bağlı; ek yapılandırma, API anahtarı veya bulut servisi yok.
- Deri üretimi kendi görsel aracınızla çalışıyor; 18 karelik akış iki kez onay soruyor, yarıda kalırsa üretilenleri koruyor.
- `--probe`, `--scale`, `--stop` gibi bayraklar ve `/usr/bin/python3 -m unittest` testleri var.
- MIT lisanslı, npm'de `deepseek-desk-pet` olarak yayınlı (0.3.0).

## Dezavantajlar
- **Yalnız macOS:** `package.json` içinde `"os": ["darwin"]`; README "Windows ve Linux yok, kısa vadede plan yok" diyor.
- **Depo 183 MB:** çalışma ağacı 344 dosyada ~38,8 MB; bunun 30,7 MB'ı `assets/source/` altındaki 90 PNG kare (5 deri × 6 durum × 3 kare, bazıları ~1 MB). Kalan farkın git geçmişinde yeniden üretilen görsellerden gelmesi muhtemel; `git clone` yavaş. npm paketi `assets/source`'u dışladığı için kurulum bu kadar şişmiyor.
- **Kritik açık hata:** #1, 0.3.0'ın `dsh web` açılışını `"cannot get property 'skills' without inject"` ile düşürdüğünü bildiriyor.
- Son commit 20 Ağustos 2026; 2,5 aydır hareket yok, tek katkıcı ve 3 release var.
- README'nin kendi sınırları: ayar penceresi yok, mini mod yok, deri üretiminde ilerleme göstergesi yok.
- Sürekli çalışan süreç ve ekran alanı tüketiyor; paket adı ile depo adı farklı, güncellemede `@latest` yazılmazsa yeni sürüm alınmıyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **6** · Fork: **1** · Açık issue/PR: **1** · Son push: 2026-08-20 · Son sürüm: **v0.3.0** (2026-08-19)
- Son commit: **20 Ağustos 2026** · Yıldız: **6** · Açık issue: **1** · Son sürüm: **v0.3.0 (19 Ağustos 2026)**, toplam 3 release
- Değerlendirme: **durgun** — üç sürüm de 19 Ağustos'ta çıkmış, o günden beri yalnız README düzeltmesi var; açılışı düşüren hata açık.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add deepseek-desk-pet@latest` çalıştır, `dsh web` başlat; `@latest` olmadan eski sürümde kalırsın.
- **Senaryo:** Açılış çökmesi → **Nasıl kullanılır:** `skills` hatasıyla düşerse eklentiyi devre dışı bırak, `plugin/index.mjs` içindeki `registerSkillRoot` ve `inject` listesini kontrol et veya 0.2.0'a dön.
- **Senaryo:** Kaynak kullanımı → **Nasıl kullanılır:** `--scale 0.5` ile küçült, kullanmadığında `./bin/dsh-desk-pet --stop`.
- **Senaryo:** Kendi derin → **Nasıl kullanılır:** Bir fotoğrafı ajana verip paketteki skill'i çalıştır, iki onay adımını geç; deri `~/.dsh-desk-pet/skins/` altında kalır.

## Alternatifler
- **DSH'nin kendi oturum/ilerleme göstergesi** — yalnız "çalışıyor mu, bitti mi" yeterliyse pencere açmaya gerek yok.
- **macOS bildirimleri / menü çubuğu araçları (SwiftBar vb.)** — ajan bitince uyarı almak istiyorsan daha az yer kaplar.
- **Terminal bildirimi (`printf '\a'`)** — en hafif çözüm; görsel değil ama sıfır kurulum.

## Karar özeti
- ✅ **Kullan:** macOS'ta günlük DSH kullanıyorsan, ajan durumunu göz ucuyla görmek istiyorsan ve 183 MB'lık klonu sorun etmiyorsan.
- ❌ **Kullanma:** Linux/Windows'ta çalışıyorsan, başsız/CI ortamındaysan veya açılışı düşüren hata kapanmadan üretim profiline kurmayı düşünüyorsan.
