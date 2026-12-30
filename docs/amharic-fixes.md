# Amharic fixes to do

A working list for the page-by-page Amharic review. Written 26 December 2026. Cross things off as they are fixed, and when a page is done, say so in the [changelog](changelog.md).

How to fix a line: find the English text exactly as it is on the page, then put the corrected Amharic in [`src/i18n/am-overrides.ts`](../src/i18n/am-overrides.ts) (it wins over `am.json`). More in [Translations](translations.md). Any new Amharic needs a check by an Amharic speaker or the parish priest before launch.

## 1. Wrong wording that visitors can see now

Both are on the About page.

| # | Where | English | Amharic shown now | What is wrong | Suggested fix (needs review) |
| --- | --- | --- | --- | --- | --- |
| 1 | About, "Who we are" | Hamere Noah Kidane Mihret is an Ethiopian Orthodox Tewahedo parish in Sioux Falls, South Dakota. The parish gathers around the Divine Liturgy, the sacramental life of the Church, prayer, teaching, and fellowship. | ሐመረ ኖህ ኪዳነ ምሕረት በደቡብ ዳኮታ በሱ ፎልስ ውስጥ የሚገኝ የኢትዮጵያ ኦርቶዶክስ ተዋህዶ ደብር ነው። ሰበካው በመለኮታዊ ቅዳሴ፣ በቤተክርስቲያኑ ምስጢረ ቁርባን ሕይወት፣ ... | "Sacramental life" became "the life of Holy Communion". Also ኖህ (should be ኖኅ) and ተዋህዶ (should be ተዋሕዶ). | ሐመረ ኖኅ ኪዳነ ምሕረት በደቡብ ዳኮታ በሱ ፎልስ የሚገኝ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ደብር ነው። ደብሩ በቅዳሴ፣ በቅዱሳን ምሥጢራት፣ በጸሎት፣ በትምህርትና በኅብረት ዙሪያ ይሰበሰባል። |
| 2 | About, clergy section | , which means service. Priests are entrusted with the sacramental life of the parish and with teaching and preaching the faith received by the Church. | ፣ ማለትም አገልግሎት። ካህናት የማኅበረ ቅዱሳንን ምሥጢረ ቁርባን ሕይወት እና ... | It names the organisation Mahibere Kidusan by mistake, and again turns "sacramental life" into Holy Communion. | ፣ ማለትም አገልግሎት። ካህናት የደብሩን የምሥጢራት አገልግሎት እንዲሁም ቤተ ክርስቲያን የተቀበለችውን እምነት የማስተማርና የመስበክ አደራ ተሰጥቷቸዋል። |

Copy the English from the page exactly: the dictionary matches the whole sentence.

## 2. Wrong entries that no page shows now

These sit in the dictionary, but no page uses the English text any more, so visitors do not see them. Fix or delete them if the text ever comes back.

| English starts with | What is wrong |
| --- | --- |
| Baptism is new birth into Christ ... | "Before the sacrament" became "ከቅዱስ ቁርባን በፊት" (before Holy Communion). "Godparents" became "አምላክ አባቶች" (God-fathers). It should be the christening father and mother, "የክርስትና አባትና እናት". |
| The Church blesses marriage as a sacrament ... | "Sacrament" became "ቅዱስ ቁርባን". It should be ምሥጢር. |
| The sacrament of holy matrimony | Shown as "የቅዱስ ጋብቻ ቁርባን". It should be ምሥጢረ ተክሊል. |
| Pastoral care, sacraments, and the shared life ... | "Sacraments" became "ቁርባን". It should be ምሥጢራት. |
| Practically, it means the priest knows your name ... | "Your sacraments" became "ምስጢረ ቁርባንህ", and the sentence is broken. |

## 3. Spelling to keep the same everywhere

