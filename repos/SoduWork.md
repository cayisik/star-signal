# SoduWork — birden çok ajan harness'ını tek kendi kendine barındırılan (self-hosted) ekip çalışma alanında toplayan, "talep → ajan → bağımsız AI incelemesi → insan onayı" akışlı platform

**Repo:** https://github.com/mdiri-ai/SoduWork · **Dil:** JavaScript · **Lisans:** MITNC-1.0 (MIT + NO CLAUDE; SPDX'te NOASSERTION)

## Ne işe yarar?
SoduWork, kodlama ajanı harness'larını (Pi, OpenCode, DeepSeek Harness, Qwen Code, Kimi Code, Codex Harness, Codex) değiştirmek yerine onları bir ekip çalışma alanının içinde çalıştırır. Ortak bir "issue havuzu"nda talep açılır, AI kabul kriterlerini yazar, iş bir ajana veya iş arkadaşına atanır; başka bir harness/model işi kriterlere göre bağımsız inceler ve son onayı isteyen kişi verir. İşe yarayan bir yöntem sohbetten plugin'e dönüştürülür, sürümlenir, ekibe onayla dağıtılır. Kurulum: kaynaktan `sh start.sh --desktop` (Python 3.12 + Node 22) ya da Docker ile Hub + yönetim konsolu + PostgreSQL.

## Kullanım alanları
- Küçük ekip / ajans: müşteri talebini kabul kriteriyle açıp ajanın çıktısını ikinci bir modelle denetletmek, sonra insan onayı almak
- Tek geliştirici: "yaptır → kontrol et → onayla" döngüsünü kendi başına kurmak; takım özellikleri kullanılmadan SQLite ile yerelde çalışır
- Farklı modelleri maliyet/işe göre karıştırmak: rutin adımlar ucuz veya yerel modele, kritik adımlar güçlü modele; sohbet ortasında harness değiştirmek
- Ekip bilgisini kurumsallaştırmak: bir kez doğru çalışan akışı plugin/app olarak yayınlamak, inceleme, sürüm ve erişim izniyle yönetmek
- Yönetişim ve denetim isteyen kurumlar: rol, kullanım/maliyet, audit log, plugin izinlerini geri alma; özel ağda kendi sunucusunda barındırma
- Uzun işleri kendi bulut runner'ına devretmek (çalışma dosyaları ve bağlam taşınır, süreçler taşınmaz)

## Avantajlar
- Harness'tan bağımsız katman: 7 harness tek adaptör arayüzüyle bağlanır; ACP konuşan araçlar katalog kaydıyla eklenebilir, geçmiş ve çalışma klasörü korunarak harness değiştirilir
- "Bitti" tanımı net: her talepte kabul kriteri, ayrı modelle AI incelemesi ve insan onayı; kimin ne yaptığı, hangi plugin'in çalıştığı kayıtta
- Self-hosted ve şeffaf veri akışı: veri kendi Hub'ında; model anahtarları harness config'ine düz metin yazılmaz, kısa ömürlü kimlik bilgisi verilir
- Plugin ekonomisi: sohbetten plugin üretme, sürümlerin değişmez (immutable) olması, ekip kataloğunda inceleme + izinle yayınlama
- Görsel workflow yerine "gerçek işi bitir, plugin'e kaydet" yaklaşımı: kod tabanı ve dosyalar üzerinde doğrudan çalışır
- Hazır dağıtım: Windows/macOS/Linux masaüstü paketleri, Docker compose, canlı demo ve İngilizce/Çince dokümantasyon

