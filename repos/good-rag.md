# good-rag — Web ve baskıda kelimeleri silmeden satır sonlarını dengeleyen, kötü sarkmaları kırmızı işaretleyen dizgi (typesetting — metni satıra dizme) aracı

**Repo:** https://github.com/jeanxcrj/good-rag · **Dil:** JavaScript · **Lisans:** MIT (LICENSE dosyası MIT; TeX'e ait üçüncü taraf heceleme verileri ayrıca belirtilir)

## Ne işe yarar?
Good Rag, yazınızı değiştirmeden paragrafın satır kırılımlarını, harf aralığını (tracking) ve kelime aralığını sizin koyduğunuz sınırlar içinde ayarlayan bir dizgi aracıdır (rag — satır sonlarının düzensiz kenarı; widow — son satırda tek başına kalan kısa satır). Kötü rag'leri ve dulları kırmızı kalemle işaretler; panelden düzeltince doğal düzensiz kenar korunur, her kelime kalır. Geliştirme sırasında sayfada çalışır, `bake` ile düzeltmeyi derleme zamanında HTML'e gömebilirsiniz.

## Kullanım alanları
- Web sitelerinde paragraf dengesizliği: Vite/React/Vue/Svelte/Next.js projelerinde `import 'good-rag/dev'` ile geliştirme panelini açma
- Statik HTML klasörlerinde dosya değiştirmeden deneme: `npx good-rag@latest` ve port belirterek WordPress/Rails/Astro gibi sistemlerde siteyi çalıştırırken deneme
- Düzeltmeyi kalıcılaştırma: panelden **Copy changes** ile ayarı ajana (Claude Code/Cursor) yapıştırma ya da `data-good-rag` ve `goodrag.js` ile sayfaya gömme
- Derleme zamanında gömme (bake): Playwright ile 320–1280 genişliklerde ölçüp container query (genişliğe göre stil) ile HTML'e yazma, sayfada hiç Good Rag kodu kalmaması
- Çok dilli metinler: 50'den fazla dilde, boşluksuz diller (Çince/Japonca/Tayca vb.) ve sağdan sola diller dahil satır sonu kuralları
- Kendi motorunu çağırma: `good-rag/engine` ile `apply/restore` — sayfanızı kendiniz ölçüyorsanız

