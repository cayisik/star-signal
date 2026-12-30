# html-canvas — Etkileşimli HTML taslaklarını yan yana inceleme ve işaretleme aracı

**Repo:** https://github.com/tt-a1i/html-canvas · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
html-canvas, çalışan HTML taslaklarını tek panoda yan yana gösterir. Klasördeki her dosya bir sürüm olur; taslağı açıp deneyebilir, beğenebilir, reddedebilir veya belirli noktaya yorum koyabilirsin. Kodlama ajanın bu kararları dosyadan okuyup yeni sürüm hazırlar. İnceleme için tek HTML dosyası da gönderebilirsin.

Her HTML dosyası ayrı sürümdür. Küçük önizlemelerden birini çift tıklayıp canlı sayfada düğmeyi deneyebilir, sonra "kabul", "ret" veya "sakla" kararı verirsin. Çizim noktasına bırakılan yorum da ajanın bulacağı metin dosyasına eklenir. Bu sayede "ikinciyi beğendim" cümlesinden daha net bir sonraki tur oluşur.

İki taslağın yollarını etiketle bağlarsan pano hangi sürümün hangisinden türediğini okla gösterebilir. Yeni sürüm orijinal dosyayı değiştirmez. Dosya adını değiştirmek ise başka bir tasarım gibi sayıldığından eski notlar kaybolur; bu sınırı daha başlamadan bilmek gerekir.

## Kullanım alanları
- Üç farklı arama kutusu veya menü taslağını karşılaştırmak.
- Ekipten nokta atışı arayüz yorumu toplamak.
- Bir taslağın kısayolunu, diğerinin rengini seçtirmek.
- Ajanla sürüm sürüm prototip geliştirmek.
- Üç farklı araç çubuğunun gerçek kısayolunu aynı sayfada denemek.
- Uzak ekibe kaynak klasörü paylaşmadan tek inceleme dosyası göndermek.
- Bir ekranın düzenini korurken başka ekranın renk kararını almak.

## Avantajlar
- **Gerçek etkileşim:** ekran resmi yerine çalışan düğme ve kaydırma inceleniyor.
- **Kaynak korunur:** kararlar ayrı dosyada, özgün HTML değişmiyor.
- **Kurulumsuz örnek:** indirilen demo internetsiz açılıyor.
- **Bağımlılıksız** ve MIT lisanslı.
- **Sürüm ilişkisi görünür:** `base.html` ile üç seçenek arasındaki bağ çizilebiliyor; sonuç yalnız dosya adlarından tahmin edilmiyor.
- **Yorum ajan için okunur:** geri bildirim dosyası ekran üstündeki yeri ve dosya yolunu birlikte yazıyor. "Sağdaki simge" sözü kaybolmuyor.
- **Tarayıcı içindeki sayfa korunuyor:** özgün HTML'ye yorum eklemek yerine karar ayrı tutuluyor. Son tercihi kaynakla karıştırma ihtimali azalıyor.
- **İndirilen dosya bağımsız açılıyor:** internet yokken de örnek veya dışa aktarılan incelemeyi açabiliyorsun; ortak sunucu kurmak zorunlu değil.
- **Farklı görünüm ölçüleri verilebiliyor:** etiketle genişlik ve yüksekliği seçip aynı fikri küçük ve büyük pencerede görebilirsin.

