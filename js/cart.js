function calculateCartTotal(cartIterator) {
  let total = 0;

  while (cartIterator.hasNext()) {
    const item = cartIterator.next();
    total += item.price * item.quantity;
  }

  return total;
}

const cartItems = [];
const cartToggle = document.querySelector(".cart-toggle");
const cartPanel = document.querySelector(".cart-panel");
const cartCloseButton = document.querySelector(".cart-panel__close");
const cartCount = document.querySelector(".cart-toggle__count");
const cartEmptyMessage = document.querySelector(".cart-panel__empty");
const cartList = document.querySelector(".cart-panel__items");
const cartTotal = document.querySelector(".cart-panel__total-value");
const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function createCartIterator(items) {
  let index = 0;

  return {
    hasNext() {
      return index < items.length;
    },
    next() {
      return items[index++];
    },
  };
}

function updateCartView() {
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const total = calculateCartTotal(createCartIterator(cartItems));

  cartCount.textContent = itemCount;
  cartEmptyMessage.hidden = cartItems.length > 0;
  cartList.replaceChildren();

  cartItems.forEach((item) => {
    const listItem = document.createElement("li");
    const name = document.createElement("span");
    const details = document.createElement("span");
    const removeButton = document.createElement("button");

    listItem.className = "cart-panel__item";
    name.className = "cart-panel__item-name";
    details.className = "cart-panel__item-details";
    removeButton.className = "cart-panel__item-remove";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${item.name} from cart`);
    name.textContent = item.name;
    details.textContent = `${item.quantity} × ${currencyFormatter.format(item.price)}`;
    removeButton.addEventListener("click", (event) => {
      event.stopPropagation();
      cartItems.splice(cartItems.indexOf(item), 1);
      updateCartView();
    });

    listItem.append(name, details, removeButton);
    cartList.append(listItem);
  });

  cartTotal.textContent = currencyFormatter.format(total);
}

function setCartOpen(isOpen) {
  cartPanel.hidden = !isOpen;
  cartToggle.setAttribute("aria-expanded", String(isOpen));
  cartToggle.setAttribute(
    "aria-label",
    isOpen ? "Close shopping cart" : "Open shopping cart",
  );
}

document.querySelectorAll(".product-card").forEach((productCard) => {
  const addButton = productCard.querySelector(".product-card__button");
  const productName = productCard.querySelector("h2").textContent.trim();
  const productPrice = Number(
    productCard.querySelector(".product-card__price data").value,
  );

  addButton.addEventListener("click", () => {
    const existingItem = cartItems.find((item) => item.name === productName);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cartItems.push({
        name: productName,
        price: productPrice,
        quantity: 1,
      });
    }

    updateCartView();
  });
});

cartToggle.addEventListener("click", () => {
  setCartOpen(cartPanel.hidden);
});

document.addEventListener("click", (event) => {
  if (
    !cartPanel.hidden &&
    !cartPanel.contains(event.target) &&
    !cartToggle.contains(event.target)
  ) {
    setCartOpen(false);
  }
});

cartCloseButton.addEventListener("click", () => {
  setCartOpen(false);
});

updateCartView();
