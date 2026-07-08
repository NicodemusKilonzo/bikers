import React from 'react'

const Carousel = () => {
    return (
        <section className="row m-0 p-0">
            <div className="col-md-12 p-0">
                {/* carousel container - no extra margin so it sits under the navbar */}
                <div className="carousel slide" id="mycarousel" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src={process.env.PUBLIC_URL + '/images/it.jpeg'} alt="slide 1" style={{ width: '100%', height: 400, objectFit: 'cover' }} />
                        </div>
                        <div className="carousel-item">
                            <img src="images/allexbyta-motorcycle-7721793.jpg" alt="slide 2" style={{ width: '100%', height: 400, objectFit: 'cover' }} />
                        </div>
                        <div className="carousel-item">
                            <img src="images/tlanbacher-ktm-390-duke-7224644.jpg" alt="slide 3" style={{ width: '100%', height: 400, objectFit: 'cover' }} />
                        </div>
                        <div className="carousel-item">
                            <img src="images/dangrafart-motorcycle-6497541.jpg" alt="slide 4" style={{ width: '100%', height: 400, objectFit: 'cover' }} />
                        </div>
                    </div>

                    {/* controls placed outside the inner */}
                    <a href="#mycarousel" className="carousel-control-prev" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon bg-danger"></span>
                    </a>
                    <a href="#mycarousel" className="carousel-control-next" data-bs-slide="next">
                        <span className="carousel-control-next-icon bg-danger"></span>
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Carousel