# Psyflow — Mac'te cihaz üstünde (~130 ms) çalışan, sesiniz Mac'inizden ayrılmayan bulut kalitesinde sıfır güven (zero trust) dikte uygulaması

**Repo:** https://github.com/sai-vmax/Psyflow · **Dil:** Swift · **Lisans:** GPL-3.0

## Ne işe yarar?
Psyflow, Mac'te tuşu basılı tutup konuşarak yazdıran açık kaynak dikte (dictation — konuşmayı metne çevirme) uygulamasıdır; konuşma tanıma ve temizleme Mac'in Neural Engine'inde (Apple'ın yapay zekâ çipi) çalışır, ses ve metin cihazdan çıkmaz. Hesap, sunucu ve API anahtarı yoktur; ücretsiz sürüm/ücretli sürüm ayrımı da yoktur. Uygulamanıza göre mod değiştirir (e-posta, sohbet, not, kod), "ııı/er"leri ve yarım başlangıçları atar, "Pazartesi 6'da, yok 9.30'da" gibi düzeltmeleri çözer, sayıları yazılacak biçime çevirir.

## Kullanım alanları
- Hassas dikte: sağlık, finans, hukuk ve savunma işlerinde hasta/müşteri/müvekkil bilgisini buluta göndermeden yazdırma
- Günlük yazışma: e-posta, Slack ve mesajlarda uygulama moduyla otomatik temizleme ve sözlü düzeltme
- Kişisel sözlük ve kısayollar: isim/jargon düzeltmeleri ve kısa sözü uzun şablona genişletme (snippet)
- Çevrimdışı çalışma: tek seferlik model indirmeden sonra internet kapalıyken, uçakta ya da kapalı ağda dikte
- Doğrudan geçiş: Superwhisper, Wispr Flow, VoiceInk veya Handy'den sözlük/düzeltme/kısayolları kurulumda içe aktarma
- Seçili metni sesle yeniden yazdırma: metni seçip "daha dostane yap" diyerek üzerine yazdırma (komut modu)

## Avantajlar
- Gerçek cihaz üstü gizlilik: ses, metin ve sözlük Mac'ten çıkmaz; hesap/sunucu yok, ağ kapalıyken de çalışır, her bağlantı PRIVACY.md'de listelenir
- Doğrulanabilir kurulum: her sürüm GitHub Actions ile imzalı üretim kaydı (attestation) ve yazılım envanteri (SBOM) taşır; CodeQL ve OpenSSF Scorecard her değişikliği denetler
- Ölçülmüş doğruluk ve hız: 6.485 halka açık klip üzerinde hata oranı %3,93 — OpenAI (%4,23), Deepgram (%5,21) ve Apple SpeechAnalyzer (%4,75)'tan düşük, ~130 ms/klip ile bulutun yaklaşık 4 katı hızında
- Temizleme yetenekleri: dolgu sözcük atma, yarım başlangıç ve sözlü düzeltme çözümü, sayısal biçimlendirme ("on beş milyon dolar" → $15 million), uygulamaya göre öğrenen modlar
- Ücretsiz ve sınırsız: kelime kotası, deneme süresi ve Pro kilidi yok; GPL kodu bunu korur
- Geçiş kolaylığı: dört rakibinden sözlük ve kısayol içe aktarma, yan tarafa yapıştırma yerine odaklı alana yazma, arama geçmişi ve sesli geri alma (⌃⌥Z)

