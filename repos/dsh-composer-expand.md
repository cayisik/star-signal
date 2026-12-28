# dsh-composer-expand — composer'a 70vh'lik yazı görünümü açan tek düğmelik genişletme

**Repo:** https://github.com/13071301808/dsh-composer-expand · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH composer'ı, seat üzerinde tanımlı `--dsh-composer-text-max-height: 336px` sınırı yüzünden belirli yükseklikten sonra kaydırmaya geçiyor. Eklenti araç satırına (`conversation.input.right`) bir ⬆/⬇ düğmesi koyuyor; tıklanınca konuşma kaydırma kabına CSS sınıfı ekleniyor, input en az 300px en fazla 70vh olacak şekilde büyüyor. Genişken normal Enter satır atlıyor, göndermek için Ctrl/Cmd+Enter gerekiyor; durum `localStorage[dsh-composer-expand:expanded]` içinde tutuluyor ve DOM yeniden kurulursa genişletme kendiliğinden yeniden uygulanıyor.

Gerekli mi? Sorun gerçek ama küçük: uzun prompt yazan için 336px can sıkıcı, tek satırlık soru soran için fark etmez. `src/client/index.js` ~11,6 KB, depo 55 KB; 6 yıldız ve sıfır issue ihtiyacın dar olduğunu doğruluyor. "Olmazsa olmaz" değil, "uzun yazıyorsan hayat kurtarır" kategorisinde.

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

## Best practices
- **Senaryo:** Uzun prompt → **Nasıl kullanılır:** `dsh plugin --profile web add dsh-composer-expand` ile kur, ⬆'ye bas; Ctrl/Cmd+Enter alışkanlığını edin.
- **Senaryo:** Enter ile göndermeye devam etmek → **Nasıl kullanılır:** Genişletmeyi yalnız uzun yazımda aç, iş bitince ⬇ ile kapat.
- **Senaryo:** DSH güncellemesi sonrası bozulma → **Nasıl kullanılır:** Buton yoksa Ayarlar → Eklentiler'de `dsh-composer-expand` satırını ve konsoldaki `slots` hatasını kontrol et.
- **Senaryo:** Kalıcı metin → **Nasıl kullanılır:** Taslağı dosyaya yazıp `@dosya` ile referans ver; composer'ı geçici alan olarak kullan.

## Alternatifler
- **Yerleşik DSH composer'ı** — nadiren uzun yazıyorsan 336px + kaydırma yeterli.
- **Harici editör + yapıştırma** — çok uzun taslaklarda VS Code vb. içinde yazmak daha rahat.
- **Dosyaya yazıp `@dosya` ile referans** — metin kalıcı olsun istiyorsan daha doğru yol.

## Karar özeti
- ✅ **Kullan:** Sık sık uzun prompt yazıyorsan ve Enter'ın göndermemesi işine geliyorsa.
- ❌ **Kullanma:** Kısa sorular soruyorsan, Enter alışkanlığını değiştirmek istemiyorsan veya test edilmiş bir eklenti arıyorsan.
