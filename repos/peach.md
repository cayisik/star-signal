# peach — yerel disk ve bulut sürücülerindeki video kütüphanesini tarayıp kodlardan metadata çeken self-hosted medya yöneticisi

**Repo:** https://github.com/peach-mitao/peach · **Dil:** Python · **Lisans:** AGPL-3.0

## Ne işe yarar?
Peach, kişisel video arşivini (yerel diskler, SMB paylaşımları, bağlı bulut sürücüleri ve PikPak) tek bir kütüphanede toplayan, local-first bir medya yöneticisi ve oynatıcıdır. Dosya adlarındaki video kodlarını tanır, NFO dosyalarını okur, birden çok kaynaktan başlık, oyuncu, stüdyo ve kapak bilgisi çeker; kullanıcının elle düzelttiği alanların üzerine yazmaz. Windows/macOS masaüstü uygulaması veya Docker (NAS/VPS) olarak çalışır; arayüz FastAPI + React, veri deposu yerel SQLite'tir (ledger.db). Proje açıkça 18+ yetişkin video kütüphanelerine (JAV kodları, performer/stüdyo etiketleri) yöneliktir; README'de yaş sınırı rozeti vardır.

## Kullanım alanları
- Kod (番号) ile tanınan yetişkin video arşivini otomatik kapak/başlık/oyuncu bilgisiyle kataloglamak
- Windows/macOS'ta masaüstü uygulaması ya da NAS'ta Docker Compose ile tarayıcıdan izlenen kişisel medya sunucusu kurmak
- SMB, CloudDrive2 bağlı bulut diskleri ve PikPak kütüphanelerini tek arayüzde birleştirmek; klasöre göre arama, taşıma, yeniden adlandırma yapmak
- 115, PikPak veya qBittorrent'e kod/magnet gönderip inen dosyaları kütüphaneye düzenli biçimde almak
- Oyuncu/stüdyo takibi, istek listesi (want list), istatistikler ve izleme geçmişi tutmak
- Kendi Claude/OpenAI/DeepSeek/OpenCode hesabını bağlayıp doğal dille kütüphanede arama, çeviri ve etiket önerisi almak

## Avantajlar
- Yerel-first ve ücretsiz: metadata, kapak ve izleme geçmişi cihazda/SQLite'ta kalır; tarama salt-okunur, dosyaları kendiliğinden değiştirmez
- Kapsam geniş: kod tanıma + NFO okuma + çoklu kaynak, oynatıcı (altyazı, hız, PiP, zaman çizelgesi önizleme), yinelenen/sürüm/parça yönetimi, toplu etiketleme
- Kurulum seçenekleri çeşitli: Windows x64 kurulum/portable, macOS ARM64 ve Intel DMG, çok mimarili Docker imajı (`longmeidao/peach`, `ghcr.io/peach-mitao/peach`, port 8900), canlı demo ve ayrıntılı dokümantasyon
- Çok hızlı gelişim: 4 ayda 16 binden fazla yıldız, 8 binden fazla commit, 37 sürüm; düzenli CHANGELOG, CI, Weblate ile çeviri, 40 katkıcı
- AI asistanı kullanıcının kendi API hesabıyla çalışır; sağlayıcı seçimi ve uyumlu uç nokta desteği var
- Şeffaf ağ davranışı: teşhis/veri paylaşımı, kaynaklar ve güvenlik politikası ayrı belgelerde

