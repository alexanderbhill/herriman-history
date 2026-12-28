# Herriman History

**Live site:** https://herrimanhistory.alexanderbhill.com

The history of Herriman, Utah, from a clear creek and three log cabins to a city of more than 63,000. An independent local history project.

## Pages

| File | What it is |
|---|---|
| `index.html` | Splash with the year slider, the 1997/2019 aerial comparison, and ways in |
| `story.html` | The story, one year at a time, with a photo for each |
| `walk.html` | The History Walk on a map you can drag and zoom, with audio and I Spy clues |
| `humans.html` | *Humans of Herriman*: how the oral history project came to be, and excerpts from the interviews |
| `artifacts.html` | Letters, maps, signs, buildings, and the 1997 and 2019 aerial photos |
| `trail.html`, `sheep.html`, `ditch.html` | Games: The Locust Trail, Bring in the Sheep, and Water Turn |
| `resources.html` | Games, printables, quiz, myths, class questions, and research links |
| `books.html` | Both books, and *Humans of Herriman* as a PDF |
| `participate.html` | Ways to take part, and the form for photos, stories, corrections, and volunteers |
| `sources.html` | Sources and photo credits |

## How it's built

Plain HTML, CSS, and JavaScript. No build step.

```
css/site.css            all styles
js/scene.js             the moving picture behind the year slider
js/scene-data.js        camera, streets, creek, and landmarks, placed from real coordinates
js/walk-data.js         the six walk stops: text, coordinates, clues
js/walk.js              the map and pins
js/walk-map.js          streets, buildings and parks around the walk, from OpenStreetMap
lib/leaflet/            Leaflet 1.9.4, which moves and zooms the map
js/humans-data.js       Humans of Herriman excerpts, quoted from the published book, with page numbers
js/humans.js            excerpt cards with photos, Spanish/English toggle
css/humans.css          styles for the Humans of Herriman page
js/artifacts-data.js    titles, notes, and credits for the artifacts built into the site
js/quiz.js              quiz questions
js/trail.js, js/sheep.js, js/ditch.js   the games (styles are in css/games.css)
images/                 photos, maps, and the logo
images/years/           the home page picture for each year, all from one camera (-s is the smaller size)
downloads/              printable PDFs (including the History Walk brochure, a tri-fold) and the book
wrangler.toml           Cloudflare Pages settings
```

New artifacts and captions are added at alexanderbhill.com/admin, and contact messages go there too.

Every push to `main` publishes to Cloudflare Pages. Pushes to other branches get their own preview address.

The header and footer are repeated in each HTML file, so a change to the menu has to be made in all of them.

## Sources

