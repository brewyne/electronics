import React from 'react'

const Footer = () => {
  return (
    <div>
            <section class="row bg-warning p-4">
        <div class="col-md-4">
            <h3 class="text-center text-white">About Us</h3>
            <div class="p text-white">
                we are located along waiyaki way opposite to lions gate inside haven court and second floor of the
                building.wer ensure we offer quality electronics to sustify the customers.
            </div>
        </div>
        <div class="col-md-4">
            <h3 class="text-center text-white">Contact Us</h3>
            <form action="">
                <input type="email" placeholder="enteryour email" class="form-control"/> <br />
                <textarea placeholder="leave a comment " class="form-control"></textarea>
            </form> <br />
            <input type="button" value="Send Message" class=" btn btn-outline-danger"/>
        </div>
        <div class="div col-md-4">
            <h3 class="text-center text-white">Stay connected</h3>
            <a href="https://www.facebook.com"><img src="images/fb.png" alt="facebook"/></a>
            <a href="https://www.instagram.com"><img src="images/in.png" alt="gram"/></a>
            <a href="https://www.x.com"><img src="images/x.png" alt="x"/></a>
            <p>Reach us through this platforms.we are always connected for 24hrs and ready to sderve our customers with deligence.Ou</p>
        </div>

    </section>
    <footer className="bg-dark p-3 text-center"><b className="text-white">Developed by Brewyne©all rights reserved.</b></footer>
    </div>
  )
}

export default Footer