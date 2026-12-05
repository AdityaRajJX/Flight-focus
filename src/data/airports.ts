/**
 * Major airports catalog for Flight Focus.
 *
 * Scope: practical major hubs / international / primary city airports —
 * not every airstrip. Built from a scheduled-service airport export
 * (flycodes / OurAirports-style fields: large + medium with connections),
 * capped per country (up to ~5–8 for large nations, 1–3 for smaller ones).
 *
 * Regenerated via: node scripts/build-airports.mjs [path-to-csv]
 * Countries: 235 · Airports: 762
 */
export type AirportKind = 'hub' | 'primary'

export type Airport = {
  code: string
  name: string
  country: string
  city: string
  lat: number
  lon: number
  kind: AirportKind
}

export const AIRPORTS: Airport[] = [
  {
    "code": "OAHR",
    "name": "Herat - Khwaja Abdullah Ansari International Airport",
    "country": "Afghanistan",
    "city": "Guzara",
    "lat": 34.21,
    "lon": 62.2283,
    "kind": "hub"
  },
  {
    "code": "OAKB",
    "name": "Kabul International Airport",
    "country": "Afghanistan",
    "city": "Kabul",
    "lat": 34.5659,
    "lon": 69.2123,
    "kind": "hub"
  },
  {
    "code": "OAKN",
    "name": "Ahmad Shah Baba International Airport",
    "country": "Afghanistan",
    "city": "Kandahar",
    "lat": 31.5058,
    "lon": 65.848,
    "kind": "hub"
  },
  {
    "code": "OAMS",
    "name": "Mazar-i-Sharif International Airport",
    "country": "Afghanistan",
    "city": "Mazar-i-Sharif",
    "lat": 36.7041,
    "lon": 67.2105,
    "kind": "hub"
  },
  {
    "code": "LATI",
    "name": "Tirana International Airport Mother Teresa",
    "country": "Albania",
    "city": "Rinas",
    "lat": 41.4147,
    "lon": 19.7206,
    "kind": "hub"
  },
  {
    "code": "DAAG",
    "name": "Houari Boumediene Airport",
    "country": "Algeria",
    "city": "Algiers",
    "lat": 36.6939,
    "lon": 3.2145,
    "kind": "hub"
  },
  {
    "code": "DABB",
    "name": "Annaba Rabah Bitat Airport",
    "country": "Algeria",
    "city": "Annaba",
    "lat": 36.8268,
    "lon": 7.8133,
    "kind": "hub"
  },
  {
    "code": "DAAE",
    "name": "Soummam–Abane Ramdane Airport",
    "country": "Algeria",
    "city": "Béjaïa",
    "lat": 36.7126,
    "lon": 5.0699,
    "kind": "hub"
  },
  {
    "code": "DABC",
    "name": "Mohamed Boudiaf International Airport",
    "country": "Algeria",
    "city": "Constantine",
    "lat": 36.276,
    "lon": 6.6204,
    "kind": "hub"
  },
  {
    "code": "DAOO",
    "name": "Oran Es-Sénia (Ahmed Ben Bella) International Airport",
    "country": "Algeria",
    "city": "Es-Sénia",
    "lat": 35.6207,
    "lon": -0.6225,
    "kind": "hub"
  },
  {
    "code": "DAON",
    "name": "Zenata – Messali El Hadj Airport",
    "country": "Algeria",
    "city": "Zenata",
    "lat": 35.0127,
    "lon": -1.4571,
    "kind": "hub"
  },
  {
    "code": "NSTU",
    "name": "Pago Pago International Airport",
    "country": "American Samoa",
    "city": "Pago Pago",
    "lat": -14.331,
    "lon": -170.71,
    "kind": "hub"
  },
  {
    "code": "FNLU",
    "name": "Quatro de Fevereiro International Airport",
    "country": "Angola",
    "city": "Luanda",
    "lat": -8.8584,
    "lon": 13.2312,
    "kind": "hub"
  },
  {
    "code": "TQPF",
    "name": "Clayton J. Lloyd International Airport",
    "country": "Anguilla",
    "city": "The Valley",
    "lat": 18.2048,
    "lon": -63.0538,
    "kind": "primary"
  },
  {
    "code": "SCRM",
    "name": "Teniente Rodolfo Marsh Martin Airport",
    "country": "Antarctica",
    "city": "Villa Las Estrellas",
    "lat": -62.191,
    "lon": -58.9867,
    "kind": "primary"
  },
  {
    "code": "TAPB",
    "name": "Burton-Nibbs International Airport",
    "country": "Antigua and Barbuda",
    "city": "Codrington",
    "lat": 17.6212,
    "lon": -61.7983,
    "kind": "primary"
  },
  {
    "code": "TAPA",
    "name": "V. C. Bird International Airport",
    "country": "Antigua and Barbuda",
    "city": "Osbourn",
    "lat": 17.1367,
    "lon": -61.7927,
    "kind": "hub"
  },
  {
    "code": "SAEZ",
    "name": "Ezeiza International Airport - Ministro Pistarini",
    "country": "Argentina",
    "city": "Buenos Aires",
    "lat": -34.8222,
    "lon": -58.5358,
    "kind": "hub"
  },
  {
    "code": "SAVC",
    "name": "General Enrique Mosconi International Airport",
    "country": "Argentina",
    "city": "Comodoro Rivadavia",
    "lat": -45.7869,
    "lon": -67.4634,
    "kind": "hub"
  },
  {
    "code": "SACO",
    "name": "Ingeniero Aeronáutico Ambrosio L.V. Taravella International Airport",
    "country": "Argentina",
    "city": "Cordoba",
    "lat": -31.3123,
    "lon": -64.2083,
    "kind": "hub"
  },
  {
    "code": "SAME",
    "name": "Governor Francisco Gabrielli International Airport",
    "country": "Argentina",
    "city": "Mendoza",
    "lat": -32.8317,
    "lon": -68.7929,
    "kind": "hub"
  },
  {
    "code": "SAAR",
    "name": "Rosario Islas Malvinas International Airport",
    "country": "Argentina",
    "city": "Rosario",
    "lat": -32.9036,
    "lon": -60.785,
    "kind": "hub"
  },
  {
    "code": "UDSG",
    "name": "Shirak International Airport",
    "country": "Armenia",
    "city": "Gyumri",
    "lat": 40.7504,
    "lon": 43.8593,
    "kind": "hub"
  },
  {
    "code": "UDYZ",
    "name": "Zvartnots International Airport",
    "country": "Armenia",
    "city": "Yerevan",
    "lat": 40.1489,
    "lon": 44.3979,
    "kind": "hub"
  },
  {
    "code": "TNCA",
    "name": "Queen Beatrix International Airport",
    "country": "Aruba",
    "city": "Oranjestad",
    "lat": 12.5011,
    "lon": -70.0143,
    "kind": "hub"
  },
  {
    "code": "YPAD",
    "name": "Adelaide International Airport",
    "country": "Australia",
    "city": "Adelaide",
    "lat": -34.9475,
    "lon": 138.5334,
    "kind": "hub"
  },
  {
    "code": "YBBN",
    "name": "Brisbane International Airport",
    "country": "Australia",
    "city": "Brisbane",
    "lat": -27.3842,
    "lon": 153.117,
    "kind": "hub"
  },
  {
    "code": "YBRM",
    "name": "Broome International Airport",
    "country": "Australia",
    "city": "Broome",
    "lat": -17.9492,
    "lon": 122.2283,
    "kind": "hub"
  },
  {
    "code": "YBCS",
    "name": "Cairns International Airport",
    "country": "Australia",
    "city": "Cairns",
    "lat": -16.8789,
    "lon": 145.7495,
    "kind": "hub"
  },
  {
    "code": "YPDN",
    "name": "Darwin International Airport / RAAF Darwin",
    "country": "Australia",
    "city": "Darwin",
    "lat": -12.415,
    "lon": 130.8818,
    "kind": "hub"
  },
  {
    "code": "YBCG",
    "name": "Gold Coast Airport",
    "country": "Australia",
    "city": "Gold Coast",
    "lat": -28.166,
    "lon": 153.5066,
    "kind": "hub"
  },
  {
    "code": "YMHB",
    "name": "Hobart International Airport",
    "country": "Australia",
    "city": "Hobart",
    "lat": -42.837,
    "lon": 147.513,
    "kind": "hub"
  },
  {
    "code": "YMML",
    "name": "Melbourne Airport",
    "country": "Australia",
    "city": "Melbourne",
    "lat": -37.6707,
    "lon": 144.8379,
    "kind": "hub"
  },
  {
    "code": "YPPH",
    "name": "Perth International Airport",
    "country": "Australia",
    "city": "Perth",
    "lat": -31.9403,
    "lon": 115.967,
    "kind": "hub"
  },
  {
    "code": "YPPD",
    "name": "Port Hedland International Airport",
    "country": "Australia",
    "city": "Port Hedland",
    "lat": -20.3828,
    "lon": 118.6298,
    "kind": "hub"
  },
  {
    "code": "YSSY",
    "name": "Sydney Kingsford Smith International Airport",
    "country": "Australia",
    "city": "Sydney",
    "lat": -33.9461,
    "lon": 151.177,
    "kind": "hub"
  },
  {
    "code": "YWLM",
    "name": "Newcastle Airport",
    "country": "Australia",
    "city": "Williamtown",
    "lat": -32.7961,
    "lon": 151.835,
    "kind": "hub"
  },
  {
    "code": "LOWG",
    "name": "Graz Airport",
    "country": "Austria",
    "city": "Feldkirchen bei Graz",
    "lat": 46.9911,
    "lon": 15.4396,
    "kind": "hub"
  },
  {
    "code": "LOWI",
    "name": "Innsbruck Airport",
    "country": "Austria",
    "city": "Innsbruck",
    "lat": 47.2602,
    "lon": 11.344,
    "kind": "hub"
  },
  {
    "code": "LOWK",
    "name": "Klagenfurt Airport",
    "country": "Austria",
    "city": "Klagenfurt am Wörthersee",
    "lat": 46.6425,
    "lon": 14.3377,
    "kind": "hub"
  },
  {
    "code": "LOWL",
    "name": "Linz-Hörsching Airport",
    "country": "Austria",
    "city": "Linz",
    "lat": 48.2354,
    "lon": 14.1881,
    "kind": "hub"
  },
  {
    "code": "LOWS",
    "name": "Salzburg Airport",
    "country": "Austria",
    "city": "Salzburg",
    "lat": 47.7933,
    "lon": 13.0043,
    "kind": "hub"
  },
  {
    "code": "LOWW",
    "name": "Vienna International Airport",
    "country": "Austria",
    "city": "Vienna",
    "lat": 48.1103,
    "lon": 16.5697,
    "kind": "hub"
  },
  {
    "code": "UBBB",
    "name": "Heydar Aliyev International Airport",
    "country": "Azerbaijan",
    "city": "Baku",
    "lat": 40.4728,
    "lon": 50.0509,
    "kind": "hub"
  },
  {
    "code": "UBBG",
    "name": "Ganja International Airport",
    "country": "Azerbaijan",
    "city": "Ganja",
    "lat": 40.7387,
    "lon": 46.3204,
    "kind": "hub"
  },
  {
    "code": "UBBN",
    "name": "Nakhchivan International Airport",
    "country": "Azerbaijan",
    "city": "Nakhchivan",
    "lat": 39.1888,
    "lon": 45.4584,
    "kind": "hub"
  },
  {
    "code": "MYGF",
    "name": "Grand Bahama International Airport",
    "country": "Bahamas",
    "city": "Freeport",
    "lat": 26.558,
    "lon": -78.6956,
    "kind": "hub"
  },
  {
    "code": "MYNN",
    "name": "Lynden Pindling International Airport",
    "country": "Bahamas",
    "city": "Nassau",
    "lat": 25.039,
    "lon": -77.4662,
    "kind": "hub"
  },
  {
    "code": "MYSM",
    "name": "San Salvador International Airport",
    "country": "Bahamas",
    "city": "San Salvador",
    "lat": 24.063,
    "lon": -74.5232,
    "kind": "hub"
  },
  {
    "code": "OBBI",
    "name": "Bahrain International Airport",
    "country": "Bahrain",
    "city": "Manama",
    "lat": 26.2673,
    "lon": 50.6376,
    "kind": "hub"
  },
  {
    "code": "VGEG",
    "name": "Shah Amanat International Airport",
    "country": "Bangladesh",
    "city": "Chattogram",
    "lat": 22.2496,
    "lon": 91.8133,
    "kind": "hub"
  },
  {
    "code": "VGHS",
    "name": "Hazrat Shahjalal International Airport",
    "country": "Bangladesh",
    "city": "Dhaka",
    "lat": 23.8434,
    "lon": 90.3978,
    "kind": "hub"
  },
  {
    "code": "VGSY",
    "name": "Osmany International Airport",
    "country": "Bangladesh",
    "city": "Sylhet",
    "lat": 24.964,
    "lon": 91.8648,
    "kind": "hub"
  },
  {
    "code": "TBPB",
    "name": "Grantley Adams International Airport",
    "country": "Barbados",
    "city": "Bridgetown",
    "lat": 13.0747,
    "lon": -59.491,
    "kind": "hub"
  },
  {
    "code": "UMBB",
    "name": "Brest International Airport",
    "country": "Belarus",
    "city": "Brest",
    "lat": 52.1081,
    "lon": 23.8968,
    "kind": "hub"
  },
  {
    "code": "UMMS",
    "name": "Minsk National Airport",
    "country": "Belarus",
    "city": "Minsk",
    "lat": 53.8881,
    "lon": 28.04,
    "kind": "hub"
  },
  {
    "code": "EBCI",
    "name": "Brussels South Charleroi Airport",
    "country": "Belgium",
    "city": "Charleroi",
    "lat": 50.462,
    "lon": 4.4596,
    "kind": "hub"
  },
  {
    "code": "EBOS",
    "name": "Ostend-Bruges International Airport",
    "country": "Belgium",
    "city": "Oostende",
    "lat": 51.1998,
    "lon": 2.8747,
    "kind": "hub"
  },
  {
    "code": "EBBR",
    "name": "Brussels Airport",
    "country": "Belgium",
    "city": "Zaventem",
    "lat": 50.9014,
    "lon": 4.4844,
    "kind": "hub"
  },
  {
    "code": "MZBZ",
    "name": "Philip S. W. Goldson International Airport",
    "country": "Belize",
    "city": "Belize City",
    "lat": 17.54,
    "lon": -88.3036,
    "kind": "hub"
  },
  {
    "code": "MZSP",
    "name": "John Greif II Airport",
    "country": "Belize",
    "city": "San Pedro",
    "lat": 17.9139,
    "lon": -87.9711,
    "kind": "primary"
  },
  {
    "code": "DBBB",
    "name": "Cotonou Cadjehoun International Airport",
    "country": "Benin",
    "city": "Cotonou",
    "lat": 6.3572,
    "lon": 2.3844,
    "kind": "hub"
  },
  {
    "code": "TXKF",
    "name": "L.F. Wade International Airport",
    "country": "Bermuda",
    "city": "Hamilton",
    "lat": 32.3638,
    "lon": -64.6782,
    "kind": "hub"
  },
  {
    "code": "VQPR",
    "name": "Paro International Airport",
    "country": "Bhutan",
    "city": "Paro",
    "lat": 27.4032,
    "lon": 89.4246,
    "kind": "hub"
  },
  {
    "code": "SLCB",
    "name": "Jorge Wilsterman International Airport",
    "country": "Bolivia",
    "city": "Cochabamba",
    "lat": -17.4211,
    "lon": -66.1771,
    "kind": "hub"
  },
  {
    "code": "SLLP",
    "name": "El Alto International Airport",
    "country": "Bolivia",
    "city": "La Paz / El Alto",
    "lat": -16.5103,
    "lon": -68.1894,
    "kind": "hub"
  },
  {
    "code": "SLOR",
    "name": "Juan Mendoza International Airport",
    "country": "Bolivia",
    "city": "Oruro",
    "lat": -17.9561,
    "lon": -67.0758,
    "kind": "hub"
  },
  {
    "code": "SLUY",
    "name": "Joya Andina International Airport",
    "country": "Bolivia",
    "city": "Quijarro",
    "lat": -20.4413,
    "lon": -66.8575,
    "kind": "hub"
  },
  {
    "code": "SLVR",
    "name": "Viru Viru International Airport",
    "country": "Bolivia",
    "city": "Santa Cruz",
    "lat": -17.6448,
    "lon": -63.1354,
    "kind": "hub"
  },
  {
    "code": "SLAL",
    "name": "Alcantarí International Airport",
    "country": "Bolivia",
    "city": "Sucre",
    "lat": -19.2468,
    "lon": -65.1496,
    "kind": "hub"
  },
  {
    "code": "LQTZ",
    "name": "Tuzla International Airport",
    "country": "Bosnia and Herzegovina",
    "city": "Dubrave Gornje",
    "lat": 44.4599,
    "lon": 18.7236,
    "kind": "hub"
  },
  {
    "code": "LQBK",
    "name": "Banja Luka International Airport",
    "country": "Bosnia and Herzegovina",
    "city": "Mahovljani",
    "lat": 44.9414,
    "lon": 17.2975,
    "kind": "hub"
  },
  {
    "code": "LQMO",
    "name": "Mostar International Airport",
    "country": "Bosnia and Herzegovina",
    "city": "Mostar",
    "lat": 43.2825,
    "lon": 17.8461,
    "kind": "hub"
  },
  {
    "code": "LQSA",
    "name": "Sarajevo International Airport",
    "country": "Bosnia and Herzegovina",
    "city": "Sarajevo",
    "lat": 43.8246,
    "lon": 18.3315,
    "kind": "hub"
  },
  {
    "code": "FBPM",
    "name": "Phillip Gaonwe Matante International Airport",
    "country": "Botswana",
    "city": "Francistown",
    "lat": -21.1592,
    "lon": 27.4688,
    "kind": "hub"
  },
  {
    "code": "FBSK",
    "name": "Sir Seretse Khama International Airport",
    "country": "Botswana",
    "city": "Gaborone",
    "lat": -24.5552,
    "lon": 25.9182,
    "kind": "hub"
  },
  {
    "code": "FBKE",
    "name": "Kasane International Airport",
    "country": "Botswana",
    "city": "Kasane",
    "lat": -17.8316,
    "lon": 25.1662,
    "kind": "hub"
  },
  {
    "code": "FBMN",
    "name": "Maun International Airport",
    "country": "Botswana",
    "city": "Maun",
    "lat": -19.9705,
    "lon": 23.4314,
    "kind": "hub"
  },
  {
    "code": "SBBE",
    "name": "Val de Cans/Júlio Cezar Ribeiro International Airport",
    "country": "Brazil",
    "city": "Belém",
    "lat": -1.3793,
    "lon": -48.4762,
    "kind": "hub"
  },
  {
    "code": "SBCF",
    "name": "Tancredo Neves International Airport",
    "country": "Brazil",
    "city": "Belo Horizonte",
    "lat": -19.6357,
    "lon": -43.9669,
    "kind": "hub"
  },
  {
    "code": "SBBR",
    "name": "Presidente Juscelino Kubitschek International Airport",
    "country": "Brazil",
    "city": "Brasília",
    "lat": -15.8692,
    "lon": -47.9208,
    "kind": "hub"
  },
  {
    "code": "SBKP",
    "name": "Viracopos International Airport",
    "country": "Brazil",
    "city": "Campinas",
    "lat": -23.0074,
    "lon": -47.1345,
    "kind": "hub"
  },
  {
    "code": "SBCT",
    "name": "Curitiba-Afonso Pena International Airport",
    "country": "Brazil",
    "city": "Curitiba",
    "lat": -25.5285,
    "lon": -49.1758,
    "kind": "hub"
  },
  {
    "code": "SBFZ",
    "name": "Pinto Martins International Airport",
    "country": "Brazil",
    "city": "Fortaleza",
    "lat": -3.7758,
    "lon": -38.5322,
    "kind": "hub"
  },
  {
    "code": "SBPA",
    "name": "Porto Alegre-Salgado Filho International Airport",
    "country": "Brazil",
    "city": "Porto Alegre",
    "lat": -29.994,
    "lon": -51.1675,
    "kind": "hub"
  },
  {
    "code": "SBRF",
    "name": "Recife/Guararapes - Gilberto Freyre International Airport",
    "country": "Brazil",
    "city": "Recife",
    "lat": -8.1275,
    "lon": -34.923,
    "kind": "hub"
  },
  {
    "code": "SBGL",
    "name": "Rio Galeão – Tom Jobim International Airport",
    "country": "Brazil",
    "city": "Rio De Janeiro",
    "lat": -22.81,
    "lon": -43.2506,
    "kind": "hub"
  },
  {
    "code": "SBSV",
    "name": "Deputado Luiz Eduardo Magalhães International Airport",
    "country": "Brazil",
    "city": "Salvador",
    "lat": -12.9086,
    "lon": -38.3225,
    "kind": "hub"
  },
  {
    "code": "SBGR",
    "name": "São Paulo/Guarulhos–Governor André Franco Montoro International Airport",
    "country": "Brazil",
    "city": "São Paulo",
    "lat": -23.4313,
    "lon": -46.4699,
    "kind": "hub"
  },
  {
    "code": "TUPJ",
    "name": "Terrance B. Lettsome International Airport",
    "country": "British Virgin Islands",
    "city": "Beef Island",
    "lat": 18.4455,
    "lon": -64.5417,
    "kind": "hub"
  },
  {
    "code": "TUPW",
    "name": "Virgin Gorda Airport",
    "country": "British Virgin Islands",
    "city": "Spanish Town",
    "lat": 18.4466,
    "lon": -64.4279,
    "kind": "primary"
  },
  {
    "code": "WBSB",
    "name": "Brunei International Airport",
    "country": "Brunei",
    "city": "Bandar Seri Begawan",
    "lat": 4.9442,
    "lon": 114.928,
    "kind": "hub"
  },
  {
    "code": "LBBG",
    "name": "Burgas Airport",
    "country": "Bulgaria",
    "city": "Burgas",
    "lat": 42.5699,
    "lon": 27.5152,
    "kind": "hub"
  },
  {
    "code": "LBPD",
    "name": "Plovdiv International Airport",
    "country": "Bulgaria",
    "city": "Plovdiv",
    "lat": 42.0678,
    "lon": 24.8508,
    "kind": "hub"
  },
  {
    "code": "LBSF",
    "name": "Sofia Airport",
    "country": "Bulgaria",
    "city": "Sofia",
    "lat": 42.6964,
    "lon": 23.4177,
    "kind": "hub"
  },
  {
    "code": "LBWN",
    "name": "Varna Airport",
    "country": "Bulgaria",
    "city": "Varna",
    "lat": 43.2321,
    "lon": 27.8251,
    "kind": "hub"
  },
  {
    "code": "DFOO",
    "name": "Bobo Dioulasso Airport",
    "country": "Burkina Faso",
    "city": "Bobo Dioulasso",
    "lat": 11.1601,
    "lon": -4.331,
    "kind": "hub"
  },
  {
    "code": "DFFD",
    "name": "Ouagadougou Thomas Sankara International Airport",
    "country": "Burkina Faso",
    "city": "Ouagadougou",
    "lat": 12.3532,
    "lon": -1.5124,
    "kind": "hub"
  },
  {
    "code": "HBBA",
    "name": "Bujumbura Melchior Ndadaye International Airport",
    "country": "Burundi",
    "city": "Bujumbura",
    "lat": -3.324,
    "lon": 29.3185,
    "kind": "hub"
  },
  {
    "code": "HBBE",
    "name": "Gitega Airport",
    "country": "Burundi",
    "city": "Gitega",
    "lat": -3.4172,
    "lon": 29.9113,
    "kind": "primary"
  },
  {
    "code": "VDTI",
    "name": "Techo International Airport",
    "country": "Cambodia",
    "city": "Phnom Penh",
    "lat": 11.36,
    "lon": 104.9213,
    "kind": "hub"
  },
  {
    "code": "VDSV",
    "name": "Sihanouk International Airport",
    "country": "Cambodia",
    "city": "Preah Sihanouk",
    "lat": 10.5706,
    "lon": 103.6321,
    "kind": "hub"
  },
  {
    "code": "VDSA",
    "name": "Siem Reap-Angkor International Airport",
    "country": "Cambodia",
    "city": "Siem Reap",
    "lat": 13.3697,
    "lon": 104.2238,
    "kind": "hub"
  },
  {
    "code": "VDDS",
    "name": "Dara Sakor International Airport",
    "country": "Cambodia",
    "city": "Ta Noun",
    "lat": 10.9142,
    "lon": 103.2267,
    "kind": "hub"
  },
  {
    "code": "FKKD",
    "name": "Douala International Airport",
    "country": "Cameroon",
    "city": "Douala",
    "lat": 4.0061,
    "lon": 9.7195,
    "kind": "hub"
  },
  {
    "code": "FKKR",
    "name": "Garoua International Airport",
    "country": "Cameroon",
    "city": "Garoua",
    "lat": 9.3348,
    "lon": 13.3721,
    "kind": "hub"
  },
  {
    "code": "FKYS",
    "name": "Yaoundé Nsimalen International Airport",
    "country": "Cameroon",
    "city": "Yaoundé",
    "lat": 3.7226,
    "lon": 11.5533,
    "kind": "hub"
  },
  {
    "code": "CYYC",
    "name": "Calgary International Airport",
    "country": "Canada",
    "city": "Calgary",
    "lat": 51.1188,
    "lon": -114.0099,
    "kind": "hub"
  },
  {
    "code": "CYEG",
    "name": "Edmonton International Airport",
    "country": "Canada",
    "city": "Edmonton",
    "lat": 53.3097,
    "lon": -113.58,
    "kind": "hub"
  },
  {
    "code": "CYHZ",
    "name": "Halifax / Stanfield International Airport",
    "country": "Canada",
    "city": "Halifax",
    "lat": 44.8808,
    "lon": -63.5086,
    "kind": "hub"
  },
  {
    "code": "CYLW",
    "name": "Kelowna International Airport",
    "country": "Canada",
    "city": "Kelowna",
    "lat": 49.9561,
    "lon": -119.378,
    "kind": "hub"
  },
  {
    "code": "CYUL",
    "name": "Montreal / Pierre Elliott Trudeau International Airport",
    "country": "Canada",
    "city": "Montréal",
    "lat": 45.4678,
    "lon": -73.7423,
    "kind": "hub"
  },
  {
    "code": "CYOW",
    "name": "Ottawa Macdonald-Cartier International Airport",
    "country": "Canada",
    "city": "Ottawa",
    "lat": 45.3225,
    "lon": -75.6692,
    "kind": "hub"
  },
  {
    "code": "CYQB",
    "name": "Quebec Jean Lesage International Airport",
    "country": "Canada",
    "city": "Quebec",
    "lat": 46.7911,
    "lon": -71.3933,
    "kind": "hub"
  },
  {
    "code": "CYXE",
    "name": "Saskatoon John G. Diefenbaker International Airport",
    "country": "Canada",
    "city": "Saskatoon",
    "lat": 52.1707,
    "lon": -106.7008,
    "kind": "hub"
  },
  {
    "code": "CYYT",
    "name": "St. John's International Airport",
    "country": "Canada",
    "city": "St. John's",
    "lat": 47.6186,
    "lon": -52.7519,
    "kind": "hub"
  },
  {
    "code": "CYYZ",
    "name": "Toronto Pearson International Airport",
    "country": "Canada",
    "city": "Toronto",
    "lat": 43.6759,
    "lon": -79.6294,
    "kind": "hub"
  },
  {
    "code": "CYVR",
    "name": "Vancouver International Airport",
    "country": "Canada",
    "city": "Vancouver",
    "lat": 49.1939,
    "lon": -123.184,
    "kind": "hub"
  },
  {
    "code": "CYWG",
    "name": "Winnipeg / James Armstrong Richardson International Airport",
    "country": "Canada",
    "city": "Winnipeg",
    "lat": 49.91,
    "lon": -97.2399,
    "kind": "hub"
  },
  {
    "code": "GVAC",
    "name": "Amílcar Cabral International Airport",
    "country": "Cape Verde",
    "city": "Espargos",
    "lat": 16.7414,
    "lon": -22.9494,
    "kind": "hub"
  },
  {
    "code": "GVNP",
    "name": "Nelson Mandela International Airport",
    "country": "Cape Verde",
    "city": "Praia",
    "lat": 14.9411,
    "lon": -23.4847,
    "kind": "hub"
  },
  {
    "code": "GVBA",
    "name": "Aristides Pereira International Airport",
    "country": "Cape Verde",
    "city": "Rabil",
    "lat": 16.1365,
    "lon": -22.8889,
    "kind": "hub"
  },
  {
    "code": "GVSV",
    "name": "Cesaria Evora International Airport",
    "country": "Cape Verde",
    "city": "São Pedro",
    "lat": 16.8334,
    "lon": -25.0553,
    "kind": "hub"
  },
  {
    "code": "TNCB",
    "name": "Flamingo International Airport",
    "country": "Caribbean Netherlands",
    "city": "Kralendijk",
    "lat": 12.131,
    "lon": -68.2685,
    "kind": "hub"
  },
  {
    "code": "TNCS",
    "name": "Juancho E. Yrausquin Airport",
    "country": "Caribbean Netherlands",
    "city": "Zion's Hill",
    "lat": 17.6453,
    "lon": -63.2205,
    "kind": "primary"
  },
  {
    "code": "MWCR",
    "name": "Owen Roberts International Airport",
    "country": "Cayman Islands",
    "city": "George Town",
    "lat": 19.2928,
    "lon": -81.3577,
    "kind": "hub"
  },
  {
    "code": "MWCB",
    "name": "Charles Kirkconnell International Airport",
    "country": "Cayman Islands",
    "city": "West End",
    "lat": 19.687,
    "lon": -79.8828,
    "kind": "primary"
  },
  {
    "code": "FEFF",
    "name": "Bangui M'Poko International Airport",
    "country": "Central African Republic",
    "city": "Bangui",
    "lat": 4.3985,
    "lon": 18.5188,
    "kind": "hub"
  },
  {
    "code": "FTTC",
    "name": "Abeche Airport",
    "country": "Chad",
    "city": "Abeche",
    "lat": 13.847,
    "lon": 20.8443,
    "kind": "primary"
  },
  {
    "code": "FTTJ",
    "name": "N'Djamena International Airport",
    "country": "Chad",
    "city": "N'Djamena",
    "lat": 12.1337,
    "lon": 15.034,
    "kind": "hub"
  },
  {
    "code": "SCFA",
    "name": "Andrés Sabella Gálvez International Airport",
    "country": "Chile",
    "city": "Antofagasta",
    "lat": -23.4453,
    "lon": -70.4452,
    "kind": "hub"
  },
  {
    "code": "SCIE",
    "name": "Carriel Sur International Airport",
    "country": "Chile",
    "city": "Concepcion",
    "lat": -36.7724,
    "lon": -73.0628,
    "kind": "hub"
  },
  {
    "code": "SCDA",
    "name": "Diego Aracena International Airport",
    "country": "Chile",
    "city": "Iquique",
    "lat": -20.5363,
    "lon": -70.1814,
    "kind": "hub"
  },
  {
    "code": "SCTE",
    "name": "El Tepual International Airport",
    "country": "Chile",
    "city": "Puerto Montt",
    "lat": -41.4431,
    "lon": -73.0941,
    "kind": "hub"
  },
  {
    "code": "SCCI",
    "name": "President Carlos Ibáñez International Airport",
    "country": "Chile",
    "city": "Punta Arenas",
    "lat": -53.0026,
    "lon": -70.8546,
    "kind": "hub"
  },
  {
    "code": "SCEL",
    "name": "Comodoro Arturo Merino Benítez International Airport",
    "country": "Chile",
    "city": "Santiago",
    "lat": -33.393,
    "lon": -70.7858,
    "kind": "hub"
  },
  {
    "code": "ZBAA",
    "name": "Beijing Capital International Airport",
    "country": "China",
    "city": "Beijing",
    "lat": 40.0774,
    "lon": 116.5967,
    "kind": "hub"
  },
  {
    "code": "ZGHA",
    "name": "Changsha Huanghua International Airport",
    "country": "China",
    "city": "Changsha",
    "lat": 28.1892,
    "lon": 113.22,
    "kind": "hub"
  },
  {
    "code": "ZUUU",
    "name": "Chengdu Shuangliu International Airport",
    "country": "China",
    "city": "Chengdu",
    "lat": 30.5583,
    "lon": 103.946,
    "kind": "hub"
  },
  {
    "code": "ZUCK",
    "name": "Chongqing Jiangbei International Airport",
    "country": "China",
    "city": "Chongqing",
    "lat": 29.7123,
    "lon": 106.6519,
    "kind": "hub"
  },
  {
    "code": "ZGGG",
    "name": "Guangzhou Baiyun International Airport",
    "country": "China",
    "city": "Guangzhou",
    "lat": 23.3924,
    "lon": 113.299,
    "kind": "hub"
  },
  {
    "code": "ZSHC",
    "name": "Hangzhou Xiaoshan International Airport",
    "country": "China",
    "city": "Hangzhou",
    "lat": 30.2361,
    "lon": 120.4289,
    "kind": "hub"
  },
  {
    "code": "ZPPP",
    "name": "Kunming Changshui International Airport",
    "country": "China",
    "city": "Kunming",
    "lat": 25.1103,
    "lon": 102.9367,
    "kind": "hub"
  },
  {
    "code": "ZSPD",
    "name": "Shanghai Pudong International Airport",
    "country": "China",
    "city": "Shanghai",
    "lat": 31.1434,
    "lon": 121.805,
    "kind": "hub"
  },
  {
    "code": "ZYTX",
    "name": "Shenyang Taoxian International Airport",
    "country": "China",
    "city": "Shenyang",
    "lat": 41.6398,
    "lon": 123.4837,
    "kind": "hub"
  },
  {
    "code": "ZGSZ",
    "name": "Shenzhen Bao'an International Airport",
    "country": "China",
    "city": "Shenzhen",
    "lat": 22.6395,
    "lon": 113.8033,
    "kind": "hub"
  },
  {
    "code": "ZWWW",
    "name": "Ürümqi Tianshan International Airport",
    "country": "China",
    "city": "Ürümqi",
    "lat": 43.9136,
    "lon": 87.4794,
    "kind": "hub"
  },
  {
    "code": "ZHHH",
    "name": "Wuhan Tianhe International Airport",
    "country": "China",
    "city": "Wuhan",
    "lat": 30.7748,
    "lon": 114.2137,
    "kind": "hub"
  },
  {
    "code": "ZLXY",
    "name": "Xi'an Xianyang International Airport",
    "country": "China",
    "city": "Xi'an",
    "lat": 34.4422,
    "lon": 108.7624,
    "kind": "hub"
  },
  {
    "code": "ZSAM",
    "name": "Xiamen Gaoqi International Airport",
    "country": "China",
    "city": "Xiamen",
    "lat": 24.5439,
    "lon": 118.1275,
    "kind": "hub"
  },
  {
    "code": "YPXM",
    "name": "Christmas Island International Airport",
    "country": "Christmas Island",
    "city": "Flying Fish Cove",
    "lat": -10.4504,
    "lon": 105.6911,
    "kind": "primary"
  },
  {
    "code": "YPCC",
    "name": "Cocos (Keeling) Islands Airport",
    "country": "Cocos (Keeling) Islands",
    "city": "West Island",
    "lat": -12.1922,
    "lon": 96.8341,
    "kind": "hub"
  },
  {
    "code": "SKBQ",
    "name": "Ernesto Cortissoz International Airport",
    "country": "Colombia",
    "city": "Barranquilla",
    "lat": 10.8896,
    "lon": -74.7808,
    "kind": "hub"
  },
  {
    "code": "SKBO",
    "name": "El Dorado International Airport",
    "country": "Colombia",
    "city": "Bogota",
    "lat": 4.7016,
    "lon": -74.1469,
    "kind": "hub"
  },
  {
    "code": "SKCL",
    "name": "Alfonso Bonilla Aragon International Airport",
    "country": "Colombia",
    "city": "Cali",
    "lat": 3.5427,
    "lon": -76.3819,
    "kind": "hub"
  },
  {
    "code": "SKCG",
    "name": "Rafael Nuñez International Airport",
    "country": "Colombia",
    "city": "Cartagena",
    "lat": 10.4424,
    "lon": -75.513,
    "kind": "hub"
  },
  {
    "code": "SKRG",
    "name": "Jose Maria Córdova International Airport",
    "country": "Colombia",
    "city": "Medellín",
    "lat": 6.1645,
    "lon": -75.4231,
    "kind": "hub"
  },
  {
    "code": "SKSP",
    "name": "Gustavo Rojas Pinilla International Airport",
    "country": "Colombia",
    "city": "San Andrés",
    "lat": 12.5836,
    "lon": -81.7112,
    "kind": "hub"
  },
  {
    "code": "FMCH",
    "name": "Prince Said Ibrahim International Airport",
    "country": "Comoros",
    "city": "Moroni",
    "lat": -11.5337,
    "lon": 43.2719,
    "kind": "hub"
  },
  {
    "code": "FMCV",
    "name": "Ouani Airport",
    "country": "Comoros",
    "city": "Ouani",
    "lat": -12.131,
    "lon": 44.43,
    "kind": "primary"
  },
  {
    "code": "NCRG",
    "name": "Rarotonga International Airport",
    "country": "Cook Islands",
    "city": "Avarua",
    "lat": -21.2027,
    "lon": -159.806,
    "kind": "hub"
  },
  {
    "code": "MRLB",
    "name": "Daniel Oduber Quirós International Airport",
    "country": "Costa Rica",
    "city": "Liberia",
    "lat": 10.5933,
    "lon": -85.5444,
    "kind": "hub"
  },
  {
    "code": "MROC",
    "name": "Juan Santamaría International Airport",
    "country": "Costa Rica",
    "city": "San José",
    "lat": 9.9939,
    "lon": -84.2088,
    "kind": "hub"
  },
  {
    "code": "DIAP",
    "name": "Félix-Houphouët-Boigny International Airport",
    "country": "Côte d'Ivoire",
    "city": "Abidjan",
    "lat": 5.2614,
    "lon": -3.9263,
    "kind": "hub"
  },
  {
    "code": "DIBK",
    "name": "Bouaké Airport",
    "country": "Côte d'Ivoire",
    "city": "Bouaké",
    "lat": 7.7388,
    "lon": -5.0737,
    "kind": "primary"
  },
  {
    "code": "LDDU",
    "name": "Dubrovnik Ruđer Bošković Airport",
    "country": "Croatia",
    "city": "Dubrovnik",
    "lat": 42.5623,
    "lon": 18.2655,
    "kind": "hub"
  },
  {
    "code": "LDPL",
    "name": "Pula Airport",
    "country": "Croatia",
    "city": "Pula",
    "lat": 44.8935,
    "lon": 13.9222,
    "kind": "hub"
  },
  {
    "code": "LDRI",
    "name": "Rijeka Airport",
    "country": "Croatia",
    "city": "Rijeka",
    "lat": 45.2164,
    "lon": 14.5709,
    "kind": "hub"
  },
  {
    "code": "LDSP",
    "name": "Split Saint Jerome Airport",
    "country": "Croatia",
    "city": "Split",
    "lat": 43.5389,
    "lon": 16.298,
    "kind": "hub"
  },
  {
    "code": "LDZA",
    "name": "Zagreb Franjo Tuđman International Airport",
    "country": "Croatia",
    "city": "Velika Gorica",
    "lat": 45.7429,
    "lon": 16.0688,
    "kind": "hub"
  },
  {
    "code": "LDZD",
    "name": "Zadar Airport",
    "country": "Croatia",
    "city": "Zadar",
    "lat": 44.097,
    "lon": 15.3536,
    "kind": "hub"
  },
  {
    "code": "MUCM",
    "name": "Ignacio Agramonte International Airport",
    "country": "Cuba",
    "city": "Camaguey",
    "lat": 21.4199,
    "lon": -77.848,
    "kind": "hub"
  },
  {
    "code": "MUHA",
    "name": "José Martí International Airport",
    "country": "Cuba",
    "city": "Havana",
    "lat": 22.9892,
    "lon": -82.4091,
    "kind": "hub"
  },
  {
    "code": "MUHG",
    "name": "Frank Pais International Airport",
    "country": "Cuba",
    "city": "Holguin",
    "lat": 20.7852,
    "lon": -76.3155,
    "kind": "hub"
  },
  {
    "code": "MUVR",
    "name": "Juan Gualberto Gomez International Airport",
    "country": "Cuba",
    "city": "Matanzas",
    "lat": 23.0344,
    "lon": -81.4353,
    "kind": "hub"
  },
  {
    "code": "MUSC",
    "name": "Abel Santamaria International Airport",
    "country": "Cuba",
    "city": "Santa Clara",
    "lat": 22.4922,
    "lon": -79.9431,
    "kind": "hub"
  },
  {
    "code": "MUCU",
    "name": "Antonio Maceo International Airport",
    "country": "Cuba",
    "city": "Santiago",
    "lat": 19.9747,
    "lon": -75.8355,
    "kind": "hub"
  },
  {
    "code": "TNCC",
    "name": "Hato International Airport",
    "country": "Curaçao",
    "city": "Willemstad",
    "lat": 12.1889,
    "lon": -68.9598,
    "kind": "hub"
  },
  {
    "code": "LCLK",
    "name": "Larnaca International Airport",
    "country": "Cyprus",
    "city": "Larnaca",
    "lat": 34.8751,
    "lon": 33.6249,
    "kind": "hub"
  },
  {
    "code": "LCPH",
    "name": "Paphos International Airport",
    "country": "Cyprus",
    "city": "Paphos",
    "lat": 34.718,
    "lon": 32.4857,
    "kind": "hub"
  },
  {
    "code": "LCEN",
    "name": "Ercan International Airport",
    "country": "Cyprus",
    "city": "Tymbou",
    "lat": 35.1531,
    "lon": 33.5074,
    "kind": "hub"
  },
  {
    "code": "LKKV",
    "name": "Karlovy Vary Airport",
    "country": "Czech Republic",
    "city": "Karlovy Vary",
    "lat": 50.203,
    "lon": 12.915,
    "kind": "hub"
  },
  {
    "code": "LKMT",
    "name": "Leoš Janáček Airport Ostrava",
    "country": "Czech Republic",
    "city": "Mošnov",
    "lat": 49.6963,
    "lon": 18.1111,
    "kind": "hub"
  },
  {
    "code": "LKPD",
    "name": "Pardubice Airport",
    "country": "Czech Republic",
    "city": "Pardubice",
    "lat": 50.0151,
    "lon": 15.7398,
    "kind": "hub"
  },
  {
    "code": "LKPR",
    "name": "Václav Havel Airport Prague",
    "country": "Czech Republic",
    "city": "Prague",
    "lat": 50.1009,
    "lon": 14.2599,
    "kind": "hub"
  },
  {
    "code": "FZNA",
    "name": "Goma International Airport",
    "country": "Democratic Republic of the Congo",
    "city": "Goma",
    "lat": -1.6668,
    "lon": 29.238,
    "kind": "hub"
  },
  {
    "code": "FZAA",
    "name": "Ndjili International Airport",
    "country": "Democratic Republic of the Congo",
    "city": "Kinshasa",
    "lat": -4.3857,
    "lon": 15.4446,
    "kind": "hub"
  },
  {
    "code": "FZIC",
    "name": "Bangoka International Airport",
    "country": "Democratic Republic of the Congo",
    "city": "Kisangani",
    "lat": 0.4816,
    "lon": 25.338,
    "kind": "hub"
  },
  {
    "code": "FZQA",
    "name": "Lubumbashi International Airport",
    "country": "Democratic Republic of the Congo",
    "city": "Lubumbashi",
    "lat": -11.5915,
    "lon": 27.5308,
    "kind": "hub"
  },
  {
    "code": "EKYT",
    "name": "Aalborg Airport",
    "country": "Denmark",
    "city": "Aalborg",
    "lat": 57.0948,
    "lon": 9.8499,
    "kind": "hub"
  },
  {
    "code": "EKAH",
    "name": "Aarhus Airport",
    "country": "Denmark",
    "city": "Aarhus",
    "lat": 56.3033,
    "lon": 10.6183,
    "kind": "hub"
  },
  {
    "code": "EKBI",
    "name": "Billund Airport",
    "country": "Denmark",
    "city": "Billund",
    "lat": 55.7403,
    "lon": 9.157,
    "kind": "hub"
  },
  {
    "code": "EKCH",
    "name": "Copenhagen Kastrup Airport",
    "country": "Denmark",
    "city": "Copenhagen",
    "lat": 55.6179,
    "lon": 12.656,
    "kind": "hub"
  },
  {
    "code": "HDAM",
    "name": "Djibouti-Ambouli Airport",
    "country": "Djibouti",
    "city": "Djibouti City",
    "lat": 11.5473,
    "lon": 43.1595,
    "kind": "hub"
  },
  {
    "code": "TDCF",
    "name": "Canefield Airport",
    "country": "Dominica",
    "city": "Canefield",
    "lat": 15.3367,
    "lon": -61.3921,
    "kind": "primary"
  },
  {
    "code": "TDPD",
    "name": "Douglas-Charles Airport",
    "country": "Dominica",
    "city": "Marigot",
    "lat": 15.5467,
    "lon": -61.3011,
    "kind": "primary"
  },
  {
    "code": "MDLR",
    "name": "Casa De Campo International Airport",
    "country": "Dominican Republic",
    "city": "La Romana",
    "lat": 18.4522,
    "lon": -68.9111,
    "kind": "hub"
  },
  {
    "code": "MDPC",
    "name": "Punta Cana International Airport",
    "country": "Dominican Republic",
    "city": "Punta Cana",
    "lat": 18.5671,
    "lon": -68.3646,
    "kind": "hub"
  },
  {
    "code": "MDST",
    "name": "Cibao International Airport",
    "country": "Dominican Republic",
    "city": "Santiago",
    "lat": 19.4041,
    "lon": -70.6044,
    "kind": "hub"
  },
  {
    "code": "MDSD",
    "name": "Las Américas International Airport",
    "country": "Dominican Republic",
    "city": "Santo Domingo",
    "lat": 18.4297,
    "lon": -69.6689,
    "kind": "hub"
  },
  {
    "code": "SEGU",
    "name": "José Joaquín de Olmedo International Airport",
    "country": "Ecuador",
    "city": "Guayaquil",
    "lat": -2.1574,
    "lon": -79.8836,
    "kind": "hub"
  },
  {
    "code": "SEQM",
    "name": "Mariscal Sucre International Airport",
    "country": "Ecuador",
    "city": "Quito",
    "lat": -0.1254,
    "lon": -78.3543,
    "kind": "hub"
  },
  {
    "code": "SESA",
    "name": "General Ulpiano Paez International Airport",
    "country": "Ecuador",
    "city": "Salinas/La Libertad",
    "lat": -2.2101,
    "lon": -80.9851,
    "kind": "hub"
  },
  {
    "code": "SETN",
    "name": "Carlos Concha Torres International Airport",
    "country": "Ecuador",
    "city": "Tachina",
    "lat": 0.9785,
    "lon": -79.6266,
    "kind": "hub"
  },
  {
    "code": "HEAX",
    "name": "Alexandria International Airport",
    "country": "Egypt",
    "city": "Alexandria",
    "lat": 30.9325,
    "lon": 29.6964,
    "kind": "hub"
  },
  {
    "code": "HECA",
    "name": "Cairo International Airport",
    "country": "Egypt",
    "city": "Cairo",
    "lat": 30.1115,
    "lon": 31.3967,
    "kind": "hub"
  },
  {
    "code": "HEGN",
    "name": "Hurghada International Airport",
    "country": "Egypt",
    "city": "Hurghada",
    "lat": 27.1768,
    "lon": 33.7967,
    "kind": "hub"
  },
  {
    "code": "HELX",
    "name": "Luxor International Airport",
    "country": "Egypt",
    "city": "Luxor",
    "lat": 25.671,
    "lon": 32.7064,
    "kind": "hub"
  },
  {
    "code": "HESH",
    "name": "Sharm El Sheikh International Airport",
    "country": "Egypt",
    "city": "Sharm El Sheikh",
    "lat": 27.9773,
    "lon": 34.3947,
    "kind": "hub"
  },
  {
    "code": "HESG",
    "name": "Suhaj International Airport",
    "country": "Egypt",
    "city": "Suhaj",
    "lat": 26.3425,
    "lon": 31.743,
    "kind": "hub"
  },
  {
    "code": "MSLP",
    "name": "El Salvador International Airport Saint Óscar Arnulfo Romero y Galdámez",
    "country": "El Salvador",
    "city": "San Salvador",
    "lat": 13.4445,
    "lon": -89.0558,
    "kind": "hub"
  },
  {
    "code": "FGBT",
    "name": "Bata International Airport",
    "country": "Equatorial Guinea",
    "city": "Bata",
    "lat": 1.9055,
    "lon": 9.8057,
    "kind": "hub"
  },
  {
    "code": "FGCO",
    "name": "Corisco International Airport",
    "country": "Equatorial Guinea",
    "city": "Corisco Island",
    "lat": 0.9109,
    "lon": 9.3303,
    "kind": "hub"
  },
  {
    "code": "FGSL",
    "name": "Malabo International Airport",
    "country": "Equatorial Guinea",
    "city": "Malabo",
    "lat": 3.7553,
    "lon": 8.7087,
    "kind": "hub"
  },
  {
    "code": "HHAS",
    "name": "Asmara International Airport",
    "country": "Eritrea",
    "city": "Asmara",
    "lat": 15.2919,
    "lon": 38.9107,
    "kind": "primary"
  },
  {
    "code": "EETN",
    "name": "Lennart Meri Tallinn Airport",
    "country": "Estonia",
    "city": "Tallinn",
    "lat": 59.4133,
    "lon": 24.8326,
    "kind": "hub"
  },
  {
    "code": "EETU",
    "name": "Tartu Airport",
    "country": "Estonia",
    "city": "Tartu",
    "lat": 58.3074,
    "lon": 26.6865,
    "kind": "primary"
  },
  {
    "code": "FDSK",
    "name": "King Mswati III International Airport",
    "country": "Eswatini",
    "city": "Mpaka",
    "lat": -26.3586,
    "lon": 31.7169,
    "kind": "hub"
  },
  {
    "code": "HAAB",
    "name": "Addis Ababa Bole International Airport",
    "country": "Ethiopia",
    "city": "Addis Ababa",
    "lat": 8.9779,
    "lon": 38.7993,
    "kind": "hub"
  },
  {
    "code": "HADR",
    "name": "Aba Tenna Dejazmach Yilma International Airport",
    "country": "Ethiopia",
    "city": "Dire Dawa",
    "lat": 9.6236,
    "lon": 41.855,
    "kind": "hub"
  },
  {
    "code": "HALA",
    "name": "Hawassa International Airport",
    "country": "Ethiopia",
    "city": "Hawassa",
    "lat": 7.1006,
    "lon": 38.3965,
    "kind": "hub"
  },
  {
    "code": "HAJJ",
    "name": "Gerad Wilwal International Airport",
    "country": "Ethiopia",
    "city": "Jijiga",
    "lat": 9.3319,
    "lon": 42.9118,
    "kind": "hub"
  },
  {
    "code": "EGYP",
    "name": "Mount Pleasant Airport / RAF Mount Pleasant",
    "country": "Falkland Islands",
    "city": "Mount Pleasant",
    "lat": -51.8226,
    "lon": -58.4458,
    "kind": "hub"
  },
  {
    "code": "EKVG",
    "name": "Vágar Airport",
    "country": "Faroe Islands",
    "city": "Vágar",
    "lat": 62.0633,
    "lon": -7.2758,
    "kind": "hub"
  },
  {
    "code": "NFFN",
    "name": "Nadi International Airport",
    "country": "Fiji",
    "city": "Nadi",
    "lat": -17.7618,
    "lon": 177.4378,
    "kind": "hub"
  },
  {
    "code": "NFNA",
    "name": "Nausori International Airport",
    "country": "Fiji",
    "city": "Nausori",
    "lat": -18.0442,
    "lon": 178.5615,
    "kind": "hub"
  },
  {
    "code": "EFHK",
    "name": "Helsinki Vantaa Airport",
    "country": "Finland",
    "city": "Helsinki",
    "lat": 60.3184,
    "lon": 24.9633,
    "kind": "hub"
  },
  {
    "code": "EFMA",
    "name": "Mariehamn Airport",
    "country": "Finland",
    "city": "Mariehamn",
    "lat": 60.1222,
    "lon": 19.8982,
    "kind": "hub"
  },
  {
    "code": "EFOU",
    "name": "Oulu Airport",
    "country": "Finland",
    "city": "Oulu / Oulunsalo",
    "lat": 64.9301,
    "lon": 25.3546,
    "kind": "hub"
  },
  {
    "code": "EFTP",
    "name": "Tampere-Pirkkala Airport",
    "country": "Finland",
    "city": "Tampere / Pirkkala",
    "lat": 61.4141,
    "lon": 23.6044,
    "kind": "hub"
  },
  {
    "code": "EFTU",
    "name": "Turku Airport",
    "country": "Finland",
    "city": "Turku",
    "lat": 60.5141,
    "lon": 22.2628,
    "kind": "hub"
  },
  {
    "code": "EFVA",
    "name": "Vaasa Airport",
    "country": "Finland",
    "city": "Vaasa",
    "lat": 63.0502,
    "lon": 21.7625,
    "kind": "hub"
  },
  {
    "code": "LFSB",
    "name": "EuroAirport Basel–Mulhouse–Freiburg",
    "country": "France",
    "city": "Bâle / Mulhouse",
    "lat": 47.6007,
    "lon": 7.5211,
    "kind": "hub"
  },
  {
    "code": "LFKB",
    "name": "Bastia-Poretta International airport",
    "country": "France",
    "city": "Bastia",
    "lat": 42.5527,
    "lon": 9.4837,
    "kind": "hub"
  },
  {
    "code": "LFOB",
    "name": "Beauvais-Tillé airport",
    "country": "France",
    "city": "Beauvais",
    "lat": 49.4544,
    "lon": 2.1128,
    "kind": "hub"
  },
  {
    "code": "LFBD",
    "name": "Bordeaux–Mérignac Airport",
    "country": "France",
    "city": "Bordeaux",
    "lat": 44.8287,
    "lon": -0.7154,
    "kind": "hub"
  },
  {
    "code": "LFLL",
    "name": "Lyon Saint-Exupéry Airport",
    "country": "France",
    "city": "Colombier-Saugnieu, Rhône",
    "lat": 45.726,
    "lon": 5.0901,
    "kind": "hub"
  },
  {
    "code": "LFQQ",
    "name": "Lille Airport",
    "country": "France",
    "city": "Lesquin",
    "lat": 50.5666,
    "lon": 3.1024,
    "kind": "hub"
  },
  {
    "code": "LFML",
    "name": "Marseille Provence Airport",
    "country": "France",
    "city": "Marignane, Bouches-du-Rhône",
    "lat": 43.4381,
    "lon": 5.2125,
    "kind": "hub"
  },
  {
    "code": "LFMN",
    "name": "Nice-Côte d'Azur Airport",
    "country": "France",
    "city": "Nice, Alpes-Maritimes",
    "lat": 43.6584,
    "lon": 7.2159,
    "kind": "hub"
  },
  {
    "code": "LFPG",
    "name": "Charles de Gaulle International Airport",
    "country": "France",
    "city": "Paris",
    "lat": 49.009,
    "lon": 2.5541,
    "kind": "hub"
  },
  {
    "code": "LFST",
    "name": "Strasbourg Airport",
    "country": "France",
    "city": "Strasbourg",
    "lat": 48.5383,
    "lon": 7.6282,
    "kind": "hub"
  },
  {
    "code": "LFBO",
    "name": "Toulouse-Blagnac Airport",
    "country": "France",
    "city": "Toulouse/Blagnac",
    "lat": 43.6291,
    "lon": 1.3638,
    "kind": "hub"
  },
  {
    "code": "SOOA",
    "name": "Maripasoula Airport",
    "country": "French Guiana",
    "city": "Maripasoula",
    "lat": 3.6559,
    "lon": -54.0394,
    "kind": "primary"
  },
  {
    "code": "SOCA",
    "name": "Cayenne – Félix Eboué Airport",
    "country": "French Guiana",
    "city": "Matoury",
    "lat": 4.82,
    "lon": -52.3613,
    "kind": "hub"
  },
  {
    "code": "NTTB",
    "name": "Bora Bora Airport",
    "country": "French Polynesia",
    "city": "Motu Mute",
    "lat": -16.4444,
    "lon": -151.751,
    "kind": "primary"
  },
  {
    "code": "NTAA",
    "name": "Fa'a'ā International Airport",
    "country": "French Polynesia",
    "city": "Papeete",
    "lat": -17.5535,
    "lon": -149.6069,
    "kind": "hub"
  },
  {
    "code": "FOOL",
    "name": "Libreville Leon M'ba International Airport",
    "country": "Gabon",
    "city": "Libreville",
    "lat": 0.459,
    "lon": 9.4121,
    "kind": "hub"
  },
  {
    "code": "FOOG",
    "name": "Port Gentil International Airport",
    "country": "Gabon",
    "city": "Port Gentil",
    "lat": -0.7117,
    "lon": 8.7544,
    "kind": "hub"
  },
  {
    "code": "GBYD",
    "name": "Banjul International Airport",
    "country": "Gambia",
    "city": "Banjul",
    "lat": 13.338,
    "lon": -16.6522,
    "kind": "hub"
  },
  {
    "code": "UGSB",
    "name": "Alexander Kartveli Batumi International Airport",
    "country": "Georgia",
    "city": "Batumi",
    "lat": 41.6094,
    "lon": 41.6003,
    "kind": "hub"
  },
  {
    "code": "UGKO",
    "name": "David the Builder Kutaisi International Airport",
    "country": "Georgia",
    "city": "Kopitnari",
    "lat": 42.1775,
    "lon": 42.4853,
    "kind": "hub"
  },
  {
    "code": "UGTB",
    "name": "Tbilisi International Airport",
    "country": "Georgia",
    "city": "Tbilisi",
    "lat": 41.6692,
    "lon": 44.9547,
    "kind": "hub"
  },
  {
    "code": "EDDB",
    "name": "Berlin Brandenburg Airport",
    "country": "Germany",
    "city": "Berlin",
    "lat": 52.3617,
    "lon": 13.5023,
    "kind": "hub"
  },
  {
    "code": "EDDW",
    "name": "Bremen Airport",
    "country": "Germany",
    "city": "Bremen",
    "lat": 53.0468,
    "lon": 8.7893,
    "kind": "hub"
  },
  {
    "code": "EDDL",
    "name": "Düsseldorf Airport",
    "country": "Germany",
    "city": "Düsseldorf",
    "lat": 51.2895,
    "lon": 6.7668,
    "kind": "hub"
  },
  {
    "code": "EDDF",
    "name": "Frankfurt Main Airport",
    "country": "Germany",
    "city": "Frankfurt",
    "lat": 50.0267,
    "lon": 8.5584,
    "kind": "hub"
  },
  {
    "code": "EDDH",
    "name": "Hamburg Helmut Schmidt Airport",
    "country": "Germany",
    "city": "Hamburg",
    "lat": 53.6304,
    "lon": 9.9882,
    "kind": "hub"
  },
  {
    "code": "EDDV",
    "name": "Hannover Airport",
    "country": "Germany",
    "city": "Hannover",
    "lat": 52.4611,
    "lon": 9.6851,
    "kind": "hub"
  },
  {
    "code": "EDDK",
    "name": "Cologne Bonn Airport",
    "country": "Germany",
    "city": "Köln",
    "lat": 50.8659,
    "lon": 7.1427,
    "kind": "hub"
  },
  {
    "code": "EDDM",
    "name": "Munich Airport",
    "country": "Germany",
    "city": "Munich",
    "lat": 48.3538,
    "lon": 11.7861,
    "kind": "hub"
  },
  {
    "code": "EDDN",
    "name": "Nuremberg Airport",
    "country": "Germany",
    "city": "Nuremberg",
    "lat": 49.4987,
    "lon": 11.0781,
    "kind": "hub"
  },
  {
    "code": "EDDP",
    "name": "Leipzig/Halle Airport",
    "country": "Germany",
    "city": "Schkeuditz",
    "lat": 51.4207,
    "lon": 12.2327,
    "kind": "hub"
  },
  {
    "code": "EDDS",
    "name": "Stuttgart Airport",
    "country": "Germany",
    "city": "Stuttgart",
    "lat": 48.6899,
    "lon": 9.222,
    "kind": "hub"
  },
  {
    "code": "EDLV",
    "name": "Weeze (Niederrhein) Airport",
    "country": "Germany",
    "city": "Weeze",
    "lat": 51.6014,
    "lon": 6.1412,
    "kind": "hub"
  },
  {
    "code": "DGAA",
    "name": "Kotoka International Airport",
    "country": "Ghana",
    "city": "Accra",
    "lat": 5.6052,
    "lon": -0.1668,
    "kind": "hub"
  },
  {
    "code": "DGSI",
    "name": "Prempeh I International Airport",
    "country": "Ghana",
    "city": "Kumasi",
    "lat": 6.7146,
    "lon": -1.5908,
    "kind": "hub"
  },
  {
    "code": "DGLE",
    "name": "Yakubu Tali International Airport",
    "country": "Ghana",
    "city": "Tamale",
    "lat": 9.5539,
    "lon": -0.8661,
    "kind": "hub"
  },
  {
    "code": "LXGB",
    "name": "Gibraltar Airport",
    "country": "Gibraltar",
    "city": "Gibraltar",
    "lat": 36.1517,
    "lon": -5.3498,
    "kind": "hub"
  },
  {
    "code": "LGIR",
    "name": "Heraklion International Nikos Kazantzakis Airport",
    "country": "Greece",
    "city": "Heraklion",
    "lat": 35.3397,
    "lon": 25.1803,
    "kind": "hub"
  },
  {
    "code": "LGKR",
    "name": "Corfu Ioannis Kapodistrias International Airport",
    "country": "Greece",
    "city": "Kerkyra",
    "lat": 39.6015,
    "lon": 19.9122,
    "kind": "hub"
  },
  {
    "code": "LGKO",
    "name": "Kos International Airport \"Ippokratis\"",
    "country": "Greece",
    "city": "Kos Island",
    "lat": 36.7945,
    "lon": 27.0912,
    "kind": "hub"
  },
  {
    "code": "LGRP",
    "name": "Rhodes International Airport \"Diagoras\"",
    "country": "Greece",
    "city": "Rhodes",
    "lat": 36.4054,
    "lon": 28.0862,
    "kind": "hub"
  },
  {
    "code": "LGAV",
    "name": "Athens Eleftherios Venizelos International Airport",
    "country": "Greece",
    "city": "Spata-Artemida",
    "lat": 37.9364,
    "lon": 23.9445,
    "kind": "hub"
  },
  {
    "code": "LGTS",
    "name": "Thessaloniki Macedonia International Airport",
    "country": "Greece",
    "city": "Thessaloniki",
    "lat": 40.5193,
    "lon": 22.97,
    "kind": "hub"
  },
  {
    "code": "BGSF",
    "name": "Kangerlussuaq International Airport",
    "country": "Greenland",
    "city": "Kangerlussuaq",
    "lat": 67.0105,
    "lon": -50.7153,
    "kind": "primary"
  },
  {
    "code": "BGGH",
    "name": "Nuuk International Airport",
    "country": "Greenland",
    "city": "Nuuk",
    "lat": 64.1911,
    "lon": -51.6791,
    "kind": "hub"
  },
  {
    "code": "TGPY",
    "name": "Maurice Bishop International Airport",
    "country": "Grenada",
    "city": "Saint George's",
    "lat": 12.004,
    "lon": -61.7853,
    "kind": "hub"
  },
  {
    "code": "TFFM",
    "name": "Marie-Galante Airport",
    "country": "Guadeloupe",
    "city": "Grand-Bourg",
    "lat": 15.8689,
    "lon": -61.2701,
    "kind": "primary"
  },
  {
    "code": "TFFR",
    "name": "Maryse Condé International Airport",
    "country": "Guadeloupe",
    "city": "Pointe-à-Pitre",
    "lat": 16.2654,
    "lon": -61.5327,
    "kind": "hub"
  },
  {
    "code": "PGUM",
    "name": "Antonio B. Won Pat International Airport",
    "country": "Guam",
    "city": "Hagåtña",
    "lat": 13.485,
    "lon": 144.7973,
    "kind": "hub"
  },
  {
    "code": "MGGT",
    "name": "La Aurora International Airport",
    "country": "Guatemala",
    "city": "Guatemala City",
    "lat": 14.5829,
    "lon": -90.5275,
    "kind": "hub"
  },
  {
    "code": "MGMM",
    "name": "Mundo Maya International Airport",
    "country": "Guatemala",
    "city": "San Benito",
    "lat": 16.9137,
    "lon": -89.8661,
    "kind": "primary"
  },
  {
    "code": "EGJA",
    "name": "Alderney Airport",
    "country": "Guernsey",
    "city": "Saint Anne",
    "lat": 49.7061,
    "lon": -2.2147,
    "kind": "primary"
  },
  {
    "code": "EGJB",
    "name": "Guernsey Airport",
    "country": "Guernsey",
    "city": "Saint Peter Port",
    "lat": 49.435,
    "lon": -2.602,
    "kind": "primary"
  },
  {
    "code": "GUCY",
    "name": "Ahmed Sékou Touré International Airport",
    "country": "Guinea",
    "city": "Conakry",
    "lat": 9.5769,
    "lon": -13.612,
    "kind": "hub"
  },
  {
    "code": "GGOV",
    "name": "Osvaldo Vieira International Airport",
    "country": "Guinea-Bissau",
    "city": "Bissau",
    "lat": 11.8943,
    "lon": -15.6536,
    "kind": "hub"
  },
  {
    "code": "SYCJ",
    "name": "Cheddi Jagan International Airport",
    "country": "Guyana",
    "city": "Georgetown",
    "lat": 6.4986,
    "lon": -58.2541,
    "kind": "hub"
  },
  {
    "code": "SYEC",
    "name": "Eugene F. Correia International Airport",
    "country": "Guyana",
    "city": "Ogle",
    "lat": 6.8059,
    "lon": -58.1077,
    "kind": "primary"
  },
  {
    "code": "MTCH",
    "name": "Cap Haitien International Airport",
    "country": "Haiti",
    "city": "Cap Haitien",
    "lat": 19.7255,
    "lon": -72.2007,
    "kind": "hub"
  },
  {
    "code": "MTPP",
    "name": "Toussaint Louverture International Airport",
    "country": "Haiti",
    "city": "Port-au-Prince",
    "lat": 18.58,
    "lon": -72.2926,
    "kind": "hub"
  },
  {
    "code": "MHRO",
    "name": "Juan Manuel Gálvez International Airport",
    "country": "Honduras",
    "city": "Coxen Hole",
    "lat": 16.3168,
    "lon": -86.523,
    "kind": "hub"
  },
  {
    "code": "MHPR",
    "name": "Palmerola International Airport",
    "country": "Honduras",
    "city": "Palmerola",
    "lat": 14.3824,
    "lon": -87.6212,
    "kind": "hub"
  },
  {
    "code": "MHLM",
    "name": "Ramón Villeda Morales International Airport",
    "country": "Honduras",
    "city": "San Pedro Sula",
    "lat": 15.4526,
    "lon": -87.9236,
    "kind": "hub"
  },
  {
    "code": "MHTG",
    "name": "Toncontín Airport",
    "country": "Honduras",
    "city": "Tegucigalpa",
    "lat": 14.0609,
    "lon": -87.2172,
    "kind": "primary"
  },
  {
    "code": "VHHH",
    "name": "Hong Kong International Airport",
    "country": "Hong Kong",
    "city": "Hong Kong",
    "lat": 22.3118,
    "lon": 113.9149,
    "kind": "hub"
  },
  {
    "code": "LHBP",
    "name": "Budapest Liszt Ferenc International Airport",
    "country": "Hungary",
    "city": "Budapest",
    "lat": 47.4302,
    "lon": 19.2624,
    "kind": "hub"
  },
  {
    "code": "LHDC",
    "name": "Debrecen International Airport",
    "country": "Hungary",
    "city": "Debrecen",
    "lat": 47.4895,
    "lon": 21.6163,
    "kind": "hub"
  },
  {
    "code": "LHPP",
    "name": "Pécs-Pogány International Airport",
    "country": "Hungary",
    "city": "Pécs",
    "lat": 45.9889,
    "lon": 18.242,
    "kind": "hub"
  },
  {
    "code": "BIAR",
    "name": "Akureyri International Airport",
    "country": "Iceland",
    "city": "Akureyri",
    "lat": 65.6566,
    "lon": -18.072,
    "kind": "hub"
  },
  {
    "code": "BIKF",
    "name": "Keflavik International Airport",
    "country": "Iceland",
    "city": "Reykjavík",
    "lat": 63.985,
    "lon": -22.6056,
    "kind": "hub"
  },
  {
    "code": "VAAH",
    "name": "Sardar Vallabh Patel International Airport",
    "country": "India",
    "city": "Ahmedabad",
    "lat": 23.0772,
    "lon": 72.6347,
    "kind": "hub"
  },
  {
    "code": "VOBL",
    "name": "Kempegowda International Airport Bengaluru",
    "country": "India",
    "city": "Bengaluru",
    "lat": 13.1979,
    "lon": 77.7063,
    "kind": "hub"
  },
  {
    "code": "VOCL",
    "name": "Calicut International Airport",
    "country": "India",
    "city": "Calicut",
    "lat": 11.136,
    "lon": 75.9552,
    "kind": "hub"
  },
  {
    "code": "VOMM",
    "name": "Chennai International Airport",
    "country": "India",
    "city": "Chennai",
    "lat": 12.99,
    "lon": 80.1693,
    "kind": "hub"
  },
  {
    "code": "VIDP",
    "name": "Indira Gandhi International Airport",
    "country": "India",
    "city": "Delhi",
    "lat": 28.5556,
    "lon": 77.0952,
    "kind": "hub"
  },
  {
    "code": "VEGT",
    "name": "Lokpriya Gopinath Bordoloi International Airport",
    "country": "India",
    "city": "Guwahati",
    "lat": 26.1066,
    "lon": 91.5852,
    "kind": "hub"
  },
  {
    "code": "VOHS",
    "name": "Rajiv Gandhi International Airport",
    "country": "India",
    "city": "Hyderabad",
    "lat": 17.2313,
    "lon": 78.4299,
    "kind": "hub"
  },
  {
    "code": "VOCI",
    "name": "Cochin International Airport",
    "country": "India",
    "city": "Kochi",
    "lat": 10.1511,
    "lon": 76.4008,
    "kind": "hub"
  },
  {
    "code": "VECC",
    "name": "Netaji Subhash Chandra Bose International Airport",
    "country": "India",
    "city": "Kolkata",
    "lat": 22.654,
    "lon": 88.4477,
    "kind": "hub"
  },
  {
    "code": "VABB",
    "name": "Chhatrapati Shivaji Maharaj International Airport",
    "country": "India",
    "city": "Mumbai",
    "lat": 19.0887,
    "lon": 72.8679,
    "kind": "hub"
  },
  {
    "code": "VAPO",
    "name": "Pune International Airport",
    "country": "India",
    "city": "Pune",
    "lat": 18.5821,
    "lon": 73.9197,
    "kind": "hub"
  },
  {
    "code": "VOTV",
    "name": "Thiruvananthapuram International Airport",
    "country": "India",
    "city": "Thiruvananthapuram",
    "lat": 8.4819,
    "lon": 76.92,
    "kind": "hub"
  },
  {
    "code": "WAPP",
    "name": "Pattimura International Airport",
    "country": "Indonesia",
    "city": "Ambon",
    "lat": -3.7103,
    "lon": 128.089,
    "kind": "hub"
  },
  {
    "code": "WALL",
    "name": "Sultan Aji Muhammad Sulaiman Sepinggan International Airport",
    "country": "Indonesia",
    "city": "Balikpapan",
    "lat": -1.2683,
    "lon": 116.8945,
    "kind": "hub"
  },
  {
    "code": "WAOO",
    "name": "Syamsudin Noor International Airport",
    "country": "Indonesia",
    "city": "Banjarbaru",
    "lat": -3.4401,
    "lon": 114.7612,
    "kind": "hub"
  },
  {
    "code": "WIDD",
    "name": "Hang Nadim International Airport",
    "country": "Indonesia",
    "city": "Batam",
    "lat": 1.121,
    "lon": 104.119,
    "kind": "hub"
  },
  {
    "code": "WIII",
    "name": "Soekarno-Hatta International Airport",
    "country": "Indonesia",
    "city": "Jakarta",
    "lat": -6.1256,
    "lon": 106.656,
    "kind": "hub"
  },
  {
    "code": "WADD",
    "name": "Denpasar I Gusti Ngurah Rai International Airport",
    "country": "Indonesia",
    "city": "Kuta, Badung",
    "lat": -8.7484,
    "lon": 115.1671,
    "kind": "hub"
  },
  {
    "code": "WAAA",
    "name": "Sultan Hasanuddin International Airport",
    "country": "Indonesia",
    "city": "Makassar",
    "lat": -5.0755,
    "lon": 119.5537,
    "kind": "hub"
  },
  {
    "code": "WAMM",
    "name": "Sam Ratulangi International Airport",
    "country": "Indonesia",
    "city": "Manado",
    "lat": 1.5486,
    "lon": 124.9263,
    "kind": "hub"
  },
  {
    "code": "WADL",
    "name": "Lombok International Airport",
    "country": "Indonesia",
    "city": "Mataram",
    "lat": -8.76,
    "lon": 116.2782,
    "kind": "hub"
  },
  {
    "code": "WAHS",
    "name": "Jenderal Ahmad Yani Airport",
    "country": "Indonesia",
    "city": "Semarang",
    "lat": -6.9707,
    "lon": 110.3732,
    "kind": "hub"
  },
  {
    "code": "WAJJ",
    "name": "Dortheys Hiyo Eluay International Airport",
    "country": "Indonesia",
    "city": "Sentani",
    "lat": -2.5796,
    "lon": 140.5199,
    "kind": "hub"
  },
  {
    "code": "WARR",
    "name": "Juanda International Airport",
    "country": "Indonesia",
    "city": "Surabaya",
    "lat": -7.3798,
    "lon": 112.787,
    "kind": "hub"
  },
  {
    "code": "OIAW",
    "name": "Qasem Soleimani International Airport",
    "country": "Iran",
    "city": "Ahvaz",
    "lat": 31.3364,
    "lon": 48.7638,
    "kind": "hub"
  },
  {
    "code": "OIFM",
    "name": "Isfahan Shahid Beheshti International Airport",
    "country": "Iran",
    "city": "Isfahan",
    "lat": 32.7551,
    "lon": 51.8839,
    "kind": "hub"
  },
  {
    "code": "OIMM",
    "name": "Mashhad International Airport",
    "country": "Iran",
    "city": "Mashhad",
    "lat": 36.2348,
    "lon": 59.643,
    "kind": "hub"
  },
  {
    "code": "OISS",
    "name": "Shiraz Shahid Dastghaib International Airport",
    "country": "Iran",
    "city": "Shiraz",
    "lat": 29.5392,
    "lon": 52.5898,
    "kind": "hub"
  },
  {
    "code": "OIII",
    "name": "Mehrabad International Airport",
    "country": "Iran",
    "city": "Tehran",
    "lat": 35.6892,
    "lon": 51.3144,
    "kind": "hub"
  },
  {
    "code": "ORER",
    "name": "Erbil International Airport",
    "country": "Iraq",
    "city": "Arbil",
    "lat": 36.2361,
    "lon": 43.9466,
    "kind": "hub"
  },
  {
    "code": "ORBI",
    "name": "Baghdad International Airport / New Al Muthana Air Base",
    "country": "Iraq",
    "city": "Baghdad",
    "lat": 33.2625,
    "lon": 44.2346,
    "kind": "hub"
  },
  {
    "code": "ORMM",
    "name": "Basra International Airport",
    "country": "Iraq",
    "city": "Basra",
    "lat": 30.5491,
    "lon": 47.6621,
    "kind": "hub"
  },
  {
    "code": "ORNI",
    "name": "Al Najaf International Airport",
    "country": "Iraq",
    "city": "Najaf",
    "lat": 31.9911,
    "lon": 44.405,
    "kind": "hub"
  },
  {
    "code": "EIKN",
    "name": "Ireland West Airport Knock",
    "country": "Ireland",
    "city": "Charlestown",
    "lat": 53.9104,
    "lon": -8.817,
    "kind": "hub"
  },
  {
    "code": "EICK",
    "name": "Cork International Airport",
    "country": "Ireland",
    "city": "Cork",
    "lat": 51.8413,
    "lon": -8.4911,
    "kind": "hub"
  },
  {
    "code": "EIDW",
    "name": "Dublin Airport",
    "country": "Ireland",
    "city": "Dublin",
    "lat": 53.4287,
    "lon": -6.2621,
    "kind": "hub"
  },
  {
    "code": "EINN",
    "name": "Shannon Airport",
    "country": "Ireland",
    "city": "Shannon",
    "lat": 52.702,
    "lon": -8.9248,
    "kind": "hub"
  },
  {
    "code": "EGNS",
    "name": "Isle of Man Airport",
    "country": "Isle of Man",
    "city": "Castletown",
    "lat": 54.0831,
    "lon": -4.6239,
    "kind": "hub"
  },
  {
    "code": "LLER",
    "name": "Ramon International Airport",
    "country": "Israel",
    "city": "Eilat",
    "lat": 29.727,
    "lon": 35.0141,
    "kind": "hub"
  },
  {
    "code": "LLBG",
    "name": "Ben Gurion International Airport",
    "country": "Israel",
    "city": "Tel Aviv",
    "lat": 32.0114,
    "lon": 34.8867,
    "kind": "hub"
  },
  {
    "code": "LIPE",
    "name": "Bologna Guglielmo Marconi Airport",
    "country": "Italy",
    "city": "Bologna",
    "lat": 44.5354,
    "lon": 11.2887,
    "kind": "hub"
  },
  {
    "code": "LICC",
    "name": "Catania-Fontanarossa Airport",
    "country": "Italy",
    "city": "Catania",
    "lat": 37.4668,
    "lon": 15.0664,
    "kind": "hub"
  },
  {
    "code": "LIMC",
    "name": "Milan Malpensa International Airport",
    "country": "Italy",
    "city": "Ferno",
    "lat": 45.6306,
    "lon": 8.7281,
    "kind": "hub"
  },
  {
    "code": "LIRQ",
    "name": "Florence Airport, Peretola",
    "country": "Italy",
    "city": "Firenze",
    "lat": 43.8086,
    "lon": 11.2028,
    "kind": "hub"
  },
  {
    "code": "LIRN",
    "name": "Naples International Airport",
    "country": "Italy",
    "city": "Napoli",
    "lat": 40.886,
    "lon": 14.2908,
    "kind": "hub"
  },
  {
    "code": "LIEO",
    "name": "Olbia Costa Smeralda Airport",
    "country": "Italy",
    "city": "Olbia",
    "lat": 40.899,
    "lon": 9.5185,
    "kind": "hub"
  },
  {
    "code": "LIME",
    "name": "Il Caravaggio International Airport",
    "country": "Italy",
    "city": "Orio al Serio",
    "lat": 45.6694,
    "lon": 9.7089,
    "kind": "hub"
  },
  {
    "code": "LICJ",
    "name": "Falcone–Borsellino Airport",
    "country": "Italy",
    "city": "Palermo",
    "lat": 38.176,
    "lon": 13.091,
    "kind": "hub"
  },
  {
    "code": "LIRP",
    "name": "Pisa International Airport",
    "country": "Italy",
    "city": "Pisa",
    "lat": 43.6839,
    "lon": 10.3927,
    "kind": "hub"
  },
  {
    "code": "LIRF",
    "name": "Rome–Fiumicino Leonardo da Vinci International Airport",
    "country": "Italy",
    "city": "Rome",
    "lat": 41.8045,
    "lon": 12.252,
    "kind": "hub"
  },
  {
    "code": "LIML",
    "name": "Milano Linate Airport",
    "country": "Italy",
    "city": "Segrate",
    "lat": 45.4451,
    "lon": 9.2767,
    "kind": "hub"
  },
  {
    "code": "LIPZ",
    "name": "Venice Marco Polo Airport",
    "country": "Italy",
    "city": "Venezia",
    "lat": 45.5053,
    "lon": 12.3519,
    "kind": "hub"
  },
  {
    "code": "MKJP",
    "name": "Norman Manley International Airport",
    "country": "Jamaica",
    "city": "Kingston",
    "lat": 17.9357,
    "lon": -76.7875,
    "kind": "hub"
  },
  {
    "code": "MKJS",
    "name": "Sangster International Airport",
    "country": "Jamaica",
    "city": "Montego Bay",
    "lat": 18.5034,
    "lon": -77.9132,
    "kind": "hub"
  },
  {
    "code": "RJFF",
    "name": "Fukuoka Airport",
    "country": "Japan",
    "city": "Fukuoka",
    "lat": 33.5859,
    "lon": 130.451,
    "kind": "hub"
  },
  {
    "code": "RJFK",
    "name": "Kagoshima Airport",
    "country": "Japan",
    "city": "Kagoshima",
    "lat": 31.8034,
    "lon": 130.719,
    "kind": "hub"
  },
  {
    "code": "RJNK",
    "name": "Komatsu Airport / JASDF Komatsu Air Base",
    "country": "Japan",
    "city": "Kanazawa",
    "lat": 36.3934,
    "lon": 136.4069,
    "kind": "hub"
  },
  {
    "code": "RJFU",
    "name": "Nagasaki Airport",
    "country": "Japan",
    "city": "Nagasaki",
    "lat": 32.9169,
    "lon": 129.914,
    "kind": "hub"
  },
  {
    "code": "ROAH",
    "name": "Naha International Airport",
    "country": "Japan",
    "city": "Naha",
    "lat": 26.1924,
    "lon": 127.6398,
    "kind": "hub"
  },
  {
    "code": "RJSS",
    "name": "Sendai Airport",
    "country": "Japan",
    "city": "Natori",
    "lat": 38.1397,
    "lon": 140.917,
    "kind": "hub"
  },
  {
    "code": "RJBB",
    "name": "Kansai International Airport",
    "country": "Japan",
    "city": "Osaka",
    "lat": 34.4273,
    "lon": 135.244,
    "kind": "hub"
  },
  {
    "code": "RJCC",
    "name": "New Chitose Airport",
    "country": "Japan",
    "city": "Sapporo",
    "lat": 42.7748,
    "lon": 141.6904,
    "kind": "hub"
  },
  {
    "code": "RJGG",
    "name": "Chubu Centrair International Airport",
    "country": "Japan",
    "city": "Tokoname",
    "lat": 34.8584,
    "lon": 136.805,
    "kind": "hub"
  },
  {
    "code": "RJAA",
    "name": "Narita International Airport",
    "country": "Japan",
    "city": "Tokyo",
    "lat": 35.7686,
    "lon": 140.3887,
    "kind": "hub"
  },
  {
    "code": "RJTT",
    "name": "Tokyo Haneda International Airport",
    "country": "Japan",
    "city": "Tokyo",
    "lat": 35.5497,
    "lon": 139.787,
    "kind": "hub"
  },
  {
    "code": "EGJJ",
    "name": "Jersey Airport",
    "country": "Jersey",
    "city": "St. Peter",
    "lat": 49.2079,
    "lon": -2.1955,
    "kind": "primary"
  },
  {
    "code": "OJAI",
    "name": "Queen Alia International Airport",
    "country": "Jordan",
    "city": "Amman",
    "lat": 31.7226,
    "lon": 35.9932,
    "kind": "hub"
  },
  {
    "code": "OJAQ",
    "name": "King Hussein International Airport",
    "country": "Jordan",
    "city": "Aqaba",
    "lat": 29.6116,
    "lon": 35.0181,
    "kind": "hub"
  },
  {
    "code": "UATE",
    "name": "Aktau International Airport",
    "country": "Kazakhstan",
    "city": "Aktau",
    "lat": 43.8601,
    "lon": 51.0909,
    "kind": "hub"
  },
  {
    "code": "UAAA",
    "name": "Almaty International Airport",
    "country": "Kazakhstan",
    "city": "Almaty",
    "lat": 43.3543,
    "lon": 77.0428,
    "kind": "hub"
  },
  {
    "code": "UACC",
    "name": "Nursultan Nazarbayev International Airport",
    "country": "Kazakhstan",
    "city": "Astana",
    "lat": 51.027,
    "lon": 71.4671,
    "kind": "hub"
  },
  {
    "code": "UATG",
    "name": "Atyrau International Airport",
    "country": "Kazakhstan",
    "city": "Atyrau",
    "lat": 47.1213,
    "lon": 51.8203,
    "kind": "hub"
  },
  {
    "code": "UAKK",
    "name": "Sary-Arka Airport",
    "country": "Kazakhstan",
    "city": "Karaganda",
    "lat": 49.6708,
    "lon": 73.3344,
    "kind": "hub"
  },
  {
    "code": "UAII",
    "name": "Shymkent International Airport",
    "country": "Kazakhstan",
    "city": "Shymkent",
    "lat": 42.365,
    "lon": 69.4756,
    "kind": "hub"
  },
  {
    "code": "UASK",
    "name": "Oskemen International Airport",
    "country": "Kazakhstan",
    "city": "Ust-Kamenogorsk",
    "lat": 50.035,
    "lon": 82.4961,
    "kind": "hub"
  },
  {
    "code": "HKEL",
    "name": "Eldoret International Airport",
    "country": "Kenya",
    "city": "Eldoret",
    "lat": 0.4045,
    "lon": 35.2389,
    "kind": "hub"
  },
  {
    "code": "HKKI",
    "name": "Kisumu International Airport",
    "country": "Kenya",
    "city": "Kisumu",
    "lat": -0.0861,
    "lon": 34.7289,
    "kind": "hub"
  },
  {
    "code": "HKMO",
    "name": "Moi International Airport",
    "country": "Kenya",
    "city": "Mombasa",
    "lat": -4.0348,
    "lon": 39.5942,
    "kind": "hub"
  },
  {
    "code": "HKJK",
    "name": "Jomo Kenyatta International Airport",
    "country": "Kenya",
    "city": "Nairobi",
    "lat": -1.3189,
    "lon": 36.9282,
    "kind": "hub"
  },
  {
    "code": "PLCH",
    "name": "Cassidy International Airport",
    "country": "Kiribati",
    "city": "Kiritimati",
    "lat": 1.9863,
    "lon": -157.35,
    "kind": "hub"
  },
  {
    "code": "NGTA",
    "name": "Bonriki International Airport",
    "country": "Kiribati",
    "city": "South Tarawa",
    "lat": 1.3816,
    "lon": 173.147,
    "kind": "hub"
  },
  {
    "code": "BKPR",
    "name": "Priština Adem Jashari International Airport",
    "country": "Kosovo",
    "city": "Prishtina",
    "lat": 42.5728,
    "lon": 21.0358,
    "kind": "hub"
  },
  {
    "code": "OKKK",
    "name": "Kuwait International Airport",
    "country": "Kuwait",
    "city": "Kuwait City",
    "lat": 29.2245,
    "lon": 47.9698,
    "kind": "hub"
  },
  {
    "code": "UCFM",
    "name": "Manas International Airport",
    "country": "Kyrgyzstan",
    "city": "Bishkek",
    "lat": 43.0613,
    "lon": 74.4776,
    "kind": "hub"
  },
  {
    "code": "UCFO",
    "name": "Osh International Airport",
    "country": "Kyrgyzstan",
    "city": "Osh",
    "lat": 40.609,
    "lon": 72.7933,
    "kind": "hub"
  },
  {
    "code": "UCFL",
    "name": "Issyk-Kul International Airport",
    "country": "Kyrgyzstan",
    "city": "Tamchy",
    "lat": 42.5856,
    "lon": 76.7012,
    "kind": "hub"
  },
  {
    "code": "VLLB",
    "name": "Luang Phabang International Airport",
    "country": "Laos",
    "city": "Luang Phabang",
    "lat": 19.9043,
    "lon": 102.1672,
    "kind": "hub"
  },
  {
    "code": "VLPS",
    "name": "Pakse International Airport",
    "country": "Laos",
    "city": "Pakse",
    "lat": 15.134,
    "lon": 105.7799,
    "kind": "hub"
  },
  {
    "code": "VLVT",
    "name": "Wattay International Airport",
    "country": "Laos",
    "city": "Vientiane",
    "lat": 17.9851,
    "lon": 102.5667,
    "kind": "hub"
  },
  {
    "code": "EVRA",
    "name": "Riga International Airport",
    "country": "Latvia",
    "city": "Riga",
    "lat": 56.9208,
    "lon": 23.9707,
    "kind": "hub"
  },
  {
    "code": "OLBA",
    "name": "Beirut Rafic Hariri International Airport",
    "country": "Lebanon",
    "city": "Beirut",
    "lat": 33.8198,
    "lon": 35.4874,
    "kind": "hub"
  },
  {
    "code": "FXMM",
    "name": "Moshoeshoe I International Airport",
    "country": "Lesotho",
    "city": "Maseru",
    "lat": -29.4563,
    "lon": 27.5545,
    "kind": "hub"
  },
  {
    "code": "GLRB",
    "name": "Roberts International Airport",
    "country": "Liberia",
    "city": "Monrovia",
    "lat": 6.2338,
    "lon": -10.3623,
    "kind": "hub"
  },
  {
    "code": "HLLQ",
    "name": "Al Abraq International Airport",
    "country": "Libya",
    "city": "Al Albraq",
    "lat": 32.789,
    "lon": 21.9549,
    "kind": "hub"
  },
  {
    "code": "HLLB",
    "name": "Benina International Airport",
    "country": "Libya",
    "city": "Benina",
    "lat": 32.0968,
    "lon": 20.2695,
    "kind": "hub"
  },
  {
    "code": "HLLM",
    "name": "Mitiga International Airport",
    "country": "Libya",
    "city": "Tripoli",
    "lat": 32.8918,
    "lon": 13.2879,
    "kind": "hub"
  },
  {
    "code": "EYKA",
    "name": "Kaunas International Airport",
    "country": "Lithuania",
    "city": "Kaunas",
    "lat": 54.964,
    "lon": 24.0858,
    "kind": "hub"
  },
  {
    "code": "EYPA",
    "name": "Palanga International Airport",
    "country": "Lithuania",
    "city": "Palanga",
    "lat": 55.9732,
    "lon": 21.0939,
    "kind": "hub"
  },
  {
    "code": "EYVI",
    "name": "Vilnius International Airport",
    "country": "Lithuania",
    "city": "Vilnius",
    "lat": 54.6341,
    "lon": 25.2858,
    "kind": "hub"
  },
  {
    "code": "ELLX",
    "name": "Luxembourg-Findel International Airport",
    "country": "Luxembourg",
    "city": "Luxembourg",
    "lat": 49.6269,
    "lon": 6.2121,
    "kind": "hub"
  },
  {
    "code": "VMMC",
    "name": "Macau International Airport",
    "country": "Macau",
    "city": "Nossa Senhora do Carmo",
    "lat": 22.1496,
    "lon": 113.592,
    "kind": "hub"
  },
  {
    "code": "FMMI",
    "name": "Ivato International Airport",
    "country": "Madagascar",
    "city": "Antananarivo",
    "lat": -18.7969,
    "lon": 47.4788,
    "kind": "hub"
  },
  {
    "code": "FMNM",
    "name": "Amborovy Airport",
    "country": "Madagascar",
    "city": "Mahajanga",
    "lat": -15.6668,
    "lon": 46.3512,
    "kind": "hub"
  },
  {
    "code": "FMNN",
    "name": "Nosy Be International Airport",
    "country": "Madagascar",
    "city": "Nosy Be",
    "lat": -13.3121,
    "lon": 48.3148,
    "kind": "hub"
  },
  {
    "code": "FMMT",
    "name": "Toamasina Ambalamanasy Airport",
    "country": "Madagascar",
    "city": "Toamasina",
    "lat": -18.1135,
    "lon": 49.3923,
    "kind": "hub"
  },
  {
    "code": "FWCL",
    "name": "Chileka International Airport",
    "country": "Malawi",
    "city": "Blantyre",
    "lat": -15.6772,
    "lon": 34.9723,
    "kind": "hub"
  },
  {
    "code": "FWKI",
    "name": "Kamuzu International Airport",
    "country": "Malawi",
    "city": "Lumbadzi",
    "lat": -13.7894,
    "lon": 33.781,
    "kind": "hub"
  },
  {
    "code": "WMKJ",
    "name": "Senai International Airport",
    "country": "Malaysia",
    "city": "Johor Bahru",
    "lat": 1.6413,
    "lon": 103.67,
    "kind": "hub"
  },
  {
    "code": "WBKK",
    "name": "Kota Kinabalu International Airport",
    "country": "Malaysia",
    "city": "Kota Kinabalu",
    "lat": 5.9327,
    "lon": 116.0493,
    "kind": "hub"
  },
  {
    "code": "WBGG",
    "name": "Kuching International Airport",
    "country": "Malaysia",
    "city": "Kuching",
    "lat": 1.4874,
    "lon": 110.3529,
    "kind": "hub"
  },
  {
    "code": "WMKP",
    "name": "Penang International Airport",
    "country": "Malaysia",
    "city": "Penang",
    "lat": 5.2963,
    "lon": 100.2762,
    "kind": "hub"
  },
  {
    "code": "WMKK",
    "name": "Kuala Lumpur International Airport",
    "country": "Malaysia",
    "city": "Sepang",
    "lat": 2.7456,
    "lon": 101.71,
    "kind": "hub"
  },
  {
    "code": "WMSA",
    "name": "Sultan Abdul Aziz Shah International Airport",
    "country": "Malaysia",
    "city": "Subang",
    "lat": 3.1306,
    "lon": 101.549,
    "kind": "hub"
  },
  {
    "code": "VRMG",
    "name": "Gan International Airport",
    "country": "Maldives",
    "city": "Gan",
    "lat": -0.693,
    "lon": 73.1526,
    "kind": "hub"
  },
  {
    "code": "VRMH",
    "name": "Hanimaadhoo International Airport",
    "country": "Maldives",
    "city": "Haa Dhaalu Atoll",
    "lat": 6.7432,
    "lon": 73.1671,
    "kind": "hub"
  },
  {
    "code": "VRMM",
    "name": "Velana International Airport",
    "country": "Maldives",
    "city": "Malé",
    "lat": 4.1918,
    "lon": 73.5291,
    "kind": "hub"
  },
  {
    "code": "VRDA",
    "name": "Maafaru International Airport",
    "country": "Maldives",
    "city": "Noonu Atoll",
    "lat": 5.8174,
    "lon": 73.4684,
    "kind": "hub"
  },
  {
    "code": "GABS",
    "name": "Modibo Keita International Airport",
    "country": "Mali",
    "city": "Bamako",
    "lat": 12.5335,
    "lon": -7.9499,
    "kind": "hub"
  },
  {
    "code": "GATB",
    "name": "Tombouktou Airport",
    "country": "Mali",
    "city": "Timbuktu",
    "lat": 16.7305,
    "lon": -3.0076,
    "kind": "hub"
  },
  {
    "code": "LMML",
    "name": "Malta International Airport",
    "country": "Malta",
    "city": "Valletta",
    "lat": 35.8459,
    "lon": 14.4916,
    "kind": "hub"
  },
  {
    "code": "PKWA",
    "name": "Bucholz Army Air Field",
    "country": "Marshall Islands",
    "city": "Kwajalein",
    "lat": 8.7201,
    "lon": 167.732,
    "kind": "primary"
  },
  {
    "code": "PKMJ",
    "name": "Marshall Islands International Airport",
    "country": "Marshall Islands",
    "city": "Majuro Atoll",
    "lat": 7.0651,
    "lon": 171.2717,
    "kind": "hub"
  },
  {
    "code": "TFFF",
    "name": "Martinique Aimé Césaire International Airport",
    "country": "Martinique",
    "city": "Fort-de-France",
    "lat": 14.591,
    "lon": -61.0032,
    "kind": "hub"
  },
  {
    "code": "GQPP",
    "name": "Nouadhibou International Airport",
    "country": "Mauritania",
    "city": "Nouadhibou",
    "lat": 20.9324,
    "lon": -17.0302,
    "kind": "hub"
  },
  {
    "code": "GQNO",
    "name": "Nouakchott–Oumtounsy International Airport",
    "country": "Mauritania",
    "city": "Nouakchott",
    "lat": 18.31,
    "lon": -15.9697,
    "kind": "hub"
  },
  {
    "code": "FIMP",
    "name": "Sir Seewoosagur Ramgoolam International Airport",
    "country": "Mauritius",
    "city": "Plaine Magnien",
    "lat": -20.4302,
    "lon": 57.6836,
    "kind": "hub"
  },
  {
    "code": "FIMR",
    "name": "Sir Charles Gaetan Duval Airport",
    "country": "Mauritius",
    "city": "Port Mathurin",
    "lat": -19.7567,
    "lon": 63.3593,
    "kind": "primary"
  },
  {
    "code": "FMCZ",
    "name": "Dzaoudzi Pamandzi International Airport",
    "country": "Mayotte",
    "city": "Dzaoudzi",
    "lat": -12.8093,
    "lon": 45.2818,
    "kind": "hub"
  },
  {
    "code": "MMUN",
    "name": "Cancún International Airport",
    "country": "Mexico",
    "city": "Cancún",
    "lat": 21.0408,
    "lon": -86.8735,
    "kind": "hub"
  },
  {
    "code": "MMCU",
    "name": "General Roberto Fierro Villalobos International Airport",
    "country": "Mexico",
    "city": "Chihuahua",
    "lat": 28.7027,
    "lon": -105.9638,
    "kind": "hub"
  },
  {
    "code": "MMCZ",
    "name": "Cozumel International Airport",
    "country": "Mexico",
    "city": "Cozumel",
    "lat": 20.5149,
    "lon": -86.9285,
    "kind": "hub"
  },
  {
    "code": "MMCL",
    "name": "Bachigualato Federal International Airport",
    "country": "Mexico",
    "city": "Culiacán",
    "lat": 24.765,
    "lon": -107.4752,
    "kind": "hub"
  },
  {
    "code": "MMGL",
    "name": "Guadalajara International Airport",
    "country": "Mexico",
    "city": "Guadalajara",
    "lat": 20.5233,
    "lon": -103.3101,
    "kind": "hub"
  },
  {
    "code": "MMHO",
    "name": "General Ignacio L. Pesqueira International Airport",
    "country": "Mexico",
    "city": "Hermosillo",
    "lat": 29.0928,
    "lon": -111.053,
    "kind": "hub"
  },
  {
    "code": "MMMX",
    "name": "Mexico City Benito Juárez International Airport",
    "country": "Mexico",
    "city": "Mexico City",
    "lat": 19.4358,
    "lon": -99.0703,
    "kind": "hub"
  },
  {
    "code": "MMMY",
    "name": "Monterrey International Airport",
    "country": "Mexico",
    "city": "Monterrey",
    "lat": 25.7785,
    "lon": -100.107,
    "kind": "hub"
  },
  {
    "code": "MMPR",
    "name": "Puerto Vallarta International Airport",
    "country": "Mexico",
    "city": "Puerto Vallarta",
    "lat": 20.6799,
    "lon": -105.2544,
    "kind": "hub"
  },
  {
    "code": "MMSD",
    "name": "Los Cabos International Airport",
    "country": "Mexico",
    "city": "San José del Cabo",
    "lat": 23.1519,
    "lon": -109.7207,
    "kind": "hub"
  },
  {
    "code": "MMTJ",
    "name": "General Abelardo L. Rodriguez International Airport",
    "country": "Mexico",
    "city": "Tijuana",
    "lat": 32.541,
    "lon": -116.97,
    "kind": "hub"
  },
  {
    "code": "MMVR",
    "name": "General Heriberto Jara International Airport",
    "country": "Mexico",
    "city": "Veracruz",
    "lat": 19.1396,
    "lon": -96.1886,
    "kind": "hub"
  },
  {
    "code": "PTSA",
    "name": "Kosrae International Airport",
    "country": "Micronesia",
    "city": "Okat",
    "lat": 5.357,
    "lon": 162.958,
    "kind": "hub"
  },
  {
    "code": "PTKK",
    "name": "Chuuk International Airport",
    "country": "Micronesia",
    "city": "Weno Island",
    "lat": 7.4619,
    "lon": 151.843,
    "kind": "hub"
  },
  {
    "code": "PTYA",
    "name": "Yap International Airport",
    "country": "Micronesia",
    "city": "Yap Island",
    "lat": 9.4989,
    "lon": 138.083,
    "kind": "hub"
  },
  {
    "code": "LUKK",
    "name": "Chişinău International Airport",
    "country": "Moldova",
    "city": "Chişinău",
    "lat": 46.9277,
    "lon": 28.9317,
    "kind": "hub"
  },
  {
    "code": "ZMCD",
    "name": "Choibalsan Airport",
    "country": "Mongolia",
    "city": "Mongolia",
    "lat": 48.1354,
    "lon": 114.6472,
    "kind": "primary"
  },
  {
    "code": "ZMCK",
    "name": "Ulaanbaatar Chinggis Khaan International Airport",
    "country": "Mongolia",
    "city": "Ulaanbaatar",
    "lat": 47.6469,
    "lon": 106.8198,
    "kind": "hub"
  },
  {
    "code": "LYPG",
    "name": "Podgorica Airport / Podgorica Golubovci Airbase",
    "country": "Montenegro",
    "city": "Podgorica",
    "lat": 42.3594,
    "lon": 19.2519,
    "kind": "hub"
  },
  {
    "code": "LYTV",
    "name": "Tivat Airport",
    "country": "Montenegro",
    "city": "Tivat",
    "lat": 42.4047,
    "lon": 18.7233,
    "kind": "primary"
  },
  {
    "code": "TRPG",
    "name": "John A. Osborne Airport",
    "country": "Montserrat",
    "city": "Gerald's Park",
    "lat": 16.7918,
    "lon": -62.1932,
    "kind": "hub"
  },
  {
    "code": "GMAD",
    "name": "Al Massira Airport",
    "country": "Morocco",
    "city": "Agadir",
    "lat": 30.3225,
    "lon": -9.412,
    "kind": "hub"
  },
  {
    "code": "GMMW",
    "name": "Nador Al Aaroui International Airport",
    "country": "Morocco",
    "city": "Al Aaroui",
    "lat": 34.9888,
    "lon": -3.0282,
    "kind": "hub"
  },
  {
    "code": "GMMN",
    "name": "Mohammed V International Airport",
    "country": "Morocco",
    "city": "Casablanca",
    "lat": 33.3675,
    "lon": -7.59,
    "kind": "hub"
  },
  {
    "code": "GMMX",
    "name": "Marrakesh Menara Airport",
    "country": "Morocco",
    "city": "Marrakesh",
    "lat": 31.6048,
    "lon": -8.0358,
    "kind": "hub"
  },
  {
    "code": "GMFF",
    "name": "Fes Saïss International Airport",
    "country": "Morocco",
    "city": "Saïss",
    "lat": 33.9273,
    "lon": -4.978,
    "kind": "hub"
  },
  {
    "code": "GMTT",
    "name": "Tangier Ibn Battuta Airport",
    "country": "Morocco",
    "city": "Tangier",
    "lat": 35.7317,
    "lon": -5.9215,
    "kind": "hub"
  },
  {
    "code": "FQBR",
    "name": "Beira International Airport",
    "country": "Mozambique",
    "city": "Beira",
    "lat": -19.7964,
    "lon": 34.9076,
    "kind": "hub"
  },
  {
    "code": "FQMA",
    "name": "Maputo Airport",
    "country": "Mozambique",
    "city": "Maputo",
    "lat": -25.9208,
    "lon": 32.5726,
    "kind": "hub"
  },
  {
    "code": "FQNP",
    "name": "Nampula Airport",
    "country": "Mozambique",
    "city": "Nampula",
    "lat": -15.1056,
    "lon": 39.2818,
    "kind": "hub"
  },
  {
    "code": "FQTT",
    "name": "Tete Airport",
    "country": "Mozambique",
    "city": "Tete",
    "lat": -16.1048,
    "lon": 33.6402,
    "kind": "hub"
  },
  {
    "code": "VYMD",
    "name": "Mandalay International Airport",
    "country": "Myanmar",
    "city": "Mandalay",
    "lat": 21.7022,
    "lon": 95.9779,
    "kind": "hub"
  },
  {
    "code": "VYNT",
    "name": "Nay Pyi Taw International Airport",
    "country": "Myanmar",
    "city": "Naypyitaw",
    "lat": 19.6235,
    "lon": 96.201,
    "kind": "hub"
  },
  {
    "code": "VYYY",
    "name": "Yangon International Airport",
    "country": "Myanmar",
    "city": "Yangon",
    "lat": 16.9073,
    "lon": 96.1332,
    "kind": "hub"
  },
  {
    "code": "FYWB",
    "name": "Walvis Bay International Airport",
    "country": "Namibia",
    "city": "Walvis Bay",
    "lat": -22.9793,
    "lon": 14.6471,
    "kind": "hub"
  },
  {
    "code": "FYWH",
    "name": "Hosea Kutako International Airport",
    "country": "Namibia",
    "city": "Windhoek",
    "lat": -22.4799,
    "lon": 17.4709,
    "kind": "hub"
  },
  {
    "code": "ANYN",
    "name": "Nauru International Airport",
    "country": "Nauru",
    "city": "Yaren",
    "lat": -0.5479,
    "lon": 166.9195,
    "kind": "primary"
  },
  {
    "code": "VNKT",
    "name": "Tribhuvan International Airport",
    "country": "Nepal",
    "city": "Kathmandu",
    "lat": 27.6966,
    "lon": 85.3591,
    "kind": "hub"
  },
  {
    "code": "VNPR",
    "name": "Pokhara International Airport",
    "country": "Nepal",
    "city": "Pokhara",
    "lat": 28.1838,
    "lon": 84.0147,
    "kind": "hub"
  },
  {
    "code": "VNBW",
    "name": "Gautam Buddha International Airport",
    "country": "Nepal",
    "city": "Siddharthanagar",
    "lat": 27.5046,
    "lon": 83.4104,
    "kind": "hub"
  },
  {
    "code": "EHAM",
    "name": "Amsterdam Airport Schiphol",
    "country": "Netherlands",
    "city": "Amsterdam",
    "lat": 52.3086,
    "lon": 4.7639,
    "kind": "hub"
  },
  {
    "code": "EHEH",
    "name": "Eindhoven Airport",
    "country": "Netherlands",
    "city": "Eindhoven",
    "lat": 51.4501,
    "lon": 5.3745,
    "kind": "hub"
  },
  {
    "code": "EHBK",
    "name": "Maastricht Aachen Airport",
    "country": "Netherlands",
    "city": "Maastricht",
    "lat": 50.9111,
    "lon": 5.7694,
    "kind": "hub"
  },
  {
    "code": "EHRD",
    "name": "Rotterdam The Hague Airport",
    "country": "Netherlands",
    "city": "Rotterdam",
    "lat": 51.9569,
    "lon": 4.4372,
    "kind": "hub"
  },
  {
    "code": "NWWW",
    "name": "La Tontouta International Airport",
    "country": "New Caledonia",
    "city": "Nouméa",
    "lat": -22.0146,
    "lon": 166.213,
    "kind": "hub"
  },
  {
    "code": "NZAA",
    "name": "Auckland International Airport",
    "country": "New Zealand",
    "city": "Auckland",
    "lat": -37.012,
    "lon": 174.7863,
    "kind": "hub"
  },
  {
    "code": "NZCH",
    "name": "Christchurch International Airport",
    "country": "New Zealand",
    "city": "Christchurch",
    "lat": -43.489,
    "lon": 172.5321,
    "kind": "hub"
  },
  {
    "code": "NZQN",
    "name": "Queenstown Airport",
    "country": "New Zealand",
    "city": "Queenstown",
    "lat": -45.0192,
    "lon": 168.7464,
    "kind": "hub"
  },
  {
    "code": "NZWN",
    "name": "Wellington International Airport",
    "country": "New Zealand",
    "city": "Wellington",
    "lat": -41.3268,
    "lon": 174.8069,
    "kind": "hub"
  },
  {
    "code": "MNBL",
    "name": "Bluefields Airport",
    "country": "Nicaragua",
    "city": "Bluefields",
    "lat": 11.991,
    "lon": -83.7741,
    "kind": "primary"
  },
  {
    "code": "MNMG",
    "name": "Augusto C. Sandino (Managua) International Airport",
    "country": "Nicaragua",
    "city": "Managua",
    "lat": 12.1415,
    "lon": -86.1682,
    "kind": "hub"
  },
  {
    "code": "DRRN",
    "name": "Diori Hamani International Airport",
    "country": "Niger",
    "city": "Niamey",
    "lat": 13.4815,
    "lon": 2.1836,
    "kind": "hub"
  },
  {
    "code": "DRZR",
    "name": "Zinder Airport",
    "country": "Niger",
    "city": "Zinder",
    "lat": 13.779,
    "lon": 8.9838,
    "kind": "primary"
  },
  {
    "code": "DNAA",
    "name": "Nnamdi Azikiwe International Airport",
    "country": "Nigeria",
    "city": "Abuja",
    "lat": 9.0068,
    "lon": 7.2632,
    "kind": "hub"
  },
  {
    "code": "DNAS",
    "name": "Asaba International Airport",
    "country": "Nigeria",
    "city": "Asaba",
    "lat": 6.2042,
    "lon": 6.6653,
    "kind": "hub"
  },
  {
    "code": "DNEN",
    "name": "Akanu Ibiam International Airport",
    "country": "Nigeria",
    "city": "Enegu",
    "lat": 6.4737,
    "lon": 7.5605,
    "kind": "hub"
  },
  {
    "code": "DNKN",
    "name": "Mallam Aminu Kano International Airport",
    "country": "Nigeria",
    "city": "Kano",
    "lat": 12.0456,
    "lon": 8.5236,
    "kind": "hub"
  },
  {
    "code": "DNMM",
    "name": "Murtala Muhammed International Airport",
    "country": "Nigeria",
    "city": "Lagos",
    "lat": 6.5774,
    "lon": 3.3212,
    "kind": "hub"
  },
  {
    "code": "DNPO",
    "name": "Port Harcourt International Airport",
    "country": "Nigeria",
    "city": "Port Harcourt",
    "lat": 5.0155,
    "lon": 6.9496,
    "kind": "hub"
  },
  {
    "code": "NIUE",
    "name": "Niue International Airport",
    "country": "Niue",
    "city": "Alofi",
    "lat": -19.0801,
    "lon": -169.9235,
    "kind": "primary"
  },
  {
    "code": "YSNF",
    "name": "Norfolk Island International Airport",
    "country": "Norfolk Island",
    "city": "Burnt Pine",
    "lat": -29.0418,
    "lon": 167.9395,
    "kind": "primary"
  },
  {
    "code": "ZKHM",
    "name": "Orang (Chongjin) Airport",
    "country": "North Korea",
    "city": "Hoemun-ri",
    "lat": 41.4285,
    "lon": 129.6476,
    "kind": "primary"
  },
  {
    "code": "ZKPY",
    "name": "Pyongyang Sunan International Airport",
    "country": "North Korea",
    "city": "Pyongyang",
    "lat": 39.2241,
    "lon": 125.67,
    "kind": "hub"
  },
  {
    "code": "LWSK",
    "name": "Skopje International Airport",
    "country": "North Macedonia",
    "city": "Ilinden",
    "lat": 41.9581,
    "lon": 21.6226,
    "kind": "hub"
  },
  {
    "code": "LWOH",
    "name": "Ohrid St. Paul the Apostle Airport",
    "country": "North Macedonia",
    "city": "Ohrid",
    "lat": 41.18,
    "lon": 20.7423,
    "kind": "hub"
  },
  {
    "code": "PGSN",
    "name": "Saipan International Airport",
    "country": "Northern Mariana Islands",
    "city": "I Fadang, Saipan",
    "lat": 15.1194,
    "lon": 145.7289,
    "kind": "primary"
  },
  {
    "code": "PGRO",
    "name": "Rota International Airport",
    "country": "Northern Mariana Islands",
    "city": "Rota Island",
    "lat": 14.1733,
    "lon": 145.2411,
    "kind": "hub"
  },
  {
    "code": "ENBR",
    "name": "Bergen Airport, Flesland",
    "country": "Norway",
    "city": "Bergen",
    "lat": 60.2934,
    "lon": 5.2181,
    "kind": "hub"
  },
  {
    "code": "ENGM",
    "name": "Oslo-Gardermoen International Airport",
    "country": "Norway",
    "city": "Oslo",
    "lat": 60.1939,
    "lon": 11.1004,
    "kind": "hub"
  },
  {
    "code": "ENTO",
    "name": "Sandefjord Airport, Torp",
    "country": "Norway",
    "city": "Sandefjord",
    "lat": 59.1867,
    "lon": 10.2586,
    "kind": "hub"
  },
  {
    "code": "ENZV",
    "name": "Stavanger Airport, Sola",
    "country": "Norway",
    "city": "Stavanger",
    "lat": 58.8767,
    "lon": 5.6378,
    "kind": "hub"
  },
  {
    "code": "ENTC",
    "name": "Tromsø Airport",
    "country": "Norway",
    "city": "Tromsø",
    "lat": 69.6833,
    "lon": 18.9189,
    "kind": "hub"
  },
  {
    "code": "ENVA",
    "name": "Trondheim Airport, Værnes",
    "country": "Norway",
    "city": "Trondheim",
    "lat": 63.4578,
    "lon": 10.924,
    "kind": "hub"
  },
  {
    "code": "OODQ",
    "name": "Duqm International Airport",
    "country": "Oman",
    "city": "Duqm",
    "lat": 19.5019,
    "lon": 57.6342,
    "kind": "hub"
  },
  {
    "code": "OOMS",
    "name": "Muscat International Airport",
    "country": "Oman",
    "city": "Muscat/Seeb",
    "lat": 23.6002,
    "lon": 58.2853,
    "kind": "hub"
  },
  {
    "code": "OOSA",
    "name": "Salalah International Airport",
    "country": "Oman",
    "city": "Salalah",
    "lat": 17.0387,
    "lon": 54.0913,
    "kind": "hub"
  },
  {
    "code": "OOSH",
    "name": "Suhar International Airport",
    "country": "Oman",
    "city": "Suhar",
    "lat": 24.386,
    "lon": 56.6254,
    "kind": "hub"
  },
  {
    "code": "OPIS",
    "name": "Islamabad International Airport",
    "country": "Pakistan",
    "city": "Attock",
    "lat": 33.549,
    "lon": 72.8257,
    "kind": "hub"
  },
  {
    "code": "OPKC",
    "name": "Jinnah International Airport",
    "country": "Pakistan",
    "city": "Karachi",
    "lat": 24.9065,
    "lon": 67.1608,
    "kind": "hub"
  },
  {
    "code": "OPLA",
    "name": "Allama Iqbal International Airport",
    "country": "Pakistan",
    "city": "Lahore",
    "lat": 31.5216,
    "lon": 74.4036,
    "kind": "hub"
  },
  {
    "code": "OPMT",
    "name": "Multan International Airport",
    "country": "Pakistan",
    "city": "Multan",
    "lat": 30.2032,
    "lon": 71.4191,
    "kind": "hub"
  },
  {
    "code": "OPPS",
    "name": "Bacha Khan International Airport",
    "country": "Pakistan",
    "city": "Peshawar",
    "lat": 33.9939,
    "lon": 71.5146,
    "kind": "hub"
  },
  {
    "code": "OPQT",
    "name": "Quetta International Airport",
    "country": "Pakistan",
    "city": "Quetta",
    "lat": 30.2514,
    "lon": 66.9378,
    "kind": "hub"
  },
  {
    "code": "PTRO",
    "name": "Roman Tmetuchl International Airport",
    "country": "Palau",
    "city": "Babelthuap Island",
    "lat": 7.367,
    "lon": 134.5441,
    "kind": "hub"
  },
  {
    "code": "MPMG",
    "name": "Marcos A. Gelabert International Airport",
    "country": "Panama",
    "city": "Albrook",
    "lat": 8.9733,
    "lon": -79.5556,
    "kind": "primary"
  },
  {
    "code": "MPTO",
    "name": "Tocumen International Airport",
    "country": "Panama",
    "city": "Tocumen",
    "lat": 9.0714,
    "lon": -79.3835,
    "kind": "hub"
  },
  {
    "code": "AYNZ",
    "name": "Nadzab Tomodachi International Airport",
    "country": "Papua New Guinea",
    "city": "Lae",
    "lat": -6.568,
    "lon": 146.7265,
    "kind": "hub"
  },
  {
    "code": "AYPY",
    "name": "Port Moresby Jacksons International Airport",
    "country": "Papua New Guinea",
    "city": "Port Moresby",
    "lat": -9.4434,
    "lon": 147.22,
    "kind": "hub"
  },
  {
    "code": "SGAS",
    "name": "Silvio Pettirossi International Airport",
    "country": "Paraguay",
    "city": "Asunción",
    "lat": -25.2402,
    "lon": -57.5192,
    "kind": "hub"
  },
  {
    "code": "SGES",
    "name": "Guaraní International Airport",
    "country": "Paraguay",
    "city": "Ciudad del Este",
    "lat": -25.4572,
    "lon": -54.8395,
    "kind": "hub"
  },
  {
    "code": "SGEN",
    "name": "Teniente Ramon A. Ayub Gonzalez International Airport",
    "country": "Paraguay",
    "city": "Encarnación",
    "lat": -27.2275,
    "lon": -55.8376,
    "kind": "hub"
  },
  {
    "code": "SPQU",
    "name": "Rodríguez Ballón International Airport",
    "country": "Peru",
    "city": "Arequipa",
    "lat": -16.3408,
    "lon": -71.5695,
    "kind": "hub"
  },
  {
    "code": "SPZO",
    "name": "Alejandro Velasco Astete International Airport",
    "country": "Peru",
    "city": "Cusco",
    "lat": -13.5357,
    "lon": -71.9388,
    "kind": "hub"
  },
  {
    "code": "SPQT",
    "name": "Coronel FAP Francisco Secada Vignetta International Airport",
    "country": "Peru",
    "city": "Iquitos",
    "lat": -3.7847,
    "lon": -73.3088,
    "kind": "hub"
  },
  {
    "code": "SPJL",
    "name": "Inca Manco Capac International Airport",
    "country": "Peru",
    "city": "Juliaca",
    "lat": -15.4677,
    "lon": -70.1565,
    "kind": "hub"
  },
  {
    "code": "SPJC",
    "name": "Jorge Chávez International Airport",
    "country": "Peru",
    "city": "Lima",
    "lat": -12.0219,
    "lon": -77.1143,
    "kind": "hub"
  },
  {
    "code": "SPCL",
    "name": "Cap FAP David Abenzur Rengifo International Airport",
    "country": "Peru",
    "city": "Pucallpa",
    "lat": -8.3781,
    "lon": -74.5745,
    "kind": "hub"
  },
  {
    "code": "RPVI",
    "name": "Iloilo International Airport",
    "country": "Philippines",
    "city": "Cabatuan",
    "lat": 10.833,
    "lon": 122.4934,
    "kind": "hub"
  },
  {
    "code": "RPVM",
    "name": "Mactan Cebu International Airport",
    "country": "Philippines",
    "city": "Cebu City/Lapu-Lapu City",
    "lat": 10.3093,
    "lon": 123.9797,
    "kind": "hub"
  },
  {
    "code": "RPMD",
    "name": "Francisco Bangoy International Airport",
    "country": "Philippines",
    "city": "Davao",
    "lat": 7.1255,
    "lon": 125.646,
    "kind": "hub"
  },
  {
    "code": "RPVK",
    "name": "Kalibo International Airport",
    "country": "Philippines",
    "city": "Kalibo",
    "lat": 11.6794,
    "lon": 122.376,
    "kind": "hub"
  },
  {
    "code": "RPLC",
    "name": "Clark International Airport / Clark Air Base",
    "country": "Philippines",
    "city": "Mabalacat",
    "lat": 15.186,
    "lon": 120.56,
    "kind": "hub"
  },
  {
    "code": "RPLL",
    "name": "Ninoy Aquino International Airport",
    "country": "Philippines",
    "city": "Manila",
    "lat": 14.5086,
    "lon": 121.02,
    "kind": "hub"
  },
  {
    "code": "EPKK",
    "name": "Kraków John Paul II International Airport",
    "country": "Poland",
    "city": "Balice",
    "lat": 50.0777,
    "lon": 19.7848,
    "kind": "hub"
  },
  {
    "code": "EPGD",
    "name": "Gdańsk Lech Wałęsa Airport",
    "country": "Poland",
    "city": "Gdańsk",
    "lat": 54.3776,
    "lon": 18.4662,
    "kind": "hub"
  },
  {
    "code": "EPKT",
    "name": "Katowice Wojciech Korfanty International Airport",
    "country": "Poland",
    "city": "Katowice",
    "lat": 50.476,
    "lon": 19.0807,
    "kind": "hub"
  },
  {
    "code": "EPMO",
    "name": "Warsaw Modlin Airport",
    "country": "Poland",
    "city": "Nowy Dwór Mazowiecki",
    "lat": 52.4511,
    "lon": 20.6518,
    "kind": "hub"
  },
  {
    "code": "EPWA",
    "name": "Warsaw Chopin Airport",
    "country": "Poland",
    "city": "Warsaw",
    "lat": 52.1657,
    "lon": 20.9671,
    "kind": "hub"
  },
  {
    "code": "EPWR",
    "name": "Copernicus Wrocław Airport",
    "country": "Poland",
    "city": "Wrocław",
    "lat": 51.1037,
    "lon": 16.8821,
    "kind": "hub"
  },
  {
    "code": "LPFR",
    "name": "Faro - Gago Coutinho International Airport",
    "country": "Portugal",
    "city": "Faro",
    "lat": 37.0159,
    "lon": -7.9709,
    "kind": "hub"
  },
  {
    "code": "LPMA",
    "name": "Cristiano Ronaldo International Airport",
    "country": "Portugal",
    "city": "Funchal",
    "lat": 32.6978,
    "lon": -16.7746,
    "kind": "hub"
  },
  {
    "code": "LPPT",
    "name": "Lisbon Humberto Delgado Airport",
    "country": "Portugal",
    "city": "Lisbon",
    "lat": 38.7813,
    "lon": -9.1359,
    "kind": "hub"
  },
  {
    "code": "LPPR",
    "name": "Francisco de Sá Carneiro Airport",
    "country": "Portugal",
    "city": "Porto",
    "lat": 41.2481,
    "lon": -8.6814,
    "kind": "hub"
  },
  {
    "code": "TJSJ",
    "name": "Luis Munoz Marin International Airport",
    "country": "Puerto Rico",
    "city": "San Juan",
    "lat": 18.4394,
    "lon": -66.0018,
    "kind": "hub"
  },
  {
    "code": "TJVQ",
    "name": "Antonio Rivera Rodriguez Airport",
    "country": "Puerto Rico",
    "city": "Vieques",
    "lat": 18.1348,
    "lon": -65.4936,
    "kind": "primary"
  },
  {
    "code": "OTHH",
    "name": "Hamad International Airport",
    "country": "Qatar",
    "city": "Doha",
    "lat": 25.2731,
    "lon": 51.6081,
    "kind": "hub"
  },
  {
    "code": "FCBB",
    "name": "Maya-Maya International Airport",
    "country": "Republic of the Congo",
    "city": "Brazzaville",
    "lat": -4.2517,
    "lon": 15.253,
    "kind": "hub"
  },
  {
    "code": "FCPP",
    "name": "Antonio Agostinho-Neto International Airport",
    "country": "Republic of the Congo",
    "city": "Pointe Noire",
    "lat": -4.816,
    "lon": 11.8866,
    "kind": "hub"
  },
  {
    "code": "FMEP",
    "name": "Saint-Pierre Pierrefonds Airport",
    "country": "Réunion",
    "city": "Saint-Pierre",
    "lat": -21.3194,
    "lon": 55.4225,
    "kind": "hub"
  },
  {
    "code": "FMEE",
    "name": "Roland Garros Airport",
    "country": "Réunion",
    "city": "Sainte-Marie",
    "lat": -20.8901,
    "lon": 55.5189,
    "kind": "hub"
  },
  {
    "code": "LRCL",
    "name": "Avram Iancu Cluj International Airport",
    "country": "Romania",
    "city": "Cluj-Napoca",
    "lat": 46.786,
    "lon": 23.6857,
    "kind": "hub"
  },
  {
    "code": "LRCV",
    "name": "Craiova International Airport",
    "country": "Romania",
    "city": "Craiova",
    "lat": 44.3181,
    "lon": 23.8886,
    "kind": "hub"
  },
  {
    "code": "LRIA",
    "name": "Iaşi International Airport",
    "country": "Romania",
    "city": "Iaşi",
    "lat": 47.1796,
    "lon": 27.6214,
    "kind": "hub"
  },
  {
    "code": "LROP",
    "name": "Bucharest Henri Coandă International Airport",
    "country": "Romania",
    "city": "Otopeni",
    "lat": 44.5718,
    "lon": 26.1033,
    "kind": "hub"
  },
  {
    "code": "LRSB",
    "name": "Sibiu International Airport",
    "country": "Romania",
    "city": "Sibiu",
    "lat": 45.7858,
    "lon": 24.0867,
    "kind": "hub"
  },
  {
    "code": "LRTR",
    "name": "Timișoara Traian Vuia International Airport",
    "country": "Romania",
    "city": "Timişoara",
    "lat": 45.8099,
    "lon": 21.3379,
    "kind": "hub"
  },
  {
    "code": "UIII",
    "name": "Irkutsk International Airport",
    "country": "Russia",
    "city": "Irkutsk",
    "lat": 52.2667,
    "lon": 104.3956,
    "kind": "hub"
  },
  {
    "code": "UWKD",
    "name": "Kazan International Airport",
    "country": "Russia",
    "city": "Kazan",
    "lat": 55.6062,
    "lon": 49.2787,
    "kind": "hub"
  },
  {
    "code": "URKK",
    "name": "Krasnodar Pashkovsky International Airport",
    "country": "Russia",
    "city": "Krasnodar",
    "lat": 45.0345,
    "lon": 39.1742,
    "kind": "hub"
  },
  {
    "code": "UNKL",
    "name": "Krasnoyarsk International Airport",
    "country": "Russia",
    "city": "Krasnoyarsk",
    "lat": 56.1757,
    "lon": 92.4858,
    "kind": "hub"
  },
  {
    "code": "UUEE",
    "name": "Sheremetyevo International Airport",
    "country": "Russia",
    "city": "Moscow",
    "lat": 55.9769,
    "lon": 37.4112,
    "kind": "hub"
  },
  {
    "code": "UNNT",
    "name": "Novosibirsk Tolmachevo Airport",
    "country": "Russia",
    "city": "Novosibirsk",
    "lat": 55.0198,
    "lon": 82.6187,
    "kind": "hub"
  },
  {
    "code": "URRP",
    "name": "Platov International Airport",
    "country": "Russia",
    "city": "Rostov-on-Don",
    "lat": 47.4939,
    "lon": 39.9247,
    "kind": "hub"
  },
  {
    "code": "ULLI",
    "name": "Pulkovo Airport",
    "country": "Russia",
    "city": "St. Petersburg",
    "lat": 59.8003,
    "lon": 30.2625,
    "kind": "hub"
  },
  {
    "code": "UEEE",
    "name": "Platon Oyunsky Yakutsk International Airport",
    "country": "Russia",
    "city": "Yakutsk",
    "lat": 62.0933,
    "lon": 129.771,
    "kind": "hub"
  },
  {
    "code": "USSS",
    "name": "Koltsovo Airport",
    "country": "Russia",
    "city": "Yekaterinburg",
    "lat": 56.7431,
    "lon": 60.8027,
    "kind": "hub"
  },
  {
    "code": "HRZA",
    "name": "Kamembe Airport",
    "country": "Rwanda",
    "city": "Kamembe",
    "lat": -2.4622,
    "lon": 28.9079,
    "kind": "primary"
  },
  {
    "code": "HRYR",
    "name": "Kigali International Airport",
    "country": "Rwanda",
    "city": "Kigali",
    "lat": -1.9686,
    "lon": 30.1395,
    "kind": "hub"
  },
  {
    "code": "TFFJ",
    "name": "St. Jean Airport",
    "country": "Saint Barthélemy",
    "city": "Gustavia",
    "lat": 17.9044,
    "lon": -62.8433,
    "kind": "primary"
  },
  {
    "code": "FHAW",
    "name": "RAF Ascension Island",
    "country": "Saint Helena, Ascension and Tristan da Cunha",
    "city": "Cat Hill",
    "lat": -7.9702,
    "lon": -14.3927,
    "kind": "primary"
  },
  {
    "code": "FHSH",
    "name": "Saint Helena International Airport",
    "country": "Saint Helena, Ascension and Tristan da Cunha",
    "city": "Jamestown",
    "lat": -15.9589,
    "lon": -5.6461,
    "kind": "primary"
  },
  {
    "code": "TKPK",
    "name": "Robert L. Bradshaw International Airport",
    "country": "Saint Kitts and Nevis",
    "city": "Basseterre",
    "lat": 17.3108,
    "lon": -62.7191,
    "kind": "hub"
  },
  {
    "code": "TKPN",
    "name": "Vance W. Amory International Airport",
    "country": "Saint Kitts and Nevis",
    "city": "Charlestown",
    "lat": 17.2057,
    "lon": -62.5899,
    "kind": "primary"
  },
  {
    "code": "TLPC",
    "name": "George F. L. Charles Airport",
    "country": "Saint Lucia",
    "city": "Castries",
    "lat": 14.0202,
    "lon": -60.9929,
    "kind": "primary"
  },
  {
    "code": "TLPL",
    "name": "Hewanorra International Airport",
    "country": "Saint Lucia",
    "city": "Vieux Fort",
    "lat": 13.7332,
    "lon": -60.9526,
    "kind": "hub"
  },
  {
    "code": "TFFG",
    "name": "Grand Case-l'Espérance Airport",
    "country": "Saint Martin",
    "city": "Grand Case",
    "lat": 18.1001,
    "lon": -63.0474,
    "kind": "primary"
  },
  {
    "code": "LFVP",
    "name": "Saint-Pierre Pointe-Blanche Airport",
    "country": "Saint Pierre and Miquelon",
    "city": "Saint-Pierre",
    "lat": 46.7627,
    "lon": -56.175,
    "kind": "primary"
  },
  {
    "code": "TVSB",
    "name": "J F Mitchell Airport",
    "country": "Saint Vincent and the Grenadines",
    "city": "Bequia",
    "lat": 12.9884,
    "lon": -61.262,
    "kind": "primary"
  },
  {
    "code": "TVSA",
    "name": "Argyle International Airport",
    "country": "Saint Vincent and the Grenadines",
    "city": "Kingstown",
    "lat": 13.1597,
    "lon": -61.1488,
    "kind": "hub"
  },
  {
    "code": "NSFA",
    "name": "Faleolo International Airport",
    "country": "Samoa",
    "city": "Apia",
    "lat": -13.83,
    "lon": -172.008,
    "kind": "hub"
  },
  {
    "code": "FPST",
    "name": "São Tomé International Airport",
    "country": "São Tomé and Principe",
    "city": "São Tomé",
    "lat": 0.3782,
    "lon": 6.7122,
    "kind": "hub"
  },
  {
    "code": "FPPR",
    "name": "Principe Airport",
    "country": "São Tomé and Principe",
    "city": "São Tomé & Príncipe",
    "lat": 1.6612,
    "lon": 7.4111,
    "kind": "primary"
  },
  {
    "code": "OEAB",
    "name": "Abha International Airport",
    "country": "Saudi Arabia",
    "city": "Abha",
    "lat": 18.2404,
    "lon": 42.6566,
    "kind": "hub"
  },
  {
    "code": "OEDF",
    "name": "King Fahd International Airport",
    "country": "Saudi Arabia",
    "city": "Ad Dammam",
    "lat": 26.4691,
    "lon": 49.7982,
    "kind": "hub"
  },
  {
    "code": "OEJN",
    "name": "King Abdulaziz International Airport",
    "country": "Saudi Arabia",
    "city": "Jeddah",
    "lat": 21.6802,
    "lon": 39.1574,
    "kind": "hub"
  },
  {
    "code": "OEMA",
    "name": "Prince Mohammad Bin Abdulaziz Airport",
    "country": "Saudi Arabia",
    "city": "Medina",
    "lat": 24.5534,
    "lon": 39.7051,
    "kind": "hub"
  },
  {
    "code": "OERK",
    "name": "King Khalid International Airport",
    "country": "Saudi Arabia",
    "city": "Riyadh",
    "lat": 24.9576,
    "lon": 46.6988,
    "kind": "hub"
  },
  {
    "code": "OETF",
    "name": "Taif International Airport",
    "country": "Saudi Arabia",
    "city": "Taif",
    "lat": 21.4847,
    "lon": 40.5441,
    "kind": "hub"
  },
  {
    "code": "GOOY",
    "name": "Léopold Sédar Senghor International Airport",
    "country": "Senegal",
    "city": "Dakar",
    "lat": 14.7423,
    "lon": -17.4792,
    "kind": "hub"
  },
  {
    "code": "LYBE",
    "name": "Belgrade Nikola Tesla Airport",
    "country": "Serbia",
    "city": "Belgrade",
    "lat": 44.8184,
    "lon": 20.3091,
    "kind": "hub"
  },
  {
    "code": "LYNI",
    "name": "Niš Constantine the Great Airport",
    "country": "Serbia",
    "city": "Niš",
    "lat": 43.3365,
    "lon": 21.8562,
    "kind": "hub"
  },
  {
    "code": "FSPP",
    "name": "Praslin Island Airport",
    "country": "Seychelles",
    "city": "Praslin Island",
    "lat": -4.3193,
    "lon": 55.6916,
    "kind": "primary"
  },
  {
    "code": "FSIA",
    "name": "Seychelles International Airport",
    "country": "Seychelles",
    "city": "Victoria",
    "lat": -4.6743,
    "lon": 55.5218,
    "kind": "hub"
  },
  {
    "code": "GFLL",
    "name": "Lungi International Airport",
    "country": "Sierra Leone",
    "city": "Freetown",
    "lat": 8.6164,
    "lon": -13.1955,
    "kind": "hub"
  },
  {
    "code": "WSSL",
    "name": "Seletar Airport",
    "country": "Singapore",
    "city": "Seletar",
    "lat": 1.4156,
    "lon": 103.8667,
    "kind": "primary"
  },
  {
    "code": "WSSS",
    "name": "Singapore Changi Airport",
    "country": "Singapore",
    "city": "Singapore",
    "lat": 1.3502,
    "lon": 103.994,
    "kind": "hub"
  },
  {
    "code": "TNCM",
    "name": "Princess Juliana International Airport",
    "country": "Sint Maarten",
    "city": "Sint Maarten",
    "lat": 18.041,
    "lon": -63.1089,
    "kind": "hub"
  },
  {
    "code": "LZIB",
    "name": "M. R. Štefánik Airport",
    "country": "Slovakia",
    "city": "Bratislava",
    "lat": 48.1702,
    "lon": 17.2127,
    "kind": "hub"
  },
  {
    "code": "LZKZ",
    "name": "Košice International Airport",
    "country": "Slovakia",
    "city": "Košice",
    "lat": 48.6631,
    "lon": 21.2411,
    "kind": "primary"
  },
  {
    "code": "LJMB",
    "name": "Maribor Edvard Rusjan Airport",
    "country": "Slovenia",
    "city": "Maribor",
    "lat": 46.4799,
    "lon": 15.6861,
    "kind": "primary"
  },
  {
    "code": "LJLJ",
    "name": "Ljubljana Jože Pučnik Airport",
    "country": "Slovenia",
    "city": "Zgornji Brnik",
    "lat": 46.2237,
    "lon": 14.4576,
    "kind": "hub"
  },
  {
    "code": "AGGH",
    "name": "Honiara International Airport",
    "country": "Solomon Islands",
    "city": "Honiara",
    "lat": -9.428,
    "lon": 160.055,
    "kind": "hub"
  },
  {
    "code": "AGGM",
    "name": "Munda Airport",
    "country": "Solomon Islands",
    "city": "Munda",
    "lat": -8.328,
    "lon": 157.263,
    "kind": "primary"
  },
  {
    "code": "HCMF",
    "name": "Bender Qassim International Airport",
    "country": "Somalia",
    "city": "Bosaso",
    "lat": 11.2752,
    "lon": 49.1392,
    "kind": "hub"
  },
  {
    "code": "HCMH",
    "name": "Egal International Airport",
    "country": "Somalia",
    "city": "Hargeisa",
    "lat": 9.5141,
    "lon": 44.0835,
    "kind": "hub"
  },
  {
    "code": "HCMM",
    "name": "Aden Adde International Airport",
    "country": "Somalia",
    "city": "Mogadishu",
    "lat": 2.0144,
    "lon": 45.3047,
    "kind": "hub"
  },
  {
    "code": "FACT",
    "name": "Cape Town International Airport",
    "country": "South Africa",
    "city": "Cape Town",
    "lat": -33.974,
    "lon": 18.6043,
    "kind": "hub"
  },
  {
    "code": "FALE",
    "name": "King Shaka International Airport",
    "country": "South Africa",
    "city": "Durban",
    "lat": -29.6144,
    "lon": 31.1197,
    "kind": "hub"
  },
  {
    "code": "FAEL",
    "name": "King Phalo Airport",
    "country": "South Africa",
    "city": "East London",
    "lat": -33.0356,
    "lon": 27.8259,
    "kind": "hub"
  },
  {
    "code": "FAGG",
    "name": "George Airport",
    "country": "South Africa",
    "city": "George",
    "lat": -34.0056,
    "lon": 22.3789,
    "kind": "hub"
  },
  {
    "code": "FAPE",
    "name": "Chief Dawid Stuurman International Airport",
    "country": "South Africa",
    "city": "Gqeberha",
    "lat": -33.9897,
    "lon": 25.6173,
    "kind": "hub"
  },
  {
    "code": "FAOR",
    "name": "O.R. Tambo International Airport",
    "country": "South Africa",
    "city": "Johannesburg",
    "lat": -26.1401,
    "lon": 28.2468,
    "kind": "hub"
  },
  {
    "code": "RKPK",
    "name": "Gimhae International Airport",
    "country": "South Korea",
    "city": "Busan",
    "lat": 35.1795,
    "lon": 128.938,
    "kind": "hub"
  },
  {
    "code": "RKTU",
    "name": "Cheongju International Airport/Cheongju Air Base (K-59/G-513)",
    "country": "South Korea",
    "city": "Cheongju",
    "lat": 36.7156,
    "lon": 127.5003,
    "kind": "hub"
  },
  {
    "code": "RKPC",
    "name": "Jeju International Airport",
    "country": "South Korea",
    "city": "Jeju City",
    "lat": 33.5121,
    "lon": 126.4926,
    "kind": "hub"
  },
  {
    "code": "RKJB",
    "name": "Muan International Airport",
    "country": "South Korea",
    "city": "Muan",
    "lat": 34.9914,
    "lon": 126.3828,
    "kind": "hub"
  },
  {
    "code": "RKSI",
    "name": "Incheon International Airport",
    "country": "South Korea",
    "city": "Seoul",
    "lat": 37.4691,
    "lon": 126.451,
    "kind": "hub"
  },
  {
    "code": "HJJJ",
    "name": "Juba International Airport",
    "country": "South Sudan",
    "city": "Juba",
    "lat": 4.872,
    "lon": 31.6011,
    "kind": "hub"
  },
  {
    "code": "HSSM",
    "name": "Malakal International Airport",
    "country": "South Sudan",
    "city": "Malakal",
    "lat": 9.5587,
    "lon": 31.6519,
    "kind": "primary"
  },
  {
    "code": "LEAL",
    "name": "Alicante-Elche Miguel Hernández Airport",
    "country": "Spain",
    "city": "Alicante",
    "lat": 38.2822,
    "lon": -0.5582,
    "kind": "hub"
  },
  {
    "code": "LEBL",
    "name": "Josep Tarradellas Barcelona-El Prat Airport",
    "country": "Spain",
    "city": "Barcelona",
    "lat": 41.2971,
    "lon": 2.0785,
    "kind": "hub"
  },
  {
    "code": "LEBB",
    "name": "Bilbao Airport",
    "country": "Spain",
    "city": "Bilbao",
    "lat": 43.3011,
    "lon": -2.9106,
    "kind": "hub"
  },
  {
    "code": "GCFV",
    "name": "Fuerteventura Airport",
    "country": "Spain",
    "city": "El Matorral",
    "lat": 28.4527,
    "lon": -13.8638,
    "kind": "hub"
  },
  {
    "code": "GCLP",
    "name": "Gran Canaria Airport",
    "country": "Spain",
    "city": "Gran Canaria Island",
    "lat": 27.9319,
    "lon": -15.3866,
    "kind": "hub"
  },
  {
    "code": "LEIB",
    "name": "Ibiza Airport",
    "country": "Spain",
    "city": "Ibiza",
    "lat": 38.8729,
    "lon": 1.3731,
    "kind": "hub"
  },
  {
    "code": "LEMD",
    "name": "Adolfo Suárez Madrid–Barajas Airport",
    "country": "Spain",
    "city": "Madrid",
    "lat": 40.4934,
    "lon": -3.5722,
    "kind": "hub"
  },
  {
    "code": "LEMG",
    "name": "Málaga-Costa del Sol Airport",
    "country": "Spain",
    "city": "Málaga",
    "lat": 36.6749,
    "lon": -4.4991,
    "kind": "hub"
  },
  {
    "code": "LEPA",
    "name": "Palma de Mallorca Airport",
    "country": "Spain",
    "city": "Palma de Mallorca",
    "lat": 39.5517,
    "lon": 2.7388,
    "kind": "hub"
  },
  {
    "code": "GCRR",
    "name": "César Manrique-Lanzarote Airport",
    "country": "Spain",
    "city": "San Bartolomé",
    "lat": 28.9455,
    "lon": -13.6052,
    "kind": "hub"
  },
  {
    "code": "GCTS",
    "name": "Tenerife Sur Airport",
    "country": "Spain",
    "city": "Tenerife",
    "lat": 28.0445,
    "lon": -16.5725,
    "kind": "hub"
  },
  {
    "code": "LEVC",
    "name": "Valencia Airport",
    "country": "Spain",
    "city": "Valencia",
    "lat": 39.4892,
    "lon": -0.481,
    "kind": "hub"
  },
  {
    "code": "VCBI",
    "name": "Bandaranaike International Colombo Airport",
    "country": "Sri Lanka",
    "city": "Colombo",
    "lat": 7.1808,
    "lon": 79.8841,
    "kind": "hub"
  },
  {
    "code": "VCCJ",
    "name": "Jaffna International Airport",
    "country": "Sri Lanka",
    "city": "Jaffna",
    "lat": 9.7923,
    "lon": 80.0701,
    "kind": "hub"
  },
  {
    "code": "VCRI",
    "name": "Mattala Rajapaksa International Airport",
    "country": "Sri Lanka",
    "city": "Mattala",
    "lat": 6.2839,
    "lon": 81.1242,
    "kind": "hub"
  },
  {
    "code": "HSSK",
    "name": "Khartoum International Airport",
    "country": "Sudan",
    "city": "Khartoum",
    "lat": 15.5895,
    "lon": 32.5532,
    "kind": "hub"
  },
  {
    "code": "HSPN",
    "name": "Port Sudan New International Airport",
    "country": "Sudan",
    "city": "Port Sudan",
    "lat": 19.4346,
    "lon": 37.2341,
    "kind": "hub"
  },
  {
    "code": "SMJP",
    "name": "Johan Adolf Pengel International Airport",
    "country": "Suriname",
    "city": "Paramaribo",
    "lat": 5.4528,
    "lon": -55.1878,
    "kind": "hub"
  },
  {
    "code": "ESGG",
    "name": "Göteborg Landvetter Airport",
    "country": "Sweden",
    "city": "Göteborg",
    "lat": 57.6628,
    "lon": 12.2798,
    "kind": "hub"
  },
  {
    "code": "ESMS",
    "name": "Malmö Sturup Airport",
    "country": "Sweden",
    "city": "Malmö",
    "lat": 55.5356,
    "lon": 13.3763,
    "kind": "hub"
  },
  {
    "code": "ESKN",
    "name": "Stockholm Skavsta Airport",
    "country": "Sweden",
    "city": "Nyköping",
    "lat": 58.7897,
    "lon": 16.9115,
    "kind": "hub"
  },
  {
    "code": "ESSA",
    "name": "Stockholm-Arlanda Airport",
    "country": "Sweden",
    "city": "Stockholm",
    "lat": 59.6485,
    "lon": 17.9288,
    "kind": "hub"
  },
  {
    "code": "ESNU",
    "name": "Umeå Airport",
    "country": "Sweden",
    "city": "Umeå",
    "lat": 63.7918,
    "lon": 20.2828,
    "kind": "hub"
  },
  {
    "code": "ESSV",
    "name": "Visby Airport",
    "country": "Sweden",
    "city": "Visby",
    "lat": 57.6628,
    "lon": 18.3462,
    "kind": "hub"
  },
  {
    "code": "LSGG",
    "name": "Geneva International Airport",
    "country": "Switzerland",
    "city": "Geneva",
    "lat": 46.2381,
    "lon": 6.109,
    "kind": "hub"
  },
  {
    "code": "LSZH",
    "name": "Zürich Airport",
    "country": "Switzerland",
    "city": "Zurich",
    "lat": 47.4581,
    "lon": 8.5481,
    "kind": "hub"
  },
  {
    "code": "OSAP",
    "name": "Aleppo International Airport",
    "country": "Syria",
    "city": "Aleppo",
    "lat": 36.1813,
    "lon": 37.2269,
    "kind": "hub"
  },
  {
    "code": "OSDI",
    "name": "Damascus International Airport",
    "country": "Syria",
    "city": "Damascus",
    "lat": 33.4115,
    "lon": 36.5156,
    "kind": "hub"
  },
  {
    "code": "RCYU",
    "name": "Hualien Chiashan Airport",
    "country": "Taiwan",
    "city": "Hualien City",
    "lat": 24.0232,
    "lon": 121.618,
    "kind": "hub"
  },
  {
    "code": "RCQC",
    "name": "Penghu Magong Airport",
    "country": "Taiwan",
    "city": "Huxi",
    "lat": 23.5687,
    "lon": 119.628,
    "kind": "hub"
  },
  {
    "code": "RCKH",
    "name": "Kaohsiung International Airport",
    "country": "Taiwan",
    "city": "Kaohsiung",
    "lat": 22.5771,
    "lon": 120.35,
    "kind": "hub"
  },
  {
    "code": "RCMQ",
    "name": "Taichung International Airport / Ching Chuang Kang Air Base",
    "country": "Taiwan",
    "city": "Taichung",
    "lat": 24.2647,
    "lon": 120.621,
    "kind": "hub"
  },
  {
    "code": "RCSS",
    "name": "Taipei Songshan International Airport",
    "country": "Taiwan",
    "city": "Taipei",
    "lat": 25.0672,
    "lon": 121.5528,
    "kind": "hub"
  },
  {
    "code": "RCTP",
    "name": "Taiwan Taoyuan International Airport",
    "country": "Taiwan",
    "city": "Taipei",
    "lat": 25.0777,
    "lon": 121.233,
    "kind": "hub"
  },
  {
    "code": "UTDT",
    "name": "Bokhtar International Airport",
    "country": "Tajikistan",
    "city": "Bokhtar",
    "lat": 37.8663,
    "lon": 68.8645,
    "kind": "hub"
  },
  {
    "code": "UTDD",
    "name": "Dushanbe International Airport",
    "country": "Tajikistan",
    "city": "Dushanbe",
    "lat": 38.5438,
    "lon": 68.823,
    "kind": "hub"
  },
  {
    "code": "UTDL",
    "name": "Khujand International Airport",
    "country": "Tajikistan",
    "city": "Khujand",
    "lat": 40.2154,
    "lon": 69.6947,
    "kind": "hub"
  },
  {
    "code": "UTDK",
    "name": "Kulob International Airport",
    "country": "Tajikistan",
    "city": "Kulob",
    "lat": 37.9881,
    "lon": 69.805,
    "kind": "hub"
  },
  {
    "code": "HTKJ",
    "name": "Kilimanjaro International Airport",
    "country": "Tanzania",
    "city": "Arusha",
    "lat": -3.427,
    "lon": 37.0735,
    "kind": "hub"
  },
  {
    "code": "HTDA",
    "name": "Julius Nyerere International Airport",
    "country": "Tanzania",
    "city": "Dar es Salaam",
    "lat": -6.8735,
    "lon": 39.2073,
    "kind": "hub"
  },
  {
    "code": "HTMW",
    "name": "Mwanza International Airport",
    "country": "Tanzania",
    "city": "Mwanza",
    "lat": -2.4466,
    "lon": 32.9361,
    "kind": "hub"
  },
  {
    "code": "HTZA",
    "name": "Abeid Amani Karume International Airport",
    "country": "Tanzania",
    "city": "Zanzibar",
    "lat": -6.222,
    "lon": 39.2249,
    "kind": "hub"
  },
  {
    "code": "VTBS",
    "name": "Suvarnabhumi Airport",
    "country": "Thailand",
    "city": "Bangkok",
    "lat": 13.6811,
    "lon": 100.747,
    "kind": "hub"
  },
  {
    "code": "VTCC",
    "name": "Chiang Mai International Airport",
    "country": "Thailand",
    "city": "Chiang Mai",
    "lat": 18.7668,
    "lon": 98.9626,
    "kind": "hub"
  },
  {
    "code": "VTSG",
    "name": "Krabi International Airport",
    "country": "Thailand",
    "city": "Krabi",
    "lat": 8.0956,
    "lon": 98.989,
    "kind": "hub"
  },
  {
    "code": "VTSM",
    "name": "Samui International Airport",
    "country": "Thailand",
    "city": "Na Thon",
    "lat": 9.5478,
    "lon": 100.062,
    "kind": "hub"
  },
  {
    "code": "VTSP",
    "name": "Phuket International Airport",
    "country": "Thailand",
    "city": "Phuket",
    "lat": 8.1133,
    "lon": 98.3174,
    "kind": "hub"
  },
  {
    "code": "WPDL",
    "name": "Presidente Nicolau Lobato International Airport",
    "country": "Timor-Leste",
    "city": "Dili",
    "lat": -8.5466,
    "lon": 125.5245,
    "kind": "hub"
  },
  {
    "code": "WPOC",
    "name": "Oecusse Route of the Sandalwood International Airport",
    "country": "Timor-Leste",
    "city": "Oecussi-Ambeno",
    "lat": -9.1984,
    "lon": 124.3379,
    "kind": "hub"
  },
  {
    "code": "DXXX",
    "name": "Lomé–Tokoin International Airport",
    "country": "Togo",
    "city": "Lomé",
    "lat": 6.1656,
    "lon": 1.2545,
    "kind": "hub"
  },
  {
    "code": "NFTF",
    "name": "Fua'amotu International Airport",
    "country": "Tonga",
    "city": "Nuku'alofa",
    "lat": -21.2414,
    "lon": -175.1492,
    "kind": "hub"
  },
  {
    "code": "NFTV",
    "name": "Vava'u International Airport",
    "country": "Tonga",
    "city": "Vava'u Island",
    "lat": -18.5853,
    "lon": -173.962,
    "kind": "hub"
  },
  {
    "code": "TTPP",
    "name": "Piarco International Airport",
    "country": "Trinidad and Tobago",
    "city": "Port of Spain",
    "lat": 10.5954,
    "lon": -61.3376,
    "kind": "hub"
  },
  {
    "code": "TTCP",
    "name": "A.N.R. Robinson International Airport",
    "country": "Trinidad and Tobago",
    "city": "Scarborough",
    "lat": 11.1496,
    "lon": -60.8313,
    "kind": "hub"
  },
  {
    "code": "DTTJ",
    "name": "Djerba Zarzis International Airport",
    "country": "Tunisia",
    "city": "Mellita",
    "lat": 33.8737,
    "lon": 10.7773,
    "kind": "hub"
  },
  {
    "code": "DTTA",
    "name": "Tunis Carthage International Airport",
    "country": "Tunisia",
    "city": "Tunis",
    "lat": 36.851,
    "lon": 10.2272,
    "kind": "hub"
  },
  {
    "code": "LTAC",
    "name": "Esenboğa International Airport",
    "country": "Turkey",
    "city": "Ankara",
    "lat": 40.1281,
    "lon": 32.9951,
    "kind": "hub"
  },
  {
    "code": "LTAI",
    "name": "Antalya International Airport",
    "country": "Turkey",
    "city": "Antalya",
    "lat": 36.8987,
    "lon": 30.8005,
    "kind": "hub"
  },
  {
    "code": "LTBS",
    "name": "Dalaman International Airport",
    "country": "Turkey",
    "city": "Dalaman",
    "lat": 36.7131,
    "lon": 28.7925,
    "kind": "hub"
  },
  {
    "code": "LTBJ",
    "name": "Adnan Menderes International Airport",
    "country": "Turkey",
    "city": "Gaziemir",
    "lat": 38.2924,
    "lon": 27.157,
    "kind": "hub"
  },
  {
    "code": "LTFM",
    "name": "İstanbul Airport",
    "country": "Turkey",
    "city": "Istanbul",
    "lat": 41.2749,
    "lon": 28.7321,
    "kind": "hub"
  },
  {
    "code": "LTFJ",
    "name": "Istanbul Sabiha Gökçen International Airport",
    "country": "Turkey",
    "city": "Pendik, Istanbul",
    "lat": 40.8986,
    "lon": 29.3092,
    "kind": "hub"
  },
  {
    "code": "UTAA",
    "name": "Ashgabat International Airport",
    "country": "Turkmenistan",
    "city": "Ashgabat",
    "lat": 37.9868,
    "lon": 58.361,
    "kind": "hub"
  },
  {
    "code": "UTAT",
    "name": "Dashoguz International Airport",
    "country": "Turkmenistan",
    "city": "Daşoguz",
    "lat": 41.7599,
    "lon": 59.8362,
    "kind": "hub"
  },
  {
    "code": "UTAV",
    "name": "Türkmenabat International Airport",
    "country": "Turkmenistan",
    "city": "Türkmenabat",
    "lat": 38.9307,
    "lon": 63.564,
    "kind": "hub"
  },
  {
    "code": "UTAK",
    "name": "Turkmenbaşy International Airport",
    "country": "Turkmenistan",
    "city": "Turkmenbaşy",
    "lat": 40.0628,
    "lon": 53.0051,
    "kind": "primary"
  },
  {
    "code": "MBGT",
    "name": "JAGS McCartney International Airport",
    "country": "Turks and Caicos Islands",
    "city": "Cockburn Town",
    "lat": 21.4445,
    "lon": -71.1423,
    "kind": "primary"
  },
  {
    "code": "MBPV",
    "name": "Providenciales International Airport",
    "country": "Turks and Caicos Islands",
    "city": "Providenciales",
    "lat": 21.7737,
    "lon": -72.2683,
    "kind": "hub"
  },
  {
    "code": "NGFU",
    "name": "Funafuti International Airport",
    "country": "Tuvalu",
    "city": "Funafuti",
    "lat": -8.5239,
    "lon": 179.197,
    "kind": "primary"
  },
  {
    "code": "TIST",
    "name": "Cyril E. King Airport",
    "country": "U.S. Virgin Islands",
    "city": "Charlotte Amalie",
    "lat": 18.3371,
    "lon": -64.9772,
    "kind": "hub"
  },
  {
    "code": "TISX",
    "name": "Henry E. Rohlsen Airport",
    "country": "U.S. Virgin Islands",
    "city": "Christiansted",
    "lat": 17.7014,
    "lon": -64.8026,
    "kind": "primary"
  },
  {
    "code": "HUAR",
    "name": "Arua Airport",
    "country": "Uganda",
    "city": "Arua",
    "lat": 3.0492,
    "lon": 30.9117,
    "kind": "primary"
  },
  {
    "code": "HUEN",
    "name": "Entebbe International Airport",
    "country": "Uganda",
    "city": "Entebbe",
    "lat": 0.0424,
    "lon": 32.4435,
    "kind": "hub"
  },
  {
    "code": "UKLL",
    "name": "Lviv International Airport",
    "country": "Ukraine",
    "city": "Lviv",
    "lat": 49.8125,
    "lon": 23.9561,
    "kind": "hub"
  },
  {
    "code": "UKFF",
    "name": "Simferopol International Airport",
    "country": "Ukraine",
    "city": "Simferopol",
    "lat": 45.0522,
    "lon": 33.9751,
    "kind": "hub"
  },
  {
    "code": "UKLU",
    "name": "Uzhhorod International Airport",
    "country": "Ukraine",
    "city": "Uzhhorod",
    "lat": 48.6343,
    "lon": 22.2634,
    "kind": "hub"
  },
  {
    "code": "OMAA",
    "name": "Zayed International Airport",
    "country": "United Arab Emirates",
    "city": "Abu Dhabi",
    "lat": 24.441,
    "lon": 54.6492,
    "kind": "hub"
  },
  {
    "code": "OMAL",
    "name": "Al Ain International Airport",
    "country": "United Arab Emirates",
    "city": "Al Ain",
    "lat": 24.2617,
    "lon": 55.6092,
    "kind": "hub"
  },
  {
    "code": "OMDB",
    "name": "Dubai International Airport",
    "country": "United Arab Emirates",
    "city": "Dubai",
    "lat": 25.2498,
    "lon": 55.371,
    "kind": "hub"
  },
  {
    "code": "OMFJ",
    "name": "Fujairah International Airport",
    "country": "United Arab Emirates",
    "city": "Fujairah",
    "lat": 25.1084,
    "lon": 56.3281,
    "kind": "hub"
  },
  {
    "code": "OMSJ",
    "name": "Sharjah International Airport",
    "country": "United Arab Emirates",
    "city": "Sharjah",
    "lat": 25.3286,
    "lon": 55.5172,
    "kind": "hub"
  },
  {
    "code": "EGBB",
    "name": "Birmingham Airport",
    "country": "United Kingdom",
    "city": "Birmingham, West Midlands",
    "lat": 52.4539,
    "lon": -1.748,
    "kind": "hub"
  },
  {
    "code": "EGGD",
    "name": "Bristol Airport",
    "country": "United Kingdom",
    "city": "Bristol",
    "lat": 51.3823,
    "lon": -2.7164,
    "kind": "hub"
  },
  {
    "code": "EGPH",
    "name": "Edinburgh Airport",
    "country": "United Kingdom",
    "city": "Edinburgh",
    "lat": 55.9501,
    "lon": -3.3723,
    "kind": "hub"
  },
  {
    "code": "EGPF",
    "name": "Glasgow Airport",
    "country": "United Kingdom",
    "city": "Glasgow",
    "lat": 55.8719,
    "lon": -4.4331,
    "kind": "hub"
  },
  {
    "code": "EGNM",
    "name": "Leeds Bradford Airport",
    "country": "United Kingdom",
    "city": "Leeds, West Yorkshire",
    "lat": 53.8659,
    "lon": -1.6606,
    "kind": "hub"
  },
  {
    "code": "EGLL",
    "name": "London Heathrow Airport",
    "country": "United Kingdom",
    "city": "London",
    "lat": 51.4708,
    "lon": -0.4599,
    "kind": "hub"
  },
  {
    "code": "EGSS",
    "name": "London Stansted Airport",
    "country": "United Kingdom",
    "city": "London, Essex",
    "lat": 51.885,
    "lon": 0.235,
    "kind": "hub"
  },
  {
    "code": "EGGW",
    "name": "London Luton Airport",
    "country": "United Kingdom",
    "city": "Luton, Luton",
    "lat": 51.8747,
    "lon": -0.3683,
    "kind": "hub"
  },
  {
    "code": "EGCC",
    "name": "Manchester Airport",
    "country": "United Kingdom",
    "city": "Manchester, Greater Manchester",
    "lat": 53.3494,
    "lon": -2.2795,
    "kind": "hub"
  },
  {
    "code": "EGNT",
    "name": "Newcastle International Airport",
    "country": "United Kingdom",
    "city": "Newcastle upon Tyne, Tyne and Wear",
    "lat": 55.038,
    "lon": -1.6896,
    "kind": "hub"
  },
  {
    "code": "EGNX",
    "name": "East Midlands Airport",
    "country": "United Kingdom",
    "city": "Nottingham, Leicestershire",
    "lat": 52.8311,
    "lon": -1.3281,
    "kind": "hub"
  },
  {
    "code": "KATL",
    "name": "Hartsfield Jackson Atlanta International Airport",
    "country": "United States",
    "city": "Atlanta",
    "lat": 33.6367,
    "lon": -84.4281,
    "kind": "hub"
  },
  {
    "code": "KBOS",
    "name": "Boston Logan International Airport",
    "country": "United States",
    "city": "Boston",
    "lat": 42.362,
    "lon": -71.0079,
    "kind": "hub"
  },
  {
    "code": "KCLT",
    "name": "Charlotte Douglas International Airport",
    "country": "United States",
    "city": "Charlotte",
    "lat": 35.214,
    "lon": -80.9431,
    "kind": "hub"
  },
  {
    "code": "KORD",
    "name": "Chicago O'Hare International Airport",
    "country": "United States",
    "city": "Chicago",
    "lat": 41.9786,
    "lon": -87.9048,
    "kind": "hub"
  },
  {
    "code": "KDFW",
    "name": "Dallas Fort Worth International Airport",
    "country": "United States",
    "city": "Dallas-Fort Worth",
    "lat": 32.8968,
    "lon": -97.038,
    "kind": "hub"
  },
  {
    "code": "KDEN",
    "name": "Denver International Airport",
    "country": "United States",
    "city": "Denver",
    "lat": 39.86,
    "lon": -104.6738,
    "kind": "hub"
  },
  {
    "code": "KLAX",
    "name": "Los Angeles International Airport",
    "country": "United States",
    "city": "Los Angeles",
    "lat": 33.9425,
    "lon": -118.408,
    "kind": "hub"
  },
  {
    "code": "KMIA",
    "name": "Miami International Airport",
    "country": "United States",
    "city": "Miami",
    "lat": 25.796,
    "lon": -80.2897,
    "kind": "hub"
  },
  {
    "code": "KJFK",
    "name": "John F. Kennedy International Airport",
    "country": "United States",
    "city": "New York",
    "lat": 40.6394,
    "lon": -73.7793,
    "kind": "hub"
  },
  {
    "code": "KEWR",
    "name": "Newark Liberty International Airport",
    "country": "United States",
    "city": "Newark",
    "lat": 40.6894,
    "lon": -74.1705,
    "kind": "hub"
  },
  {
    "code": "KPHL",
    "name": "Philadelphia International Airport",
    "country": "United States",
    "city": "Philadelphia",
    "lat": 39.8719,
    "lon": -75.2411,
    "kind": "hub"
  },
  {
    "code": "KPHX",
    "name": "Phoenix Sky Harbor International Airport",
    "country": "United States",
    "city": "Phoenix",
    "lat": 33.4353,
    "lon": -112.0059,
    "kind": "hub"
  },
  {
    "code": "KSFO",
    "name": "San Francisco International Airport",
    "country": "United States",
    "city": "San Francisco",
    "lat": 37.6198,
    "lon": -122.3748,
    "kind": "hub"
  },
  {
    "code": "KSEA",
    "name": "Seattle–Tacoma International Airport",
    "country": "United States",
    "city": "Seattle",
    "lat": 47.4479,
    "lon": -122.3103,
    "kind": "hub"
  },
  {
    "code": "KIAD",
    "name": "Washington Dulles International Airport",
    "country": "United States",
    "city": "Washington",
    "lat": 38.9445,
    "lon": -77.4558,
    "kind": "hub"
  },
  {
    "code": "PWAK",
    "name": "Wake Island Airfield",
    "country": "United States Minor Outlying Islands",
    "city": "Wake Island",
    "lat": 19.2824,
    "lon": 166.6366,
    "kind": "primary"
  },
  {
    "code": "SUMU",
    "name": "Carrasco General Cesáreo L. Berisso International Airport",
    "country": "Uruguay",
    "city": "Ciudad de la Costa",
    "lat": -34.8356,
    "lon": -56.0265,
    "kind": "hub"
  },
  {
    "code": "SULS",
    "name": "Capitan Corbeta CA Curbelo International Airport",
    "country": "Uruguay",
    "city": "Punta del Este",
    "lat": -34.8551,
    "lon": -55.0943,
    "kind": "primary"
  },
  {
    "code": "UZSB",
    "name": "Bukhara International Airport",
    "country": "Uzbekistan",
    "city": "Bukhara",
    "lat": 39.7753,
    "lon": 64.4823,
    "kind": "hub"
  },
  {
    "code": "UZFN",
    "name": "Namangan International Airport",
    "country": "Uzbekistan",
    "city": "Namangan",
    "lat": 40.9846,
    "lon": 71.5578,
    "kind": "hub"
  },
  {
    "code": "UZNN",
    "name": "Nukus International Airport",
    "country": "Uzbekistan",
    "city": "Nukus",
    "lat": 42.4884,
    "lon": 59.6233,
    "kind": "hub"
  },
  {
    "code": "UZSS",
    "name": "Samarkand International Airport",
    "country": "Uzbekistan",
    "city": "Samarkand",
    "lat": 39.7018,
    "lon": 66.9815,
    "kind": "hub"
  },
  {
    "code": "UZTT",
    "name": "Tashkent International Airport",
    "country": "Uzbekistan",
    "city": "Tashkent",
    "lat": 41.2579,
    "lon": 69.2812,
    "kind": "hub"
  },
  {
    "code": "UZNU",
    "name": "Urgench International Airport",
    "country": "Uzbekistan",
    "city": "Urgench",
    "lat": 41.5827,
    "lon": 60.6434,
    "kind": "hub"
  },
  {
    "code": "NVSS",
    "name": "Santo Pekoa International Airport",
    "country": "Vanuatu",
    "city": "Luganville",
    "lat": -15.505,
    "lon": 167.22,
    "kind": "primary"
  },
  {
    "code": "NVVV",
    "name": "Bauerfield International Airport",
    "country": "Vanuatu",
    "city": "Port Vila",
    "lat": -17.6993,
    "lon": 168.32,
    "kind": "hub"
  },
  {
    "code": "SVBC",
    "name": "General José Antonio Anzoategui International Airport",
    "country": "Venezuela",
    "city": "Barcelona",
    "lat": 10.1111,
    "lon": -64.6922,
    "kind": "hub"
  },
  {
    "code": "SVPR",
    "name": "General Manuel Carlos Piar International Airport",
    "country": "Venezuela",
    "city": "Guyana City",
    "lat": 8.2885,
    "lon": -62.7604,
    "kind": "hub"
  },
  {
    "code": "SVMG",
    "name": "Del Caribe Santiago Mariño International Airport",
    "country": "Venezuela",
    "city": "Isla Margarita",
    "lat": 10.9126,
    "lon": -63.9666,
    "kind": "hub"
  },
  {
    "code": "SVMI",
    "name": "Maiquetía Simón Bolívar International Airport",
    "country": "Venezuela",
    "city": "Maiquetía",
    "lat": 10.6022,
    "lon": -66.9912,
    "kind": "hub"
  },
  {
    "code": "SVMC",
    "name": "La Chinita International Airport",
    "country": "Venezuela",
    "city": "Maracaibo",
    "lat": 10.5575,
    "lon": -71.7293,
    "kind": "hub"
  },
  {
    "code": "SVVA",
    "name": "Arturo Michelena International Airport",
    "country": "Venezuela",
    "city": "Valencia",
    "lat": 10.1497,
    "lon": -67.9284,
    "kind": "hub"
  },
  {
    "code": "VVDN",
    "name": "Da Nang International Airport",
    "country": "Vietnam",
    "city": "Da Nang",
    "lat": 16.0439,
    "lon": 108.199,
    "kind": "hub"
  },
  {
    "code": "VVCI",
    "name": "Cat Bi International Airport",
    "country": "Vietnam",
    "city": "Haiphong",
    "lat": 20.8174,
    "lon": 106.7243,
    "kind": "hub"
  },
  {
    "code": "VVNB",
    "name": "Noi Bai International Airport",
    "country": "Vietnam",
    "city": "Hanoi",
    "lat": 21.2212,
    "lon": 105.807,
    "kind": "hub"
  },
  {
    "code": "VVTS",
    "name": "Tan Son Nhat International Airport",
    "country": "Vietnam",
    "city": "Ho Chi Minh City",
    "lat": 10.8188,
    "lon": 106.652,
    "kind": "hub"
  },
  {
    "code": "VVCR",
    "name": "Cam Ranh International Airport / Cam Ranh Air Base",
    "country": "Vietnam",
    "city": "Nha Trang/nha Trang aiurportCam Ranh",
    "lat": 11.9982,
    "lon": 109.219,
    "kind": "hub"
  },
  {
    "code": "VVPQ",
    "name": "Phú Quốc International Airport",
    "country": "Vietnam",
    "city": "Phu Quoc Island",
    "lat": 10.1698,
    "lon": 103.9935,
    "kind": "hub"
  },
  {
    "code": "NLWW",
    "name": "Hihifo Airport",
    "country": "Wallis and Futuna",
    "city": "Wallis Island",
    "lat": -13.2394,
    "lon": -176.1986,
    "kind": "hub"
  },
  {
    "code": "GMMH",
    "name": "Dakhla Airport",
    "country": "Western Sahara (disputed territory)",
    "city": "Dakhla",
    "lat": 23.7183,
    "lon": -15.932,
    "kind": "hub"
  },
  {
    "code": "GMML",
    "name": "Laayoune Hassan I International Airport",
    "country": "Western Sahara (disputed territory)",
    "city": "El Aaiún",
    "lat": 27.1425,
    "lon": -13.2249,
    "kind": "hub"
  },
  {
    "code": "OYAA",
    "name": "Aden International Airport",
    "country": "Yemen",
    "city": "Aden",
    "lat": 12.8296,
    "lon": 45.03,
    "kind": "hub"
  },
  {
    "code": "OYRN",
    "name": "Riyan International Airport",
    "country": "Yemen",
    "city": "Mukalla",
    "lat": 14.6622,
    "lon": 49.3753,
    "kind": "hub"
  },
  {
    "code": "OYSN",
    "name": "Sanaa International Airport",
    "country": "Yemen",
    "city": "Sanaa",
    "lat": 15.4763,
    "lon": 44.2197,
    "kind": "hub"
  },
  {
    "code": "OYSY",
    "name": "Seiyun Hadhramaut International Airport",
    "country": "Yemen",
    "city": "Seiyun",
    "lat": 15.9659,
    "lon": 48.7882,
    "kind": "hub"
  },
  {
    "code": "FLHN",
    "name": "Harry Mwanga Nkumbula International Airport",
    "country": "Zambia",
    "city": "Livingstone",
    "lat": -17.8215,
    "lon": 25.8196,
    "kind": "hub"
  },
  {
    "code": "FLKK",
    "name": "Kenneth Kaunda International Airport",
    "country": "Zambia",
    "city": "Lusaka",
    "lat": -15.3308,
    "lon": 28.4527,
    "kind": "hub"
  },
  {
    "code": "FLMF",
    "name": "Mfuwe International Airport",
    "country": "Zambia",
    "city": "Mfuwe",
    "lat": -13.2589,
    "lon": 31.9366,
    "kind": "hub"
  },
  {
    "code": "FLSK",
    "name": "Simon Mwansa Kapwepwe International Airport",
    "country": "Zambia",
    "city": "Ndola",
    "lat": -12.9651,
    "lon": 28.5156,
    "kind": "hub"
  },
  {
    "code": "FVJN",
    "name": "Joshua Mqabuko Nkomo International Airport",
    "country": "Zimbabwe",
    "city": "Bulawayo",
    "lat": -20.0163,
    "lon": 28.6229,
    "kind": "hub"
  },
  {
    "code": "FVRG",
    "name": "Robert Gabriel Mugabe International Airport",
    "country": "Zimbabwe",
    "city": "Harare",
    "lat": -17.9318,
    "lon": 31.0928,
    "kind": "hub"
  },
  {
    "code": "FVFA",
    "name": "Victoria Falls International Airport",
    "country": "Zimbabwe",
    "city": "Victoria Falls",
    "lat": -18.0974,
    "lon": 25.8369,
    "kind": "hub"
  }
]

