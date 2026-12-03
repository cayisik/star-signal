# dsh-media-desk — DeepSeek Harness içinde fikirden senaryoya, kapak ve storyboard'a uzanan içerik stüdyosu

**Repo:** https://github.com/woniuniuniu/dsh-media-desk · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DeepSeek Harness'ın kenar çubuğuna bir "içerik masası" sayfası ekliyor: tek satırla fikir kaydediyorsun, o fikirden tek tuşla başlık, konuşma metni (口播 script), video kapağı, görseller ve altı karelik storyboard üretiyor. Beş sayfası var — fikir duvarı, içerik, takvim, analiz ve stil. Her şey yerelde `~/.dsh/media-desk/` altında duruyor; platformlara yayın yapmıyor, çıktıyı klasöre kaydedip senin yayınlamanı bekliyor.

## Kullanım alanları
- Kısa video / sosyal medya üretimi: fikir → script → kapak → storyboard tek akışta
- Fikir havuzu: metin, link, görsel, video ve alıntıları tek duvara kart olarak biriktirme
- Yayın takvimi: hazır taslakları takvime sürükleyip sıraya koyma, "sıradaki yayın" göstergesi
- Analiz: kendi hesabının verisini içe aktarıp trend, platform dağılımı ve en iyi içerikleri görme
- Stil yönetimi: 8 kategoride 15 hazır yazar profili veya kendi hesabından çıkarılmış özel stil kartı
- Çok platformlu hazırlık: 小红书, Douyin, Bilibili, WeChat ve TikTok, Instagram, YouTube, X

## Avantajlar
- Fikirden teslim edilebilir pakete kadar tek yerde: script, başlık, kapak, görsel ve storyboard aynı ekranda üretiliyor; sohbetle ("3. kareyi tepeden çekime çevir") düzeltilebiliyor
- Üretim döngüsünde geri alma, canlı güncelleme ve "klasöre kaydet" var; çıktı doğrudan kullanılabilir dosyalar
- Veri tamamen yerel; bulut yok, hesap sistemi yok, API anahtarı `settings.json` içinde 600 izinle tutuluyor ve metin modeline gönderilmiyor
- Görsel üretimi sağlayıcıdan bağımsız: OpenAI uyumlu herhangi bir `/images/generations` ucu, ya da DSH'ye kayıtlı abonelik görsel aracı (ör. GPT aboneliği) yeniden kullanılabiliyor
- Görsel modeli yokken bile çalışıyor: script ve storyboard metni çıkıyor, kapak düz yazıya düşüyor — tamamen kilitlenmiyor
- MIT lisanslı, arayüz Çince/İngilizce ve DSH'nin dilini izliyor; yazar kendi günlük iş akışı için yazmış, geri bildirime hızlı yanıt veriyor

## Dezavantajlar
- **Çok genç:** repo 2 Kasım 2026'da açıldı, ilk sürümden bu yana 6 günde 8 sürüm çıktı. API'ler ve dosya biçimi hâlâ hareketli; geriye dönük uyumluluk garantisi yok
- **DSH sürümüne sıkı bağlı:** `>=0.2.1-rc.5 <0.3.0` istiyor. 0.3 gelince eklentinin güncellenmesini beklemek gerekir
- **Analiz özelliği ücretli üçüncü tarafa bağlı:** hesap içe aktarma Monid üzerinden çalışıyor ve çağrı başına ücretli (小红书 hesabı ~0,02 $; diğerleri 1 sentin altında). Ücretsiz değil ve hesap linki üçüncü tarafa gidiyor
- **Veri kapsamı sınırlı:** yalnızca kendi hesabın ve yalnızca herkese açık içerik. 小红书 ve Douyin'de izlenme okunamıyor (etkileşime göre hesaplanıyor), 小红书 gövdesi ~100 karakter, Bilibili'de çoğunlukla sadece başlık var; WeChat ve YouTube hiç içe aktarılamıyor
- **Maliyet senin hesabında:** varsayılan olarak taslak başına 9 görsel üretiliyor; her deneme gerçek API çağrısı. Kötü bir istemle birkaç turda ciddi tutar çıkabilir
- **Yayınlama yok (tasarım gereği):** takvim bir hatırlatıcı, otomatik paylaşım değil. Ekip onayı, çoklu hesap yönetimi veya zamanlanmış yayın bekliyorsan karşılamıyor
- Ürün Çin platformları etrafında kurgulanmış: hazır yazar profilleri, kart boyutları ve akış 小红书/Douyin alışkanlıklarına göre; Çince dışı içerikte "kendi stilin" ayarını elle kurmak gerekiyor

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **1.837** · Fork: **210** · Açık issue/PR: **16** · Son push: 2026-11-18 · Son sürüm: **v2.7.0** (2026-11-11)
- Son commit: **8 Kasım 2026** · Yıldız: **492** · Açık issue: **0** (+1 açık PR) · Son sürüm: **v2.6.2 (8 Kasım 2026)**
- Değerlendirme: **Çok aktif ama çok yeni.** 6 günde 24 commit, 4 dış katkıcı, 8 issue/PR'ın aynı hafta kapatılması olumlu; buna karşılık sürüm numarası 2.x olsa da ürün 1 haftalık. "Olgun ve kararlı" değil, "hızlı gelişen ve yazarın destek verdiği" bir proje olarak değerlendir.

