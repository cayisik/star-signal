# Project Blueprint — Kodlama öncesinde kapsamı ve teslim adımlarını belgeleyen ajan becerisi

**Repo:** https://github.com/ZeeMaicee/project-blueprint · **Dil:** Perl · **Lisans:** MIT

## Ne işe yarar?
Project Blueprint, kod yazmadan önce ajanın projeyi soru sorarak planlamasını sağlayan beceridir. Kapsam, gereksinim, mimari, test ve teslim belgelerini dört aşamada hazırlar. Her aşamada senden onay ister. Var olan kodu ve tasarımı silmeden plana ekleyebilir.

İş dört onay durağından geçer. İlkinde işin sınırı, ikincisinde gereksinim ve mimari, üçüncüsünde kalite ve teslim, sonuncusunda ajanın uygulayacağı görevler yazılır. Bir durakta en çok beş açıklama sorusu sorulur. Sen onay vermeden sonraki belgeye geçilmemesi, ajanın yanlış anladığı fikri yüz dosyaya yaymasını zorlaştırır.

Uygulama başladıktan sonra da belgeler kullanılmaya devam eder. Plan dışı bir istek değişiklik kaydı olarak yazılır; kodda eksik kalan iş yeni göreve dönüşür. Yayından önce ayrı güvenlik kontrolü, yayından sonra da yedekten geri dönme denemesi istenir. Bunlar kontrol listesi sağlar, denemeleri senin yerine yapmış olmaz.

Kuralın özü "önce yaz, sonra kod" olsa da her fikir aynı ağırlığı istemez. İki saatlik düzeltmede belgeyi hazırlamak düzeltmeden uzun sürebilir. Birkaç kişinin çalışacağı, aylarca yaşayacak projede ise nedenleri yazmak daha değerlidir. Kipi seçerken dosya sayısını değil, yanlış anlamanın sana kaç gün kaybettireceğini düşün.

## Kullanım alanları
- Yeni ürünün ilk kapsamını yazmak.
- Eski projeyi ajana tanıtmak.
- Tasarım kararlarını belgeye bağlamak.
- Büyük işi sıralı görevlere bölmek.
- Müşteriyle nelerin yapılmayacağını baştan yazılı konuşmak.
- Yarım kalan projeyi başka bir ajana düzenli devretmek.
- Var olan tasarımı bozmadan yeni bölüm planlamak.

## Avantajlar
- **Onaylı ilerleme:** iş, mimari, kalite ve uygulama belgeleri ayrı ayrı gözden geçiriliyor.
- **Tahmin işaretleniyor:** `[ASSUMPTION]` ve `[NEEDS CLARIFICATION]` belirsizliği görünür kılıyor.
- **Betikle denetleniyor:** eksik alan ve belge çelişkisi `validate-docs.sh` ile aranıyor.
- **Var olan dosyayı korur:** iskelet kurulumu dosyaların üstüne varsayılan olarak yazmıyor.
- **Üç ayrı boy var:** Full, Lean ve özel seçim, küçük işte bütün belge paketini kullanma zorunluluğunu azaltıyor.
- **Tasarım kaynağı korunuyor:** Figma bağlantısı veya marka kılavuzu verirsen arayüz belgesinde ana kaynak sayılıyor, baştan çizilmiyor.
- **Görevler izlenebiliyor:** her işin numarası, bağlı olduğu gereksinim ve dosya yolu yazılıyor. Bir kodun neden eklendiğini daha kolay bulabilirsin.
- **Kurulum denetimi hazır:** `doctor.sh` hem beceriyi hem oluşturulan projeyi kontrol ediyor; sonunda açıkça `Result: OK` göstermesi bekleniyor.

