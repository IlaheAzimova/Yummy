const dropmenu = document.getElementById('dropmenu')
const menubar = document.getElementById('menubar')
function dropdown() {
    dropmenu.style.display == 'none' ? dropmenu.style.display = 'block' : dropmenu.style.display = 'none'
}
function openmenu() {
    if (menubar.style.left === '-100%') {
        menubar.style.left = 0;
        menubar.classList.add('openmenu')
    } else {
        menubar.style.left = '-100%';
    }

}

const yemekler = document.getElementById('yemekler')
yemek.map(item =>
    yemekler.innerHTML += `
    <div class="card my-5 "  data-aos="fade-up" data-aos-duration="1000">
                        <img src="${item.img}" alt="" class="w-[70%] mx-auto">
                        <div class="text-center my-3">
                            <h4 class="text-[#37373f] text-[24px]">${item.title}</h4>
                            <p class="text-[#2125298c]">
                                ${item.ingredient}
                            </p>
                            <span class="text-[#ce1212] text-[24px] font-[700]">${item.price}</span>

                        </div>


                    </div>
    `
)

const swip = document.getElementById('swip')
swiperitem.map(item =>
    swip.innerHTML += `
        <div class="swiper-slide"  data-aos="fade-up" data-aos-duration="1000">
                             <div class="lg:flex items-center">
                             <div class="flex gap-6 ">
                             <div class="lg:w-[60%] mx-auto flex gap-6">
                             <hr class="border-0 bg-[#ce1212] w-2 h-58">
                                <div class="text ">
                                    <i class="fa-solid fa-quote-left text-[#ce121286]"></i>
                                    <span class="italic text-[#212529] w-[60%]">${item.comment}</span>
                                    <i class="fa-solid fa-quote-right text-[#ce121286]"></i>
                                    <h3 class="text-[#37373f] font-bold text-[20px] mt-3"
                                        style="font-family: 'Amatic Sc';">
                                        ${item.name}
                                    </h3>
                                    <h4 class="text-[14px] text-[#212529a3]" style="font-family: 'Amatic Sc';">${item.job}</h4>
                                    <div class="flex my-3">
                                        <i class="fa-solid fa-star text-[#ffc107]"></i>
                                        <i class="fa-solid fa-star text-[#ffc107]"></i>
                                        <i class="fa-solid fa-star text-[#ffc107]"></i>
                                        <i class="fa-solid fa-star text-[#ffc107]"></i>
                                        <i class="fa-solid fa-star text-[#ffc107]"></i>
                                    </div>

                                </div>

                             </div>
                                
                            </div>
                            <div>
                            <img src="${item.img}" alt="" class="rounded-[100%] my-5"></div>
                             </div>
                            
                            
                        </div>
    
    `
)
const parties = document.getElementById('parties')
events.map(item =>
    parties.innerHTML += `
    <div class="swiper-slide"  data-aos="fade-up" data-aos-duration="1000">
                            <div class="party relative "
                                style=" background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('${item.background}') center/cover; height: 70vh;">
                                <div class="text-white absolute left-10 bottom-10">
                                    <h3 class="text-[24px] font-[700]" style="font-family: Amatic Sc;">${item.type}
                                    </h3>
                                    <span class="text-[32px] font-[700] py-2">${item.price}
                                        <hr class="border-0 bg-[#ce1212] h-0.5 w-20">
                                    </span>
                                    <p class="text-[#fffc] py-2 text-[1rem]">
                                      ${item.about}
                                    </p>

                                </div>

                            </div>



                        </div>
    `
)
const chefs = document.getElementById('chefs')
chefdetails.map(item =>
    chefs.innerHTML += `
    <div class="chefcard hover:scale-105 hover:duration-300 bg-white shadow-lg relative" >
    <div data-aos="fade-up" data-aos-duration="1000">
    
                       <div class="w-full flex justify-center">
                        <img src="${item.img}" alt=""></div>
                       
                        <div
                            class="social bg-[#ffffff67] p-2 flex flex-col gap-4 rounded-md text-[gray] text-[20px] absolute right-5 top-5" >
                            <i class="fa-brands fa-x-twitter"></i>
                            <i class="fa-brands fa-facebook"></i>
                            <i class="fa-brands fa-instagram"></i>
                            <i class="fa-brands fa-linkedin"></i>
                        </div>
                        <div class="text-center py-10">
                            <h4 class="text-[#37373f] text-[20px] font-[700]">${item.name}</h4>
                            <span class="text-[#37373f84] text-[14px] py-2">${item.job}</span>
                            <p class="text-[#212529b8] text-[14px] italic py-3">${item.about}</p>

                        </div></div>


                    </div>
    
    `
)
const gallery = document.getElementById('gallery')
galleryimg.map(item =>
    gallery.innerHTML += `
     <div class="swiper-slide ">
    <img src="${item.img}" alt="Gallery image">
    </div>
    `
)