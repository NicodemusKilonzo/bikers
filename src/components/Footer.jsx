import React from 'react'

const Footer = () => {
    return (
        <div>

            <section class="row p-3 bg-dark">
                {/* <!-- child 1  --> */}
                <div class="col-md-4 tinos-bold-italic">
                    <h2 class="text-center text-light">About us</h2>
                    <p class="text-light ">Bikers Garage is a worldwide collection of diverse items. We are one of the best retailers with high quality items of affordable price.</p>
                </div>
                {/* <!-- child 2  --> */}
                <div class="col-md-4 tinos-bold-italic">
                    <h2 class="text-center text-light">Contact Us</h2>
                    <form action="">
                        <input type="email" class="form-control" placeholder="Enter Your Email" /><br /><br />
                        <textarea name="" id="" cols="30" rows="10" class="form-control" placeholder="Leave a comment"></textarea><br />
                        <input type="submit" class="btn btn-outline-danger" value="send message" />
                    </form>
                </div>
                {/* <!-- child 3  --> */}
                <div class="col-md-4 tinos-bold-italic">
                    <h2 class="text-center text-white">Stay connected</h2>
                    <a href="https://www.facebook.com">
                        <img src="images/fb.png" alt="Facebook" />
                    </a>
                    <a href="https://www.instagram.com">
                        <img src="images/in.png" alt="Instagram" />
                    </a>
                    <a href="https://x.com">
                        <img src="images/x.png" alt="Twitter" />
                    </a>
                    <p className='text-light'>You can find us in any of our socials above.You can also share your feedback with us.</p>
                </div>
            </section>

        </div>
    )
}

export default Footer
