# OpenHoot — Mac’te İngilizce ve Çince çevrimdışı dikte

**Repo:** https://github.com/etoilee-ai/openhoot · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
OpenHoot, Mac'te konuşmanı doğrudan imlecin bulunduğu yere yazan dikte uygulamasıdır. Sağ Option tuşuna basıp konuşursun. Arayüzde İngilizce ve Çince dikte seçilir. Yazıya çevirme yerelde çalışır; isteğe bağlı bulut düzeltmesi yanlış isimleri onarmayı dener.

Uygulamada iki farklı kullanım vardır. Tek basış veya basılı tutma, konuşmayı yazıya çevirir. Çift basış ise Voice Assistant'ı açar ve sözünü Codex veya Claude Code'a görev olarak verir. Bu ayrımı bilmek önemlidir: dikte yalnız metin yazarken asistan dosya değiştirebilir ve komut çalıştırabilir.

Bulut düzeltmesi yalnız metni değil, ses kaydını da yeniden dinler. Bu sayede "Rekrist" gibi yanlış duyulmuş bir adı "Raycast" yapabilir. Ancak Codex bağlantısı, uygun Apple işlemcisi ve abonelik kullanımı ister. Bağlantı yoksa dikte yerelde kalır; yerel düzeltme tekrarları temizleyip noktalama ekleyebilir.

Görüşme sesini de alabilir. Sistem sesi seçilirse mikrofonun `You`, diğer uygulamanın sesi `Them` diye ayrılır. Bu iki taraflı konuşmada işe yarar, ancak karşıda üç kişi varsa hepsi aynı `Them` adı altında kalabilir. Kaydı kullanmadan önce konuşanları kendin yazmalı ve herkesten izin almalısın.

## Kullanım alanları
- E-posta veya notu sesle yazmak.
- Çince konuşmada İngilizce ürün adı kullanmak.
- Görüşmenin iki tarafını izinle kaydetmek.
- Dağınık sözlü notu noktalamak.
- Yürüyüş listesi gibi küçük bir görevi sesle ajana vermek.
- Konuşurken canlı taslağı ekranda izlemek.
- Eski bir dikteyi geçmişten yeniden kopyalamak.

## Avantajlar
- **Her uygulamada yazabilir:** metin etkin alana ekleniyor.
- **İnternetsiz yol var:** model indikten sonra hesap olmadan dikte yapılabiliyor.
- **Hızlı geri alma:** otomatik düzeltmeden sonra beş saniyelik Undo sunuluyor.
- **Intel de unutulmamış:** iki işlemci türü için ayrı paket var.
- **Kısayol sınaması güvenli:** kurulum ekranı mikrofon düzeyini, metni kaydetmeden veya başka uygulamaya yazmadan gösteriyor.
- **Yerel düzeltme de var:** gereksiz tekrarları çıkarıp noktalama ekleyebiliyor; bunun için bulut hesabı istemiyor.
- **Model indirilirken beklemeyebilirsin:** konuşma modeli hazır olunca, isteğe bağlı düzeltme modeli inerken dikteye başlanabiliyor.
- **Homebrew kurulumu bulunuyor:** kararlı sürüm tek komutla kurulabiliyor; indirilen paketi doğrulama ve kaynaktan derleme de anlatılıyor.

