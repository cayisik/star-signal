# universal-brain — Beş tür beyin kaydından ortak bir modelle özellik çıkarma

**Repo:** https://github.com/facebookresearch/universal-brain · **Dil:** Jupyter Notebook · **Lisans:** MIT

## Ne işe yarar?
EEG, MEG, iEEG, fMRI ve fNIRS kayıtlarını sayısal özelliklere dönüştürür. Araştırmacılar bu özelliklerle bir uyaranı veya hareketi tahmin eden modeller eğitebilir.

## Kullanım alanları
- EEG ile dört uyaranı ayırma
- MEG ile aynı görevi tekrarlama
- ECoG ile kavrama kuvvetini tahmin etme
- fMRI ile hayvan içeren görüntüleri ayırma

## Avantajlar
- Tiny örnekleri CPU’da çalışır.
- Colab defterleri hazır.
- NeuralBench ile karşılaştırma yapılabilir.
- Ön eğitim süreci belgelenmiş.

## Dezavantajlar
- MIT kodu kapsar, ağırlıklar CC BY-NC 4.0 kapsamındadır.
- Python 3.12+ gerekir.
- EEG/MEG örneği 1,6 GB veri indirir.
- Tek hastalı ECoG örneği farklı kişilere genellenebilirliği göstermez.

## Repo sağlığı
- Son commit: [2026-12-26](https://github.com/facebookresearch/universal-brain/commits/main/) · Yıldız: **1845** · Fork: 263 · Açık issue/PR: 18 · Son sürüm: [v0.1.1](https://github.com/facebookresearch/universal-brain/releases/tag/v0.1.1)
- Değerlendirme (2026-12-28): Aktif araştırma projesi, erken sürüm.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** 33 MB iEEG örneğini Tiny ile çalıştırın.
- **Senaryo:** Doğrulama → **Nasıl kullanılır:** Aynı kişinin verilerini tek kümede tutun.
- **Senaryo:** Karşılaştırma → **Nasıl kullanılır:** Aynı veri bölümlerinde basit bir doğrusal modelin hatasını ölçün.

## Alternatifler
- MNE-Python — EEG ön işleme için
- Nilearn — fMRI istatistikleri için

## Karar özeti
- ✅ **Kullan:** Birden fazla kayıt türünde özellik aktarımını araştırıyorsanız.
- ❌ **Kullanma:** Ticari kullanım için hazır ağırlık gerekiyorsa.
