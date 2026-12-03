# OpenDots — Kendi bilgisayarına sahip, sürekli açık AI çalışma arkadaşları için açık kaynak iskelet

**Repo:** https://github.com/CopilotKit/OpenDots · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
OpenDots, OpenAI'ın "Dots" ürününün açık kaynak muadili olarak CopilotKit tarafından yayınlanan bir uygulama iskeleti (template). Her biri kendi rolü, izinleri ve kendi konteyner bilgisayarı olan "Dot" adlı AI ajanları oluşturmanızı sağlıyor; ajanlar doküman sayfaları (Spaces/Pages) üretiyor, sesli aramaya ve Slack'e bağlanabiliyor. Amaç hazır ürün değil: klonlayıp kendi altyapınızda çalıştırdığınız, üzerine kendi iş akışınızı kurduğunuz bir başlangıç noktası.

## Kullanım alanları
- Kişisel "AI çalışma alanı": araştırma yapan, not çıkaran, sayfa taslağı yazan uzman ajanlar.
- İnsan onaylı (human-in-the-loop) içerik üretimi: taslağı göster → onayla → sayfaya kaydet akışı.
- Web gezintisi + dosya + terminal gerektiren görevler için ajan başına izole konteyner bilgisayar.
- Sesli asistan denemeleri: WebRTC ile konuşurken arka planda işi ayrı bir "compute agent"a devretme.
- Slack içinden @mention ile ajan çağırma ve thread'de devam etme.
- AG-UI / CopilotKit ile ajan arayüzü mimarisini öğrenmek için referans kod tabanı.

## Avantajlar
- **MIT lisans**, tam kaynak erişimi; UI, araçlar ve izin modeli tamamen değiştirilebilir.
- **Gerçek onay akışları**: MCP yazma araçları ve sayfa kaydetme, sohbet içinde "Approve & run / Approve & save" kartıyla duruyor; onay olmadan çalışmıyor.
- **Ajan başına izolasyon**: OpenBot üzerinden her Dot'a ayrı tarayıcı profili, `/workspace` ve shell; ajan başına ayrı kimlik bilgisi üretiliyor.
- **Modern ve tanıdık stack**: React + Vite + TipTap editör, TanStack AI, CopilotKit Runtime, Hono; Node 24 ile 5 komutta ayağa kalkıyor.
- **Dürüst dokümantasyon**: README hangi özelliğin canlı servisle, hangisinin sadece yerelde doğrulandığını açıkça yazıyor (Slack ve sesli delegasyon hâlâ doğrulanmamış).
- **Test altyapısı var**: 344 Vitest testi, CI, Dockerfile ve compose dosyaları; 24 katkıcı, hızlı PR akışı.

