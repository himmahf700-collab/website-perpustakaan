// MENU

function showSection(id){

  const sections =
  document.querySelectorAll('.content');

  sections.forEach(section =>{
    section.classList.remove('active');
  });

  document
  .getElementById(id)
  .classList.add('active');

}

// DAFTAR HADIR

const hadirForm =
document.getElementById('hadirForm');

const tabelHadir =
document.getElementById('tabelHadir');

let nomorHadir = 1;
let totalHadir = 0;

hadirForm.addEventListener('submit',
function(e){

e.preventDefault();

const nama =
document.getElementById('namaHadir').value;

const kelas =
document.getElementById('kelasHadir').value;

const waktu =
new Date().toLocaleTimeString('id-ID');

const row = `
<tr>
<td>${nomorHadir++}</td>
<td>${nama}</td>
<td>${kelas}</td>
<td>${waktu}</td>
</tr>
`;

tabelHadir.innerHTML += row;

totalHadir++;

document.getElementById('totalHadir')
.innerText = totalHadir;

hadirForm.reset();

});

// PEMINJAMAN

const pinjamForm =
document.getElementById('pinjamForm');

const tabelPinjam =
document.getElementById('tabelPinjam');

let nomorPinjam = 1;
let totalPinjam = 0;

pinjamForm.addEventListener('submit',
function(e){

e.preventDefault();

const nama =
document.getElementById('namaPinjam').value;

const buku =
document.getElementById('judulBuku').value;

const tanggal =
document.getElementById('tanggalPinjam').value;

const row = `
<tr>
<td>${nomorPinjam++}</td>
<td>${nama}</td>
<td>${buku}</td>
<td>${tanggal}</td>
<td>Dipinjam</td>
</tr>
`;

tabelPinjam.innerHTML += row;

totalPinjam++;

document.getElementById('totalPinjam')
.innerText = totalPinjam;

pinjamForm.reset();

});

// PENGEMBALIAN

const kembaliForm =
document.getElementById('kembaliForm');

const tabelKembali =
document.getElementById('tabelKembali');

let nomorKembali = 1;

kembaliForm.addEventListener('submit',
function(e){

e.preventDefault();

const nama =
document.getElementById('namaKembali').value;

const buku =
document.getElementById('bukuKembali').value;

const row = `
<tr>
<td>${nomorKembali++}</td>
<td>${nama}</td>
<td>${buku}</td>
<td>Dikembalikan</td>
</tr>
`;

tabelKembali.innerHTML += row;

kembaliForm.reset();

});

// SEARCH BUKU

const searchBuku =
document.getElementById('searchBuku');

searchBuku.addEventListener('keyup',
function(){

const filter =
searchBuku.value.toLowerCase();

const rows =
document.querySelectorAll('#dataBuku tr');

rows.forEach(row =>{

const text =
row.innerText.toLowerCase();

if(text.includes(filter)){
  row.style.display = '';
}else{
  row.style.display = 'none';
}

});

});

// JAM REALTIME

setInterval(() =>{

const sekarang = new Date();

document.getElementById('jam')
.innerText =
sekarang.toLocaleTimeString('id-ID');

},1000);