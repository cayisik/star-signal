# opensky — Sesle veya yazıyla masaüstü uygulamalarını kontrol eden asistan

**Repo:** https://github.com/saadkamal/opensky · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Opensky, sesli veya yazılı isteğini alıp ekrandaki uygulamalarda düğme gösteren, tıklayan, kaydıran ve yazan ücretsiz bir masaüstü asistanıdır. macOS, Windows ve Linux'ta çalışır. ChatGPT hesabınla girebilir, API anahtarı kullanabilir veya her şeyi bilgisayarında tutan yerel modeli seçebilirsin. "open downloads" ve "label Hello" gibi yerleşik komutlar hesap bile istemez.

Kurulum mikrofonu sınar, bağlanacağın modeli seçtirir ve üç kısa istekle alıştırma yaptırır. Çağırmak için `Ctrl + Space` yeterlidir. Uygulama önce etkin pencerede aranan düğmeyi yerelde bulmaya çalışır; eşleşirse yeni ekran görüntüsünü modele göndermeden gösterebilir. Çok ekranlı bilgisayarda kullandığın ekranı izler, istersen tek ekrana sabitlersin. Bar gizlenince dinleme de durur.

## Kullanım alanları
- Bir ayarın veya düğmenin yerini ekranda işaretletmek.
- Alışveriş sitesinde ürün aratıp yorumunu okutmak.
- Ellerini kullanmadan sayfa kaydırmak ve uygulama açmak.
- Sık tekrarlanan kısa adımları iş akışı olarak kaydetmek.
- `show numbers` ile düğmeleri numaralandırıp sayıyla seçmek.
- Yavaş veya küçük düğmelerde yakın görüntüyle doğru yeri doğrulamak.
- Kendi Ollama veya LM Studio sunucunu masaüstü asistanına bağlamak.
- Web formunu ayrı pencerede alan adıyla doldurmak.

## Avantajlar
- **Hesapsız denenir:** kurulumda "Decide later" seçilince temel komutlar hemen çalışır.
- **Tam yerel seçenek:** Mac ve Windows'ta 1,9 GB'lık indirmeden sonra ses ve ekran bilgisayardan çıkmaz.
- **Önemli işte sorar:** gönderme, satın alma, silme ve taşımadan önce ne yapacağını gösterir; istersen her tıklamayı onaya bağlarsın.
- **İmzalı paketler:** Mac ve Windows sürümleri imzalı, Mac uygulaması Apple onayından geçmiş.
- **Fareni bırakmaz:** Mac ve Windows'ta kendi imlecini kullanır, sen çalışmaya devam edersin.
- **Durdurma birkaç yoldan yapılıyor:** Stop düğmesi, Esc ve yerel konuşma tanımada "Stop" sözü kullanılabiliyor.
- **Bağlantı seçeneği geniş:** ChatGPT hesabı, altı anahtar sağlayıcısı veya OpenAI uyumlu kendi sunucun olabilir.
- **Bazı Türkçe kullanım yolları açık:** README Türkçe dil rehberine sahip; konuşma modeli arayüz dilinden ayrı seçiliyor.
- **Test yöntemi paylaşılmış:** yanlış tıklama ve kaçan durdurma komutu için masaüstü ölçüm belgesi bulunuyor.
- **Oturum açılışında sessiz bekler:** başlangıçta açılması mikrofonu veya ekran paylaşımını kendiliğinden başlatmıyor.
- **Tekrarda kontrol eklenebilir:** iş akışında beklenen sayfa seçili değilse sonraki tıklama durdurulabiliyor.

