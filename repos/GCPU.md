# GCPU — Modeli ve ajan çalışma alanlarını aynı GPU’da çalıştıran sistem

**Repo:** https://github.com/Generated-Computers/GCPU · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
GCPU, dil modelini ve ajanların çalışma alanını aynı NVIDIA ekran kartında tutan deneysel bir sistemdir. Ajan bir test çalıştırıp dosya değiştirirken işlemci ile kart arasında gidip gelmeyi azaltmayı hedefler. Kart üzerinde `bash`, Git, Python ve SQLite benzeri araçlar çalışır. Ağ veya gerçek süreç isteyen işler sınırlı bir ana makine işçisine gönderilebilir.

## Kullanım alanları
- Çok sayıda kısa ajan görevinin gecikmesini ölçmek.
- Aynı projeden hızlı çalışma dalları açmak.
- Model sunucusunun işlemci kullanımını araştırmak.
- GPU üzerindeki işletim ortamlarını incelemek.

## Avantajlar
- **Farklı bir mimari:** model, dosya ve araç aynı yerde kalıyor.
- **Çatallama ucuz:** değişmeyen dosya ve bağlam ortak kullanılıyor.
- **Bağımsız H100 sonucu paylaşılmış;** yalnız iyi A100 sayıları gösterilmiyor.
- **Yalnız GPU kipi:** ana makineye ihtiyaç duyan komut reddedilebiliyor; lisans Apache 2.0.

## Dezavantajlar
- **Başlıktaki hızlar genel değil:** 2,4 ve 130 kat gibi sonuçlar belirli A100 deneylerinden. A100'deki tek akış artışı H100'de tekrarlanmamış.
- **Windows sürücülerinde kilitlenme bildirilmiş:** açık test kaydı bazı kartlarda grafiğin durduğunu gösteriyor ([#5](https://github.com/Generated-Computers/GCPU/issues/5)).
- **Tam Linux değil:** yerel Git ve C derleyicisi deneysel; büyük `cargo` ve `npm` işleri için uygun değil.
- **Tek markaya bağlı:** NVIDIA CUDA ve yeterli ekran belleği gerekir.
- **Ağır yükte bekleme değişebilir:** 16 kullanıcıda sonraki parçaların gecikmesi vLLM'den daha dalgalı.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **376** · Fork: **44** · Açık issue/PR: **3** · Son commit: [2026-12-29](https://github.com/Generated-Computers/GCPU/commit/2587f8f8bdcc8f9240a2d1fc78649dea21313e57) · Son sürüm: [python-3.12-sm80-3](https://github.com/Generated-Computers/GCPU/releases/tag/python-3.12-sm80-3) (2026-12-18) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/Generated-Computers/GCPU)
- Değerlendirme (2026-12-30): **deneysel ve aktif** — 9 Aralık 2026'da açıldı, son değişiklik 29 Aralık. Belgeler ve sınır notları incelendi, donanımda denenmedi.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Kendi kartın ve sürücün için önce #5'teki uyumluluk sonuçlarını kontrol et.
- **Senaryo:** Ölçüm → **Nasıl kullanılır:** Aynı model, istem ve ajan sayısıyla ilk yanıtı, sonraki dalgalanmayı ve belleği birlikte karşılaştır.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Ağ gerektirmeyen görevde yalnız GPU kipini kullan, işlemler reddedildiğinde kapsamı sessizce genişletme.

## Alternatifler
- **vLLM** — Yalnız dil modeli sunucusu gerekiyorsa.
- **Docker** — Bütün Linux araçları ve yaygın yalıtım istiyorsan.
- **Uzak geçici sanal makine** — Ajan işlerini kartından ayırman daha önemliyse.

## Karar özeti
- ✅ **Kullan:** Uygun NVIDIA sunucun varsa ve kısa ajan işlerinin mimari maliyetini araştırıyorsan.
- ❌ **Kullanma:** Üretimde kararlı hizmet, tam Linux geliştirme ortamı veya farklı ekran kartı desteği gerekiyorsa.
