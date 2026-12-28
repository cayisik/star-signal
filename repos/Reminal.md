# Reminal — her makinenin terminalini, pencerelerini ve masaüstünü tarayıcıdan canlı yönetmenizi sağlayan, port açmayan uzaktan erişim aracı

**Repo:** https://github.com/harshalgajjar/Reminal · **Dil:** Go (makinada çalışan ajan + CLI) ve JavaScript (tarayıcı istemcisi — GitHub ana dil olarak JavaScript gösteriyor) · **Lisans:** AGPL-3.0 (çift lisans: ürününe gömme/değiştirip servis olarak sunma için ticari lisans gerekir)

## Ne işe yarar?
reminal, bir makinede tek komutla başlatılan bir araç. Çalıştırınca bir oturum kimliği, 6 haneli PIN ve QR kod üretiyor; telefondan veya herhangi bir tarayıcıdan girip o makinenin terminalini, açık pencerelerini ve tüm masaüstünü canlı izleyip kumanda edebiliyorsunuz. Makine hiçbir port açmıyor, sadece dışarıya bağlanıyor; oturum trafiği uçtan uca şifreli ve relay içeriği göremiyor.

## Kullanım alanları
- Telefondan kendi bilgisayarına/sunucusuna terminal erişimi — SSH anahtarı, VPN, port yönlendirme olmadan
- Kapak-kapalı mod: MacBook kapağı kapalıyken (monitör/dummy HDMI olmadan) sanal ekranla makineyi sunucu olarak çalıştırma
- Uzaktan masaüstü: tek bir uygulama penceresini veya tüm ekranı tarayıcıda yansıtıp kumanda etme (macOS'ta 60 fps'e kadar)
- Birden çok makinede çalışan AI ajanlarını (Claude Code, Codex, Cursor…) izleme; MCP ile ajanların birbirinin oturumunu okuyup yazması
- Yerel bir portu geçici olarak halka açma (ngrok benzeri): `reminal expose 3000`
- İki makine arasında tek kullanımlık kodla dosya aktarma: `reminal copy` / `reminal paste` (AirDrop benzeri)

## Avantajlar
- Kurulum gerçekten tek komut; istemci tarafında hiçbir şey kurulmuyor, tarayıcı yeterli. QR kodla telefona geçiş saniyeler sürüyor.
- Güvenlik varsayılanı sağlam: AES-256-GCM uçtan uca şifreleme (PAKE tabanlı PIN el sıkışması), port açmama, PIN denemelerinin rate-limit'lenmesi, oturum bitince kimliklerin yok olması. Mimari + threat model dokümanları repo'da.
- Oturum bağlantı kopsa da yaşıyor (PTY makinede kalıyor) — tmux/nohup gerekmiyor; scrollback ile geri geliyor.
- Tek araçta çok iş: terminal + masaüstü yansıtma + port paylaşımı + dosya transferi + bildirimler. Relay, Cloudflare ücretsiz katmanına self-host edilebiliyor.
- Ajan dostu: `reminal integrate` ile MCP sunucusu Claude Code, Codex, Gemini, OpenCode gibi araçlara kaydoluyor; ajanlar başka oturumları listeleyip okuyup klavye gönderebiliyor.
- Geliştirme temposu yüksek: Haziran 2026'dan bu yana 280+ PR, neredeyse günlük sürüm.

