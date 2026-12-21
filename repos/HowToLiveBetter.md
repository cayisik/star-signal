# HowToLiveBetter — 785 tavsiyenin her birini maliyet, fayda, kanıt derecesi ve birincil kaynağıyla yazan, Çin anakarasına göre kaleme alınmış açık kaynak yaşam kılavuzu

**Repo:** https://github.com/eternity4719/HowToLiveBetter · **Dil:** HTML · **Lisans:** CC-BY-4.0

## Ne işe yarar?
Çince "高性价比人生指南" (Yüksek maliyet-etkililikli yaşam kılavuzu): uzun ömür ve hastalıktan korunmadan acil duruma, para biriktirmeden hukuki kırmızı çizgilere, işsizlik ve iş kazasından evlenip çocuk yapmaya, yurt dışına çıkmadan meslek öğrenmeye kadar 35 bölümde 785 madde. Her madde aynı kalıpla yazılır: maliyet (para/zaman/çaba), düz dille özet, araştırmanın ham rakamı, kanıt derecesi (A/B/C) ve kaynağı; kaynaklar yalnızca dergi makaleleri ile resmî belgelerdir, ikinci el aktarımlar kullanılmaz. Hukuk, sağlık sigortası ve sosyal güvenlik maddeleri Çin anakarasının yürürlükteki kurallarına göre yazılmıştır. Yazarın kendi ifadesiyle kitap bir görev listesi değil, seçmeli bir menüdür: "bir iki maddeyi almak yeter, çoğunu ben de yapamadım."

## Kullanım alanları
- Çince okuyabilen ve Çin'de yaşayan/çalışanlar için: işten çıkarma tazminatı, sağlık sigortası, ev kiralama, evlilik ve çocuk gibi konularda adım adım kontrol — kitaptaki maddelerin çoğu Çin'deki kuruma, belgeye ve süreye bağlıdır
- Belirli bir karar öncesi hızlı kontrol: "bu takviyeyi almalı mıyım", "arkadaşa kefil imzası atmalı mıyım", "CPR biliyor muyum" gibi sorularda önce ilgili bölümü açıp rakamı ve kaynağı görmek
- Aile hazırlık listeleri: acil durum ve ilk yardım (bölüm 13, 35), ev ilaçları (bölüm 34), yeni doğan öncesi/sonrası evrak, yaşlı ebeveyn ve vasiyet (bölüm 17, 25)
- Kitaptaki maddeleri tarayıp yapay zekâya sordurmak: `skills/life-decision-guide` becerisi Claude Code, Codex ve DeepSeek Harness'ta önce kitabı tarayıp bölüm/madde numarasıyla cevap verir, bulamazsa uydurmaz
- Başka ülke için benzer bir kılavuz yapmak isteyenler: tek tip madde kalıbı, kanıt derecelendirmesi ve doğrulama kayıtları bir şablon olarak kopyalanabilir
- Çevrimdışı okuma ve tekrar: PDF/EPUB/tek dosyalık HTML ve Anki kart paketi Release'ten ücretsiz iner; `selfcheck.html` sayfası hangi maddeleri yapmadığını işaretler

