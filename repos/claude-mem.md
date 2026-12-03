# claude-mem — ajan oturumlarını kaydedip AI ile sıkıştıran ve sonraki oturumlara ilgili bağlamı enjekte eden hafıza sistemi

**Repo:** https://github.com/thedotmack/claude-mem · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Ajanların oturumlar arası bağlam kaybını çözmeyi hedefliyor. Ajan çalışırken yaptığı işleri yakalıyor, bir AI ile sıkıştırıp saklıyor ve yeni oturum başladığında ilgili kısmı bağlama enjekte ediyor. Yani her seferinde sıfırdan başlamak yerine önceki kararları, dosya değişikliklerini ve tercihleri hatırlayan bir ajan elde ediyorsun. Apache-2.0 lisanslı, Vercel OSS programı ve sponsorlarla destekleniyor.

## Kullanım alanları
- Uzun süreli projelerde ajanın önceki oturum kararlarını hatırlaması.
- Çoklu ajan/araç ortamında ortak bağlam paylaşımı.
- Tekrarlanan iş akışlarında "bunu geçen hafta nasıl çözmüştük?" sorusuna hızlı cevap.
- Kod tabanına yeni katılan birinin ajan üzerinden proje geçmişini öğrenmesi.
- Oturum günlüklerinden karar kaydı (decision log) çıkarmak.
- Ajanın kendi hatalarından ders çıkarması için geçmiş kayıt kullanımı.

## Avantajlar
- **Gerçek bir ağrıya dokunuyor:** oturumlar arası bağlam kaybı, ajan kullanımında en sık şikâyet edilen sorun.
- **Otomatik:** manuel not tutma disiplini gerektirmiyor; kayıt ve enjeksiyon arka planda.
- **AI ile sıkıştırma:** ham log yerine özet taşınıyor; bağlam penceresi daha verimli kullanılıyor.
- **Aktif geliştirme:** 100 release, son sürüm v15.8.1 (1 Kasım 2026); hızlı hata düzeltme temposu.
- **Apache-2.0:** patent hibeli, ticari kullanıma uygun.
- **Ekosistem desteği:** Vercel OSS programı ve sponsorlar; dokümantasyon çok dilli.

## Dezavantajlar
- **Gizlilik ve veri konumu kritik:** ajan oturumları dosya yolları, kod parçaları, anahtar/parola sızıntıları içerebilir. Neyin kaydedildiği, nerede saklandığı ve kimin erişebildiği netleşmeden üretimde kullanılmamalı.
- **AI sıkıştırma = bilgi kaybı:** özetleme sırasında önemli ayrıntı veya istisna kaybolabilir; yanlış özet sonraki oturumlara yanlış bağlam enjekte eder.
- **Enjeksiyon riski:** hafızadan gelen metin, prompt injection taşıyabilir; zararlı içerik sonraki oturumlarda "bağlam" olarak geri döner.
- **Çok yüksek issue sayısı:** 177 açık issue; olgunluk ile hız arasında denge kurulamamış görünüyor.
- **v15 sürüm numarası:** çok hızlı major iterasyon; API/davranış değişimi ve geriye dönük uyumsuzluk riski.
- **Repo ağır:** ~728 MB, 2.852 dosya — kurulum ve inceleme maliyeti yüksek.
- **Token maliyeti:** her oturumda bağlam enjeksiyonu ve özetleme çağrıları ek maliyet doğurur.
- **Kilitlenme riski:** hafıza katmanı bozulursa ajan davranışı öngörülemez hale gelebilir; devre dışı bırakma yolu net olmalı.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **121.465** · Fork: **10.585** · Açık issue/PR: **109** · Son push: 2026-12-02 · Son sürüm: **v17.2.0** (2026-12-02)
- Son commit: **2 Kasım 2026** (`13e605a`) · Yıldız: **109.633** · Fork: 9.582 · Açık issue: **177** · Son sürüm: **v15.8.1 (1 Kasım 2026)**, toplam 100
- Oluşturulma: 31 Ağustos 2025 · 2.852 dosya · ~728 MB · TypeScript
- Değerlendirme: **çok aktif** — sürüm temposu yüksek; olgunluk ve gizlilik tarafı henüz oturmamış

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Kişisel/deneme projesinde başlat, kaydettiği dosyaları ve dizini incele, hassas bilgi yakalıyor mu kontrol et; sonra ekip projesine geç.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** `.env`, kimlik bilgileri, müşteri verisi içeren dizinleri hariç tut; saklama süresi ve silme politikası tanımla.
- **Senaryo:** Güvenilirlik → **Nasıl kullanılır:** Enjekte edilen bağlamı oturum başında gözle kontrol et; yanlış özet gördüğünde hafızayı düzelt veya temizle.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Sıkıştırma sıklığını ve tutulan geçmiş derinliğini sınırla; yalnızca ilgili proje için aç.
- **Senaryo:** Geri çıkış planı → **Nasıl kullanılır:** Hafıza katmanını tek komutla devre dışı bırakabileceğin şekilde kur; veriyi yedekle, sürümü sabitle.

## Alternatifler
- **CLAUDE.md / AGENTS.md** — proje kökünde elle tutulan bağlam; sıfır bağımlılık, tam kontrol, otomatik değil.
- **MCP memory sunucuları** — standart protokol üzerinden hafıza; satıcıdan bağımsız.
- **mem0 / Letta (MemGPT)** — hafıza katmanı kütüphaneleri; daha kontrollü entegrasyon.
- **Kendi not dosyaların + grep** — en yalın çözüm; ajan bağlamı elle yönetilir.

## Karar özeti
- ✅ **Kullan:** Uzun soluklu projelerde oturumlar arası süreklilik istiyorsan, gizlilik sınırlarını kendin tanımlayabiliyorsan ve ek token maliyetini göze alıyorsan.
- ❌ **Kullanma:** Hassas veriyle çalışıyorsan ve veri akışını denetleyemiyorsan; otomatik özetin karar kaydı yerine geçmesini bekliyorsan; hafıza katmanı bozulduğunda ajanı hızla izole edemeyeceksen.
