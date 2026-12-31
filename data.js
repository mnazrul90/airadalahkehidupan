// Kandungan yang mudah diubah: stesen, soalan, situasi lakonan dan rancangan sesi.
const IK={
 bentuk:'<path d="M17 3C11 12 7 16 7 22a10 10 0 0 0 20 0C27 16 23 12 17 3z" fill="#2fb0e6"/><path d="M12 22a5 5 0 0 0 5 5" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
 kitaran:'<path d="M9 20a6 6 0 0 1 1-12 8 8 0 0 1 15 2 5 5 0 0 1 0 10z" fill="#7cc8ea"/><path d="M11 24l-2 6M18 24l-2 6M25 24l-2 6" stroke="#0b6d9c" stroke-width="3" stroke-linecap="round"/>',
 paip:'<path d="M4 14h15a7 7 0 0 1 7 7v3" stroke="#5f7f90" stroke-width="7" fill="none"/><path d="M13 12V5M8 5h10" stroke="#d63d1f" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="30" r="3" fill="#2fb0e6"/>',
 sungai:'<path d="M5 17c6-8 14-8 19 0-5 8-13 8-19 0z" fill="#f08a24"/><path d="M22 17l9-7v14z" fill="#d86c10"/><circle cx="11" cy="15" r="2" fill="#0b3247"/>',
 rumah:'<path d="M3 17L17 4l14 13z" fill="#d63d1f"/><path d="M7 17h20v13H7z" fill="#f5c26b"/><path d="M14 21h7v9h-7z" fill="#7a4a1c"/>',
 makmal:'<path d="M13 3h8v10l8 15a3 3 0 0 1-3 4H8a3 3 0 0 1-3-4l8-15z" fill="#cdeefb" stroke="#0b5678" stroke-width="2"/><path d="M9 22h16l4 7a2 2 0 0 1-2 3H7a2 2 0 0 1-2-3z" fill="#2fb0e6"/>'};
const STN=[['bentuk','Bentuk air'],['kitaran','Kitaran air'],['paip','Air ke rumah'],['sungai','Selamatkan sungai'],['rumah','Jimat 160 liter'],['makmal','Makmal penapis']];
const KAT=['Bentuk air','Kitaran air','Air ke rumah','Pencemaran','Jimat air','Makmal'];
// [kategori, soalan, jawapan betul, salah, salah, penerangan]
const SOAL=[
[0,'Apa berlaku bila air jadi sangat sejuk?','Berubah jadi ais','Berubah jadi wap','Hilang terus','Air membeku menjadi ais pada 0 °C.'],
[0,'Wap air ialah air dalam bentuk apa?','Gas','Pepejal','Cecair','Bila dipanaskan, air bertukar menjadi gas.'],
[0,'Yang mana satu air dalam bentuk cecair?','Air hujan','Ketulan ais','Wap air','Air minuman, air sungai dan air hujan ialah cecair.'],
[1,'Apa yang memanaskan air laut dan sungai?','Matahari','Bulan','Angin','Haba matahari mengubah air menjadi wap.'],
[1,'Wap naik ke udara lalu menjadi apa?','Awan','Pasir','Ais krim','Wap menyejuk di udara dan membentuk awan.'],
[1,'Apa berlaku bila awan sudah penuh?','Hujan turun','Matahari padam','Sungai kering','Air jatuh semula ke bumi sebagai hujan.'],
[2,'Di mana air sungai dibersihkan sebelum ke rumah?','Loji rawatan','Stesen minyak','Padang sekolah','Air ditapis dan dibersihkan di loji rawatan.'],
[2,'Selepas dibersihkan, air disimpan di mana?','Dalam tangki','Dalam baldi','Dalam awan','Dari tangki, air dihantar melalui paip.'],
[2,'Bagaimana air dihantar ke rumah kita?','Melalui paip','Melalui wayar','Melalui jalan raya','Paip membawa air dari tangki ke rumah.'],
[3,'Yang mana mencemarkan sungai?','Membuang sampah','Menanam pokok','Memerhati ikan','Sampah membuat air tidak selamat digunakan.'],
[3,'Apa patut kita buat dengan botol plastik kosong?','Kitar semula','Campak ke sungai','Bakar di tepi sungai','Kitar semula supaya sungai kekal bersih.'],
[3,'Kenapa sungai tercemar berbahaya?','Airnya tidak selamat','Airnya terlalu manis','Airnya jadi batu','Air tercemar boleh memudaratkan manusia dan haiwan.'],
[4,'Apa patut dibuat semasa memberus gigi?','Tutup paip','Buka dua paip','Biar air mengalir','Buka paip hanya ketika berkumur.'],
[4,'Nampak paip bocor di sekolah. Apa kita buat?','Beritahu orang dewasa','Biarkan sahaja','Main dengan airnya','Paip bocor perlu dibaiki dengan cepat.'],
[4,'Cara mandi yang mana lebih jimat?','Guna baldi secukupnya','Pancuran sangat lama','Biar paip terbuka','Baldi membantu kita mengawal jumlah air.'],
[5,'Apa fungsi lapisan pasir dalam penapis?','Menahan kotoran halus','Mewarnakan air','Memanaskan air','Kotoran tersangkut di celah butiran pasir.'],
[5,'Bolehkah kita minum air dari penapis mini?','Tidak boleh','Boleh, jika jernih','Boleh, jika sejuk','Air jernih masih boleh mengandungi kuman.'],
[5,'Lapisan mana diletakkan paling dekat muncung botol?','Kapas','Batu kecil','Daun kering','Kapas menahan lapisan lain daripada jatuh.']];
const LAKON=['Kamu jumpa paip bocor di sekolah. Minta tukang kebun membaikinya.','Seorang watak suka membazir air. Tunjukkan apa yang berlaku apabila air habis.','Ulang cerita Skuad Penjaga Air dengan watak Si Titis!'];
const RPP={30:[['5 minit','Set induksi: bentuk air','Ramal apa berlaku pada 0 °C dan 100 °C','bentuk'],['8 minit','Susun kitaran air','Murid menerangkan setiap langkah','kitaran'],['7 minit','Cabaran 160 liter','Bincang tabiat yang paling jimat','rumah'],['10 minit','Roda Air','Dua kumpulan bergilir menjawab','permainan']],
60:[['5 minit','Set induksi: bentuk air','Ramal apa berlaku pada 0 °C dan 100 °C','bentuk'],['8 minit','Susun kitaran air','Murid menerangkan setiap langkah','kitaran'],['7 minit','Paip dari sungai ke rumah','Bekerja berpasangan','paip'],['5 minit','Selamatkan sungai','Kaitkan dengan sungai berdekatan','sungai'],['20 minit','Penapis air mini','Cuba simulasi, kemudian bina yang sebenar','makmal'],['10 minit','Roda Air','Dua kumpulan bergilir menjawab','permainan'],['5 minit','Rumusan dan sijil','Setiap murid menyebut satu cara berjimat','sijil']]};
const FAKTA=[['241 L','air seorang sehari di Lembah Klang, berbanding saranan 160 L','SPAN 2023'],['±24%','sungai utama sederhana tercemar','JAS 2024'],['>4%','sungai utama sangat tercemar','JAS 2024'],['33.8%','murid di sebuah sekolah rendah Melaka berpengetahuan baik tentang pemuliharaan air','Praveena dan Themudu, 2022']];
