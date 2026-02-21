
export const SURABAYA_DISTRICTS = [
  "Asemrowo", "Benowo", "Bubutan", "Bulak", "Dukuh Pakis", "Gayungan", "Genteng", 
  "Gubeng", "Gunung Anyar", "Jambangan", "Karangpilang", "Kenjeran", "Krembangan", 
  "Lakarsantri", "Mulyorejo", "Pabean Cantikan", "Pakal", "Rungkut", "Sambikerep", 
  "Sawahan", "Semampir", "Simokerto", "Sukolilo", "Sukomanunggal", "Tambaksari", 
  "Tegalsari", "Tenggilis Mejoyo", "Tandes", "Wiyung", "Wonocolo", "Wonokromo"
];

export const SURABAYA_VILLAGES: Record<string, string[]> = {
  "Asemrowo": ["Asemrowo", "Genting Kalianak", "Tambak Sarioso"],
  "Benowo": ["Benowo", "Kandangan", "Sememi", "Tambak Oso Wilangun"],
  "Bubutan": ["Alun-Alun Contong", "Bubutan", "Gundih", "Jepara", "Tembok Dukuh"],
  "Bulak": ["Bulak", "Kedung Cowek", "Kenjeran", "Sukolilo Baru"],
  "Dukuh Pakis": ["Dukuh Kupang", "Dukuh Pakis", "Gunung Sari", "Pradah Kalikendal"],
  "Gayungan": ["Dukuh Menanggal", "Gayungan", "Ketintang", "Menanggal"],
  "Genteng": ["Genteng", "Kapasari", "Ketabang", "Peneleh"],
  "Gubeng": ["Airlangga", "Baratajaya", "Gubeng", "Kertajaya", "Mojo", "Pucang Sewu"],
  "Gunung Anyar": ["Gunung Anyar", "Gunung Anyar Tambak", "Rungkut Menanggal", "Rungkut Tengah"],
  "Jambangan": ["Jambangan", "Karah", "Kebonsari", "Pagesangan"],
  "Karangpilang": ["Karangpilang", "Kedurus", "Kebraon", "Warugunung"],
  "Kenjeran": ["Bulak Banteng", "Sidotopo Wetan", "Tanah Kali Kedinding", "Tambak Wedi"],
  "Krembangan": ["Dupak", "Kemayoran", "Krembangan Selatan", "Krembangan Utara", "Morokrembangan"],
  "Lakarsantri": ["Bangkingan", "Jeruk", "Lakarsantri", "Lidah Kulon", "Lidah Wetan", "Sumur Welut"],
  "Mulyorejo": ["Kalijudan", "Kejawan Putih Tambak", "Kalisari", "Manyar Sabrangan", "Mulyorejo"],
  "Pabean Cantikan": ["Bongkaran", "Krembangan Utara", "Nyamplungan", "Perak Barat"],
  "Pakal": ["Babat Jerawat", "Benowo", "Pakal", "Sumberejo"],
  "Rungkut": ["Kali Rungkut", "Kedung Baruk", "Medokan Ayu", "Penjaringan Sari", "Rungkut Kidul"],
  "Sambikerep": ["Bringin", "Lontar", "Made", "Sambikerep"],
  "Sawahan": ["Banyu Urip", "Kupang Krajan", "Pakis", "Petemon", "Putat Jaya", "Sawahan"],
  "Semampir": ["Ampel", "Pegirian", "Sidotopo", "Ujung"],
  "Simokerto": ["Kapasan", "Simokerto", "Simolawang", "Tambakrejo"],
  "Sukolilo": ["Gebang Putih", "Keputih", "Klampis Ngasem", "Medokan Semampir", "Menur Pumpungan", "Nginden Jangkungan", "Semolowaru"],
  "Sukomanunggal": ["Putat Gede", "Simomulyo", "Simomulyo Baru", "Sonokwijenan", "Sukomanunggal", "Tanjungsari"],
  "Tambaksari": ["Dukuh Setro", "Gading", "Kapas Madya", "Pacar Keling", "Pacar Kembang", "Ploso", "Rangkah", "Tambaksari"],
  "Tegalsari": ["Dr. Soetomo", "Kedungdoro", "Keputran", "Tegalsari", "Wonorejo"],
  "Tenggilis Mejoyo": ["Kutisari", "Kendangsari", "Panjang Jiwo", "Tenggilis Mejoyo"],
  "Tandes": ["Balongsari", "Banjar Sugihan", "Karangpoh", "Manukan Kulon", "Manukan Wetan", "Tandes"],
  "Wiyung": ["Babatan", "Balas Klumprik", "Jajar Tunggal", "Wiyung"],
  "Wonocolo": ["Jemur Wonosari", "Margorejo", "Sidosermo", "Siwalankerto"],
  "Wonokromo": ["Darmo", "Jagir", "Ngagel", "Ngagelrejo", "Sawunggaling", "Wonokromo"]
};

export const getVillages = (district: string) => SURABAYA_VILLAGES[district] || []; 
