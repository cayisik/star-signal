# OpenDive — Ses veya metinle uygulamalar arasında çalışan masaüstü ajanı

**Repo:** https://github.com/elreco/opendive · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
OpenDive, sesle veya yazıyla verdiğin işi bilgisayarda uygulayan masaüstü yardımcısıdır. Pencere açabilir, düğmeleri gösterebilir ve fareyle klavyeyi kullanabilir. Codex aboneliği, Gemini Live veya yerel Ollama ile Whisper seçenekleri vardır. Bazı kısa komutlar hesap olmadan da çalışır.

Dört çalışma kipi arasındaki fark önemlidir. Dry run planı yazar ama dokunmaz. Guide sana hangi düğmeye basacağını gösterir. Background seçtiğin tek pencerede çalışmayı hedefler, Drive ise öndeki masaüstünü gerçekten kullanır. İlk işte bu sırayla ilerlemek, ajanın yanlış uygulamayı mı seçtiğini erken gösterir.

Tanıtımda Google Sheets'teki sayılardan Excalidraw akış şeması yapılıyor. Kayıt notu iki sitenin önceden açık olduğunu ve beklemelerin kısaltıldığını söylüyor. Bu ayrıntı değerlidir: iyi sonuç mümkündür, fakat videodaki süreyi sıfırdan giriş ve kurulum dahil kendi süren sanmamalısın.

## Kullanım alanları
- Bir programın kullanımını ekranda öğrenmek.
- Sesle klasör veya uygulama açmak.
- Tekrarlı bilgisayar işini ajana vermek.
- Erişilebilirlik için ekrandaki öğeleri etiketletmek.
- Yaşlı bir kullanıcıya menüyü yalnız işaret ederek anlatmak.
- Aynı düğme bulma işinde 2B ve 4B yerel modelin farkını ölçmek.
- Kod ajanına ayrı onay isteyen ekran görüntüsü ve tıklama erişimi vermek.

## Avantajlar
- **Kontrol düzeyi seçilir:** Dry run yalnız planı gösterir, Guide yol tarif eder, Drive işi yapar.
- **Üç büyük sistem:** Windows, macOS ve Linux için x64 ve ARM paketleri var.
- **Yerel seçenek:** Ollama ve Whisper ile bulutsuz kurulum düşünülmüş.
- **Hesapsız deneme:** `label Hello` ve `open downloads` gibi komutlar hazır.
- **Bağlantılar baştan açıklanıyor:** Codex planı kota kullanıyor, GPT-Live ise ayrı ücretli anahtar istiyor. "ChatGPT var, hepsi ücretsiz" yanlışını azaltıyor.
- **Anahtarsız deneyler var:** hareket eden hedef ve bozuk kaydet düğmesi gibi küçük sınavlarla modele para vermeden davranışı görebiliyorsun.
- **MCP erişimi parçalı onaylanıyor:** kod ajanı bağlandığında her ekran görüntüsü ve işlem ayrı izin istiyor; bir kez bağlanmak sınırsız yetki vermiyor.
- **Geniş rehber dili:** README birçok dile çevrilmiş. Arayüz kısıtlı kalsa bile kurulumu anlamak kolaylaşabilir.

