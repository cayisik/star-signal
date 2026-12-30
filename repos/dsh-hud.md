# dsh-hud — tek panelde git durumu, MCP sunucuları, skill'ler, model ve token/bağlam kullanımı

**Repo:** https://github.com/a903067276-rgb/dsh-hud · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Composer araç çubuğuna bir gösterge düğmesi ekliyor; tıklanınca resmi sağ kenar çubuğunda sekme, eski host'larda yüzen panel olarak açılıyor. Panel git dalını, ahead/behind sayısını, değişmiş/eklenmiş/izlenmeyen dosyaları, dosya başına `+N/-N` özetini, son 10 commit'i ve diff'i gösteriyor; yanında bağlı MCP sunucularını (`mcp__<server>__<tool>` adlarından), açık skill'leri, model ve reasoning effort'u, oturum istatistiklerini (tur, adım, süre, decode tok/s, bağlam kullanımı) ve model başına token dağılımını listeliyor. Düğme üzerinde okunmamış değişiklik sayısını da taşıyor.

**Kurulum notu.** [package.json](https://github.com/a903067276-rgb/dsh-hud/blob/4e059e7cc798c9f9ee3437f56f59106c72e1893b/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `dsh >=0.0.1` ve `node >=22.19`. Paketin tanımladığı betikler arasında `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/a903067276-rgb/dsh-hud/tree/4e059e7cc798c9f9ee3437f56f59106c72e1893b) GitHub tarafından listelenen 30 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `lib/` (6), `test/` (6) ve `assets/` (5). `lib/` altında en sık görülen uzantıların dağılımı 6 `.js`. Test adlandırmasına uyan 6 kaynak dosyası arasında [test/parse.test.js](https://github.com/a903067276-rgb/dsh-hud/blob/4e059e7cc798c9f9ee3437f56f59106c72e1893b/test/parse.test.js) ve [test/host-compat.test.js](https://github.com/a903067276-rgb/dsh-hud/blob/4e059e7cc798c9f9ee3437f56f59106c72e1893b/test/host-compat.test.js) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

## Kullanım alanları
- Commit öncesi hangi dosyaların değiştiğini tek bakışta görmek.
- Çok alt repolu workspace'te temiz/kirli repo ayrımını izlemek.
- Bağlam doluluğunu ve cache hit oranını takip ederek uzun oturumları yönetmek.
- Hangi MCP sunucusunun bağlı, hangi skill'lerin yüklü olduğunu doğrulamak.
- DeepSeek hesap bakiyesini panelden görmek (isteğe bağlı, kapatılabilir).

## Avantajlar
- Git, MCP, skill, model, token ve bakiye tek panelde; ayrı araç açmak gerekmiyor.
- Değişiklik odaklı katlama ve hafif "fingerprint" yenilemesiyle temiz repoda değişiklik başına tek shell çağrısı yapıyor.
- Worktree'lerde `.git` dosyasındaki `gitdir:` işaretçisini okuyup gerçek HEAD'i izliyor; `v1.9.3` sessizce yenilenmeyen paneli düzeltmiş.
- `v1.9.3`'te input model seçicisine uygulanan geçici `max-width` yaması kaldırılmış; seçici doğal genişliğinde.
- `peerDependencies: ^0.1.7-rc.1 || ^0.2.0-rc.1` beyanı var; sürüm tutmazsa host paketi açık gerekçeyle atlıyor.
- Sıfır bağımlılık, derleme adımı yok, salt okunur; `node --test` testleri var.

## Dezavantajlar
- **Varsayılan ağ çıkışı:** bakiye için `DEEPSEEK_API_KEY` ile resmi `GET /user/balance` çağrısı yapıyor. Anahtar host'tan çıkmıyor ama tamamen yerel beklentisiyle kuran için sürpriz; `DSH_HUD_BALANCE=off` ile kapatılmalı.
- Resmi olmayan/relay anahtarla bakiye 401 veriyor ve panel `--` gösteriyor (#10).
- Windows'ta temiz repoda hayalet "N değişiklik" hatası açık (#9); Linux ve Windows resmen test edilmemiş.
- Tüm git komutları `bash -c` içinde tek çağrıyla çalışıyor; büyük dizin ağaçlarında izleyici yükü artabiliyor (128 sınır, `DSH_HUD_NO_WATCH=1` çıkışı var).
- Panel kapalıyken bile rozet için 30 saniyelik yoklama sürüyor.
- README'deki sürüm matrisi geride: gereksinimler hâlâ `v1.8.1`'i anlatıyor, son sürüm `v1.9.3`; npm'de aynı adda 0.1.0'lık bir paket var, README kurulumu GitHub'dan yapıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **10** · Fork: **2** · Açık issue/PR: **5** · Son commit: **2026-12-15** · Son sürüm: **v1.9.15** (2026-12-15) · Son push: 2026-12-15 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve v1.9.15 sürümü 15 Aralık 2026'da (2026-12-15) çıktı; sürüm temposu sürüyor, 5 açık issue/PR var.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/a903067276-rgb/dsh-hud/commits/4e059e7cc798c9f9ee3437f56f59106c72e1893b/) 2026-09-26 ile 2026-12-15 arasındaki 9 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-15 · 4e059e7](https://github.com/a903067276-rgb/dsh-hud/commit/4e059e7cc798c9f9ee3437f56f59106c72e1893b) — 7 dosyada 28 satır eklenmiş, 19 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `lib/client.js` ve `README.md`.

- [2026-12-15 · 4dd9b45](https://github.com/a903067276-rgb/dsh-hud/commit/4dd9b45b918460c025b066669d66ff48d0259c1e) — 1 dosyada 0 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `assets/hud-window.png`.

- [2026-12-15 · 50a15b2](https://github.com/a903067276-rgb/dsh-hud/commit/50a15b2425140efb6e587e07c9677755a7c4067e) — 7 dosyada 75 satır eklenmiş, 57 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `lib/client.js` ve `README.md`.

## Best practices
- **Senaryo:** Yalnız yerel durum → **Nasıl kullanılır:** `DSH_HUD_BALANCE=off` (veya panel ayarında `balanceMode: off`) ver; hiçbir dış istek yapılmaz.
- **Senaryo:** Dev repolarda yavaşlama → **Nasıl kullanılır:** `DSH_HUD_NO_WATCH=1` ile dosya izlemeyi kapat, 30 saniyelik yoklamaya bırak.
- **Senaryo:** Worktree/submodule → **Nasıl kullanılır:** `v1.9.3` veya üstünü kur; dal değiştirdikten sonra panelin yenilendiğini doğrula.
- **Senaryo:** Sürüm uyumu → **Nasıl kullanılır:** `dsh plugin --profile web add "github:a903067276-rgb/dsh-hud#v1.9.3"` ile etiketi sabitle; DSH 0.1.5 ve altında `v1.4.1`'e düş.

**Uygulama örneği.** Bir dal değiştirdikten hemen sonra paneli açık bırakın. Git bilgisinin yenilenme süresiyle model tüketim sayacının yenilenme süresini karşılaştırın. Bağlam yüzdesi geçmiş oturumların toplam maliyetini göstermez. Bir MCP sunucusunun listelenmesini de son isteğin başarıyla tamamlandığının kanıtı olarak kullanmayın.

İlgili kaynak — [docs/architecture.md](https://github.com/a903067276-rgb/dsh-hud/blob/4e059e7cc798c9f9ee3437f56f59106c72e1893b/docs/architecture.md).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/a903067276-rgb/dsh-hud/blob/4e059e7cc798c9f9ee3437f56f59106c72e1893b/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [docs/install.md](https://github.com/a903067276-rgb/dsh-hud/blob/4e059e7cc798c9f9ee3437f56f59106c72e1893b/docs/install.md).

## Alternatifler
- **`git status` / `lazygit`** — yalnız git durumu gerekiyorsa terminalde daha hafif ve tam yetkili.
- **DSH'nin yerleşik oturum/bağlam göstergeleri** — token ve bağlam için ekstra katman istemiyorsan.
- **Sağlayıcı konsolu** — bakiye takibi için API anahtarını eklentiye vermeden tek kaynak.

## Karar özeti
- ✅ **Kullan:** macOS'ta çok repolu workspace'te çalışıyorsan, git durumu ile token/bağlamı tek bakışta görmek istiyorsan.
- ❌ **Kullanma:** Anahtarının hiçbir dış çağrıda kullanılmamasını şart koşuyorsan; Windows'ta günlük kullanacaksan.