## Best practices
- **Günlük üretim:** Eklentiyi kurduktan sonra sağ üstten "örnek veriyi temizle" ile demo kartları sil; fikirleri tek satırla duvara at, gün sonunda en iyiyi seçip "tek tuşla taslak" üret ve script'i doğrudan düzenle.
- **Maliyet kontrolü:** Ayarlarda görsel sayısını 9'dan 3-4'e düşür, sağlayıcıyı "test görseli çiz" ile bir kez doğrula. Zaten ChatGPT/abonelik ödüyorsan "DSH üretim aracı" kaynağını seçip ikinci bir API anahtarı masrafından kaçın; abonelik yoksa ucuz bir OpenAI-uyumlu sağlayıcıda küçük model kullan.
- **Stil kartı:** İlk gün kendi hesabını içe aktar (Monid) ya da geçmiş 3-5 script'ini yapıştır; çıkarılan stil kartını düzenle. Sonraki tüm taslaklar bu kartı izler, her seferinde "şöyle yaz" demen gerekmez.
- **Veri → kural:** Platformun kendi arka ucundan indirdiğin CSV'yi analiz sayfasına yapıştır; çıkan öneriyi tek tıkla yazma kuralına çevir, istersen DSH Skill olarak dışa aktarıp başka oturumlarda da kullan.
- **Yedekleme:** Veri `~/.dsh/media-desk/` altında düz dosyalar; makine değiştirmeden önce bu klasörü kopyala. Masaüstü ve web sürümü aynı klasörü paylaştığı için iki tarafta ayrı veri oluşmaz.

## Alternatifler
- **dsh-guizang-design** — ihtiyacın tasarım çıktısıysa (web PPT, kart, sayfa düzeni); media-desk üretim akışı, guizang görsel kalite ve tasarım sistemi.
- **Notion / Obsidian + DSH sohbeti** — sadece fikir ve takvim istiyorsan, üretimi sohbette elle yapmaya razıysan daha hafif ve kalıcı.
- **Buffer / platformların kendi zamanlayıcıları** — otomatik yayın, ekip onayı ve çoklu hesap gerekiyorsa; media-desk bunları hiç yapmıyor.
- **DSH sohbeti + genel görsel aracı** — ayda birkaç içerik üretiyorsan eklenti kurmadan aynı sonucu alırsın.

## Karar özeti
- ✅ **Kullan:** Çin platformlarında (小红书/Douyin/Bilibili) düzenli içerik üretiyorsan, fikir–script–kapak–storyboard zincirini tek yerde tutmak ve veriyi yerelde saklamak istiyorsan.
- ❌ **Kullanma:** Kararlı, sürümlenmiş bir API'ye ihtiyacın varsa; otomatik yayın veya ekip iş akışı arıyorsan; üçüncü tarafa ücretli veri aktarımı senin için sorun ise; ya da Çince dışı bir içerik hattında hazır şablonlardan medet umuyorsan.
