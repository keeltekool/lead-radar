// Full Google Places API taxonomy — organized by category with subcategories
// Each subcategory's `id` matches the Google Places `includedType` value

export interface SubCategory {
  id: string;        // Google Places type (used as includedType)
  labelEt: string;
  labelEn: string;
  searchTermEt: string;
  searchTermEn: string;
}

export interface IndustryCategory {
  id: string;
  labelEt: string;
  labelEn: string;
  searchTermEt: string;   // broad category-level search term (Estonian)
  searchTermEn: string;   // broad category-level search term (English)
  subcategories: SubCategory[];
}

export const INDUSTRY_CATEGORIES: IndustryCategory[] = [
  // ─── AUTOMOTIVE ──────────────────────────────────────────
  {
    id: "automotive",
    labelEt: "Autondus",
    labelEn: "Automotive",
    searchTermEt: "auto teenindus",
    searchTermEn: "auto service",
    subcategories: [
      { id: "car_dealer", labelEt: "Automüük", labelEn: "Car Dealer", searchTermEt: "automüük", searchTermEn: "car dealer" },
      { id: "car_rental", labelEt: "Autorent", labelEn: "Car Rental", searchTermEt: "autorent", searchTermEn: "car rental" },
      { id: "car_repair", labelEt: "Autoteenindus", labelEn: "Auto Repair", searchTermEt: "autoteenindus", searchTermEn: "auto repair" },
      { id: "car_wash", labelEt: "Autopesu", labelEn: "Car Wash", searchTermEt: "autopesula", searchTermEn: "car wash" },
      { id: "electric_vehicle_charging_station", labelEt: "Elektrilaadija", labelEn: "EV Charging Station", searchTermEt: "elektrilaadija", searchTermEn: "ev charging station" },
      { id: "gas_station", labelEt: "Tankla", labelEn: "Gas Station", searchTermEt: "tankla", searchTermEn: "gas station" },
      { id: "parking", labelEt: "Parkla", labelEn: "Parking", searchTermEt: "parkla", searchTermEn: "parking lot" },
      { id: "parking_garage", labelEt: "Parkimismaja", labelEn: "Parking Garage", searchTermEt: "parkimismaja", searchTermEn: "parking garage" },
      { id: "rest_stop", labelEt: "Puhkekoht", labelEn: "Rest Stop", searchTermEt: "puhkekoht", searchTermEn: "rest stop" },
      { id: "tire_shop", labelEt: "Rehvitöökoda", labelEn: "Tire Shop", searchTermEt: "rehvitöökoda", searchTermEn: "tire shop" },
      { id: "truck_dealer", labelEt: "Veoautomüük", labelEn: "Truck Dealer", searchTermEt: "veoautomüük", searchTermEn: "truck dealer" },
    ],
  },

  // ─── BUSINESS ────────────────────────────────────────────
  {
    id: "business",
    labelEt: "Äri",
    labelEn: "Business",
    searchTermEt: "äri kontor ettevõte",
    searchTermEn: "business office company",
    subcategories: [
      { id: "business_center", labelEt: "Ärikeskus", labelEn: "Business Center", searchTermEt: "ärikeskus", searchTermEn: "business center" },
      { id: "corporate_office", labelEt: "Kontor", labelEn: "Corporate Office", searchTermEt: "kontor", searchTermEn: "corporate office" },
      { id: "coworking_space", labelEt: "Ühiskontor", labelEn: "Coworking Space", searchTermEt: "ühiskontor", searchTermEn: "coworking space" },
      { id: "farm", labelEt: "Talu", labelEn: "Farm", searchTermEt: "talu", searchTermEn: "farm" },
      { id: "manufacturer", labelEt: "Tootja", labelEn: "Manufacturer", searchTermEt: "tootja", searchTermEn: "manufacturer" },
      { id: "ranch", labelEt: "Rantšo", labelEn: "Ranch", searchTermEt: "rantšo", searchTermEn: "ranch" },
      { id: "supplier", labelEt: "Tarnija", labelEn: "Supplier", searchTermEt: "tarnija", searchTermEn: "supplier" },
      { id: "television_studio", labelEt: "Telestuudio", labelEn: "TV Studio", searchTermEt: "telestuudio", searchTermEn: "television studio" },
    ],
  },

  // ─── CULTURE & ARTS ──────────────────────────────────────
  {
    id: "culture",
    labelEt: "Kultuur ja kunst",
    labelEn: "Culture & Arts",
    searchTermEt: "kultuur kunst muuseum",
    searchTermEn: "culture arts museum",
    subcategories: [
      { id: "art_gallery", labelEt: "Kunstigalerii", labelEn: "Art Gallery", searchTermEt: "kunstigalerii", searchTermEn: "art gallery" },
      { id: "art_museum", labelEt: "Kunstimuuseum", labelEn: "Art Museum", searchTermEt: "kunstimuuseum", searchTermEn: "art museum" },
      { id: "art_studio", labelEt: "Kunstistuudio", labelEn: "Art Studio", searchTermEt: "kunstistuudio", searchTermEn: "art studio" },
      { id: "auditorium", labelEt: "Auditoorium", labelEn: "Auditorium", searchTermEt: "auditoorium", searchTermEn: "auditorium" },
      { id: "cultural_landmark", labelEt: "Kultuurimälestis", labelEn: "Cultural Landmark", searchTermEt: "kultuurimälestis", searchTermEn: "cultural landmark" },
      { id: "historical_place", labelEt: "Ajalooline koht", labelEn: "Historical Place", searchTermEt: "ajalooline koht", searchTermEn: "historical place" },
      { id: "history_museum", labelEt: "Ajaloomuuseum", labelEn: "History Museum", searchTermEt: "ajaloomuuseum", searchTermEn: "history museum" },
      { id: "monument", labelEt: "Monument", labelEn: "Monument", searchTermEt: "monument", searchTermEn: "monument" },
      { id: "museum", labelEt: "Muuseum", labelEn: "Museum", searchTermEt: "muuseum", searchTermEn: "museum" },
      { id: "performing_arts_theater", labelEt: "Teater", labelEn: "Theater", searchTermEt: "teater", searchTermEn: "theater" },
    ],
  },

  // ─── EDUCATION ───────────────────────────────────────────
  {
    id: "education",
    labelEt: "Haridus",
    labelEn: "Education",
    searchTermEt: "haridus kool",
    searchTermEn: "education school",
    subcategories: [
      { id: "educational_institution", labelEt: "Haridusasutus", labelEn: "Educational Institution", searchTermEt: "haridusasutus", searchTermEn: "educational institution" },
      { id: "library", labelEt: "Raamatukogu", labelEn: "Library", searchTermEt: "raamatukogu", searchTermEn: "library" },
      { id: "preschool", labelEt: "Lasteaed", labelEn: "Preschool", searchTermEt: "lasteaed", searchTermEn: "preschool" },
      { id: "primary_school", labelEt: "Algkool", labelEn: "Primary School", searchTermEt: "algkool", searchTermEn: "primary school" },
      { id: "research_institute", labelEt: "Teadusasutus", labelEn: "Research Institute", searchTermEt: "teadusasutus", searchTermEn: "research institute" },
      { id: "school", labelEt: "Kool", labelEn: "School", searchTermEt: "kool", searchTermEn: "school" },
      { id: "secondary_school", labelEt: "Keskkool", labelEn: "Secondary School", searchTermEt: "keskkool", searchTermEn: "secondary school" },
      { id: "university", labelEt: "Ülikool", labelEn: "University", searchTermEt: "ülikool", searchTermEn: "university" },
    ],
  },

  // ─── ENTERTAINMENT & RECREATION ──────────────────────────
  {
    id: "entertainment",
    labelEt: "Meelelahutus",
    labelEn: "Entertainment & Recreation",
    searchTermEt: "meelelahutus vaba aeg",
    searchTermEn: "entertainment recreation",
    subcategories: [
      { id: "adventure_sports_center", labelEt: "Seikluskeskus", labelEn: "Adventure Sports Center", searchTermEt: "seikluskeskus", searchTermEn: "adventure sports center" },
      { id: "amusement_center", labelEt: "Meelelahutuskeskus", labelEn: "Amusement Center", searchTermEt: "meelelahutuskeskus", searchTermEn: "amusement center" },
      { id: "amusement_park", labelEt: "Lõbustuspark", labelEn: "Amusement Park", searchTermEt: "lõbustuspark", searchTermEn: "amusement park" },
      { id: "aquarium", labelEt: "Akvaaarium", labelEn: "Aquarium", searchTermEt: "akvaaarium", searchTermEn: "aquarium" },
      { id: "banquet_hall", labelEt: "Banketisaal", labelEn: "Banquet Hall", searchTermEt: "banketisaal", searchTermEn: "banquet hall" },
      { id: "botanical_garden", labelEt: "Botaanikaaed", labelEn: "Botanical Garden", searchTermEt: "botaanikaaed", searchTermEn: "botanical garden" },
      { id: "bowling_alley", labelEt: "Keeglisaal", labelEn: "Bowling Alley", searchTermEt: "keeglisaal", searchTermEn: "bowling alley" },
      { id: "casino", labelEt: "Kasiino", labelEn: "Casino", searchTermEt: "kasiino", searchTermEn: "casino" },
      { id: "comedy_club", labelEt: "Komöödiaklubi", labelEn: "Comedy Club", searchTermEt: "komöödiaklubi", searchTermEn: "comedy club" },
      { id: "community_center", labelEt: "Kogukonnakeskus", labelEn: "Community Center", searchTermEt: "kogukonnakeskus", searchTermEn: "community center" },
      { id: "concert_hall", labelEt: "Kontserdisaal", labelEn: "Concert Hall", searchTermEt: "kontserdisaal", searchTermEn: "concert hall" },
      { id: "convention_center", labelEt: "Konverentsikeskus", labelEn: "Convention Center", searchTermEt: "konverentsikeskus", searchTermEn: "convention center" },
      { id: "cultural_center", labelEt: "Kultuurikeskus", labelEn: "Cultural Center", searchTermEt: "kultuurikeskus", searchTermEn: "cultural center" },
      { id: "dog_park", labelEt: "Koerapark", labelEn: "Dog Park", searchTermEt: "koerapark", searchTermEn: "dog park" },
      { id: "escape_room", labelEt: "Põgenemistuba", labelEn: "Escape Room", searchTermEt: "põgenemistuba", searchTermEn: "escape room" },
      { id: "event_venue", labelEt: "Ürituste koht", labelEn: "Event Venue", searchTermEt: "ürituste koht", searchTermEn: "event venue" },
      { id: "go_karting_venue", labelEt: "Kardikeskus", labelEn: "Go-Kart Venue", searchTermEt: "kardikeskus", searchTermEn: "go karting" },
      { id: "hiking_area", labelEt: "Matkarada", labelEn: "Hiking Area", searchTermEt: "matkarada", searchTermEn: "hiking area" },
      { id: "historical_landmark", labelEt: "Ajalooline maamärk", labelEn: "Historical Landmark", searchTermEt: "ajalooline maamärk", searchTermEn: "historical landmark" },
      { id: "indoor_playground", labelEt: "Siseruumide mänguväljak", labelEn: "Indoor Playground", searchTermEt: "sisemänguväljak", searchTermEn: "indoor playground" },
      { id: "internet_cafe", labelEt: "Internetikohvik", labelEn: "Internet Café", searchTermEt: "internetikohvik", searchTermEn: "internet cafe" },
      { id: "karaoke", labelEt: "Karaoke", labelEn: "Karaoke", searchTermEt: "karaoke", searchTermEn: "karaoke" },
      { id: "live_music_venue", labelEt: "Elumuusika koht", labelEn: "Live Music Venue", searchTermEt: "elumuusika koht", searchTermEn: "live music venue" },
      { id: "marina", labelEt: "Jahisadam", labelEn: "Marina", searchTermEt: "jahisadam", searchTermEn: "marina" },
      { id: "miniature_golf_course", labelEt: "Minigolf", labelEn: "Mini Golf", searchTermEt: "minigolf", searchTermEn: "mini golf" },
      { id: "movie_theater", labelEt: "Kino", labelEn: "Cinema", searchTermEt: "kino", searchTermEn: "cinema" },
      { id: "national_park", labelEt: "Rahvuspark", labelEn: "National Park", searchTermEt: "rahvuspark", searchTermEn: "national park" },
      { id: "night_club", labelEt: "Ööklubi", labelEn: "Night Club", searchTermEt: "ööklubi", searchTermEn: "night club" },
      { id: "opera_house", labelEt: "Ooper", labelEn: "Opera House", searchTermEt: "ooper", searchTermEn: "opera house" },
      { id: "paintball_center", labelEt: "Paintball", labelEn: "Paintball Center", searchTermEt: "paintball", searchTermEn: "paintball center" },
      { id: "park", labelEt: "Park", labelEn: "Park", searchTermEt: "park", searchTermEn: "park" },
      { id: "philharmonic_hall", labelEt: "Filharmoonia", labelEn: "Philharmonic Hall", searchTermEt: "filharmoonia", searchTermEn: "philharmonic hall" },
      { id: "planetarium", labelEt: "Planetaarium", labelEn: "Planetarium", searchTermEt: "planetaarium", searchTermEn: "planetarium" },
      { id: "tourist_attraction", labelEt: "Turismiobjekt", labelEn: "Tourist Attraction", searchTermEt: "turismiobjekt", searchTermEn: "tourist attraction" },
      { id: "video_arcade", labelEt: "Mängusaal", labelEn: "Video Arcade", searchTermEt: "mängusaal", searchTermEn: "video arcade" },
      { id: "visitor_center", labelEt: "Külastuskeskus", labelEn: "Visitor Center", searchTermEt: "külastuskeskus", searchTermEn: "visitor center" },
      { id: "water_park", labelEt: "Veekeskus", labelEn: "Water Park", searchTermEt: "veekeskus", searchTermEn: "water park" },
      { id: "wedding_venue", labelEt: "Pulmakoht", labelEn: "Wedding Venue", searchTermEt: "pulmakoht", searchTermEn: "wedding venue" },
      { id: "wildlife_park", labelEt: "Looduspark", labelEn: "Wildlife Park", searchTermEt: "looduspark", searchTermEn: "wildlife park" },
      { id: "zoo", labelEt: "Loomaaed", labelEn: "Zoo", searchTermEt: "loomaaed", searchTermEn: "zoo" },
    ],
  },

  // ─── FINANCE ─────────────────────────────────────────────
  {
    id: "finance",
    labelEt: "Finants",
    labelEn: "Finance",
    searchTermEt: "finants pank raamatupidamine",
    searchTermEn: "finance bank accounting",
    subcategories: [
      { id: "accounting", labelEt: "Raamatupidamine", labelEn: "Accounting", searchTermEt: "raamatupidamine", searchTermEn: "accounting firm" },
      { id: "atm", labelEt: "Sularahaautomaat", labelEn: "ATM", searchTermEt: "sularahaautomaat", searchTermEn: "atm" },
      { id: "bank", labelEt: "Pank", labelEn: "Bank", searchTermEt: "pank", searchTermEn: "bank" },
    ],
  },

  // ─── FOOD & DRINK ────────────────────────────────────────
  {
    id: "food_drink",
    labelEt: "Toit ja jook",
    labelEn: "Food & Drink",
    searchTermEt: "restoran kohvik baar",
    searchTermEn: "restaurant cafe bar",
    subcategories: [
      { id: "acai_shop", labelEt: "Acai pood", labelEn: "Acai Shop", searchTermEt: "acai pood", searchTermEn: "acai shop" },
      { id: "african_restaurant", labelEt: "Aafrika restoran", labelEn: "African Restaurant", searchTermEt: "aafrika restoran", searchTermEn: "african restaurant" },
      { id: "american_restaurant", labelEt: "Ameerika restoran", labelEn: "American Restaurant", searchTermEt: "ameerika restoran", searchTermEn: "american restaurant" },
      { id: "asian_restaurant", labelEt: "Aasia restoran", labelEn: "Asian Restaurant", searchTermEt: "aasia restoran", searchTermEn: "asian restaurant" },
      { id: "bagel_shop", labelEt: "Saiapood", labelEn: "Bagel Shop", searchTermEt: "saiapood", searchTermEn: "bagel shop" },
      { id: "bakery", labelEt: "Pagariäri", labelEn: "Bakery", searchTermEt: "pagariäri", searchTermEn: "bakery" },
      { id: "bar", labelEt: "Baar", labelEn: "Bar", searchTermEt: "baar", searchTermEn: "bar" },
      { id: "bar_and_grill", labelEt: "Baar ja grill", labelEn: "Bar & Grill", searchTermEt: "baar ja grill", searchTermEn: "bar and grill" },
      { id: "barbecue_restaurant", labelEt: "Grillrestoran", labelEn: "BBQ Restaurant", searchTermEt: "grillrestoran", searchTermEn: "bbq restaurant" },
      { id: "beer_garden", labelEt: "Õlleaed", labelEn: "Beer Garden", searchTermEt: "õlleaed", searchTermEn: "beer garden" },
      { id: "bistro", labelEt: "Bistro", labelEn: "Bistro", searchTermEt: "bistro", searchTermEn: "bistro" },
      { id: "brazilian_restaurant", labelEt: "Brasiilia restoran", labelEn: "Brazilian Restaurant", searchTermEt: "brasiilia restoran", searchTermEn: "brazilian restaurant" },
      { id: "breakfast_restaurant", labelEt: "Hommikusöögikoht", labelEn: "Breakfast Restaurant", searchTermEt: "hommikusöögikoht", searchTermEn: "breakfast restaurant" },
      { id: "brewery", labelEt: "Pruulikoda", labelEn: "Brewery", searchTermEt: "pruulikoda", searchTermEn: "brewery" },
      { id: "brunch_restaurant", labelEt: "Brunch restoran", labelEn: "Brunch Restaurant", searchTermEt: "brunch restoran", searchTermEn: "brunch restaurant" },
      { id: "buffet_restaurant", labelEt: "Buffet restoran", labelEn: "Buffet Restaurant", searchTermEt: "buffet restoran", searchTermEn: "buffet restaurant" },
      { id: "cafe", labelEt: "Kohvik", labelEn: "Café", searchTermEt: "kohvik", searchTermEn: "cafe" },
      { id: "cafeteria", labelEt: "Söökla", labelEn: "Cafeteria", searchTermEt: "söökla", searchTermEn: "cafeteria" },
      { id: "cake_shop", labelEt: "Kondiitriäri", labelEn: "Cake Shop", searchTermEt: "kondiitriäri", searchTermEn: "cake shop" },
      { id: "candy_store", labelEt: "Kommipood", labelEn: "Candy Store", searchTermEt: "kommipood", searchTermEn: "candy store" },
      { id: "cat_cafe", labelEt: "Kassikohvik", labelEn: "Cat Café", searchTermEt: "kassikohvik", searchTermEn: "cat cafe" },
      { id: "chinese_restaurant", labelEt: "Hiina restoran", labelEn: "Chinese Restaurant", searchTermEt: "hiina restoran", searchTermEn: "chinese restaurant" },
      { id: "chocolate_shop", labelEt: "Šokolaadipood", labelEn: "Chocolate Shop", searchTermEt: "šokolaadipood", searchTermEn: "chocolate shop" },
      { id: "cocktail_bar", labelEt: "Kokteilbaar", labelEn: "Cocktail Bar", searchTermEt: "kokteilbaar", searchTermEn: "cocktail bar" },
      { id: "coffee_shop", labelEt: "Kohvipood", labelEn: "Coffee Shop", searchTermEt: "kohvipood", searchTermEn: "coffee shop" },
      { id: "confectionery", labelEt: "Kondiitritooted", labelEn: "Confectionery", searchTermEt: "kondiitritooted", searchTermEn: "confectionery" },
      { id: "deli", labelEt: "Delikatess", labelEn: "Deli", searchTermEt: "delikatess", searchTermEn: "deli" },
      { id: "dessert_restaurant", labelEt: "Desserdirestoran", labelEn: "Dessert Restaurant", searchTermEt: "desserdirestoran", searchTermEn: "dessert restaurant" },
      { id: "dessert_shop", labelEt: "Desserdipood", labelEn: "Dessert Shop", searchTermEt: "desserdipood", searchTermEn: "dessert shop" },
      { id: "diner", labelEt: "Söögikoht", labelEn: "Diner", searchTermEt: "söögikoht", searchTermEn: "diner" },
      { id: "donut_shop", labelEt: "Sõõrikupood", labelEn: "Donut Shop", searchTermEt: "sõõrikupood", searchTermEn: "donut shop" },
      { id: "fast_food_restaurant", labelEt: "Kiirtoidurestoran", labelEn: "Fast Food", searchTermEt: "kiirtoit", searchTermEn: "fast food restaurant" },
      { id: "fine_dining_restaurant", labelEt: "Peenrestoran", labelEn: "Fine Dining", searchTermEt: "peenrestoran", searchTermEn: "fine dining restaurant" },
      { id: "food_court", labelEt: "Toiduala", labelEn: "Food Court", searchTermEt: "toiduala", searchTermEn: "food court" },
      { id: "french_restaurant", labelEt: "Prantsuse restoran", labelEn: "French Restaurant", searchTermEt: "prantsuse restoran", searchTermEn: "french restaurant" },
      { id: "gastropub", labelEt: "Gastropubi", labelEn: "Gastropub", searchTermEt: "gastropubi", searchTermEn: "gastropub" },
      { id: "german_restaurant", labelEt: "Saksa restoran", labelEn: "German Restaurant", searchTermEt: "saksa restoran", searchTermEn: "german restaurant" },
      { id: "greek_restaurant", labelEt: "Kreeka restoran", labelEn: "Greek Restaurant", searchTermEt: "kreeka restoran", searchTermEn: "greek restaurant" },
      { id: "hamburger_restaurant", labelEt: "Burgeripood", labelEn: "Burger Restaurant", searchTermEt: "burgeripood", searchTermEn: "burger restaurant" },
      { id: "hookah_bar", labelEt: "Vesipiibubaar", labelEn: "Hookah Bar", searchTermEt: "vesipiibubaar", searchTermEn: "hookah bar" },
      { id: "ice_cream_shop", labelEt: "Jäätisepood", labelEn: "Ice Cream Shop", searchTermEt: "jäätisepood", searchTermEn: "ice cream shop" },
      { id: "indian_restaurant", labelEt: "India restoran", labelEn: "Indian Restaurant", searchTermEt: "india restoran", searchTermEn: "indian restaurant" },
      { id: "indonesian_restaurant", labelEt: "Indoneesia restoran", labelEn: "Indonesian Restaurant", searchTermEt: "indoneesia restoran", searchTermEn: "indonesian restaurant" },
      { id: "irish_pub", labelEt: "Iiri pubi", labelEn: "Irish Pub", searchTermEt: "iiri pubi", searchTermEn: "irish pub" },
      { id: "italian_restaurant", labelEt: "Itaalia restoran", labelEn: "Italian Restaurant", searchTermEt: "itaalia restoran", searchTermEn: "italian restaurant" },
      { id: "japanese_restaurant", labelEt: "Jaapani restoran", labelEn: "Japanese Restaurant", searchTermEt: "jaapani restoran", searchTermEn: "japanese restaurant" },
      { id: "juice_shop", labelEt: "Mahlakohvik", labelEn: "Juice Shop", searchTermEt: "mahlakohvik", searchTermEn: "juice shop" },
      { id: "kebab_shop", labelEt: "Kebab", labelEn: "Kebab Shop", searchTermEt: "kebab", searchTermEn: "kebab shop" },
      { id: "korean_restaurant", labelEt: "Korea restoran", labelEn: "Korean Restaurant", searchTermEt: "korea restoran", searchTermEn: "korean restaurant" },
      { id: "lebanese_restaurant", labelEt: "Liibanoni restoran", labelEn: "Lebanese Restaurant", searchTermEt: "liibanoni restoran", searchTermEn: "lebanese restaurant" },
      { id: "meal_delivery", labelEt: "Toidu kohaletoimetamine", labelEn: "Meal Delivery", searchTermEt: "toidu kohaletoimetamine", searchTermEn: "meal delivery" },
      { id: "meal_takeaway", labelEt: "Kaasaostutoit", labelEn: "Meal Takeaway", searchTermEt: "kaasaostutoit", searchTermEn: "meal takeaway" },
      { id: "mediterranean_restaurant", labelEt: "Vahemere restoran", labelEn: "Mediterranean Restaurant", searchTermEt: "vahemere restoran", searchTermEn: "mediterranean restaurant" },
      { id: "mexican_restaurant", labelEt: "Mehhiko restoran", labelEn: "Mexican Restaurant", searchTermEt: "mehhiko restoran", searchTermEn: "mexican restaurant" },
      { id: "middle_eastern_restaurant", labelEt: "Lähis-Ida restoran", labelEn: "Middle Eastern Restaurant", searchTermEt: "lähis-ida restoran", searchTermEn: "middle eastern restaurant" },
      { id: "noodle_shop", labelEt: "Nuudlipood", labelEn: "Noodle Shop", searchTermEt: "nuudlipood", searchTermEn: "noodle shop" },
      { id: "pizza_restaurant", labelEt: "Pitsarestoran", labelEn: "Pizza Restaurant", searchTermEt: "pitsakoht", searchTermEn: "pizza restaurant" },
      { id: "pub", labelEt: "Pubi", labelEn: "Pub", searchTermEt: "pubi", searchTermEn: "pub" },
      { id: "ramen_restaurant", labelEt: "Ramen restoran", labelEn: "Ramen Restaurant", searchTermEt: "ramen restoran", searchTermEn: "ramen restaurant" },
      { id: "restaurant", labelEt: "Restoran", labelEn: "Restaurant", searchTermEt: "restoran", searchTermEn: "restaurant" },
      { id: "sandwich_shop", labelEt: "Võileivapood", labelEn: "Sandwich Shop", searchTermEt: "võileivapood", searchTermEn: "sandwich shop" },
      { id: "seafood_restaurant", labelEt: "Meretoidu restoran", labelEn: "Seafood Restaurant", searchTermEt: "kalarestoran", searchTermEn: "seafood restaurant" },
      { id: "spanish_restaurant", labelEt: "Hispaania restoran", labelEn: "Spanish Restaurant", searchTermEt: "hispaania restoran", searchTermEn: "spanish restaurant" },
      { id: "sports_bar", labelEt: "Spordibaar", labelEn: "Sports Bar", searchTermEt: "spordibaar", searchTermEn: "sports bar" },
      { id: "steak_house", labelEt: "Steigimaja", labelEn: "Steak House", searchTermEt: "steigimaja", searchTermEn: "steak house" },
      { id: "sushi_restaurant", labelEt: "Sushirestoran", labelEn: "Sushi Restaurant", searchTermEt: "sushirestoran", searchTermEn: "sushi restaurant" },
      { id: "tea_house", labelEt: "Teemaja", labelEn: "Tea House", searchTermEt: "teemaja", searchTermEn: "tea house" },
      { id: "thai_restaurant", labelEt: "Tai restoran", labelEn: "Thai Restaurant", searchTermEt: "tai restoran", searchTermEn: "thai restaurant" },
      { id: "turkish_restaurant", labelEt: "Türgi restoran", labelEn: "Turkish Restaurant", searchTermEt: "türgi restoran", searchTermEn: "turkish restaurant" },
      { id: "vegan_restaurant", labelEt: "Vegan restoran", labelEn: "Vegan Restaurant", searchTermEt: "vegan restoran", searchTermEn: "vegan restaurant" },
      { id: "vegetarian_restaurant", labelEt: "Taimetoidu restoran", labelEn: "Vegetarian Restaurant", searchTermEt: "taimetoidu restoran", searchTermEn: "vegetarian restaurant" },
      { id: "vietnamese_restaurant", labelEt: "Vietnami restoran", labelEn: "Vietnamese Restaurant", searchTermEt: "vietnami restoran", searchTermEn: "vietnamese restaurant" },
      { id: "wine_bar", labelEt: "Veinibaar", labelEn: "Wine Bar", searchTermEt: "veinibaar", searchTermEn: "wine bar" },
    ],
  },

  // ─── GOVERNMENT ──────────────────────────────────────────
  {
    id: "government",
    labelEt: "Valitsus",
    labelEn: "Government",
    searchTermEt: "valitsus omavalitsus",
    searchTermEn: "government office",
    subcategories: [
      { id: "city_hall", labelEt: "Linnavalitsus", labelEn: "City Hall", searchTermEt: "linnavalitsus", searchTermEn: "city hall" },
      { id: "courthouse", labelEt: "Kohtumaja", labelEn: "Courthouse", searchTermEt: "kohtumaja", searchTermEn: "courthouse" },
      { id: "embassy", labelEt: "Saatkond", labelEn: "Embassy", searchTermEt: "saatkond", searchTermEn: "embassy" },
      { id: "fire_station", labelEt: "Tuletõrjedepoo", labelEn: "Fire Station", searchTermEt: "tuletõrjedepoo", searchTermEn: "fire station" },
      { id: "government_office", labelEt: "Riigiasutus", labelEn: "Government Office", searchTermEt: "riigiasutus", searchTermEn: "government office" },
      { id: "local_government_office", labelEt: "Omavalitsus", labelEn: "Local Government Office", searchTermEt: "omavalitsus", searchTermEn: "local government office" },
      { id: "police", labelEt: "Politsei", labelEn: "Police", searchTermEt: "politseijaoskond", searchTermEn: "police station" },
      { id: "post_office", labelEt: "Postkontor", labelEn: "Post Office", searchTermEt: "postkontor", searchTermEn: "post office" },
    ],
  },

  // ─── HEALTH & WELLNESS ───────────────────────────────────
  {
    id: "health",
    labelEt: "Tervis ja heaolu",
    labelEn: "Health & Wellness",
    searchTermEt: "tervis meditsiin arst",
    searchTermEn: "health medical doctor",
    subcategories: [
      { id: "chiropractor", labelEt: "Kiropraktik", labelEn: "Chiropractor", searchTermEt: "kiropraktik", searchTermEn: "chiropractor" },
      { id: "dental_clinic", labelEt: "Hambakliinik", labelEn: "Dental Clinic", searchTermEt: "hambakliinik", searchTermEn: "dental clinic" },
      { id: "dentist", labelEt: "Hambaarst", labelEn: "Dentist", searchTermEt: "hambaarst", searchTermEn: "dentist" },
      { id: "doctor", labelEt: "Arst", labelEn: "Doctor", searchTermEt: "arst", searchTermEn: "doctor" },
      { id: "drugstore", labelEt: "Apteek", labelEn: "Drugstore", searchTermEt: "apteek", searchTermEn: "drugstore" },
      { id: "hospital", labelEt: "Haigla", labelEn: "Hospital", searchTermEt: "haigla", searchTermEn: "hospital" },
      { id: "massage", labelEt: "Massaaž", labelEn: "Massage", searchTermEt: "massaaž", searchTermEn: "massage" },
      { id: "medical_clinic", labelEt: "Meditsiinikeskus", labelEn: "Medical Clinic", searchTermEt: "meditsiinikeskus", searchTermEn: "medical clinic" },
      { id: "medical_lab", labelEt: "Meditsiinilabor", labelEn: "Medical Lab", searchTermEt: "meditsiinilabor", searchTermEn: "medical lab" },
      { id: "pharmacy", labelEt: "Apteek", labelEn: "Pharmacy", searchTermEt: "apteek", searchTermEn: "pharmacy" },
      { id: "physiotherapist", labelEt: "Füsioterapeut", labelEn: "Physiotherapist", searchTermEt: "füsioteraapia", searchTermEn: "physiotherapist" },
      { id: "sauna", labelEt: "Saun", labelEn: "Sauna", searchTermEt: "saun", searchTermEn: "sauna" },
      { id: "skin_care_clinic", labelEt: "Nahahoolduse kliinik", labelEn: "Skin Care Clinic", searchTermEt: "nahahooldus", searchTermEn: "skin care clinic" },
      { id: "spa", labelEt: "Spaa", labelEn: "Spa", searchTermEt: "spaa", searchTermEn: "spa" },
      { id: "tanning_studio", labelEt: "Solaariumistuudio", labelEn: "Tanning Studio", searchTermEt: "solaarium", searchTermEn: "tanning studio" },
      { id: "wellness_center", labelEt: "Tervisekeskus", labelEn: "Wellness Center", searchTermEt: "tervisekeskus", searchTermEn: "wellness center" },
      { id: "yoga_studio", labelEt: "Joogastuudio", labelEn: "Yoga Studio", searchTermEt: "joogastuudio", searchTermEn: "yoga studio" },
    ],
  },

  // ─── LODGING ─────────────────────────────────────────────
  {
    id: "lodging",
    labelEt: "Majutus",
    labelEn: "Lodging",
    searchTermEt: "majutus hotell",
    searchTermEn: "accommodation hotel",
    subcategories: [
      { id: "bed_and_breakfast", labelEt: "Külalistemaja", labelEn: "Bed & Breakfast", searchTermEt: "külalistemaja", searchTermEn: "bed and breakfast" },
      { id: "campground", labelEt: "Kämpinguplats", labelEn: "Campground", searchTermEt: "kämpinguplats", searchTermEn: "campground" },
      { id: "camping_cabin", labelEt: "Kämpingumajake", labelEn: "Camping Cabin", searchTermEt: "kämpingumajake", searchTermEn: "camping cabin" },
      { id: "cottage", labelEt: "Suvila", labelEn: "Cottage", searchTermEt: "suvila", searchTermEn: "cottage rental" },
      { id: "extended_stay_hotel", labelEt: "Pikaajalishotell", labelEn: "Extended Stay Hotel", searchTermEt: "pikaajalishotell", searchTermEn: "extended stay hotel" },
      { id: "farmstay", labelEt: "Taluturism", labelEn: "Farmstay", searchTermEt: "taluturism", searchTermEn: "farmstay" },
      { id: "guest_house", labelEt: "Külalistemaja", labelEn: "Guest House", searchTermEt: "külalistemaja", searchTermEn: "guest house" },
      { id: "hostel", labelEt: "Hostel", labelEn: "Hostel", searchTermEt: "hostel", searchTermEn: "hostel" },
      { id: "hotel", labelEt: "Hotell", labelEn: "Hotel", searchTermEt: "hotell", searchTermEn: "hotel" },
      { id: "inn", labelEt: "Võõrastemaja", labelEn: "Inn", searchTermEt: "võõrastemaja", searchTermEn: "inn" },
      { id: "lodging", labelEt: "Majutus", labelEn: "Lodging", searchTermEt: "majutus", searchTermEn: "lodging" },
      { id: "motel", labelEt: "Motell", labelEn: "Motel", searchTermEt: "motell", searchTermEn: "motel" },
      { id: "private_guest_room", labelEt: "Privaattuba", labelEn: "Private Guest Room", searchTermEt: "privaattuba", searchTermEn: "private guest room" },
      { id: "resort_hotel", labelEt: "Kuurorthotell", labelEn: "Resort Hotel", searchTermEt: "kuurorthotell", searchTermEn: "resort hotel" },
      { id: "rv_park", labelEt: "Autoelamu parkla", labelEn: "RV Park", searchTermEt: "autoelamu parkla", searchTermEn: "rv park" },
    ],
  },

  // ─── PLACES OF WORSHIP ───────────────────────────────────
  {
    id: "worship",
    labelEt: "Pühakojad",
    labelEn: "Places of Worship",
    searchTermEt: "kirik pühakoda",
    searchTermEn: "church place of worship",
    subcategories: [
      { id: "buddhist_temple", labelEt: "Budistlik tempel", labelEn: "Buddhist Temple", searchTermEt: "budistlik tempel", searchTermEn: "buddhist temple" },
      { id: "church", labelEt: "Kirik", labelEn: "Church", searchTermEt: "kirik", searchTermEn: "church" },
      { id: "hindu_temple", labelEt: "Hindu tempel", labelEn: "Hindu Temple", searchTermEt: "hindu tempel", searchTermEn: "hindu temple" },
      { id: "mosque", labelEt: "Mošee", labelEn: "Mosque", searchTermEt: "mošee", searchTermEn: "mosque" },
      { id: "synagogue", labelEt: "Sünagoog", labelEn: "Synagogue", searchTermEt: "sünagoog", searchTermEn: "synagogue" },
    ],
  },

  // ─── SERVICES ────────────────────────────────────────────
  {
    id: "services",
    labelEt: "Teenused",
    labelEn: "Services",
    searchTermEt: "teenused",
    searchTermEn: "services",
    subcategories: [
      { id: "barber_shop", labelEt: "Habemeajaja", labelEn: "Barber Shop", searchTermEt: "habemeajaja", searchTermEn: "barber shop" },
      { id: "beautician", labelEt: "Kosmeetik", labelEn: "Beautician", searchTermEt: "kosmeetik", searchTermEn: "beautician" },
      { id: "beauty_salon", labelEt: "Ilusalong", labelEn: "Beauty Salon", searchTermEt: "ilusalong", searchTermEn: "beauty salon" },
      { id: "body_art_service", labelEt: "Tätoveerija", labelEn: "Body Art / Tattoo", searchTermEt: "tätoveerija", searchTermEn: "tattoo studio" },
      { id: "catering_service", labelEt: "Toitlustus", labelEn: "Catering Service", searchTermEt: "toitlustus", searchTermEn: "catering service" },
      { id: "cemetery", labelEt: "Kalmistu", labelEn: "Cemetery", searchTermEt: "kalmistu", searchTermEn: "cemetery" },
      { id: "child_care_agency", labelEt: "Lapsehoid", labelEn: "Child Care", searchTermEt: "lapsehoid", searchTermEn: "child care" },
      { id: "consultant", labelEt: "Konsultant", labelEn: "Consultant", searchTermEt: "konsultatsioon", searchTermEn: "consultant" },
      { id: "courier_service", labelEt: "Kullerteenust", labelEn: "Courier Service", searchTermEt: "kullerteenust", searchTermEn: "courier service" },
      { id: "electrician", labelEt: "Elektrik", labelEn: "Electrician", searchTermEt: "elektrik", searchTermEn: "electrician" },
      { id: "employment_agency", labelEt: "Tööbüroo", labelEn: "Employment Agency", searchTermEt: "tööbüroo", searchTermEn: "employment agency" },
      { id: "florist", labelEt: "Lillepood", labelEn: "Florist", searchTermEt: "lillepood", searchTermEn: "florist" },
      { id: "funeral_home", labelEt: "Matusebüroo", labelEn: "Funeral Home", searchTermEt: "matusebüroo", searchTermEn: "funeral home" },
      { id: "hair_care", labelEt: "Juuksehooldus", labelEn: "Hair Care", searchTermEt: "juuksur", searchTermEn: "hair care" },
      { id: "hair_salon", labelEt: "Juuksur", labelEn: "Hair Salon", searchTermEt: "juuksur", searchTermEn: "hair salon" },
      { id: "insurance_agency", labelEt: "Kindlustus", labelEn: "Insurance Agency", searchTermEt: "kindlustus", searchTermEn: "insurance agency" },
      { id: "laundry", labelEt: "Pesumaja", labelEn: "Laundry", searchTermEt: "pesumaja", searchTermEn: "laundry" },
      { id: "lawyer", labelEt: "Advokaat", labelEn: "Lawyer", searchTermEt: "advokaadibüroo", searchTermEn: "law firm" },
      { id: "locksmith", labelEt: "Lukksepp", labelEn: "Locksmith", searchTermEt: "lukksepp", searchTermEn: "locksmith" },
      { id: "makeup_artist", labelEt: "Meigitegija", labelEn: "Makeup Artist", searchTermEt: "meigitegija", searchTermEn: "makeup artist" },
      { id: "moving_company", labelEt: "Kolimisfirma", labelEn: "Moving Company", searchTermEt: "kolimisfirma", searchTermEn: "moving company" },
      { id: "nail_salon", labelEt: "Küünesalong", labelEn: "Nail Salon", searchTermEt: "küünesalong", searchTermEn: "nail salon" },
      { id: "painter", labelEt: "Maaler", labelEn: "Painter", searchTermEt: "maaler", searchTermEn: "painter" },
      { id: "pet_care", labelEt: "Loomahooldusteenus", labelEn: "Pet Care", searchTermEt: "loomahooldusteenus", searchTermEn: "pet care" },
      { id: "plumber", labelEt: "Torumees", labelEn: "Plumber", searchTermEt: "torumees", searchTermEn: "plumber" },
      { id: "real_estate_agency", labelEt: "Kinnisvarabüroo", labelEn: "Real Estate Agency", searchTermEt: "kinnisvarabüroo", searchTermEn: "real estate agency" },
      { id: "roofing_contractor", labelEt: "Katusetööd", labelEn: "Roofing Contractor", searchTermEt: "katusetööd", searchTermEn: "roofing contractor" },
      { id: "shipping_service", labelEt: "Postiteenus", labelEn: "Shipping Service", searchTermEt: "postiteenus", searchTermEn: "shipping service" },
      { id: "storage", labelEt: "Ladustamine", labelEn: "Storage", searchTermEt: "ladustamine", searchTermEn: "storage" },
      { id: "tailor", labelEt: "Rätsep", labelEn: "Tailor", searchTermEt: "rätsep", searchTermEn: "tailor" },
      { id: "telecommunications_service_provider", labelEt: "Telekommunikatsioon", labelEn: "Telecom Provider", searchTermEt: "telekommunikatsioon", searchTermEn: "telecom provider" },
      { id: "tour_agency", labelEt: "Turismibüroo", labelEn: "Tour Agency", searchTermEt: "turismibüroo", searchTermEn: "tour agency" },
      { id: "tourist_information_center", labelEt: "Turismiinfo", labelEn: "Tourist Info Center", searchTermEt: "turismiinfo", searchTermEn: "tourist information center" },
      { id: "travel_agency", labelEt: "Reisibüroo", labelEn: "Travel Agency", searchTermEt: "reisibüroo", searchTermEn: "travel agency" },
      { id: "veterinary_care", labelEt: "Loomaarst", labelEn: "Veterinary Care", searchTermEt: "loomakliinik", searchTermEn: "veterinary clinic" },
    ],
  },

  // ─── SHOPPING ────────────────────────────────────────────
  {
    id: "shopping",
    labelEt: "Kaubandus",
    labelEn: "Shopping",
    searchTermEt: "pood kauplus",
    searchTermEn: "shop store",
    subcategories: [
      { id: "auto_parts_store", labelEt: "Autovaruosad", labelEn: "Auto Parts Store", searchTermEt: "autovaruosade pood", searchTermEn: "auto parts store" },
      { id: "bicycle_store", labelEt: "Jalgrattapood", labelEn: "Bicycle Store", searchTermEt: "jalgrattapood", searchTermEn: "bicycle store" },
      { id: "book_store", labelEt: "Raamatupood", labelEn: "Book Store", searchTermEt: "raamatupood", searchTermEn: "book store" },
      { id: "building_materials_store", labelEt: "Ehitusmaterjalide pood", labelEn: "Building Materials", searchTermEt: "ehitusmaterjalide pood", searchTermEn: "building materials store" },
      { id: "butcher_shop", labelEt: "Lihapood", labelEn: "Butcher Shop", searchTermEt: "lihapood", searchTermEn: "butcher shop" },
      { id: "cell_phone_store", labelEt: "Telefonipood", labelEn: "Phone Store", searchTermEt: "telefonipood", searchTermEn: "phone store" },
      { id: "clothing_store", labelEt: "Rõivapood", labelEn: "Clothing Store", searchTermEt: "rõivapood", searchTermEn: "clothing store" },
      { id: "convenience_store", labelEt: "Lähipood", labelEn: "Convenience Store", searchTermEt: "lähipood", searchTermEn: "convenience store" },
      { id: "cosmetics_store", labelEt: "Kosmeetikapood", labelEn: "Cosmetics Store", searchTermEt: "kosmeetikapood", searchTermEn: "cosmetics store" },
      { id: "department_store", labelEt: "Kaubamaja", labelEn: "Department Store", searchTermEt: "kaubamaja", searchTermEn: "department store" },
      { id: "discount_store", labelEt: "Allahindluspood", labelEn: "Discount Store", searchTermEt: "allahindluspood", searchTermEn: "discount store" },
      { id: "electronics_store", labelEt: "Elektroonikapood", labelEn: "Electronics Store", searchTermEt: "elektroonikapood", searchTermEn: "electronics store" },
      { id: "farmers_market", labelEt: "Taluniketurg", labelEn: "Farmers Market", searchTermEt: "taluniketurg", searchTermEn: "farmers market" },
      { id: "flea_market", labelEt: "Kirbuturg", labelEn: "Flea Market", searchTermEt: "kirbuturg", searchTermEn: "flea market" },
      { id: "food_store", labelEt: "Toidupood", labelEn: "Food Store", searchTermEt: "toidupood", searchTermEn: "food store" },
      { id: "furniture_store", labelEt: "Mööblipood", labelEn: "Furniture Store", searchTermEt: "mööblipood", searchTermEn: "furniture store" },
      { id: "garden_center", labelEt: "Aianduskeskus", labelEn: "Garden Center", searchTermEt: "aianduskeskus", searchTermEn: "garden center" },
      { id: "gift_shop", labelEt: "Kingitustepood", labelEn: "Gift Shop", searchTermEt: "kingitustepood", searchTermEn: "gift shop" },
      { id: "grocery_store", labelEt: "Toidupood", labelEn: "Grocery Store", searchTermEt: "toidupood", searchTermEn: "grocery store" },
      { id: "hardware_store", labelEt: "Ehituspood", labelEn: "Hardware Store", searchTermEt: "ehituspood", searchTermEn: "hardware store" },
      { id: "health_food_store", labelEt: "Tervisetoidupood", labelEn: "Health Food Store", searchTermEt: "tervisetoidupood", searchTermEn: "health food store" },
      { id: "home_goods_store", labelEt: "Kodukaubad", labelEn: "Home Goods Store", searchTermEt: "kodukaubade pood", searchTermEn: "home goods store" },
      { id: "home_improvement_store", labelEt: "Ehituskauplus", labelEn: "Home Improvement Store", searchTermEt: "ehituskauplus", searchTermEn: "home improvement store" },
      { id: "jewelry_store", labelEt: "Juveeliäri", labelEn: "Jewelry Store", searchTermEt: "juveeliäri", searchTermEn: "jewelry store" },
      { id: "liquor_store", labelEt: "Alkoholipood", labelEn: "Liquor Store", searchTermEt: "alkoholipood", searchTermEn: "liquor store" },
      { id: "market", labelEt: "Turg", labelEn: "Market", searchTermEt: "turg", searchTermEn: "market" },
      { id: "pet_store", labelEt: "Loomapood", labelEn: "Pet Store", searchTermEt: "loomapood", searchTermEn: "pet store" },
      { id: "shoe_store", labelEt: "Jalatsipood", labelEn: "Shoe Store", searchTermEt: "jalatsipood", searchTermEn: "shoe store" },
      { id: "shopping_mall", labelEt: "Kaubanduskeskus", labelEn: "Shopping Mall", searchTermEt: "kaubanduskeskus", searchTermEn: "shopping mall" },
      { id: "sporting_goods_store", labelEt: "Spordipood", labelEn: "Sports Store", searchTermEt: "spordipood", searchTermEn: "sporting goods store" },
      { id: "store", labelEt: "Pood", labelEn: "Store", searchTermEt: "pood", searchTermEn: "store" },
      { id: "supermarket", labelEt: "Supermarket", labelEn: "Supermarket", searchTermEt: "supermarket", searchTermEn: "supermarket" },
      { id: "thrift_store", labelEt: "Taaskasutuspood", labelEn: "Thrift Store", searchTermEt: "taaskasutuspood", searchTermEn: "thrift store" },
      { id: "toy_store", labelEt: "Mänguasjade pood", labelEn: "Toy Store", searchTermEt: "mänguasjade pood", searchTermEn: "toy store" },
      { id: "warehouse_store", labelEt: "Laopood", labelEn: "Warehouse Store", searchTermEt: "laopood", searchTermEn: "warehouse store" },
      { id: "wholesaler", labelEt: "Hulgimüük", labelEn: "Wholesaler", searchTermEt: "hulgimüük", searchTermEn: "wholesaler" },
    ],
  },

  // ─── SPORTS & FITNESS ────────────────────────────────────
  {
    id: "sports",
    labelEt: "Sport ja fitness",
    labelEn: "Sports & Fitness",
    searchTermEt: "sport fitness jõusaal",
    searchTermEn: "sports fitness gym",
    subcategories: [
      { id: "arena", labelEt: "Areen", labelEn: "Arena", searchTermEt: "areen", searchTermEn: "arena" },
      { id: "athletic_field", labelEt: "Spordiväljak", labelEn: "Athletic Field", searchTermEt: "spordiväljak", searchTermEn: "athletic field" },
      { id: "fitness_center", labelEt: "Spordiklubi", labelEn: "Fitness Center", searchTermEt: "spordiklubi", searchTermEn: "fitness center" },
      { id: "golf_course", labelEt: "Golfiväljak", labelEn: "Golf Course", searchTermEt: "golfiväljak", searchTermEn: "golf course" },
      { id: "gym", labelEt: "Jõusaal", labelEn: "Gym", searchTermEt: "jõusaal", searchTermEn: "gym" },
      { id: "ice_skating_rink", labelEt: "Liuväli", labelEn: "Ice Skating Rink", searchTermEt: "liuväli", searchTermEn: "ice skating rink" },
      { id: "playground", labelEt: "Mänguväljak", labelEn: "Playground", searchTermEt: "mänguväljak", searchTermEn: "playground" },
      { id: "ski_resort", labelEt: "Suusakuurort", labelEn: "Ski Resort", searchTermEt: "suusakuurort", searchTermEn: "ski resort" },
      { id: "sports_activity_location", labelEt: "Sportimistegevuskoht", labelEn: "Sports Activity", searchTermEt: "sportimistegevuskoht", searchTermEn: "sports activity" },
      { id: "sports_club", labelEt: "Spordiklubi", labelEn: "Sports Club", searchTermEt: "spordiklubi", searchTermEn: "sports club" },
      { id: "sports_coaching", labelEt: "Sporditreener", labelEn: "Sports Coaching", searchTermEt: "sporditreener", searchTermEn: "sports coaching" },
      { id: "sports_complex", labelEt: "Spordikompleks", labelEn: "Sports Complex", searchTermEt: "spordikompleks", searchTermEn: "sports complex" },
      { id: "stadium", labelEt: "Staadion", labelEn: "Stadium", searchTermEt: "staadion", searchTermEn: "stadium" },
      { id: "swimming_pool", labelEt: "Ujula", labelEn: "Swimming Pool", searchTermEt: "ujula", searchTermEn: "swimming pool" },
      { id: "tennis_court", labelEt: "Tenniseväljak", labelEn: "Tennis Court", searchTermEt: "tenniseväljak", searchTermEn: "tennis court" },
    ],
  },

  // ─── TRANSPORTATION ──────────────────────────────────────
  {
    id: "transportation",
    labelEt: "Transport",
    labelEn: "Transportation",
    searchTermEt: "transport liiklus",
    searchTermEn: "transportation transit",
    subcategories: [
      { id: "airport", labelEt: "Lennujaam", labelEn: "Airport", searchTermEt: "lennujaam", searchTermEn: "airport" },
      { id: "bus_station", labelEt: "Bussijaam", labelEn: "Bus Station", searchTermEt: "bussijaam", searchTermEn: "bus station" },
      { id: "bus_stop", labelEt: "Bussipeatus", labelEn: "Bus Stop", searchTermEt: "bussipeatus", searchTermEn: "bus stop" },
      { id: "ferry_terminal", labelEt: "Praamiterminal", labelEn: "Ferry Terminal", searchTermEt: "praamiterminal", searchTermEn: "ferry terminal" },
      { id: "heliport", labelEt: "Helikopteriväljak", labelEn: "Heliport", searchTermEt: "helikopteriväljak", searchTermEn: "heliport" },
      { id: "international_airport", labelEt: "Rahvusvaheline lennujaam", labelEn: "International Airport", searchTermEt: "rahvusvaheline lennujaam", searchTermEn: "international airport" },
      { id: "light_rail_station", labelEt: "Trammipeatus", labelEn: "Light Rail Station", searchTermEt: "trammipeatus", searchTermEn: "light rail station" },
      { id: "park_and_ride", labelEt: "Pargi ja reisi", labelEn: "Park & Ride", searchTermEt: "pargi ja reisi", searchTermEn: "park and ride" },
      { id: "taxi_stand", labelEt: "Taksipeatus", labelEn: "Taxi Stand", searchTermEt: "taksipeatus", searchTermEn: "taxi stand" },
      { id: "train_station", labelEt: "Rongijaam", labelEn: "Train Station", searchTermEt: "rongijaam", searchTermEn: "train station" },
      { id: "transit_depot", labelEt: "Transpordidepoo", labelEn: "Transit Depot", searchTermEt: "transpordidepoo", searchTermEn: "transit depot" },
      { id: "transit_station", labelEt: "Transpordijaam", labelEn: "Transit Station", searchTermEt: "transpordijaam", searchTermEn: "transit station" },
      { id: "truck_stop", labelEt: "Veokipeatus", labelEn: "Truck Stop", searchTermEt: "veokipeatus", searchTermEn: "truck stop" },
    ],
  },
];

