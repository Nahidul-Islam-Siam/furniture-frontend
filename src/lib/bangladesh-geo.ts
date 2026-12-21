// All 64 Districts of Bangladesh with Divisions, Zones, and Upazilas / Thanas / Areas

export interface DistrictInfo {
  name: string;
  division: string;
  zone: "inside_dhaka" | "sub_dhaka" | "outside_dhaka";
  thanas: string[];
}

export const BANGLADESH_DISTRICTS: Record<string, DistrictInfo> = {
  // === DHAKA DIVISION (13 Districts) ===
  Dhaka: {
    name: "Dhaka",
    division: "Dhaka",
    zone: "inside_dhaka",
    thanas: [
      "Dhanmondi", "Gulshan", "Banani", "Uttara", "Mirpur", "Mohammadpur",
      "Badda", "North Badda", "Satarkul", "Bashundhara", "Baridhara", "Nikunja",
      "Motijheel", "Khilgaon", "Malibagh", "Rampura", "Paltan", "Shahbagh",
      "Tejgaon", "Mohakhali", "Farmgate", "Lalbagh", "Jatrabari", "Demra",
      "Hazaribagh", "Kafrul", "Cantonment", "Adabor", "Shyamoli", "Khilkhet",
      "Wari", "Sutrapur", "Kotwali", "Mugda", "Sabujbagh", "Kamrangirchar",
      "Pallabi", "Rupnagar", "Shah Ali", "Turag", "Uttarkhan", "Dakshinkhan",
      "Savar", "Ashulia", "Dhamrai", "Keraniganj", "Nawabganj", "Dohar"
    ],
  },
  Gazipur: {
    name: "Gazipur",
    division: "Dhaka",
    zone: "sub_dhaka",
    thanas: [
      "Gazipur Sadar", "Tongi", "Board Bazar", "Joydebpur", "Konabari",
      "Kashimpur", "Pubail", "Kaliakair", "Kapasia", "Sreepur", "Kaliganj", "Rajendrapur"
    ],
  },
  Narayanganj: {
    name: "Narayanganj",
    division: "Dhaka",
    zone: "sub_dhaka",
    thanas: [
      "Narayanganj Sadar", "Fatullah", "Siddhirganj", "Bandar", "Sonargaon",
      "Araihazar", "Rupganj", "Bhulta", "Kanchpur", "Chashara"
    ],
  },
  Narsingdi: {
    name: "Narsingdi",
    division: "Dhaka",
    zone: "sub_dhaka",
    thanas: ["Narsingdi Sadar", "Madhabdi", "Palash", "Ghorashal", "Shibpur", "Raipura", "Monohardi", "Belabo"],
  },
  Manikganj: {
    name: "Manikganj",
    division: "Dhaka",
    zone: "sub_dhaka",
    thanas: ["Manikganj Sadar", "Saturia", "Singair", "Shivalaya", "Harirampur", "Ghior", "Daulatpur"],
  },
  Munshiganj: {
    name: "Munshiganj",
    division: "Dhaka",
    zone: "sub_dhaka",
    thanas: ["Munshiganj Sadar", "Gazaria", "Tongibari", "Sirajdikhan", "Lohajang", "Sreenagar", "Mawa"],
  },
  Tangail: {
    name: "Tangail",
    division: "Dhaka",
    zone: "outside_dhaka",
    thanas: [
      "Tangail Sadar", "Mirzapur", "Kalihati", "Ghatail", "Sakhipur",
      "Madhupur", "Basail", "Bhuapur", "Delduar", "Dhanbari", "Gopalpur", "Nagarpur"
    ],
  },
  Kishoreganj: {
    name: "Kishoreganj",
    division: "Dhaka",
    zone: "outside_dhaka",
    thanas: [
      "Kishoreganj Sadar", "Bhairab", "Bajitpur", "Kuliarchar", "Karimganj",
      "Katiadi", "Hossainpur", "Pakundia", "Tarail", "Itna", "Mithamain", "Austagram", "Nikli"
    ],
  },
  Faridpur: {
    name: "Faridpur",
    division: "Dhaka",
    zone: "outside_dhaka",
    thanas: [
      "Faridpur Sadar", "Bhanga", "Boalmari", "Alfadanga", "Madhukhali",
      "Nagarkanda", "Sadarpur", "Charbhadrasan", "Saltha"
    ],
  },
  Gopalganj: {
    name: "Gopalganj",
    division: "Dhaka",
    zone: "outside_dhaka",
    thanas: ["Gopalganj Sadar", "Kashiani", "Kotalipara", "Muksudpur", "Tungipara"],
  },
  Madaripur: {
    name: "Madaripur",
    division: "Dhaka",
    zone: "outside_dhaka",
    thanas: ["Madaripur Sadar", "Kalkini", "Rajoir", "Shibchar", "Dasar"],
  },
  Rajbari: {
    name: "Rajbari",
    division: "Dhaka",
    zone: "outside_dhaka",
    thanas: ["Rajbari Sadar", "Goalanda", "Pangsha", "Baliakandi", "Kalukhali"],
  },
  Shariatpur: {
    name: "Shariatpur",
    division: "Dhaka",
    zone: "outside_dhaka",
    thanas: ["Shariatpur Sadar", "Bhedarganj", "Damudya", "Gosairhat", "Naria", "Zajira"],
  },

  // === CHATTOGRAM DIVISION (11 Districts) ===
  Chattogram: {
    name: "Chattogram",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: [
      "Agrabad", "GEC", "Nasirabad", "Panchlaish", "Kotwali", "Khulshi",
      "Halishahar", "Bakolia", "Chandgaon", "Pahartali", "Double Mooring",
      "Bayezid", "Patenga", "Chawkbazar", "Akbar Shah", "EPZ", "Sadarghat",
      "Hathazari", "Sitakunda", "Mirsharai", "Patiya", "Raozan", "Fatikchhari",
      "Anwara", "Boalkhali", "Chandanaish", "Lohagara", "Rangunia", "Satkania",
      "Banshkhali", "Sandwip", "Karnaphuli"
    ],
  },
  CoxsBazar: {
    name: "Cox's Bazar",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: ["Cox's Bazar Sadar", "Chakaria", "Teknaf", "Ramu", "Ukhia", "Maheshkhali", "Pekua", "Kutubdia", "Eidgaon"],
  },
  Cumilla: {
    name: "Cumilla",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: [
      "Cumilla Sadar (Kotwali)", "EPZ", "Kandirpar", "Sadar Dakshin", "Chandina",
      "Debidwar", "Burichang", "Laksam", "Barura", "Brahmanpara", "Chauddagram",
      "Daudkandi", "Homna", "Meghna", "Monohorgonj", "Muradnagar", "Nangalkot", "Titas", "Lalmai"
    ],
  },
  Feni: {
    name: "Feni",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: ["Feni Sadar", "Daganbhuiyan", "Chhagalnaiya", "Parshuram", "Fulgazi", "Sonagazi"],
  },
  Noakhali: {
    name: "Noakhali",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: [
      "Noakhali Sadar (Maijdee)", "Begumganj", "Chowmuhani", "Senbagh",
      "Chatkhil", "Companiganj", "Hatiya", "Kabirhat", "Sonaimuri", "Subarnachar"
    ],
  },
  Brahmanbaria: {
    name: "Brahmanbaria",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: [
      "Brahmanbaria Sadar", "Ashuganj", "Sarail", "Kasba", "Nabinagar",
      "Bancharampur", "Akhaura", "Nasirnagar", "Bijoynagar"
    ],
  },
  Chandpur: {
    name: "Chandpur",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: ["Chandpur Sadar", "Faridganj", "Haimchar", "Hajiganj", "Kachua", "Matlab Dakshin", "Matlab Uttar", "Shahrasti"],
  },
  Lakshmipur: {
    name: "Lakshmipur",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: ["Lakshmipur Sadar", "Raipur", "Ramganj", "Ramgati", "Kamalnagar"],
  },
  Rangamati: {
    name: "Rangamati",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: [
      "Rangamati Sadar", "Kaptai", "Baghaichhari", "Barkal", "Kawkhali",
      "Belaichhari", "Juraichhari", "Langadu", "Naniarchar", "Rajasthali"
    ],
  },
  Bandarban: {
    name: "Bandarban",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: ["Bandarban Sadar", "Lama", "Alikadam", "Naikhongchhari", "Rowangchhari", "Ruma", "Thanchi"],
  },
  Khagrachhari: {
    name: "Khagrachhari",
    division: "Chattogram",
    zone: "outside_dhaka",
    thanas: ["Khagrachhari Sadar", "Dighinala", "Lakshmichhari", "Mahalchhari", "Manikchhari", "Matiranga", "Panchhari", "Ramgarh", "Guimara"],
  },

  // === SYLHET DIVISION (4 Districts) ===
  Sylhet: {
    name: "Sylhet",
    division: "Sylhet",
    zone: "outside_dhaka",
    thanas: [
      "Sylhet Sadar", "Amberkhana", "Zindabazar", "Shahjalal Upashahar",
      "South Surma", "Beanibazar", "Golapganj", "Zakiganj", "Bishwanath",
      "Companiganj", "Fenchuganj", "Gowainghat", "Jaintiapur", "Kanaighat", "Osmani Nagar", "Balaganj"
    ],
  },
  Moulvibazar: {
    name: "Moulvibazar",
    division: "Sylhet",
    zone: "outside_dhaka",
    thanas: ["Moulvibazar Sadar", "Sreemangal", "Kulaura", "Barlekha", "Kamalganj", "Rajnagar", "Juri"],
  },
  Habiganj: {
    name: "Habiganj",
    division: "Sylhet",
    zone: "outside_dhaka",
    thanas: ["Habiganj Sadar", "Ajmiriganj", "Bahubal", "Baniyachong", "Chunarughat", "Lakhai", "Madhabpur", "Nabiganj", "Shaistaganj"],
  },
  Sunamganj: {
    name: "Sunamganj",
    division: "Sylhet",
    zone: "outside_dhaka",
    thanas: [
      "Sunamganj Sadar", "Chhatak", "Jagannathpur", "Derai", "Dharmapasha",
      "Dowarabazar", "Jamalganj", "Sullah", "Tahirpur", "Bishwamvarpur", "Shantiganj", "Madhyanagar"
    ],
  },

  // === RAJSHAHI DIVISION (8 Districts) ===
  Rajshahi: {
    name: "Rajshahi",
    division: "Rajshahi",
    zone: "outside_dhaka",
    thanas: [
      "Boalia", "Rajpara", "Motihar", "Shah Makhdum", "Paba", "Godagari",
      "Tanore", "Bagmara", "Bagha", "Charghat", "Durgapur", "Mohanpur", "Puthia"
    ],
  },
  Bogura: {
    name: "Bogura",
    division: "Rajshahi",
    zone: "outside_dhaka",
    thanas: [
      "Bogura Sadar", "Sherpur", "Shibganj", "Gabtali", "Shajahanpur", "Dhunat",
      "Adamdighi", "Dupchanchia", "Kahaloo", "Nandigram", "Sariakandi", "Sonatala"
    ],
  },
  Pabna: {
    name: "Pabna",
    division: "Rajshahi",
    zone: "outside_dhaka",
    thanas: ["Pabna Sadar", "Ishwardi", "Sujanagar", "Chatmohar", "Bera", "Santhia", "Atgharia", "Bhangura", "Faridpur"],
  },
  Sirajganj: {
    name: "Sirajganj",
    division: "Rajshahi",
    zone: "outside_dhaka",
    thanas: ["Sirajganj Sadar", "Belkuchi", "Chauhali", "Kamarkhanda", "Kazipur", "Raiganj", "Shahjadpur", "Tarash", "Ullapara"],
  },
  Natore: {
    name: "Natore",
    division: "Rajshahi",
    zone: "outside_dhaka",
    thanas: ["Natore Sadar", "Bagatipara", "Baraigram", "Gurudaspur", "Lalpur", "Singra", "Naldanga"],
  },
  Naogaon: {
    name: "Naogaon",
    division: "Rajshahi",
    zone: "outside_dhaka",
    thanas: [
      "Naogaon Sadar", "Atrai", "Badalgachhi", "Dhamoirhat", "Manda",
      "Mohadevpur", "Niamatpur", "Patnitala", "Porsha", "Raninagar", "Sapahar"
    ],
  },
  Chapainawabganj: {
    name: "Chapainawabganj",
    division: "Rajshahi",
    zone: "outside_dhaka",
    thanas: ["Chapainawabganj Sadar", "Bholahat", "Gomastapur", "Nachole", "Shibganj"],
  },
  Joypurhat: {
    name: "Joypurhat",
    division: "Rajshahi",
    zone: "outside_dhaka",
    thanas: ["Joypurhat Sadar", "Akkelpur", "Kalai", "Khetlal", "Panchbibi"],
  },

  // === KHULNA DIVISION (10 Districts) ===
  Khulna: {
    name: "Khulna",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: [
      "Khulna Sadar", "Sonadanga", "Khalishpur", "Daulatpur", "Khan Jahan Ali",
      "Rupsha", "Dumuria", "Batiaghata", "Dacope", "Dighalia", "Koyra", "Paikgachha", "Phultala", "Terokhada"
    ],
  },
  Jashore: {
    name: "Jashore",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: [
      "Kotwali (Jashore)", "Jhikargachha", "Sharsha", "Benapole", "Manirampur",
      "Abhaynagar", "Keshabpur", "Bagherpara", "Chaugachha"
    ],
  },
  Kushtia: {
    name: "Kushtia",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: ["Kushtia Sadar", "Kumarkhali", "Bheramara", "Mirpur", "Daulatpur", "Khoksa"],
  },
  Satkhira: {
    name: "Satkhira",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: ["Satkhira Sadar", "Assasuni", "Debhata", "Kalaroa", "Kaliganj", "Shyamnagar", "Tala"],
  },
  Bagerhat: {
    name: "Bagerhat",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: ["Bagerhat Sadar", "Chitalmari", "Fakirhat", "Kachua", "Mollahat", "Mongla", "Morrelganj", "Rampal", "Sarankhola"],
  },
  Jhenaidah: {
    name: "Jhenaidah",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: ["Jhenaidah Sadar", "Harinakunda", "Kaliganj", "Kotchandpur", "Maheshpur", "Shailkupa"],
  },
  Chuadanga: {
    name: "Chuadanga",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: ["Chuadanga Sadar", "Alamdanga", "Damurhuda", "Jibannagar"],
  },
  Magura: {
    name: "Magura",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: ["Magura Sadar", "Mohammadpur", "Shalikha", "Sreepur"],
  },
  Meherpur: {
    name: "Meherpur",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: ["Meherpur Sadar", "Gangni", "Mujibnagar"],
  },
  Narail: {
    name: "Narail",
    division: "Khulna",
    zone: "outside_dhaka",
    thanas: ["Narail Sadar", "Kalia", "Lohagara"],
  },

  // === BARISHAL DIVISION (6 Districts) ===
  Barishal: {
    name: "Barishal",
    division: "Barishal",
    zone: "outside_dhaka",
    thanas: [
      "Kotwali (Barishal)", "Airport", "Kawnia", "Bandar", "Bakerganj",
      "Babuganj", "Gournadi", "Agailjhara", "Banaripara", "Hizla", "Mehendiganj", "Muladi", "Wazirpur"
    ],
  },
  Patuakhali: {
    name: "Patuakhali",
    division: "Barishal",
    zone: "outside_dhaka",
    thanas: ["Patuakhali Sadar", "Bauphal", "Dashmina", "Dumki", "Galachipa", "Kalapara", "Kuakata", "Mirzaganj", "Rangabali"],
  },
  Bhola: {
    name: "Bhola",
    division: "Barishal",
    zone: "outside_dhaka",
    thanas: ["Bhola Sadar", "Borhanuddin", "Char Fasson", "Daulatkhan", "Lalmohan", "Manpura", "Tazumuddin"],
  },
  Pirojpur: {
    name: "Pirojpur",
    division: "Barishal",
    zone: "outside_dhaka",
    thanas: ["Pirojpur Sadar", "Bhandaria", "Kawkhali", "Mathbaria", "Nazirpur", "Nesarabad", "Indurkani"],
  },
  Barguna: {
    name: "Barguna",
    division: "Barishal",
    zone: "outside_dhaka",
    thanas: ["Barguna Sadar", "Amtali", "Bamna", "Betagi", "Patharghata", "Taltali"],
  },
  Jhalokati: {
    name: "Jhalokati",
    division: "Barishal",
    zone: "outside_dhaka",
    thanas: ["Jhalokati Sadar", "Kathalia", "Nalchity", "Rajapur"],
  },

  // === RANGPUR DIVISION (8 Districts) ===
  Rangpur: {
    name: "Rangpur",
    division: "Rangpur",
    zone: "outside_dhaka",
    thanas: [
      "Kotwali (Rangpur)", "Mahi Ganj", "Tajhat", "Pirgachha", "Badarganj",
      "Mithapukur", "Gangachhara", "Kaunia", "Pirganj", "Taraganj"
    ],
  },
  Dinajpur: {
    name: "Dinajpur",
    division: "Rangpur",
    zone: "outside_dhaka",
    thanas: [
      "Dinajpur Sadar", "Birampur", "Birganj", "Biral", "Bochaganj", "Chirirbandar",
      "Phulbari", "Ghoraghat", "Hakimpur (Hili)", "Kaharole", "Khansama", "Nawabganj", "Parbatipur"
    ],
  },
  Gaibandha: {
    name: "Gaibandha",
    division: "Rangpur",
    zone: "outside_dhaka",
    thanas: ["Gaibandha Sadar", "Fulchhari", "Gobindaganj", "Palashbari", "Sadullapur", "Sughatta", "Sundarganj"],
  },
  Kurigram: {
    name: "Kurigram",
    division: "Rangpur",
    zone: "outside_dhaka",
    thanas: ["Kurigram Sadar", "Bhurungamari", "Char Rajibpur", "Chilmari", "Phulbari", "Nageshwari", "Rajarhat", "Raomari", "Ulipur"],
  },
  Lalmonirhat: {
    name: "Lalmonirhat",
    division: "Rangpur",
    zone: "outside_dhaka",
    thanas: ["Lalmonirhat Sadar", "Aditmari", "Hatibandha", "Kaliganj", "Patgram"],
  },
  Nilphamari: {
    name: "Nilphamari",
    division: "Rangpur",
    zone: "outside_dhaka",
    thanas: ["Nilphamari Sadar", "Saidpur", "Dimla", "Domar", "Jaldhaka", "Kishoreganj"],
  },
  Panchagarh: {
    name: "Panchagarh",
    division: "Rangpur",
    zone: "outside_dhaka",
    thanas: ["Panchagarh Sadar", "Atwari", "Boda", "Debiganj", "Tetulia"],
  },
  Thakurgaon: {
    name: "Thakurgaon",
    division: "Rangpur",
    zone: "outside_dhaka",
    thanas: ["Thakurgaon Sadar", "Baliadangi", "Haripur", "Pirganj", "Ranisankail"],
  },

  // === MYMENSINGH DIVISION (4 Districts) ===
  Mymensingh: {
    name: "Mymensingh",
    division: "Mymensingh",
    zone: "outside_dhaka",
    thanas: [
      "Kotwali (Mymensingh)", "Trishal", "Muktagachha", "Bhaluka", "Gafargaon",
      "Ishwarganj", "Dhobaura", "Fulbaria", "Gauripur", "Haluaghat", "Nandail", "Phulpur", "Tara Khanda"
    ],
  },
  Jamalpur: {
    name: "Jamalpur",
    division: "Mymensingh",
    zone: "outside_dhaka",
    thanas: ["Jamalpur Sadar", "Bakshiganj", "Dewanganj", "Islampur", "Madarganj", "Melandaha", "Sarishabari"],
  },
  Netrokona: {
    name: "Netrokona",
    division: "Mymensingh",
    zone: "outside_dhaka",
    thanas: [
      "Netrokona Sadar", "Atpara", "Barhatta", "Durgapur", "Khaliajuri",
      "Kalmakanda", "Kendua", "Madan", "Mohanganj", "Purbadhala"
    ],
  },
  Sherpur: {
    name: "Sherpur",
    division: "Mymensingh",
    zone: "outside_dhaka",
    thanas: ["Sherpur Sadar", "Jhenaigati", "Nakla", "Nalitabari", "Sreebardi"],
  },
};

export const ALL_DISTRICT_NAMES = Object.keys(BANGLADESH_DISTRICTS);
