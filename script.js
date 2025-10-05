let change_theme_button = document.querySelector('.switch-theme-button');
    let current_background = 'mars'; // trạng thái hiện tại

    function change_theme() {
      if (current_background === 'mars') {
        document.body.style.backgroundImage = "url('https://top10tphcm.com/wp-content/uploads/2023/02/hinh-anh-ngau-22.jpeg')";
        current_background = 'default';
      } else {
        document.body.style.backgroundImage = "url('https://cdn.lazi.vn/timthumb.php?src=storage/uploads/photo/1642428805_lazi_518934.jpg&w=600')";
        current_background = 'mars';
      }
    }

    change_theme_button.addEventListener('click', change_theme);

// ================== CART FUNCTION ==================
let item_prices = [50, 30, 40, 20]  // giá mỗi dịch vụ/sp
let item_description_objects = document.querySelectorAll('.merch-item-descr')
let item_price_objects = document.querySelectorAll('.merch-item-price')

// Gán giá tiền vào UI
for (let i = 0; i < item_price_objects.length; i++) {
   item_price_objects[i].innerHTML = "Price: $" + item_prices[i]
}

let cart_items_count = document.querySelector('.cart-amount')
let add_to_cart_buttons = document.querySelectorAll('.add-to-cart-btn')

// Xử lý khi bấm "Add to Cart"
for (let i = 0; i < add_to_cart_buttons.length; i++) {
  add_to_cart_buttons[i].addEventListener('click', function() {
      cart_items_count.innerHTML = +cart_items_count.innerHTML + 1
  })
}
