
   let searchForm = document.querySelector('.search_form');
    document.querySelector('#searchBtn').onclick = () =>{
      searchForm.classList.toggle('active');
      shoppingCart.classList.remove('active');
      userLogin.classList.remove('active');
      navView.classList.remove('display');
    }

    let shoppingCart = document.querySelector('.shopping_cart');
    document.querySelector('#shoppingCart').onclick = () =>{
      shoppingCart.classList.toggle('active');
      searchForm.classList.remove('active');
      userLogin.classList.remove('active');
      navView.classList.remove('display');
    }
    let userLogin = document.querySelector('.login-form');
    document.querySelector('#user').onclick = () => {
      userLogin.classList.toggle('active');
      searchForm.classList.remove('active');
      shoppingCart.classList.remove('active');
      navView.classList.remove('display');
    }
     

    let navView = document.querySelector('.hide');
    document.querySelector('#menuBtn').onclick = () => {
      navView.classList.toggle('display');
      searchForm.classList.remove('active');
      shoppingCart.classList.remove('active');
      userLogin.classList.remove('active');
    }

    window.onscrool= () =>{
      searchForm.classList.remove('active');
      shoppingCart.classList.remove('active');
      userLogin.classList.remove('active');
      navView.classList.remove('display');
    }

// Product Section

    const swiper = new Swiper('.swiper', {
      loop: true,
      grabCursor: true,
      spaceBetween:30,
      autoplay:{
        delay:1500,
        disableOnInteraction:false,
      },

      // If we need pagination
      pagination: {
        el: '.swiper-pagination',
        clickable:true,
        dynamicBullets: true,
      },

      // Navigation arrows
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },

      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
         1300: {
          slidesPerView: 4,
        },
      },
    });