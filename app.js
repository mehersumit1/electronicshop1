// Minimal frontend for Mangesh Electronics - expanded products + details modal
(function(){
  const products = [
  {id:1,name:'Zenfone Max M3',category:'mobiles',price:8999,rating:4.1,brand:'Zen',image:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',description:'A budget smartphone with long battery life.',specs:['Battery: 5000mAh','RAM: 4GB','Storage: 64GB']},
    {id:2,name:'Galaxy S21 Lite',category:'mobiles',price:27999,rating:4.5,brand:'Samsung',image:'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80',description:'Flagship-like experience in a compact form.',specs:['Display: 6.2 inch','Camera: 64MP','Storage: 128GB']},
    {id:3,name:'UltraBook Pro 14',category:'laptops',price:74999,rating:4.6,brand:'MangoTech',image:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',description:'Lightweight laptop for professionals.',specs:['CPU: Intel i5','RAM: 16GB','SSD: 512GB']},
    {id:4,name:'Noise Buds X',category:'accessories',price:1299,rating:4.0,brand:'Noise',image:'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80',description:'Affordable true wireless earbuds with great battery.',specs:['Battery: 24h with case','Connectivity: Bluetooth 5.2']},
    {id:5,name:'Pixel 6a',category:'mobiles',price:21999,rating:4.4,brand:'Google',image:'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',description:'Clean Android experience with great camera.',specs:['Camera: 12.2MP','Storage: 128GB']},
    {id:6,name:'Gaming Laptop G7',category:'laptops',price:89999,rating:4.7,brand:'GamePro',image:'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80',description:'High-performance laptop for gamers.',specs:['GPU: RTX 3060','RAM: 16GB','SSD: 1TB']},
    {id:7,name:'PowerBank 20000mAh',category:'accessories',price:1999,rating:4.3,brand:'ChargeUp',image:'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80',description:'High-capacity powerbank for multiple charges.',specs:['Capacity: 20000mAh','Output: 2x USB-A']},
    {id:8,name:'Wireless Mouse',category:'accessories',price:799,rating:4.2,brand:'LogiLite',image:'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80',description:'Comfortable wireless mouse for everyday use.',specs:['Sensor: Optical','Battery: AAA']},
    // new home appliances and electronics
    {id:9,name:'SuperView 55" 4K Smart TV',category:'tv',price:45999,rating:4.5,brand:'VisionMax',image:'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80',description:'55 inch 4K Smart TV with HDR and built-in apps.',specs:['Screen Size: 55 inch','Resolution: 3840x2160 (4K)','Smart TV: Yes','HDMI: 3 ports']},
    {id:10,name:'CrystalCool 285L Frost Free Fridge',category:'fridge',price:28999,rating:4.4,brand:'CoolHome',image:'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&q=80',description:'Spacious 285L frost-free refrigerator with inverter compressor.',specs:['Capacity: 285L','Frost Free: Yes','Energy Rating: 3 Star']},
    {id:11,name:'WashMaster 7kg Front Load',category:'washing',price:21999,rating:4.3,brand:'WashMaster',image:'https://images.unsplash.com/photo-1626804475297-411dbecc31f3?w=800&q=80',description:'7kg front load washing machine with quick-wash program.',specs:['Capacity: 7kg','Type: Front load','Programs: 15']},
    {id:12,name:'SoundBlaze Home Theater Speaker',category:'speaker',price:7999,rating:4.2,brand:'SoundBlaze',image:'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80',description:'Compact 5.1 channel speaker system for home theatres.',specs:['Channels: 5.1','Power: 500W']},
    {id:13,name:'ProShot DSLR 24MP',category:'camera',price:39999,rating:4.6,brand:'CamX',image:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',description:'24MP DSLR for enthusiasts and semi-pro shooters.',specs:['Sensor: 24MP APS-C','Lens Mount: XD']},
    {id:14,name:'CoolAir 1.5 Ton Inverter AC',category:'ac',price:34999,rating:4.4,brand:'CoolAir',image:'https://images.unsplash.com/photo-1595515106967-1ce864d6412e?w=800&q=80',description:'1.5 Ton inverter split AC with fast cooling and energy-saving modes.',specs:['Capacity: 1.5 Ton','Type: Split AC','Inverter: Yes','Energy Rating: 3 Star']}
  ];

  // state
  let state = {
    q:'',
    category:'all',
    sort:'relevance',
    cart: JSON.parse(localStorage.getItem('mangesh_cart')||'{}')
  };

  // DOM refs
  const productsEl = document.getElementById('products');
  const searchInput = document.getElementById('searchInput');
  const cartBtn = document.getElementById('cartBtn');
  const cartCount = document.getElementById('cartCount');
  const cartModal = document.getElementById('cartModal');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const closeCart = document.getElementById('closeCart');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const sortSelect = document.getElementById('sortSelect');

  // product modal refs
  const productModal = document.getElementById('productModal');
  const pdImage = document.getElementById('pd-image');
  const pdTitle = document.getElementById('pd-title');
  const pdBrand = document.getElementById('pd-brand');
  const pdPrice = document.getElementById('pd-price');
  const pdRating = document.getElementById('pd-rating');
  const pdDesc = document.getElementById('pd-desc');
  const pdSpecs = document.getElementById('pd-specs');
  const pdAdd = document.getElementById('pd-add');
  const closeProduct = document.getElementById('closeProduct');

  function saveCart(){
    localStorage.setItem('mangesh_cart',JSON.stringify(state.cart));
    renderCartCount();
  }

  function renderCartCount(){
    const count = Object.values(state.cart).reduce((s,n)=>s+n,0);
    cartCount.textContent = count;
  }

  function renderProducts(){
    const q = state.q.trim().toLowerCase();
    let list = products.filter(p=>{
      if(state.category!=='all' && p.category!==state.category) return false;
      if(!q) return true;
      return (p.name + ' ' + p.brand).toLowerCase().includes(q);
    });

    if(state.sort==='price-asc') list.sort((a,b)=>a.price-b.price);
    if(state.sort==='price-desc') list.sort((a,b)=>b.price-a.price);

    const html = list.map(p=>`
      <div class="product-card">
        <div class="image-container">
          <img src="${p.image}" alt="${p.name}" class="thumb" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22 viewBox=%220 0 400 400%22%3E%3Crect fill=%22%231a1a2e%22 width=%22400%22 height=%22400%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial, sans-serif%22 font-size=%2220%22 fill=%22%23666%22%3EImage Not Available%3C/text%3E%3C/svg%3E'" />
        </div>
        <div class="product-info">
          <h3 class="product-name">${p.name}</h3>
          <div class="product-meta">
            <span class="product-brand">${p.brand}</span>
            <span class="product-rating">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))} ${p.rating}</span>
          </div>
          <p class="product-desc">${p.description}</p>
          <div class="product-price">₹${p.price.toLocaleString()}</div>
          <div class="product-actions">
            <button class="btn buy-btn" data-id="${p.id}">Buy</button>
            <button class="btn cart-btn" data-id="${p.id}">
              <svg class="cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
              </svg>
              <span>Add to Cart</span>
              <svg class="plus-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');
    
    const container = document.getElementById('products');
    if(container) container.innerHTML = html;

    // wire buy buttons -> open payment modal
    document.querySelectorAll('.buy-btn').forEach(btn=>{
      btn.addEventListener('click',()=>{
        try{
          const id = Number(btn.getAttribute('data-id'));
          openPaymentModal(id);
        }catch(err){
          console.error('Error opening payment modal for product', err);
          alert('An error occurred while opening payment. See console for details.');
        }
      });
    });

    // wire cart buttons
    document.querySelectorAll('.cart-btn').forEach(btn=>{
      btn.addEventListener('click',()=>{
        try{
          const id = Number(btn.getAttribute('data-id'));
          addToCart(id);
        }catch(err){
          console.error('Error adding to cart', err);
          alert('An error occurred while adding to cart. See console for details.');
        }
      });
    });

    // wire product cards to open modal
    document.querySelectorAll('.product-card').forEach(card=>{
      card.addEventListener('click',(e)=>{
        if(e.target.classList.contains('btn')) return;
        const id = Number(card.querySelector('.buy-btn').dataset.id);
        openProductModal(id);
      });
    });

    // add loading class to images and handle load/error events
    document.querySelectorAll('.thumb').forEach(img=>{
      img.classList.add('loading');
      img.addEventListener('load',()=>img.classList.remove('loading'));
      img.addEventListener('error',()=>img.classList.add('error'));
    });
  }

  function addToCart(id){
    state.cart[id] = (state.cart[id]||0) + 1;
    saveCart();
  }

  function renderCart(){
    const rows = Object.keys(state.cart).map(id=>{
      const prod = products.find(p=>p.id==id);
      const qty = state.cart[id];
      return `
        <div class="cart-item">
          <div class="thumb">${prod.brand}</div>
          <div style="flex:1">
            <div>${prod.name}</div>
            <div class="muted">₹${prod.price.toLocaleString()} × ${qty}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
            <div>₹${(prod.price*qty).toLocaleString()}</div>
            <div>
              <button class="btn dec" data-id="${id}">-</button>
              <button class="btn inc" data-id="${id}">+</button>
              <button class="btn rm" data-id="${id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    });
    cartItems.innerHTML = rows.join('') || '<div>Your cart is empty</div>';

    // totals
    const total = Object.keys(state.cart).reduce((s,id)=>{
      const p = products.find(x=>x.id==id);
      return s + (p.price * state.cart[id]);
    },0);
    cartTotal.textContent = total.toFixed(2);

    // wire cart item controls
    document.querySelectorAll('.inc').forEach(b=>b.addEventListener('click',()=>{ state.cart[b.dataset.id]++; saveCart(); renderCart(); }));
    document.querySelectorAll('.dec').forEach(b=>b.addEventListener('click',()=>{ const k=b.dataset.id; state.cart[k]--; if(state.cart[k]<=0) delete state.cart[k]; saveCart(); renderCart(); }));
    document.querySelectorAll('.rm').forEach(b=>b.addEventListener('click',()=>{ delete state.cart[b.dataset.id]; saveCart(); renderCart(); }));
  }

  function showProductDetails(id){
    const p = products.find(x=>x.id==id);
    if(!p) return;
    pdTitle.textContent = p.name;
    pdBrand.textContent = p.brand;
    pdPrice.textContent = '₹' + p.price.toLocaleString();
    pdRating.querySelector('.rating-value').textContent = p.rating;
    pdDesc.textContent = p.description || '';

    // Update specs grid
    pdSpecs.innerHTML = (p.specs || []).map(s => {
      const [key, value] = s.split(':');
      return `<div class="spec-item"><strong>${key}</strong><span>${value}</span></div>`;
    }).join('');

    // Show main image
    const mainImg = document.getElementById('pd-main-img');
    if(p.image && mainImg){
      mainImg.src = p.image;
      mainImg.alt = p.name;
      mainImg.loading = 'lazy';
      mainImg.decoding = 'async';
      mainImg.classList.add('loading');
      mainImg.addEventListener('load',()=>mainImg.classList.remove('loading'));
      mainImg.addEventListener('error',()=>{
        mainImg.classList.add('error');
        mainImg.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22 viewBox=%220 0 400 400%22%3E%3Crect fill=%22%231a1a2e%22 width=%22400%22 height=%22400%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial, sans-serif%22 font-size=%2220%22 fill=%22%23666%22%3EImage Not Available%3C/text%3E%3C/svg%3E';
      });
    }

    // Create thumbnails (using same image for demo, in real app would have multiple images)
    const thumbnails = document.getElementById('pd-thumbnails');
    if(thumbnails){
      thumbnails.innerHTML = '';
      for(let i = 0; i < 4; i++){
        const thumb = document.createElement('div');
        thumb.className = `thumbnail ${i === 0 ? 'active' : ''}`;
        thumb.innerHTML = `<img src="${p.image}" alt="Thumbnail ${i+1}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22 viewBox=%220 0 100 100%22%3E%3Crect fill=%22%231a1a2e%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial, sans-serif%22 font-size=%2212%22 fill=%22%23666%22%3EN/A%3C/text%3E%3C/svg%3E'" />`;
        thumb.addEventListener('click', () => {
          document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
          mainImg.src = p.image;
        });
        thumbnails.appendChild(thumb);
      }
    }

    pdAdd.dataset.id = p.id;
    if(document.getElementById('pd-buy')) document.getElementById('pd-buy').dataset.id = p.id;
    productModal.classList.remove('hidden');
  }

  // modal events (guarded)
  if(closeProduct) closeProduct.addEventListener('click', ()=> productModal.classList.add('hidden'));
  if(productModal) productModal.addEventListener('click', (e)=>{ if(e.target === productModal) productModal.classList.add('hidden'); });
  if(pdAdd) pdAdd.addEventListener('click', ()=>{ const id = Number(pdAdd.dataset.id); addToCart(id); if(productModal) productModal.classList.add('hidden'); });

  // Payment modal wiring
  const pdBuy = document.getElementById('pd-buy');
  if(pdBuy) pdBuy.addEventListener('click', ()=>{ const id = Number(pdBuy.dataset.id); openPaymentModal(id); });

  // payment modal refs
  const paymentModal = document.getElementById('paymentModal');
  const pmClose = document.getElementById('pmClose');
  const pmCancel = document.getElementById('pmCancel');
  const pmPay = document.getElementById('pmPay');
  const pmTitle = document.getElementById('pmTitle');
  const pmAmount = document.getElementById('pmAmount');
  const cardForm = document.getElementById('cardForm');
  const upiForm = document.getElementById('upiForm');
  const emiForm = document.getElementById('emiForm');

  let currentPaymentProduct = null;

  function openPaymentModal(id){
    const p = products.find(x=>x.id==id);
    if(!p) { alert('Product not found'); return; }
    currentPaymentProduct = p;
    
    // Populate order summary with the product
    const orderItems = document.getElementById('orderItems');
    const subtotal = document.getElementById('subtotal');
    const discount = document.getElementById('discount');
    const totalAmount = document.getElementById('totalAmount');
    
    if(orderItems) {
      orderItems.innerHTML = `
        <div class="order-item">
          <span class="order-item-name">${p.name}</span>
          <span class="order-item-price">₹${p.price.toLocaleString()}</span>
        </div>
      `;
    }
    
    const price = p.price;
    const discountAmount = Math.round(price * 0.1); // 10% discount
    const total = price - discountAmount;
    
    if(subtotal) subtotal.textContent = `₹${price.toLocaleString()}`;
    if(discount) discount.textContent = `-₹${discountAmount.toLocaleString()}`;
    if(totalAmount) totalAmount.textContent = `₹${total.toLocaleString()}`;
    
    // Reset payment forms
    document.querySelectorAll('.payment-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.payment-tab[data-method="card"]').classList.add('active');
    
    document.querySelectorAll('.payment-form-content').forEach(f => f.classList.remove('active'));
    document.getElementById('cardForm').classList.add('active');
    
    // Reset UPI sections
    document.querySelectorAll('.upi-method-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.upi-method-btn[data-method="vpa"]').classList.add('active');
    
    document.querySelectorAll('.upi-section').forEach(s => s.classList.remove('active'));
    document.getElementById('upiVpaSection').classList.add('active');
    
    // Reset UPI app selection
    document.querySelectorAll('.upi-app-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.upi-app-btn[data-app="phonepe"]').classList.add('active');
    selectedUpiApp = 'phonepe';
    
    // Clear form inputs
    if(cardName) cardName.value = '';
    if(cardNumber) cardNumber.value = '';
    if(cardExpiry) cardExpiry.value = '';
    if(cardCvv) cardCvv.value = '';
    if(document.getElementById('mobileNumber')) document.getElementById('mobileNumber').value = '';
    if(document.getElementById('upiId')) document.getElementById('upiId').value = '';
    
    // Reset card preview
    if(previewCardName) previewCardName.textContent = 'YOUR NAME';
    if(previewCardNumber) previewCardNumber.textContent = '•••• •••• •••• ••••';
    if(previewCardExpiry) previewCardExpiry.textContent = 'MM/YY';
    
    // Hide success screen
    if(paymentSuccess) paymentSuccess.classList.add('hidden');
    
    // Show modal
    if(paymentModal) paymentModal.classList.remove('hidden');
  }

  function showPaymentMethod(method){
    if(!cardForm || !upiForm || !emiForm) return;
    cardForm.style.display = (method==='card') ? '' : 'none';
    upiForm.style.display = (method==='upi') ? '' : 'none';
    emiForm.style.display = (method==='emi') ? '' : 'none';
  }

  // radio change (guard if radios exist)
  const pmRadios = document.querySelectorAll('input[name="pmethod"]');
  if(pmRadios && pmRadios.length) pmRadios.forEach(r=> r.addEventListener('change', (e)=> showPaymentMethod(e.target.value)));

  // close/cancel
  if(pmClose && paymentModal) pmClose.addEventListener('click', ()=> paymentModal.classList.add('hidden'));
  if(pmCancel && paymentModal) pmCancel.addEventListener('click', ()=> paymentModal.classList.add('hidden'));

  // Pay button handler
  if(pmPay) pmPay.addEventListener('click', ()=> processPayment());

  // processPayment: validate inputs for selected method and store order in localStorage
  function maskCard(num){
    const s = String(num).replace(/\s+/g,'');
    return s.length>4 ? '**** **** **** ' + s.slice(-4) : s;
  }

  function processPayment(){
    if(!currentPaymentProduct) return alert('No product selected');
    const method = document.querySelector('input[name="pmethod"]:checked').value;
    let paymentDetails = { method };

    if(method === 'card'){
      const name = (document.getElementById('cardName')||{}).value || '';
      const number = (document.getElementById('cardNumber')||{}).value.replace(/\s+/g,'');
      const expiry = (document.getElementById('cardExpiry')||{}).value || '';
      const cvv = (document.getElementById('cardCvv')||{}).value || '';
      if(number.length < 12 || cvv.length < 3 || !name) return alert('Please provide valid card details');
      paymentDetails.details = { cardholder: name, card: maskCard(number), expiry: expiry };
    } else if(method === 'upi'){
      const upi = (document.getElementById('upiId')||{}).value || '';
      if(!upi.includes('@')) return alert('Please provide a valid UPI ID');
      paymentDetails.details = { upi: upi };
    } else if(method === 'emi'){
      const bank = (document.getElementById('emiBank')||{}).value || '';
      const months = parseInt((document.getElementById('emiMonths')||{}).value || '0',10);
      const last4 = (document.getElementById('emiCard')||{}).value || '';
      if(!bank || months < 3 || last4.length < 3) return alert('Please provide valid EMI details');
      paymentDetails.details = { bank, months, card_last4: '****' + last4.slice(-4) };
    }

    // simulate payment processing
    pmPay.disabled = true;
    pmPay.textContent = 'Processing...';
    setTimeout(()=>{
      const orders = JSON.parse(localStorage.getItem('mangesh_orders')||'[]');
      const order = {
        id: 'ORD-' + Date.now(),
        item: { id: currentPaymentProduct.id, name: currentPaymentProduct.name, price: currentPaymentProduct.price },
        total: currentPaymentProduct.price,
        payment: paymentDetails,
        status: 'paid',
        date: new Date().toISOString()
      };
      orders.push(order);
      localStorage.setItem('mangesh_orders', JSON.stringify(orders));
      pmPay.disabled = false;
      pmPay.textContent = 'Pay';
      paymentModal.classList.add('hidden');
      alert(`Payment successful — ${order.id}\n${order.item.name}\nAmount: ₹${order.total.toLocaleString()}`);
      // reset current product
      currentPaymentProduct = null;
      // optionally: update cart or orders list
    }, 1200);
  }

  // events (guarded to avoid null refs)
  if(searchInput) searchInput.addEventListener('input',e=>{ state.q = e.target.value; renderProducts(); });
  document.querySelectorAll('.cat-btn').forEach(b=>b.addEventListener('click',()=>{
    state.category = b.dataset.cat;
    // Update active class
    document.querySelectorAll('.cat-btn').forEach(btn=>btn.classList.remove('active'));
    b.classList.add('active');
    renderProducts();
  }));
  if(sortSelect) sortSelect.addEventListener('change',()=>{ state.sort = sortSelect.value; renderProducts(); });

  if(cartBtn) cartBtn.addEventListener('click',()=>{ if(cartModal) cartModal.classList.remove('hidden'); renderCart(); });
  if(closeCart) closeCart.addEventListener('click',()=>{ if(cartModal) cartModal.classList.add('hidden'); });
  if(checkoutBtn) checkoutBtn.addEventListener('click',()=>{ alert('Checkout is a demo. This will be implemented with a backend.'); state.cart = {}; saveCart(); renderCart(); renderProducts(); if(cartModal) cartModal.classList.add('hidden'); });

  // init
  renderProducts();
  renderCartCount();
  
  // Set initial active category
  const initialCatBtn = document.querySelector('.cat-btn[data-cat="all"]');
  if(initialCatBtn) initialCatBtn.classList.add('active');

  // Feedback/Review Section Functionality
  const feedbackForm = document.getElementById('feedbackForm');
  const feedbackSuccess = document.getElementById('feedbackSuccess');
  const stars = document.querySelectorAll('.star');
  const ratingValue = document.getElementById('ratingValue');
  const reviewsContainer = document.getElementById('reviewsContainer');
  const noFeedback = document.getElementById('noFeedback');

  // Star Rating System
  let currentRating = 0;

  stars.forEach(star => {
    star.addEventListener('click', () => {
      currentRating = parseInt(star.dataset.rating);
      ratingValue.value = currentRating;
      updateStars(currentRating);
    });

    star.addEventListener('mouseenter', () => {
      const hoverRating = parseInt(star.dataset.rating);
      updateStars(hoverRating);
    });
  });

  document.getElementById('starRating').addEventListener('mouseleave', () => {
    updateStars(currentRating);
  });

  function updateStars(rating) {
    stars.forEach(star => {
      const starRating = parseInt(star.dataset.rating);
      if (starRating <= rating) {
        star.classList.add('active');
      } else {
        star.classList.remove('active');
      }
    });
  }

  // Feedback Form Submission
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validate rating
      if (currentRating === 0) {
        alert('Please select a rating');
        return;
      }

      // Get form values
      const name = document.getElementById('feedbackName').value.trim();
      const email = document.getElementById('feedbackEmail').value.trim();
      const message = document.getElementById('feedbackMessage').value.trim();

      // Validate inputs
      if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
      }

      // Create feedback object
      const feedback = {
        id: Date.now(),
        name: name,
        email: email,
        rating: currentRating,
        message: message,
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      };

      // Save to localStorage
      saveFeedback(feedback);

      // Add to reviews
      addReviewToDOM(feedback);

      // Show success message
      feedbackForm.classList.add('hidden');
      feedbackSuccess.classList.remove('hidden');

      // Reset form after 3 seconds
      setTimeout(() => {
        feedbackForm.reset();
        feedbackForm.classList.remove('hidden');
        feedbackSuccess.classList.add('hidden');
        currentRating = 0;
        updateStars(0);
      }, 3000);
    });
  }

  // Save feedback to localStorage
  function saveFeedback(feedback) {
    const feedbacks = getFeedbacks();
    feedbacks.unshift(feedback); // Add to beginning
    localStorage.setItem('mangesh_feedbacks', JSON.stringify(feedbacks));
  }

  // Get feedbacks from localStorage
  function getFeedbacks() {
    const feedbacks = localStorage.getItem('mangesh_feedbacks');
    return feedbacks ? JSON.parse(feedbacks) : [];
  }

  // Add review to DOM
  function addReviewToDOM(feedback) {
    // Hide no feedback message
    if (noFeedback) {
      noFeedback.classList.add('hidden');
    }

    // Create review card
    const reviewCard = document.createElement('div');
    reviewCard.className = 'review-card';
    reviewCard.innerHTML = `
      <div class="review-header">
        <span class="review-name">${feedback.name}</span>
        <span class="review-date">${feedback.date}</span>
      </div>
      <div class="review-stars">${'★'.repeat(feedback.rating)}${'☆'.repeat(5 - feedback.rating)}</div>
      <p class="review-message">${feedback.message}</p>
    `;

    // Add to container
    if (reviewsContainer) {
      reviewsContainer.insertBefore(reviewCard, reviewsContainer.firstChild);
    }
  }

  // Load feedbacks on page load
  function loadFeedbacks() {
    const feedbacks = getFeedbacks();
    
    // Add default dummy reviews if no reviews exist
    if (feedbacks.length === 0) {
      const dummyReviews = [
        {
          id: 1,
          name: 'Rahul Sharma',
          email: 'rahul@example.com',
          rating: 5,
          message: 'Amazing products! The quality exceeded my expectations. Fast delivery and excellent customer service. Will definitely buy again from Mangesh Electronics.',
          date: new Date(Date.now() - 1000 * 60 * 30).toISOString() // 30 minutes ago
        },
        {
          id: 2,
          name: 'Priya Patel',
          email: 'priya@example.com',
          rating: 4,
          message: 'Great selection of electronics. Found exactly what I was looking for at a competitive price. The website is easy to navigate and the checkout process was smooth.',
          date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() // 2 hours ago
        },
        {
          id: 3,
          name: 'Amit Kumar',
          email: 'amit@example.com',
          rating: 5,
          message: 'Premium quality products with excellent packaging. The laptop I purchased works perfectly and the customer support team was very helpful with my queries.',
          date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() // 1 day ago
        },
        {
          id: 4,
          name: 'Sneha Reddy',
          email: 'sneha@example.com',
          rating: 4,
          message: 'Good variety of products and reasonable prices. The delivery was on time and the product was in perfect condition. Overall a satisfactory shopping experience.',
          date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString() // 3 days ago
        },
        {
          id: 5,
          name: 'Vikram Singh',
          email: 'vikram@example.com',
          rating: 5,
          message: 'Outstanding service! The team went above and beyond to ensure I got the right product for my needs. Highly recommended for anyone looking for quality electronics.',
          date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString() // 7 days ago
        }
      ];
      
      dummyReviews.forEach(review => {
        saveFeedback(review);
        addReviewToDOM(review);
      });
    } else {
      if (noFeedback) {
        noFeedback.classList.add('hidden');
      }
      
      feedbacks.forEach(feedback => {
        addReviewToDOM(feedback);
      });
    }
  }

  // Get relative time string
  function getRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  // Get user initials from name
  function getInitials(name) {
    return name.split(' ').map(word => word[0]).join('').toUpperCase().substring(0, 2);
  }

  // Add review to DOM with enhanced styling
  function addReviewToDOM(feedback) {
    // Hide no feedback message
    if (noFeedback) {
      noFeedback.classList.add('hidden');
    }

    const initials = getInitials(feedback.name);
    const relativeTime = getRelativeTime(feedback.date);
    const maxLength = 150;
    const isLong = feedback.message.length > maxLength;
    const displayMessage = isLong ? feedback.message.substring(0, maxLength) + '...' : feedback.message;

    // Create review card
    const reviewCard = document.createElement('div');
    reviewCard.className = 'review-card';
    reviewCard.innerHTML = `
      <div class="review-header">
        <div class="review-avatar">${initials}</div>
        <div class="review-info">
          <span class="review-name">${feedback.name}</span>
          <span class="review-date">${relativeTime}</span>
        </div>
        <div class="review-stars">${'★'.repeat(feedback.rating)}${'☆'.repeat(5 - feedback.rating)}</div>
      </div>
      <p class="review-message ${isLong ? 'truncated' : ''}" data-full-message="${feedback.message}">${displayMessage}</p>
      ${isLong ? `<button class="read-more-btn">Read more</button>` : ''}
    `;

    // Add read more functionality
    if (isLong) {
      const readMoreBtn = reviewCard.querySelector('.read-more-btn');
      const messageEl = reviewCard.querySelector('.review-message');
      
      readMoreBtn.addEventListener('click', () => {
        if (readMoreBtn.textContent === 'Read more') {
          messageEl.textContent = feedback.message;
          messageEl.classList.remove('truncated');
          readMoreBtn.textContent = 'Read less';
        } else {
          messageEl.textContent = displayMessage;
          messageEl.classList.add('truncated');
          readMoreBtn.textContent = 'Read more';
        }
      });
    }

    // Add to container
    if (reviewsContainer) {
      reviewsContainer.insertBefore(reviewCard, reviewsContainer.firstChild);
    }
  }

  // Load feedbacks on page load
  loadFeedbacks();
})();

