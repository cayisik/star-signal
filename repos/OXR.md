# OXR — 1,3B parametreli, RSI döngüsüyle eğitilmiş açık kaynak doküman ayrıştırma modeli (Markdown/JSON + layout koordinatları)

**Repo:** https://github.com/SoMarkAI/OXR · **Dil:** Python · **Lisans:** OXR Open Source License (Apache-2.0 tabanlı, ek koşullu — ticari eşik ve rakip API kısıtı)

## Ne işe yarar?
PDF ve doküman görüntülerini ajanların kullanabileceği yapıya çeviriyor: Markdown veya JSON, 13 öğe türü (paragraf, tablo, formül, kod, kimyasal yapı, el yazısı, dikey metin, gazete/A3 sınav sayfası…) ve her öğe için sınırlayıcı kutu koordinatları. 1,3B parametreli model, "Optical Everything Recognition" olarak adlandırılıyor; layout analizi ayrı ve değiştirilebilir bir modül (plug-in), tanıma ve okuma sırası OXR'da kalıyor. Eğitimde kayıt sırasında özyinelemeli kendi kendini iyileştirme (RSI) döngüsü kullanıldığı iddia ediliyor. olmOCR-Bench, OmniDocBench ve DocParsingBench'te #1 olduğunu, 1,3B ile hız rekoru kırdığını söylüyor.

