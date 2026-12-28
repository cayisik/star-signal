# dsh-im — DSH oturumlarını 13 sohbet kanalına köprüleyen, ajanı telefondan kullanmayı sağlayan eklenti

**Repo:** https://github.com/xmanrui/dsh-im · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH'ye mesajlaşma köprüsü kurar: QR kod, App Manifest veya hazır bot bilgileriyle Feishu, WeChat, DingTalk, WeCom (bot ve uygulama), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix ve e-postayı bağlarsınız. Her kanalda birden çok bot çalışır; bağlantı, çalışma alanı, model, Agent Preset ve oturum eşlemesi bot başına ayrıdır. "AI Office Connector" ise dışarıdaki bir Office servisinden iş alır. Tek ayar sayfası (`Ayarlar → IM机器人`) bütün kanalları yönetir.

## Kullanım alanları
- **Telefondan ajan kullanımı:** Telegram/WhatsApp/Feishu DM'inden DSH oturumu açma; `/new`, `/model`, `/reasoning`, `/steer`, `/stop`, `/compact` komutlarıyla uzaktan sürme.
- **Ekip kanalı:** Slack, Feishu, Discord ve QQ'da @mention ile yanıt; Discord'da ilk mention sonrası otomatik thread, Feishu'da konu (topic) açma.
- **Uzun görev takibi:** zaman aşımından sonra sonucu aynı sohbete gönderme, Web/CLI oturumunu DM'e yansıtma, zamanlanmış görev çıktısını iletme.
- **Sohbet içi onay:** araç onaylarını ve `ask_user_question` sorularını sohbetten yanıtlama.
- **Grup hafızası:** altı kanalda grup mesajlarını ve eklerini varsayılan 14 gün saklayıp "@bot bu konuyu özetle" diyebilme.
- **AI Office:** dışarıdan gelen işleri 90 saniyelik kiralama (lease) ve 30 saniyelik heartbeat ile alıp yerel oturumda çalıştırma (giden SSE bağlantısı; genel IP, port yönlendirme veya tünel gerekmiyor).

## Avantajlar
- **Kanal genişliği ve izolasyon:** 12 IM kanalı + e-posta + AI Office tek pakette; her bot ayrı kimlik, çalışma alanı, model ve Preset taşır, biri bozulunca diğerleri etkilenmez. Streaming kartları, dosya/görsel geri dönüşü ve Feishu'da isteğe bağlı ses de var.
- **Resmî SDK'lar:** Feishu, DingTalk, WeCom ve QQ için platformların kendi kütüphaneleri kullanılmış; uzun bağlantı (WebSocket / long-poll) ile çalışıyor.
- **Sır saklama ve erişim:** token ve secret'lar yalnızca yerel Host'un kimlik deposuna yazılıyor; RPC yanıtları App Secret, bot token veya Matrix parolası döndürmüyor, tarayıcıya yalnızca QR, Manifest ve maskelenmiş durum gidiyor. Yönetim arayüzü `rpcAuthority` ile `trusted-host` (varsayılan) veya `loopback` olarak kısıtlanabiliyor.
- **Test ve dokümantasyon:** Ubuntu ve Windows CI, `npm run check`, gerçek host'a karşı çalışan `verify-*.mjs` betikleri, ayrıntılı `THIRD_PARTY_NOTICES.md`, iki dilli README.

