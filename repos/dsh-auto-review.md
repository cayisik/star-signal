# dsh-auto-review — DSH onay isteklerine ikinci bir modelle karar veren eklenti

**Repo:** https://github.com/PerryLink/dsh-auto-review · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
DSH'de sandbox sınırını aşan her araç çağrısı normalde insan onayına düşer. Bu eklenti `approval/request` answerer zincirine oturur; `ai` politikasına atanmış araçlar için tek seferlik, salt-okunur bir "reviewer" alt ajanı çalıştırıp `{decision, reason, riskLevel}` yapısında karar döndürür. "allow" gelirse komut insan tıklaması olmadan geçer, "deny" gelirse gerekçe reddedilen araç sonucuna enjekte edilir; hata, timeout veya şema uyuşmazlığında varsayılan `fallbackPolicy: rejected` devreye girer (fail-closed). Kısacası kod inceleme aracı değil, onay kapısının cevaplayıcısı.

## Kullanım alanları
- Gözetimsiz koşularda rutin `bash`/`write` çağrılarını insan onayı beklemeden ilerletmek.
- `riskRules` regex'leriyle sert yasaklar koymak: `git push --force`, `rm -rf` gibi kalıpları `never` yapıp modelin göremeyeceği hale getirmek.
- Onay trafiğini denetlemek: `/auto-review status`, Web panelindeki "AI Review" sekmesi, `autoReview/*` olayları.
- API anahtarı istemeyen yerel karar için `reviewerBackend: phocinae` ile 150M'lik `Phocinae-Largha-150M-v1` modelini loopback'te çalıştırmak.
- Paketle gelen `dsh-eval` ile YAML tabanlı ajan regresyon testleri koşmak.
- MCP üzerinden Claude/Codex gibi istemcilere deterministik `review_action` aracı sunmak (model yok; kural + önbellek).

## Avantajlar
- Resmî answerer seam'ine oturuyor; sahiplenmediği istekleri `next()` ile insan zincirine bırakıyor, yani insan onayını tamamen kaldırmıyor.
- Fail-closed varsayılanı ve devre kesici (3 ardışık ret veya 10 kararda 6) "sessizce her şeyi geçir" senaryosunu engelliyor.
- Reviewer gerçekten salt-okunur: `read`/`glob`/`grep` allow-list'i, `maxDepth` sınırı; yazma, komut çalıştırma ve alt ajan açma yok.
- Kararın izi sürülebiliyor: `approval/asked → autoReview/verdict → approval/decided` üçlüsü oturum kaydından kuruluyor; invariant eşlikçisi marker-olay tutarlılığını denetliyor.
- 47 release, 5 katkıcı, 30 spec dosyası ve CI; bu yaştaki bir eklenti için olgun bir mühendislik yüzeyi.
- Apache-2.0 (patent maddesi dahil) kurumsal incelemeyi kolaylaştırıyor.

## Dezavantajlar
- **Adı yanıltıcı:** PR veya commit incelemesi yapmıyor, yalnızca onay isteklerini yanıtlıyor. Etkisi dolaylı: `bash: ai` olduğu için `git commit`/`git push` insan tıklaması olmadan geçebilir; `edit` bilinçli olarak insan zincirinde.
- **Kod ve bağlam dışarı çıkıyor:** reviewer araç argümanlarını (anahtar adına göre redakte, "best effort"), istek gerekçesini, son iki turun 4.000 karakterlik transkriptini ve `read`/`glob`/`grep` ile okuduğu dosyaları görüyor. `reviewerModel` başka sağlayıcıya ayarlanırsa bu içerik o sağlayıcıya gider; redaksiyon anahtarsız çıplak bir sırrı yakalayamaz.
- **Yanlış ret pahalı:** 60 saniyelik timeout ve fail-closed, yavaş modelde işi durdurabilir. Açık issue #83 bunu anlatıyor: PTC ile katlanmış araç çağrılarında argümanlar kayboluyor ve 0.15.0'da bu oturumlardaki her `ai` yükseltmesi reddediliyor.
- Model kararı güvenlik çekirdeği değil, "advisory"; geri dönüşü olmayan işlemler için `never`/`human` şart.
- Manifesto son commit'te `network:egress` ve `sessions:read` bildiriyor, README ise "kendi ağ isteği yok" diyor; model çağrısı harness üzerinden gitse de bu fark denetlenmeli.
- Tek pakette onay answerer + `dsh-eval` + MCP sunucusu + Web paneli var. DSH `0.2.1-rc` hattına bağlı ve rc host'larda `ignorable` marker yazılamadığı için denetim kaydı bellek içi aynaya düşüyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **262** · Fork: **12** · Açık issue/PR: **7** · Son commit: **2026-12-21** · Son sürüm: **v0.16.7** (2026-12-21) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son sürüm 21 Aralık 2026'da (v0.16.7, 2026-12-21), son push da aynı gün; 23 Kasım'daki v0.15.5'ten bu yana v0.16.x serisine geçilmiş ve 7 açık issue/PR takip ediliyor.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add dsh-auto-review`, sonra `dsh --profile web --dump-config | grep -A4 'id: auto-review'` ile satırı doğrula; `edit`'i `ai` yapma.
- **Senaryo:** Sert yasaklar → **Nasıl kullanılır:** profil `cordis.patch.yml` dosyasında `riskRules` altına `{pattern: 'git\\s+push\\s+--force', policy: never, field: arguments}` ekle; `never` insan zincirinden önce reddeder, geri alınamaz.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** `reviewerModel`'i aynı sağlayıcıda bırak ya da `reviewerBackend: phocinae` + `phocinae.endpoint: http://127.0.0.1:8155/v1/systemone` ile yerel modele geç; `allowRemoteEndpoint` açma.
- **Senaryo:** Gürültülü retler → **Nasıl kullanılır:** `/auto-review status` ile son kararları oku; sürekli `fallback(timeout)` varsa `reviewerTimeoutMs` değerini 30.000'e çek ve `fallbackPolicy: delegate` yap.
- **Senaryo:** Denetim → **Nasıl kullanılır:** Web panelindeki `autoReview` projeksiyonunu izle; oturum kaydında `autoReview/verdict` olayları yazılıyor mu bak, yoksa host sürüm uyumunu gözden geçir.

## Alternatifler
- **Yerleşik DSH onay akışı** — "her komuta tıklamak istemiyorum" diyorsan, aracı `human` bırakıp dar izin listesi yeterli.
- **dsh-permission-rules** — kural tabanlı, modelsiz izin/ret kararı istiyorsan (aynı yazarın ayrı eklentisi).
- **Andy8647/dsh-auto-approval** — `tools/pre-execute` üzerinde iki durumlu sınıflandırıcı; daha basit ama red gerekçesini ajana vermiyor.
- **İnsan onayı (eklenti yok)** — geri dönüşü olmayan üretim işlerinde en güvenli yol.

## Karar özeti
- ✅ **Kullan:** Uzun, gözetimsiz koşularda rutin komutları hızlandırırken fail-closed bir güvenlik ağı istiyorsan; kararların oturum kaydından denetlenmesi gerekiyorsa; yerel modelle sıfır API maliyeti hedefliyorsan.
- ❌ **Kullanma:** "PR'ları otomatik inceler" beklentisiyle; kod tabanının dışarı çıkmasının kabul edilemediği gizli repolarda (redaksiyon garanti değil); geri dönüşü olmayan işlemlerde insanı tamamen devreden çıkarmak için.
