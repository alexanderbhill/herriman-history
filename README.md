# Herriman History

**Live site:** https://herrimanhistory.alexanderbhill.com

Herriman History tells the story of Herriman, Utah, as one narrative arc in five chapters, from Butterfield Creek and Fort Herriman to the *Humans of Herriman* book and the voices of a growing community. It's a project of [Friends of Herriman](https://www.friendsofherriman.org/), the nonprofit supporting parks, trails, arts and culture in Herriman.

The chapters:

- **Prologue — The creek:** Native foothills, Butterfield Settlement, and Mary Jane Parker Butterfield
- **1 · Fort Herriman (1851–1858):** the fort, its square, and Myth or Fact
- **2 · A small town on Pioneer Street (1858–1999):** the Butterfield Tunnel water fight, Jeannette Crane, Bert Crane, and the people behind the street names
- **Interlude — The Herriman History Walk:** a six-stop self-guided tour of Main Street and Pioneer Street, with narration, Listen buttons, I Spy clues, and printable sheets
- **3 · Fields to rooftops (1999–today):** incorporation, verified Census growth, the Then & Now aerial slider, the 2010 fire and Herriman High, Real Academy, and women governing the boom
- **4 · Voices of a growing community:** the *Humans of Herriman* finale (61 interviews, 13 countries, 37 student historians), kids' quiz and pioneer games
- **Appendices:** full timeline, photo box, research links, ways to get involved, and credits/sources

The blue pioneer-wagon logo (`logo.svg`, `favicon.svg`, `og-image.svg`) is traced from the exact wagon on Herriman's former city flag — three-quarter view, white hoop stripes, rear oval opening, tongue to the left, three spoked wheels. Site colors match the flag: bright wagon blue `#159CD8` (darkened to `#0B5FA5`/`#073E6E` where text contrast requires it) on white/`#F4FAFF`, with black `#111111` lettering.

## How it's built

It's a single static page with no build step and no dependencies.

```
index.html      the whole site: HTML, CSS and JavaScript
favicon.svg     blue pioneer-wagon site icon on white
logo.svg        blue-wagon logo mark
og-image.svg    social sharing image
images/         34 historical photos and documents (see Photo credits below)
README.md       this file
```

Fonts load from Google Fonts (Newsreader and Public Sans). Walk progress is saved in the visitor's own browser only.

## Making changes and deploying

The site is hosted on **Cloudflare**, connected to this GitHub repo. Every push to the `main` branch publishes the site automatically to herrimanhistory.alexanderbhill.com.

To edit:

1. Change `index.html` or add files to `images/`.
2. Commit and push to `main`.
3. Cloudflare redeploys within a minute or two.

To preview locally, open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

Photo credits live in the `PHOTOS` list near the top of the page's script. The gallery and the credits table are both built from that list, so a credit only needs to be updated in one place.

## Sources

### Text sources