| Use | Not | Where it still appears |
| --- | --- | --- |
| ሐመረ ኖኅ | ሐመረ ኖህ | about 18 places in the dictionaries |
| ተዋሕዶ | ተዋህዶ | 6 places |
| ምሥጢር, ምሥጢራት for sacrament | ቁርባን for "sacrament" | ቁርባን is only for Holy Communion or the Eucharist |
| ሱ ፎልስ for Sioux Falls (decided by Samson on 26 December 2026; the parish's own journal post uses it too) | ሲዩክስ ፎልስ, ሲኦክስ ፏፏቴ, ሲዎክስ ፎልስ | none now: changed in all 28 places |

Plain digits only (1, 2, 3), never Ge’ez numerals, except in the Faith calendar table. Ge'ez month and weekday names are fine.

## 4. Waiting for an answer or a check

- **Kidane Mihret meaning (Home):** I wrote "ኪዳነ ምሕረት ማለት የምሕረት ውል፣ የምሕረት ስምምነት ማለት ነው።" The request gave two words, so confirm this reading.
- **Feast ribbon (Home):** the wording now follows the "slightly more liturgical" version Samson chose on 26 December: "ዓመታዊ በዓሉ በየካቲት 16 ቀን በድምቀት ይውላል፤ ወርሃዊ መታሰቢያውም በየወሩ በአስራ ስድስተኛው ቀን ይከበራል።" It was suggested by an AI assistant and has not been read by a speaker. The English line is unchanged and still says "Kept especially on Yekatit 16, and remembered on the sixteenth of every month."
- **ቀሲስ ሃይለማርያም መልአከ (About):** መልአከ is placed after the name, as written. Confirm it is not meant to be a title in front, like መልአከ ብርሃን.
- **የአብነት ትምህርት (Services):** the English name is "Abinet education", and the line under it still talks about preparing for ordination. The parish may want that line reworded.
- **Faith, the seven sacraments:** have the priest read the whole section. In particular "በጳጳስ አንብሮተ ዕድና ጸሎት" (laying on of hands, replacing "እጅ አኖር" from the research) and "ይጠመቃሉ" (replacing "ትጠመቃለች").
- **Give and Services:** the preview forms on both pages are back, with their earlier Amharic. It is best-effort and has not been read by a speaker, and it will change when the real giving form and the Google Form replace the previews.
- **English names:** the English still says "Ermiyas Sahilu" and "Getu Hailemariam" while the Amharic now reads ሣህሉ and has no ጌቱ.
- **About header, English name:** the header writes the English name as "Hamere Noh Kidane Meheret", as supplied. The rest of the English text says "Hamere Noah Kidane Mihret". Pick one spelling for the English.
- **About clergy heading:** the main heading from the supplied text is used (የክህነት አደራና ቅዱስ አገልግሎት / A Sacred Calling to Serve). The same text suggests "የክርስቶስ መንጋ እረኞች / Shepherds of Christ's Flock" as a favourite for the design. It is a one-line swap if the parish prefers it.
- **About, Bible references:** the Amharic references are written as supplied (የማቴዎስ ወንጌል 21፥13 and 1ኛ ጴጥሮስ 5፥2). Check that the style matches the Amharic Bible the parish uses.

## 5. Not Amharic, but found on the way

- **Sunday start time:** Home now says 4:00 AM to 10:30 AM. The Services FAQ, the Visit page ("Arriving at 8:00 rather than 6:00") and the weekly schedule in `src/data/parish.ts` still say 6:00 AM. Pick one and make them match.

## 6. Already corrected (26 December 2026)

For reference while going page by page.

- **Home:** removed the line under "Two names. One calling."; new wording for the Kidane Mihret meaning, the feast ribbon, the Parish Journal line, the Sunday-times heading, and the invitation heading (ኑ ኀቤየ ኵልክሙ ስሩሓን, with the paragraph under it removed).
- **Services:** የአብነት ትምህርት now comes first in the teaching list.
- **About:** ሊቀ ብርሃናት ቀሲስ ኤርምያስ ሣህሉ, and መጋቤ ሥርዓት ቀሲስ ሃይለማርያም መልአከ.
- **Faith:** the sacraments section was rewritten from the Mahibere Kidusan research. The heading was wrongly "ቅዱስ ቁርባን" and is now ሰባቱ ምሥጢራተ ቤተ ክርስቲያን. The footer link now reads ሰባቱ ምሥጢራት.

- **About:** the history timeline ("How we got here") follows the parish's own text: new heading and introduction, longer dates (for example 5ኛው–6ኛው መቶ ክፍለ ዘመን and 1959 እ.ኤ.አ. (1951 ዓ.ም.)), and new titles and descriptions for all seven entries. The date column is wider in Amharic so these fit.
- **Sioux Falls:** written ሱ ፎልስ everywhere, including the address lines that were still in English letters.
- **About timeline, 1959 entry:** the title ራስ ገዝነት shows once in Amharic (the small label is hidden there); English still shows the label above "Autocephaly".
- **About, header, Tewahedo and clergy:** new text supplied by the parish in both languages. The small line under the Tewahedo heading ("ቃሉ ራሱ") and the old "Our spiritual fathers" gloss were removed, as the new text has none.