## Dezavantajlar
- **Türkçe dikte yok:** seçenekler İngilizce ve Çince.
- **Bulut düzeltmesi varsayılan açık:** Codex bağlıysa kaydın tamamı ve taslak OpenAI'a gidebilir; kapatmak için `Enable proofreading` ayarını kaldır.
- **Kullanım paylaşımı önceden işaretli:** istemiyorsan ilk kurulumda kutuyu temizle.
- **Yanlış alana yapıştırabilir:** uygulama değiştirir veya parola alanına geçersen metin oraya gidebilir.
- **Üç geniş izin istiyor:** yalnız dikte için bile ekran ve sistem sesi izni kurulumda yer alıyor.
- **Asistan yetkisi geniş:** görev verdiğinde ajan her adımda sormadan dosya düzenleyip komut çalıştırabilir. Bu, dikte izninden çok daha büyük bir karardır.
- **macOS 15 gerekir:** eski sistemde kullanım yolu verilmiyor. Bulut düzeltmesi de Intel Mac'te çalışmıyor.
- **Açılışta başlıyor:** oturum açınca çalışma varsayılan. İstemiyorsan Settings → General bölümünden kapatmalısın.
- **Düzeltme her düzenleyicide otomatik değildir:** bazı uygulamalarda sonucu elle onaylaman gerekir; bu da kısa dikte akışını durdurabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **115** · Fork: **2** · Açık issue/PR: **8** · Son commit: [2026-12-30](https://github.com/etoilee-ai/openhoot/commit/64399bc7e45fb42248bc7c284e6721f921c2618f) · Son sürüm: [v2026.12.99](https://github.com/etoilee-ai/openhoot/releases/tag/v2026.12.99) (2026-12-25) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/etoilee-ai/openhoot)
- Değerlendirme (2026-12-30): **etkin** — v2026.12.99 yayımlanmış, son değişiklik 30 Aralık 2026'da. Belgeler incelendi, sesle yazı denenmedi.

## Best practices
- **Senaryo:** Gizli kullanım → **Nasıl kullanılır:** İlk dikteden önce bulut düzeltmesini ve kullanım paylaşımını kapat.
- **Senaryo:** İlk sınama → **Nasıl kullanılır:** Boş TextEdit belgesinde konuş, metin gelene kadar imleci değiştirme.
- **Senaryo:** Görüşme → **Nasıl kullanılır:** Katılanlardan izin al ve kısa kayıtta `You` ile `Them` ayrımını kontrol et.
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** İzin pencerelerini hızlı geçme. Dikte dilini seç, kullanım paylaşımını kapat ve hangi modelin indiğini gör.
- **Senaryo:** Dikte denemesi → **Nasıl kullanılır:** Boş belgede on cümle söyle; ürün adı, sayı ve noktalama hatalarını ayrı yaz. İlk düzgün cümleyle bütün doğruluğa karar verme.
- **Senaryo:** Asistan → **Nasıl kullanılır:** İlk görevi önemli dosya bulunmayan ayrı klasörde ver. "Listele, değiştirme" gibi sınırı sözlü olarak da belirt.
- **Senaryo:** Düzeltme karşılaştırması → **Nasıl kullanılır:** Aynı kaydı yerel ve bulut düzeltmesiyle dene. Gizli isim içermeyen örnek kullan ve abonelik harcamasını kontrol et.
- **Senaryo:** Yanlış tuş → **Nasıl kullanılır:** Kayıt başladıysa `Esc` ile iptal et. Metin yanlış yere geldiyse yeni tuşa basmadan beş saniye içinde Undo seç.
- **Senaryo:** Geçmiş → **Nasıl kullanılır:** Hassas metin söylediysen History bölümünü kontrol et ve saklanan kaydı uygulamanın ayarlarından yönet.
- **Senaryo:** Görünür taslak → **Nasıl kullanılır:** Canlı metni açıp bir hafta dene. Okumaya çalışırken konuşman yavaşlıyorsa kapat ve yalnız son metni kontrol et.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Kararlı ve erken sürüm kanalını karıştırma. Çalıştığın gün yeni sürüm kurmadan önce dikte dilini, izinleri ve kısayolu boş belgede yeniden sınamaya zaman ayır.
- **Senaryo:** Türkçe metin → **Nasıl kullanılır:** Uygulamanın yazı düzeltmesine güvenip Türkçe konuşma deneme; konuşma seçeneği yoksa sonuç rastgele İngilizce sözcüklere dönebilir.

## Alternatifler

- **[betterwispr](https://star-signal.winternai.workers.dev/repos/betterwispr/)** — macOS için yerel dikte ve toplantı notları, 0.2 sürümü ücretli.
- **[notype](https://star-signal.winternai.workers.dev/repos/notype/)** — Mac’te konuşmayı düzenleyip etkin metin alanına yazan dikte uygulaması.
- **[Psyflow](https://star-signal.winternai.workers.dev/repos/Psyflow/)** — Mac'te cihaz üstünde (~130 ms) çalışan, sesiniz Mac'inizden ayrılmayan bulut kalitesinde sıfır güven (zero trust) dikte uygulaması.

## Karar özeti
- ✅ **Kullan:** Mac'te İngilizce veya Çince yazdırıyor ve gizlilik ayarlarını baştan düzenleyeceksen.
- ❌ **Kullanma:** Türkçe gerekiyorsa veya ekran ve ses izinlerini veremiyorsan.
