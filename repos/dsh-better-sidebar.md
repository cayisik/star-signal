# DSH-better-sidebar — DSH'nin sağ kenarını dosya, git, terminal ve yan sohbet için tam bir çalışma tezgâhına çeviren eklenti

**Repo:** https://github.com/omdsh-dev/DSH-better-sidebar · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DSH'nin sağ kenar çubuğunu dosya ağacı, düzenlenebilir editör, git paneli, görev izleyici, yan sohbet ve alt panelde sekmeli terminal ile genişletir. Aynı zamanda `ctx.betterSidebar` adında bir servis açar; başka eklentiler bu servise kendi sekmelerini ve dosya önizleyicilerini kaydedebilir. Yani hem kullanıcıya hazır bir çalışma alanı, hem de eklenti yazarları için bir yan panel altyapısı sunar. Tek npm paketinde host ve tarayıcı yarısı birlikte gelir.

## Kullanım alanları
- **Kod okuma ve düzenleme:** tembel yüklenen dosya ağacı, git durumuna göre renklenen satırlar, genel arama, CodeMirror düzenleme, Markdown + Mermaid önizleme.
- **Git iş akışı:** Source Control grupları (Merge / Staged / Changes), commit mesajı üretme, dal ve senkron bilgisi; ayrı sekmede salt okunur commit grafiği (dal/etiket rozetleri, commit detayı).
- **Yan sohbet (beta):** üst oturumun bağlamını devralan, bağımsız çalışan, kuyruğu görünür ve geri alınabilir iş parçacıkları; tek tıkla oturuma terfi.
- **Görev izleme:** alt ajan topolojisi (workflow grafiği veya ağaç) ve arka plan işleri; çıkış kodu, canlı çıktı, zorla sonlandırma.
- **Alt çalışma tezgâhı:** sürükleyerek bölünen paneller, çoklu terminal sekmesi, oturum başına kalıcı yerleşim; terminal süreçlerini host'un `ctx.webTerminals` servisi sağlar, eklenti kendi PTY'sini taşımaz.
- **Eklenti geliştirme:** `registerTab` / `registerFileViewer` ile kendi DSH eklentinize sekme veya dosya görüntüleyici ekleme.

## Avantajlar
- Kapsam geniş: 6 yerleşik sekme ve 4 görüntüleyici, dışarıya açılan API'nin **aynı** sürümüyle yazılmış; dış eklentilerle yetenek farkı yok.
- Sürüm uyumu belgelenmiş: 14 DSH paketi `^0.2.2-rc.1` tabanına sabit, `dsh.plugin.json` ayrıca `engines.dsh: >=0.2.2-rc.1` diyor; README'de 0.1.6'dan 0.2.2'ye kadar kurulacak eklenti sürümünü gösteren tablo var.
- Mühendislik disiplini yüksek: `ci.yml` + `release.yml`, `make check`, gerçek mount duman testi (`make mount`), Windows CI, iki dilli CHANGELOG.
- Ekosistem canlı: README 36 eklenti listeliyor (28 sekme, 4 görüntüleyici, 4 iyileştirme); GitHub konusu 30+ gösteriyor.
- Güvenlik duruşu yazılı: rotalar Host başlığı güven sınırının arkasında, `fs.write` atomik, git yalnızca CLI ile çağrılıyor, HTML önizlemeleri opak kaynaklı sandbox iframe'de.

