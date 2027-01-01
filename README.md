# strand-frozen-in-time

A 3D model of the City of Westminster that you can walk, fly or tour, in a browser or in VR. The tour runs from St Mary le Strand to Trafalgar Square and the National Gallery, then down Whitehall to Parliament Square, Westminster Abbey and Westminster Bridge. The rest of the borough is there too: open **All of Westminster** on the small map, or press M, to go anywhere in it. Landmarks away from the tour are still being modelled one by one from photographs; until then they stand as ordinary buildings of the right size and height.

Modelled from photographs so far:

- **Strand and Covent Garden:** St Mary le Strand, St Clement Danes with the Gladstone memorial, the Royal Courts of Justice and the Temple Bar dragon, Somerset House, the Savoy, Covent Garden Market, the Palace Theatre, the Prince Edward Theatre and its neighbours in Old Compton Street, the London Coliseum under its iron globe, the whole of Leicester Square with its cinemas and ticket booth, the London Hippodrome, Wyndham's and the Noël Coward theatres, 43 King Street, the Bedford Chambers arcade, and HMS Wellington, PS Tattershall Castle and the Temple Pier boats.
- **Trafalgar Square and Whitehall:** Nelson's Column and the fountains, the National Gallery, the National Portrait Gallery, St Martin-in-the-Fields, South Africa House, the Washington and Oscar Wilde statues and the square's admirals, Admiralty Arch, Whitehall Court with the National Liberal Club, the Ministry of Defence, the Norman Shaw Buildings, New Scotland Yard, the Korean War Memorial and Boudicca.
- **Westminster and Millbank:** the Palace of Westminster, Portcullis House, the Abbey, the Supreme Court, Methodist Central Hall, the QEII Centre, The Sanctuary and the Crimean War column, Church House, the Cathedral, Channel 4, Millbank Tower, Thames House, Nobel House, Tate Britain, St John's Smith Square, 55 Broadway, and Lambeth, Vauxhall and Chelsea bridges.
- **St James's and the Palace:** Buckingham Palace and the Victoria Memorial, Wellington Barracks and the Guards Chapel, St James's Palace, the Queen's Chapel and the Queen Alexandra Memorial, Lancaster House, Clarence House, Bridgewater House, Carlton House Terrace, the Duke of York Column and steps, New Zealand House and the Royal Opera Arcade, His Majesty's Theatre and the Theatre Royal Haymarket, and the Pall Mall clubs (the Athenaeum, Travellers, Reform, Institute of Directors and RAC).
- **Piccadilly, Soho and Mayfair:** Piccadilly Circus, the whole Regent Street Quadrant with the Hotel Café Royal, the Lyric, Apollo, Gielgud and Sondheim theatres, Burlington House and 6 Burlington Gardens (the Royal Academy), the Burlington and Royal Arcades, which you can walk through, the Royal Institution, Fortnum & Mason, the Dilly, Cordings, Waterstones, the Ritz, Devonshire House, the Wolseley, the Churchill and Roosevelt bench, Liberty, Liberty House, the London Palladium, Claridge's, the Connaught with its water basin under the plane trees, the former US Embassy on Grosvenor Square, and the Dorchester, Grosvenor House, the Hilton and the bow-fronted houses on Park Lane.
- **Marylebone and St John's Wood:** Selfridges, John Lewis with Barbara Hepworth's Winged Figure, the Wallace Collection, All Souls Langham Place, Broadcasting House, the Langham, Madame Tussauds, St Marylebone Parish Church, the Royal Academy of Music, Marylebone Station and its hotel, the Nash terraces, the London Central Mosque and Lord's Cricket Ground, Chiltern Court and Baker Street station, the Wigmore Hall and the old Debenham & Freebody, St James's Spanish Place, the West London Synagogue, the RIBA, the University of Westminster's Cavendish campus, and Edgware Road, Maida Vale and Great Portland Street stations.
- **Hyde Park, Kensington and Paddington:** Hyde Park Corner, the Lanesborough, the Peninsula, the Mandarin Oriental, Marble Arch, the Albert Hall and Memorial, Albert Hall Mansions, the Royal College of Music, the Queen's Tower, the old Royal College of Organists, the Royal School of Mines, Lowther Lodge, Holy Trinity, the Serpentine Bridge and both Serpentine galleries, the Italian Gardens, the Diana Memorial Fountain, the Henry Moore Arch, Paddington Station, and Whiteleys.
- **Victoria:** Victoria Station with the Grosvenor Hotel, the Victoria Palace Theatre, the Apollo Victoria, Victoria Coach Station, Portland House, Westminster City Hall and St Peter's, Eaton Square.