export const AIRPORT_COUNTRIES: string[] = [
  ...new Set(AIRPORTS.map((a) => a.country)),
].sort((a, b) => a.localeCompare(b))

export function airportsForCountry(country: string): Airport[] {
  return AIRPORTS.filter((a) => a.country === country).sort((a, b) =>
    a.city.localeCompare(b.city),
  )
}

export function findAirport(code: string): Airport | undefined {
  return AIRPORTS.find((a) => a.code === code)
}

export function airportLabel(airport: Airport): string {
  return `${airport.city} (${airport.code})`
}

/** Short name for menus: strip trailing "Airport" / "International Airport" noise when possible. */
export function airportShortName(airport: Airport): string {
  return airport.name
    .replace(/\s+International Airport$/i, '')
    .replace(/\s+Airport$/i, '')
    .trim()
}

export function filterAirports(airports: Airport[], query: string): Airport[] {
  const q = query.trim().toLowerCase()
  if (!q) return airports
  return airports.filter((airport) => {
    const hay = `${airport.city} ${airport.code} ${airport.name} ${airport.country}`.toLowerCase()
    return hay.includes(q)
  })
}

export function filterCountries(countries: string[], query: string): string[] {
  const q = query.trim().toLowerCase()
  if (!q) return countries
  return countries.filter((country) => country.toLowerCase().includes(q))
}
