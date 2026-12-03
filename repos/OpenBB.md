# OpenBB — "bir kez bağlan, her yerde tüket" veri entegrasyon katmanı (Python, Excel, Workspace, MCP, REST)

**Repo:** https://github.com/openbq-org/OpenBB · **Dil:** Python · **Lisans:** Özel (NOASSERTION, OSI onaylı değil)

> ⚠️ **Adres notu:** Kanonik adres `OpenBB-finance/OpenBB` idi. Bugün bu URL **`openbq-org/OpenBB`** adresine yönleniyor; `openbq-org` 11 Eylül 2026'da açılmış, eski org `OpenBB-finance` (2021) hâlâ ayrı duruyor. Bu bir **repo sahiplik transferi** işareti: 75K yıldız transferle taşınmıştır. Kullanmadan önce `openbb.co` ve PyPI `openbb` paketi üzerinden doğrula, README'deki linklerin eski org'a gittiğini not et.

## Ne işe yarar?
OpenBB, kamuya açık (public) veriyi tek bir Python arayüzünde toplayan bir Açık Veri Platformu (ODP). `pip install openbb` sonrası `obb.equity.price.historical("AAPL")` gibi komutlarla hisse, kripto, türev, sabit getiri, ekonomi ve makine öğrenmesi verilerine erişiyorsun. Aynı veriyi Python ortamına, OpenBB Workspace'e, Excel'e, MCP sunucularına ve REST API'lere tek seferde sunuyor; "connect once, consume everywhere" mimarisi bunu ifade ediyor.

## Kullanım alanları
- Araştırma/quant iş akışlarında tek API'den çok kaynaklı finansal veri çekmek.
- Kendi verini (proprietary/licensed) ODP'ye bağlayıp standart arayüzle tüketmek.
- Workspace (pro.openbb.co) üzerinden analistlere görselleştirme ve AI ajanları sunmak.
- Excel eklentisiyle veriyi tabloya çekmek; modelleme tarafında Python'a geçmeden çalışmak.
- MCP sunucusuyla kendi AI ajanına finansal veri araçları vermek.
- REST API ile başka uygulamalara veri servis etmek.
- Eğitim/atölye: çok kaynaklı veri entegrasyonunu tek arayüzde göstermek.

## Avantajlar
- **Veri harmanlama gücü:** onlarca sağlayıcıyı tek şemada birleştiriyor; sağlayıcı değiştirmek kodu değiştirmeyi gerektirmiyor.
- **Çok yüzeyli mimari:** Python, Excel, Workspace, MCP ve REST aynı veriyi paylaşıyor; ekipte farklı araç kullananlar aynı kaynaktan besleniyor.
- **Olgun ekosistem:** 2020'den beri, 100+ katkıcı, sürüm disiplini (openbb-v5.0.0 ve ODP v2.0.0, 30 Eylül 2026), aktif issue trafiği.
- **Açık çekirdek + ticari UI:** ODP açık kaynak, Workspace ticari; kurumsal destek ile topluluk sürümü arasında seçim yapılabiliyor.
- **MCP desteği:** kendi ajanlarına veri erişimi vermek için hazır köprü.
- **Belgelenmiş:** docs.openbb.co üzerinde Python ve Workspace referansları ayrıntılı.

