# dsh-desk-pet — ajanın durumunu gösteren, macOS'a özel, Python ve sıfır bağımlılıklı masaüstü hayvanı

**Repo:** https://github.com/anneheartrecord/dsh-desk-pet · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
`dsh web` başlarken sayfaya gömülü bir bileşen değil, gerçek bir macOS penceresi açıyor: her zaman üstte, tam ekran Space'lerin üzerine çıkabilen, sürüklenebilen bir masaüstü hayvanı. Ajanın durumunu yerel DSH oturumlarından okuyup altı duruma eşliyor: boşta, çalışıyor, seni bekliyor (onay/izin), hata, mutlu (tur bitti, 3,2 saniye sonra döner) ve uyku (ajan ve fare 90 saniye sessizse). Tıklayınca oturum listesini, sağ tıkla menüyü açıyor. DSH tarafında `webServer` servisini yalnızca kapı olarak enjekte ediyor; böylece başsız çalışmalarda ekrana pencere düşmüyor.

**Kurulum notu.** [package.json](https://github.com/anneheartrecord/dsh-desk-pet/blob/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/package.json) içinde tanımlanan çalışma koşullarına bakın. Paketin tanımladığı betikler arasında `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/anneheartrecord/dsh-desk-pet/tree/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae) GitHub tarafından listelenen 344 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `assets/` (271), `docs/` (19) ve `tests/` (18). `assets/` altında en sık görülen uzantıların dağılımı 180 `.png`, 90 `.gif` ve 1 `.json`. Test adlandırmasına uyan 18 kaynak dosyası arasında [tests/__init__.py](https://github.com/anneheartrecord/dsh-desk-pet/blob/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/tests/__init__.py) ve [tests/test_anim.py](https://github.com/anneheartrecord/dsh-desk-pet/blob/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/tests/test_anim.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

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
- **Veri tarihi 2026-12-22:** Yıldız: **6** · Fork: **1** · Açık issue/PR: **1** · Son commit: **2026-08-20** · Son sürüm: **v0.3.0** (2026-08-19) · Son push: 2026-08-20 · Arşiv: hayır
- Değerlendirme (2026-12-22): **durgun** — Son commit 20 Ağustos 2026 (2026-08-20), son sürüm v0.3.0 (19 Ağustos); o günden beri güncelleme yok ve 1 açık issue duruyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/anneheartrecord/dsh-desk-pet/commits/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/) 2026-08-18 ile 2026-08-20 arasındaki 3 ayrı güne dağılıyor. Bunların 1 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-08-20 · 18bfb38](https://github.com/anneheartrecord/dsh-desk-pet/commit/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae) — 2 dosyada 4 satır eklenmiş, 2 satır silinmiş. Değişen dosyalar — `README.md` ve `README_EN.md`.

- [2026-08-19 · e6ce996](https://github.com/anneheartrecord/dsh-desk-pet/commit/e6ce9969f51329a085d805c728ba76e48107d9c8) — 2 dosyada 6 satır eklenmiş, 11 satır silinmiş. Değişen dosyalar — `README.md` ve `README_EN.md`.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add deepseek-desk-pet@latest` çalıştır, `dsh web` başlat; `@latest` olmadan eski sürümde kalırsın.
- **Senaryo:** Açılış çökmesi → **Nasıl kullanılır:** `skills` hatasıyla düşerse eklentiyi devre dışı bırak, `plugin/index.mjs` içindeki `registerSkillRoot` ve `inject` listesini kontrol et veya 0.2.0'a dön.
- **Senaryo:** Kaynak kullanımı → **Nasıl kullanılır:** `--scale 0.5` ile küçült, kullanmadığında `./bin/dsh-desk-pet --stop`.
- **Senaryo:** Kendi derin → **Nasıl kullanılır:** Bir fotoğrafı ajana verip paketteki skill'i çalıştır, iki onay adımını geç; deri `~/.dsh-desk-pet/skins/` altında kalır.

**Uygulama örneği.** Kısa bir görevden sonra kullanıcı yanıtı bekleyen bir görev açın. Maskotun iki durum arasında ne zaman geçtiğini oturum kaydıyla karşılaştırın. Özel görünüm hazırlarken küçük ölçekte birbirine benzeyen kareleri ayırmak için yalnız renk yerine silueti de değiştirin.

İlgili kaynak — [SKINS.md](https://github.com/anneheartrecord/dsh-desk-pet/blob/18bfb38316e5e4fe64f3c1fa50c5dd520776cfae/SKINS.md).

## Alternatifler
- **DSH'nin kendi oturum/ilerleme göstergesi** — yalnız "çalışıyor mu, bitti mi" yeterliyse pencere açmaya gerek yok.
- **macOS bildirimleri / menü çubuğu araçları (SwiftBar vb.)** — ajan bitince uyarı almak istiyorsan daha az yer kaplar.
- **Terminal bildirimi (`printf '\a'`)** — en hafif çözüm; görsel değil ama sıfır kurulum.

## Karar özeti
- ✅ **Kullan:** macOS'ta günlük DSH kullanıyorsan, ajan durumunu göz ucuyla görmek istiyorsan ve 183 MB'lık klonu sorun etmiyorsan.
- ❌ **Kullanma:** Linux/Windows'ta çalışıyorsan, başsız/CI ortamındaysan veya açılışı düşüren hata kapanmadan üretim profiline kurmayı düşünüyorsan.