// Helper: get all subcategories as a flat list
export function getAllSubcategories(): SubCategory[] {
  return INDUSTRY_CATEGORIES.flatMap((cat) => cat.subcategories);
}

// Helper: find category by id
export function getCategoryById(id: string): IndustryCategory | undefined {
  return INDUSTRY_CATEGORIES.find((cat) => cat.id === id);
}

// Helper: find subcategory by id (Google type)
export function getSubcategoryById(id: string): SubCategory | undefined {
  for (const cat of INDUSTRY_CATEGORIES) {
    const sub = cat.subcategories.find((s) => s.id === id);
    if (sub) return sub;
  }
  return undefined;
}

// ─── LOCATIONS ────────────────────────────────────────────

export interface LocationOption {
  id: string;
  name: string;        // display name
  searchName: string;  // what goes into Google Places query
  type: "city" | "county";
}

export const ESTONIAN_COUNTIES: LocationOption[] = [
  { id: "harju_mk", name: "Harju maakond", searchName: "Harju maakond", type: "county" },
  { id: "tartu_mk", name: "Tartu maakond", searchName: "Tartu maakond", type: "county" },
  { id: "ida_viru_mk", name: "Ida-Viru maakond", searchName: "Ida-Viru maakond", type: "county" },
  { id: "parnu_mk", name: "Pärnu maakond", searchName: "Pärnu maakond", type: "county" },
  { id: "laane_viru_mk", name: "Lääne-Viru maakond", searchName: "Lääne-Viru maakond", type: "county" },
  { id: "viljandi_mk", name: "Viljandi maakond", searchName: "Viljandi maakond", type: "county" },
  { id: "rapla_mk", name: "Rapla maakond", searchName: "Rapla maakond", type: "county" },
  { id: "voru_mk", name: "Võru maakond", searchName: "Võru maakond", type: "county" },
  { id: "saare_mk", name: "Saare maakond", searchName: "Saare maakond", type: "county" },
  { id: "jogeva_mk", name: "Jõgeva maakond", searchName: "Jõgeva maakond", type: "county" },
  { id: "jarva_mk", name: "Järva maakond", searchName: "Järva maakond", type: "county" },
  { id: "valga_mk", name: "Valga maakond", searchName: "Valga maakond", type: "county" },
  { id: "polva_mk", name: "Põlva maakond", searchName: "Põlva maakond", type: "county" },
  { id: "laane_mk", name: "Lääne maakond", searchName: "Lääne maakond", type: "county" },
  { id: "hiiu_mk", name: "Hiiu maakond", searchName: "Hiiu maakond", type: "county" },
];