- Andrew Jenson, *Encyclopedic History of the Church of Jesus Christ of Latter-day Saints* (Deseret News, 1941), p. 333.
- Fort Herriman monument, Utah Pioneer Trails and Landmarks Association and Daughters of Utah Pioneers, 1933. [HMdb marker 35032](https://www.hmdb.org/m.asp?m=35032)
- Pioneer Rock Church marker (DUP marker #282), Daughters of Utah Pioneers Camp Herriman, 1963. [HMdb marker 35031](https://www.hmdb.org/m.asp?m=35031); text also recorded at [Waymarking](https://waymarking.com/waymarks/wmBBBQ_Pioneer_Rock_Church_282)
- Thomas Butterfield monument, "A Man of Great Courage," erected 1976 at 5850 W 13100 S. [HMdb marker 34506](https://www.hmdb.org/m.asp?m=34506)
- Kaili Sparks, ["The Herriman Chapels,"](https://www.intermountainhistories.org/items/show/14) *Intermountain Histories*, Charles Redd Center for Western Studies, BYU.
- "Herriman Ward," [LDS Pioneer Architecture](https://ldspioneerarchitecture.blogspot.com/2016/08/herriman-ward.html) (on the 1925 chapel), Aug. 4, 2016.
- Joseph Smith Papers, biography of Henry Harriman (Herriman).
- "James Lynn Crane, Herriman's first mayor, dies at age 80," KSL.com, Oct. 12, 2018.
- Herriman City, ["Community Center opens"](https://www.herriman.gov/blog/community-center-opens) (barracks, Lions Club, first City Hall, 2026 reopening).
- Herriman City, [Cemetery](https://www.herriman.gov/cemetery) information and the [Original Settlers plaque](https://herriman.org/cemetery).
- Unified Fire Authority, [Station 103](https://unifiedfireut.gov/location/station-103/) (station opened 1978), and [Herriman City municipality report](https://unifiedfireut.gov/wp-content/uploads/08-Herriman-City-Municipality-CRA.pdf) (new Station 103).
- Salt Lake County Archives, ["Lost House: Herriman"](https://slcoarchives.wordpress.com/2012/05/25/lost-house-herriman/).
- [Herriman, Utah](https://www.familysearch.org/en/wiki/Herriman,_Utah), FamilySearch Research Wiki.
- Riverton City, [History](https://www.rivertonutah.gov/about/history/).
- Herriman Historical Committee collected histories; recollections from longtime residents and local historian Claudia Bowles.
- U.S. Census Bureau, 2000 Census and QuickFacts.
- Humans of Herriman oral history project ([Friends of Herriman](https://www.friendsofherriman.org/culture/humans-of-herriman/), 2026).
- Utah History to Go, American Indian history (Northwestern Shoshone, Sagwitch and Bear Hunter, 1847); Treaty with the Ute, 1865 (Spanish Fork, unratified); Utah Division of Indian Affairs, Tribal Nations. The prologue invites tribal review and does not assign Butterfield Canyon to one tribal community.
- Butterfield Tunnel history compiled from newspapers and the EPA Kennecott record of decision (UtahRails); Utah Supreme Court irrigation decision, July 19, 1902 (40% irrigation / 60% mine).
- R.L. Polk & Co., *Utah State Gazetteer and Business Directory* (1900), Herriman entry (Jeannette Crane, postmaster); Utah State Archives, Herriman School registers, Series 27951 (1893–1972).
- *Pioneer Magazine*, March–April 1975, on Albert J. Crane (Internet Archive).
- Herriman Journal: 25th anniversary of incorporation (2024; publish "June 1999" — exact day conflicts between sources), Sherrie Ohrn (2026), Terrah Anderson appointment (2025).
- U.S. Census Bureau: 2000 (1,523), 2010 (21,785), 2020 (55,144), July 1, 2025 estimate (63,282), ACS 2020–24 via QuickFacts.
- Machine Gun Fire reporting (FireRescue1, 2010; 1,652 homes evacuated, three destroyed); Jordan School District (Herriman High opened fall 2010); Real Salt Lake (Zions Bank Stadium opened April 30, 2018).
- *Humans of Herriman* finale figures: 61 interviews collected, 13 countries, ages high-school to 88, 37 student historians, 300+ transcript pages with audio archived at the Utah Historical Society, about 60 stories compiled in the book, launched January 28, 2026 at Herriman City Hall. No price is published — sources conflict (free via Friends / free at City Hall while supplies lasted / available for purchase); the site points readers to Friends of Herriman for current availability.
- Friends of Herriman, "History Walk" plan and "Ten-Year Herriman History Master Plan" (working documents).

### Photo credits

We credit every image to its original source when we can find it. Items marked "being confirmed" came from community files and their origin is still being traced. If you know where one came from, please [contact Friends of Herriman](https://www.friendsofherriman.org/contact-us/).

| Image | Subject | Credit | Status |
|---|---|---|---|
| `house-125-pioneer.jpg` | House at 125 North Pioneer Street, built about 1883, photographed about 1938 | Salt Lake County Archives, Tax Appraisal Photographs, serial 41-690 | Confirmed |
| `herriman-road.jpg` | Early automobiles on the Herriman road | Riverton Historical Society (watermarked) | Confirmed |
| `stone-farmhouse-rhs.jpg` | Two-story stone farmhouse, possibly the Dansie home on Main Street | Riverton Historical Society, via its Facebook page (watermarked) | Confirmed |
| `land-stock-certificate.jpg` | Fort Herriman Land & Stock Company stock certificate, October 1909 | Riverton Historical Society (watermarked) | Confirmed |
| `codman-1874.jpg` | 1874 map showing Harriman and Butterfield | John Codman, *The Mormon Country* (New York, 1874). Public domain. | Confirmed |
| `harriman-obituary.jpg` | "The Late President Herriman," 1891 tribute to Henry Harriman | Likely *Deseret News*, May 1891 (Utah Digital Newspapers) | Likely |
| `parade-1956.jpg` | Float in the 1956–1957 Herriman Parade | Herriman City social media (#TBT post); original photographer unknown | Likely |
| `rock-wall.jpg` | Corner of a pioneer rock home | Herriman City "Fun Facts Friday" post; original source unknown | Likely |
| `entering-herriman-1953.jpg` | "Entering Herriman" sign, about 1953 | Glass-negative scan from community files | Being confirmed |
| `lark-harriman-sign.jpg` | 1950s road sign: Lark 5, "Harriman" 9 | Unknown | Being confirmed |
| `herriman-postmark.jpg` | Envelope postmarked Herriman, Utah, Nov. 29, 1894 | Unknown | Being confirmed |
| `stone-home-family.jpg` | Family in front of a two-story stone home | Possibly Herriman Historical Committee | Being confirmed |
| `butterfield-store.jpg` | Woman in the doorway of the Butterfield store | Unknown | Being confirmed |
| `butterfield-home.jpg` | Thomas Solomon Butterfield home | Possibly Salt Lake County Archives tax photo | Being confirmed |
| `irrigation-ditch.jpg` | Tending an irrigation ditch | Unknown | Being confirmed |
| `bodell-snow.jpg` | "Grandpa Bodell, Herriman" after a snowstorm | Bodell family photo; contributor being confirmed | Being confirmed |
| `highway-snow.jpg` | Truck between snowbanks on the Herriman highway, mid-1930s | Unknown | Being confirmed |
| `school-play-1937.jpg` | "Herriman Students To Present Play," 1937 | Newspaper clipping; publication being confirmed | Being confirmed |
| `rock-church.jpg` | Early stone meetinghouse in Herriman | Unknown | Being confirmed |
| `cemetery-early.jpg` | Herriman Cemetery in its early years | Unknown | Being confirmed |
| `aerial-1977.jpg` | Herriman from the air, 1977 | Unknown | Being confirmed |
| `county-map.jpg` | Historic map of Salt Lake County | Publisher and date being confirmed | Being confirmed |
| `first-city-council.jpg` | Herriman's first town council | Likely Herriman City | Being confirmed |
| `blackridge-2009.jpg` | Construction of Blackridge Reservoir, 2009 | Unknown | Being confirmed |
| `aerial-1997.jpg` | Herriman from the air, 1997 | Unknown | Being confirmed |
| `aerial-2019.jpg` | Herriman from the air, 2019 | Unknown | Being confirmed |
| `albert-crane.jpg` | Albert J. Crane, born 1886, as parade grand marshal | Newspaper clipping; publication being confirmed | Being confirmed |
| `fire-station.jpg` | Herriman fire station on Main Street | Unknown | Being confirmed |
| `fort-marker.jpg` | Fort Herriman monument in the snow | Unknown | Being confirmed |
| `henry-harriman.jpg` | Portrait of Henry Harriman | Unknown | Being confirmed |
| `john-jay-stocking.jpg` | Portrait of John Jay Stocking | Unknown | Being confirmed |
| `locust-trees.jpg` | The two black locust trees at the Fort Herriman site | Unknown | Being confirmed |
| `stocking-grave.jpg` | Headstone of John Jay Stocking, Herriman Cemetery | Unknown | Being confirmed |
| `thomas-butterfield.jpg` | Portrait of Thomas Butterfield | Unknown | Being confirmed |

### Research collections

Places to look for more Herriman history:

- [Utah State Archives](https://archives.utah.gov/research/)
- [University of Utah Digital Library](https://collections.lib.utah.edu/), including Utah State Historical Society photo collections such as Shipler
- [Utah Digital Newspapers](https://digitalnewspapers.org/)
- [Mountain West Digital Library](https://mwdl.org/)
- [Daughters of Utah Pioneers](https://isdup.org/)
- [Utah State Historic Preservation Office cemetery database](https://ushpo.utah.gov/cemetery/)
- [Utah American Indian archives](https://utahindians.org/archives/index.html)
- [Herriman Journal](https://www.herrimanjournal.com/)

## Contributing

Have a photo, a story, or a correction? Contact [Friends of Herriman](https://www.friendsofherriman.org/contact-us/), or open an issue on this repo. Please include where a fact or photo came from.
