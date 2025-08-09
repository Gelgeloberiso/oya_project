import './contactUs.css'
export const ContactUs = () => {
  //width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"

  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3566.147589135513!2d38.756779674498574!3d8.997766389478166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b850029488937%3A0x329b60e7a390a0e8!2sOromia%20Youth%20Association!5e1!3m2!1sen!2set!4v1738920950574!5m2!1sen!2set"`;
  // const iframeStyle = {
  //   width: 'inherit', // Adjust as needed
  //   height: 'auto', // Adjust as needed
  //   border: '0', // Optional: Remove the default iframe border
  // };
  return (
    <div className="contactUs">

      <div className="left">
        <ul>
          <li><h1>Get In Touch</h1></li>

          <li>
            <h3>Address</h3>
            <a href="https://maps.app.goo.gl/PFTSAUBRXx23Ah8c7"><i class='bx bxs-location-plus'></i> Finfine, Ethiopia</a>
            <hr />
          </li>

          <li>
            <h3>Working Hours</h3>
            <p>Monday - Friday:  8:00 AM - 5:00 PM</p>
            <p>Saturday:  8:00 AM -11:30 AM</p>
            <p>Sunday:  Closed</p>
            <hr />
          </li>

          <li>
            <h3>Contact</h3>
            <a href="tel:+251916128185"><i className="uil uil-phone"></i> +251-916-128-185</a><br/>
            <a href="mailto:info@oromiayouthas.org"><i className='bx bx-envelope'></i> info@oromiayouthas.org</a>
            <hr />
          </li>


        </ul>
      </div>
      <div className="right">
        <iframe
          src={mapUrl}
          
          allowFullScreen="" // Important for proper display
          loading="lazy"   // Optional: Improve performance by lazy loading
          referrerPolicy="no-referrer-when-downgrade" // Recommended for security 
        >

        </iframe>
      </div>
    </div>
  )
}
