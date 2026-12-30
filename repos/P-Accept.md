# P-Accept — makale taslağını kabul edilmiş çalışmalarla karşılaştıran değerlendirme aracı

**Repo:** https://github.com/mikutyan4/P-Accept · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
P-Accept varsayılan olarak hedef konferansın önceki yıl kabul ettiği on benzer makaleyi seçer. Kimlik bilgilerini çıkarıp taslağı bu çalışmaların arasına karıştırır ve sıralamadan bir kabul olasılığı tahmin eder.

Veri kaynağı belgesinde birincil kayıtlarla ek üstverinin nereden geldiği ayrılıyor. Kör değerlendirme testlerinde yapay örnekteki ipuçlarını kaldırma ve bilerek bırakılan bilgiyi yakalama kontrolleri var. Bunlar gerçek bir PDF içindeki her kimlik izinin temizlendiğini kanıtlamaz. İlgili dosyalar — [DATA_SOURCES.md](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/DATA_SOURCES.md) ve [tests/test_blind.py](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/tests/test_blind.py).

**Kurulum notu.** [pyproject.toml](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.10`. Bağımlılık bildiriminde `pymupdf`, `pillow`, `numpy`, `scipy` ve `scikit-learn` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/mikutyan4/P-Accept/tree/f947857460806b6e47db903321adbf8ef38fa016) GitHub tarafından listelenen 351 dosyanın 13 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (87), `src/` (50) ve `figures/` (49). `tests/` altında en sık görülen uzantıların dağılımı 87 `.py`. Test adlandırmasına uyan 88 kaynak dosyası arasında [tests/test_blind.py](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/tests/test_blind.py) ve [tests/test_wizard.py](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/tests/test_wizard.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/tests.yml](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/.github/workflows/tests.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Karşılaştırma havuzunun yılı ve konferansı, çalışmanızın değerlendirme ölçütlerini etkiler. İlgili alanda daha yeni bir deney standardı oluşmuşsa eski kabul örneklerinden çıkarılan önerileri güncel çağrı metniyle yeniden karşılaştırın.

Bir öneriyi kabul etmeden önce taslağın hangi tablosunu veya hangi bölümünü değiştireceğinizi yazın. Yalnızca daha güçlü bir anlatım isteyen ancak dayanak gösteremeyen öneriler için önce bir alan uzmanına danışın.

## Kullanım alanları
- ICLR başvurusu öncesinde taslağı değerlendirmek.
- Deney bölümündeki eksikleri belirlemek.
- Revizyon önceliklerini ortak yazarlarla tartışmak.

## Avantajlar
- Karşılaştırma için gerçek makaleler kullanır.
- Yerel arayüz PDF ve Markdown taslaklarını açar.
- Taslak ve rapor yan yana incelenebilir.

## Dezavantajlar
- Seçilen makalelerin konuya yakınlığı sıralamayı etkiler.
- Geçmiş yılın sonuçları yeni hakem kararlarını garanti etmez.
- Yerel arayüz kullanırken bile uzak model taslağı işleyebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.910** · Fork: **115** · Açık issue/PR: **7** · Son commit: [2026-12-28](https://github.com/mikutyan4/P-Accept/commit/e57971e214e00259765cd44bee59c7adf29bfc64) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/mikutyan4/P-Accept)
- Değerlendirme (2026-12-27): aktif. README v4.2’yi anlatıyor, GitHub sürümü yayımlanmamış.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/mikutyan4/P-Accept/commits/f947857460806b6e47db903321adbf8ef38fa016/) 2026-12-27 ile 2026-12-29 arasındaki 3 ayrı güne dağılıyor. Bunların 7 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-29 · 544b614](https://github.com/mikutyan4/P-Accept/commit/544b6141967ab6fd3d5f087c7b0952ac41bf0656) — 2 dosyada 70 satır eklenmiş, 5 satır silinmiş. Değişen dosyalar — `tests/test_wrapped_bibliography.py` ve `src/p_accept/blind.py`.

- [2026-12-28 · 32aed75](https://github.com/mikutyan4/P-Accept/commit/32aed756228dd29fd1cdd3b603bf76781b0f9c5c) — 9 dosyada 205 satır eklenmiş, 69 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/test_gui_backend.py` ve `src/p_accept/gui/static/js/app.js`.

- [2026-12-28 · 59edfc7](https://github.com/mikutyan4/P-Accept/commit/59edfc7d04adefa69228e3a5803b12ac55df4e30) — 2 dosyada 64 satır eklenmiş, 22 satır silinmiş. Değişen dosyalar — `src/p_accept/gui/files.py` ve `tests/test_gui_backend.py`.

## Best practices

**Yanıtın dayanağını izleme**

P-Accept için yöntem adı, veri kümesinin kapsamı ve taslağın hiç ölçmediği bir performans iddiası iyi kontrol noktalarıdır. İncelemede kullanacağınız kısa metnin üç özelliğini önceden yazın. Değişmemesi gereken bir olgu, yorum yapılabilecek bir görüş ve kaynakta hiç geçmeyen bir iddia seçin. İlkinde tam doğruluk, ikincisinde gerekçenin anlaşılır olması, üçüncüsünde ise bilginin eksik olduğunun belirtilmesi gerekir. Aynı ölçüyü üçüne birden uygulamak akıcı bir cevabı olduğundan güvenilir gösterebilir.

Hakemlikte sıralama başarısıyla kabul ihtimalini ayırın. Örneğin README’de ICLR 2025 deneyi için bildirilen 0,723 AUC, belirli bir makalenin yüzde 72,3 olasılıkla kabul edileceğini söylemez. Bu ölçü modelin iki sınıfı sıralamada ne kadar iyi ayırdığıyla ilgilidir. Kendi taslağınızda bir puan artışı gördüğünüzde hangi kanıtın güçlendiğini sorun. Eklenen yeni karşılaştırmayı, düzeltilen deney tasarımını ve yalnız yazım biçimini değiştiren düzenlemeleri ayrı not edin.

- **Senaryo:** Ön kontrol → **Nasıl kullanılır:** Önizlemede formüllerin doğru okunduğunu kontrol edin.
- **Senaryo:** Konu uyumu → **Nasıl kullanılır:** Karşılaştırma kümesinde aynı problemi ele alan makaleleri sayın.
- **Senaryo:** Revizyon → **Nasıl kullanılır:** Rapordaki her deney eleştirisini ilgili tabloyla karşılaştırın.

**Uygulama örneği.** Aynı makalenin bir kopyasında ekleri harfle, diğerinde numarayla işaretleyin. Katkı ve deneyler aynı kalırken değerlendirme değişirse önce metin ayrıştırmasını inceleyin. Kaynakçadaki satır kaymaları veya eklerdeki teknik ayrıntılar ana gövdeye karışmış olabilir. Ardından gerçek bir eksikliği, örneğin karşılaştırma yönteminin veri bölmesini açıklamadığınızı, giderin. Bu iki değişikliğin etkisini ayrı okumak puanın neye duyarlı olduğunu gösterir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/mikutyan4/P-Accept/blob/f947857460806b6e47db903321adbf8ef38fa016/CONTRIBUTING.md).

## Alternatifler
Semantic Scholar ile karşılaştırma grubunu kendiniz oluşturabilir, OpenReview üzerinden hakemlerin hangi gerekçeleri kullandığını okuyabilirsiniz. P-Accept bu okumadan önce taslağın zayıf görünen bölümlerini seçmeye yardımcı olabilir. İki hakemin aynı konuya farklı ağırlık vermesi tek puanla alınan yayın kararının neden kırılgan olduğunu gösterir.

- **OpenReview** — yayımlanmış hakem görüşlerini doğrudan incelemek için.
- **Semantic Scholar** — ilgili çalışmaları elle seçmek için.

## Karar özeti
- ✅ **Kullan:** Başvuru öncesinde karşılaştırmalı geri bildirimle taslağını geliştirmek istiyorsan.
- ❌ **Kullanma:** Kesin bir kabul kararı veya bağımsız uzman değerlendirmesi gerekiyorsa.