## Dezavantajlar
- **Lisans belirsiz (NOASSERTION):** OSI onaylı bir lisans değil, modele özel şartlar var. Ticari/kapalı üründe kullanmadan önce lisans metnini hukuka okutmak gerekir — "MIT gibi" varsaymak riskli.
- **Sahiplik/organizasyon değişikliği:** repo `openbq-org` altına taşınmış, eski `OpenBB-finance/OpenBB` adresi yönleniyor. README'deki görsel ve linklerin çoğu hâlâ eski org'a işaret ediyor; bu tutarsızlık tedarik zinciri açısından dikkat gerektirir (kurulumda resmî siteyi ve PyPI'yı doğrula).
- **Ücretsiz veri ≠ kaliteli veri:** varsayılan sağlayıcılar anahtar/kota ister veya gecikmeli verir; kurumsal seviye veri (PIT, düzeltilmiş fiyat, kurumsal aksiyonlar) çoğunlukla ücretli eklentilerde.
- **Ağır bağımlılık yığını:** 2.4 GB'lık repo ve çok sayıda alt paket (`openbb-core`, sağlayıcı eklentileri); sürüm çakışmaları ve kurulum süresi can sıkıcı olabilir.
- **Kırıcı sürümler:** v5/ODP v2 geçişi ve "Python 3.10 desteğinin düşürülmesi" gibi değişiklikler eski kodu bozabilir.
- **Öğrenme eğrisi:** `obb` namespace'i geniş; hangi sağlayıcının hangi alanı doldurduğunu anlamak zaman alır.
- **Workspace ticari:** görsel arayüz ve kurumsal özellikler ücretli; açık kaynak kısmı veri katmanıyla sınırlı.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **76.009** · Fork: **7.947** · Açık issue/PR: **115** · Son push: 2026-11-29 · Son sürüm: **ODP** (2026-09-30)
- Son commit: **1 Kasım 2026** (`53d4dcc`) · Yıldız: **75.009** · Fork: 7.832 · Açık issue: **102** · Son sürüm: **openbb-v5.0.0 / Open-Data-Platform-v2.0.0 (30 Eylül 2026)**
- Oluşturulma: 20 Aralık 2020 · 100+ katkıcı · ~2.4 GB repo · Varsayılan dal: `develop`
- Değerlendirme: **aktif** — düzenli sürüm ve katkı trafiği; lisans ve org değişikliği ayrıca doğrulanmalı

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `pip install openbb` ile resmî PyPI paketini kur; GitHub URL'sini doğrudan klonlayıp kurmak yerine paket yolunu tercih et. Lisans metnini (`LICENSE`) kullanım amacına göre oku.
- **Senaryo:** Sağlayıcı seçimi → **Nasıl kullanılır:** `docs.openbb.co/python/reference` üzerinden ihtiyacın olan alanın hangi sağlayıcıda olduğunu kontrol et; ücretsiz sağlayıcıyla prototip, ücretliyle üretim yap.
- **Senaryo:** Kendi verini eklemek → **Nasıl kullanılır:** ODP'nin sağlayıcı eklenti yapısını kullan, davranışı `examples/` altındaki örneklerle karşılaştır; şema dönüşümünü ayrı test et.
- **Senaryo:** Ajan entegrasyonu → **Nasıl kullanılır:** MCP sunucusunu yalnızca gerekli veri uçlarıyla aç; canlı veri yerine önbellekli/read-only kullanım tercih et.
- **Senaryo:** Sürüm yükseltme → **Nasıl kullanılır:** `develop` yerine sürümlü paket kullan, yükseltmeden önce kendi test setini çalıştır (v5 ve Python 3.10 düşürülmesi bunu zorunlu kılıyor).

## Alternatifler
- **yfinance / pandas-datareader** — sadece ücretsiz fiyat verisi yeterliyse daha hafif.
- **Financial Modeling Prep / Polygon / Databento** — doğrudan sağlayıcı API'si; ODP katmanı olmadan daha az soyutlama, daha çok kontrol.
- **Microsoft Qlib** — nicel araştırma ve backtest; veri katmanı değil araştırma çerçevesi.
- **Vibe-Trading / TradingAgents** — veri + ajan + backtest birlikte; LLM maliyetini göze alıyorsan.
- **Bloomberg / Refinitiv** — kurumsal, ücretli ve lisanslı veri; PIT ve düzeltme garantisi istiyorsan.
- **pandas-datareader + kendi cache'in** — küçük ekipler için en düşük sürtünmeli yol.

## Karar özeti
- ✅ **Kullan:** Çok kaynaklı finansal veriyi tek arayüzde toplamak, Python/Excel/Workspace/MCP arasında paylaşmak ve açık kaynak çekirdek üzerine kendi verini eklemek istiyorsan.
- ❌ **Kullanma:** Lisans şartları netleşmeden ticari kapalı üründe kullanacaksan; 2.4 GB'lık bağımlılık yığınını istemiyorsan; kurumsal düzeyde PIT/düzeltilmiş veri garantisi arıyorsan (bu ücretli katmanda).