Street levels, building heights and roof shapes come from open survey data. Kerbs, pavement widths and cycle tracks start from the same data, then follow about 12,700 street photographs wherever those show the ground. Road markings, painted words, crossings, covers, lamps, signs, bollards, bins, cycle stands and hire docks were measured from the same photographs; streets nobody has photographed keep a layout worked out from the map. Paving is laid square to each street's own kerb, as it is in London, with crossing slabs, cellar lights, setts, coal plates and mended patches; where each of those fragments lies is invented. Shops, bus stops, trees and street furniture stand where the data puts them. About 11,100 ordinary house fronts follow measurements read from street photographs: storeys, windows, doors, shopfronts and colours. The rest are generated in a style that fits the building, so they are likenesses. Street trees are the real ones, each with its own species, height and spread from the public tree list.

**Open it:** https://jerodkdunn.github.io/strand-frozen-in-time/

On a Quest, open that address in the headset's browser and choose **Enter VR**. No controllers are needed, just your hands:

- You arrive flying, holding still, until you move. For the guided tour, choose **Tour** in the menu, then pinch with your right hand to pause or play it.
- **Menu:** hold a pinch with your left hand, slide to a button and let go. Let go anywhere else to close it. Rest on **Places** for a moment and the menu turns over to a page of places to go.
- **Move:** pinch with your right hand, hold and push. A nudge creeps, a full push flies, and the first half of the push stays slow for exact flying. A white dot marks where you started: come back to it to stop. The menu sets flying speed to Slow, Medium or Fast. When walking, pinch at the ground to go there.
- The menu can swap hands, and has a comfort setting that darkens the edges of your view while you move.
- **View in 3D:** shows this same page with real depth, hung in your own room. Grab the two joysticks in front of it: left moves you, right turns your head, and pulling it back looks up. Point and pinch to click, and pinch and drag to look around. Bring it close and you can touch it. Pinch the bar below it to move it, or a corner to resize it. **Step inside** puts you in the street.
- With controllers, a panel sits by your left hip instead: point and pull the trigger.

The page is plain files with no build step. `tools/` holds the scripts that made it from the survey data; the data itself is not included. Any static host with https works. To run it locally:

```bash
python3 -m http.server 8000
```

## Credits

Landmarks added since the first two pieces keep their own lists of photographs, scans and licences in [credits/](credits/). The four battle panels on Nelson's Column are carved from CC BY-SA photographs and are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The Asia group on the Albert Memorial (`fig_alasia` files) and the Triton fountain group (`fig_triton2` files) come from non-commercial scans and keep their licence, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). So do the statues marked NON-COMMERCIAL in [credits/scans.txt](credits/scans.txt).

