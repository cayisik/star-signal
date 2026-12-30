# dsh-composer-expand — composer'a 70vh'lik yazı görünümü açan tek düğmelik genişletme

**Repo:** https://github.com/13071301808/dsh-composer-expand · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH composer'ı, seat üzerinde tanımlı `--dsh-composer-text-max-height: 336px` sınırı yüzünden belirli yükseklikten sonra kaydırmaya geçiyor. Eklenti araç satırına (`conversation.input.right`) bir ⬆/⬇ düğmesi koyuyor; tıklanınca konuşma kaydırma kabına CSS sınıfı ekleniyor, input en az 300px en fazla 70vh olacak şekilde büyüyor. Genişken normal Enter satır atlıyor, göndermek için Ctrl/Cmd+Enter gerekiyor; durum `localStorage[dsh-composer-expand:expanded]` içinde tutuluyor ve DOM yeniden kurulursa genişletme kendiliğinden yeniden uygulanıyor.

Gerekli mi? Sorun gerçek ama küçük: uzun prompt yazan için 336px can sıkıcı, tek satırlık soru soran için fark etmez. `src/client/index.js` ~11,6 KB, depo 55 KB; 6 yıldız ve sıfır issue ihtiyacın dar olduğunu doğruluyor. "Olmazsa olmaz" değil, "uzun yazıyorsan hayat kurtarır" kategorisinde.

**Kurulum notu.** [package.json](https://github.com/13071301808/dsh-composer-expand/blob/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node ^22.19.0 || >=24.0.0` ve `dsh >=0.1.0-rc.7 <0.3.0`. Paketin tanımladığı betikler arasında `build` ve `check` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/13071301808/dsh-composer-expand/tree/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a) GitHub tarafından listelenen 14 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `lib/` (3), `src/` (2) ve `.github/` (1). `lib/` altında en sık görülen uzantıların dağılımı 2 `.js` ve 1 `.map`. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/publish.yml](https://github.com/13071301808/dsh-composer-expand/blob/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a/.github/workflows/publish.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Uzun sistem promptu, spec veya inceleme talebi yazarken composer'ı geçici büyütmek.
- Tüm taslağı tek ekranda görüp yukarı-aşağı kaydırmayı azaltmak.
- Enter göndermediği için çok satırlı rahat düzenleme yapmak.

## Avantajlar
- Tek düğme, ayar dosyası yok; durum tarayıcıda kalıcı.
- CSS, DSH'nin sabit `data-*` niteliklerine bağlı; her derlemede değişen hash'li sınıflara dokunmuyor.
- Lexical contenteditable composer'ı destekliyor; capture aşamasında Enter'ı yakalayıp "Enter = satır" davranışını koruyor.
- Bütünüyle istemci tarafı: host komutu, ağ çağrısı, LLM çağrısı ve oturum günlüğü yazımı yok.
- DOM yeniden kurulduğunda kendini onarıyor; `localStorage` kapalıysa sessizce varsayılana dönüyor.
- README'de uyumluluk penceresi (`>=0.1.0-rc.7 <0.3.0`) ve sürüm bazlı `dshReleases` tablosu beyan edilmiş.

## Dezavantajlar
- **Marjinal:** yalnız görsel tercih; DSH'nin 336px sınırı bilinçli bir tasarım kararı ve eklenti onu deliyor.
- Yükseklik sabit `70vh`; ayarlanabilir değil, README'de "ileride slider" notu var.
- Enter davranışını capture aşamasında değiştiriyor; başka bir eklenti Enter'ı farklı yorumlarsa çakışabilir.
- Durum oturum değil tarayıcı bazlı; profil değişince tercih taşınmıyor. Otomatik test de yok.
- Sürüm izi tutarsız: depodaki `package.json` 0.1.5, npm'deki son yayın 0.1.4 (5 Eylül 2026); 16 Ekim'deki uyumluluk commit'i npm'e çıkmamış görünüyor.
- Lexical geçişi gibi composer değişikliklerinde kırılmaya açık; geçmişte 0.1.2-alpha.1+ için ayrı düzeltme çıkmış.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **6** · Fork: **0** · Açık issue/PR: **0** · Son commit: **2026-11-27** · Son sürüm: **yok** · Son push: 2026-11-27 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 27 Kasım 2026 (2026-11-27) olduğundan 30 günlük eşiğin içinde; ancak GitHub release yok, 0 açık issue ve 6 yıldızla küçük tek kişilik bir eklenti.

**Geliştirme geçmişi.** [Ana dalda incelenen 14 kayıt](https://github.com/13071301808/dsh-composer-expand/commits/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a/) 2026-08-15 ile 2026-12-27 arasındaki 6 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-27 · 952037f](https://github.com/13071301808/dsh-composer-expand/commit/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a) — 2 dosyada 33 satır eklenmiş, 12 satır silinmiş. Değişen dosyalar — `README.md` ve `assets/readme/hero.svg`.

- [2026-11-27 · c27f51a](https://github.com/13071301808/dsh-composer-expand/commit/c27f51a19a6b10eb1b090d3cb82cf1b155c611f8) — 2 dosyada 13 satır eklenmiş, 5 satır silinmiş. Değişen dosyalar — `package.json` ve `README.md`.

- [2026-10-16 · e816461](https://github.com/13071301808/dsh-composer-expand/commit/e816461115436f1cb084f868398e610396d00679) — 2 dosyada 80 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `package.json` ve `README.md`.

## Best practices
- **Senaryo:** Uzun prompt → **Nasıl kullanılır:** `dsh plugin --profile web add dsh-composer-expand` ile kur, ⬆'ye bas; Ctrl/Cmd+Enter alışkanlığını edin.
- **Senaryo:** Enter ile göndermeye devam etmek → **Nasıl kullanılır:** Genişletmeyi yalnız uzun yazımda aç, iş bitince ⬇ ile kapat.
- **Senaryo:** DSH güncellemesi sonrası bozulma → **Nasıl kullanılır:** Buton yoksa Ayarlar → Eklentiler'de `dsh-composer-expand` satırını ve konsoldaki `slots` hatasını kontrol et.
- **Senaryo:** Kalıcı metin → **Nasıl kullanılır:** Taslağı dosyaya yazıp `@dosya` ile referans ver; composer'ı geçici alan olarak kullan.

**Uygulama örneği.** Uzun bir istemin ortasında seçim yapıp düzenleyiciyi genişletin. Pencere yüksekliğini değiştirin, ardından görünümü kapatın. Seçimin, kaydırma konumunun ve henüz gönderilmemiş eklerin korunup korunmadığını inceleyin. Özellikle küçük dizüstülerde ekran klavyesi ya da yakınlaştırma açıkken gönder düğmesinin erişilebilir kalması önemlidir.

İlgili kaynak — [lib/client.js](https://github.com/13071301808/dsh-composer-expand/blob/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a/lib/client.js).

## Alternatifler
- **Yerleşik DSH composer'ı** — nadiren uzun yazıyorsan 336px + kaydırma yeterli.
- **Harici editör + yapıştırma** — çok uzun taslaklarda VS Code vb. içinde yazmak daha rahat.
- **Dosyaya yazıp `@dosya` ile referans** — metin kalıcı olsun istiyorsan daha doğru yol.

## Karar özeti
- ✅ **Kullan:** Sık sık uzun prompt yazıyorsan ve Enter'ın göndermemesi işine geliyorsa.
- ❌ **Kullanma:** Kısa sorular soruyorsan, Enter alışkanlığını değiştirmek istemiyorsan veya test edilmiş bir eklenti arıyorsan.
