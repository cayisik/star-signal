# dsh-agent-sticky-note — ajanın "senin kararını bekliyor" notlarını DSH Web GUI'de yapışkan not olarak gösteren eklenti

**Repo:** https://github.com/alanpaul1969/dsh-agent-sticky-note · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Sunucudaki bir Markdown dosyasını (`~/Desktop/DSH-便條紙.md`) DeepSeek Harness Web GUI'nin Ayarlar bölümünde sekme olarak gösteriyor. Notu eklenti yazmıyor: içeriği ajan, arka plan watcher'ları veya headless worker'lar yazıyor, eklenti 30 saniyede bir okuyup çiziyor. Amaç, Tailscale ile uzaktan bağlandığında ajanın onay bekleyen işlerini sunucunun masaüstüne erişmeden görebilmek.

## Kullanım alanları
- Uzaktan (Tailscale) bağlanırken ajanın onay/karar bekleyen maddelerini tek sekmede görmek
- Arka plan watcher'larının bildirimlerini (ör. yeni npm sürümü çıktı) tek yerde toplamak
- Headless worker'ların "şu kararı ver" isteklerini bırakabileceği ortak pano
- Birden çok oturum/worker arasında basit bir devir-teslim tahtası
- Tek kişilik operasyonlarda mesaj kalabalığından ayrı, sakin bir bekleyen-iş listesi

## Avantajlar
- Sıfır bağımlılık ve çok küçük yüzey: `lib/index.js` ~1,5 KB, `lib/client.js` ~4,4 KB; baştan sona okunabilir
- Yalnızca kararlı görünen iki API'ye dayanıyor: host tarafında `ctx.webServer.register`, istemci tarafında `settings.section` slot enjeksiyonu
- Salt okunur tasarım; telemetri yok, dış çağrı yok, not dosyasını eklenti değiştirmiyor
- Kurulum tek komut (`dsh plugin --profile web add`) + servis yeniden başlatma
- 30 sn otomatik yenileme, elle "yenile" düğmesi ve koyu tema desteği var
- `AGENT-PROTOCOL.md` ile not şeması, ekleme formatı ve çoklu yazıcı uyumu belgelenmiş

## Dezavantajlar
- **Sadece görüntüleyici:** GUI'den not düzenlenemez, madde işaretlenemez, "çözüldü" yapılamaz; hepsi dosyayı elle düzenlemeyi gerektirir, bu yüzden not zamanla şişer
- **Markdown render edilmiyor:** içerik `white-space: pre-wrap` ile ham metin olarak basılıyor; README'deki görsel de gerçek UI kopyası değil, "şematik" olduğu açıkça yazılmış
- **Arayüz dili gömülü Çince:** "📌 便條紙", "重新整理", "便條更新於", "（便條是空的）" metinleri kodun içinde; i18n katmanı yok
- **Kişiye özel protokol:** bölüm adları "待 Alan 決策" gibi tek bir kişinin akışına bağlı; genel şablon olarak tasarlanmamış
- **Bakım ve uyum riski:** README doğrulamayı DSH `0.1.1-rc.2` için iddia ediyor, kurulu sürüm ise `0.2.2-rc.1`. Tek geliştirici, 0 yıldız, 23 Ağustos'ta tek günde 8 commit ve o günden beri hareket yok; GitHub'da tag/release yok, test/CI yok (yalnızca `node --check` sözdizimi kontrolü)
- **Erişim kontrolü yok:** `/api/sticky-note` kimlik doğrulaması istemiyor; tailnet'teki her cihaz notun tamamını okuyabilir
- **Çoklu yazıcı gerçekten güvenli değil:** belgede önerilen `sed -i` atomik değil; flock yalnızca tavsiye olarak yazılmış, hazır bir yardımcı betik yok
- Varsayılan dosya adı Çince (`DSH-便條紙.md`); UTF-8 olmayan locale veya farklı işletim sisteminde yol/encoding sorunu çıkarabilir

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **0** · Fork: **0** · Açık issue/PR: **0** · Son push: 2026-08-23 · Son sürüm: yok
- Son commit: **23 Ağustos 2026** · Yıldız: **0** · Açık issue: **0** (hiç issue/PR yok) · Son sürüm: **npm 0.1.3 (23 Ağustos 2026)**, GitHub'da tag yok · npm son 30 gün: ~107 indirme
- Değerlendirme: **durgun** — tek kişilik, tek günlük geliştirme patlaması; ~2,5 aydır güncelleme yok, sürüm geçmişi yalnızca npm'de

## Best practices
- **İlk kurulum:** `STICKY_NOTE_FILE` değişkenini hem servis ortamında hem ajanın yazıcısında aynı yola ayarla; başsız sunucuda Desktop yerine `~/.dsh/sticky.md` gibi ASCII ve UTF-8 güvenli bir yol seç.
- **Uyum kontrolü:** Her DSH yükseltmesinden sonra Ayarlar → 📌 便條紙 sekmesinin çizildiğini ve `/api/sticky-note`'un `{ok:true,...}` döndürdüğünü doğrula; sekme yoksa `settings.section` sözleşmesi değişmiş demektir.
- **Güvenli yazma:** Protokoldeki `sed -i` örneğini doğrudan kullanma; `flock "$NOTE.lock" sed -i ...` ile sar ve eklemeden önce `grep` ile aynı satırın yokluğunu kontrol et.
- **Notu sınırlı tut:** Her 30 sn'de tüm metin çekilip ham olarak çizildiği için çözülen maddeleri `🗄️ 已解決` bölümüne taşı veya sil; notu haftalık temizle.
- **Gizlilik:** Panoyu yarı-açık bir yüzey say; token, API anahtarı, müşteri verisi yazma.
- **Tutarlılık:** Aynı bekleyen işleri ajanın `todo_write` panelinde de tutarsan iki yüzey çelişmez (protokolün kendi kuralı).

## Alternatifler
- **Ajanın kendi Todo paneli (`todo_write`)** — sadece bekleyen kararları görmek yeterliyse ve uzaktan erişim zaten DSH GUI'sinden yapılıyorsa, ayrı eklenti ve dosya taşımadan iş görür (ama oturum bazlıdır, global pano değildir).
- **dsh-hud** — durum panelinde git/MCP/model/token gibi telemetri görmek istiyorsan; serbest metin not tahtası yerine durum göstergesi.
- **Senkron klasördeki düz Markdown dosyası** (Obsidian, iCloud vb.) — notu zaten bir ajan yazıyorsa senkron bir görüntüleyici yeterli olabilir; ama DSH içinde tek bakışta görünmez.
- **Masaüstü yapışkan not uygulamaları (macOS Stickies vb.)** — notu ajan değil sen yazıyorsan ve uzaktan erişim derdi yoksa daha basit.

## Karar özeti
- ✅ **Kullan:** Ajanın arka plan işleri veya headless worker'ları senden karar bekliyorsa, GUI'ye uzaktan (Tailscale) bağlanıp "ne bekliyor?" sorusunu tek sekmede görmek istiyorsan ve küçük, denetlenebilir, salt okunur bir eklenti yeterliyse.
- ❌ **Kullanma:** GUI'den not düzenlemek/işaretlemek, markdown render, İngilizce arayüz, çok kullanıcılı erişim kontrolü veya uzun vadeli bakım garantisi bekliyorsan; DSH sürüm yükseltmelerinde uyumu kendin doğrulamak istemiyorsan.