- Buildings and streets: © OpenStreetMap contributors, partly through Overture Maps (ODbL).
- Wall heights, roof shapes, fly towers, tree heights and ground: National LiDAR Programme, © Environment Agency, Open Government Licence v3.0, flown 2020 to 2022. Anything built or demolished since then may differ.
- Kerb lines, pavements, cycle tracks, cycle parking, bus stops and signals: Powered by TfL Open Data. Contains OS data © Crown copyright and database rights.
- Trees: position, species, height and spread of about 75,000 public trees from [London Public Realm Trees](https://data.london.gov.uk/), Greater London Authority and the boroughs, Open Government Licence v3.0. Contains public sector information. Trees in private gardens and squares come from the laser survey, with their species guessed; those the street photographs showed were not there have been taken out.
- Places and shop names: Overture Maps Foundation and OpenStreetMap contributors. Shop logos are traced from [svg-logos](https://github.com/detain/svg-logos) and [Simple Icons](https://simpleicons.org/) (CC0); they are trademarks of their owners, shown only because the real shops carry them, and nobody here endorses this map. Show titles and posters on theatres are invented.
- Street photographs by Panoramax contributors (CC BY-SA 4.0) were used only as reference for some fronts. None are included here.
- Kerbs, road markings, painted words, covers and street furniture: measured from street photographs by Mapillary contributors (CC BY-SA 4.0), and so are the garden walls, railings and hedges where the photographs show them; listed in [credits/streets.txt](credits/streets.txt). None of the photographs are included here.
- Rendering: three.js (MIT).
- Landmarks are modelled by hand. Other façades are generated in a fitting style, so their detail is a likeness, not a record.
- Lions: from [Nelson's Column Lion (Quick and Dirty)](https://zenodo.org/records/10346362) by JackMGlauser, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Modified: sealed, cleaned, the unphotographed crown of the head resculpted, scaled and lightened.
- Havelock: from [Sir Henry Havelock - Statue Scan](https://zenodo.org/records/10271817) by JackMGlauser, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Modified in the same way, and separated from the plinth.
- Eleanor Cross: from [Charing Cross Eleanor Cross](https://zenodo.org/records/10346859) by artfletch, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Modified: surroundings removed, one hidden corner of the base rebuilt, sealed, cleaned, scaled and lightened.
- Three-lantern lamps in Trafalgar Square: from [Trafalgar Square Street Lamp](https://zenodo.org/records/10332855) by artfletch, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Modified: sealed, surface noise cleaned, scaled and lightened; the hats and glass bowls remade.
- Drinking fountain on the west side of Trafalgar Square: measured from [Drinking Fountain Trafalgar Square West](https://zenodo.org/records/10344513) by artfletch, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Rebuilt as clean stone from the scan's profile, outline and lettering.
- The Embankment sphinxes, James II, George IV, Charles I, Edith Cavell and the fountain triton: from Scan the World's scans of [a sphinx at Cleopatra's Needle](https://zenodo.org/records/21671073), [James II](https://zenodo.org/records/21678252), [George IV](https://zenodo.org/records/21677961), [Charles I](https://zenodo.org/records/21166251), [Edith Cavell](https://zenodo.org/records/21171394) and the [Triton](https://zenodo.org/records/21679621), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Modified: print supports, plinths and surroundings removed, levelled, sealed, surface noise cleaned, scaled and lightened.
  - **These six are for non-commercial use only, and anything made from them must carry the same licence.** All the statues are packed together, so `sculpt.txt`, `sculpt.webp`, `sculpt-lo.txt` and `sculpt-lo.webp` are offered under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). To use this project commercially, take these statues out first.
- Cleopatra's Needle: the bronze wings follow the proportions of Scan the World's [model](https://zenodo.org/records/21647748) (CC BY-NC-SA 4.0). The carved signs are outlines from Noto Sans Egyptian Hieroglyphs (SIL Open Font License 1.1). They spell the names and titles of Thutmose III and Ramesses II, but are not a copy of the actual inscription.
- In Parliament Square and Whitehall: from Scan the World's scans of [Winston Churchill](https://zenodo.org/records/21678090), [David Lloyd George](https://zenodo.org/records/21693198), [Viscount Palmerston](https://zenodo.org/records/21375129), [Robert Peel](https://zenodo.org/records/21648114) and the [Women of World War II](https://zenodo.org/records/21353187), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Modified: print supports removed, sealed, cleaned, scaled and lightened; the plinths and lettering are new.
  - **Also for non-commercial use only, under the same licence.** That covers `sculpt-whitehall.txt`, `sculpt-whitehall.webp`, `sculpt-whitehall-lo.txt` and `sculpt-whitehall-lo.webp`.
- Palace of Westminster, Westminster Abbey and the Cenotaph: modelled in code, with proportions measured from these photographs on Wikimedia Commons and checked against open Environment Agency LiDAR. No part of a photograph is included.
  - [At London 2025 566 - Westminster Bridge with Palace of Westminster ](https://commons.wikimedia.org/wiki/File:At_London_2025_566_-_Westminster_Bridge_with_Palace_of_Westminster_.jpg), Photograph by Mike Peel ( www.mikepeel.net )., CC BY-SA 4.0
  - [Lambeth, London, UK - panoramio (101)](https://commons.wikimedia.org/wiki/File:Lambeth,_London,_UK_-_panoramio_%28101%29.jpg), Dmitrij M, CC BY 3.0
  - [London, UK - panoramio (270)](https://commons.wikimedia.org/wiki/File:London,_UK_-_panoramio_%28270%29.jpg), Mike Hudson, CC BY-SA 3.0
  - [London, England (45011277105)](https://commons.wikimedia.org/wiki/File:London,_England_%2845011277105%29.jpg), Pedro Szekely from Los Angeles, USA, CC BY-SA 2.0
  - [London November 2013-25](https://commons.wikimedia.org/wiki/File:London_November_2013-25.jpg), Alvesgaspar, CC BY-SA 3.0
  - [London MMB »0Y7 Palace of Westminster](https://commons.wikimedia.org/wiki/File:London_MMB_%C2%BB0Y7_Palace_of_Westminster.jpg), mattbuck ( category ), CC BY-SA 4.0
  - [Famous old Wesminster (8382444373)](https://commons.wikimedia.org/wiki/File:Famous_old_Wesminster_%288382444373%29.jpg), Blandine Le Cain from Paris, CC BY 2.0
  - [EH1226284 Palace of Westminster 02](https://commons.wikimedia.org/wiki/File:EH1226284_Palace_of_Westminster_02.jpg), Katie Chan, CC BY-SA 3.0
  - [Torre Victoria, Palacio de Westminster, Londres, Inglaterra, 2014-08-07, DD 022](https://commons.wikimedia.org/wiki/File:Torre_Victoria,_Palacio_de_Westminster,_Londres,_Inglaterra,_2014-08-07,_DD_022.JPG), Diego Delso, CC BY-SA 4.0
  - [Exterior of Westminster Abbey 20160816](https://commons.wikimedia.org/wiki/File:Exterior_of_Westminster_Abbey_20160816.jpg), Suicasmo, CC BY-SA 4.0
  - [Side Westminster Abbey London England](https://commons.wikimedia.org/wiki/File:Side_Westminster_Abbey_London_England.jpg), amanderson2, CC BY 2.0
  - [London-Westminster-Abbey](https://commons.wikimedia.org/wiki/File:London-Westminster-Abbey.jpg), SchiDD, CC BY-SA 4.0
  - [London Westminster Abbey Eglise Abbatiale Eglise Sainte-Margaret 07052004 - panoramio](https://commons.wikimedia.org/wiki/File:London_Westminster_Abbey_Eglise_Abbatiale_Eglise_Sainte-Margaret_07052004_-_panoramio.jpg), rene boulay, CC BY-SA 3.0
  - [Westminster Abbey - 01](https://commons.wikimedia.org/wiki/File:Westminster_Abbey_-_01.jpg), Carlos Delgado, CC BY-SA 3.0
  - [Abbaye de Westminster (Londres, Angleterre) (3)](https://commons.wikimedia.org/wiki/File:Abbaye_de_Westminster_%28Londres,_Angleterre%29_%283%29.jpg), Gzen92, CC BY-SA 4.0
  - [Westminster Abbey, London, UK - West facade - detail](https://commons.wikimedia.org/wiki/File:Westminster_Abbey,_London,_UK_-_West_facade_-_detail.jpg), dconvertini, CC BY-SA 2.0
  - [London, Westminster Abbey -- 2016 -- 4811](https://commons.wikimedia.org/wiki/File:London,_Westminster_Abbey_--_2016_--_4811.jpg), Dietmar Rabich, CC BY-SA 4.0
  - [Westminster Abbey - London (51777575317)](https://commons.wikimedia.org/wiki/File:Westminster_Abbey_-_London_%2851777575317%29.jpg), Mark from Brighton, CC BY 2.0
  - [Westminster Abbey - 51369493656](https://commons.wikimedia.org/wiki/File:Westminster_Abbey_-_51369493656.jpg), amandabhslater, CC BY-SA 2.0
  - [Westminster Abbey, Chapter House City of Westminster 1003579 20230820 0294](https://commons.wikimedia.org/wiki/File:Westminster_Abbey,_Chapter_House_City_of_Westminster_1003579_20230820_0294.jpg), Tilman2007, CC BY-SA 4.0
  - [Cenotaph, London, September 2023](https://commons.wikimedia.org/wiki/File:Cenotaph,_London,_September_2023.JPG), Benoît Prieur, CC0
  - [London Whitehall - The Cenotaph - geograph.org.uk - 8323542](https://commons.wikimedia.org/wiki/File:London_Whitehall_-_The_Cenotaph_-_geograph.org.uk_-_8323542.jpg), Colin Smith, CC BY-SA 2.0
  - [Cenotaph (16804995822)](https://commons.wikimedia.org/wiki/File:Cenotaph_%2816804995822%29.jpg), Matt Buck from London, United Kingdom, CC BY-SA 2.0
  - [London , Westminster - The Cenotaph - geograph.org.uk - 7930385](https://commons.wikimedia.org/wiki/File:London_,_Westminster_-_The_Cenotaph_-_geograph.org.uk_-_7930385.jpg), Lewis Clarke, CC BY-SA 2.0
  - [On Whitehall (3) - geograph.org.uk - 7678418](https://commons.wikimedia.org/wiki/File:On_Whitehall_%283%29_-_geograph.org.uk_-_7678418.jpg), Anthony O'Neil, CC BY-SA 2.0
  - [London, UK (August 2014) - 003](https://commons.wikimedia.org/wiki/File:London,_UK_%28August_2014%29_-_003.JPG), Another Believer, CC BY-SA 4.0
  - [London , City of Westminster - Whitehall - geograph.org.uk - 4227674](https://commons.wikimedia.org/wiki/File:London_,_City_of_Westminster_-_Whitehall_-_geograph.org.uk_-_4227674.jpg), Lewis Clarke, CC BY-SA 2.0
- National Gallery and St Martin-in-the-Fields: modelled in code, with proportions measured from these photographs on Wikimedia Commons and checked against open Environment Agency LiDAR. The royal arms on the church were carved over the first one. No part of a photograph is included.
  - [204 - St. Martins In The Fields](https://commons.wikimedia.org/wiki/File:204_-_St._Martins_In_The_Fields.jpg), Randomly London, CC BY-SA 2.0
  - [St Martin-in-the-Fields - panoramio (1)](https://commons.wikimedia.org/wiki/File:St_Martin-in-the-Fields_-_panoramio_(1).jpg), Александр Спиридонов, CC BY 3.0
  - [20150101-P1010013](https://commons.wikimedia.org/wiki/File:20150101-P1010013_(25050752482).jpg), Martin Robson from Brighton, UK, CC BY-SA 2.0
  - [DSC5399](https://commons.wikimedia.org/wiki/File:DSC5399_-_Flickr_-_dconvertini.jpg), dconvertini, CC BY-SA 2.0
- Other statues: sculpted in code and checked against these photographs from Wikimedia Commons. No part of a photograph is included.
  - [2024--17 September--London Trafalgar Square lion 02](https://commons.wikimedia.org/wiki/File:2024--17_September--London_Trafalgar_Square_lion_02.jpg), Phil Venditti, CC BY 2.0
  - [Beware of lions! (21188775755)](https://commons.wikimedia.org/wiki/File:Beware_of_lions!_%2821188775755%29.jpg), Markus Trienke, CC BY-SA 2.0
  - [Landseer lion with rainbow 2024-09-26](https://commons.wikimedia.org/wiki/File:Landseer_lion_with_rainbow_2024-09-26.jpg), Matt Brown, CC BY 2.0
  - [Lion, Trafalgar Square, 2026-04-27](https://commons.wikimedia.org/wiki/File:Lion,_Trafalgar_Square,_2026-04-27.jpg), Cory Doctorow, CC BY-SA 4.0
  - [Benkid77 Lion statue, Trafalgar Square 100809](https://commons.wikimedia.org/wiki/File:Benkid77_Lion_statue,_Trafalgar_Square_100809.JPG), Rept0n1x, CC BY-SA 3.0
  - [GOC London Public Art 100 Four Lions, Nelson's Column (30546169603)](https://commons.wikimedia.org/wiki/File:GOC_London_Public_Art_100_Four_Lions,_Nelson%27s_Column_%2830546169603%29.jpg), Peter O'Connor aka anemoneprojectors, CC BY-SA 2.0
  - [Landseer's lion and the clock tower seen from Trafalgar Square](https://commons.wikimedia.org/wiki/File:Landseer%27s_lion_and_the_clock_tower_seen_from_Trafalgar_Square.jpg), maggie jones., Public domain
  - [Lion-nelson-column-trafalgar-london-uk](https://commons.wikimedia.org/wiki/File:Lion-nelson-column-trafalgar-london-uk.jpg), Jose L. Marin, CC BY 2.5
  - [Charles I Statue (15927437775)](https://commons.wikimedia.org/wiki/File:Charles_I_Statue_%2815927437775%29.jpg), Tony Webster from Portland, Oregon, United States, CC BY 2.0
  - [Charles I with traffic cone hat 02](https://commons.wikimedia.org/wiki/File:Charles_I_with_traffic_cone_hat_02.jpg), Matt Brown, CC BY 2.0
  - [Charles I with traffic cone hat 03](https://commons.wikimedia.org/wiki/File:Charles_I_with_traffic_cone_hat_03.jpg), Matt Brown, CC BY 2.0
  - [Charles I statue by Le Sueur](https://commons.wikimedia.org/wiki/File:Charles_I_statue_by_Le_Sueur.jpg), Jim Ebdon, CC BY-SA 2.0
  - [At London 2025 201](https://commons.wikimedia.org/wiki/File:At_London_2025_201.jpg), Photograph by Mike Peel (www.mikepeel.net)., CC BY-SA 4.0
  - [London - Lord Horatio Nelson - geograph.org.uk - 7765081](https://commons.wikimedia.org/wiki/File:London_-_Lord_Horatio_Nelson_-_geograph.org.uk_-_7765081.jpg), Colin Smith, CC BY-SA 2.0
  - [212 Trafalgar Square (49077283793)](https://commons.wikimedia.org/wiki/File:212_Trafalgar_Square_%2849077283793%29.jpg), Jeff & Brian, CC BY-SA 2.0
  - [Hahn Cock 2013 (14178877430)](https://commons.wikimedia.org/wiki/File:Hahn_Cock_2013_%2814178877430%29.jpg), Paul Wilkinson from London, United Kingdom, CC BY 2.0
  - [209 Trafalgar Square (49077815281)](https://commons.wikimedia.org/wiki/File:209_Trafalgar_Square_%2849077815281%29.jpg), Jeff & Brian, CC BY-SA 2.0
  - [1236753-St Mary le Strand](https://commons.wikimedia.org/wiki/File:1236753-St_Mary_le_Strand.JPG), GVR, CC BY-SA 3.0
  - [Church of St Mary le Strand 20130414 133](https://commons.wikimedia.org/wiki/File:Church_of_St_Mary_le_Strand_20130414_133.JPG), Elisa.rolle, CC BY-SA 3.0
  - [Church of St Mary le Strand - geograph.org.uk - 5980198](https://commons.wikimedia.org/wiki/File:Church_of_St_Mary_le_Strand_-_geograph.org.uk_-_5980198.jpg), N Chadwick, CC BY-SA 2.0
  - [Church of St Mary le Strand - geograph.org.uk - 5980205](https://commons.wikimedia.org/wiki/File:Church_of_St_Mary_le_Strand_-_geograph.org.uk_-_5980205.jpg), N Chadwick, CC BY-SA 2.0
  - [Church of St Mary le Strand - geograph.org.uk - 5980514](https://commons.wikimedia.org/wiki/File:Church_of_St_Mary_le_Strand_-_geograph.org.uk_-_5980514.jpg), N Chadwick, CC BY-SA 2.0
  - [Admiralty Arch, London, England - June 2009](https://commons.wikimedia.org/wiki/File:Admiralty_Arch,_London,_England_-_June_2009.jpg), Diliff, CC BY-SA 3.0
  - [Photography by Victor Albert Grigas (1919-2017) London Picadilly 1970 00190 (33616142808)](https://commons.wikimedia.org/wiki/File:Photography_by_Victor_Albert_Grigas_%281919-2017%29_London_Picadilly_1970_00190_%2833616142808%29.jpg), Victor Grigas, CC BY-SA 2.0
  - [Personification of Navigation Admiralty Arch](https://commons.wikimedia.org/wiki/File:Personification_of_Navigation_Admiralty_Arch.jpg), Matt Brown, CC BY 2.0
  - [Admiralty Arch, London (2014)](https://commons.wikimedia.org/wiki/File:Admiralty_Arch,_London_%282014%29.JPG), Another Believer, CC BY-SA 4.0
  - [Admiralty Arch, The Mall London - geograph.org.uk - 2372643](https://commons.wikimedia.org/wiki/File:Admiralty_Arch,_The_Mall_London_-_geograph.org.uk_-_2372643.jpg), PAUL FARMER, CC BY-SA 2.0
  - [Grand arch of Somerset House](https://commons.wikimedia.org/wiki/File:Grand_arch_of_Somerset_House.jpg), Matt Brown, CC BY 2.0
  - [Somerset House New Wing entrance](https://commons.wikimedia.org/wiki/File:Somerset_House_New_Wing_entrance.jpg), The wub, CC BY-SA 4.0
  - [Exterior of Somerset House, City of Westminster, Londres 03](https://commons.wikimedia.org/wiki/File:Exterior_of_Somerset_House,_City_of_Westminster,_Londres_03.jpg), GualdimG, CC BY-SA 4.0
  - [City of Westminster , courtyard, Somerset House - geograph.org.uk - 7747768](https://commons.wikimedia.org/wiki/File:City_of_Westminster_,_courtyard,_Somerset_House_-_geograph.org.uk_-_7747768.jpg), Jim Osley, CC BY-SA 2.0
  - [Somerset House, South Frontage - geograph.org.uk - 2701062](https://commons.wikimedia.org/wiki/File:Somerset_House,_South_Frontage_-_geograph.org.uk_-_2701062.jpg), Colin Smith, CC BY-SA 2.0
  - [Entrance to the Savoy Hotel, London - geograph.org.uk - 2281522](https://commons.wikimedia.org/wiki/File:Entrance_to_the_Savoy_Hotel,_London_-_geograph.org.uk_-_2281522.jpg), Anthony O'Neil, CC BY-SA 2.0
  - [Taxis at the Savoy Hotel - geograph.org.uk - 3764759](https://commons.wikimedia.org/wiki/File:Taxis_at_the_Savoy_Hotel_-_geograph.org.uk_-_3764759.jpg), Anthony O'Neil, CC BY-SA 2.0
  - [London - Savoy Hotel - geograph.org.uk - 5280283](https://commons.wikimedia.org/wiki/File:London_-_Savoy_Hotel_-_geograph.org.uk_-_5280283.jpg), Colin Smith, CC BY-SA 2.0
  - [Hôtel Savoy The Strand Londres](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Savoy_The_Strand_Londres.jpg), CVB, CC BY-SA 4.0
  - [Savoy Place, WC2 - geograph.org.uk - 3286599](https://commons.wikimedia.org/wiki/File:Savoy_Place,_WC2_-_geograph.org.uk_-_3286599.jpg), David Hallam-Jones, CC BY-SA 2.0
  - [Courtyard Wine Cellars, Covent Garden, WC2](https://commons.wikimedia.org/wiki/File:Courtyard_Wine_Cellars,_Covent_Garden,_WC2.jpg), Ewan-M, CC BY-SA 4.0
  - [St Paul's, Covent Garden, west entrance](https://commons.wikimedia.org/wiki/File:St_Paul%27s,_Covent_Garden,_west_entrance.jpg), APK, CC BY 4.0
  - [St. Paul's Piazza facing exterior, Covent Garden](https://commons.wikimedia.org/wiki/File:St._Paul%27s_Piazza_facing_exterior,_Covent_Garden.jpg), Steve Cadman, CC BY-SA 2.0
  - [London - Covent Garden - View WNW on Covent Garden Market 1830 by Neo-Classical Architect Charles Fowler & St Paul's Church 1638 by Inigo Jones](https://commons.wikimedia.org/wiki/File:London_-_Covent_Garden_-_View_WNW_on_Covent_Garden_Market_1830_by_Neo-Classical_Architect_Charles_Fowler_%26_St_Paul%27s_Church_1638_by_Inigo_Jones.jpg), Txllxt TxllxT, CC BY-SA 4.0
  - [London - Covent Garden - View South from the Royal Opera House Entrance on Covent Garden Theatre Arcade, renovated & enlarged 2000 by Dixon Jones BDP](https://commons.wikimedia.org/wiki/File:London_-_Covent_Garden_-_View_South_from_the_Royal_Opera_House_Entrance_on_Covent_Garden_Theatre_Arcade,_renovated_%26_enlarged_2000_by_Dixon_Jones_BDP.jpg), Txllxt TxllxT, CC BY-SA 4.0
  - [London - Covent Garden - View West on Covent Garden Market 1830 by Neo-Classical Architect Charles Fowler - View NW on Covent Garden Theatre, renovated & enlarged 2000 by Dixon Jones BDP](https://commons.wikimedia.org/wiki/File:London_-_Covent_Garden_-_View_West_on_Covent_Garden_Market_1830_by_Neo-Classical_Architect_Charles_Fowler_-_View_NW_on_Covent_Garden_Theatre,_renovated_%26_enlarged_2000_by_Dixon_Jones_BDP.jpg), Txllxt TxllxT, CC BY-SA 4.0
  - [Covent Garden , portico, Church of St Paul - geograph.org.uk - 6922434](https://commons.wikimedia.org/wiki/File:Covent_Garden_,_portico,_Church_of_St_Paul_-_geograph.org.uk_-_6922434.jpg), Jim Osley, CC BY-SA 2.0
  - [Exterior of St. Paul's Church, Covent Garden, London](https://commons.wikimedia.org/wiki/File:Exterior_of_St._Paul%27s_Church,_Covent_Garden,_London.jpg), Angelo Romano, CC BY 2.0
  - [20191021.London.Covent Garden Market.-012](https://commons.wikimedia.org/wiki/File:20191021.London.Covent_Garden_Market.-012.jpg), Bybbisch94, Christian Gebhardt, CC BY-SA 4.0
  - [20191021.London.Covent Garden Market.-016](https://commons.wikimedia.org/wiki/File:20191021.London.Covent_Garden_Market.-016.jpg), Bybbisch94, Christian Gebhardt, CC BY-SA 4.0
  - [20191021.London.Covent Garden Market.-011](https://commons.wikimedia.org/wiki/File:20191021.London.Covent_Garden_Market.-011.jpg), Bybbisch94, Christian Gebhardt, CC BY-SA 4.0
  - [City of Westminster , Covent Garden - geograph.org.uk - 5979824](https://commons.wikimedia.org/wiki/File:City_of_Westminster_,_Covent_Garden_-_geograph.org.uk_-_5979824.jpg), Lewis Clarke, CC BY-SA 2.0
  - [City of Westminster , Covent Garden - geograph.org.uk - 5979825](https://commons.wikimedia.org/wiki/File:City_of_Westminster_,_Covent_Garden_-_geograph.org.uk_-_5979825.jpg), Lewis Clarke, CC BY-SA 2.0
  - [Covent Garden Piazza (December 2023) 11](https://commons.wikimedia.org/wiki/File:Covent_Garden_Piazza_%28December_2023%29_11.jpg), DiscoA340, CC BY-SA 4.0
  - [20191021.London.Covent Garden Market.-013](https://commons.wikimedia.org/wiki/File:20191021.London.Covent_Garden_Market.-013.jpg), Bybbisch94, Christian Gebhardt, CC BY-SA 4.0
  - [London - Nelson's Column (47325021482)](https://commons.wikimedia.org/wiki/File:London_-_Nelson%27s_Column_%2847325021482%29.jpg), Fred Romero from Paris, France, CC BY 2.0
  - [210 Trafalgar Square (49077284293)](https://commons.wikimedia.org/wiki/File:210_Trafalgar_Square_%2849077284293%29.jpg), Jeff & Brian, CC BY-SA 2.0
  - [211 Trafalgar Square (49077284028)](https://commons.wikimedia.org/wiki/File:211_Trafalgar_Square_%2849077284028%29.jpg), Jeff & Brian, CC BY-SA 2.0
  - [Charing Cross Station London (1)](https://commons.wikimedia.org/wiki/File:Charing_Cross_Station_London_%281%29.jpg), Ricardalovesmonuments, CC BY-SA 4.0
  - [Building on William IV Street London](https://commons.wikimedia.org/wiki/File:Building_on_William_IV_Street_London.jpg), Ricardalovesmonuments, CC BY-SA 4.0
  - [22 Buckingham Street 20130414 170](https://commons.wikimedia.org/wiki/File:22_Buckingham_Street_20130414_170.jpg), Elisa.rolle, CC BY-SA 3.0
  - [-i---i- (6985976632)](https://commons.wikimedia.org/wiki/File:-i---i-_%286985976632%29.jpg), Ged Carroll from Hong Kong mostly, HKSAR, CC BY 2.0
  - [-i---i- (7132117577)](https://commons.wikimedia.org/wiki/File:-i---i-_%287132117577%29.jpg), Ged Carroll from Hong Kong mostly, HKSAR, CC BY 2.0
  - [Buses in Strand, Charing Cross, London, 15-4-2017](https://commons.wikimedia.org/wiki/File:Buses_in_Strand,_Charing_Cross,_London,_15-4-2017.jpg), psteph, CC0
  - [Gatti Family - 410 The Strand London WC2R 0NS](https://commons.wikimedia.org/wiki/File:Gatti_Family_-_410_The_Strand_London_WC2R_0NS.jpg), Spudgun67, CC BY-SA 4.0
  - [London - Wellington House](https://commons.wikimedia.org/wiki/File:London_-_Wellington_House.jpg), Fred Romero from Paris, France, CC BY 2.0
  - [133-134 The Strand](https://commons.wikimedia.org/wiki/File:133-134_The_Strand.jpg), Ethan Doyle White, CC BY-SA 4.0
- The people inside the statues' clothes start from the [MakeHuman](http://www.makehumancommunity.org/) base mesh and shape targets (CC0).
- Shop names and positions come from OpenStreetMap and Overture places data, so some may be out of date. Shopfronts, hotels and signs are likenesses. Names and marks belong to their owners, who have no connection with this project.
