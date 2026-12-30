# Bento — Paralel kodlama ajanlarını ayrı Git çalışma dizinlerinde yöneten geliştirme ortamı

**Repo:** https://github.com/ThreeDotsLabs/bento · **Dil:** Go · **Lisans:** GPL-3.0-only

## Ne işe yarar?
Bento her görev için bir dal ve çalışma dizini açıp ajanı başlatır. Aynı pencerede değişiklikleri inceleyebilir, ajana yorum bırakabilir ve çekme isteği açabilirsiniz.

Tehdit modeli çalışma sırasında hangi sınırların geçerli olduğunu tartışıyor. Sürüm doğrulama belgesi ise paketi kimin ve hangi ortamda oluşturduğu sorusunu ele alıyor. İndirdiğiniz paketin kaynağını doğrulamak o paketin çalıştıracağı her projenin güvenilir olacağı anlamına gelmez. İlgili dosyalar — [THREAT-MODEL.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/THREAT-MODEL.md) ve [VERIFYING.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/VERIFYING.md).

**Depo yapısı.** [İncelenen sürümde](https://github.com/ThreeDotsLabs/bento/tree/6d609c07da6cf4af5006776958286d14beb0d565) GitHub tarafından listelenen 3953 dosyanın 11 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `internal/` (3407), `third_party/` (348) ve `cmd/` (72). `internal/` altında en sık görülen uzantıların dağılımı 3257 `.go`, 51 `.ttf` ve 30 `.md`. Test adlandırmasına uyan 8 kaynak dosyası arasında [backend/analytics/internal/bq/bq_test.go](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/backend/analytics/internal/bq/bq_test.go) ve [backend/analytics/internal/views/views_test.go](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/backend/analytics/internal/views/views_test.go) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/build.yml](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/.github/workflows/build.yml) ve [.github/workflows/reopen.yml](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/.github/workflows/reopen.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Uzun süreli bir görev bilgisayarı uyanık tutuyorsa kapak kapatma, güç kaynağı değişimi ve iş bitimindeki davranışı da gözleyin. Bekleyen insan onayı nedeniyle saatlerce açık kalan oturumla gerçekten işlem yapan derlemeyi ayrı değerlendirin. Enerji maliyeti özellikle dizüstü kullanımında görünür hâle gelir.

Aynı dal adını farklı depolarda kullanan ekipler için görünür görev başlığına depo adını da eklemek yararlı olur. Böylece inceleme sırasında doğru değişiklik kümesini daha hızlı seçebilirsiniz.

## Kullanım alanları
- İki bağımsız hatayı eşzamanlı ele almak.
- Onay bekleyen ajanları bulmak.
- Değişiklikleri terminalde test etmek.
- İnceleme yorumlarını ajana iletmek.

## Avantajlar
- Görev değiştirirken değişiklikleri rafa kaldırmak gerekmez.
- Genel görünüm hangi ajanın yanıt beklediğini gösterir.
- Editör ve fark görünümü yan yanadır.
- Bento hesabı gerekmez.

## Dezavantajlar
- Beta aşamasında. Windows sürümü henüz yok.
- Mac’te Apple Silicon ve macOS 12 veya üzeri gerekir.
- Desteklenen bir ajan ayrıca kurulmalıdır.
- Ayrı dizinlerdeki görevler aynı satırları değiştirirse birleştirme çakışabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **155** · Fork: **7** · Açık issue/PR: **21** · Son commit: [2026-12-22](https://github.com/ThreeDotsLabs/bento/commit/df43e102e5c221f3c1b9c97a36e0cd774dba925f) · Son sürüm: [v0.2.5](https://github.com/ThreeDotsLabs/bento/releases/tag/v0.2.5) (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/ThreeDotsLabs/bento)
- Değerlendirme (2026-12-27): aktif beta. Linux’ta Podman ile oturumun korunamadığı bildirilmiş.

**Geliştirme geçmişi.** [Ana dalda incelenen 17 kayıt](https://github.com/ThreeDotsLabs/bento/commits/6d609c07da6cf4af5006776958286d14beb0d565/) 2026-11-12 ile 2026-12-30 arasındaki 11 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-22 · df43e10](https://github.com/ThreeDotsLabs/bento/commit/df43e102e5c221f3c1b9c97a36e0cd774dba925f) — 104 dosyada 9338 satır eklenmiş, 943 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `internal/docs/pages/reference/settings.md` ve `internal/docs/pages/reference/space-yml.md`.

- [2026-12-22 · 945b202](https://github.com/ThreeDotsLabs/bento/commit/945b2027f7f6d6c6369de0b2390547ba3d8cc7d9) — 297 dosyada 10440 satır eklenmiş, 2442 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `internal/analytics/reportpb/usage.pb.go` ve `internal/remenvapi/remenvv1/stream.pb.go`.

## Best practices

**Ortak kaynakların etkisi**

Bento görevlerini incelerken dal, çalışma dizini ve hizmet adresini birlikte kaydedin. İki ayrı kaynaktan gelen kayıtları tek görünümde birleştirirken başlangıç kimliğini koruyun. Aynı adla görünen iki satırın aynı işi temsil ettiğini varsaymayın. Tersine, iki ayrı adın aynı temel kaynağa işaret etmesi de mümkündür. Bir olayın iki kez sayılması günlük toplamı artırır ve sorunun hangi kaynaktan geldiğini belirlemeyi zorlaştırır. Kaynak başına ayrı özetle birleştirilmiş özeti yan yana tutun.

Bir görevde veri şeması, diğerinde arayüz değiştiğinde iki çalışmanın kendi testlerinden geçmesi birleşik uygulamanın doğru davranacağı anlamına gelmez. İlk çalışma alanının ürettiği örnek yanıtı ikincisindeki bileşene verin. Eksik alan, yeniden adlandırılmış anahtar veya boş değer gibi uyuşmazlıkları birleşmeden önce görünür kılabilirsiniz. Bir işin diğerini beklemesi gerekiyorsa bu bağımlılığı görev tanımına yazın. Aksi hâlde her iki ajan da eski sözleşmeye göre ilerleyebilir.

- **Senaryo:** Görev dağıtımı → **Nasıl kullanılır:** Her ajana ayrı bir modül ve kabul testi verin.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Fark görünümünde eksik hata durumunu işaretleyip regresyon testi isteyin.
- **Senaryo:** Birleştirme → **Nasıl kullanılır:** İlk dal birleşince ikinci dalı güncelleyerek testleri tekrarlayın.

**Uygulama örneği.** İki çalışma dizininde farklı dosyaları düzenleyen görevler aynı geliştirme sunucusunu başlatmaya çalışsın. Git farkları birbirinden bağımsız kalabilir fakat ikinci süreç aynı bağlantı noktasını kullanamayabilir. Her görev için sunucu adresini ve geçici veri yolunu ayrı tutun. İki bağımsız başarılı testten sonra birleştirilmiş dalı da sınayın. Ortak yapılandırmadaki çelişki ancak o aşamada ortaya çıkabilir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/SECURITY.md).

## Alternatifler
Git worktree komutlarını zaten kullanan bir ekipte yeni aracın katkısı dizin oluşturmaktan çok çoklu işlerin izlenmesinde ortaya çıkabilir. Bir hafta boyunca bekleyen onayları ve unutulan çalışma dizinlerini sayın. VS Code üzerinden yürüttüğünüz mevcut inceleme adımlarının kaçını koruyabildiğinizi de not edin.

- **Git worktree** — dizinleri terminalden kendiniz yönetmek için.
- **VS Code** — mevcut eklenti düzeninizi korumak için.

## Karar özeti
- ✅ **Kullan:** Linux veya Apple Silicon Mac’te birkaç ajanın değişikliklerini tek ekrandan incelemek istiyorsan.
- ❌ **Kullanma:** Windows ya da Intel Mac desteği gerekiyorsa.
