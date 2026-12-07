GAHWETAK - to run: double-click index.html (no server needed).

FOLDER STRUCTURE
  index.html     Welcome page: enter your name
  mood.html      Choose Your Mood: Hot or Iced
  hot.html       Hot coffee menu + "Customize & Add" window
  iced.html      Iced coffee menu + "Customize & Add" window
  extras.html    Coffee Companions (pastries and sandwich)
  checkout.html  Order summary + delivery details form
  order.html     Order confirmation
  css/style.css  All design and styling
  js/            Behaviour only (no page markup):
    storage.js   Local Storage: customer name and placed order
    cart.js      Cart in Local Storage, prices, delivery fee
    common.js    Shared: access guard, greeting, cart drawer, toast, photo fallback
    login.js     index.html     - name validation
    mood.js      mood.html      - shared start-up only
    menu.js      hot/iced.html  - customization window, live price, add to cart
    extras.js    extras.html    - add / quantity for companions
    checkout.js  checkout.html  - summary, form validation, saves the order
    order.js     order.html     - shows the confirmation once, resets for a new order
  images/        Product photos

EDITING THE MENU
Drinks and companions are plain HTML cards in hot.html, iced.html and extras.html.
Each card carries its price in data-price (and, for drinks, data-milk and data-extras).
Keep the visible price and data-price the same when you change a price.
Extra price (10 EGP) and delivery fee (20 EGP) are set at the top of js/cart.js.

PHOTOS: put .jpg files in the images/ folder with EXACTLY these names:
hero.jpg (login background), mood-hot.jpg, mood-iced.jpg
iced-americano.jpg   <- Iced Americano
iced-latte.jpg   <- Iced Latte
iced-cappuccino.jpg   <- Iced Cappuccino
iced-mocha.jpg   <- Iced Mocha
iced-caramel-macchiato.jpg   <- Iced Caramel Macchiato
iced-spanish-latte.jpg   <- Iced Spanish Latte
iced-white-mocha.jpg   <- Iced White Mocha
iced-pistachio-latte.jpg   <- Iced Pistachio Latte
espresso.jpg   <- Espresso
turkish-coffee.jpg   <- Turkish Coffee
americano.jpg   <- Americano
cappuccino.jpg   <- Cappuccino
cafe-latte.jpg   <- Café Latte
flat-white.jpg   <- Flat White
caramel-macchiato.jpg   <- Caramel Macchiato
dark-chocolate-mocha.jpg   <- Dark Chocolate Mocha
butter-croissant.jpg   <- Butter Croissant
choc-chip-cookies.jpg   <- Chocolate Chip Cookies
choc-brownie.jpg   <- Chocolate Brownie
classic-cheesecake.jpg   <- Classic Cheesecake
cinnamon-roll.jpg   <- Cinnamon Roll
blueberry-muffin.jpg   <- Blueberry Muffin
mini-donuts.jpg   <- Mini Donuts
turkey-cheese-sandwich.jpg   <- Turkey & Cheese Sandwich
