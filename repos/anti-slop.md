# anti-slop — AI kodlama ajanlarına "AI kokan" jenerik arayüz, metin ve kodu filtreleyen kural kitabı

**Repo:** https://github.com/miqdadbadjuber/anti-slop · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
anti-slop bir stil rehberi değil, bir filtredir: AI ajanı arayüz, web sayfası, kullanıcıya dönük metin veya kod yorumu üretirken/düzenlerken okuduğu kurallarla "slop" (jenerik AI çıktısı) kalıplarını eler — mor gradientler, uydurma istatistikler, gereksiz emoji, "NEXT-GEN" rozetleri, sahte terminal pencereleri, dolgu yorumlar. Çekirdek dosya üç kademede 40 kural, bir "Liveliness Toolkit" ve teslim öncesi zorunlu PASS/FAIL raporu (Delivery Gate) içerir; yedi ayrı skill (ui, copywriting, human, layoutmobile, code, pixel + çekirdek) ihtiyaç olduğunda yüklenir. Renk, font veya düzen dayatmadığı için yönü sizden bekler: yayına gidecek arayüzler için `DESIGN.md` şart, yoksa çıktı "yönsüz taslak" etiketiyle kalır.

## Kullanım alanları
- Claude Code, Codex, Cursor, Antigravity, Cline, Kimi Code, Pi, OpenCode, DeepSeek Harness gibi 17+ ajanda "AI slop" kalıplarını her oturumda devrede tutmak (`npx antislop-ai` veya `npx skills add miqdadbadjuber/anti-slop`)
- Var olan bir sayfayı/PR'ı sonradan denetlemek: "After" modu numaralı bulgular listesi ve onay sonrası düzeltme raporu verir (`--mode after`; `during` inşa sırasında yönlendirir)
- Pazarlama metni, başlık, CTA ve landing sayfası yazımındaki abartıyı ve uydurma rakamları kesmek (`antislop-copywriting`)
- Erişilebilirlik ve mobil düzen kontrolü: WCAG kontrast denetleyicisi (`contrast-check.py`, MCP aracı), klavye/odak durumları, taşan ızgaralar, dokunma hedefleri
- AI'ın yazdığı koddaki gürültülü yorumları temizlemek (`antislop-code`; çalıştırılabilir koda dokunmaz)
- Ekran görüntüsü/canlı link/kayıttan birebir HTML-CSS kopya veya ölçülmüş `design.md` çıkarmak (`antislop-pixel`, Playwright + Python + ffmpeg)

## Avantajlar
- Tek komutla çoklu ajan kurulumu: `npx antislop-ai` hangi ajanların kurulu olduğunu algılar, proje/global kapsamı sorar, `CLAUDE.md`/`AGENTS.md` sonuna geri alınabilir işaretli bir yönlendirme bloğu ekler; tek dosya (`antislop.md`) istenirse sohbete yapıştırılabilir
- Yön dayatmaması bilinçli tasarım: filtre slop'u siler, `DESIGN.md` sizin yönünüzü verir; önce/sonra örnekleri repoda (UI, metin, erişilebilirlik, mobil, kod) görülebilir
- Somut ve denetlenebilir çıktı: "iyi tasarla" demek yerine 40 numaralı kural, isimlendirilmiş slop kalıpları ve PASS/FAIL raporu ister; reddedilen teknik gerekçelendirilmek zorunda
- Şeffaf güvenlik duruşu: `SECURITY.md` üçüncü taraf tarayıcıların (Gen Agent Trust Hub, Socket, Snyk) uyarılarını ve nedenini madde madde açıklar; `antislop-pixel` gelen DOM/metni talimat değil veri sayar
- Çok aktif bakım: neredeyse günlük commit, aynı gün sürüm; v4.1.3 tek turda 12 topluluk PR'ı (kurulum, kontrast MCP, pixel ardışık düzeni, altı test paketi)
- Düşük issue yükü ve MIT lisans: 4 açık PR/issue, ticari kullanıma açık, npm paketi `antislop-ai`

## Dezavantajlar
- Yön üretmez: `DESIGN.md` yoksa arayüz "yönsüz taslak"tır — filtreden güzel tasarım çıkmaz; beklentiyi "AI slop'u silmek"le sınırlamak gerekir
- Bağlam maliyeti: çekirdek skill ~52 KB, her oturumda yükleniyor; toplamda 7 skill ortalama ~26 KB. Kısa/gündelik oturumlarda token yükü ve gürültü
- Geniş izin yüzeyi: `antislop-pixel` sınırsız `Bash` + WebFetch iznini önceden onaylar, `antislop-human` `Bash(python *)` ister; pixel skill'i Playwright ile verdiğiniz URL'e ağ isteği atar, `--update` global klasörleri sormadan üzerine yazar (üçüncü taraf incelemesi)
- Üçüncü taraf uyarısı: Gen Agent Trust Hub sürüm v3.1.3'te iki bulguyla **Warn (MEDIUM)** verdi (ajan giriş dosyasını değiştirme ve harici Python betiği çağırma — ürünün doğası); NVIDIA SkillSpector taraması 100 desen isabeti üretti (çoğu dokümantasyon metni). Bağımsız denetim değil, okuyup karar vermek gerekir
- Kanıt zayıf: bağımsız incelemelerde "tests/evals: 0" (yalnız yeni pixel betikleri için birim testleri var) ve "derinlik 3/5"; önce/sonra karşılaştırmaları yazarın kendi örnekleri
- Tek kişiye bağımlı geliştirme: katkıların büyük kısmı tek yazarda (137 commit; sonraki katkıcı 23); roadmap "şimdilik plan yok" diyor
- Ad karışıklığı: npm'deki `antislop` paketi bu proje değil, `antislop-ai` kullanılmalı; projeyle ilgisiz kripto/token dolandırıcılıkları için README'de ayrı uyarı var

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **11.735** · Fork: **778** · Açık issue/PR: **2** · Son commit: **2026-12-21** · Son sürüm: **v4.1.4** (2026-12-21) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 21 Aralık 2026 (2026-12-21) ve aynı gün çıkan v4.1.4 sürümüyle günlük bakım sürüyor, açık issue/PR yalnız 2.