## Dezavantajlar
- **Lisans ciddi kısıt:** 2026-12-21'de MIT'ten MITNC-1.0'a geçildi; Anthropic, Claude, Claude Code ve bunların otomatik sistemleri kapsam dışı, haklar saklı. OSI onaylı açık kaynak değil (source-available); alt lisanslara ve türev çalışmalara aynı maddeyi taşıma zorunluluğu var. Claude/Claude Code kullanan ekip için hukuken kullanılamaz; eski MIT sürümleri korunuyor ama güncel sürümler bu lisansla gelir
- Çok genç ve "public beta": 2026-10-29'da açıldı, ~7,5 haftada 10.435 yıldız (izleyicilerde ~285 yıldız/gün). Bu bir olgunluk değil, hype göstergesi; üretim öncesi değerlendirme uyarısı README'de de var
- PR kuyruğu şişkin: 79 açık PR'a karşı 15 açık issue var; dış katkıların incelemeye alınma hızı düşük, issue'ların çoğu Çince
- Ağır yığın: Electron masaüstü istemci + Python/FastAPI Hub + Node; kurulum paketleri 220–400 MB, Hub imajı ~828 MB; ekip modu PostgreSQL ister
- İlk kurulum sürtünmesi: anahtar eklemek yetmiyor, ayrıca "Add model" ile sohbet modeli tanımlamak gerekiyor; Codex kendi hesabını ister; ilk bağımlılık indirmesi zaman aşımında tekrar deneme yok (issue #1466), macOS varsayılan veri yolu hatası yaşandı (#20, düzeltildi)
- Güvenlik ve gizlilik sınırları: runner'lar genel amaçlı sandbox değil; bulut devri çalışan süreçleri taşımaz ve kendi sunucunu ister; istemci varsayılan olarak `service.soduwork.ai` Hub'ına bağlanır, kurulu istemcide güncelleme/hesap trafiğini kapatma ayarı yok — kendi Hub'ınızı seçmek gerekir
- Bağımsız değerlendirme yok denecek kadar az: topluluk yorumları ağırlıkla lansman/derleme sitelerinden; tarafsız kullanıcı deneyimi veya benchmark bulunmuyor

## Repo sağlığı
- **Canlı (2026-12-22):** Yıldız: **10.435** · Fork: **1.054** · Açık issue/PR: **93** · Son commit: **2026-12-22** · Son sürüm: **v1.14.2** (2026-12-10) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme: **aktif** — Son commit ve push bugün (2026-12-22), son sürüm v1.14.2 12 gün önce (2026-12-10); 10.435 yıldız ve 93 açık issue/PR ile tempolu geliştirme sürüyor.
## Best practices
- **İlk deneme (tek kişi, hassas olmayan repo):** Kaynaktan `sh start.sh --desktop` → admin şifresi belirle → Model catalog'da sağlayıcı ekle, ardından aynı sağlayıcıda **Add model** ile sohbet modelini tanımla → küçük bir görevle Pi'de dene. Kendi Hub adresini seç ki trafik barındırılan servise gitmesin.
- **Ekip kurulumu:** `python3 ops/self-host/deploy.py up` + `credentials` → Hub'ın önüne HTTPS ters vekil koy → runner'ları yalnızca güvendiğin Hub'a bağla. Runner'ları sandbox sanma; ayrı kullanıcı/makinede çalıştır.
- **İki modelli inceleme akışı:** Plugin workflow'unda `draft` düğümünü Pi + ucuz modelle, `check` düğümünü `ai_review` tipiyle OpenCode/Qwen + farklı modelle kur; kanıtsız iddiada işi bloklat. İnsan onayını son adımda tut.
- **Plugin yayını:** Doğru çalışan sohbeti Plugin Developer ile plugin'e çevir → yerelde dene → ekip kataloğuna incelemeye gönder → sürüm sabitle, izni takım/kişi bazında ver, gerekirse geri al.
- **Lisans ön kontrolü:** Kurumda Claude/Claude Code varsa güncel sürümü kullanma; MIT şartı varsa 2026-12-21 öncesi etiketli sürüme (v1.14.2) sabitlenip hukukla doğrula. MITNC'nin akış-aşağı (flow-down) maddesi türev ve yeniden dağıtımı da bağlar.

## Alternatifler
- **Pi / OpenCode / Codex (tek başına)** — tek geliştiriciysen ve talep havuzu, inceleme, audit gibi yönetişim katmanına ihtiyacın yoksa
- **n8n / Dify / Flowise** — görsel düğümlerle low-code ajan/otomasyon kurmak istiyorsan
- **LangGraph / CrewAI** — çoklu ajan orkestrasyonunu kendi kodunun içine gömmek istiyorsan
- **Temporal / Windmill** — dayanıklı, uzun süreli iş akışı motoru öncelikliyse
- **Plane / Linear / GitHub Issues** — sadece talep–onay–iz kaydı yeterliyse, ajan katmanını ayrı tutacaksan
- **OpenHands / Claude Code** — tek ajanlı otonom kodlama yeterliyse (Claude Code tercih edilecekse SoduWork lisansı zaten uygun değil)

## Karar özeti
- ✅ **Kullan:** Küçük bir ekip veya ajanssan, birden çok harness/modeli tek çatıda kullanıp "kabul kriteri → bağımsız AI incelemesi → insan onayı" düzenini ve plugin tabanlı bilgi paylaşımını istiyorsan; self-hosted, denetlenebilir bir katman arıyorsan ve Anthropic/Claude dışı bir model yığınıyla çalışıyorsan.
- ❌ **Kullanma:** Organizasyonunda Claude/Claude Code kullanılıyorsa veya OSI onaylı açık kaynak lisansı şartsa; üretim kararlılığı ve düşük PR kuyruğu gibi olgunluk sinyalleri arıyorsan; hafif, tek komutla kurulan bir araç istiyorsan; yalnızca tek ajanla tek repoda çalışıp bu yönetişim katmanına ihtiyaç duymuyorsan.
