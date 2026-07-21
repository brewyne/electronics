import React from 'react'

const Navbar = () => {
  return (
        <section class="row">
        <div class="col-md-12">
            <nav class="navbar navbar-expand-md bg-danger">
            {/* <!-- brand --> */}
              <a href="/" class="navbar-brand"><b class="text-white">sokogarden electronics</b></a>
             {/* <!-- button --> */}
               
              <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#dennis">
                 <span class="navbar-toggler-icon"></span>
              </button>
              {/* <!-- division containing links --> */}
              
              
                <div class="collapse navbar-collapse" id="dennis">
                    {/* <!-- left links --> */}
                     <div class="navbar-nav">
                        <a href="/" class="nav-link">Home</a>
                        <a href="/signin" class="nav-link">Signin</a>
                        <a href="/signup" class="nav-link">Signup</a>
                        <a href="/addproduct" class="nav-link">Addpoduct</a>
                        <a href="" class="nav-link">electronics</a>
                        <a href="" class="nav-link">compound</a>
                     </div>

                </div>
        </nav>
    </div>
     </section>
  )
}

export default Navbar