# openGym — kendi sunucunda çalışan, mobil uygulamalı açık kaynak antrenman ve vücut ağırlığı takipçisi

**Repo:** https://github.com/DuarteSantos8/openGym · **Dil:** JavaScript · **Lisans:** AGPL-3.0

## Ne işe yarar?
Spor salonu antrenmanlarını planlamak, setleri kaydetmek ve ilerlemeyi (1RM, kas haritası, vücut ağırlığı) takip etmek için tasarlanmış kapsamlı bir uygulama. Tek `docker compose up` ile kendi sunucunda (veya yalnız telefonunda) çalışır; veriler `./data` altında senin klasöründe JSON olarak durur, abonelik/hesap/telemetri yoktur. 5.600+ hareket kütüphanesi, pas anahtarı (passkey) girişi, cihazlar arası alan bazlı birleştiren senkronizasyon ve iPhone/Android/Apple Watch uygulamaları içerir.

## Kullanım alanları
- Kişisel antrenman günlüğü: haftalık rutin, rotasyon, superset, drop set, ısınma seti, RIR/RPE kolonu, dinlenme sayacı.
- İlerleme analizi: tahmini 1RM eğrileri, yıllık aktivite ısı haritası, kas bazlı hacim ve toparlanma haritası, vücut ağırlığı hedef çizgisi.
- Veri taşıma: FitNotes, Strong, Hevy (CSV veya API anahtarı), Anneal ve Apple Health içe/dışa aktarım.
- Ev sunucusu / NAS / Kubernetes üzerinde aile veya arkadaşlarla çok profilli kullanım (davetiye, admin paneli, oturum kaydı).
- İsteğe bağlı AI koç (kendi Anthropic/OpenAI/Gemini/Ollama anahtarınla) ve Claude Desktop için MCP sunucusu ile antrenman geçmişi sorgulama.
- Apple Health / Health Connect, webhook (Home Assistant, n8n, ntfy) ve Apple Watch ile set işaretleme.

## Avantajlar
- Veri sahipliği: dış hesap, abonelik, reklam ve telemetri yok; yedeklenmesi gereken tek şey `./data` klasörü.
- Olgun özellik seti: ilerleme kuralları (lineer, Greyskull, çift/üçlü progresyon), plaka hesabı, birden fazla salon profili, deload, sakatlık yerine yedek hareket.
- Gerçek çok cihazlı senkronizasyon: alan düzeyinde son yazan kazanır birleştirme, 409 çakışma sonrası yeniden dene; çevrimdışı çalışır.
- Güçlü gizlilik temeli: passkey'ler cihazda kalır (sunucuda yalnız açık anahtar), isteğe bağlı şifre girişi ve davetiye kısıtı.
- Düzenli teslimat: Eylül'den bu yana hemen her ay sürüm; 27 dil; Docker imajları amd64 + arm64 önceden derli.
- Şeffaflık: AI koç ve MCP varsayılan kapalı; README, projenin Claude Code ile geliştirildiğini açıkça yazıp test güvencesini anlatıyor.

