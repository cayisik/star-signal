# slop-sans-extension — Her web sayfasını yapay zekâ klişelerinin altını kırmızı çizen Slop Sans yazıtipiyle gösteren Chrome ve Firefox eklentisi

**Repo:** https://github.com/NousResearch/slop-sans-extension · **Dil:** JavaScript · **Lisans:** NOASSERTION

## Ne işe yarar?
Slop Sans Everywhere, tarayıcıdaki her web sayfasını Slop Sans yazıtipiyle (font — karakter biçimi) gösterir; yapay zekâ metinlerinde sık görülen kalıp ifadelerin ("In today's fast-paced world", "game changer", "I hope this helps") altı kırmızı dalgalı çizgiyle işaretlenir. Normal sayfalarda, yazarken metin kutularında ve Google Docs/Sheets'te çalışır; araç çubuğundaki düğmeden her yerde ya da tek sitede açılıp kapatılabilir. Altı çizili ifade yapay zekâ kanıtı değildir, yalnızca kalıp listesine uyan cümleleri toplum önünde biraz utandırır.

## Kullanım alanları
- Yazı gözden geçirme: makale, gönderi ya da e-postayı tarayıcıda açıp klişe cümleleri gözle yakalama
- Kendi taslaklarını denetleme: metin kutusunda yazarken kalıp ifadelerin altı siz yazarken belirmesi
- Google Docs/Sheets'te çalışırken: belge tuval (canvas — ekrana çizilen alan) üzerinde yeniden çizilerek işaretleme görme
- Site bazında kapatma: bir sayfa bozuk görünürse o site için kapatıp diğerlerinde açık bırakma
- Wikipedia'daki "Signs of AI writing" sayfasında test etme: eklentinin doğru çalıştığını listenin kendisiyle doğrulama

## Avantajlar
- Kurulum ve kullanım yalın: paketi indirip Chrome'da "Load unpacked" demek yeterli; aç/kapa anında, sayfa yenilemeye gerek kalmadan uygulanır (Docs/Sheets hariç sekme kendini yeniler)
- Gizlilik temiz: sunucu yok, ağ isteği yok, veri toplamıyor; tarayıcı uyarısı ("tüm sitelerde oku/değiştir") yazıtipini değiştirmek için gerekli, seçimler yalnızca tarayıcıda saklanır
- Site bazında kontrol: genel anahtarın yanında bulunduğunuz site için ayrı açma/kapama var, bir siteyi bozarsa hemen kapatabilirsiniz
- Matematik, kod düzenleyici ve terminal yazıtıplerini ezmez; yaygın simge (icon) sınıflarını atlar, böylece arayüz simgeleri metne dönüşmez
- Kod MIT lisanslı; yazıtipi dosyaları kendi lisanslarını (SIL OFL, EcoGPT atıf) korur — lisans etiketi NOASSERTION görünse de README kullanıma açıkça izin veriyor
- Uzun sayfa uyarısı dürüstçe yazılı: 16.500 kelimelik sayfada 1-2 saniye yavaşlama ölçülmüş, saklanmıyor

