# watermarks-remover — Sahip olduğunuz içerikten çok satıcılı AI köken izlerini (görünmez Unicode, istatistiksel metin filigranları, C2PA/EXIF meta verisi) temizlemeye amaçlayan gizlilik-odaklı ajan skill'i ve yerel Python servisi

**Repo:** https://github.com/guillaumemeyer/watermarks-remover · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Kendi içeriğinizde AI üretimi olduğunu ele veren izleri kaldırmak için tasarlanmış bir araç: agent skill'i (Claude Code, Codex, Cursor, Grok, Cowork gibi hostlarda çalışan ince istemci) yerel bir Python servisini HTTP üzerinden sürer. Katman A görünmez Unicode, egzotik boşluklar, bidi ve tag karakterlerini deterministik script'lerle temizler; Katman B istatistiksel (token-örnekleme) metin filigranlarını ajan yeniden yazımıyla ele alır; dosyalar tarafında PNG'den PDF'e, DOCX'ten MP4'e birçok formatta C2PA / EXIF / XMP / belge özelliklerini siler. Hedef satıcılar arasında Claude, Gemini/SynthID-Text, Mistral, OpenAI köken yüzeyleri ve açık-model yeşil-liste işaretleri anılır.

## Kullanım alanları
- Kodlama ajanının yazdığı dosyaları commit/publish öncesi AI izlerinden arındırmak (hook `check`/`clean` veya pre-commit kapısı, CI'da SARIF çıktısı)
- Kendi metinlerinizden (taslak, dokümantasyon, web kopyası) görünmez Unicode ve istatistiksel izleri temizleme
- Kendi görsel/belge dosyalarınızdan C2PA ve EXIF/XMP meta verisini sıyırarak paylaşmadan önce gizlilik temizliği (`/inspect` ile önce denetim)
- Claude Code plugin marketplace veya `install_skill.py` ile kişisel/proje skill kurulumu (Codex, Cursor, Cowork dahil)
- Servissiz sadece-metn sürümü: paketteki `clean-user-facing-text` skill'ini bulut/Cowork oturumunda kullanma

## Avantajlar
- Yerel-first ve bağımlılıksız taban: servis Python 3.10+ standart kütüphanesiyle çalışır, Docker gerekmez; veri makineden çıkmaz
- Deterministik taraf (Katman A + hook/pre-commit) model işbirliğine bağlı değil; `check` varsayılan moduyla önce raporlar, sessizce değiştirmez
- Çok satıcılı ve çok formatlı kapsam: metin izlerinden dosya köken işaretlerine kadar tek yüzeyden denetim (`/inspect`) ve temizleme (`/clean`)
- Geniş host desteği: Claude Code (kişisel/proje/plugin), Codex, Cursor, Grok, Cowork/claude.ai bundle'ı; kurulum yedeklemeli ve doğrulamalı
- MIT lisanslı, CI rozeti ve yayımlanmış sürümlerle açık bakım

## Dezavantajlar
- Tam skill ince istemcidir: servisin çalışıyor olması gerekir (`make serve`, varsayılan `http://127.0.0.1:8765`); bulut/Cowork oturumunda erişilebilir URL + API anahtarı gerekir, sıfır-kurulum değildir
- İstatistiksel filigranlar (Katman B) ancak ajan yeniden yazımına dayanır ve "en iyi çaba"dır: %100 kaldırma garantisi yok, yeniden yazım anlamı ve üslubu bozabilir
- Hook yalnızca ajanın yazdığı dosyaları ve pre-commit'i kapsar; sohbet mesajını okunmadan önce yeniden yazamaz — nihai yanıt metni skill çağrısına kalır
- Köken işaretlerini (C2PA vb.) silmek bazı platform/kurum kurallarında beyan zorunluluğuyla çelişebilir; yalnızca kendi içeriğinizde ve sorumlulukla kullanılmalı
- Çok yeni repo (Ağustos 2026'da açıldı) ve yıldız sayısı (~4 ayda ~31K) tek başına kalite kanıtı değildir; son sürüm Eylül'de kalmışken commit'ler Aralık'ta sürüyor — yayımlanmamış değişiklik riski
- İstisna glob'ları (örn. ajan hafıza dosyaları) ayarlama­dan hook geniş yüzeyde çalışır; temizleme sonrası her çıktının elle doğrulanması gerekir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **31.009** · Fork: **3.433** · Açık issue/PR: **47** · Son commit: **2026-12-17** · Son sürüm: **v0.7.0** (2026-09-03) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-17 ve son push 2026-12-21; son sürüm v0.7.0 (2026-09-03) hâlâ Eylül'de, sürüm temposu commit'lerin gerisinde; yıldız 30.967 → 31.009.

## Best practices
- **Senaryo:** Yerel Claude Code projesinde ajan çıktılarını temizlemek → **Nasıl kullanılır:** `make serve` ile servisi başlat, skill'i kur (tercihen plugin marketplace), hook'u önce `check` modunda açıp bulguları gözden geçir; ancak sonra `clean` moduna geç ve hafıza gibi yolları exclude glob'larıyla dışla.
- **Senaryo:** Paylaşacağınız kendi PDF/görselinizin köken izlerini kaldırmak → **Nasıl kullanılır:** Orijinalin yedeğini al, `/inspect` ile izi gör, temiz kopyayı açıp bozulma/render sorununu denetle; paylaşım kurallarının beyan isteyip istemediğini kontrol et.
- **Senaryo:** Servise erişilemeyen bulut/Cowork oturumu → **Nasıl kullanılır:** Tam servisi kurmaya zorlama; metin-only `clean-user-facing-text` bundle'ını yükle ve yalnızca metin kapsamıyla yetin.
- **Senaryo:** İstatistiksel metin filigranı şüphesi → **Nasıl kullanılır:** Ajan yeniden yazımını istemeden önce anlamı koruyacak sınırlamayı belirt, sonra yeniden denetle ve çıktıyı insan gözüyle oku; "tamamen temiz" varsayma.

Bir dosyanın kaynağına ilişkin kayıtlar, arşiv düzeni ve kullanım izinlerinin takibi için önemli olabilir. Kendi çalışmanızın özgün kopyasını ayrı saklayın. Yayına hazırladığınız sürümde hangi değişiklikleri yaptığınızı, hangi uygulamaları kullandığınızı ve dosyanın kim tarafından onaylandığını kaydedin. Görseldeki renk profili, yön bilgisi ve açıklama alanları yayın sisteminde farklı amaçlara hizmet edebilir. Belgeyi hem kullandığınız düzenleyicide hem hedef görüntüleyicide açarak görünümünü karşılaştırın. Bir dosyanın içinden belirli bir işaretin okunamaması o çalışmanın nasıl üretildiğini kanıtlamaz. Kaynak beyanını ve gerekli atıfları yayın metninde ayrıca koruyun. Ekip teslimlerinde özgün dosyaya erişim yolunu da belirtin.

## Karar özeti
- ✅ **Kullan:** Kendi içeriğinizden AI köken izlerini gizlilik amaçlı, yerel ve denetlenebilir biçimde temizlemek istiyorsanız; ajanın yazdığı dosyaları hook/pre-commit ile kapıya bağlayacaksanız; Claude Code/Codex/Cursor iş akışına skill olarak ekleyecekseniz.
- ❌ **Kullanma:** İstatistiksel filigranlarda garanti arıyorsanız, servissiz tek-tık çözümü şartsa, köken beyanının zorunlu olduğu içeriklerde iz silmek istiyorsanız veya başkasının içeriğindeki işaretleri kaldırmayı düşünüyorsanız.