## Dezavantajlar
- **Belge yükü yüksek:** tam kip 14 proje belgesi ve 21 belgelik ajan paketi hazırlıyor.
- **Ajan bağlamını doldurabilir:** bütün belgeleri her görevde okutmak maliyeti artırır.
- **Belge doğru kod demek değil:** güvenlik listesinin dolması sistemin güvenli olduğunu kanıtlamaz.
- **Bakım gerekir:** kod değişip belge değişmezse sonraki ajan eski kararı izler.
- **Git önerisine dikkat:** başlangıçtaki `git add -A` komutu gizli veya istenmeyen dosyaları ekleyebilir.
- **Onay yorgunluğu oluşabilir:** çok sayıda uzun belgeyi arka arkaya okuyan kişi, önemli bir hatayı fark etmeden kabul edebilir.
- **Bash gerekir:** kontrol betikleri Windows'ta doğrudan çalışmayabilir; WSL veya uygun bir Bash ortamını ayrıca denemelisin.
- **Kanıtı ajan yazabilir:** tamamlandı işareti gerçek test çıktısına bağlanmıyorsa yalnız düzenli görünen bir söz olarak kalır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **137** · Fork: **16** · Açık issue/PR: **2** · Son commit: [2026-12-26](https://github.com/ZeeMaicee/project-blueprint/commit/4bf1d99297130ce349aa3412e739edf26985b0ea) · Son sürüm: [v1.11.0](https://github.com/ZeeMaicee/project-blueprint/releases/tag/v1.11.0) (2026-12-24) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/ZeeMaicee/project-blueprint)
- Değerlendirme (2026-12-30): **etkin** — v1.11.0 yayımlanmış, son değişiklik 26 Aralık 2026'da. Belgeler incelendi, örnek proje oluşturulmadı.

## Best practices
- **Senaryo:** Küçük ürün → **Nasıl kullanılır:** Lean kipini seç, gerekmeyen belgeyi nedeniyle birlikte dışarıda bırak.
- **Senaryo:** Eski proje → **Nasıl kullanılır:** Önce test ve derleme sonucunu kaydet, sonra iskeleti ayrı bir dalda kur.
- **Senaryo:** İlk commit → **Nasıl kullanılır:** `git add -A` yerine oluşturulan dosyaları kontrol edip adıyla ekle.
- **Senaryo:** İlk konuşma → **Nasıl kullanılır:** Kullanıcıyı, çözülecek tek sorunu ve yapılmayacak üç işi yaz. Kapsam boş kalmışsa mimari seçimine geçme.
- **Senaryo:** Onay → **Nasıl kullanılır:** Her durakta belgenin özetini değil, varsayım işaretli satırları da oku. Yanlış varsayımı görev üretilmeden düzelt.
- **Senaryo:** Küçük deneme → **Nasıl kullanılır:** Bir haftada bitecek tek özelliği seç. Belge hazırlama süresini kod ve test süresinden ayrı yazıp yöntemin sana gerçekten yarayıp yaramadığını gör.
- **Senaryo:** Oturum devri → **Nasıl kullanılır:** Yeni ajana önce belge dizinini ve proje hafızasını okut, sonra sıradaki görevi kendi cümlesiyle anlatmasını iste.
- **Senaryo:** Değişiklik → **Nasıl kullanılır:** Yeni isteği doğrudan koda ekletme. Önce değişiklik kaydında etkilediği ekranı, veriyi ve testi belirt.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Yedekten dönüşü ayrı bir ortamda gerçekten dene. Listede işaretlenmiş olması, bozuk yedeğin açılacağını göstermez.
- **Senaryo:** Kod ile belgeyi eşitleme → **Nasıl kullanılır:** Her aşama sonunda uygulanan işi belgeyle karşılaştır. Eksik kalan parça için yeni görev aç, fakat zaten çalışan davranışı yalnız belge farklı diye bozma; önce hangi tarafın doğru olduğunu sor.
- **Senaryo:** Sadece gerekli belge → **Nasıl kullanılır:** Bir ekran değişecekse ürün, veri ve arayüz belgesinin ilgili yerini okut. Bütün 21 ajan belgesini her sohbetin başına koymak hem para hem dikkat harcar.
- **Senaryo:** Yeni gelen → **Nasıl kullanılır:** Projeyi bilmeyen birine belge dizinini ver ve on dakikada amacı anlatmasını iste. Anlatamıyorsa daha fazla belge yerine giriş bölümünü kısalt.

## Alternatifler
- **spec-kit** — Tanım, plan ve görev için daha yaygın bir ajan akışı istiyorsan.
- **OpenSpec** — Var olan projede değişiklik önerilerini küçük belgelerle yöneteceksen.
- **ADR** — Yalnız önemli mimari kararların nedenini saklayacaksan.
- **BMAD Method** — Ürün, mimari ve geliştirme için ayrı ajan rollerini denemek istiyorsan.
- **Task Master** — Hazır ürün belgesini görevlere bölüp takip etmek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Birkaç haftalık projede kapsamı ve ajan görevlerini onaylı belgelerle yönetmek istiyorsan.
- ❌ **Kullanma:** Küçük düzeltme yapıyorsan veya belgeleri okuyup güncel tutacak kimse yoksa.