## Dezavantajlar
- Kararlı sürüm yok: 37 sürümün tamamı "prerelease" işaretli; v0.49 → v0.65 arası iki ayda 37 sürüm çıkmış, sürümler arası hızlı değişim ve gerileme riski yüksek
- Açık hata yükü: 145 açık kayıt (101 issue + 44 PR); öne çıkanlar görev kuyruğunun takılı kalması, yükseltme sonrası `ImportError`, saat dilimi filtresi kayması, büyük kütüphanede 15 saniyelik önbellek soğuması ve SMB eşlenmiş sürücüde 20 saniye sabit tarama zaman aşımı
- Masaüstü paketleri imzasız (Windows) ve Apple noterlemesinden geçmemiş (macOS); indirilen binary'ye güvenmek gerekir, kaynaktan kurulum Git + uv + Python 3.14+ ister
- Tek kullanıcılı: çoklu hesap yok; internete açmak için önce erişim parolası ve ters vekil/VPN şart
- AGPL-3.0: değiştirilmiş sürümü ağ servisi olarak sunulursa kaynak kodu paylaşma yükümlülüğü doğar
- İçerik odağı 18+ yetişkin arşivlerine özel; çeviri/arayüz metinlerinin bir kısmı hâlâ Çince, İngilizce README yapay zekâ taslağı; metadata kaynakları dış sitelere bağlı (bölgesel engeller, FlareSolverr ihtiyacı)
- AI asistanı açılırsa kütüphaneyle ilgili sorgular harici sağlayıcıya gider; hassas arşivlerde bilinçli kullanılmalı

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **16.151** · Fork: **1.867** · Açık issue/PR: **146** · Son commit: **2026-12-06** · Son sürüm: **v0.65.0** (2026-12-06) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son push 2026-12-21 ve son commit 2026-12-06, en güncel sürüm v0.65.0 aynı gün ön sürüm (prerelease) olarak çıktı; tüm sürümler ön sürüm olduğundan /releases/latest 404 dönüyor ve kararlı sürüm bulunmuyor.

## Best practices
- **NAS kurulumu:** Repodaki `compose.yaml`'ı kopyala, `/data` için kalıcı volume tanımla, `/media`'yı salt-okunur bağla, `PEACH_BIND`'ı LAN IP'ye al ve ilk kurulumda erişim parolası koy; yedek için `ledger.db` ve veri hacmini düzenli kopyala.
- **Önce pilot arşiv:** Küçük bir klasörle (ör. 50-100 dosya) tara, "only local metadata" seçeneğiyle internetten çekmeyi kapatıp sonucu kontrol et; memnun kalınca tüm kökleri ekle. Yükseltmeden önce veri hacminin yedeğini al.
- **Büyük/SMB kütüphaneler:** Yükseltme ve tarama görevlerini yoğun saatler dışında çalıştır; yeni dosyalar için tek tek tarama yerine görev merkezini izle, 20 saniye zaman aşımına takılan eşlenmiş sürücülerde yerel disk yolunu veya SMB yolunu ayrı kök olarak kullan.
- **Sürüm sabitleme:** Üretimde `latest` yerine belirli etiketi (`longmeidao/peach:0.65.0` gibi) kullan; sürüm notlarını (CHANGELOG) okuyup iki-üç sürümde bir atla, hata bildirirken `/healthz` ve tanılama çıktısını ekle.
- **Güvenlik ve gizlilik:** Arayüzü internete doğrudan açma; VPN/SSH tüneli veya kimlik doğrulamalı ters vekil kullan. AI asistanını ve bulut indirmeyi yalnızca gerekirse aç, ekran görüntülerinde demo verisi kullan.

## Alternatifler
- **Stash** — daha olgun, çok kullanıcılı ve genel amaçlı (sadece JAV değil) self-hosted medya kütüphanesi; GraphQL API ve eklenti ekosistemi istiyorsan
- **Jellyfin / Plex / Emby** — kod tanıma ve kapak çekme değil, film/dizi izleme deneyimi ve istemci uygulamaları öncelikse
- **Javinizer / MDCx / MetaTube / OpenAver** — sadece dosya adından metadata/kapak üreten araçlar yeterliyse (kütüphane ve oynatıcı istemiyorsan)
- **Whisparr** — yetişkin içerik için *arr tarzı otomatik indirme/takip otomasyonu istiyorsan (kütüphane yönetimi değil)
- **CloudDrive2 + dosya yöneticisi** — bulut disklerini sadece bağlayıp basit klasör gezintisi yeterliyse

## Karar özeti
- ✅ **Kullan:** Yetişkin video arşivini kodlardan otomatik kataloglamak istiyorsan; NAS/Docker veya masaüstünde yerel-first, ücretsiz, AGPL lisanslı ve aktif geliştirilen bir çözüm arıyorsan; sık sürüm ve imzasız paket riskini yedek alarak göze alabiliyorsan.
- ❌ **Kullanma:** Kararlı sürüm, düşük hata yükü ve uzun vadeli API/veri şeması garantisi şartsa; çok kullanıcılı, dışarıya açık bir medya sunucusu gerekiyorsa; 18+ içerik odaklı olmayan genel bir film/dizi kütüphanesi istiyorsan (Stash veya Jellyfin daha uygun).
