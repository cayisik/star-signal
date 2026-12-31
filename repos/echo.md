# Echo — Windows uygulamalarını sesli veya yazılı komutlarla yöneten masaüstü ajanı

**Repo:** https://github.com/deegolol/echo · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Echo ekranı inceleyip fare ve klavyeyle uygulamalarda işlem yapar. Örneğin bir klasördeki dosyaları düzenleyip sonuçları Excel tablosuna aktarabilir.

Ekranı alan Grabber ile çizim komutlarını sınayan testler ayrı. Birincisi hangi görüntünün modele ulaştığını, ikincisi işaretleme talimatının nasıl yorumlandığını incelemek için başlangıç sağlıyor. Görüntü doğruyken şekil kayıyorsa hata kaydına iki monitörün ölçeklerini ekleyin. İlgili dosyalar — [bridge/screen.py](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/bridge/screen.py) ve [tests/test_draw.py](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/tests/test_draw.py).

**Kurulum notu.** [pyproject.toml](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.11`. Bağımlılık bildiriminde `mcp`, `pywin32`, `annotated-types`, `attrs` ve `cffi` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/deegolol/echo/tree/7b57c7d4aa9463981968cca895da0ef5b35f9e6d) GitHub tarafından listelenen 926 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (420), `src/` (324) ve `clients/` (139). `tests/` altında en sık görülen uzantıların dağılımı 389 `.py`, 16 `.wav` ve 8 `.png`. Test adlandırmasına uyan 403 kaynak dosyası arasında [tests/conftest.py](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/tests/conftest.py) ve [tests/test_act.py](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/tests/test_act.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

Monitör seçimiyle ilgili son değişiklik ön plandaki pencerenin bulunduğu ekranı izliyor. Ekran sırasını değiştirmekle pencereyi başka ekrana taşımak iki farklı deneme olmalı.

Çizim katmanını kaldırırken alttaki pencerenin de kapanmadığını denetleyin. Özellikle “kapat” gibi kısa bir isteğin hangi öğeye gönderme yaptığı önceki konuşma sırasına bağlı olabilir.

## Kullanım alanları
- İndirilen dosyaları türlerine göre ayırmak.
- Bir formu taslak olarak doldurmak.
- Notlardan PowerPoint sunumu hazırlamak.
- Bir web sayfasındaki tabloyu Excel’e aktarmak.

## Avantajlar
- Ses kaydını bilgisayarda metne çevirir.
- Fareyi hareket ettirince duraklar, iki kez Esc ile durur.
- Gönderme ve silme gibi işlemler için onay ister.
- Kurulum yönetici yetkisi gerektirmez.

## Dezavantajlar
- Hazır kurulum Windows 11 x64 için sunuluyor.
- API modunda komut metni ve ekran görüntüsü sağlayıcıya gider.
- Tamamen yerel mod deneysel ve en az 12 GB video belleği istiyor.
- Yanlış tıklamalar mümkün. Her sekme kapatılırken onay sorulmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **169** · Fork: **17** · Açık issue/PR: **1** · Son commit: [2026-12-23](https://github.com/deegolol/echo/commit/7b57c7d4aa9463981968cca895da0ef5b35f9e6d) · Son sürüm: [v1.0.5](https://github.com/deegolol/echo/releases/tag/v1.0.5) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/deegolol/echo)
- Değerlendirme (2026-12-27): aktif. Kurulum paketi ve model seçenekleri belgelenmiş.

**Geliştirme geçmişi.** [Ana dalda incelenen 25 kayıt](https://github.com/deegolol/echo/commits/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/) 2026-12-20 ile 2026-12-23 arasındaki 4 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-23 · 7b57c7d](https://github.com/deegolol/echo/commit/7b57c7d4aa9463981968cca895da0ef5b35f9e6d) — 17 dosyada 357 satır eklenmiş, 34 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `clients/core/tests/session_fake.rs` ve `clients/core/src/open.rs`.

- [2026-12-23 · a39881f](https://github.com/deegolol/echo/commit/a39881fda9928d1d36d82f612d7e22c3a495218e) — 6 dosyada 321 satır eklenmiş, 17 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `clients/windows/src/win/overlay/ink.rs` ve `clients/windows/src/win/overlay/cards.rs`.

- [2026-12-23 · 19f2037](https://github.com/deegolol/echo/commit/19f2037a3a369c621577dc5035ad61988bda2a54) — 20 dosyada 948 satır eklenmiş, 52 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/freefall/live/sketch.py` ve `clients/windows/src/win/overlay/ink.rs`.

## Best practices

**Ekran değiştiğinde ne olur?**

Echo çizimlerini sınarken hedef pencereyle görev çubuğunun aynı monitörde olmak zorunda olmadığını hesaba katın. Bir ekran görevini değerlendirirken gözlem, karar ve uygulama anlarını ayrı kaydedin. Örneğin bir liste ilk açıldığında satırlar boş olabilir. Metin geldikten sonra yeni bir satır başa eklenirse seçim bir sıra aşağı kayar. Ajanın ilk görüntüye göre doğru görünen kararı son görüntüde yanlış olabilir. Böyle bir denemede başarı koşulunu hedefin sıra numarasıyla tanımlamak yerine işlem sonunda görünmesi gereken içeriği yazın.

İkinci monitörün ana ekranın solunda olduğu bir düzen kurun. Bu durumda masaüstü koordinatlarının bir bölümü negatif olabilir. Ardından aynı ekranı sağa alıp pencere boyutunu değiştirmeden tekrar deneyin. Yalnız bir yerleşimde kayma oluyorsa hata büyük olasılıkla ekran seçimiyle koordinat dönüşümünün birleştiği yerde aranmalıdır. İki ekranı tek bir geniş ekran görüntüsü olarak paylaşmak yerine pencere köşesiyle işaret arasındaki uzaklığı yazabilirsiniz.

- **Senaryo:** Dosya düzenleme → **Nasıl kullanılır:** Önce on dosyanın kopyasını ayrı bir klasörde sıralatın.
- **Senaryo:** Form doldurma → **Nasıl kullanılır:** Göndermeden önce durmasını isteyin ve alanları kontrol edin.
- **Senaryo:** API kullanımı → **Nasıl kullanılır:** Özel pencereleri kapatıp yalnızca görev için gereken ekranı açık bırakın.

**Uygulama örneği.** İki monitörde farklı boyutta boş çizim alanları açın. Ön plandaki alanda bir şekil gösterilmesini isteyin, sonra pencereyi diğer monitöre taşıyın. İşaretin doğru ekrana çizilmesi kadar eski ekrandan kalkması da önemlidir. Temizleme komutundan sonra alttaki belgeyi kontrol edin. Geçici çizimle kalıcı belge içeriğinin karışması sunum sırasında istenmeyen değişiklik yaratabilir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/deegolol/echo/blob/7b57c7d4aa9463981968cca895da0ef5b35f9e6d/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler

- **[TerpPilot](https://star-signal.winternai.workers.dev/repos/TerpPilot/)** — Windows uygulamalarını sesle yöneten masaüstü asistanı.
- **[wingmode](https://star-signal.winternai.workers.dev/repos/wingmode/)** — Windows masaüstünde sesli komutları ekran görüntüsüyle birlikte yorumlayan ve kalıcı işlemlerde kullanıcı onayı bekleyen bir asistan arıyorsanız.
- **[OpenUltron](https://star-signal.winternai.workers.dev/repos/OpenUltron/)** — Windows ve Android için sesli asistan ve ekran kontrolü.

## Karar özeti
- ✅ **Kullan:** Windows’ta farklı uygulamalara yayılan kısa işleri komutla yürütüp sonucu kontrol edebiliyorsan.
- ❌ **Kullanma:** Hatasız, gözetimsiz işlem gerekiyorsa veya donanımın yerel moda yetmiyor ve ekran paylaşamıyorsan.
