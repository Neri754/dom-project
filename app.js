// Grab the main container once
const list = document.querySelector(".list-products");
const totalEl = document.querySelector(".total");

// Helper: recalc and render total
function updateTotal() {
  let total = 0;
  const cards = list.querySelectorAll(".card");
  cards.forEach((card) => {
    const priceText = card.querySelector(".unit-price")?.textContent || "0";
    const unitPrice = parseFloat(priceText.replace(/[^\d.]/g, "")) || 0;
    const qty = parseInt(card.querySelector(".quantity")?.textContent, 10) || 0;
    total += unitPrice * qty;
  });
  totalEl.textContent = `${total} $`;
}

// Event delegation for all icons inside the product list
list.addEventListener("click", (e) => {
  const target = e.target;

  // Plus
  if (target.classList.contains("fa-plus-circle")) {
    const qtyEl = target.parentElement.querySelector(".quantity");
    qtyEl.textContent = String((parseInt(qtyEl.textContent, 10) || 0) + 1);
    updateTotal();
  }

  // Minus (no negative quantities)
  if (target.classList.contains("fa-minus-circle")) {
    const qtyEl = target.parentElement.querySelector(".quantity");
    const current = parseInt(qtyEl.textContent, 10) || 0;
    if (current > 0) {
      qtyEl.textContent = String(current - 1);
      updateTotal();
    }
  }

  // Trash (delete the whole product block)
  if (target.classList.contains("fa-trash-alt")) {
    // Remove the outer wrapper that holds each product
    const card = target.closest(".card");
    if (card) {
      const productWrapper = card.parentElement; // this is the outer .card-body per item
      productWrapper?.remove();
      updateTotal();
    }
  }

  // Heart (toggle like color)
  if (target.classList.contains("fa-heart")) {
    target.classList.toggle("liked");
    // Optional: immediate visual without CSS file—uncomment if you prefer inline style
    // target.style.color = target.classList.contains('liked') ? '#e0245e' : '';
  }
});

// Initialize total on load (in case initial quantities change)
updateTotal();
