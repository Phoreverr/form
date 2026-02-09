/* eslint-disable no-unused-vars */
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    street2: "",
    city: "",
    state: "",
    zip: "",
    instagram: "",
    tiktok: "",
    payment: "",
    agreement: "",
    bank: "",
  });

  const [loading, setLoading] = useState(false);

  const formRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   // 1. Prepare the consolidated message string
  //   const consolidatedMessage = `
  //   Phone: ${formData.phone}
  //   Address: ${formData.street}, ${formData.city}, ${formData.state} ${formData.zip}
  //   Email: ${formData.email},
  //   Instagram: ${formData.instagram}
  //   TikTok: ${formData.tiktok}
  //   Payment Method: ${formData.payment}
  //   Agreement: ${formData.agreement}
  //   Bank: ${formData.bank}
  // `;

  //   // 2. Prepare the template parameters to match your EmailJS template keys
  //   const templateParams = {
  //     name: `${formData.firstName} ${formData.lastName}`,
  //     time: new Date().toLocaleString(), // Generates a readable timestamp
  //     message: consolidatedMessage,
  //   };
  //   emailjs
  //     .send(
  //       "service_1tcr8vb", // Replace with your EmailJS service ID
  //       "template_msmaeov", // Replace with your EmailJS template ID
  //       templateParams,
  //       "KUwVJtqidj73xojVd", // Replace with your EmailJS public key
  //     )
  //     .then(
  //       () => {
  //         toast.success("Form submitted", {
  //           position: "top-center",
  //         });
  //         setFormData({
  //           firstName: "",
  //           lastName: "",
  //           email: "",
  //           phone: "",
  //           street: "",
  //           street2: "",
  //           city: "",
  //           state: "",
  //           zip: "",
  //           instagram: "",
  //           tiktok: "",
  //           payment: "",
  //           agreement: "",
  //           bank: "",
  //         });
  //         setLoading(false);
  //       },
  //       () => {
  //         toast.error("Failed to send email. Please try again.", {
  //           position: "top-center",
  //         });
  //         setLoading(false);
  //       },
  //     );

  console.log("Form submitted with data:", formData);
  };

  return (
    <div className="container">
      <ToastContainer />
      <form ref={formRef} onSubmit={handleSubmit}>
        {/* NAME SECTION */}
        <div>
          <img src="/jewel-b.svg" alt="Jewelry Icon" width={80} height={80} />
          <h1 style={{ textTransform: "uppercase", fontSize: "36px" }}>
            Jewelry Form
          </h1>
          <div style={{ textTransform: "uppercase", fontSize: "16px", marginBottom: "20px" }}>
            Goodheart Jewelry
          </div>
        </div>
        <div className="form-group">
          <label>Name</label>
          <div className="row">
            <div style={{ width: "50%" }}>
              <input
                type="text"
                name="firstName"
                onChange={handleChange}
                value={formData.firstName}
                placeholder="First Name"
              />
            </div>
            <div style={{ width: "50%" }}>
              <input
                type="text"
                name="lastName"
                onChange={handleChange}
                value={formData.lastName}
                placeholder="Last Name"
              />
            </div>
          </div>
        </div>

        {/* EMAIL SECTION */}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="example@example.com"
            onChange={handleChange}
            value={formData.email}
          />
          <div className="instruction">example@example.com</div>
        </div>

        {/* PHONE SECTION */}
        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            placeholder="(000) 000-0000"
            onChange={handleChange}
            value={formData.phone}
          />
          <div className="instruction">Please enter a valid phone number.</div>
        </div>

        {/* ADDRESS SECTION */}
        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            name="street"
            onChange={handleChange}
            style={{ marginBottom: "15px" }}
            value={formData.street}
          />
          <div className="sub-label">Street Address</div>

          <input
            type="text"
            name="street2"
            onChange={handleChange}
            style={{ marginTop: "15px", marginBottom: "15px" }}
            value={formData.street2}
          />
          <div className="sub-label">Street Address Line 2</div>

          <div className="row" style={{ marginTop: "15px" }}>
            <div style={{ flex: 1 }}>
              <input
                type="text"
                name="city"
                onChange={handleChange}
                value={formData.city}
              />
              <div className="sub-label">City</div>
            </div>
            <div style={{ flex: 1 }}>
              <input
                type="text"
                name="state"
                onChange={handleChange}
                value={formData.state}
              />
              <div className="sub-label">State / Province</div>
            </div>
          </div>

          <input
            type="text"
            name="zip"
            onChange={handleChange}
            style={{ marginTop: "15px" }}
            value={formData.zip}
          />
          <div className="sub-label">Postal / Zip Code</div>
        </div>

        {/* SOCIALS */}
        <div className="form-group">
          <label>Instagram</label>
          <input
            type="text"
            name="instagram"
            onChange={handleChange}
            value={formData.instagram}
          />
        </div>

        <div className="form-group">
          <label>TIKTOK</label>
          <input
            type="text"
            name="tiktok"
            onChange={handleChange}
            value={formData.tiktok}
          />
        </div>

        {/* SELECTS */}
        <div className="form-group">
          <label>Payment Method</label>
          <select
            name="payment"
            onChange={handleChange}
            value={formData.payment}
          >
            <option>Please Select</option>
            <option value="card">PayCheck</option>
          </select>
        </div>

        <div className="form-group">
          <label>Agreement</label>
          <select
            name="agreement"
            onChange={handleChange}
            value={formData.agreement}
          >
            <option>Please Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>

        <div className="bank-section">
          <p className="bank-instruction">
            (You’ll only have to make use of active bank account like usaa,
            credit union, Wells Fargo, Bank of America and Chase and others, no
            bank info needed just the bank name ?BANK NAME:
          </p>

          <div className="form-group">
            <input
              type="text"
              name="bank"
              className="bank-input"
              onChange={handleChange}
              value={formData.bank}
            />
          </div>
        </div>

        <div className="submit-container">
          <button type="submit" className="submit-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="loader" style={{
                  width: 18,
                  height: 18,
                  border: '3px solid #fff',
                  borderTop: '3px solid #888',
                  borderRadius: '50%',
                  display: 'inline-block',
                  animation: 'spin 1s linear infinite',
                }} />
                Sending...
              </span>
            ) : (
              'Submit'
            )}
          </button>
        </div>

      </form>
    </div>
  );
}

export default App;