## Dezavantajlar
- Çok yeni ve platformu dar: 18 Aralık 2026'da açıldı, 2 katkıcı, v1.0.8 (20 Aralık); yalnızca Apple Silicon (M1+) ve macOS 14+ — Intel Mac, Windows, Linux, iPhone/Android yok
- Notarize (Apple onaylı) değil: ücretli geliştirici hesabı gerektirdiği için ilk açılışta Sistem Ayarları'ndan "Open Anyway" gerekir; kurumsal dağıtımda engel olabilir
- Dil ve donanım sınırı: konuşma modeli yalnızca 14 dili kapsar; model ~1 GB, isteğe bağlı yapay zekâ temizleme modeli 2–20 GB ve 16 GB RAM önerilir ("8 GB çalışır")
- Kıyaslama yarı güvensiz: sayılar yazarın kendi koşumu; Wispr Flow ücretsiz sınırı yüzünden yalnızca 105 kliple test edildi (dosya API'si yok) — bağımsız doğrulama yok
- Sertifikasız uyumluluk iddiaları: HIPAA, SOC 2, FedRAMP vb. sertifikası yok (README bunu açıkça söyler); Bluetooth kulaklık mikrofonları macOS'un çağrı moduna geçişi nedeniyle önerilmez
- GPL-3.0 koşulu: kapalı kaynak ürüne gömülürse tüm türev açık kalır — kurumsal ürün içine "kütüphane gibi" gömmek isteyen için caydırıcı

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **105** · Fork: **10** · Açık issue: **1** · Son commit: [2026-12-20](https://github.com/sai-vmax/Psyflow/commit/dd4e936bee08ccca3ba8bb69bbbf08e82ba16eed) · Son sürüm: [v1.0.8](https://github.com/sai-vmax/Psyflow/releases/tag/v1.0.8) (2026-12-20) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/sai-vmax/Psyflow)
- Değerlendirme (2026-12-27): **aktif ama çok genç** — 18 Aralık'ta açıldı, v1.0.8 yayımlandı; 25 Aralık push'u var ancak son commit 20 Aralık, tempo 2 kişiye bağlı.

## Best practices
- **Senaryo:** Gizlilik doğrulama → **Nasıl kullanılır:** Wi-Fi'yi kapatıp ya da LuLu/Little Snitch ile engelleyip dikte edin; `nettop -p $(pgrep -x psyFlow)` ile bağlantıları izleyin — çalışmaya devam ediyorsa cihaz üstü kurulum doğrudur
- **Senaryo:** Düzenlenmiş işlerde güvenlik modu → **Nasıl kullanılır:** Gizli modda (secure mode) kaydı tutmayın, pano ve sunucuyu kullanmayın; BT yöneticisi bunu yapılandırma profili (MDM) ile kilitleyebilir
- **Senaryo:** Doğruluk ayarı → **Nasıl kullanılır:** Bluetooth kulaklık kullanmayın; Mac'in kendi mikrofonu ya da DJI Mic / USB kondansatör mikrofon seçin, sessiz oda ve kişisel sözlük ile isimleri düzeltin
- **Senaryo:** Kurulum güvenliği → **Nasıl kullanılır:** İndirdiğiniz zip'i `gh attestation verify Psyflow-X.Y.Z.zip -R sai-vmax/Psyflow` ile doğrulayın; ilk açılışta yalnızca Sistem Ayarları'ndan "Open Anyway"e tıklayın, Gatekeeper'ı (macOS güvenlik kapısı) karantina bayrağıyla baypas etmeyin
- **Senaryo:** Temizleme düzeyi seçimi → **Nasıl kullanılır:** Hukuki/mali metinde temizlemeyi "None/Light"ta tutun; sayısal güvenlik denetimi yapay zekâ yeniden yazımını reddeder ama nihai metni her zaman gözden geçirin

## Alternatifler
- **Wispr Flow** — Windows/iPhone/Android ve ekip planları da gerekiyorsa; bulut tabanlı, Pro ~15 $/ay ve ücretsiz kotası sınırlı
- **Superwhisper** — Mac'te bulut modelleri ve BYOK (kendi API anahtarı) seçenekleri istiyorsan; Pro özellikleri kilitli ve bulutlu modda ses cihazı terk eder
- **Handy** — en yalın ücretsiz/açık (MIT) cihaz üstü dikte yeterliyse; Psyflow'un uygulama modları, sözlü düzeltme ve istatistikleri yok
- **OpenAI Whisper / ElevenLabs Scribe** — canlı dikte yerine ses/dosya transkripsiyonu ve çok dil desteği gerekiyorsa; bulut maliyeti ve gizlilik ödünleşimi var

## Karar özeti
- ✅ **Kullan:** Mac'te (M1+, macOS 14+) ücretsiz, cihaz üstü ve bulutsuz dikte istiyorsan; hassas metinleri asla buluta göndermeyeceksen ve kısa süreli Open Anyway adımını kabul ediyorsan.
- ❌ **Kullanma:** Windows/Linux/Intel Mac/iPhone'da da dikte gerekiyorsa; 14 dilden fazlası şartsa; sertifikalı (HIPAA/SOC 2) bir satıcıya ihtiyaç duyuyorsan; ya da GPL-3.0'ın kapalı ürüne gömme sınırına takılıyorsan.