## Dezavantajlar
- **Kurulum karmaşık.** Kanal başına ayrı izinler var: Feishu'da `im:message.group_at_msg.include_bot:readonly` ve `im:resource`; Slack'te dosya ve tepki izinleri, scope değişince yeniden kurulum; Discord'da Message Content Intent + thread izinleri. Proxy arkasında `HTTPS_PROXY`, Telegram için `NODE_USE_ENV_PROXY=1` ve Node ≥ 22.21; ters proxy'de `dsh web --trusted-host` ile Host/Origin eşleşmesi gerekiyor.
- **Güvenlik modeli "bot = host" demek.** Bot üzerinden açılan her sohbet makinede tam bir DSH oturumu; sohbete erişen kişi dosya ve kabuk araçlarına da erişir. Varsayılanlar gevşek: QR ile oluşturulan Feishu ve QQ botları **tüm kullanıcılara** sohbet ve yerleşik komut izni veriyor; Telegram'ın varsayılan "Compatible" modu herkesten gelen DM'i yanıtlıyor. Bunu kapatan PR #532 hâlâ açık.
- **DSH sürüm uyumu dar ve denetimsiz.** `package.json` içinde `peerDependencies` yok; uyumluluk yalnızca `dsh.compatibility` bloğunda `0.2.0-rc.2` ve `0.2.1-rc.2` olarak bildirilmiş, profil olarak da yalnızca `web` yazıyor. README "en son DSH'yi takip eder" dese de doğrulanmış taban `0.2.1-rc.2`; `0.2.2-rc.1` listede yok. Üstelik better-sidebar `0.2.2-rc.1+` istediği için ikisini aynı host'ta çalıştırmak bir sürümden feragat demek.
- **Resmî olmayan köprüler.** WhatsApp, Baileys 7.0.0-rc14 ile WhatsApp Web "bağlı cihaz" olarak çalışıyor; projenin kendi notu bunun resmî olmadığını ve ayrı numara önerdiğini söylüyor. Matrix şifrelemesi deneysel (cihaz doğrulama, anahtar yedeği, SSSS yok, gerçek homeserver ile doğrulanmamış). QQ bağlayıcısı `@tencent-connect/qqbot-connector` npm'de `UNLICENSED` bildiriyor — kurumsal hukuk incelemesi gerekebilir.
- **Tek bakımcı ve yüksek tempo.** 727 commit tek kişide (xmanrui), 80 açık issue ve 26 açık PR var; üç ayda 116 sürüm çıkmış (v5.10.0).
- **Ayak izi büyük.** Depo ~240 MB; `lib/index.js` tek başına 10 MB'lık gömülü paket (Baileys, Lark SDK, protobufjs dahil). Grup geçmişi varsayılan **açık** ve 14 gün diskte; görseller çalışma alanına kaydediliyor; çift yönlü senkron Web mesajlarını DM'e taşıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **4.172** · Fork: **458** · Açık issue/PR: **166** · Son commit: **2026-12-14** · Son sürüm: **v5.14.1** (2026-12-14) · Son push: 2026-12-14 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve v5.14.1 sürümü 14 Aralık 2026'da (2026-12-14) çıktı; yüksek sürüm temposu sürüyor, 166 açık issue/PR birikmiş durumda.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add -w @xmanrui/dsh-im` (Desktop'ta `--profile desktop`); `dsh web`'i yeniden başlatıp tarayıcıyı yenileyin, sonra `Ayarlar → IM机器人`'yı açın.
- **Senaryo:** Telegram/WhatsApp'ı güvenli açmak → **Nasıl kullanılır:** bot kartından Telegram'ı **Safe mode**'a alıp sayısal kullanıcı ID'lerini beyaz listeye ekleyin; WhatsApp'ta varsayılan **Only me** kalsın, gerekirse **Selected contacts** kullanın.
- **Senaryo:** Yönetim arayüzünü internete kapatmak → **Nasıl kullanılır:** `~/.dsh/profiles/web/cordis.patch.yml` içine `- id: xmanrui-dsh-im` altında `config: { rpcAuthority: loopback }` ekleyin; uzak erişim gerekiyorsa `dsh web --trusted-host dsh.example.com` ile alan adını DSH'ye tanıtın (ters proxy'de Host ve Origin aynı olmalı).
- **Senaryo:** Proxy arkasında Telegram/Feishu → **Nasıl kullanılır:** `dsh web`'den önce `HTTPS_PROXY=http://proxy:8080` (Feishu için yeterli), Telegram için `NODE_USE_ENV_PROXY=1` + `NO_PROXY=localhost,127.0.0.1` ve Node ≥ 22.21 ekleyin.
- **Senaryo:** DSH yükseltmesi → **Nasıl kullanılır:** yükseltmeden önce `package.json` içindeki `dsh.compatibility.dshReleases` listesine bakın; 0.2.2-rc.1'e geçecekseniz test profili açın, çünkü ilan edilen taban 0.2.1-rc.2.

## Alternatifler
- **DSH web/CLI + SSH/tmux** — yalnızca uzaktan terminal istiyorsanız; bot/token yönetimi olmadan.
- **dsh-TUI** — terminalde tam ekran arayüz isteyip telefondan yazmayacaksanız.
- **grammY / Bolt / discord.js + DSH API** — tek kanalda tam kontrol istiyorsanız kendi botunuzu yazın.
- **Yalnızca AI Office Connector** — dışarıdan iş tetikleme ihtiyacıysa.

## Karar özeti
- ✅ **Kullan:** Kendi makinenizde az sayıda güvenilir kullanıcıyla telefondan ajan kullanmak istiyorsanız; çok kanallı tek kurulum arıyorsanız; DSH'niz 0.2.1-rc.2 hattındaysa.
- ❌ **Kullanma:** Botu herkese açık gruba ekleyecek veya çok kullanıcılı sunucuda çalıştıracaksanız; DSH 0.2.2-rc.1'e geçtiyseniz (uyumluluk ilan edilmemiş); lisans incelemesi gerekiyorsa (UNLICENSED QQ bağlayıcısı, resmî olmayan WhatsApp köprüsü).
