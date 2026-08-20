import React from 'react'

const Carousel = () => {
  return (
      <section class="row">
        <div class="col-md-12">
            <div class="carousel slide" data-bs-ride="carousel" id="mycarousel">
                {/* <!-- division containing images  --> */}
                 {/* <!-- previous contol icon  --> */}
                  <a href="#mycarousel" class="carousel-control-prev" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon bg-warning"></span>
                  </a>
                  <a href="#mycarousel" class="carousel-control-next">
                    <span class="carousel-control-next-icon bg-warning"></span>
                  </a>
                  {/* <!-- next control icon --> */}
                   <div class="carousel-inner">
                    {/* <!-- div with image 1 --> */}
                     <div class="carousel-item active" data-bs-slide="next">
                       <img src="images/slide3.jpg" alt="slide1"/>
                        
                     </div>
                     {/* <!-- div with image 2 --> */}
                      <div class="carousel-item"><img src="images/slide2.jpg" alt="slide2"/></div>
                     {/* <!-- div with image 3 --> */}
                      <div class="carousel-item">
                        <img src="images/slide3.jpg" alt="slide3"/>
                      </div>
                     {/* <!-- div with image 4 --> */}
                      <div class="carousel-item">
                        <img src="images/slide4.jpg" alt="slide 4"/>
                      </div>


                   </div>
            </div>
        </div>
        <br/>
      </section>
  )
}

export default Carousel