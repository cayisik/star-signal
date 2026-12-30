# universal-brain — Beş tür beyin kaydından ortak bir modelle özellik çıkarma

**Repo:** https://github.com/facebookresearch/universal-brain · **Dil:** Jupyter Notebook · **Lisans:** MIT

## Ne işe yarar?
Universal Brain Model, Meta araştırmacılarının beş farklı beyin kayıt türünü okuyabilen ortak modelidir: EEG, MEG, iEEG, fMRI ve fNIRS. Kaydı sayısal özelliklere çevirir; araştırmacı bunların üzerine uyaran, hareket veya yaş grubu tahmini gibi küçük bir model kurar. Düşünce okuyan hazır bir uygulama değildir. Colab defterleri ve CPU'da çalışan küçük bir model var.

Model beyin kaydını doğrudan "düşünce" metnine dönüştürmez. Önce kaydı kısa parçalara ayırır; EEG'de bir parça, kanalın yarım saniyesidir. Sonra bu parçaları sayısal özelliklere çevirir. Asıl araştırma sorusu için üstüne küçük bir sınıflandırıcı kurulur. Örneğin defter, dört ses veya görsel uyarandan hangisinin verildiğini ayırmayı dener.

Ön eğitimde maskelenmiş beyin sinyalini tamamlama ve kişinin gördüğü ya da duyduğu içeriği tahmin etme birlikte kullanılmış. Bu, bir kişinin serbest düşüncesini okuduğu anlamına gelmez.

## Kullanım alanları
- EEG veya MEG kaydından uyaran türünü ayırmak.
- ECoG ile kavrama kuvvetini tahmin etmeyi denemek.
- Az etiketli beyin verisinde hazır özellik kullanmak.
- NeuralBench'te kendi yöntemini karşılaştırmak.
- Kendi araştırma verinle ön eğitim denemek.
- Farklı cihaz kullanan araştırmaları ortak ölçüm düzeninde incelemek.
- Küçük modelin yaş, uyaran veya hareket görevine uygun olup olmadığını eğitim öncesi görmek.
- Aynı deneye katılan farklı kişilerde ortak görünen beyin tepkilerini sınıflandırıcı kurmadan önce karşılaştırmak.

## Avantajlar
- **Beş cihaz tek yaklaşımda:** farklı kayıt türleri için ayrı giriş katmanı hazır.
- **Başlaması kolay:** Tiny model ve 33 MB'lık iEEG örneği CPU'da çalışabiliyor.
- **Ağırlıklar indirilebilir:** dört boy yayımlanmış ve giriş istemiyor.
- **Geniş karşılaştırma:** ekip 74 görev ve 60 model arasında her cihazda birinci olduğunu bildiriyor.
- **Ön eğitim ayarları açık** ve kod MIT lisanslı.
- **Her cihaz için veri ölçüsü yazılmış:** örnekleme hızı, filtre, pencere ve kanal konumu tabloda verilmiş. Kendi kaydını modele vermeden önce hangi ön işlemin beklendiğini görüyorsun.
- **Defterler farklı soruları gösteriyor:** uyaran sınıflandırma, kavrama gücü ve yaş grubu gibi örnekler tek modelin aynı biçimde kullanılmadığını açıkça anlatıyor.
- **Sürümü sabitlenebiliyor:** `revision` seçeneği ve yayımlanmış ağırlık adıyla araştırmada sonradan değişen modeli kullanmaktan kaçınabilirsin.
- **Boyut seçimi var:** 1,6 milyon parametrelik kodlayıcıdan 85 milyona kadar dört yayımlanmış seçenek, sınırlı donanımda önce küçük deneme yapmaya izin veriyor.
- **Hata bildirimleri araştırmacıya yararlı:** kısa kayıt, kayıp konum ve tekrar yazılan dosya gibi örnekler, yalnız kurulum çalıştı diye veriyi doğru sanmamak gerektiğini gösteriyor.

