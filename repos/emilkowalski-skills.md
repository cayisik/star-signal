# skills (emilkowalski) — animasyon ve arayüz zevkini ajana kural olarak öğreten 19 beceri

**Repo:** https://github.com/emilkowalski/skills · **Dil:** Markdown (SKILL.md yönergeleri + referans dosyaları) · **Lisans:** MIT

## Ne işe yarar?
Emil Kowalski'nin (Vercel ve Linear'da çalışmış; Sonner ve Vaul'un yazarı) design engineering zevkini ajanlara aktaran bir beceri koleksiyonu. Çalışma zamanında kod çalıştırmıyor: her beceri, ajanın animasyon ve arayüz kararlarını belirli bir sırayla ve ölçülü değerlerle vermesini sağlayan Markdown talimatı. "Animasyon ekle" işini `animate`, "mevcut motion'ı denetle" işini `review-animations`/`improve-animations`, "gereksizleri kaldır" işini `remove-animations` üstleniyor; hepsi aynı zevk çubuğuna (`ease-out`, 300 ms altı, yalnız `transform`/`opacity`, `prefers-reduced-motion`) bağlı. `npx skills@latest add emilkowalski/skills` ile Claude Code, Cursor, Codex gibi harness'lere kuruluyor.

## Kullanım alanları
- Sıfırdan animasyon, geçiş ve mikro etkileşim yazdırmak (`animate`, `choreograph`, `gestures`)
- Mevcut bir kod tabanındaki motion'ı denetletmek ve öncelikli düzeltme planı çıkartmak (`review-animations`, `improve-animations`)
- Aşırı animasyonlu ürünü sadeleştirmek; hangi yerlere motion ekleneceğine karar vermek (`remove-animations`, `find-animation-opportunities`)
- Mobil web'i "kurulmuş uygulama" hissine yaklaştırmak (`mobile-native`), Expo/React Native ve Swift tarafı (`animate-expo`, `write-swift`)
- Apple'ın akışkan motion ve arayüz ilkelerini web'e çevirmek (`apple-design`)
- Kütüphane seçmek (`pick-ui-library`), UI varyantları denemek (`prototype`), Sonner toast'larını çözmek (`ask-sonner`)
- Oturumda yapılan tasarım düzeltmelerini kalıcı kurala/lint'e çevirmek (`learn-taste`)

## Avantajlar
- **Somut ve denetlenebilir kurallar:** "Güzel yap" değil; girişte `ease-out`, UI'da 150–250 ms ve 300 ms tavanı, `scale(0)` yerine `scale(0.95)` + opacity, popover'da tetikleyiciye `transform-origin`, 30–80 ms stagger, `hover` için `@media (hover: hover)`. Her kural bir hata sınıfını kapatıyor.
- **Tam yaşam döngüsü ve rol ayrımı:** keşif (`find-animation-opportunities`) → inşa (`animate`) → koordinasyon (`choreograph`) → denetim (`review-animations`) → planlama (`improve-animations`) → çıkarma (`remove-animations`). Her beceri "tek iş" diye sınırlanmış; ajan yanlış işe kaymıyor.
- **Denetim çıktısı devredilebilir:** `improve-animations` öncelikli bir `AUDIT.md` ve başka bir ajanın/ucuz modelin tek başına uygulayabileceği kendi kendine yeterli planlar üretiyor; `review-animations` 10 pazarlık edilemez standart + zorunlu Before/After tablosu dayatıyor.
- **Bileşik etki:** `learn-taste` her düzeltmeyi "kural + gerekçe" olarak `DESIGN.md`'ye (veya proje becerisine/lint'e) yazıyor; sonraki oturum aynı hatayı yapmıyor. Paketi bir kez kurmak yerine projeye özgü bir zevk katmanı büyütüyor.
- **Ajan-bağımsız ve hafif:** saf Markdown, MIT, sıfır runtime bağımlılığı; fork'lamak, tek bir SKILL.md'yi projeye kopyalamak veya kendi değerlerinle uyarlamak kolay. skills.sh üzerinden 3,4 milyon kurulum ve 56 bin yıldız ciddi bir benimseme sinyali.
- **Platform kapsamı:** web (React/Motion/CSS), Expo/React Native, mobil web ve Swift aynı zevk çubuğuna bağlanmış; ekipte tek bir "UI kalite sözlüğü" oluşturuyor.