## Dezavantajlar
- Mağazada yok, elle kurulum: Chrome'da geliştirici kipinde "Load unpacked", Firefox'ta geçici eklenti yükleme gerekir; Firefox imzasız olduğu için tarayıcı kapanınca eklenti kaybolur, her açılışta yeniden yüklemek gerekir
- Kanıt değildir: alt çizgi yalnızca kalıp listesine uyar, gerçek kişiler de aynı ifadeleri kullanır; cümle satır sararsa bazı ifadeler kaçırılır ya da yarı işaretlenir
- Kırmızı yazım denetimiyle karışır: Chrome'un kendi kırmızı dalgası da aynı görünür, hangisi eklentiden hangisi tarayıcıdan ayırt etmek zorlaşır
- Çok yeni ve küçük ekip: 23 Aralık 2026'da açıldı, v1.0.2 24 Aralık; 3 katkıcı, 116 yıldız — yalnızca iki tarayıcı ve kimi sayfalar test edilmiş (Discord sohbeti, Word Online test edilmemiş)
- Yalnızca tarayıcı içinde: masaüstü Word ya da Discord uygulamasında çalışmaz; özel simge yazıtıpleri JS ile gizlenen sayfalarda metne dönüşebilir
- Google Docs/Sheets'te satır ve sayfa kırılımları ekranda değişir (başkalarının gördüğü belge değişmez ama sizinki eski dizgi gibi durmaz)

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **116** · Fork: **11** · Açık issue: **1** · Son commit: [2026-12-24](https://github.com/NousResearch/slop-sans-extension/commit/c857763e1228c43c74fa38e18805bcdee7f2865c) · Son sürüm: [v1.0.2](https://github.com/NousResearch/slop-sans-extension/releases/tag/v1.0.2) (2026-12-24) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/NousResearch/slop-sans-extension)
- Değerlendirme (2026-12-27): **bakımda** — 23 Aralık'ta açıldı ve 24 Aralık'ta v1.0.2 çıktı; son üç günde commit yok ama açık issue da yalnızca 1, proje sessiz ama terk edilmiş görünmüyor.

## Best practices
- **Senaryo:** İlk kurulumu doğrulama → **Nasıl kullanılır:** Chrome 119+ yüklü klasörü kalıcı yere koyun, `chrome://extensions` altında Developer mode → Load unpacked seçin; Wikipedia "Signs of AI writing" sayfasında hem yazıtipi değişimini hem kırmızı alt çizgiyi görün
- **Senaryo:** Bir site bozuk görünürse → **Nasıl kullanılır:** Araç çubuğundaki düğmeden o site için anahtarı kapatın, sayfayı yenileyin; sorunun eklentiden mi siteden mi olduğunu ayırmak için önce tek site kapatmayı deneyin
- **Senaryo:** Firefox'ta her seferinde kaybolması → **Nasıl kullanılır:** Kalıcı sanmayın, tarayıcı kapanınca geçici eklenti gider; yeniden kullanmak için `about:debugging#/runtime/this-firefox` üzerinden manifesti tekrar yükleyin
- **Senaryo:** Bir ifadenin gerçekten klişe olup olmadığını anlama → **Nasıl kullanılır:** Alt çizgiyi kanıt saymayın; ifadeyi kendi bağlamında okuyun, listede var diye metni silmek yerine cümleyi somutlaştırın
- **Senaryo:** Yerel dosyada çalışmaması → **Nasıl kullanılır:** Eklenti kartının Details bölümünde "Allow access to file URLs" açın; Chrome sayfalarında ve Web Store'da eklenti zaten çalışamaz, bunu sorun saymayın

## Alternatifler
- **Slop Sans yazıtipi (context-dot-dev/slopsans)** — eklenti kurmadan kendi belgende aynı alt çizgileri istiyorsan; tarayıcıda her sayfayı boyamadığı için yalnızca hazırladığın belgelerde işe yarar
- **Wikipedia "Signs of AI writing" listesi** — yalnızca bir metni elle denetlemek yeterliyse; kural listesi bu eklentinin de kaynağı, otomatik çizgi çizmez
- **LanguageTool / yazım denetimi araçları** — dil bilgisi ve öneri istiyorsan; Slop Sans klişe kalıplarına odaklanır, bunlar genel düzeltme yapar ama "AI tadı"nı işaretlemez
- **Tarayıcının kendi yazım denetimi** — yalnızca yanlış yazımları görmek yeterliyse; kırmızı dalga aynı renkte olduğu için eklentiyi kapatıp karışıklığı azaltabilirsiniz

## Karar özeti
- ✅ **Kullan:** Kendi yazılarının ve başkalarının metinlerinin klişe kalıplarını gözle yakalamak istiyorsan, tarayıcıda geliştirici kipinde elle yüklemeyi göze alıyorsan ve alt çizgiyi kanıt değil uyarı sayacaksan.
- ❌ **Kullanma:** Mağazadan tek tıkla kurulum bekliyorsan; Firefox'u her kapatışta eklentiyi yeniden yüklemek işine gelmiyorsa; masaüstü uygulamada çalışmasını istiyorsan; ya da alt çizgiyi "yapay zekâ yazdı" hükmü olarak kullanacaksan.