## Dezavantajlar
- Neredeyse tek kişilik proje (Harshal Gajjar): yol haritası, güvenlik yamaları ve sürdürülebilirlik tek kişiye bağlı; bağımsız güvenlik denetimi henüz yok.
- Varsayılan olarak üçüncü taraf relay'e (Cloudflare üzerinde live.reminal.app) bağımlı; self-host mümkün ama ek adım. Relay'e paket taşıyıcı olarak güvenmeniz gerekiyor.
- `reminal expose` port paylaşımı uçtan uca şifreli **değil** — relay düz metni görebilir (README bunu açıkça yazıyor). Hassas içerik için self-host şart.
- Platform boşlukları: Wayland'de pencere/masaüstü yansıtma çalışmıyor (açık issue #10, siyah ekran; sadece X11/Xwayland), kapak-kapalı mod sadece macOS, Windows'ta yansıtma JPEG ile ~5-15 fps.
- AGPL + ticari çift lisans: ürününe gömüp dağıtmak ya da değiştirilmiş hâlini servis olarak sunmak ticari lisans gerektiriyor.
- Genç proje (Haziran 2026'da açıldı); CLI/oturum davranışı hızlı değişebilir. Açık issue'larda oturum kalıcılığı beklentisi (#22) ve `expose` yönlendirme sorunu (#9) gibi pürüzler var.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **313** · Fork: **15** · Açık issue/PR: **14** · Son commit: **2026-12-22** · Son sürüm: **v3.22.84** (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-22, son sürüm v3.22.84 (2026-12-22) ve son push aynı gün; 313 yıldızla tek geliştirici etrafında hızlı dönen genç bir proje.

## Best practices
- **Senaryo:** Evdeki Mac'i kapak kapalı sunucu yapıp telefondan ajan takibi → Settings'ten closed-lid mode'u açın, `reminal new claude` ile arka plan oturumu başlatın, QR'ı telefonla tarayın; kapak kapansa da oturum yaşar.
- **Senaryo:** Müşteriye yerel dev sunucusunu göster → `reminal expose 3000 --name "Demo"` (PIN'li). Hassas veri varsa önce relay'i Cloudflare'e self-host edin, çünkü expose E2E şifreli değil.
- **Senaryo:** Birden çok makinede ajan koordinasyonu → Her makinede `reminal own` + `sudo reminal add owner <id>` ile PIN'siz güven kurun; `reminal integrate` ile MCP'yi ajan CLI'larına ekleyin, `list_sessions`/`send_keys` ile ajanlar birbirini izlesin.
- **Senaryo:** Ekip içi canlı terminal paylaşımı → Oturum ID'sini ve PIN'i farklı kanallardan gönderin (ID e-posta, PIN SMS); iş bitince Ctrl+C ile kimlikleri anında öldürün.
- **Senaryo:** İki makine arası hızlı dosya → `reminal copy rapor.pdf` çıktısındaki tek kullanımlık kodu diğer makinede `reminal paste <kod>` ile kullanın; bulut sürücü/hesap gerekmez.

## Alternatifler
- **Tailscale/ZeroTier + SSH** — Kalıcı, denetimli özel ağ isteyenler için daha olgun; ama tarayıcı istemcisi, masaüstü yansıtma ve QR akışı yok.
- **tmate** — Sadece terminali anında paylaşmak (çift programlama, destek) için daha hafif; masaüstü/port/dosya yok.
- **ttyd / wetty / sshx** — Kendi sunucunda tarayıcı terminali hostlamak istiyorsan; sshx işbirliği odaklı, ttyd proxy'yi kendin yönetiyorsan en basiti.
- **RustDesk / Sunshine+Moonlight / AnyDesk** — Asıl ihtiyaç akıcı tam masaüstü kontrolüyse reminal'den daha olgun ve performanslı.
- **ngrok / Cloudflare Tunnel** — Yalnızca port açma derdi varsa bu işe adanmış araçlar daha yetkin.
- **Apache Guacamole** — Kurumsal, çok kullanıcılı, denetimli RDP/VNC/SSH-tarayıcı köprüsü gerektiğinde.

## Karar özeti
- ✅ **Kullan:** Telefondan/servisten kendi makinene hızlı erişim, kapak-kapalı macOS sunucu, çok makinede ajan izleme-kumanda, PIN'li geçici terminal/dosya paylaşımı ve kişisel/iç kurumsal (modifiye etmeden) kullanım için.
- ❌ **Kullanma:** Ürününe gömüp dağıtacağın ticari yazılımda (ticari lisans şart), Wayland masaüstü yansıtma bekliyorsan, bağımsız güvenlik denetimi zorunlu kurumsal ortamlarda ve akıcı tam masaüstü performansı kritikse (o iş için RustDesk/Sunshine daha uygun).