## Dezavantajlar
- **Tek kişinin zevki, mutlak kurallar:** "Klavye kısayolunda animasyon olmaz", "300 ms üstü UI animasyonu hatadır" gibi kesin çizgiler marka/HIG kurallarıyla veya ürünün karakteriyle çelişebilir. Yapılandırma, eşik ayarı veya "bu kuralı kapat" mekanizması yok; uyarlamak sana kalıyor.
- **Sürüm yok:** tag, release ve changelog yok; kurulum `main` dalını çekiyor. `npx skills add` her çalıştığında davranış değişebilir; üretimde commit SHA'sına pinlemek veya dosyaları vendor'lamak şart.
- **Tek kişilik bakım:** 66 commit'in 64'ü yazara ait, 3 katkıcı var; CI, test ve sürüm disiplini yok. 56 bin yıldıza karşı 66 commit, ilginin bakım kapasitesinin çok önünde olduğunu gösteriyor.
- **Context maliyeti ve örtüşme:** `write-swift` 42 KB, `emil-design-eng` 27 KB, `apple-design` 23 KB. Bir oturumda 2–3 büyük beceri yüklemek context'in önemli bir kısmını yiyor; 19 becerinin tetikleyici cümleleri geniş ve birbirine yakın, ajan yanlış beceriyi seçebilir.
- **Kanıt değil, benimseme:** 3,4 milyon "install" bir indirme sayısı; bağımsız ölçüm, benchmark veya kontrollü karşılaştırma yok. README'nin "agents don't have great taste" çerçevesi pazarlama dili; çıktı kalitesi hâlâ insan denetimi gerektiriyor.
- **Kapsam ve doküman kayması:** `write-swift` README'de listelenmiyor (19 beceri var, 18'i belgeli); 4 beceri (`review-animations`, `pick-ui-library`, `prototype`, `learn-taste`) yalnızca elle çağrılabiliyor, yani ajanın kendi kendine keşfetmesi zor. İçerik İngilizce ve web/React varsayımlarıyla yazılmış; Android/Flutter kapsam dışı.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **62.308** · Fork: **3.738** · Açık issue/PR: **4** · Son push: 2026-12-02 · Son sürüm: yok
- Son commit: **12 Kasım 2026** (bugün, 14:22 UTC) · Yıldız: **56.332** · Açık issue: **1** (+1 spam) · Son sürüm: **yok** (etiket/release yok)
- 16 Mart 2026'da açıldı: 8 ayda 66 commit, 3 katkıcı, 3.292 fork, 3,4 milyon skills.sh kurulumu; 19 beceri ve destek dosyaları.
- Değerlendirme: **çok aktif ama tek kişilik ve sürümsüz** — canlı bir deney gibi davran; üretimde commit SHA'sına pinle, değişiklikleri kendi diff'inle takip et.

## Best practices
- **Senaryo:** Yeni bir animasyon/geçiş → `animate` ile kararları sırayla ver (animate etmeli mi → amaç → hangi property → hangi curve/süre → kesinti → çıkış); değerler için `emil-design-eng`'e bak; çıkan diff'i `review-animations` ile denetle. Tek başına "animasyon ekle" demek yerine bu sırayı açıkça iste.
- **Senaryo:** Mevcut uygulamayı iyileştirme → `improve-animations` çalıştır, `AUDIT.md` + planları al; planları tek tek (gerekirse daha ucuz bir modele) uygulat, her plan sonrası `review-animations` ile kapı koy. Planları aynı anda uygulatma; çakışan diff'ler çıkar.
- **Senaryo:** Şişkin/dağınık motion → önce `remove-animations` ile çıkar, sonra `find-animation-opportunities` ile yalnızca gerçekten değer katacak yerleri ekle. Sıra önemli: ekleme önce olursa tekrar şişiyor.
- **Senaryo:** Tekrarlayan düzeltmeler → oturum sonunda `learn-taste`; her düzeltmeyi sınıf düzeyinde "kural + gerekçe" olarak `DESIGN.md`'ye yazdır, kodla yakalanabilenleri lint/token kuralına çevirt. Sonraki oturumda aynı hatanın tekrarını bu engelliyor.
- **Senaryo:** Platforma özgü iş → mobil web için `mobile-native`, Expo/RN için `animate-expo`, Swift için `write-swift`; sürükleme/sheet için `gestures`, çok elemanlı girişler için `choreograph` yükle. Web animasyonunda `animate` ile `animate-expo`'yu karıştırma.
- **Senaryo:** Kütüphane/prototip → `pick-ui-library` (önce `package.json`'a baktır), `prototype` ile üç farklı yön denetle, Sonner sorunları için `ask-sonner`. Kurulumu `npx skills add` ile her seferinde çekmek yerine fork + commit SHA + proje içi `skills/` kopyasıyla sabitle.

## Alternatifler
- **anthropics/skills** — resmi, doküman/artifact ve genel ajan becerileri; tasarım-motion zevki ve denetim çubuğu yok.
- **mattpocock/skills** — mühendislik iş akışı (grilling, TDD, review, PR); arayüz kalitesi değil, süreç.
- **Vercel web-interface-guidelines** — a11y/UX için kural listesi; animasyon craft'ı, Before/After denetimi ve zevk katmanı yok.
- **animations.dev** — aynı yazarın insan için kursu; daha derin ama ajana talimat olarak paketlenmemiş, ücretli ve oturum içi kullanılamıyor.
- **Motion dokümanları / Apple HIG** — birincil kaynak ve gerekçe; "ne zaman animate etmemeli" ve denetim disiplini için ajana konuşan katman değil.
- **Kendi DESIGN.md + proje becerin** — marka ve ekip zevkine tam uyum, tam kontrol; kurasyon, bakım ve denetim sana kalır.

## Karar özeti
- ✅ **Kullan:** Web/React/Expo/Swift ürününde animasyon ve arayüz kalitesini sistematik yükseltmek, ajana "zevk" kuralı dayatmak ve motion review'ını standartlaştırmak istiyorsan. MIT olduğu için fork'layıp kendi eşiklerinle uyarlayabiliyor, tek bir SKILL.md'yi projeye kopyalayabiliyorsan.
- ❌ **Kullanma:** Android/Flutter gibi kapsam dışı platformlarda; katı marka/HIG kurallarınla çelişen mutlak değerler istemiyorsan; sürümlü, testli, SLA'lı bir bağımlılık bekliyorsan; dar context'te 19 beceriyi birden yükleyip "kalite garantisi" bekliyorsan.
