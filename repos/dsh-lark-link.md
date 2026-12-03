# dsh-lark-link — DSH ajanını Feishu/Lark'a taşıyan, mesaj kaybını telafi eden iki yönlü köprü

**Repo:** https://github.com/amlyczz/dsh-lark-link · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DSH oturumlarını Feishu/Lark botu üzerinden kullanmayı sağlayan bir köprü. `/lark setup` ile QR okutup Feishu uygulamasını otomatik kuruyor, gelen mesajı DSH ajanına iletiyor ve yanıtı kart olarak geri gönderiyor. Mesajlar Outbox ve inbound WAL ile diske yazılıyor; süreç ölürse yeniden deneniyor. Model, mod, izin ve hedef ayarları kartlardan yönetiliyor; görsel/dosya alışverişi ve `/doctor` teşhis paketi var.

## Kullanım alanları
- Telefondan Feishu üzerinden DSH ajanına görev vermek; terminale bağlı kalmamak.
- `/goal <hedef>` ile uzun görev başlatmak, `/goal pause` ve `/goal resume` ile yönetmek.
- Görsel gönderip vision modeline okutmak; metin dosyasını prompt'a çıkartmak.
- `/model`, `/mode`, `/permission` kartlarından model, ajan preset'i ve izin seviyesini değiştirmek.
- Ekip grubunda botu paylaşmak; `groupPolicy` ile mention/keyword sınırı koymak.
- `/resume` ve `/workspace` ile geçmiş oturuma veya başka çalışma alanına dönmek.

## Avantajlar
- **Hızlı kurulum:** QR ile yaklaşık 30 saniyede Feishu uygulaması; genel IP, callback URL veya açık port gerekmiyor.
- **Telafi katmanı:** kalıcı Outbox (JSONL, idempotency, yeniden deneme) ve Inbound WAL; çökme/restart sonrası `/lark replay` ile yarıda kalan istek yeniden tetiklenebiliyor.
- **Kapsamlı test ve CI:** README 264 test diyor, v0.6.2 release notu 295 geçen test bildiriyor; GitHub Actions tip kontrol + test + derleme çalıştırıyor.
- **Hızlı hata düzeltme:** 12 release ve kısa sürede kapatılan ciddi hatalar (#15 çift yanıt, #16 oturum çakışması, #18 sessiz yanıtsızlık).
- **Zengin arayüz:** CardKit markdown, tek seçimli kartlar, niyet onayı kartları, medya giriş/çıkışı, `/status` ve `/doctor`.
- **MIT ve topluluk:** 4 katkıcı, 1,6 MB, npm'de yayınlı; Feishu'ya özel SDK dışında ağır bir çatı yok.

## Dezavantajlar
- **Varsayılanlar tehlikeli:** `permissionMode` `danger-full-access`, onay politikası `never`, `allowlist` boş ve `groupPolicy` `open`. Botla konuşabilen herkes, @ olmadan kabuk ve dosya araçlarını çalıştırabilir; ilk iş bu üç ayarı sıkılaştırmak olmalı.
- **Veri çıkışı:** tüm mesajlar ve yanıtlar Feishu sunucularından geçer. `/doctor` ayrıca tam DSH session log'unu, maskelenmiş config'i ve ISSUE.md'yi ZIP'leyip sohbete gönderir; paylaşmadan önce açıp bakmak gerekir.
- **Replay yan etkisi:** varsayılan açık; yarıda kalan istek yeniden çalıştırıldığında `git push`, dosya yazma gibi araçlar iki kez çalışabilir.
- **Sürüm ve kurulum sürtünmesi:** Node.js >=24 istiyor; DSH peer bağımlılıkları `*` olduğu için sürüm aralığı beyan edilmemiş. `protobufjs` postinstall'ı yüzünden `--ignore-scripts` gerekiyor.
- **Tek geliştirici:** 93 commit'in 91'i `amlyczz`'e ait. Kapatılan 13 issue arasında ciddi hatalar var (#15, #16, #18); 0 açık issue tek başına olgunluk kanıtı değil.
- **Doküman bakımı geride:** README'deki test sayısı 264'te kalmış; ayrıca ~1,6 MB ve çok sayıda modül, hata ayıklamayı zorlaştırıyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **45** · Fork: **10** · Açık issue/PR: **1** · Son push: 2026-12-03 · Son sürüm: **v0.6.3** (2026-12-03)
- Son commit: **30 Ekim 2026** · Yıldız: **45** · Açık issue: **0** · Son sürüm: **v0.6.2 (30 Ekim 2026)**, toplam 12 release
- Değerlendirme: **aktif** — son commit ve sürüm aynı gün; 13 issue kapatılmış ve son hatalar sürümle düzeltilmiş, ancak bakım tek kişide.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add dsh-lark-link@0.6.2 --ignore-scripts`, `dsh web`, `/lark setup`, `/lark start`. Sürümü pinle; README'nin uyardığı gibi `@latest` mirror etiketine güvenme.
- **Senaryo:** İlk sertleştirme → **Nasıl kullanılır:** `/lark-config permissionMode=workspace-write`, `groupPolicy=mention`; `allowlist`'e kendi open_id'ni ekle; `denyList` ile istemediğin komut öneklerini kapat.
- **Senaryo:** Ayrı kimlik → **Nasıl kullanılır:** kişisel Feishu hesabı yerine ayrı Feishu uygulaması ve ayrı DSH profili kullan; `workspaceRoot` ile çalışma alanını dar tut.
- **Senaryo:** Teşhis → **Nasıl kullanılır:** `/doctor` ZIP'ini paylaşmadan önce aç, session log'unda secret veya müşteri verisi var mı bak; `attachments.retentionHours` değerini düşür.
- **Senaryo:** Dayanıklılık → **Nasıl kullanılır:** `/status` ile Outbox/WAL sayılarını izle; replay'i kapat (`replay.auto=false`), gerektiğinde elle `/lark replay` çalıştır.

## Alternatifler
- **DSH Web GUI + Tailscale/Cloudflare Tunnel** — veri kendi altyapında kalsın istiyorsan.
- **Feishu özel bot webhook'u** — sadece tek yönlü bildirim yeterliyse.
- **Başka bir DSH IM köprüsü** — kurum Slack/Teams kullanıyorsa.
- **SSH/tmux** — terminal erişimi yeterliyse bot kurulumu gereksiz.

## Karar özeti
- ✅ **Kullan:** Feishu kullanan ekipte, ayrı bot ve kısıtlı izinlerle telefondan ajan erişimi istiyorsan.
- ❌ **Kullanma:** Varsayılan `full access` + açık grup + boş allowlist ile kuruyorsan; hassas workspace'i bağlayacaksan; session log'unu dışarı çıkarmak istemiyorsan.