## Dezavantajlar
- **"Tamamen self-host" değil**: Sohbetler CopilotKit Intelligence gerektiriyor. Ücretsiz plan sohbet içeriğini CopilotKit bulutuna yazıyor; gerçek self-host Team (100$/koltuk/ay) veya Enterprise lisansı istiyor. Yerel Docker değerlendirmesi macOS + hesap + 30 günlük lisansla sınırlı.
- **Alpha ve tek kullanıcı**: Paylaşımlı düzenleme, davet, dosya yükleme, çoklu kullanıcı kimliği ve ajanlar arası grup konuşması yok. Ekipler için doğrudan kullanılamaz.
- **Kurulum zinciri uzun**: Chat için Intelligence + model, bilgisayar için OpenBot servisleri, ses için ayrı sağlayıcı, Slack için Channels bağlantısı, uygulamalar için Composio. Her biri ayrı kimlik bilgisi ve ayrı hata kaynağı.
- **Güvenlik borcu**: Bağımsız incelemelerde `npm audit` 13 açık (2 kritik, 4 yüksek) bildirdi; ayrıca zamanlanmış arka plan işleri konteynerde değil uygulama sürecinde çalışıyor.
- **Platform ve olgunluk**: Windows'ta `npm run dev` sorunlu (POSIX'e özgü script), sürüm/etiket (release) yok, 3 haftalık repo. Yıldız sayısı hype kaynaklı, kod olgunluğunu göstermiyor.
- **Arama deneyimi zayıf**: Sesli aramada istenen çıktı görüşme sırasında gelmiyor; ilerleme görünmüyor, sonuç sonradan düşüyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **6.862** · Fork: **1.005** · Açık issue/PR: **80** · Son push: 2026-11-30 · Son sürüm: yok
- Son commit: 15 Ekim 2026 · Yıldız: 5.806 · Açık issue: 28 (PR'larla birlikte 82) · Son sürüm: yok (package.json 0.1.0, alpha)
- Değerlendirme: **aktif** — 29 Eylül 2026'da açıldı, 63 commit, 24 katkıcı, 54 açık PR; ancak sürümleme ve olgunluk henüz yok.

## Best practices
- **Senaryo:** Kişisel araştırma asistanı, veri dışarı çıkmasın → **Nasıl kullanılır:** Önce Team self-hosted lisansı ve kendi Kubernetes/Postgres/Redis kurulumunuzu planlayın; ücretsiz bulut planıyla hassas içerik sohbeti açmayın.
- **Senaryo:** Ajanın internete çıkıp dosya üretmesi gerekiyor → **Nasıl kullanılır:** OpenBot servislerini `docs/COMPUTERS.md` ile derleyin, `COMPUTER_RUNTIME=runsc` (gVisor) ile başlatın ve Dot bazında yalnızca gereken browser/file/shell iznini verin.
- **Senaryo:** E-posta/takvim gibi gerçek hesaplara dokunacak → **Nasıl kullanılır:** Composio'yu önce test hesabıyla ve salt-okunur araçlarla açın; yazma araçlarını onay kartı zorunlu bırakın, `OWNER_ID`'yi sabitleyin.
- **Senaryo:** Zamanlanmış görevler (her sabah brifing) → **Nasıl kullanılır:** Zamanlanmış Dot'un izinlerini konteynerden bile dar tutun; "Interrupted" kalan çalışmaları otomatik retry'lamayın, önce üretilen sayfa/dosyaları gözden geçirin.
- **Senaryo:** Kendi ürününüze temel arıyorsunuz → **Nasıl kullanılır:** Repoyu fork'layıp yalnızca AG-UI sohbet katmanı + onay kartlarını alın; Intelligence bağımlılığını kendi thread store'unuzla değiştirin (runtime'da `InMemoryAgentRunner` gibi örnekler mevcut), aksi halde lisans maliyeti ürüne yapışır.

## Alternatifler
- **OpenAI Dots** — Kapalı ama bakımı ve arama deneyimi hazır; hızlı sonuç istiyorsanız ve model esnekliği gerekmiyorsa.
- **OpenBot / OpenMuse (CopilotKit)** — Sadece izole ajan bilgisayarı veya kalıcı arka plan işi istiyorsanız, OpenDots'un tüm doküman katmanını taşımadan.
- **CopilotKit + AG-UI ile sıfırdan** — Kendi ürününüzü kuruyorsanız; template'in tek-kullanıcı varsayımlarını söküp atmak yerine doğrudan kendi mimarinizi kurmak daha temiz.
- **LangGraph / CrewAI + kendi UI** — Çoklu ajan orkestrasyonu ve kendi kalıcılık katmanınız öncelikliyse.

## Karar özeti
- ✅ **Kullan:** Tek kullanıcılı, kendi sunucunda çalışan, onay mekanizmalı ve bilgisayar erişimli bir ajan çalışma alanı prototipliyorsan; AG-UI/CopilotKit mimarisini öğrenmek veya kodundan parça almak istiyorsan; CopilotKit Intelligence lisans modeli sana uyuyorsa.
- ❌ **Kullanma:** Çok kullanıcılı bir ekip ürünü, ücretsiz ve tamamen bağımsız self-host, dosya yükleme/paylaşımlı düzenleme veya üretim SLA'sı gerekiyorsa; sadece "çalışan bir demo" isteyip altyapı kurmak istemiyorsan.
