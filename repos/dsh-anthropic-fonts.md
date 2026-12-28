# dsh-anthropic-fonts — DSH web arayüzünü Anthropic'in tescilli yazı tiplerine çeviren CSS eklentisi

**Repo:** https://github.com/Isilsolme/dsh-anthropic-fonts · **Dil:** JavaScript · **Lisans:** belirsiz (NOASSERTION) — kod MIT, font dosyaları MIT dışında ve "yalnızca kişisel kullanım" şartıyla

## Ne işe yarar?
`document.head` içine tek bir `<style>` etiketi enjekte ederek DSH'nin tipografi token'larını değiştiriyor: arayüz (kenar çubuğu, başlıklar, düğmeler) Anthropic Sans, Markdown gövdesi Anthropic Serif, kod blokları Anthropic Mono oluyor. Çince metinler Noto/Source Han'a, o da yoksa sistem fontuna düşüyor. Tek işlevi görünüm; host tarafı boş bir `apply()`.

## Kullanım alanları
- Claude arayüzünün tipografisine alışkın gözler için tanıdık bir okuma deneyimi
- Uzun Markdown yanıtlarını serif gövdeyle okumak
- Ekran görüntüsü, eğitim videosu veya demo ortamlarında marka benzeri görünüm
- Türkçe/İngilizce arayüzde Latin font, Çince içerikte otomatik geri dönüş

## Avantajlar
- Gerçekten sadece font değiştiriyor: `lib/client.js` (4,9 KB) yalnızca bir `<style>` düğümü ekliyor; `fetch`, `eval`, `innerHTML`, dosya veya kabuk erişimi yok.
- Doğru katmana yazıyor: DSH 0.2'de `--dsh-font-family-text/code`, 0.1.x'te `--dsw-font-family`; ikisini birden doldurduğu için iki hatta da çalışıyor.
- Başlıklarda boyut/satır yüksekliği/ağırlık host token'larından yeniden kuruluyor; DSH'nin "Ayarlar → Görünüm" ölçek ayarını ezmiyor, yalnızca font ailesini değiştiriyor.
- Uyumluluk iddiası ölçülü: `engines.dsh` `>=0.1.0-rc.7 <0.3.0`; `dshReleases` tablosunda yalnızca gerçekten tek kullanımlık profilde denediği 4 sürüm `compatible`, gerisi `unknown`.

## Dezavantajlar
- **Lisans belirsiz ve fontlar ayrı:** GitHub `NOASSERTION` diyor çünkü `LICENSE`, MIT metninin altına font notu ekliyor. Üç `.ttf` dosyası (Sans, Serif, Mono; ~220 KB) Anthropic'in tescilli fontları, "Anthropic'in web ürünlerinden çıkarılmış", MIT dışı ve "yalnızca kişisel kullanım" deniyor. Bu, Anthropic'in verdiği bir lisans değil yazar beyanı; repo üzerinden kurulumda dosyalar da iner. Kurumsal/ticari kullanımda risk açık.
- **Tek başına yetmiyor:** npm paketi font taşımıyor. Kurulumdan sonra üç fontu sistem geneline elle kurmak (Windows'ta çift tık, macOS'ta Font Book) ve web'i yeniden başlatmak gerekiyor; kaldırınca fontlar sistemde kalıyor.
- **Sürüm kırılganlığı:** README, DSH 0.2.1 güncellemesinde eklentinin varsayılan fonta döndüğünü anlatıyor; aynı kırılma 0.3'te kullanıcıya "font değişmedi" diye görünür.
- DSH'nin font alanları doluysa eklenti eziliyor; kullanıcı neden çalışmadığını anlamayabilir.
- 26 yıldız, 2 fork, 11 commit, 1 katkıcı, 0 issue, release yok. Hata bildirimi için görünür kanal yok; README yalnızca Çince ve İngilizce.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **43** · Fork: **4** · Açık issue/PR: **0** · Son commit: **2026-12-15** · Son sürüm: **yok** · Son push: 2026-12-15 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 15 Aralık 2026 (2026-12-15), yıldız 3 Aralık'taki 37'den 43'e çıkmış; GitHub release yok, 0 açık issue/PR ile küçük ama canlı bir eklenti.

## Best practices
- **Kurulum:** `dsh plugin --profile web add dsh-anthropic-fonts` (npm sürümü font içermez) → fontları ayrıca kur → `dsh web` ile yeniden başlat.
- **Lisans kontrolü:** Kurumsal makinede repo kökündeki `fonts/` dizinini kopyalamayın; fontu yalnızca Anthropic'in kendi ürününden yasal olarak edindiyseniz kurun. Kodun MIT kısmı ayrıdır.
- **Ayarlar:** "Ayarlar → Görünüm" içindeki metin/kod yazı tipi alanlarını **boş** bırakın; doldurursanız DSH'nin satır içi değişkeni eklentinin stilini ezer.
- **Kaldırma:** `dsh plugin --profile web remove dsh-anthropic-fonts`; fontlar sistemde kalır.

## Alternatifler
- DSH 0.2'nin yerleşik "Ayarlar → Görünüm" font alanları — kendi lisanslı fontunuzu yazmak yeterliyse eklentiye gerek yok.
- Inter / Source Serif 4 / JetBrains Mono gibi açık lisanslı fontlar — benzer görünüm, tescilli dosya riski olmadan.
- `dsh-theme-plugin` veya `dsh-skin` — fontla birlikte renk paletini de değiştirmek istiyorsanız.

## Karar özeti
- ✅ **Kullan:** Kişisel makinede, Anthropic fontlarını kullanma hakkınız olduğunu düşünüyorsanız ve yalnızca tipografi değişsin istiyorsanız.
- ✅ **Kullan:** DSH 0.2'de font alanlarını boş bırakıp serif gövde + mono kod görünümü isteyenler için.
- ❌ **Kullanma:** Kurumsal, ticari veya dağıtılan bir ortamda; font lisansı belirsiz ve izin metni yazar beyanından ibaret.
- ❌ **Kullanma:** "Kur ve çalışsın" bekliyorsanız; font kurulumu ayrı bir adım ve sistem genelini etkiliyor.