## Dezavantajlar
- **Ekranın paylaşılabilir:** GPT-Live ana ekranı sürekli gönderiyor ve ayrıca ücretlendiriliyor; özel pencereleri kapat.
- **Güvenilirlik kayıtları birikmiş:** #49, #56, #59, #60 ve #61 açık.
- **Windows paketi imzasız;** Mac paketi de geçici imzalı, işletim sistemi uyarı verebilir.
- **Yanlış tıklama gerçek sonuç doğurur:** mesaj, silme ve ödeme işleri gözetim ister.
- **Yerel model daha zayıf kalabilir;** küçük modelin ekranı doğru okuduğunu ayrıca sınamalısın.
- **Liste sırası değişince iş şaşabilir:** e-posta veya dosya yeniden sıralandığında "bu" sözü başka öğeye gidebilir; #56 ve #59 bunu sınamayı hedefliyor.
- **Linux ekranı farklı davranabilir:** GNOME Wayland'de paylaşımı iptal edince toparlanma ayrıca denenmek isteniyor (#49).
- **Mağaza sürümü geride kalabilir:** Microsoft Store ve GitHub ayrı güncelleniyor. Güvenlik düzeltmesinin hangi pakette olduğunu kontrol et.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **200** · Fork: **34** · Açık issue/PR: **10** · Son commit: [2026-12-27](https://github.com/elreco/opendive/commit/63f31dd4fd2294032f674ec6a7571be94bb77a02) · Son sürüm: [v1.11.24](https://github.com/elreco/opendive/releases/tag/v1.11.24) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/elreco/opendive)
- Değerlendirme (2026-12-30): **etkin** — v1.11.24 yayımlanmış ve hızlı değişiyor. Belgeler ve kayıtlar incelendi, bilgisayar yönettirilmedi.

## Best practices
- **Senaryo:** İlk kullanım → **Nasıl kullanılır:** Dry run ile planı oku, ardından `open downloads` gibi geri alınabilir bir iş dene.
- **Senaryo:** Ekran gizliliği → **Nasıl kullanılır:** Canlı moddan önce parola, sohbet ve müşteri pencerelerini kapat.
- **Senaryo:** Önemli işlem → **Nasıl kullanılır:** Drive yerine Guide seçip gönderme veya silme düğmesine kendin bas.
- **Senaryo:** İlk gün → **Nasıl kullanılır:** Aynı dosya bulma işini Dry run, Guide ve Drive ile yap. Üçünde de aynı pencere seçilmiyorsa sonraki aşamaya geçme.
- **Senaryo:** Hesap seçimi → **Nasıl kullanılır:** Codex kotası ile GPT-Live harcamasını ayrı izle. Canlı görüntüyü yalnız mikrofon ve ekran gerçekten gerektiğinde başlat.
- **Senaryo:** Sıralanan liste → **Nasıl kullanılır:** Dosya adına göre iste, "üçüncüye tıkla" deme. Liste değiştikten sonra ajanın yeni adı okuduğunu gör.
- **Senaryo:** Tamamlandı kontrolü → **Nasıl kullanılır:** Kaydet düğmesine basması yeterli değil. Dosyayı kapatıp aç veya sunucudaki yeni kaydı gör; yoksa iş bitmiş sayma.
- **Senaryo:** MCP → **Nasıl kullanılır:** Kod ajanına ilk hafta yalnız ekran görüntüsü izni ver. Tıklama gerektiğinde her isteğin hedef pencere adını okuyup onayla.
- **Senaryo:** İndirme → **Nasıl kullanılır:** GitHub özetini karşılaştır, uygulama adını ve kaynağını kontrol et. Uyarıyı kapatmak için bütün Windows korumasını devre dışı bırakma.

## Alternatifler

- **[airglide](https://star-signal.winternai.workers.dev/repos/airglide/)** — Sesle veya yazıyla masaüstü uygulamalarını yöneten asistan.
- **[freefall](https://star-signal.winternai.workers.dev/repos/freefall/)** — Sesli komutlarla masaüstünde işlem yapan ekran ajanı.
- **[benson](https://star-signal.winternai.workers.dev/repos/benson/)** — Sesli komutla ekrandaki uygulamaları yöneten masaüstü asistanı.
- **[opensky](https://star-signal.winternai.workers.dev/repos/opensky/)** — Sesle veya yazıyla masaüstü uygulamalarını kontrol eden asistan.

## Karar özeti
- ✅ **Kullan:** Sesli bilgisayar yardımcısını önce Dry run ve düşük riskli işlerle denemek istiyorsan.
- ❌ **Kullanma:** Ekranını buluta gönderemiyor veya her tıklamayı izleyemiyorsan.
