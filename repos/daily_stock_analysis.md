# daily_stock_analysis — LLM ile çok pazarlı hisse analizi yapıp her gün karar panosunu kanallara iten sistem

**Repo:** https://github.com/ZhuLinsen/daily_stock_analysis · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
A股, Hong Kong, ABD, Japonya, Kore ve Tayvan hisselerinden oluşan takip listesini her gün otomatik olarak çok kaynaklı veriyle (fiyat, haber, duygu) tarayıp bir LLM'e analiz ettiren ve sonucu "karar panosu" biçiminde 企业微信, 飞书, Telegram, Discord, Slack veya e-postaya gönderen bir sistem. Kurulum seçenekleri GitHub Actions (sıfır sunucu maliyeti), Docker veya yerel Python. LLM tarafında OpenAI uyumlu servisler, Claude, Gemini, DeepSeek, Qwen, GLM ve Ollama destekleniyor.

## Kullanım alanları
- Her sabah takip listesindeki hisseler için otomatik özet + sinyal panosu almak.
- Çok pazarlı takip: tek listede A股, HK, ABD, JP, KR ve TW sembollerini izlemek.
- Haber ve duygu akışını fiyatla birleştirip "neden hareket etti" sorusuna cevap aramak.
- Sunucusuz kurulum: repoyu fork'layıp GitHub Actions cron'u ile günlük çalıştırmak (bu yüzden fork sayısı çok yüksek).
- Kurumsal sohbet kanallarına push: ekip içinde sabah brifingi olarak dağıtmak.
- Docker ile kendi sunucunda kalıcı çalıştırma ve zamanlanmış görev.

## Avantajlar
- **Sıfır maliyetli otomasyon:** GitHub Actions üzerinde cron ile çalışıyor; sunucu gerekmiyor, sadece LLM anahtarı ve bildirim webhook'u yeterli.
- **Çok pazarlı kapsam:** A股/HK/US/JP/KR/TW tek sistemde; bu genişlik Çin ekosistemindeki benzerlerinde nadir.
- **Çok kanallı çıktı:** 企业微信, 飞书, Telegram, Discord, Slack, e-posta — mevcut iş akışına gömülmesi kolay.
- **Sağlayıcı esnekliği:** OpenAI uyumlu herhangi bir endpoint, Claude, Gemini, DeepSeek, Qwen, GLM veya yerel Ollama; maliyeti kendin seçiyorsun.
- **Aktif ve bakımlı:** 2026 boyunca düzenli sürüm (v3.32.0 → v3.33.0), CI, Docker Hub imajı ve arXiv:2608.26990 makalesi.
- **Belgelenmiş kurulum:** Docker, Actions ve yerel yollar ayrı ayrı anlatılmış; Çince/İngilizce/Geleneksel Çince README.
- MIT lisans, 655 Python dosyasıyla ciddi bir kod tabanı.