## Dezavantajlar
- Lisans kırığı: kod AGPL-3.0 olsa da hareket animasyon/stilleri gymvisual.com'a ait olup bu lisans kapsamı dışında; ticari fork'ta görselleri korumak veya yeniden paketlemek için ayrı lisans gerekir.
- Katkı sözleşmesi (CLA): PR kabulü için telifin kullanılabildiği/ yeniden lisanslanabildiği tek seferlik bir onay imzalanır; bu bazı geliştiriciler için caydırıcı.
- Depolama olarak JSON dosyası: `node:http` tabanlı küçük API ve dosya-tabanlı durum; yüksek eşzamanlı kullanımda veya binlerce kullanıcıda veritabanı beklemeyin.
- Kurulum sürtünmesi: çoğu kişi için Docker + HTTPS alan adı zorunlu (passkey `RP_ID`/`ORIGIN` uyuşmazlığı giriş sorunlarının ana nedeni); LAN'da sertifika/passkey uğraşı gerektirir.
- Issue kuyruğu kalabalık: 256 açık issue (41'i bug etiketli) ve 258 açık PR; topluluğun büyük kısmı yeni olduğu için bazı geri bildirimler sırada bekleyebilir.
- AI desteği yoğun: README'ye göre kod, test ve dokümanın büyük payı Claude Code ile yazılıyor; AI üretimi koda mesafeli yaklaşan bir ekip için inceleme yükü artar.
- Tek bakımcı riski: sürümler ve mimari kararlar tek geliştiricinin inisiyatifinde; proje hızla büyüdüğü için uzun vadeli sürdürülebilirlik henüz kanıtlanmadı.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **27.256** · Fork: **3.751** · Açık issue/PR: **534** · Son commit: **2026-12-13** · Son sürüm: **v1.4.7** (2026-12-13) · Son push: 2026-12-20 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son push 2026-12-20, son commit ve son sürüm 2026-12-13 (v1.4.7, 2026-12-13); sürüm temposu sürüyor ancak 534 açık issue/PR operasyonel yük oluşturuyor.

## Best practices
- **Sunucu kurulumu:** Repoyu klonla, `.env.example`'dan `.env` üret, HTTPS'li alan adını `RP_ID` ve `ORIGIN`'e yaz, `docker compose up -d` çalıştır, ilk profilden önce `INVITE_ONLY=1` ve `FIRST_USER_ADMIN=1` ayarla.
- **Yedek disiplini:** `./data` klasörünü (db.json, state-*.json, secret, vapid.json) günlük yedekle; yükseltmeden önce klasörün kopyasını al.
- **Mevcut veriyi taşımak:** Hevy/Strong kullanıcısıysan önce CSV dışa aktarımı içe al; antrenmanları kendi rutinine map etmek için 1-2 haftalık trial olarak telefon uygulamasını (sunucusuz) dene.
- **AI koç isteğe bağlı:** Varsayılan kurulumda hiçbir AI servisi çağrılmaz. Kullanmayacaksan `COACH_DISABLED=1` bırak; kullanacaksan `docs/AI_COACH.md`'deki adımlarla yalnız kendi sağlayıcı anahtarını gir. MCP sunucusu Docker imajına dahil değil, ayrıca kurulur.
- **Gizlilik ayarı:** `AUDIT_IP=off` (varsayılan) ve `ALLOW_GUEST=0` bırak; dışa açık olmayan HTTPS ile kullan; `INTEGRATIONS_ALLOW_LAN` yalnız Home Assistant webhook'u istiyorsan aç.

## Alternatifler
- **Hevy / Strong** — self-host kurulumuyla uğraşmadan olgun mobil uygulama ve geniş entegrasyon istiyorsan (abonelik, veri bulutda).
- **wger** — Django tabanlı, veritabanı destekli, çok kullanıcılı ve daha "klasik sunucu" mimarili açık kaynak takipçi tercih ediyorsan.
- **FitNotes** — sadece Android'de, tamamen çevrimdışı ve çok hafif bir kayıt defteri yeterliyse (openGym'in içe aktarma kaynaklarından biri).

## Karar özeti
- ✅ **Kullan:** Verilerin kendi ev sunucunda kalsın istiyorsan, kapsamlı antrenman kaydı + ilerleme analizi arıyorsan, Docker/HTTPS kurabiliyorsan ve düzenli sürüm veren topluluk destekli bir projeysen.
- ❌ **Kullanma:** Sıfır kurulumla kolay başlamak istiyorsan (play store uygulaması yeterli), ticari bir ürün inşa edip AGPL + gymvisual medya kısıtı istemiyorsan, veritabanı tabanlı yüksek ölçekli altyapı veya düşük issue yükü olan olgun bir proje arıyorsan.
