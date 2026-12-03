# dsh-hud — tek panelde git durumu, MCP sunucuları, skill'ler, model ve token/bağlam kullanımı

**Repo:** https://github.com/a903067276-rgb/dsh-hud · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Composer araç çubuğuna bir gösterge düğmesi ekliyor; tıklanınca resmi sağ kenar çubuğunda sekme, eski host'larda yüzen panel olarak açılıyor. Panel git dalını, ahead/behind sayısını, değişmiş/eklenmiş/izlenmeyen dosyaları, dosya başına `+N/-N` özetini, son 10 commit'i ve diff'i gösteriyor; yanında bağlı MCP sunucularını (`mcp__<server>__<tool>` adlarından), açık skill'leri, model ve reasoning effort'u, oturum istatistiklerini (tur, adım, süre, decode tok/s, bağlam kullanımı) ve model başına token dağılımını listeliyor. Düğme üzerinde okunmamış değişiklik sayısını da taşıyor.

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
- **Canlı (2026-12-03):** Yıldız: **10** · Fork: **2** · Açık issue/PR: **5** · Son push: 2026-11-19 · Son sürüm: **v1.9.4** (2026-11-17)
- Son commit: **17 Ekim 2026** (sürüm 18 Ekim) · Yıldız: **9** · Açık issue: **3** · Son sürüm: **v1.9.3 (18 Ekim 2026)**, toplam 33 release
- Değerlendirme: **bakımda** — Ağustos–Ekim arasında 33 release çıkarmış olgun bir eklenti, ama 2,5 haftadır commit yok ve üç açık bug var; 2 katkıcı, bakım neredeyse tek kişide.

## Best practices
- **Senaryo:** Yalnız yerel durum → **Nasıl kullanılır:** `DSH_HUD_BALANCE=off` (veya panel ayarında `balanceMode: off`) ver; hiçbir dış istek yapılmaz.
- **Senaryo:** Dev repolarda yavaşlama → **Nasıl kullanılır:** `DSH_HUD_NO_WATCH=1` ile dosya izlemeyi kapat, 30 saniyelik yoklamaya bırak.
- **Senaryo:** Worktree/submodule → **Nasıl kullanılır:** `v1.9.3` veya üstünü kur; dal değiştirdikten sonra panelin yenilendiğini doğrula.
- **Senaryo:** Sürüm uyumu → **Nasıl kullanılır:** `dsh plugin --profile web add "github:a903067276-rgb/dsh-hud#v1.9.3"` ile etiketi sabitle; DSH 0.1.5 ve altında `v1.4.1`'e düş.

## Alternatifler
- **`git status` / `lazygit`** — yalnız git durumu gerekiyorsa terminalde daha hafif ve tam yetkili.
- **DSH'nin yerleşik oturum/bağlam göstergeleri** — token ve bağlam için ekstra katman istemiyorsan.
- **Sağlayıcı konsolu** — bakiye takibi için API anahtarını eklentiye vermeden tek kaynak.

## Karar özeti
- ✅ **Kullan:** macOS'ta çok repolu workspace'te çalışıyorsan, git durumu ile token/bağlamı tek bakışta görmek istiyorsan.
- ❌ **Kullanma:** Anahtarının hiçbir dış çağrıda kullanılmamasını şart koşuyorsan; Windows'ta günlük kullanacaksan.
