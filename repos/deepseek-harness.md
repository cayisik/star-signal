# deepseek-harness — Model, araçlar, oturum kaydı ve hatta ajan döngüsünün bile eklenti (plugin) olduğu, tamamen bileştirilebilir açık kaynaklı bir ajan çalışma zamanı

**Repo:** https://github.com/deepseek-ai/deepseek-harness · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
deepseek-harness (`dsh`), DeepSeek AI'ın 13 Ağustos 2026'da yayımladığı, Cordis eklenti çerçevesi üzerine kurulu bir ajan "iskeleti" (harness). İddiası adında gizli: "Everything is a Plugin" — model bağdaştırıcısından araç kayıt defterine, oturum kaydından kum kutusuna (sandbox), arayüzden ajan döngüsünün kendisine kadar her şey değiştirilebilir bir eklenti. Yani hazır bir kodlama ajanı değil, bir kodlama ajanının *üretileceği makine*; bugün `npx @deepseek-ai/dsh web` ile Web UI (varsayılan http://127.0.0.1:3080) açılır, ancak proje hâlâ "developer preview" aşamasında ve uyumluluk kıran değişiklikler açıkça vaat ediliyor.

## Kullanım alanları
- Ajan altyapısı geliştirmek: döngüyü, araçları veya politikayı değiştirerek kendi ajanını monte etmek
- Harness araştırması / kontrollü karşılaştırmalar: Minimal mod bir baz çizgi, PTC ("Code Mode") toplu/rutin iş için
- Çok ajanlı sistemler: alt ajanlara iş dağıtma, hatta Claude Code / Codex'i alt ajan olarak çağırma (varsayılan kapalı)
- Denetlenebilir, tekrar oynanabilir (replay) ajan çalıştırmaları: eklemeli (append-only) oturum kaydı, "modele görünen = kaydedilen" kuralı
- Creator modu: ajanın sohbet üzerinden kendi eklentisini yazıp çalışma anında takması
- Web UI / masaüstü / headless / SDK / ACP yüzeylerinden aynı eklenti ağacını çalıştırma

## Avantajlar
- Gerçek anlamda "her şey eklenti": ajan döngüsü (`packages/core/agent-loop`) bile sıradan bir paket; config'de değiştirirsin, çekirdeği yamamana gerek yok
- Modelden bağımsız: ~40 sağlayıcı; alt ajanlar rakip ajana bile devredilebilir, Claude Code / Codex köprüleri var
- Gerçek OS kum kutusu: Linux'ta bwrap + Landlock, macOS'ta Seatbelt, Windows'ta kısıtlı ACL jetonu; güvenlik boşluğu durumunda kapatan (fail-closed) tasarım
- Append-only oturum kaydı: modelin gördüğü her şey log'dan yeniden kurulabilir; onaylar, sıkıştırma özetleri de aynı log'da — izlenebilirlik sınıfının en iyisi
- Cordis kökeni: Koishi içinde dört yıllık üretim geçmişi olan eklenti çalışma zamanı; MIT lisansı, npm'den tek komutla kurulum

## Dezavantajlar
- Developer preview, kararlı sürüm yok: README açıkça "THERE WILL BE COMPATIBILITY-BREAKING CHANGES" diyor; GitHub'da release bile yayınlanmamış (API 404)
- Token faturası yüksek: aynı modelde Pi'ye göre ~10 kat, diğer çerçevelere göre ~3 kat fazla giriş tokenu ölçülmüş (tek test, ama yön tutarlı); tam esnekliğin bedeli herkesin ödediği ek bağlam
- Güven sınırı kaygan: kum kutusu araç çalıştırmasını sınırlar ama eklentiler süreç içi, kum kutusu dışında çalışır — bir `dsh` eklentisini npm postinstall scripti gibi düşündün; ayrıca sandbox yazmayı sınırlıyor, okuma/ağ serbest
- Karmaşıklık: 300+ paket, katmanlı YAML bileşimi (~522 satır base bundle); bir satırı değiştirmek için neredeyse her şeyi bilmek gerekiyor
- Yeni kullanıcı dokümantasyonu zayıf, mimari dokümanlar devasa (~170 bin satır); Issues kapalı, geri bildirim Discussions üzerinden — hata geçmişi rakiplere göre okuması zor
- Bilinen preview hataları: `CLAUDE.md` + `AGENTS.md` ikisi birden okunduğu için özdeş dosyalar bağlamı iki kez enjekte ediyor; üçüncü taraf uyumluluk listesi ince (41 uyumlu / 219 dikkat gerektiriyor)

## Repo sağlığı
- Son commit: **17 Aralık 2026** · Yıldız: **298.155** · Açık issue: **0** (Issues kapalı, Discussions kullanılıyor — backlog buradan okunamıyor) · Son sürüm: **yok** (GitHub Release yayınlanmamış; alpha etiketleri var, `releases/latest` 404) · Oluşturma: 13 Ağustos 2026 · Arşivlenmedi
- Değerlendirme: **aktif** — 4 ayda ~298K yıldız ve günlük commit; ancak "aktif" ile "üretime hazır" aynı şey değil, preview etiketi sürüyor

## Best practices
- **Pilot kurulum (izole makine/VM):** Üretim kimlik bilgisi, SSH anahtarı, tarayıcı profili olmayan tek kullanımlık bir VM veya konteynerde çalıştır → önce token tüketimini küçük görevde ölç, sonra dene.
- **Sürüm sabitleme:** Kıran değişiklikler vaat edildiği için sürümü pinle; `dsh --profile web --dump-config` ile gerçekten monte edilen eklenti ağacını incele.
- **Eklentiye şüpheyle yaklaş:** Eklentiyi shell erişimi eşdeğeri say; bilinmeyen eklenti kurma, her paketi tek tek incele.
- **Günlük kodlama için:** Acelecilik varsa Claude Code / Codex / Pi kullan; `dsh`'yi harness araştırması ve altyapı deneyi için ayır.

## Alternatifler
- **Claude Code** — abonelikle çalışan, cilalı, anahtar teslimi günlük kodlama ajanı istiyorsan
- **Codex CLI** — güvenlik ve kararlılık önceliği, OS düzeyinde kum kutusu istiyorsan
- **OpenCode** — topluluk yönetimli, kararlı bir günlük sürücü istiyorsan
- **Pi** — minimalizm ve düşük token maliyeti istiyorsan
- **Hermes / diğer minimal harness'lar** — gömülü, yapılandırılabilir ama hafif bir iskelet yeterliyse

## Karar özeti
- ✅ **Kullan:** Ajan altyapısı veya çok ajanlı sistem kuruyorsan; döngü dahil her parçayı değiştirebilmek, denetlenebilir oturum kaydı ve PTC/Creator gibi modlar işine yarıyorsa; preview riskini ve token maliyetini göze alıyorsan.
- ❌ **Kullanma:** Bugün kod yazacak kararlı, cilalı bir ajan arıyorsan; son teslimi olan işte kullanacaksan; eklenti güvenliği ve kum kutusu kapsamı (özellikle ağ/dışa sızma) senin için kritikse — önce 3-6 ay bekle, ekosistemin oturduğunu gör.