## Dezavantajlar
- **Ticari ağırlık kullanımı yasak:** kod MIT, ama ağırlıklar CC BY-NC 4.0.
- **fMRI kurulumu bozulabiliyor:** dış atlas dosyası değiştiği için önbelleksiz makinede yükleme hatası bildirilmiş ([#23](https://github.com/facebookresearch/universal-brain/issues/23)).
- **Sessiz veri hataları açık:** kısa bir NaN bölümü bütün çıktıyı bozabiliyor ([#17](https://github.com/facebookresearch/universal-brain/issues/17)); konumsuz kanal sıfıra dönebiliyor (#25).
- **33 saniye ve altı EEG/MEG kayıtlarında sorun** bildirilmiş (#27).
- **Yayımlanan ağırlıklar tam model değil:** v0.1 eğitim verisinin alt kümesini kullanıyor, büyük model henüz yok.
- **Python 3.12+ ister;** 3.15'te bağımlılık sorunu var. Tıbbi tanı için doğrulanmamış.
- **Kanal konumu ciddi hata kaynağıdır:** belgeyle koddaki koordinat düzeni konusunda düzeltme kaydı bulunuyor (#37). Yanlış konum, iyi görünen puanı bilimsel olarak anlamsız yapabilir.
- **Kişi bazında sızıntı kolay kaçar:** aynı katılımcıdan alınan farklı saniyeleri eğitim ve teste ayırmak, model yeni insanlarda iyiymiş izlenimi verebilir.
- **Eğitim yükü yayımlanan küçük deneyden çok daha büyük:** 113 bin saatlik ön eğitim, küçük laboratuvarın sonucu yeniden üretmesini sınırlar; hazır ağırlıkları incelemek ile eğitimi tekrar etmek aynı şey değildir.
- **CPU defteri klinik ölçeği temsil etmez:** birkaç dakikalık küçük örnek öğrenmek için uygun, ama yeni cihazda güvenilir sonuç için daha fazla kişi, dış veri ve bağımsız tekrar gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.872** · Fork: **264** · Açık issue/PR: **18** · Son commit: [2026-12-26](https://github.com/facebookresearch/universal-brain/commit/57091e4458ab1a97f2507bd05e66a4dfb182b212) · Son sürüm: [v0.1.1](https://github.com/facebookresearch/universal-brain/releases/tag/v0.1.1) (2026-12-09) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/facebookresearch/universal-brain)
- Değerlendirme (2026-12-30): **aktif araştırma** — 9 Aralık 2026'da açıldı, son değişiklik 26 Aralık. Açık kayıtlar veri hazırlamada dikkat gerektiriyor. Belgeler incelendi, model çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Python 3.12 ile küçük iEEG defterini çalıştır; fMRI'yi atlas sorunu çözülünce dene.
- **Senaryo:** Veri kontrolü → **Nasıl kullanılır:** Modele vermeden NaN, kısa kayıt, eksik konum ve örnekleme hızını kendin denetle.
- **Senaryo:** Doğru değerlendirme → **Nasıl kullanılır:** Aynı kişinin kayıtlarını eğitim ve test arasında bölme; basit doğrusal modelle karşılaştır.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Kullandığın ağırlık sürümünü sabitle ve ticari olmayan lisansı yaz.
- **Senaryo:** Kontrol modeli → **Nasıl kullanılır:** Basit doğrusal sınıflandırıcıyı aynı veriyle eğit ve iki sonucu kişi bazında karşılaştır. Yeni model fark yaratmıyorsa karmaşıklığı eklemek için neden arama.
- **Senaryo:** Kayıt kabulü → **Nasıl kullanılır:** 33 saniyenin altındaki EEG/MEG, eksik konum, NaN ve olay zamanını ayrı ayrı işaretle. Hatalı satırı sessizce sıfırlamak yerine dışarıda bırakma kararını raporla.
- **Senaryo:** Klinik araştırma → **Nasıl kullanılır:** Etik izin ve kişisel sağlık verisi kurallarını kurulumdan önce tamamla. Model puanını tanı, tedavi veya kişi hakkında kesin yargı olarak sunma.
- **Senaryo:** Sonuç paylaşma → **Nasıl kullanılır:** Eğitim ve test kişilerini, dışarıda bırakılan kayıtları ve temel model puanını aynı tabloda yayımla. Yalnız en iyi cihaz veya katılımcıyı göstermek sonuçları çarpıtır.

## Alternatifler
- **MNE-Python** — EEG/MEG temizleme ve klasik analiz yapacaksan.
- **Nilearn** — fMRI istatistiği ve görselleştirme gerekiyorsa.
- **Küçük, göreve özel model** — Yeterli etiketli verin varsa ve açıklanabilirlik önemliyse.
- **Braindecode** — EEG sınıflandırmasını PyTorch ile daha odaklı bir araçta kurmak istiyorsan.
- **BrainStorm** — Kod yazmadan EEG/MEG kaydını görselleştirmek ve klasik analiz yapmak yeterliyse.

## Karar özeti
- ✅ **Kullan:** Farklı beyin kayıtlarında özellik aktarımını araştırıyor ve veriyi dikkatle doğrulayabiliyorsan.
- ❌ **Kullanma:** Ticari ürün, tıbbi tanı veya kişinin düşüncesini okuyan hazır bir sistem arıyorsan.
