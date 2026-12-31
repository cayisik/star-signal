# true-story-video — Birincil kaynaklardan kısa belgesel hazırlayan ajan becerisi

**Repo:** https://github.com/EH-bitcoin/true-story-video · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
true-story-video, gerçek bir olayı araştırıp fotoğraf, anlatım ve kurguyla kısa belgesel hazırlayan ajan becerisidir. Sonuç olarak MP4'ün yanında düzenleme paketi de verir. Kaynakları ve görselleri kontrol etmek yine kullanıcının işidir.

Beceri uzun araştırma yazısını seslendirmekle başlamaz. Önce izleyicinin ekranda bulabileceği tek bir ayrıntı arar. Örnek filmde 1947 tarihli Harvard Mark II defteri gösterilir ve sen anlatıcıdan önce sayfadaki güveyi bulmaya çalışırsın. Açılış sorusu, görünen kanıt ve kısa cevap bu yüzden belgeselin merkezindedir.

Teslim iki parçadır: izlenecek MP4 ve düzenleme arşivi. Arşivde temiz görüntü, ayrı ses katmanları, zaman çizelgesi, kapak ve kaynaklar bulunur. Altyazıyı düzeltmek için bütün videoyu yeniden üretmen gerekmez. Yalnız metin yazabilen ajan da zamanlı bir devir belgesi hazırlayıp eksik işleme adımını söyleyebilir.

## Kullanım alanları
- Tarihî olaydan kısa belgesel hazırlamak.
- Kişi veya şirket hikâyesi anlatmak.
- Kaynakları belli video taslağı çıkarmak.
- Hazır kurguyu video programında sürdürmek.
- Müze arşivindeki bir belgeyi 40 saniyelik bulmacaya dönüştürmek.
- Kurgucuya hazır açılış cümlesini koruyan devam metni vermek.
- Yayınlanmış kısa videonun izleyiciyi nerede kaybettiğini incelemek.

## Avantajlar
- **Araştırmadan videoya tek akış:** metin, görsel ve kurgu aynı işte hazırlanıyor.
- **Düzenlenebilir teslim:** yalnız MP4 değil, kurgu dosyaları da kalıyor.
- **Kontrol betiği var:** `review_cut.py` kurguyu gözden geçirmeye yardım ediyor.
- **Temel gereksinim az:** Python 3.8+ ve FFmpeg yeterli.
- **Kanıt ekranda kalıyor:** ağaç halkalarını saymak veya iki fotoğraf arasındaki taşı izlemek gibi, anlatının doğrulanabildiği görüntü seçiliyor.
- **Bitmiş üç film var:** 47,6 ile 72,8 saniye arasında farklı tempolar, kaynak ve hak notlarıyla gösteriliyor.
- **Teknik kontrol tekrar edilebiliyor:** süre, kare ve altyazı sayısı JSON raporuna yazılıyor; istenen anlar ayrı resim olarak çıkarılabiliyor.
- **İş küçülebiliyor:** yalnız metin, yalnız MP4 veya hazır kurguyu denetleme isteyebiliyorsun. Her görev bütün belgesel akışını başlatmıyor.

