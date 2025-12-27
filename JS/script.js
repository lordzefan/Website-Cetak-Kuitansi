let submitButton = document.getElementById("submitButton");

let carts = [];
function submitHandler() {
    let id;
    if (carts.length === 0) {
        id = 1;
    } else {
        id = carts[carts.length - 1].id + 1;
    }
    let namaValue = document.getElementById("nama").value;
    let barangValue = document.getElementById("barang").value;
    let hargaValue = document.getElementById("harga").value;
    let tempObj = {
        id,
        nama: namaValue,
        barang: barangValue,
        harga: +hargaValue
    }
    carts.push(tempObj);
    getCartItems();
    console.log(carts);
    alert("Data telah dimasukkan!");
}

function getCartItems() {
    let tBody = document.getElementById("tableBody");
    tBody.innerHTML = "";
    carts.forEach(cart => {
        tBody.innerHTML += `<tr>
            <td>${cart.id}</td>
            <td>${cart.nama}</td>
            <td>${cart.barang}</td>
            <td>${cart.harga}</td>
        `;
    });
}

submitButton.addEventListener("click", function() {
    submitHandler();
});

let printButton = document.getElementById("printButton");
printButton.addEventListener("click", function() {
    document.querySelector(".form-box").style.display = "none";
    printButton.style.display = "none";
    window.print();
});