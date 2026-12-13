// Stavke su prepisane iz dostavljenog cenovnika. Redosled kolona je ID, naziv, cena u RSD i jedinica.
export const menu = [
  { title: "Doručak", type: "food", items: [
    [68, "Doručak kuće 1", 400], [69, "Doručak kuće 2", 400],
    [70, "Omlet sa šunkom", 320], [71, "Omlet sa slaninom", 320], [72, "Kačamak", 280]
  ] },
  { title: "Predjela i topla predjela", type: "food", items: [
    [131, "Predjelo M", 800], [141, "Predjelo V", 1800], [91, "Predjelo 2", 1800],
    [104, "Hladno predjelo", 1700], [150, "Njeguški pršut", 300, "100 g"],
    [168, "Pihtije", 1000, "1 kg"], [101, "Švargla", 1000, "1 kg"],
    [40, "Mala čorba", 250], [39, "Velika čorba", 330],
    [43, "Sarmice", 450, "porcija"], [44, "Sarmice", 150, "komad"]
  ] },
  { title: "Roštilj", type: "food", items: [
    [45, "Roštilj", 1800, "1 kg"], [59, "Ćevap", 70], [60, "Ćevap na kajmaku", 90],
    [61, "Punjena pljeskavica", 800], [62, "Gurmanska pljeskavica", 800], [63, "Velika pljeskavica", 700],
    [64, "Pileći batak", 700, "porcija"], [105, "Pileći batak", 400, "pola porcije"],
    [85, "Pileća krilca", 600], [153, "Pileća krilca za poneti", 600], [148, "Pileća krilca", 700, "1 kg"],
    [110, "Pileće belo", 700], [123, "Pileći ražnjići", 700], [162, "Dimljeni pileći batak", 800],
    [65, "Svinjski vrat", 2400, "1 kg"], [138, "Dimljeni vrat", 3000, "1 kg"],
    [66, "Kobasice", 2000, "1 kg"], [154, "Roštiljska slanina", 1500, "1 kg"],
    [100, "Pečurke na žaru", 350], [152, "Svinjski ražnjić", 2100, "1 kg"],
    [130, "Karađorđeva M", 800], [136, "Vešalica", 800]
  ] },
  { title: "Pečenje i specijaliteti", type: "food", items: [
    [46, "Praseće pečenje", 2000], [47, "Jagnjeće pečenje", 2800], [165, "Pečeno pile", 1400],
    [82, "Svinjska glava", 600], [93, "Zadnja svinjska nogica", 200], [94, "Prednja svinjska nogica", 140],
    [99, "Jagnjeća nogica", 180], [167, "Džigerica", 450], [115, "Juneći repovi u saču", 2400],
    [124, "Juneća glava sa škembićima", 1000], [166, "Kupus iz zemljanog lonca", 600]
  ] },
  { title: "Kuvana jela i obroci", type: "food", items: [
    [76, "Pasulj", 350], [77, "Grašak", 350], [78, "Krompir paprikaš", 350],
    [79, "Gulaš", 600], [80, "Radnički obrok 1", 400], [81, "Kupus iz zemljanog lonca", 500],
    [120, "Sarma obrok", 350], [155, "Musaka", 400], [157, "Lanč paket", 750]
  ] },
  { title: "Riba", type: "food", items: [
    [67, "Pastrmka", 2500, "1 kg"], [96, "Šaran", 2500, "1 kg"],
    [117, "Oslić", 1500, "1 kg"], [102, "Oslić", 1700, "1 kg"], [146, "Girice", 1000, "1 kg"]
  ] },
  { title: "Salate i prilozi", type: "food", items: [
    [86, "Šopska salata", 250], [98, "Grčka salata", 280], [145, "Srpska salata", 220],
    [95, "Mešana salata", 200], [54, "Zelena salata", 160], [140, "Krompir salata", 200],
    [48, "Kiseli kupus", 200], [49, "Kupus", 200], [50, "Paradajz", 200], [51, "Krastavac", 180],
    [52, "Paradajz sa sirom", 230], [55, "Ljuta papričica", 90],
    [56, "Cvekla", 180], [57, "Belolučana paprika", 220], [58, "Turšija", 200],
    [87, "Sir", 200], [88, "Kajmak", 300], [84, "Pomfrit", 190],
    [41, "Lepinja", 70], [42, "Lepinja sa začinima", 80], [144, "Velika lepinja", 100], [139, "Proja", 30]
  ] },
  { title: "Palačinke, kolači i pite", type: "food", items: [
    [73, "Palačinka sa kremom i plazmom", 280], [74, "Palačinka sa džemom", 280],
    [75, "Palačinka sa šećerom i orasima", 300], [142, "Palačinke sa medom i orasima", 300],
    [163, "Kolači", 1600], [164, "Pite", 1500, "1 kg"]
  ] },
  { title: "Kafa i topli napici", type: "drink", items: [
    [1, "Domaća kafa", 100], [2, "Espreso sa mlekom", 180], [3, "Espreso bez mleka", 150],
    [4, "Neskafa 2 u 1", 110], [5, "Neskafa 3 u 1", 110], [23, "Čaj", 100],
    [24, "Topli nes", 200], [119, "Kakao", 120], [147, "Kapućino", 180],
    [25, "Kuvana rakija", 200], [122, "Kuvano vino", 220], [126, "Malo kuvano vino", 120]
  ] },
  { title: "Bezalkoholna pića i voda", type: "drink", items: [
    [30, "Coca-Cola", 200], [31, "Fanta", 200], [32, "Biter lemon", 200], [33, "Cockta", 200],
    [34, "Negazirani sok", 210], [97, "Limunada", 200], [109, "Ceđena pomorandža", 250],
    [113, "Kvas", 180], [116, "Guarana", 220], [135, "Tonik", 200], [159, "Čaša jogurta", 100],
    [35, "Kisela voda", 250, "1 l"], [36, "Čaša kisele vode", 70], [37, "Negazirana voda", 170],
    [38, "Gazirana voda", 170]
  ] },
  { title: "Pivo i sajder", type: "drink", items: [
    [6, "Jelen", 170], [7, "Zaječarsko", 170], [8, "Tuborg", 170, "0,5 l"],
    [9, "Nikšićko", 200, "0,33 l"], [10, "Tuborg", 210, "0,33 l"], [11, "Bavaria", 220],
    [12, "Heineken", 200, "0,4 l"], [90, "Nikšićko", 170, "0,5 l"], [106, "Heineken", 250, "0,25 l"],
    [111, "Staropramen", 160], [132, "Niško pivo", 150, "0,33 l"], [134, "Somersby", 250]
  ] },
  { title: "Vino i aperitivi", type: "drink", items: [
    [26, "Špricer", 150], [27, "Tikveš Smederevka", 1200, "1 l"], [28, "Nameštaj", 375, "0,25 l"],
    [29, "Čaša vina", 150], [83, "Vermut", 150], [107, "Blatina", 2000],
    [112, "Tikveš Temjanika", 1800, "0,7 l"], [114, "Chardonnay Plantaže", 2000],
    [118, "Temjanika, čaša", 160, "0,1 l"], [128, "Temjanika, čaša", 380, "0,2 l"],
    [161, "Roze", 1400, "0,7 l"], [127, "Tikveš roze", 1200, "1 l"], [121, "Žuti cvet", 300, "0,2 l"],
    [149, "Vranac Plantaže", 300, "0,2 l"], [156, "Vranac Pro Corde", 1800, "0,7 l"]
  ] },
  { title: "Rakije i žestoka pića", type: "drink", items: [
    [13, "Domaća rakija", 100], [14, "Vinjak", 120], [103, "Vinjak 5", 160],
    [15, "Viljamovka Takovo", 180], [17, "Viljamovka Takovo", 250],
    [16, "Dunja", 250], [108, "Rakija od kajsije", 250], [143, "Medovača", 200],
    [18, "Stomaklija", 120], [19, "Pelinkovac", 150], [20, "Mastika", 150],
    [21, "Loza", 150], [22, "Votka", 150], [160, "Johnnie Walker", 200],
    [129, "Johnnie Walker Red", 250], [151, "Ballantine’s", 220], [89, "Viski", 190],
    [158, "Viski", 250], [92, "Džin tonik", 150], [137, "Džin tonik", 180]
  ] }
];

// Izostavljene interne stavke: 53 (Šopska, 0 din; javna stavka 86 ima cenu),
// 125 (cigarete, 1 din) i 133 (isti naziv, mera i cena kao 132).