export const ESTONIAN_CITIES: LocationOption[] = [
  { id: "tallinn", name: "Tallinn", searchName: "Tallinn", type: "city" },
  { id: "tartu", name: "Tartu", searchName: "Tartu", type: "city" },
  { id: "parnu", name: "Pärnu", searchName: "Pärnu", type: "city" },
  { id: "narva", name: "Narva", searchName: "Narva", type: "city" },
  { id: "kohtla_jarve", name: "Kohtla-Järve", searchName: "Kohtla-Järve", type: "city" },
  { id: "viljandi", name: "Viljandi", searchName: "Viljandi", type: "city" },
  { id: "rakvere", name: "Rakvere", searchName: "Rakvere", type: "city" },
  { id: "maardu", name: "Maardu", searchName: "Maardu", type: "city" },
  { id: "kuressaare", name: "Kuressaare", searchName: "Kuressaare", type: "city" },
  { id: "haapsalu", name: "Haapsalu", searchName: "Haapsalu", type: "city" },
  { id: "johvi", name: "Jõhvi", searchName: "Jõhvi", type: "city" },
  { id: "paide", name: "Paide", searchName: "Paide", type: "city" },
  { id: "keila", name: "Keila", searchName: "Keila", type: "city" },
  { id: "valga", name: "Valga", searchName: "Valga", type: "city" },
  { id: "voru", name: "Võru", searchName: "Võru", type: "city" },
];

export const ALL_LOCATIONS: LocationOption[] = [
  ...ESTONIAN_COUNTIES,
  ...ESTONIAN_CITIES,
];

export function getLocationById(id: string): LocationOption | undefined {
  return ALL_LOCATIONS.find((l) => l.id === id);
}
