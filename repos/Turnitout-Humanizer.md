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
- Son commit: 17 Aralık 2026 · Yıldız: **13.214** · Fork: 395 · Açık issue: 1 (özellik isteği #21) · Son sürüm: yok (GitHub release/tag yok; README'de "Engine v2.8" rozeti)
- Değerlendirme: aktif — 10 Temmuz 2026'da açılmış, 5 ayda 13.2K yıldız; son push 17 Aralık 2026. Ancak son dönemdeki hareket ağırlıkla tanıtım sitesi/dokümantasyon PR'ları; motor kapalı ve sürüm etiketlenmiyor.

## Best practices
- **Denemeden önce kendi kurumunuzun dedektörüyle doğrulayın:** Aracın çıktısını GPTZero/QuillBot/Turnitin benzeri bir kontrolle deneyin; issue'lardaki %100 AI şikâyetleri nedeniyle "kesin atlatır" iddiasına güvenmeyin.
- **DOCX/LaTeX'te biçim kontrolü:** İşlem sonrası dosyayı açıp tablo, başlık, denklem ve kaynakçayı elle kontrol edin; orijinalin yedeğini saklayın.
- **Hassas veri yüklemeyin:** Yayınlanmamış makale, tez veya kurumsal kod gibi belgeleri kapalı kaynaklı üçüncü taraf sunucuya göndermek yerine yalnızca kamuya açık/önemsiz metinlerde deneyin.
- **Kod yorumlarında seçici kullanın:** Üretim kodunda otomatik yorum değişimini küçük bir dalda deneyip diff'i inceleyin; "kod mantığı korunur" iddiası bağımsız test edilmedi.
- **Etik sınırı baştan çizin:** Aracı ödev/tezde AI izini gizlemek için değil, yalnızca kendi yazdığınız metni üslup olarak çeşitlendirmek veya ön kontrol amacıyla kullanın.

## Alternatifler
- **QuillBot / paraphraser araçları** — yalnızca metni yeniden ifade etmek istiyorsanız, olgun ve yaygın arayüz (ücretli kademeleri var)
- **Undetectable AI / StealthGPT** — ticari "humanizer" denemek istiyorsanız; onlar da bağımsız garanti vermez
- **Kendi kural/sözlük betiğiniz (açık kaynak)** — kaynak kodu denetlenebilir ve self-host edilebilir yerel bir çözüm istiyorsanız
- **İnsan editörlüğü / yeniden yazım** — gerçek ve kalıcı çözüm; akademik dürüstlük riskini ortadan kaldırır
- **Dilbilgisi/üslup araçları (LanguageTool vb.)** — metni "insanlaştırmak" değil, hataları ve tekrarı temizlemek amacındaysanız

## Karar özeti
- ✅ **Kullan:** Yalnızca web arayüzünde, kamuya açık veya önemsiz metinlerde ücretsiz bir "benzerlik/AI skoru düşürme" denemesi yapmak istiyorsan; kapalı kaynak ve doğrulanmamış iddiaları göze alıyorsan; DOCX/LaTeX/kod yorumu gibi format koruması iddialarını kendi dosyalarında test edeceksen.
- ❌ **Kullanma:** Kaynak kodu incelemek, self-host etmek veya Docker ile çalıştırmak istiyorsan (motor kapalı, lisans proprietary); yayınlanmamış/hassas belgeleri işleyeceksen; kurumsal Turnitin atlatmasında "garantili sonuç" bekliyorsan (kullanıcı raporları ve bağımsız kanıt yokluğu); akademik dürüstlük kurallarına tabi bir kurumdaysan.
