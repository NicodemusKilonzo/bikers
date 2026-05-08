 import React from 'react'
 
 const Carousel = () => {
   return (
        <section class="row">
            <div class="col-md-12"/>
                {/* <!-- a division containing carousel comtent --> */}
                <div class="carousel slide" id="mycarousel" data-bs-ride="carousel">
                    {/* <!-- division containing images  --> */}
                    <div class="carousel-inner">
                        {/* <!-- div with image 1  --> */}
                        <div class="carousel-item active">
                            <img src="images/ducati-999-6835543_960_720.jpg" alt="slide 1" width="100%" height="400px" />
                        </div>
                        {/* <!-- div with image 2  --> */}
                        <div class="carousel-item">
                            <img src="images/allexbyta-motorcycle-7721793.jpg" alt="slide 2" width="100%" height="400"/>
                        </div>
                        {/* <!-- div with image 3  --> */}
                        <div class="carousel-item">
                            <img src="images/tlanbacher-ktm-390-duke-7224644.jpg" alt="slide 3" height="400px" width="100%"/>
                        </div>
                        {/* <!-- div with image 4  --> */}
                        <div class="carousel-item">
                            <img src="images/dangrafart-motorcycle-6497541.jpg" alt="" height="400px" width="100%"/>
                        </div>
                        {/* <!-- previous control  --> */}
                        <a href="#mycarousel" class="carousel-control-prev" data-bs-slide="prev">
                            <span class="carousel-control-prev-icon bg-danger"></span>
                        </a>
                        {/* <!-- next control  --> */}
                        <a href="#mycarousel" class="carousel-control-next" data-bs-slide="next">
                            <span class="carousel-control-next-icon bg-danger"></span>
                        </a>
                    </div>
                </div>
        </section>
   )
 }
 
 export default Carousel