## Avantajlar
- Kanıt disiplini: 2.710 birincil kaynak bağlantısı (dergi DOI/PubMed, WHO/CDC/resmî istatistik), her maddenin doğrulama süreci `docs/核实记录/` altında dosyalanır; 90 madde "tartışmalı" diye işaretlenip karşı kanıtıyla verilir
- Maliyet şeffaflığı: her madde "neye mal oluyor, ne getiriyor" sorusunu cevaplar ve dört getiri aynı terazide tartılmaz — ömür, para, zaman/enerji ve özgürlük ayrı ayrı sayılır, kimler için geçerli olduğu (kendin / eş ve yakın akraba / arkadaş / yabancı) ayrıca belirtilir
- Dürüst çerçeve: yazar AI ile yazıldığını gizlemez (README'de Claude Code rozeti), maliyet-etkililik sıralamasının kendi yargısı olduğunu ve kendi ölçüsüne göre C sınıfı sayıldığını açıkça yazar, belirsiz rakamları "doğrulanacak" diye işaretler
- Gerçekten yaşayan bir kitap: 7 Eylül 2026'da açılıp ~3,5 ayda 79.800 yıldıza ulaştı, 35 bölüme ve 785 maddeye büyüdü; GitHub Actions her değişimde EPUB/PDF/HTML/Anki paketini otomatik yeniden üretir
- Açık lisans ve geniş türev ekosistemi: metin CC BY 4.0, kod (tarama sayfası, epidemik araçları, beceri) MIT; okurların yaptığı çeviriler (İngilizce/Rusça vb.), okuma siteleri, uygulamalar ve tarayıcı eklentileri repo'da listelenir
- Vaaz vermeyen ton: kendi kuralı "sakin ol, öğüt verme, ünlem kullanma"; faydacıl dili bilimsel makale özetinden çok bir kontrol listesidir

## Dezavantajlar
- Dil ve ülke kilidi en büyük engel: ana metin basitleştirilmiş Çince ve büyük kısmı Çin anakarası mevzuatına (iş hukuku, sigorta, ikamet, vergi, vize) dayanır; Türkiye'deki okur için hukuk/sosyal güvenlik maddeleri doğrudan uygulanamaz, ancak mantık yerel kuralla yeniden yazılırsa işe yarar. Tayvan'daki bir derginin uyarısı da aynı yöndedir: rakamı değil arkasındaki mantığı al, uygulamayı yerel kurala göre yap
- Kanıt derecesi kesinlik değildir: A sınıfı hem randomize deneyleri hem uzun süreli gözlemsel kohortları kapsar; yüzde çoğu göreli risktir (mutlak risk az verilir), birçok çalışma ABD/Avrupa popülasyonlarından gelir ve Çinli/Türk okura genellenmesi ayrı bir adımdır. Kendi yazarları da "A, rakamın kaynağı var demek, nedensel olduğu anlamına gelmez" der
- Maliyet-etkililik sıralaması özneldir: "son derece uygun / uygun / genel" etiketi yazarın yargısıdır; aynı güçlü kanıtlı madde (örn. pahalı bir aşı) düşük sıralanabilir, kanıtsız ama ucuz bir madde yüksek sıralanabilir. Tek liste halinde okunursa orantı duygusu bozulabilir
- Tıp ve hukuk yerine geçmez: yazar defalarca "doktor, avukat ve yerel kurumun sözü esastır" der; yine de 785 maddeli bir liste okurun ilaç, takviye veya dava kararını kendi kendine almasına zemin hazırlayabilir. Faydacı çerçeve (faydanın sana dönme olasılığı) bir değer tercihi taşır, bilimsel sonuç değil
- Tek yazar + yapay zekâ bakımı riski: politika maddeleri (sübvansiyon tutarları, vize kuralları, liste ve süreler) hızla eskir; madde numaraları yeni eklemelerle kayar, eski PDF kopyaları hızla bayatlar. Viral yayılım sırasında ücretsiz PDF'nin ücretli satıldığı, duyuru dolandırıcılığı yapıldığı haberleri çıktı; elektronik kitap platformundaki "resmî" sürümün (Guomai Kültür, Ekim 2026) ayrı olduğu okurca karıştırılabilir
- "Biliyorum ama yapamıyorum" sorunu çözülmez: yazar da envanterin çoğunu yapmadığını söyler; kitap bir bilgi aracıdır, alışkanlık değiştirme aracı değildir

## Repo sağlığı
- Son commit: 2026-12-21 · Yıldız: **79.800** · Fork: **7.075** · Açık issue: **15** · Son sürüm: **epub-latest** (yayımlanma 2026-09-18, otomatik güncellenen EPUB/PDF/HTML/Anki paketi) · Oluşturulma: 2026-09-07 · Arşivlenmemiş
- Değerlendirme: aktif — 7 Eylül 2026'da açıldı, ~3,5 ayda 79.800 yıldız ve bugün (21 Aralık 2026) taze commit; ancak yıldızların büyük kısmı GitHub dışından (WeChat/Weibo/Xiaohongshu/Bilibili üzerinden PDF yayılımı) geldi ve bakım tek yazara + Claude Code'a dayanıyor

## Best practices
- **Çin'de yaşıyorsan, belirli bir karardan önce:** Online tarama sayfasında maliyet "para yok" ve çaba "yok" filtreleriyle başla, ardından kanıt derecesine ve "kime yarar" sütununa bak; rakamı görmeden maddeyi 'yaptım' sayma
- **Belirli bir soruyu yapay zekâya sorduruyorsan:** `life-decision-guide` becerisini kur (Claude Code'da `~/.claude/skills/life-decision-guide/`, Codex/DeepSeek Harness'ta `~/.agents/skills/life-decision-guide/`), cevabın bölüm/madde atıfını kontrol et; beceri bulamadığı yerde "bulamadım" demelidir, kendi kafasından rakam üretmemelidir
- **Türkiye için uyarlıyorsan:** Madde kalıbını (maliyet / düz özet / ham rakam / kanıt derecesi / kaynak / uyarı) koru, ama hukuk, SGK ve belge maddelerini Resmî Gazete/e-Devlet gibi yerel birincil kaynaklarla baştan yaz; Çince maddedeki tutar ve süreleri aynen tercüme etme
- **Aile için acil hazırlık yapıyorsan:** Bölüm 13 (acil durumda önce ne yap) ve bölüm 35 (büyük afet hazırlığı) ile ev ilaçları bölümü 34'ü birlikte oku, `selfcheck.html` ve `docs/家庭应急装备清单.md` ile eksik listesini çıkar; sonra kendi şehrinin resmî uyarı kanallarını ekle
- **Paylaşırken güncelliğe dikkat et:** PDF/EPUB her gün değişir, eski kopyayı "en son sürüm" diye dağıtma; paylaşımda repo bağlantısını ve "CC BY 4.0, yazarı: Liu Yuhang" atfını ekle, ücretli PDF satışı yapan duyurulara kanma

## Alternatifler
- **geekan/HowToLiveLonger** — yalnızca uzun ömür ve sağlık isteyen, programcıya yönelik daha yaşlı bir öncül (2022); para/hukuk/evlilik gibi konular gerekince bu kitap tercih edilmeli
- **Cochrane, WHO ve ülke resmî kılavuzları (Türkiye'de Sağlık Bakanlığı/SGK)** — tıbbi bir kararda bu repo yerine birincil klinik kılavuz ve yerel mevzuat esas alınmalı; bu kitap orada yalnızca soru sormak için bir başlangıç noktasıdır
- **Topluluk çevirileri (İngilizce/Rusça/vb. `其他语言.md`)** — Çince okuyamıyorsan geçici çözüm olabilir, ancak çevirilerin geride kaldığı ve resmî metnin Çince olduğu unutulmamalı
- **Guomai Kültür resmî elektronik kitap sürümü (WeChat Reading)** — ücretli/platform sürümü isteyenler için; sözlük ve tarama işlevi gerekmiyorsa ücretsiz repo sürümü daha günceldir

## Karar özeti
- ✅ **Kullan:** Çince okuyabiliyorsan ve özellikle Çin'de yaşıyor/çalışıyorsan; bir sağlık, para veya hukuk sorusunda önce kanıtı ve maliyeti görmek istiyorsan; aynı kalıbı başka ülke için yerelleştirmek ya da yapay zekâ becerisine kaynak kitabı yapmak istiyorsan.
- ❌ **Kullanma:** Türkiye mevzuatına doğrudan uygulanacak bir rehber arıyorsan; doktora/avukata gitmeden ilaç, takviye veya dava kararı almak istiyorsan; eski bir PDF kopyasını güncel sanıyorsan ya da "tüm listeyi eksiksiz yapacağım" diyerek kendini görev baskısına sokuyorsan.