## Dezavantajlar
- **Görsel hakları ayrı:** MIT lisansı internetten bulunan fotoğrafı kullanma izni vermez.
- **Gerçeklik garantisi yok:** ajan yanlış kaynak seçebilir veya iki olayı karıştırabilir.
- **Örnek anlatım Mandarin:** Türkçe ses, vurgu ve altyazı uyumu ayrıca denenmeli.
- **Kişilere zarar verebilir:** gerçek kişi hakkında kanıtsız ifade hukuki sorun doğurur.
- **11 Aralık'tan beri değişiklik yok;** kullandığın ajanla uyumunu kısa videoda sına.
- **Çekici kanıt yanlış bağlamda olabilir:** gerçek fotoğraf bile başka yıla veya kişiye aitse güçlü ama yanlış hikâye kurar.
- **Kısa süre belirsizliği siler:** 50 saniyede tarihçilerin anlaşamadığı ayrıntıyı atmak, sonucu olduğundan kesin gösterebilir.
- **Otomatik denetim gerçeği okumaz:** kare sayısı ve altyazı doğruyken cümlenin dayandığı belge hatalı kalabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **202** · Fork: **13** · Açık issue/PR: **0** · Son commit: [2026-12-11](https://github.com/EH-bitcoin/true-story-video/commit/80d23ce60f2333afbfe858aa9a474c4d97ee22cb) · Son sürüm: [v1.2.1](https://github.com/EH-bitcoin/true-story-video/releases/tag/v1.2.1) (2026-12-08) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/EH-bitcoin/true-story-video)
- Değerlendirme (2026-12-30): **durgun** — v1.2.1 yayımlanmış, son değişiklik 11 Aralık 2026'da. Belgeler incelendi, video üretilmedi.

## Best practices
- **Senaryo:** Araştırma → **Nasıl kullanılır:** Her iddiaya iki bağımsız kaynak yaz; bulunamayanı metinden çıkar.
- **Senaryo:** Fotoğraf seçimi → **Nasıl kullanılır:** Kaynak adresi, sahibi ve lisansı için ayrı bir liste tut.
- **Senaryo:** Türkçe anlatım → **Nasıl kullanılır:** Önce 20 saniyelik bölüm üret, özel isimleri dinleyip altyazıyla karşılaştır.
- **Senaryo:** Hikâye seçimi → **Nasıl kullanılır:** "Ekranda ne sayılabilir veya bulunabilir?" sorusunu sor. Yanıt yalnız genel arşiv görüntüsüyse başka kanıt veya olay seç.
- **Senaryo:** Kaynak düzeni → **Nasıl kullanılır:** Birincil belge, ikinci kaynak, erişim tarihi ve hak sahibini tabloya yaz. Görselin arama sonucu adresini kaynak diye kullanma.
- **Senaryo:** Belirsizlik → **Nasıl kullanılır:** Tarihçiler ayrılıyorsa anlatımda bunu tek cümleyle söyle. Heyecan için yaklaşık yılı kesin tarih gibi verme.
- **Senaryo:** Deneme izleyicisi → **Nasıl kullanılır:** Üç kişiye sesi kapatıp ilk on saniyeyi göster. Neye bakacaklarını anlamıyorlarsa anlatımı uzatmadan yakın planı değiştir.
- **Senaryo:** Düzenleme arşivi → **Nasıl kullanılır:** ZIP'i başka klasörde aç, altyazının bir sözcüğünü değiştir ve MP4 üretmeyi dene. Yalnız dosya sayısı arşivin kullanılabildiğini göstermez.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Gerçek kişi, saldırı veya sağlık olayı varsa haber kaynağıyla bir kez daha kontrol et. Yapay sesi ve canlandırılan bölümü ekranda belirt.

Anlatım metnindeki her tarih ve yer adını dayandığı belgenin ilgili sayfasıyla eşleştirin. Kullandığınız fotoğrafın çekim tarihi ile anlatılan olayın tarihini karşılaştırın. Daha sonra çekilmiş bir görüntü kullanıyorsanız bunu ekranda belirtin. Kurgu değiştiğinde görselin yanlış bir cümle altında kalmadığını son videoyu sesli izleyerek kontrol edin. Görsel kullanım izinlerini de kaynağın yanında saklayın.

## Alternatifler

- **[explainer-video](https://star-signal.winternai.workers.dev/repos/explainer-video/)** — Kodla seslendirmeli açıklayıcı video hazırlayan ajan becerisi.

## Karar özeti
- ✅ **Kullan:** Araştırma ve lisans kontrolünü yapacağın gerçek olaylardan düzenlenebilir kısa belgesel istiyorsan.
- ❌ **Kullanma:** Kaynak kontrolüne zamanın yoksa veya tüm görsellerin hazır lisanslı gelmesini bekliyorsan.
