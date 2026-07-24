import React from 'react'

const Videos = () => {
  return (
    <div>
      <div className="container mt-5">
        {/* section 1 */}
        <h2 className="text-center text-success mb-4">Farming Tutorials</h2>
        <section className="row">
          {/* child goes her  */}
          <div className="col-md mb-4">
            <iframe width="100%" height="315" src="https://www.youtube.com/embed/Rosy0grfaUI?si=RIo-O6NhbboVvfrV" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <h5 className="mt-2 text-center">Farm Robots</h5>
            <p className="text-center text-muted">Learn how robots are transforming modern farming.</p>
          </div>
          {/* child two goes here */}
          <div className="col-md-4 mb-4">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/TynrTOU0eO4?si=hhtNqCOAxFOUbdos" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

          </div>
          {/* child 3three goes here */}
          <div className="col-md-4 mb-4">
           <iframe width="560" height="315" src="https://www.youtube.com/embed/ouwfCFIwQLE?si=Ysc-hQHcs2orXDK1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>

        </section>
        {/* end of the seection */}
        <hr className="my-5" />
        {/* section2 goes here */}
               <section className="row">
          {/* child goes her  */}
          <div className="col-md mb-4">
             <iframe width="100%" height="315" src="https://www.youtube.com/embed/HMX0vrJj5nM?si=ZD0vY2iX7mGKz4hn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <h5 className="mt-2 text-center">Farm Robots</h5>
            <p className="text-center text-muted">Learn how robots are transforming modern farming.</p>
          </div>
          {/* child two goes here */}
          <div className="col-md-4 mb-4">
            <iframe width="100%" height="315" src="https://www.youtube.com/embed/W5nBLLkxMdM?si=mZSrHUyUWt43gtHH" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

          </div>
          {/* child 3three goes here */}
          <div className="col-md-4 mb-4">
           <iframe width="100%" height="315" src="https://www.youtube.com/embed/0QtjLr0Nx44?si=rf4O7zNfE-ZE_wLB" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>

        </section>
      </div>
    </div>
  )
}

export default Videos