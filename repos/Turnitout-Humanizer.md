# Turnitout-Humanizer — Kural tabanlı metin bozarak Turnitin/GPTZero gibi AI ve benzerlik dedektörlerini atlatmayı iddia eden, motoru kapalı kaynak web aracı

**Repo:** https://github.com/AhmadHassan-BTed/Turnitout-Humanizer · **Dil:** HTML · **Lisans:** yok (özel/proprietary lisans)

## Ne işe yarar?
Turnitout, "AI kullanmadan" (100% kural tabanlı) metinleri yeniden yazarak AI dedektörlerinde (Turnitin, GPTZero, CopyLeaks, ZeroGPT) ve benzerlik raporlarında skoru düşürmeyi iddia eden bir araç. README'ye göre `.docx`, `.tex`, `.md`, `.xlsx`, kaynak kodu dosyaları ve `.zip` paketlerini işleyip n-gram dizilerini bozuyor, görünmez zero-width Unicode karakterlerini ve C2PA metadata'sını temizliyor, kod yorumlarını "insanlaştırıyor". Uygulama Streamlit üzerinde barındırılan bir web uygulaması (8 aynalı sunucu); **bu GitHub deposu motoru değil, yalnızca dokümantasyon ve statik tanıtım sitesini (HTML/CSS/JS/Markdown) içeriyor** — motorun kaynak kodu kapalı.

## Kullanım alanları
- Akademik metinlerde benzerlik/AI skorunu düşürme denemesi (makale, tez, ödev — etik risklerine dikkat)
- LaTeX (`.tex`) ve Word (`.docx`) belgelerinde biçimi/denklemleri bozmadan toplu yeniden yazım
- Kaynak kod dosyalarındaki yorum ve docstring'leri farklı bir tonda (başlangıç/orta/kıdemli geliştirici) yeniden yazma
- Metinlere otomatik atıf ekleme ve BibTeX/LaTeX/JSON referans paketi üretme
- Tarayıcıdan kurulum yapmadan (Streamlit web arayüzü) tek dosya veya ZIP içindeki çok dosyalı projeleri işleme
- Kendi içeriğinizin "entropi/algılanabilirlik" ön kontrolünü yapma (ZipPy skorlayıcı iddiası)

## Avantajlar
- Ücretsiz ve kelime sınırı yok iddiası; kurulum gerektirmeyen web arayüzü
- LLM kullanmadığını söylüyor: halüsinasyon/fakt değişimi riski yok iddiası
- Format korumasına odaklı: DOCX XML stili, LaTeX denklem/`\cite{}` ve kod mantığını korumayı hedefliyor
- Yorum humanizasyonu, atıf üretici, ZIP toplu işleme gibi ek özellikler tek arayüzde
- Hızlı geliştirme: son commit 17 Aralık 2026, 3 katkıcı, 67 commit (ağırlıklı tek geliştirici)
- 7 yedek ayna + ana sunucu ile erişim sürekliliği düşünülmüş