## Kullanım alanları
- RAG/ajan beslemesi için PDF → Markdown/JSON dönüşümü (tablo ve formül dahil).
- Fatura, sözleşme, form, akademik makale ve gazete taraması ayrıştırma.
- Layout koordinatlarıyla belge üzerinde "şu tablo nerede" tipi ajan araçları.
- Tablo ağırlıklı belgelerde yapısal çıkarım (DOCX/Excel'e köprü).
- Kendi layout modelini takmak isteyen kurumlar için özelleştirilebilir hat.
- Ücretsiz API ile hızlı deneme; kendi GPU'nuzda Docker/vLLM ile üretim.

## Avantajlar
- **Küçük model, iddialı sonuç:** 1,3B parametre; üç benchmark'ta birincilik ve hız iddiası, özellikle tablo ayrıştırmada geniş fark.
- **Layout'un plug-in olması:** kendi layout modelinizi takıp tanıma/okuma sırasını OXR'dan alabiliyorsunuz; alan özelinde uyarlama kolay.
- **Zengin çıktı:** 13 öğe türü, koordinatlar, Markdown/JSON; zor belgeler (A3 sınav, gazete, dikey metin, el yazısı) hedefleniyor.
- **Kurulum yolları:** Docker all-in-one ( tek komut), kaynaktan üç servis, vLLM out-of-tree plugin; HF/ModelScope ağırlıkları; ücretsiz online demo/API.
- **Aktif topluluk sinyali:** 3,3 bin yıldız, 236 fork, Discord/WeChat; sorunlara hızlı yanıt izlenimi.
- **Açık ağırlıklar ve BF16:** kendi altyapınızda çalıştırma, veri dışarı çıkmadan işleme.

## Dezavantajlar
- **Lisans "açık kaynak" değil:** Apache-2.0 üzerine ek koşullar var: toplam fon/gelir 2 milyon USD'yi aşarsa ayrı ticari lisans; SoMark'ın barındırılan API'siyle rekabet eden hosted hizmet yasak; çevrimiçi hizmette atıf zorunlu. OSI tanımına uymayan, kullanımı kısıtlı bir lisans — kurumsal/ticari kullanımda hukuk kontrolü şart.
- **Donanım kapısı:** Linux + NVIDIA, CUDA 13 uyumlu sürücü, BF16; başlangıç için tek GPU'da 24 GB, önerilen ≥48 GB. CPU/AMD/Apple Silicon yok; Ascend desteği soruluyor (#29) ama yok.
- **Üç servis mimarisi:** OXR modeli (8080), layout (8081), parsing API (8000); Docker dışında başlatmak zahmetli. vLLM resmî sürümü henüz OXR'ı desteklemiyor; out-of-tree plugin gerekiyor.
- **Olgunluk düşük:** 14 commit, 2 katkıcı, sürüm etiketi yok, son commit 24 Ekim. 19 açık issue; büyük tablolarda süper-doğrusal yavaşlama (#28), formül sonrası işleme hatası (#24), arXiv makalesi henüz yok (#26).
- **Benchmark'lar kendi raporu:** #1 iddiaları bağımsız tekrarlanmadan önce temkinli olunmalı; "RSI ile eğitim" de teknik rapor gelene kadar doğrulanmamış.
- **Dil/ekosistem:** dokümantasyon ağırlıklı Çince/İngilizce; WeChat/Discord merkezli destek; kurumsal SLA yok.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **4.388** · Fork: **306** · Açık issue/PR: **33** · Son push: 2026-11-06 · Son sürüm: yok
- Son commit: **24 Ekim 2026** · Yıldız: **3.353** · Fork: 236 · Açık issue: **19** · Açık PR: 6 · Birleşmiş PR: 3
- Sürüm: **yok** · 14 commit · 2 katkıcı · HF'de OXR-1.0 ağırlıkları · Docker/vLLM kurulumu
- Değerlendirme: **erken araştırma/model yayını** — kod ve ağırlık var, üretim desteği ve sürüm disiplini yok; hızlı denemek için uygun, üretim için riskli.

## Best practices
- **Senaryo:** Hızlı deneme → **Nasıl kullanılır:** Ücretsiz API/demo ile çıktı kalitesini kendi belgelerinizde ölçün; sonra Docker all-in-one ile 24 GB GPU'da düşük eşzamanlılıkta çalıştırın.
- **Senaryo:** Üretim → **Nasıl kullanılır:** ≥48 GB GPU, CUDA 13, vLLM plugin sürümünü pinleyin; üç servisi ayrı izleyin; uzun belgelerde parça boyutu ve `max-num-seqs`i ayarlayın; büyük tablolar için #28'i test edin.
- **Senaryo:** Lisans → **Nasıl kullanılır:** Gelir/fon eşiğini ve "rakip hosted API" yasağını hukuk ekibinizle değerlendirin; çevrimiçi hizmette SoMark atfını UI/dokümana ekleyin; aksi halde ticari lisans isteyin.
- **Senaryo:** Kendi layout modeliniz → **Nasıl kullanılır:** `layout_analysis` modülünü değiştirin; koordinat/okuma sırası sözleşmesini koruyun; çıktıyı OXR'ın JSON şemasıyla doğrulayın.
- **Senaryo:** Veri gizliliği → **Nasıl kullanılır:** Yerel/Docker kurulumda belgeler cihazdan çıkmaz; ücretsiz API'ye hassas belge göndermeyin.

## Alternatifler
- **olmOCR / olmOCR-2** — açık, güçlü PDF→Markdown; OXR'ın kıyasladığı temel.
- **MinerU** — Çin ekosisteminde yaygın, layout+tablo+formül; benzer kullanım.
- **Docling (IBM)** — açık kaynak doküman ayrıştırma; geniş format desteği, layout modeli.
- **Marker** — hızlı PDF→Markdown; GPU/CPU seçenekleri.
- **Azure Document Intelligence / Google Document AI** — yönetilen, SLA'lı; veri buluta gider, ücretli.
- **Unstructured / LlamaParse** — RAG odaklı ayrıştırma servisleri; kolay entegrasyon, ticari.
- **Tesseract + tablo araçları** — klasik OCR; layout/anlam desteği zayıf.

## Karar özeti
- ✅ **Kullan:** Linux + NVIDIA (≥24 GB) varsa; tablo/formül ağırlıklı belgeleri Markdown/JSON'a çevirmek istiyorsan; layout modelini değiştirmek istiyorsan; lisans koşullarını kabul ediyorsan; araştırma/deneme aşamasındaysan.
- ❌ **Kullanma:** Ticari gelir/fon eşiğini aşıyorsan ve ayrı lisans almayacaksan; AMD/Apple Silicon/CPU'da çalıştırmak istiyorsan; SLA'lı üretim desteği arıyorsan; bağımsız doğrulanmış benchmark şartıysa; sürümlü, kararlı API bekliyorsan.