// Smooth scroll function for hero CTA button
function scrollToProducts() {
  const productSection = document.querySelector('.product-area');
  if (productSection) {
    productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Sticky Navbar Scroll Effect
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const menuOverlay = document.getElementById('menuOverlay');

// Dark/Light Mode Toggle
const themeToggle = document.getElementById('themeToggle');

// Check for saved theme preference or default to light
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  document.documentElement.setAttribute('data-theme', 'dark');
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// Add scroll effect with debouncing
let scrollTimeout;
window.addEventListener('scroll', () => {
  if (scrollTimeout) {
    window.cancelAnimationFrame(scrollTimeout);
  }
  scrollTimeout = window.requestAnimationFrame(() => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}, { passive: true });

// Mobile menu toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  menuOverlay.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

closeMenu.addEventListener('click', () => {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('active');
  menuOverlay.classList.remove('active');
  document.body.style.overflow = '';
});

menuOverlay.addEventListener('click', () => {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('active');
  menuOverlay.classList.remove('active');
  document.body.style.overflow = '';
});

// 3D Tilt Effect for Product Cards
document.addEventListener('DOMContentLoaded', () => {
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    let tiltTimeout;
    card.addEventListener('mousemove', (e) => {
      if (tiltTimeout) {
        window.cancelAnimationFrame(tiltTimeout);
      }
      tiltTimeout = window.requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        const percentX = (x / rect.width) * 100;
        const percentY = (y / rect.height) * 100;

        card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        card.style.setProperty('--mouse-x', `${percentX}%`);
        card.style.setProperty('--mouse-y', `${percentY}%`);
      });
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
      card.style.setProperty('--mouse-x', `50%`);
      card.style.setProperty('--mouse-y', `50%`);
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease';
    });
  });

  // Scroll-based animations with Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements with animation classes
  const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .slide-in-up, .scale-in');
  animatedElements.forEach(el => observer.observe(el));

  // Ripple Effect for Buttons
  const buttons = document.querySelectorAll('.btn, .cart-btn, .cat-btn');

  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        width: 20px;
        height: 20px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
        left: ${x - 10}px;
        top: ${y - 10}px;
      `;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Floating Particles
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDuration = `${10 + Math.random() * 20}s`;
      particle.style.animationDelay = `${Math.random() * 10}s`;
      particle.style.width = `${2 + Math.random() * 4}px`;
      particle.style.height = particle.style.width;
      particle.style.opacity = `${0.3 + Math.random() * 0.5}`;
      particlesContainer.appendChild(particle);
    }
  }

  // Cursor Glow Effect with requestAnimationFrame
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow) {
    let cursorTimeout;
    document.addEventListener('mousemove', (e) => {
      if (cursorTimeout) {
        window.cancelAnimationFrame(cursorTimeout);
      }
      cursorTimeout = window.requestAnimationFrame(() => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
        cursorGlow.classList.add('active');
      });
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursorGlow.classList.remove('active');
    });
  }

  // Magnetic Buttons Effect with requestAnimationFrame
  const magneticButtons = document.querySelectorAll('.cta-button, .theme-toggle, .cart-btn');
  magneticButtons.forEach(btn => {
    btn.classList.add('magnetic-btn');

    let magneticTimeout;
    btn.addEventListener('mousemove', (e) => {
      if (magneticTimeout) {
        window.cancelAnimationFrame(magneticTimeout);
      }
      magneticTimeout = window.requestAnimationFrame(() => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      });
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  // Parallax Scrolling for Hero Section with requestAnimationFrame
  const heroSection = document.getElementById('hero');
  const floatingCircles = document.querySelectorAll('.floating-circle');
  const glassCards = document.querySelectorAll('.glass-card');

  if (heroSection) {
    let parallaxTimeout;
    window.addEventListener('scroll', () => {
      if (parallaxTimeout) {
        window.cancelAnimationFrame(parallaxTimeout);
      }
      parallaxTimeout = window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const heroHeight = heroSection.offsetHeight;

        if (scrollY < heroHeight) {
          const progress = scrollY / heroHeight;

          floatingCircles.forEach((circle, index) => {
            const speed = 0.5 + (index * 0.2);
            circle.style.transform = `translateY(${scrollY * speed}px)`;
          });

          glassCards.forEach((card, index) => {
            const speed = 0.3 + (index * 0.1);
            card.style.transform = `translateY(${scrollY * speed}px)`;
          });
        }
      });
    }, { passive: true });
  }

  // Payment Modal Functionality
  const paymentModal = document.getElementById('paymentModal');
  const pmClose = document.getElementById('pmClose');
  const payNowBtn = document.getElementById('payNowBtn');
  const paymentLoading = document.getElementById('paymentLoading');
  const paymentSuccess = document.getElementById('paymentSuccess');

  // Payment method tabs
  const paymentTabs = document.querySelectorAll('.payment-tab');
  const paymentForms = {
    card: document.getElementById('cardForm'),
    upi: document.getElementById('upiForm'),
    netbanking: document.getElementById('netbankingForm')
  };

  paymentTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      paymentTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const method = tab.dataset.method;
      Object.values(paymentForms).forEach(form => form.classList.remove('active'));
      if (paymentForms[method]) {
        paymentForms[method].classList.add('active');
      }
    });
  });

  // UPI Payment Method Toggle (VPA vs QR)
  const upiMethodBtns = document.querySelectorAll('.upi-method-btn');
  const upiSections = {
    vpa: document.getElementById('upiVpaSection'),
    qr: document.getElementById('upiQrSection')
  };

  upiMethodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      upiMethodBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const method = btn.dataset.method;
      Object.values(upiSections).forEach(section => section.classList.remove('active'));
      if (upiSections[method]) {
        upiSections[method].classList.add('active');
      }
    });
  });

  // UPI App Selection
  const upiAppBtns = document.querySelectorAll('.upi-app-btn');
  let selectedUpiApp = 'phonepe';

  upiAppBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      upiAppBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedUpiApp = btn.dataset.app;
    });
  });

  // Card preview live update
  const cardName = document.getElementById('cardName');
  const cardNumber = document.getElementById('cardNumber');
  const cardExpiry = document.getElementById('cardExpiry');
  const cardCvv = document.getElementById('cardCvv');

  const previewCardName = document.getElementById('previewCardName');
  const previewCardNumber = document.getElementById('previewCardNumber');
  const previewCardExpiry = document.getElementById('previewCardExpiry');
  const cardPreview = document.getElementById('cardPreview');

  cardName.addEventListener('input', (e) => {
    previewCardName.textContent = e.target.value.toUpperCase() || 'YOUR NAME';
  });

  cardNumber.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    
    // Format as XXXX XXXX XXXX XXXX
    let formatted = '';
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += value[i];
    }
    
    e.target.value = formatted;
    previewCardNumber.textContent = formatted || '•••• •••• •••• ••••';
  });

  cardExpiry.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
    previewCardExpiry.textContent = value || 'MM/YY';
  });

  // 3D tilt effect on card preview
  cardPreview.addEventListener('mousemove', (e) => {
    const rect = cardPreview.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    cardPreview.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  cardPreview.addEventListener('mouseleave', () => {
    cardPreview.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  });

  // Luhn algorithm for card validation
  function luhnCheck(cardNumber) {
    const digits = cardNumber.replace(/\D/g, '');
    let sum = 0;
    let isEven = false;
    
    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits[i], 10);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    return sum % 10 === 0;
  }

  // Pay Now button
  payNowBtn.addEventListener('click', () => {
    const activeMethod = document.querySelector('.payment-tab.active').dataset.method;
    
    if (activeMethod === 'card') {
      const name = cardName.value.trim();
      const number = cardNumber.value.replace(/\s/g, '');
      const expiry = cardExpiry.value;
      const cvv = cardCvv.value;
      
      if (!name || !number || !expiry || !cvv) {
        alert('Please fill in all card details');
        return;
      }
      
      if (number.length !== 16 || !luhnCheck(number)) {
        alert('Please enter a valid card number');
        return;
      }
      
      if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        alert('Please enter expiry date in MM/YY format');
        return;
      }
      
      if (cvv.length < 3) {
        alert('CVV must be at least 3 digits');
        return;
      }
      
      // Save card if checkbox is checked
      if (document.getElementById('saveCard').checked) {
        localStorage.setItem('savedCard', JSON.stringify({ name, number: number.substring(0, 4) + '********' + number.substring(12), expiry }));
      }
    } else if (activeMethod === 'upi') {
      const activeUpiMethod = document.querySelector('.upi-method-btn.active').dataset.method;
      
      if (activeUpiMethod === 'vpa') {
        const mobileNumber = document.getElementById('mobileNumber').value.trim();
        const upiId = document.getElementById('upiId').value.trim();
        
        if (!mobileNumber || mobileNumber.length !== 10) {
          alert('Please enter a valid 10-digit mobile number');
          return;
        }
        
        if (!upiId || !upiId.includes('@')) {
          alert('Please enter a valid UPI ID (e.g., name@upi)');
          return;
        }
        
        // Save selected UPI app
        localStorage.setItem('selectedUpiApp', selectedUpiApp);
      } else if (activeUpiMethod === 'qr') {
        // QR code payment - just proceed
        console.log('QR Code payment initiated');
      }
    } else if (activeMethod === 'netbanking') {
      const bank = document.getElementById('bankSelect').value;
      if (!bank) {
        alert('Please select a bank');
        return;
      }
    }
    
    // Show loading
    paymentLoading.classList.remove('hidden');
    
    // Simulate payment processing
    setTimeout(() => {
      paymentLoading.classList.add('hidden');
      paymentSuccess.classList.remove('hidden');
      
      // Clear cart after successful payment
      state.cart = {};
      saveCart();
      renderCart();
      cartCount.textContent = '0';
    }, 2000);
  });

  // Close payment modal
  if (pmClose) {
    pmClose.addEventListener('click', () => {
      paymentModal.classList.add('hidden');
      paymentSuccess.classList.add('hidden');
    });
  }

  // Close payment modal function for success button
  window.closePaymentModal = function() {
    paymentModal.classList.add('hidden');
    paymentSuccess.classList.add('hidden');
  };

  // Toggle payment password visibility
  window.togglePaymentPassword = function(inputId) {
    const input = document.getElementById(inputId);
    const toggle = input.nextElementSibling.nextElementSibling;
    const icon = toggle.querySelector('.eye-icon');
    
    if (input.type === 'password') {
      input.type = 'text';
      icon.textContent = '🙈';
    } else {
      input.type = 'password';
      icon.textContent = '👁️';
    }
  };

  // Load saved card data
  const savedCard = localStorage.getItem('savedCard');
  if (savedCard) {
    const cardData = JSON.parse(savedCard);
    // Pre-fill if needed
  }
});