## Avantajlar
- Kurala dayalı denge: komşu satırlar görünür ölçüde farklı uzunlukta biter, metin iki yana yaslı (justified) olmaz; sözcük silinmez, yalnızca izin verilen aralıklar içinde oynanır
- Geliştirmeden üretime yol: panel yalnızca yerelde çalışır, canlı sitede hiçbir şey yapmaz; düzeltme ya kopyalanıp kalıcı ayara dönüşür ya da bake ile HTML'e gömülür
- Bake ile sıfır çalışma zamanı maliyeti: telefonunuz sayfayı ölçmez, HTML biraz büyür ama `goodrag.js` kadar değil (örnekte 3→17 KB sıkışmış, yine 40 KB'lık betikten küçük)
- Bağımlılıksız ve küçük: npm paketi bağımlılık içermez; motor, çalışma zamanı ve panel ayrı dosyalar, panel yalnız istenince yüklenir
- Dil kapsamı iddialı ve testli: 50'den fazla dilde 31 sütun genişliğinde sınanmış; küçük sözcüklerin kendisinden öncekine bağlanması ~40 dilde uygulanmış
- Geri alma ve şeffaflık: Cmd+Z düzeltmeyi geri alır, Analysis paneli her satırın uzunluğunu ve yapılanı gösterir

## Dezavantajlar
- Çok yeni, sürümsüz: 22 Aralık 2026'da açıldı, 27 Aralık itibarıyla sürüm yok, 108 yıldız ve 3 katkıcı; bakım riski küçük bir ekibe bağlı
- Dil kurallarında ana dil incelemesi yok: README açıkça söyler — hiçbir kural ana dil sahibi tarafından gözden geçirilmedi, heceleme yalnızca İngilizce
- Bilinen sınırlar: drop cap (büyük süs baş harfi) olan paragraflar çoğu zaman bırakılır; sistem fontları ölçülemez sayılır (`--any-font` gerekir), dinamik değişen React metni bake edilemez
- Bake ek kurulum ister: Playwright + Chromium indirilir, font yüklenmezse yedek font anlık görünür, eski tarayıcılarda (container query öncesi) metin normal sarılır
- Çalışma zamanı modu her parağrafta ölçüm yapar: uzun sayfada telefonda gerçek iş yükü; genişlik değişince yeniden dizilir, React'te metni sabit tutup `key` değiştirmek gerekir
- Panel düzeltmesi kendiliğinden kalıcı değil: **Copy changes**'i unutan için düzeltme tarayıcıda kalır; kopyalama adımı ajana özel bir iş akışına dayanır

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **108** · Fork: **2** · Açık issue: **0** · Son commit: [2026-12-27](https://github.com/jeanxcrj/good-rag/commit/b73c54dbb7889820f53b8398b3160b8901747385) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/jeanxcrj/good-rag)
- Değerlendirme (2026-12-27): **aktif** — 22 Aralık'ta açıldı ve 27 Aralık'ta aynı gün commit/push var; ancak sürümsüzlük, 3 katkıcı ve ana dil incelemesi olmaması olgunluk iddiasını sınırlar.

## Best practices
- **Senaryo:** Sitenizde ilk deneme → **Nasıl kullanılır:** `npx good-rag@latest` çalıştırın (başlangıç dosyası size söylenir), kırmızı işaretleri izleyin; projeye bir satır eklemek istemezseniz portlu deneme dosya değiştirmez
- **Senaryo:** Panelden tek paragraflık düzeltme → **Nasıl kullanılır:** Paragrafa tıklayın, Adjustments'ta tracking/kelime aralığı sınırlarını dar tutun; beğenmezseniz Cmd+Z ile geri alın, kalıcılaştırmak için **Copy changes** çıktısını ajana yapıştırın
- **Senaryo:** Düzeltmeyi siteye kalıcı gömme → **Nasıl kullanılır:** Basit yolda `<p data-good-rag>` + `defer` ile `goodrag.js` kullanın, fontları beklemesi doğal; performans için `npx good-rag bake dist` ile Playwright'lı bake yapın
- **Senaryo:** Dinamik metinli bileşen → **Nasıl kullanılır:** Bake yerine `good-rag/engine`'den `apply` çağırın; metni değiştirirken önce `restore`, sütun/font değişince yeniden `apply` yapın
- **Senaryo:** Dil kuralı yanlış görünüyorsa → **Nasıl kullanılır:** Metin, sütun genişliği ve ekran görüntüsüyle issue açın; kural `src/engine.js` içindeki `SMALL` listesindedir, kendi diliniz için düzeltme önerin

## Alternatifler
- **CSS `text-wrap: balance` / `text-pretty`** — tarayıcının kendi dengeleme ayarları yeterliyse; rag işaretleme, panel ve bake akışı Good Rag'de
- **Knuth-Plass / TeX satır kırma algoritmaları** — akademik düzeyde optimal kırılım istiyorsan; Good Rag'ın tarayıcıda çalışan, panel ve bake'li ürün hali hazır
- **hyphenopoly / CSS `hyphens`** — sorun yalnızca heceleme ise; Good Rag hecelemeyi yalnızca gerçek boşluğu kapatmak için ve denetimli kullanır
- ** Elle satır kırma (`<br>`)** — içerik sabitse ve her genişlikte aynı kırılım önemliyse; Good Rag elle kırılmış paragrafları tek paragraf sayıp yine de dengelemeye çalışır

## Karar özeti
- ✅ **Kullan:** Paragraflarınızda kısa son satır ve kötü sarkma görüyor, kelime silmeden doğal kenarı koruyarak denge istiyorsanız; geliştirmede panel, üretimde bake ile sıfır çalışma-anı kodu sizin için uygunsa.
- ❌ **Kullanma:** Ana dili incelemesinden geçmiş dil kurallarına, sürümlü ve olgun bir pakete güvenmek zorundaysanız; paragraflarınız dinamik metin değiştiriyor ve bake yolu kapanıyorsa; ya da drop cap'li başlık paragraflarınız için çözüm bekliyorsanız.