## Dezavantajlar
- **Sürüm hattı kırılgan.** 0.x caret bir minor atlayamadığı için her DSH hattı ayrı yapı ister: 0.2.1-rc.1–rc.5 (bugün npm `latest`) kullanıcısı `0.28.2`'ye sabitlemek zorunda; `v0.29.0` npm'e hiç yayınlanmadı. Pazar yeri kurucusu host sürümüne bakmadan `latest` seçtiğinden 15 açık issue "plugin does not support the DSH version in use" / "install failed" başlıklı; #1122 peer aralığının gevşetilmesini istiyor.
- **Dosya sistemi sınırı yok.** README açıkça söylüyor: v0.23.0'dan beri `fs` rotaları çalışma alanı (workspace) kapsama denetimi yapmıyor; host kullanıcısının erişebildiği her yol okunup yazılabiliyor. Hassas makinelerde bu, eklentiyi tam dosya erişimiyle çalıştırmak demek.
- **Kurulum sürtünmesi.** 18 peer bağımlılık var; aralarında üçüncü taraf `@huanlin/dsh-plugin-better-locale ^0.1.0` ve `react ^18.2.0` da bulunuyor. Profilde karışık `@deepseek-ai/dsh-*` kopyaları varsa host `DesktopHostFatalError` ile açılmadan ölüyor; teşhis için `check-profile-host-tree.mjs` gerekiyor.
- **İnceleme kuyruğu birikiyor.** 155 açık issue ve 74 açık PR var; en eski açık PR 17 Ağustos 2026 tarihli (depo 7 Ağustos'ta açılmış). 100+ katkıcıya rağmen 966 commit tek bakımcıda (Menghuan1918).
- **Kaynak maliyeti.** README "başlangıçta ~325KB çekirdek" diyor; bu iddia depodan doğrulanamıyor. Belgelenen davranış ise şu: açık dosya başına oturumluk tek `changes.ops` yoklayıcısı, git merceğinin ayrı yoklayıcısı, açılmış her dizin için `fs.watch` (bağlantı başına 64 tutamaç, 150 ms debounce) ve oturum başına localStorage durumu.
- **Bilinçli eksikler:** git push/pull/fetch yok, ağaç yalnızca açılmış dizinleri izliyor, Markdown önizlemesi kaydedilmiş dosyayı gösteriyor, 768px altında alt panel yok, tablo/PDF/Office önizlemesi host sürümüne bağlı.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **5.549** · Fork: **578** · Açık issue/PR: **155** · Son commit: **2026-12-20** · Son sürüm: **v0.35.1** (2026-12-13) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 20 Aralık, son push 22 Aralık 2026 (2026-12-22); son sürüm v0.35.1 (13 Aralık) ile 3 Aralık'taki v0.33.0'ın ötesine geçilmiş, yıldız 5.412'den 5.549'a çıkmış ve açık issue/PR 246'dan 155'e düşmüş.

## Best practices
- **Senaryo:** DSH 0.2.1-rc.5 (npm `latest`) kullanıyorsunuz → **Nasıl kullanılır:** `@latest` yazmayın; `dsh plugin --profile web add dsh-better-sidebar@0.28.2` ile sabitleyin. 0.2.2-rc.1'e geçince `@0.30.1`'e yükseltip tarayıcıyı Cmd/Ctrl+Shift+R ile yenileyin.
- **Senaryo:** Kurulumda `Ignored build scripts` veya "24 saatten yeni sürüm" hatası → **Nasıl kullanılır:** profil dizininde (`~/.dsh/profiles/web`) `pnpm approve-builds` çalıştırın; sürüm 24 saatten yeniyse bekleyin veya komutu tekrarlayın.
- **Senaryo:** Sayfada iki kenar çubuğu ya da host açılışta ölüyor → **Nasıl kullanılır:** `~/.dsh/profiles/web/cordis.patch.yml` içindeki eski `- insert: ... better-sidebar ...` satırını silin; karışık host ağacı için eklentinin `scripts/check-profile-host-tree.mjs` betiğini çalıştırıp onarım komutunu uygulayın.
- **Senaryo:** Kendi eklentinize sekme eklemek → **Nasıl kullanılır:** `import type {} from 'dsh-better-sidebar'` ile tip birleşmesini tetikleyin, `export const inject = ['betterSidebar']` yazın ve `ctx.effect(() => ctx.betterSidebar.registerTab({ id: 'my-plugin:db', title: 'Database', component: … }))` döndürün. Servis **yalnızca tarayıcı yarısındadır**; host tarafı `/sidebar/api/*` rotalarını kullanır.
- **Senaryo:** Hassas makinede kullanım → **Nasıl kullanılır:** `fs` rotalarını sınırlanmamış kabul edin (ayrı kullanıcı/konteyner), HTML sandbox'ını açık bırakın, kapatmayı yalnızca güvendiğiniz içerikte yapın.

## Alternatifler
- **DSH'nin yerleşik sağ paneli** (dosya önizleme, terminal, tarayıcı) — sadece bakmak yetiyorsa, sürüm pinleme derdi olmadan.
- **dsh-file-review-tab / dsh-sidebar-qa / dsh-sidenote** — diff inceleme, seçip sorma veya not alma gibi tek bir ihtiyaç için daha hafif eklentiler.
- **VS Code / Cursor + DSH terminali** — editör ve git GUI zaten varken.
- **git + ripgrep + tmux** — yalnızca arama ve geçmiş için panel istemiyorsanız, sıfır eklenti yükü.

## Karar özeti
- ✅ **Kullan:** Günün çoğunu DSH'de geçirip dosya + git + terminal + yan sohbeti tek panelde istiyorsanız; host sürümünüzü sabitleyebiliyorsanız; kendi eklentinize sekme ekleyecekseniz.
- ❌ **Kullanma:** DSH 0.2.1 hattında `@latest` ile kurmaya çalışacaksanız; çok kullanıcılı veya hassas bir makinede dosya sistemi sınırı olmadan çalıştıracaksanız; ayda bir dosya bakmak için bu kadar yüzey istemiyorsanız.