## Dezavantajlar
- **Arayüz Basitleştirilmiş Çince;** Türkçe veya İngilizce arayüz bulunmuyor.
- **Dosya adı kimliktir:** ad değişince eski yorum ve karar taşınmıyor.
- **Giriş isteyen sayfalar bozulabilir:** dış dosya ve aynı kaynak depolaması sınırlı.
- **Dışa aktarım bütün kaynağı içerir:** gizli kodu veya yorumu yanlışlıkla paylaşabilirsin.
- **Taslak betikleri internete çıkabilir;** yalnız güvendiğin HTML'yi aç. Node.js 22+ gerekir.
- **Aynı isimli iki dosya kararını karıştırır:** ekip üyesi yeni sürümü eski adıyla kaydederse önceki yorum hangi tasarıma ait oldu bilinemez.
- **Canlı veri taklit değilse bozulur:** giriş, sunucu yanıtı ve kullanıcı depolaması gerçek sayfadaki gibi çalışmayabilir. Güzel görünen düğme görevi tamamlamıyor olabilir.
- **Görünür metin dili sınırlı:** Çince menüler ajan için sorun olmasa bile inceleme yapan kişi yanlış düğmeye basabilir.
- **Tek dosyada kaynak görünür:** HTML yorumları ve gömülü betikler dışarı gider. Kullanıcı yalnız resim gördüğünü sanabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **347** · Fork: **21** · Açık issue/PR: **1** · Son commit: [2026-12-19](https://github.com/tt-a1i/html-canvas/commit/d14f248589580dd6d87e6412ae0ddb936e10ee05) · Son sürüm: yok · Son push: 2026-12-19 · Arşiv: hayır · [GitHub](https://github.com/tt-a1i/html-canvas)
- Değerlendirme (2026-12-30): **durgun** — 19 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler incelendi, pano çalıştırılmadı.

## Best practices
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Dosyaları A, B, C olarak kesin adlandır; ajandan her taslakta yalnız bir düzen kararını değiştirmesini iste.
- **Senaryo:** Yorum → **Nasıl kullanılır:** "Bunu düzelt" yerine korunacak öğeyi ve istenen değişikliği aynı notta yaz.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** Dışa aktarılan dosyada API anahtarı ve özel metin ara, sonra gönder.
- **Senaryo:** Pano hazırlığı → **Nasıl kullanılır:** Üç taslağa aynı içerik ve aynı genişlik ver. Biri yalnız renk, diğeri yalnız yerleşim değiştirirse karar daha anlaşılır olur.
- **Senaryo:** İşaretleme → **Nasıl kullanılır:** Yorumda "neresi", "neden" ve "nasıl kabul edilecek" bilgilerini yaz. "Güzel değil" sözü yeni sürümün aynı sorunu tekrarlamasına yol açar.
- **Senaryo:** Dosya adı → **Nasıl kullanılır:** Taslak kabul edilene kadar yolunu değiştirme. Yeniden adlandırman gerekiyorsa kararını, eski görüntüyü ve yeni yolu elle bağla.
- **Senaryo:** Ajan turu → **Nasıl kullanılır:** Seçilmeyen iki sürümü silme. Yeni dosyada seçilen kısımları birleştirip pano üzerinde eski kararla yan yana kontrol et.
- **Senaryo:** Dış inceleme → **Nasıl kullanılır:** Göndermeden önce HTML içinde `sk-`, e-posta, iç adres ve özel müşteri adını ara. Alıcının kopyası kapalı ağda bile açılabilir.
- **Senaryo:** Son test → **Nasıl kullanılır:** Gerçek uygulama kodunu yazdıktan sonra seçilen düğmenin klavye kısayolunu tekrar dene. HTML taslağı bütün sunucu ve giriş davranışını temsil etmez.

## Alternatifler
- **tastelab** — İngilizce arayüz ve ajanla soru-cevaplı seçim istiyorsan.
- **Storybook** — Hazır bileşenlerin durumlarını inceleyeceksen.
- **Figma** — Kod çalışmadan ortak görsel tasarım yapacaksan.
- **Figma Make** — Ekipte paylaşılan bir tasarım dosyasından canlı ön taslak üretmek istiyorsan.
- **Ladle** — Tarayıcıda gerçek React bileşenlerini küçük hikâyelerle denemek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Birkaç çalışan HTML seçeneğini yerelde karşılaştırıp ajanına net yorum vermek istiyorsan.
- ❌ **Kullanma:** Çince arayüz sorun olacaksa, gerçek uygulama oturumu gerekiyorsa veya canlı ortak düzenleme arıyorsan.
