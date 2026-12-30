# NemoSand — DeepSeek’in koşullu belleğini NemoChonk’a bağlayan deneysel araştırma aracı

**Repo:** https://github.com/RNA4219/NemoSand · **Dil:** Python · **Lisans:** MITNC-1.0

## Ne işe yarar?
NemoSand, DeepSeek’in sözcük dizilerine göre kayıt arayan Engram tablosunu ağırlıkları sabit tutulan NemoChonk modeline bağlar. İki model metni farklı parçalara ayırdığı için ortak bayt dizilerini kullanarak aralarında eşleme kurar.

Özet ölçüm dosyasıyla geçit kodunu yan yana inceleyin. Eşik uygulanması ve aşamalı zamanlama farklı işlevlere ayrılmış. Etkin satır sayısının değiştiği iki koşuda süreyi doğrudan karşılaştırmak yerine hangi koşulda kaç bellek kaydına gerçekten başvurulduğunu belirtin. İlgili dosyalar — [results/summary_metrics.json](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/results/summary_metrics.json) ve [src/engram_graft/gating.py](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/src/engram_graft/gating.py).

**Kurulum notu.** [pyproject.toml](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.10`.

**Depo yapısı.** [İncelenen sürümde](https://github.com/RNA4219/NemoSand/tree/7a3903452055d2e687830d4bf6d5c79ad57c23a6) GitHub tarafından listelenen 107 dosyanın 6 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `results/` (82), `src/` (7) ve `patches/` (3). `results/` altında en sık görülen uzantıların dağılımı 52 `.json`, 26 `.tsv` ve 4 `.csv`. Test adlandırmasına uyan 2 kaynak dosyası arasında [tests/test_training.py](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/tests/test_training.py) ve [tests/test_engram_graft.py](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/tests/test_engram_graft.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/.github/workflows/ci.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Sık kullanılan satırlar önbellekteyken alınan ölçümleri yeni bir soru grubuyla tekrarlayın. Disk erişiminin etkisi böyle daha görünür olur.

Aynı modelle sık sorulan bir cümleyi ve daha önce görülmeyen bir cümleyi karşılaştırın. İki soruda eşleşen satır sayısı farklıysa toplam gecikmeyi tek başına yorumlamayın.

## Kullanım alanları
- Farklı model mimarileri arasında bellek aktarımını araştırmak.
- Ortak sözcük parçalarının eşleşmesini ölçmek.
- Diskten tablo okumanın gecikmesini ölçmek.
- Bellek açık ve kapalıyken yanıtları karşılaştırmak.

## Avantajlar
- İki GGUF dosyasını da değiştirmeden çalışır.
- Eksik UTF-8 karakteri tamamlanana kadar aramayı erteler.
- Eğitim betiği ve doğrulama sonuçları depoda bulunur.
- Karıştırılmış tablo satırlarıyla kontrol deneyi sunar.

## Dezavantajlar
- Yalnızca kaynak tablo 208,9 GB yer kaplar. Model dosyaları ayrıca indirilir.
- Deneyde yamalı bir llama.cpp derlemesi kullanılıyor.
- Satırları karıştırmak hem kapıyı hem değeri değiştirir. Sonuç tek başına bilgi aktarımını kanıtlamaz.
- Özel MITNC-1.0 lisansının ikinci bölümü Claude ile ilgili kullanım kısıtları içerir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **322** · Fork: **14** · Açık issue/PR: **1** · Son commit: [2026-12-24](https://github.com/RNA4219/NemoSand/commit/7a3903452055d2e687830d4bf6d5c79ad57c23a6) · Son sürüm: [v0.2.1](https://github.com/RNA4219/NemoSand/releases/tag/v0.2.1) (2026-12-24) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/RNA4219/NemoSand)
- Değerlendirme (2026-12-27): aktif, deneysel. Belgelenen ölçümler belirli bir model çiftine ait.

**Geliştirme geçmişi.** [Ana dalda incelenen 10 kayıt](https://github.com/RNA4219/NemoSand/commits/7a3903452055d2e687830d4bf6d5c79ad57c23a6/) 2026-12-20 ile 2026-12-24 arasındaki 3 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-24 · 7a39034](https://github.com/RNA4219/NemoSand/commit/7a3903452055d2e687830d4bf6d5c79ad57c23a6) — 18 dosyada 841 satır eklenmiş, 313 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `scripts/activation_data.py` ve `tests/test_engram_graft.py`.

- [2026-12-21 · 8daeed4](https://github.com/RNA4219/NemoSand/commit/8daeed473b134b5d449faa974084494052331878) — 16 dosyada 1779 satır eklenmiş, 296 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `patches/llama_cpp_b13522/nemochonk.cpp.diff` ve `scripts/train_m5_kl_adapter.py`.

- [2026-12-21 · 4f15318](https://github.com/RNA4219/NemoSand/commit/4f1531862a05c472d24be6c67536155f7460ff23) — 1 dosyada 17 satır eklenmiş, 3 satır silinmiş. Değişen dosyalar — `README.md`.

## Best practices

**Deney sonuçlarını okuma**

NemoSand tarafında bellek satırını bulma süresiyle o satırın model sonucuna katılma süresini ayrı değerlendirin. Yayımlanan bir hız değerini yeniden yorumlarken önce ölçümün nerede başlayıp bittiğini çizin. Verinin hazır duruma gelmesi, işlem birimine aktarılması, asıl hesap ve sonucun geri alınması ayrı maliyetlerdir. Bir tabloda yalnız hesap süresi, diğerinde bütün bu aşamalar varsa sayıları bölerek hızlanma oranı üretmek anlamlı olmaz. Girdi boyutunu ve kullanılan sayısal hassasiyeti sonuçla birlikte kaydedin.

Örnek bir zaman bütçesinde hazırlığın sekiz, hesabın iki milisaniye sürdüğünü varsayın. Hesabı iki kat hızlandırdığınızda toplam süre ondan dokuz milisaniyeye iner. Buradaki rakamlar yöntemi göstermek içindir. Kendi karşılaştırmanızda aynı çıktının elde edildiğini ve hatanın kabul ettiğiniz sınırda kaldığını ayrıca doğrulayın. Isınma etkisini görmek için ilk ölçümü ayırın. Sonraki tekrarların ortancasını ve en yavaş örneğini yan yana verin. Özellikle bir sonraki gözleme zamanında yanıt vermek gerekiyorsa seyrek ama uzun gecikmeler ortalamanın gizlediği temel sınırlama olabilir.

- **Senaryo:** Temel ölçüm → **Nasıl kullanılır:** `alpha = 0` ile çıktı puanlarını yamasız modelle karşılaştırın.
- **Senaryo:** Gecikme → **Nasıl kullanılır:** Aynı girdiyi soğuk ve sıcak önbellekle çalıştırıp süreleri ayrı raporlayın.
- **Senaryo:** Doğruluk → **Nasıl kullanılır:** Aynı soru kümesini bellek kapalı, açık ve satırlar karıştırılmış halde puanlayın.

**Uygulama örneği.** Türkçe karakter içeren kısa bir sözcüğü iki modelin nasıl böldüğünü yan yana yazın. İlk parçanın sonunda tamamlanmamış bir karakter varsa belleğe ne zaman başvurulduğunu işaretleyin. Aynı soruyu bellek kapalı, doğru satırlar açık ve satırlar karıştırılmış durumda değerlendirin. Son iki sonuç birbirine yakınsa kazancı doğru bilginin bulunmasına bağlamak zorlaşır. Önbellek ısınmasını ayrı bir süre ölçümüyle izleyin.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/RNA4219/NemoSand/blob/7a3903452055d2e687830d4bf6d5c79ad57c23a6/CHANGELOG.md).

## Alternatifler
Bir belgeyi güncel tutmak istiyorsanız Haystack ile yönetilen arama dizini kaynağı değiştirmeyi kolaylaştırabilir. Tek modelin taban hızını anlamak için llama.cpp daha sade bir karşılaştırmadır. NemoSand’in araştırdığı soru farklı modelin koşullu belleğinden taşınan bilginin katkısıdır. Deney sonuçlarını değerlendirirken bu üç hedefi ayrı tutun.

- **llama.cpp** — tek bir GGUF modeliyle standart çıkarım için.
- **Haystack** — bilgiyi aranabilir belgelerden getirmek için.

## Karar özeti
- ✅ **Kullan:** Model belleği aktarımını kontrollü deneylerle araştıracak donanımın varsa.
- ❌ **Kullanma:** Hazır bir sohbet uygulaması veya doğrulanmış doğruluk artışı arıyorsan.
