# freefall — Sesli komutlarla masaüstünde işlem yapan ekran ajanı

**Repo:** https://github.com/walidboulanouar/freefall · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Freefall ekrandaki değişiklikleri izler ve isteğinizi tıklama, yazma veya kaydırma adımlarına çevirir. Mac uygulamasında Control ve Boşluk tuşlarına basarak konuşabilirsiniz.

## Kullanım alanları
- Belge okurken sayfayı sesle kaydırmak.
- Sekmeler arasında geçiş yapmak.
- Bir forma taslak metin girmek.
- Bir işlemin nerede geciktiğini incelemek.

## Avantajlar
- Basit komutlar model yanıtı beklemez.
- Yerel Whisper ses kaydını Mac'te işleyebilir.
- Özel mod yakalamayı seçilen uygulamayla sınırlar.
- Esc tuşuna iki kez basınca işlemler durur.

## Dezavantajlar
- Bulut modeli ekran içeriğini alabilir.
- Yerel ses tanıma, planlayıcının da yerel çalışacağını garanti etmez.
- Odak değişirse metin yanlış alana gidebilir.
- Canlı mod bağlantı yavaşladığında ses kaçırabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **45.975** · Fork: **7.531** · Açık issue/PR: **2.562** · Son commit: [2026-12-27](https://github.com/walidboulanouar/freefall/commit/9c899c04a16f013cac4e5ec325580dcf4c4253e4) · Son sürüm: [v0.3.2](https://github.com/walidboulanouar/freefall/releases/tag/v0.3.2) (2026-12-26) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/walidboulanouar/freefall)
- Değerlendirme (2026-12-28): aktif. Odak sorunları için açık bildirimler var.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Dry-run modunda önerilen hedefleri kontrol edin.
- **Senaryo:** Yazışma → **Nasıl kullanılır:** Boş bir taslak açın ve gönderme onayından önce alıcıyı doğrulayın.
- **Senaryo:** Gecikme → **Nasıl kullanılır:** freefall replay ile model ve uygulama yanıt sürelerini karşılaştırın.

## Alternatifler
- **macOS Sesle Denetim** — sabit gezinme komutları için.
- **Keyboard Maestro** — aynı adımları tekrarlayan Mac makroları için.

## Karar özeti
- ✅ **Kullan:** Ekrana göre değişen işleri sesle yönlendirebiliyor ve sonucu denetleyebiliyorsan.
- ❌ **Kullanma:** Her çalıştırmada aynı adımların hatasız yürütülmesi gerekiyorsa.
