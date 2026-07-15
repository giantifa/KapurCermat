function hitung(){

let ph = parseFloat(document.getElementById("ph").value);

let luas = parseFloat(document.getElementById("luas").value);

let panjang = parseFloat(document.getElementById("panjang").value);

let lebar = parseFloat(document.getElementById("lebar").value);

let dosis = parseFloat(document.getElementById("dosis").value);

let kapur = document.getElementById("kapur").value;

if(
isNaN(ph) ||
isNaN(luas) ||
isNaN(panjang) ||
isNaN(lebar) ||
isNaN(dosis)
){

alert("Mohon lengkapi semua data.");

return;

}

let status="";

if(ph<4.5)

status="🔴 Sangat Asam";

else if(ph<5.5)

status="🟠 Asam";

else if(ph<6.5)

status="🟡 Agak Asam";

else

status="🟢 Netral";

let panjangMeter = panjang/100;

let lebarMeter = lebar/100;

let luasPerTanaman = panjangMeter*lebarMeter;

let jumlahLubang = luas/luasPerTanaman;

let totalGram = jumlahLubang*dosis;

let totalKg = totalGram/1000;

let karung = Math.ceil(totalKg/50);

document.getElementById("hasil").style.display="block";

document.getElementById("hasil").innerHTML=`

<h2 align="center">📊 Hasil Perhitungan</h2>

<b>Status Tanah</b><br>

${status}

<br><br>

<b>pH Tanah</b><br>

${ph.toFixed(2)}

<br><br>

<b>Luas Lahan</b><br>

${luas.toFixed(0)} m²

<br><br>

<b>Jarak Tanam</b><br>

${panjang} cm × ${lebar} cm

<br><br>

<b>Jumlah Lubang Tanam</b><br>

${Math.round(jumlahLubang).toLocaleString()} lubang

<br><br>

<b>Dosis Kapur</b><br>

${dosis} gram/lubang

<br><br>

<b>Kebutuhan Kapur</b><br>

<b>${totalKg.toFixed(2)} kg</b>

<br><br>

<b>Perkiraan Pembelian</b><br>

${karung} karung (50 kg)

<br><br>

<b>Jenis Kapur</b><br>

${kapur}

<hr>

<b>Rekomendasi</b><br>

Gunakan kapur <b>${kapur}</b> dan aplikasikan sekitar <b>2–4 minggu sebelum penanaman</b>.

`;

}