## Dezavantajlar
- **Kaynak kodu yok:** Depoda `streamlit_app.py`, `requirements.txt` veya motor kodu bulunmuyor; yalnızca `docs/` ve statik site var. Self-host/Docker talebi (issue #3, #13) "kapalı kaynak olduğu için" reddedilmiş; katkı olarak önerilen tarayıcı içi motor PR'ı (#8) birleştirilmemiş
- **Özel (proprietary) lisans:** Kopyalama, dağıtma ve yeniden kullanım yasak; "FREE FOREVER" yalnızca web aracını ücretsiz kullanmakla sınırlı
- **Kanıt yok, iddialar aşırı:** Bağımsız benchmark, test seti veya metodoloji yayınlanmamış; "SynthID'yi %100 atlatır", "Claude watermark'ını siler" gibi kesin iddialar doğrulanabilir değil. Kullanıcı issue'larında ZeroGPT/QuillBot'un hâlâ %100 AI gösterdiği bildirilmiş (#11, #23, #29)
- **Gizlilik ve denetim:** Kapalı kaynak sunucuda işleniyor; hassas/yayınlanmamış belgelerin üçüncü taraf Streamlit altyapısına yüklenmesi gerekir. README'deki bazı bağlantılar bozuk/şüpheli (TERMS ve ARCHITECTURE_RULES bağlantıları Google arama URL'sine gidiyor)
- **Etik/hukuki risk:** Turnitin atlatma amaçlı kullanım birçok kurumda akademik dürüstlük ihlali sayılır; hesap/not riski kullanıcıya ait
- **Sürüm karmaşası:** GitHub release/tag yok; README "Engine v2.8" rozeti taşırken changelog 1.6.0'da (31 Temmuz 2026) duruyor. Ayrıca #24'te DOCX biçimini bozduğu bildirilmiş

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **13.223** · Fork: **395** · Açık issue/PR: **1** · Son commit: **2026-12-17** · Son sürüm: **yok** · Son push: 2026-12-17 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-17; hareket sürüyor ancak GitHub release/tag hâlâ yok.

## Best practices
- **Denemeden önce kendi kurumunuzun dedektörüyle doğrulayın:** Aracın çıktısını GPTZero/QuillBot/Turnitin benzeri bir kontrolle deneyin; issue'lardaki %100 AI şikâyetleri nedeniyle "kesin atlatır" iddiasına güvenmeyin.
- **DOCX/LaTeX'te biçim kontrolü:** İşlem sonrası dosyayı açıp tablo, başlık, denklem ve kaynakçayı elle kontrol edin; orijinalin yedeğini saklayın.
- **Hassas veri yüklemeyin:** Yayınlanmamış makale, tez veya kurumsal kod gibi belgeleri kapalı kaynaklı üçüncü taraf sunucuya göndermek yerine yalnızca kamuya açık/önemsiz metinlerde deneyin.
- **Kod yorumlarında seçici kullanın:** Üretim kodunda otomatik yorum değişimini küçük bir dalda deneyip diff'i inceleyin; "kod mantığı korunur" iddiası bağımsız test edilmedi.
- **Etik sınırı baştan çizin:** Aracı ödev/tezde AI izini gizlemek için değil, yalnızca kendi yazdığınız metni üslup olarak çeşitlendirmek veya ön kontrol amacıyla kullanın.

Yeniden yazımın metne etkisini anlamak için içerisinde doğrudan alıntı, yüzde, özel isim ve olumsuz bir hüküm bulunan kendi paragrafınızı seçin. Özgün metinle çıktıyı cümle cümle karşılaştırın. Özellikle bir bulgunun kesinlik derecesini sınırlayan sözcüklerin korunup korunmadığına bakın. “Olabilir” sözcüğünün kaybolması araştırma sonucunun anlamını değiştirebilir. Alıntının hangi kaynağa ait olduğu belirsizleşirse o bölümü özgün belgeye dönerek düzeltin. Taslağın önceki sürümlerini saklamak, daha sonra hangi değişikliği neden kabul ettiğinizi açıklamayı kolaylaştırır. Kamuya açık bir web aracına yayımlanmamış araştırma verilerini veya kişisel bilgileri göndermeden önce hizmetin veri saklama koşullarını inceleyin.

## Karar özeti
- ✅ **Kullan:** Yalnızca web arayüzünde, kamuya açık veya önemsiz metinlerde ücretsiz bir "benzerlik/AI skoru düşürme" denemesi yapmak istiyorsan; kapalı kaynak ve doğrulanmamış iddiaları göze alıyorsan; DOCX/LaTeX/kod yorumu gibi format koruması iddialarını kendi dosyalarında test edeceksen.
- ❌ **Kullanma:** Kaynak kodu incelemek, self-host etmek veya Docker ile çalıştırmak istiyorsan (motor kapalı, lisans proprietary); yayınlanmamış/hassas belgeleri işleyeceksen; kurumsal Turnitin atlatmasında "garantili sonuç" bekliyorsan (kullanıcı raporları ve bağımsız kanıt yokluğu); akademik dürüstlük kurallarına tabi bir kurumdaysan.
