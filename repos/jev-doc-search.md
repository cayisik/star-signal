# jev-doc-search — Uzun PDF'lerde sorunun cevabının bulunduğu sayfayı bulan, vektör veritabanı kullanmayan açık kaynak örnek proje

**Repo:** https://github.com/VectifyAI/jev-doc-search · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?

300 sayfalık bir raporun hangi sayfasının bir soruyu yanıtladığını bulur; vektör veritabanı veya embedding (metni sayısal vektöre çevirme) kullanmaz. PageIndex belgeyi bölüm → alt bölüm → sayfa şeklinde ağaca dönüştürür; Jev (TypeSafe'in çıktı üretmeyen, sadece seçim yapan modeli) her adımda "hangi dal?" diye çoktan seçmeli karar verir ve ağaçta aşağı iner. Repo bir kütüphane değil, iki çalıştırılabilir script'lik bir referans uygulamasıdır.

**Kurulum notu.** [requirements.txt](https://github.com/VectifyAI/jev-doc-search/blob/7b1008c437c8c9a88da8a427a76052fb0454977a/requirements.txt) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `pageindex`, `typesafe-sdk`, `tiktoken` ve `pypdf` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/VectifyAI/jev-doc-search/tree/7b1008c437c8c9a88da8a427a76052fb0454977a) GitHub tarafından listelenen 12 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `assets/` (5). `assets/` altında en sık görülen uzantıların dağılımı 3 `.gif` ve 2 `.png`.

## Kullanım alanları

- Yıllık finansal raporlarda (10-K vb.) belirli bir sayının/verginin bulunması
- Uzun sözleşme, mevzuat veya teknik dokümanda sayfa düzeyinde alıntılı arama
- Çalışan el kitabı, ürün dokümantasyonu gibi tek dokümanlı soru-cevap demoları
- RAG (arama destekli üretim) hattı kurmadan "tree search" fikrini öğrenmek/prototip yapmak
- Vektör altyapısı işletmek istemeyen ekipler için hafif arama denemesi
- Sayfa atfı (citation) gerektiren denetlenebilir arama çıktısı üretimi

## Avantajlar

- Kurulumu çok basit: iki script, birkaç bağımlılık; vektör DB/embedding altyapısı yok
- Çok uzun belgelerde çalışır: 318 sayfalık Citigroup 10-K'da test edilmiş ve doğru sayfa bulunmuş
- Sayfa düzeyinde sonuç + olasılık skoru verir; hangi sayfada neden durduğu izlenebilir
- Jev çok ucuz: giriş tokeni milyon başına ~$0.042, çıktı ücretsiz — maliyet neredeyse önemsiz
- Beam search (birden fazla ihtimali takip etme) + Noul ile doğrulama gibi sağlamlaştırma desenleri kodda hazır
- Apache-2.0 lisansı esnek; kodu kendi projene rahatça uyarlayabilirsin

## Dezavantajlar

- Kütüphane/Demo'dan üretime geçiş sana kalıyor: pip ile kurulacak paket yok, test ve CI yok
- İki ücretli üçüncü taraf API'ye bağımlı: PageIndex (bulut) + TypeSafe Jev; tamamen yerel/offline çalışmaz
- Tek doküman odaklı; 1000+ dokümanlı korpus araması bu yaklaşımın ölçek sınırı (topluluk analizleri de bunu doğruluyor)
- Repo çok genç (Eylül 2026'da açıldı, 21 commit, release yok) — API ve model sürüm değişikliği riski yüksek
- Jev metin üretemez; bulunan sayfadan nihai cevabı yazmak için ayrıca bir LLM'e ihtiyacın olur
- Bağımsız bir testte Jev'in doğruluğu sınır modellere göre geride (72.5% vs ~84%) — zor sorularda yanlış sayfa riski var

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **172** · Fork: **10** · Açık issue/PR: **0** · Son commit: **2026-10-02** · Son sürüm: **yok** · Son push: 2026-10-03 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit 2026-10-02 ve son push 2026-10-03; 30 gün eşiği aşılmış ama 90 gün içinde, release yok ve açık issue 0.

**Geliştirme geçmişi.** [Ana dalda incelenen 21 kayıt](https://github.com/VectifyAI/jev-doc-search/commits/7b1008c437c8c9a88da8a427a76052fb0454977a/) 2026-09-30 ile 2026-10-02 arasındaki 3 ayrı güne dağılıyor. Bunların 2 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

## Best practices

- **Senaryo:** Uzun tek PDF'de soru-cevap → **Nasıl kullanılır:** İlk soruda PDF'i yükle, dönen `doc_id`'yi sakla; sonraki sorularda PDF yerine `doc_id` ver — yeniden indeksleme maliyetinden kaçınırsın
- **Senaryo:** Kısa belge (<30-50 sayfa) → **Nasıl kullanılır:** `tree_search.py` yerine `page_search.py` (düz arama) kullan; daha az API çağrısı, daha az kırılma noktası
- **Senaryo:** Kendi ürününe entegrasyon → **Nasıl kullanılır:** Kodu kopyalamak yerine desenleri al: PageIndex ile indeks kur, "her seviyede küçük Choice + beam K + Noul doğrulaması" akışını kendi LLM'inle uygula
- **Senaryo:** Hassas finansal dokümanda yüksek isabet → **Nasıl kullanılır:** `tree_search.py` içindeki `BEAM` (dal genişliği) ve `VERIFY_MIN` (0.5 kabul eşiği) sabitlerini yükselt; isabet artar, maliyet/gecikme biraz oynar
- **Senaryo:** Nihai kullanıcıya cevap metni → **Nasıl kullanılır:** Arama sonucu sana sayfa verir; bulunan sayfayı (README'deki gibi) bir LLM'e verip cevabı ondan yazdır — iki aşamalı akış kur

**Uygulama örneği.** Önsöz yüzünden basılı sayfa numarasıyla PDF sırası farklı bir belge seçin. Aynı terimi hem içindekilerde hem ilgili bölümde aratın. Doğru sayfaya ulaşmak için yalnız başlık eşleşmesiyle yetinmeyip yanıtı destekleyen cümleyi açın.

İlgili kaynak — [page_search.py](https://github.com/VectifyAI/jev-doc-search/blob/7b1008c437c8c9a88da8a427a76052fb0454977a/page_search.py).

## Alternatifler

- **PageIndex tek başına / pageindex-mcp (39k yıldız, MIT)** — ağaç indekslemeyi isteyip Jev yerine kendi LLM'inle arama yapacaksan
- **LlamaIndex / LangChain + vektör DB** — çok sayıda dokümanlı korpus aramasında standart ve olgun çözüm
- **Uzun bağlamlı LLM'e doğrudan "dokümanı oku" vermek** — belge bağlam penceresine sığıyorsa altyapısız en basit yol
- **Mafin 2.5 (VectifyAI bulut ürünü, FinanceBench'te %98.7)** — kod yazmadan, ücretli ama üretime hazır finansal belge soru-cevap
- **Klasik BM25/anahtar kelime araması** — tam eşleşme yeterliyse en hızlı ve en şeffaf seçenek

## Karar özeti

- ✅ **Kullan:** Tek uzun PDF üzerinde sayfa düzeyinde, izlenebilir arama istiyorsan; vektör altyapısı kurmak istemiyorsan; tree-search yaklaşımını somut kodla öğrenmek/prototiplamak istiyorsan; iki API'nin ücretini sorun etmiyorsan
- ❌ **Kullanma:** Çok dokümanlı (korpus) arama, tamamen yerel/offline gizlilik, üretim SLA'sı veya kurumsal destek arıyorsan; bakımlı bir pip kütüphanesi bekliyorsan; güncel tutulmayı garanti görmen gerekiyorsa