- U.S. Department of Agriculture aerial photos (NAIP) and U.S. Geological Survey elevation, by way of The National Map and Microsoft Planetary Computer (2011, 2014, 2018, and 2024). The home page, every year.
- [Utah Geospatial Resource Center](https://gis.utah.gov/products/sgid/cadastre/parcels/), Salt Lake County parcels with year built (CC BY 4.0). When each building appears on the home page.
- [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), Open Database License. Building, park and cemetery outlines, and the map on the walk.
- Andrew Jenson, *Encyclopedic History of the Church of Jesus Christ of Latter-day Saints* (Deseret News, 1941), p. 333. Settlement, population of 71, 1858 move, and leadership.
- [Fort Herriman monument](https://www.hmdb.org/m.asp?m=35032), Utah Pioneer Trails and Landmarks Association and Daughters of Utah Pioneers, 1933.
- [Pioneer Rock Church marker](https://www.hmdb.org/m.asp?m=35031), Daughters of Utah Pioneers no. 282, 1963.
- [Thomas Butterfield monument](https://www.hmdb.org/m.asp?m=34506), “A Man of Great Courage,” 1976.
- [Church History Biographical Database](https://history.churchofjesuschrist.org/chd/individual/thomas-jefferson-butterfield-1811?lang=eng), entries for Thomas Jefferson Butterfield, John Jay Stocking, Robert Cowan Petty, and McGee Harris. Life dates.
- [Joseph Smith Papers](https://www.josephsmithpapers.org/person/henry-harriman-herriman), biography of Henry Harriman.
- [Susannah Kidd Crane](https://findagrave.com/memorial/9033784/susannah-crane) and [McGee Harris](https://www.findagrave.com/memorial/62959529/mcgee-harris), Find a Grave, with obituary and family histories.
- *Herriman Irrigation Co. v. Butterfield Mining & Milling Co.*, [19 Utah 453 (1899)](https://hallapproved.com/ut/cases/supreme/1899/8672005), and *Herriman Irrigation Co. v. Keel*, [25 Utah 96 (1902)](https://hallapproved.com/ut/cases/supreme/1902/8672291).
- Albert “Bert” Crane, Alice Crane, and Eugene Halverson, [“Butterfield Canyon History.”](http://eugenehalverson.blogspot.com/2015/11/butterfield-canyon-history.html) Mining, the canyon trail, and the loss of water.
- “[Community Profile: Herriman](https://www.deseret.com/1992/3/23/18976193/community-profile-herriman),” *Deseret News*, March 23, 1992. Population in 1940 and 1990, and the earlier incorporation vote.
- Herriman City, annual comprehensive financial reports. Early history, 1854 harvest, 1870 population, and sheep ranching.
- Kaili Sparks, “[The Herriman Chapels](https://www.intermountainhistories.org/items/show/14),” Intermountain Histories, Brigham Young University.
- “[Herriman Ward](http://ldspioneerarchitecture.blogspot.com/2016/08/herriman-ward.html),” Historic LDS Architecture, 2016.
- “[Hilda Grabner and the Evacuation of Lark, Utah](https://www.kennecott-groundbreakers.com/stories/hilda-grabner-and-the-evacuation-of-lark-utah),” Kennecott Groundbreakers; and “[Company Towns](https://exhibits.lib.utah.edu/s/ghost-towns/page/company-towns),” University of Utah.
- “[Herriman celebrates 25th anniversary of incorporation](https://www.herrimanjournal.com/2024/06/04/493890/herriman-celebrates-25th-anniversary-of-incorporation),” *Herriman Journal*, June 4, 2024.
- “[James Lynn Crane, Herriman’s first mayor, dies at age 80](https://www.ksl.com/article/46405632/james-lynn-crane-herrimans-first-mayor-dies-at-age-80),” KSL.com, October 2018.
- “[Community Center Opens](https://www.herriman.gov/blog/community-center-opens),” Herriman City, July 20, 2026.
- “[Herriman, UFA break ground on Fire Station 103](https://www.herrimanjournal.com/2025/11/12/552765/herriman-ufa-break-ground-on-fire-station-103),” *Herriman Journal*, November 12, 2025.
- “[National Guard Takes Blame for Utah Wildfire](https://www.npr.org/2010/09/20/129986485/national-guard-takes-blame-for-utah-wildfire),” NPR, September 20, 2010; and [KSL.com](https://www.ksl.com/article/28939769/five-property-owners-file-lawsuit-over-2010-fire), 2014.
- U.S. Census Bureau, decennial censuses for 2000, 2010, and 2020, and the 2025 estimate; University of Utah Gardner Institute, [2020 census fact sheet](https://gardner.utah.edu/wp-content/uploads/C2020-Counties-FS-Aug2021.pdf).
- *Humans of Herriman* project plan (May 2025), working notes, and Utah Humanities oral history grant final report (grant OH25.11, 2026). Project history, interview questions, interview counts, launch event, and student survey comments on the Humans of Herriman page.
- U.S. Census Bureau, [QuickFacts: Herriman city, Utah](https://www.census.gov/quickfacts/fact/table/herrimancityutah,US/PST045224); Kem C. Gardner Policy Institute, [Utah's Hispanic or Latino population fact sheet](https://d36oiwf74r1rap.cloudfront.net/wp-content/uploads/2024/07/Hispanic-FS-July2024.pdf), July 2024 (427% growth, 2010–2020).
- "[Herriman demonstration at City Hall](https://www.abc4.com/news/wasatch-front/herriman-demonstration-city-hall/)," ABC4, 2025.
- *Humans of Herriman* (Friends of Herriman, 2026). School closure, cemetery, and incorporation memories.
- “[New recreation center opens in Herriman](https://www.deseret.com/2011/3/18/20370465/photos-new-recreation-center-open-in-herriman),” *Deseret News*, March 18, 2011.
- U.S. Geological Survey, [3D Elevation Program](https://www.usgs.gov/3d-elevation-program) and National Map imagery; U.S. Census Bureau, TIGER/Line roads and water, 2025. Used to draw the home page scene.
- [Warren Foote Emigrating Company Journal, June to September 1850](https://user.xmission.com/~nelsonb/foote.htm), Church History Library, MS 686; and the Church History Biographical Database entry for [John Jay Stocking](https://history.churchofjesuschrist.org/chd/individual/john-jay-stocking-1806?lang=eng). Used for The Locust Trail.
- William Clayton, *The Latter-day Saints’ Emigrants’ Guide* (St. Louis, 1848). Distances in The Locust Trail.
- Collected histories of the Herriman Historical Committee, and recollections shared by longtime residents and local historian Claudia Bowles.

## Photo credits

| Image | Credit |
|---|---|
| Stone farmhouse; Herriman road; Land & Stock certificate | Riverton Historical Society |
| House at 125 North Pioneer Street | Salt Lake County Archives, Tax Appraisal Photographs, serial 41-690 |
| Portrait of Thomas Jefferson Butterfield | Church History Biographical Database, The Church of Jesus Christ of Latter-day Saints |
| Canyon in autumn; City Hall and park; J. Lynn Crane; photos and portraits on the Humans of Herriman page (`images/hoh-*.jpg`) | Courtesy of Herriman City, from *Humans of Herriman* |
| America 250 Utah Community Project mark (`images/america250-utah.png`) | From the back cover of *Humans of Herriman* |
| Parade float, 1956–57; rock wall | Shared by Herriman City on social media |
| Map of Utah, 1874 | John Codman, The Mormon Country (New York, 1874). Public domain. |
| Topographic map | U.S. Geological Survey. Public domain. |
| Cover of Humans of Herriman | Friends of Herriman, 2026 |
| All other photographs and maps | From community files. If one is yours, or you know who took it, please [tell us](https://herrimanhistory.alexanderbhill.com/participate) so we can credit it properly. |

## Corrections and contributions

The form on the Participate page sends to the inbox at alexanderbhill.com/admin, along with the forms on the author’s other sites.

Use the [Participate page](https://herrimanhistory.alexanderbhill.com/participate) or open an issue here. Please say where your information came from.

## After changing a script, style sheet or hero picture

Browsers keep those files for 4 hours. Change the `?v=…` on their links in the `.html` files (and `V` for the yearly pictures in `js/scene.js`) so visitors get the new version right away.
