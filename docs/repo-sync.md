# Star Signal eşitleme işleri

OpenCode otomasyonları Europe/Istanbul saat diliminde, aynı proje dizininde çalışır. Zamanlayıcı için OpenCode servisi, GitHub verisi için oturum açmış gh, yayın için Wrangler erişimi gerekir.

| Gün | Saat | GitHub sağlık verisi |
|---|---|---|
| Pazartesi–Cumartesi | 22.00 | python3 tools/repo_sync.py |
| Pazar | 22.00 | python3 tools/repo_sync.py --full |

Pazar işi günlük yayın kontrollerini de yapar. Normal mod yalnızca tarihsiz veya iki dilde tarihleri farklı kayıtları sorgular. Tam mod 20'şer projelik GitHub GraphQL sorgularıyla yıldız, fork, açık issue ve PR, varsayılan dalın son commit'i, son sürüm, son push ve arşiv durumunu alır. Her başarılı yanıtın İstanbul tarihi sağlık bölümünün ilk maddesine yazılır. Karşılaştırma sayfası iki projenin kendi kayıtlarını kullanır. Tarihli editoryal değerlendirmeler otomatik değiştirilmez.

Her iki komuta eklenen `--dry-run` GitHub sorgularını gerçekleştirir ve dosya yazmaz. Kısmi hatada başarısız kayıt eski tarihini korur, komut sıfırdan farklı kodla çıkar. Genel kimlik doğrulama hatasında yayın durdurulur.

1. Kaynaklar değiştiyse `python3 tools/katalog-uret.py` çalıştır. Ardından `python3 tools/site-uret.py` ile derle.
2. `python3 tools/review_diff.py` tek istekle üretimdeki içerik özetlerini karşılaştırır. Özet iki dilin Markdown dosyalarına, İngilizce katalog girdisine ve tema anahtarına dayanır. Derleme zamanı özete girmez. İlk yayında sunucuda özet dosyası olmadığı için tüm kayıtlar listelenir.
3. `publish` yeni veya değişen incelemeleri gösterir. `only_live` doluysa önce kaynak farkını araştır. Otomatik silme yapma. Yalnızca tasarım veya uygulama kodu değişiklikleri bu inceleme listesine girmez.
4. `npm test`, `python3 -m unittest discover -s tests` ve Chromium kurulu Python Playwright ile `python3 tests/browser_catalog.py` çalıştır.
5. Yayın gerekiyorsa siteyi tek sürüm olarak dağıt. Ortak katalog, veri dosyaları ve ilgili incelemeler birlikte değişebilir. Sonrasında canlı özet farkı ve sitemap farkı boş olmalı.

Yeni incelemede sağlık bölümünün ilk maddesi TR için `- **Veri tarihi YYYY-MM-DD:**`, EN için `- **Data as of YYYY-MM-DD:**` biçiminde başlar. Tarih bilinmiyorsa bir tarih uydurma. İlk maddeyi `- —` olarak bırak ve günlük komutla tamamla. Ölçümler için sürüm, tarih, ortam ve doğrudan rapor bağlantısını ilgili iddianın yanında ver.