## Dezavantajlar
- **Dokümantasyon ağırlıklı Çince:** ana README ve sorun giderme notları Çince; İngilizce doküman ikincil. Çince bilmeyen için hata ayıklama zor.
- **Veri kaynakları kırılgan ve Çin merkezli:** açık issue'larda Reddit duygu API'sinin 404 dönmesi ve Futu OpenD çalışmadığında sonsuz yeniden bağlanma ile tüm analizin kilitlenmesi raporlanmış. ABD/Avrupa veri sağlayıcıları ikincil.
- **LLM maliyeti ve kalitesi sana bağlı:** repo ücretsiz, ama her gün onlarca hisse için model çağrısı yapılıyor; anahtar, kota ve model seçimi senin sorumluluğunda. Zayıf model = cilalı ama içi boş pano.
- **"Karar panosu" yatırım tavsiyesi değil:** LLM çıktısı halüsinasyona açık; haber/duygu özetleri kaynak doğrulaması olmadan karar dayanağı yapılmamalı.
- **Metrik yanıltıcı:** 55.8K fork, gerçek katkı değil "Actions'ı çalıştırmak için fork'la" davranışının sonucu; popülerlik göstergesi olarak okunmamalı.
- **Repo boyutu ~120 MB** ve 655 Python dosyası: hızlı inceleme için ağır, kendi sunucunda çalıştırmak için de kaynak istiyor.
- **Güvenlik:** GitHub Actions sırlarında LLM/API anahtarları ve webhook URL'leri duruyor; fork edilen repolarda sır yönetimi dikkat ister.
- Mevzuat: Çin/A股 verisiyle çalışan bir aracın çıktısı, bulunduğun ülkenin yatırım danışmanlığı kurallarına tabi olabilir.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **75.791** · Fork: **59.372** · Açık issue/PR: **50** · Son push: 2026-12-02 · Son sürüm: **v3.35.0** (2026-11-16)
- Son commit: **31 Ekim 2026** (`db0570e`) · Yıldız: **67.403** · Fork: 55.818 · Açık issue: **49** · Son sürüm: **v3.33.0 (15 Ekim 2026)**
- Oluşturulma: 10 Ocak 2026 · 655 `.py` · CI + Docker imajı · arXiv:2608.26990
- Değerlendirme: **aktif** — düzenli sürüm, CI, canlı issue trafiği; bakım tek/az sayıda kişide

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Önce Docker ile yerelde çalıştır, tek hisse ve tek kanalla (Telegram) dene; GitHub Actions'a ancak çıktıyı beğendikten sonra geç.
- **Senaryo:** Maliyeti kontrol etmek → **Nasıl kullanılır:** Ucuz/yerel model (Ollama veya ucuz OpenAI uyumlu endpoint) ile başla, takip listesini 5–10 hisseyle sınırla, günlük çağrı sayısını ve token kullanımını izle.
- **Senaryo:** Veri güvenilirliği → **Nasıl kullanılır:** Futu/Reddit gibi dış kaynakları devre dışı bırakıp yalnızca temel fiyat+haber ile çalıştır; issue'lardaki sonsuz yeniden bağlanma hatası için timeout/fallback ayarlarını kontrol et.
- **Senaryo:** Çıktıyı karar desteği olarak kullanmak → **Nasıl kullanılır:** Panoyu "ilgi listesi" olarak oku; her iddiayı birincil kaynaktan (şirket açıklaması, borsa duyurusu) doğrula, otomatik emir bağlama.
- **Senaryo:** Ekip kullanımı → **Nasıl kullanılır:** Sırları GitHub Secrets'ta tut, fork'larda Actions'ı devre dışı bırak, webhook URL'lerini ayrı bir kanala yönlendir.

## Alternatifler
- **OpenBB (ODP)** — veri entegrasyon katmanı; kendi analizini kodlamak istiyorsan, hazır LLM panosu yok.
- **Vibe-Trading / TradingAgents** — LLM ajanlarıyla derin araştırma ve backtest; günlük otomatik push yerine tek seferlik analiz.
- **tick-stock-panel** — A股 için self-hosted strateji/backtest/monitoring çalışma tezgahı; analiz değil sistematik işlem.
- **freqtrade** — kripto tarafında gerçek yürütme ve backtest; hisse kapsamı yok.
- **Kendi cron + yfinance + LLM script'in** — tek pazara odaklıysan daha az katman ve daha fazla kontrol.

## Karar özeti
- ✅ **Kullan:** Çin/Asya pazarlarını takip ediyorsan ve her sabah otomatik, çok kanallı bir özet istiyorsan; sunucusuz (Actions) kurulum ve LLM sağlayıcı esnekliği senin için değerliyse.
- ❌ **Kullanma:** Çince dokümantasyon ve Çin veri kaynaklarıyla uğraşmak istemiyorsan; LLM çıktısını doğrulamadan yatırım kararı vereceksen; otomatik emir/yürütme bekliyorsan (bu repo yalnızca analiz ve push yapar).