## Dezavantajlar
- **Canlı görüşmede mikrofon ve ekran paylaşılır:** sen sussan bile dinleme açıkken sağlayıcıya veri gider.
- **20 turda duraklıyor:** uzun işlerde "Carry on" düğmesine yeniden basmak gerekiyor; sınır ayarlanamıyor ([#1199](https://github.com/saadkamal/opensky/issues/1199)).
- **Linux desteği parçalı:** Hyprland'da tek ekran öneriliyor; niri ve Sway'de yalnız birkaç komut var, ses ve model istekleri kapalı.
- **Arayüz Türkçe değil:** uygulama dili İngilizce, Korece ve Çince. README 74 dilde, konuşma modeli ise birçok dili anlıyor.
- **Güncellemeler büyük:** günlük denetimle sürüm başına yaklaşık 190 MB, Mac'te 320 MB iniyor; kapatılabilir.
- **Mac paketi yalnız Apple silicon,** Linux paketi yalnız x64.
- **Yazmak işi kesiyor:** fareyi kullanabilirsin ama çubuğa veya başka alana yazmak süren görevi durdurabilir.
- **Kendi sunucun gizlilik garantisi değil:** adres uzaktaysa ekran ve istek o bilgisayara gider; işletenini bilmen gerekir.
- **Virüs programı engelleyebilir:** SSS bölümünde buna ayrı başlık açılmış, kurumsal bilgisayarda izin gerekebilir.
- **Dört arayüz dili var:** Türkçe rehber okunabilse de ayar ve düğme adlarını İngilizce kullanman gerekir; ailede İngilizce bilmeyen biri kurulumda yardım isteyebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **9.835** · Fork: **1.479** · Açık issue/PR: **123** · Son commit: [2026-12-30](https://github.com/saadkamal/opensky/commit/ab4f793fb03511b06a722cbc26268b79dd7d8322) · Son sürüm: [v0.9.21](https://github.com/saadkamal/opensky/releases/tag/v0.9.21) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/saadkamal/opensky)
- Değerlendirme (2026-12-30): **çok aktif** — 14 Aralık 2026'da açıldı ve sık sürüm çıkarıyor. Açık PR kuyruğu kalabalık. Belgeler ve kayıtlar incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Hesap bağlamadan `label Hello` ve `open downloads` komutlarını dene, sonra modeli seç.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Settings → Voice bölümünde sesi kimin aldığına bak. Hassas işte yerel modeli kullan, özel pencereleri kapat.
- **Senaryo:** Form doldurma → **Nasıl kullanılır:** Settings → Ask before altında her tıklamayı onaya bağla ve örnek veriyle başla.
- **Senaryo:** Tekrarlanan iş → **Nasıl kullanılır:** Adımları iş akışı olarak kaydet; `expect` denetimi ekleyerek yanlış sayfada tıklamasını önle.
- **Senaryo:** Küçük düğme → **Nasıl kullanılır:** `show numbers` ile denetimleri numaralandır, önizlemeyi kontrol edip `click 2` gibi yaz.
- **Senaryo:** Model seçimi → **Nasıl kullanılır:** Aynı üç işi yerel model ve bulutla dene; doğru tıklama sayısını hız kadar önemse.
- **Senaryo:** İş yeri → **Nasıl kullanılır:** Yönetim izni olmadan ekran paylaşma, önce güvenlik belgesindeki "ne gönderilir" bölümünü oku.
- **Senaryo:** Dil ayarı → **Nasıl kullanılır:** Kısa Türkçe komutları otomatik kipte dene; anlaşılmıyorsa ses dilini elle seç, uygulama içindeki komut adını ise İngilizce bırak.
- **Senaryo:** Kamera veya ekran ekleme → **Nasıl kullanılır:** Çok ekranlı masada tek ekranı seç, paylaşılmayan ekranda parola yöneticisini tut ve seçimin yeniden başlatınca sürdüğünü varsayma.

## Alternatifler

- **[airglide](https://star-signal.winternai.workers.dev/repos/airglide/)** — Sesle veya yazıyla masaüstü uygulamalarını yöneten asistan.
- **[benson](https://star-signal.winternai.workers.dev/repos/benson/)** — Sesli komutla ekrandaki uygulamaları yöneten masaüstü asistanı.
- **[hover](https://star-signal.winternai.workers.dev/repos/hover/)** — Sesli veya yazılı komutlarla masaüstünü yöneten kayan kontrol çubuğu.
- **[opendive](https://star-signal.winternai.workers.dev/repos/opendive/)** — Ses veya metinle uygulamalar arasında çalışan masaüstü ajanı.

## Karar özeti
- ✅ **Kullan:** Masaüstünü sesle yönlendirmek ve modeli yerel ya da bulut olarak kendin seçmek istiyorsan.
- ❌ **Kullanma:** Sway/niri'de tam denetim, Türkçe arayüz veya gözetimsiz uzun işler gerekiyorsa.
