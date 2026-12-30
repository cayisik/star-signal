# universal-brain — Beş tür beyin kaydından ortak bir modelle özellik çıkarma

**Repo:** https://github.com/facebookresearch/universal-brain · **Dil:** Jupyter Notebook · **Lisans:** MIT

## Ne işe yarar?
Universal Brain Model, Meta araştırmacılarının beş farklı beyin kayıt türünü okuyabilen ortak modelidir: EEG, MEG, iEEG, fMRI ve fNIRS. Kaydı sayısal özelliklere çevirir; araştırmacı bunların üzerine uyaran, hareket veya yaş grubu tahmini gibi küçük bir model kurar. Düşünce okuyan hazır bir uygulama değildir. Colab defterleri ve CPU'da çalışan küçük bir model var.

## Kullanım alanları
- EEG veya MEG kaydından uyaran türünü ayırmak.
- ECoG ile kavrama kuvvetini tahmin etmeyi denemek.
- Az etiketli beyin verisinde hazır özellik kullanmak.
- NeuralBench'te kendi yöntemini karşılaştırmak.
- Kendi araştırma verinle ön eğitim denemek.

## Avantajlar
- **Beş cihaz tek yaklaşımda:** farklı kayıt türleri için ayrı giriş katmanı hazır.
- **Başlaması kolay:** Tiny model ve 33 MB'lık iEEG örneği CPU'da çalışabiliyor.
- **Ağırlıklar indirilebilir:** dört boy yayımlanmış ve giriş istemiyor.
- **Geniş karşılaştırma:** ekip 74 görev ve 60 model arasında her cihazda birinci olduğunu bildiriyor.
- **Ön eğitim ayarları açık** ve kod MIT lisanslı.

## Dezavantajlar
- **Ticari ağırlık kullanımı yasak:** kod MIT, ama ağırlıklar CC BY-NC 4.0.
- **fMRI kurulumu bozulabiliyor:** dış atlas dosyası değiştiği için önbelleksiz makinede yükleme hatası bildirilmiş ([#23](https://github.com/facebookresearch/universal-brain/issues/23)).
- **Sessiz veri hataları açık:** kısa bir NaN bölümü bütün çıktıyı bozabiliyor ([#17](https://github.com/facebookresearch/universal-brain/issues/17)); konumsuz kanal sıfıra dönebiliyor (#25).
- **33 saniye ve altı EEG/MEG kayıtlarında sorun** bildirilmiş (#27).
- **Yayımlanan ağırlıklar tam model değil:** v0.1 eğitim verisinin alt kümesini kullanıyor, büyük model henüz yok.
- **Python 3.12+ ister;** 3.15'te bağımlılık sorunu var. Tıbbi tanı için doğrulanmamış.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.872** · Fork: **264** · Açık issue/PR: **18** · Son commit: [2026-12-26](https://github.com/facebookresearch/universal-brain/commit/57091e4458ab1a97f2507bd05e66a4dfb182b212) · Son sürüm: [v0.1.1](https://github.com/facebookresearch/universal-brain/releases/tag/v0.1.1) (2026-12-09) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/facebookresearch/universal-brain)
- Değerlendirme (2026-12-30): **aktif araştırma** — 9 Aralık 2026'da açıldı, son değişiklik 26 Aralık. Açık kayıtlar veri hazırlamada dikkat gerektiriyor. Belgeler incelendi, model çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Python 3.12 ile küçük iEEG defterini çalıştır; fMRI'yi atlas sorunu çözülünce dene.
- **Senaryo:** Veri kontrolü → **Nasıl kullanılır:** Modele vermeden NaN, kısa kayıt, eksik konum ve örnekleme hızını kendin denetle.
- **Senaryo:** Doğru değerlendirme → **Nasıl kullanılır:** Aynı kişinin kayıtlarını eğitim ve test arasında bölme; basit doğrusal modelle karşılaştır.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Kullandığın ağırlık sürümünü sabitle ve ticari olmayan lisansı yaz.

## Alternatifler
- **MNE-Python** — EEG/MEG temizleme ve klasik analiz yapacaksan.
- **Nilearn** — fMRI istatistiği ve görselleştirme gerekiyorsa.
- **Küçük, göreve özel model** — Yeterli etiketli verin varsa ve açıklanabilirlik önemliyse.

## Karar özeti
- ✅ **Kullan:** Farklı beyin kayıtlarında özellik aktarımını araştırıyor ve veriyi dikkatle doğrulayabiliyorsan.
- ❌ **Kullanma:** Ticari ürün, tıbbi tanı veya kişinin düşüncesini okuyan hazır bir sistem arıyorsan.
