let cart = [];

const cartCount = document.getElementById("cart-count");
const cartTable = document.getElementById("cart-table");
const cartTotal = document.getElementById("cart-total");

// Tambah produk ke keranjang
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.closest(".product");
    const name = product.dataset.name;
    const price = parseInt(product.dataset.price);

    // cek apakah sudah ada di keranjang
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    updateCart();
  });
});

// Update tampilan keranjang
function updateCart() {
  // hapus baris lama (kecuali header)
  cartTable.querySelectorAll("tr:not(:first-child)").forEach(tr => tr.remove());

  let total = 0;

  cart.forEach((item, index) => {
    const row = document.createElement("tr");
    const subtotal = item.price * item.qty;
    total += subtotal;

    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.qty}</td>
      <td>Rp${item.price.toLocaleString()}</td>
      <td>Rp${subtotal.toLocaleString()}</td>
      <td><button class="btn remove-btn" data-index="${index}">Hapus</button></td>
    `;
    cartTable.appendChild(row);
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = "Total Belanja: Rp" + total.toLocaleString();

  // tombol hapus
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      cart.splice(index, 1);
      updateCart();
    });
  });
}