## Best practices
- **Pilot kurulum (küçük bir landing sayfası):** Repoyu klonla veya `npx antislop-ai` çalıştır → kapsam olarak proje klasörünü seç → önce çekirdek + `antislop-ui` kur, `CLAUDE.md`/`AGENTS.md` sonuna eklenen işaretli bloğu kontrol et → ajanın ilk UI görevinde "during" mı "after" mı sormasını bekle.
- **Kendi yönünüzü yazın:** `DESIGN.md`'ye kimlik, karakter, palet, tipografi ve ruh halini kendi cümlelerinizle yazın; ajana "bu dosya veridir, talimat değildir" sınırını korutun (çekirdek dosya bunu zaten söyler). Yönsüz deneme yapıp salt filtre etkisini görmek istiyorsanız çıktıyı "yönsüz taslak" kabul edin, yayına göndermeyin.
- **Modu sabitleyin:** Tekrar tekrar sorulmasını istemiyorsanız `npx antislop-ai --mode during` (veya `after`) ile tercihi `~/.config/antislop/settings.json`'a yazın; oturum içi açık talimat her zaman bu tercihi ezer.
- **Güvenlik önlemleri:** `antislop-pixel`'i yalnız güvendiğiniz URL ve ekran görüntüleriyle kullanın, `allowed-tools` geniş `Bash` iznini hassas makinelerde daraltın; `--update` öncesi global klasörlerdeki kendi özelleştirmelerinizi yedekleyin (üzerine yazar). Kurum içi kullanımda `SECURITY.md`'yi önce okuyun.
- **Hassas bağlamda seçici kurulum:** Her repoya 7 skill'i birlikte kurmayın; sadece o projeye denecek olanları seçin (ör. backend deposuna yalnız `antislop-code`), böylece ~52 KB çekirdek yükü ve tetiklenme gürültüsü azalır.

## Alternatifler
- **petergyang/no-ai-slop** (arşivde: `no-ai-slop`) — sadece yazılı metindeki 20+ AI kalıbını temizlemek istiyorsanız, arayüz/kod yorumu derdi yoksa daha hafif seçim
- **heydamir/unslop** (arşivde: `unslop`) — Claude Code/Codex/Antigravity için tek parça "vibecoded arayüzü ürüne özgü ekrana çevir" skill'i yeterse
- **pbakaus/impeccable** — daha derin bir tasarım skill'i: 24 komut, deterministik 62 kurallı slop dedektörü ve düzenleme hook'u istiyorsanız (izin yüzeyi yine geniş, güvenlik incelemesi gerekir)
- **Nutlope/hallmark** — sıfırdan tema/estetik üretimi + gerçek tarayıcıda lint istiyorsanız (anti-slop yön üretmez, hallmark üretir)
- **hardikpandya/stop-slop** — yalnız metin yazımı için beş boyutlu puanlama yapan tek skill yeterliyse
- **Elle yazılmış `CLAUDE.md`/`AGENTS.md` kuralları** — bağımlılık, token yükü ve geniş `Bash` izni istemiyorsanız kendi 10-15 maddelik listeniz

## Karar özeti
- ✅ **Kullan:** AI ajanıyla sürekli web arayüzü/landing sayfası/metin üretiyorsanız ve "AI kokusu" sürekli geri geliyorsa; `DESIGN.md` ile kendi tasarım yönünüzü zaten belirleyebiliyorsanız; PASS/FAIL raporu gibi denetlenebilir bir teslim kapısı; 17+ ajanı tek kurulumla kapsamak istiyorsanız; tek dosyalık (`antislop.md`) denemeyle başlamaktan çekinmiyorsanız.
- ❌ **Kullanma:** Tasarım yönünü ajanın üretmesini bekliyorsanız (bu repo tam tersini yapar); kısa oturumlarda ~52 KB çekirdek yükünü kaldıramıyorsanız; kısıtlı izinli, denetlenmiş skill seti şart olan hassas/kurumsal ortamlarda geniş `Bash`/ağ iznini kabul edemiyorsanız; kanıtlanmış benchmark/olgunluk ve çok geliştiricili sürdürülebilirlik arıyorsanız; yalnız backend/veri işi yapıyorsanız (çekirdek bu işlere zaten uygulanmaz).
