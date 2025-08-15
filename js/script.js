document.getElementById('message-form').addEventListener('submit', function(e) {
    e.preventDefault();
});

function submitForm() { 
    const formData = document.getElementById('output-form');
    const nama = document.getElementById('nama');
    const tglLahir = document.getElementById('tgl-lahir');
    const gender = document.querySelector('input[name="gender"]:checked');
    const pesan = document.getElementById('pesan');

    formData.innerHTML = `
        <h2>Nama: </h2> ${nama.value} <br>
        <h2>Tanggal Lahir: </h2> ${tglLahir.value} <br>
        <h2>Gender </h2> ${gender.value || "  "} <br>
        <h2>Pesan </h2> ${pesan.value} <br>
    `;
}

