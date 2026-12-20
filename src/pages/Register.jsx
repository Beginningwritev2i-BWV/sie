import { useState } from "react";

const steps = [
  "Personal Details",
  "Nominee Details",
  "Bank Details",
  "Legal Documents",
  "Nominee Documents",
  "Review & Submit",
];

const initialData = {
  firstName: "",
  middleName: "",
  lastName: "",
  dob: "",
  gender: "",
  mobile: "",
  alternateMobile: "",
  email: "",
  password: "",
  confirmPassword: "",
  address: "",
  locality: "",
  city: "",
  district: "",
  state: "",
  pincode: "",
  country: "India",
  referralCode: "",

  nomineeName: "",
  nomineeDob: "",
  nomineeRelation: "",
  nomineeMobile: "",
  nomineeEmail: "",
  nomineeAddress: "",
  nomineeCity: "",
  nomineeState: "",
  nomineePincode: "",
  nomineeIsMinor: "No",
  guardianName: "",
  guardianRelation: "",

  accountHolder: "",
  bankName: "",
  accountNumber: "",
  confirmAccountNumber: "",
  ifsc: "",
  accountType: "",
  branchName: "",

  panNumber: "",
  identityType: "",
  identityNumber: "",
};

const requiredFields = [
  ["firstName", "First name"],
  ["lastName", "Last name"],
  ["dob", "Date of birth"],
  ["gender", "Gender"],
  ["mobile", "Mobile number"],
  ["email", "Email address"],
  ["password", "Password"],
  ["confirmPassword", "Confirm password"],
  ["address", "Residential address"],
  ["city", "City"],
  ["district", "District"],
  ["state", "State"],
  ["pincode", "PIN code"],
  ["referralCode", "Referral code"],

  ["nomineeName", "Nominee legal name"],
  ["nomineeDob", "Nominee date of birth"],
  ["nomineeRelation", "Nominee relationship"],
  ["nomineeMobile", "Nominee mobile"],
  ["nomineeAddress", "Nominee address"],

  ["accountHolder", "Account holder name"],
  ["bankName", "Bank name"],
  ["accountNumber", "Account number"],
  ["confirmAccountNumber", "Confirm account number"],
  ["ifsc", "IFSC code"],
  ["accountType", "Account type"],
  ["branchName", "Branch name"],

  ["panNumber", "PAN number"],
  ["identityType", "Identity document type"],
  ["identityNumber", "Identity document number"],
];

const documentFields = [
  ["panFile", "PAN Card"],
  ["identityFile", "Identity Proof"],
  ["addressFile", "Address Proof"],
  ["photoFile", "Applicant Photograph"],
  ["signatureFile", "Applicant Signature"],
  ["bankFile", "Cancelled Cheque / Bank Proof"],
];

const nomineeDocumentFields = [
  ["nomineeIdentityFile", "Nominee Identity Proof"],
  ["nomineeConsentFile", "Nominee Consent / Declaration"],
  ["guardianFile", "Guardian Proof (if applicable)"],
];

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = "",
  options,
}) {
  return (
    <div className="reg-field">
      <label htmlFor={name}>
        {label} {required && <span>*</span>}
      </label>

      {options ? (
        <select
          id={name}
          name={name}
          value={value || ""}
          onChange={onChange}
          required={required}
        >
          <option value="">Select {label}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value || ""}
          onChange={onChange}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          required={required}
        />
      )}
    </div>
  );
}

function UploadField({ label, name, file, onChange, required = false }) {
  return (
    <div className="reg-upload">
      <label htmlFor={name}>
        {label} {required && <span>*</span>}
      </label>

      <label className="reg-upload-box" htmlFor={name}>
        <span className="reg-upload-icon">↑</span>
        <strong>{file?.name || "Choose document"}</strong>
        <small>JPG, PNG or PDF · Maximum 5 MB</small>
        <input
          id={name}
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={(event) => onChange(name, event.target.files?.[0] || null)}
        />
      </label>
    </div>
  );
}

export default function Register() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initialData);
  const [files, setFiles] = useState({});
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setData((previous) => ({ ...previous, [name]: value }));
  };

  const updateFile = (name, file) => {
    setFiles((previous) => ({ ...previous, [name]: file }));
  };

  const validateStep = () => {
    setError("");

    let fields = [];

    if (step === 0) {
      fields = requiredFields.slice(0, 14);
    } else if (step === 1) {
      fields = requiredFields.slice(14, 19);
    } else if (step === 2) {
      fields = requiredFields.slice(19, 26);
    } else if (step === 3) {
      fields = requiredFields.slice(26, 29);
    }

    const missing = fields.find(([key]) => !String(data[key] || "").trim());

    if (missing) {
      setError(`Please enter ${missing[1]}.`);
      return false;
    }

    if (step === 0) {
      if (data.password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return false;
      }
      if (data.password !== data.confirmPassword) {
        setError("Password and confirm password do not match.");
        return false;
      }
      if (!/^\d{10}$/.test(data.mobile)) {
        setError("Enter a valid 10-digit mobile number.");
        return false;
      }
      if (!/^\d{6}$/.test(data.pincode)) {
        setError("Enter a valid 6-digit PIN code.");
        return false;
      }
    }

    if (step === 1) {
      if (data.nomineeIsMinor === "Yes" &&
          (!data.guardianName.trim() || !data.guardianRelation.trim())) {
        setError("Please enter the guardian details for a minor nominee.");
        return false;
      }
    }

    if (step === 2 && data.accountNumber !== data.confirmAccountNumber) {
      setError("Bank account numbers do not match.");
      return false;
    }

    if (step === 3) {
      const missingFile = documentFields.find(([key]) => !files[key]);
      if (missingFile) {
        setError(`Please upload ${missingFile[1]}.`);
        return false;
      }
      if (files.bankFile && files.bankFile.size > 5 * 1024 * 1024) {
        setError("Bank proof file must be 5 MB or smaller.");
        return false;
      }
    }

    if (step === 4) {
      if (!files.nomineeIdentityFile) {
        setError("Please upload nominee identity proof.");
        return false;
      }
      if (data.nomineeIsMinor === "Yes" && !files.guardianFile) {
        setError("Please upload guardian proof for a minor nominee.");
        return false;
      }
    }

    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((previous) => Math.min(previous + 1, 5));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const previousStep = () => {
    setError("");
    setStep((previous) => Math.max(previous - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitRegistration = (event) => {
    event.preventDefault();
    setError("");

    if (!accepted) {
      setError("Please accept the declarations before submitting.");
      return;
    }

    // Backend integration is required before real registration.
    // Do not mark the account as registered until the server confirms it.
    setError(
      "The registration form is ready. Connect the secure backend and document storage before accepting real applications."
    );
  };

  const fullName = [
    data.firstName,
    data.middleName,
    data.lastName,
  ].filter(Boolean).join(" ");

  if (submitted) {
    return (
      <main className="reg-page">
        <div className="reg-success">
          <div className="reg-success-icon">✓</div>
          <h1>Registration Submitted</h1>
          <p>Your application has been received.</p>
          <p>Account activation will be subject to verification.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="reg-page">
      <div className="reg-shell">
        <header className="reg-header">
          <a href="/" className="reg-brand">
            <img src="/images/logo.png" alt="Shivaura Infinity" />
            <span>SHIV AURA INFINITY</span>
          </a>
          <p>INDIVIDUAL MEMBERSHIP REGISTRATION</p>
        </header>

        <section className="reg-intro">
          <span className="reg-eyebrow">MEMBER REGISTRATION</span>
          <h1>Create Your Account</h1>
          <p>
            Complete your personal details and submit your application
            for verification.
          </p>
        </section>

        <section className="reg-card">
          <div className="reg-progress-heading">
            <div>
              <span>REGISTRATION PROCESS</span>
              <h2>Step {step + 1} of {steps.length}</h2>
            </div>
            <strong>{Math.round(((step + 1) / steps.length) * 100)}%</strong>
          </div>

          <div className="reg-progress-track">
            <div
              className="reg-progress-fill"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>

          <div className="reg-step-list">
            {steps.map((item, index) => (
              <div
                key={item}
                className={`reg-step ${index === step ? "active" : ""} ${
                  index < step ? "completed" : ""
                }`}
              >
                <span>{index < step ? "✓" : index + 1}</span>
                <small>{item}</small>
              </div>
            ))}
          </div>

          <form onSubmit={submitRegistration}>
            {step === 0 && (
              <section className="reg-section">
                <div className="reg-section-title">
                  <span>01</span>
                  <div>
                    <h2>Personal Information</h2>
                    <p>Enter your details exactly as shown on your legal documents.</p>
                  </div>
                </div>

                <div className="reg-grid">
                  <Field label="Legal First Name" name="firstName" value={data.firstName} onChange={update} required />
                  <Field label="Middle Name" name="middleName" value={data.middleName} onChange={update} />
                  <Field label="Legal Last Name" name="lastName" value={data.lastName} onChange={update} required />
                  <Field label="Date of Birth" name="dob" type="date" value={data.dob} onChange={update} required />
                  <Field label="Gender" name="gender" value={data.gender} onChange={update} options={["Male", "Female", "Other", "Prefer not to say"]} required />
                  <Field label="Mobile Number" name="mobile" value={data.mobile} onChange={update} required placeholder="10-digit mobile number" />
                  <Field label="Alternate Mobile" name="alternateMobile" value={data.alternateMobile} onChange={update} />
                  <Field label="Email Address" name="email" type="email" value={data.email} onChange={update} required />
                  <Field label="Create Password" name="password" type="password" value={data.password} onChange={update} required />
                  <Field label="Confirm Password" name="confirmPassword" type="password" value={data.confirmPassword} onChange={update} required />
                </div>

                <h3 className="reg-subheading">Residential Address</h3>
                <div className="reg-grid">
                  <Field label="House / Street Address" name="address" value={data.address} onChange={update} required />
                  <Field label="Locality / Area" name="locality" value={data.locality} onChange={update} />
                  <Field label="City" name="city" value={data.city} onChange={update} required />
                  <Field label="District" name="district" value={data.district} onChange={update} required />
                  <Field label="State" name="state" value={data.state} onChange={update} required />
                  <Field label="PIN Code" name="pincode" value={data.pincode} onChange={update} required />
                  <Field label="Country" name="country" value={data.country} onChange={update} required />
                </div>

                <h3 className="reg-subheading">Referral Information</h3>
                <div className="reg-grid">
                  <Field label="Referral / Sponsor Code" name="referralCode" value={data.referralCode} onChange={update} required />
                </div>
                <p className="reg-note">
                  Your referral code must be verified by the server before
                  the application can be accepted.
                </p>
              </section>
            )}

            {step === 1 && (
              <section className="reg-section">
                <div className="reg-section-title">
                  <span>02</span>
                  <div>
                    <h2>Nominee Information</h2>
                    <p>Enter the nominee's legal details accurately.</p>
                  </div>
                </div>

                <div className="reg-grid">
                  <Field label="Nominee Full Legal Name" name="nomineeName" value={data.nomineeName} onChange={update} required />
                  <Field label="Nominee Date of Birth" name="nomineeDob" type="date" value={data.nomineeDob} onChange={update} required />
                  <Field label="Relationship with Applicant" name="nomineeRelation" value={data.nomineeRelation} onChange={update} options={["Father", "Mother", "Spouse", "Son", "Daughter", "Brother", "Sister", "Other"]} required />
                  <Field label="Nominee Mobile" name="nomineeMobile" value={data.nomineeMobile} onChange={update} required />
                  <Field label="Nominee Email" name="nomineeEmail" type="email" value={data.nomineeEmail} onChange={update} />
                  <Field label="Nominee Address" name="nomineeAddress" value={data.nomineeAddress} onChange={update} required />
                  <Field label="Nominee City" name="nomineeCity" value={data.nomineeCity} onChange={update} />
                  <Field label="Nominee State" name="nomineeState" value={data.nomineeState} onChange={update} />
                  <Field label="Nominee PIN Code" name="nomineePincode" value={data.nomineePincode} onChange={update} />
                  <Field label="Is Nominee a Minor?" name="nomineeIsMinor" value={data.nomineeIsMinor} onChange={update} options={["No", "Yes"]} required />
                </div>

                {data.nomineeIsMinor === "Yes" && (
                  <>
                    <h3 className="reg-subheading">Guardian Details</h3>
                    <div className="reg-grid">
                      <Field label="Guardian Full Name" name="guardianName" value={data.guardianName} onChange={update} required />
                      <Field label="Guardian Relationship" name="guardianRelation" value={data.guardianRelation} onChange={update} required />
                    </div>
                  </>
                )}
              </section>
            )}

            {step === 2 && (
              <section className="reg-section">
                <div className="reg-section-title">
                  <span>03</span>
                  <div>
                    <h2>Bank Account Details</h2>
                    <p>Provide the account details used for eligible payments, if applicable.</p>
                  </div>
                </div>

                <div className="reg-grid">
                  <Field label="Account Holder Name" name="accountHolder" value={data.accountHolder} onChange={update} required />
                  <Field label="Bank Name" name="bankName" value={data.bankName} onChange={update} required />
                  <Field label="Account Number" name="accountNumber" value={data.accountNumber} onChange={update} required />
                  <Field label="Confirm Account Number" name="confirmAccountNumber" value={data.confirmAccountNumber} onChange={update} required />
                  <Field label="IFSC Code" name="ifsc" value={data.ifsc} onChange={update} required />
                  <Field label="Account Type" name="accountType" value={data.accountType} onChange={update} options={["Savings", "Current"]} required />
                  <Field label="Branch Name" name="branchName" value={data.branchName} onChange={update} required />
                </div>
                <p className="reg-note">
                  Bank details are sensitive information. They must only be
                  stored in a protected database and shown to authorised staff.
                </p>
              </section>
            )}

            {step === 3 && (
              <section className="reg-section">
                <div className="reg-section-title">
                  <span>04</span>
                  <div>
                    <h2>Applicant Legal Documents</h2>
                    <p>Upload clear and readable copies of the required documents.</p>
                  </div>
                </div>

                <div className="reg-grid">
                  <Field label="PAN Number" name="panNumber" value={data.panNumber} onChange={update} required />
                  <Field label="Identity Document Type" name="identityType" value={data.identityType} onChange={update} options={["Passport", "Driving Licence", "Voter ID", "Other approved ID"]} required />
                  <Field label="Identity Document Number" name="identityNumber" value={data.identityNumber} onChange={update} required />
                </div>

                <div className="reg-upload-grid">
                  {documentFields.map(([name, label]) => (
                    <UploadField
                      key={name}
                      name={name}
                      label={label}
                      file={files[name]}
                      onChange={updateFile}
                      required
                    />
                  ))}
                </div>
              </section>
            )}

            {step === 4 && (
              <section className="reg-section">
                <div className="reg-section-title">
                  <span>05</span>
                  <div>
                    <h2>Nominee Documents</h2>
                    <p>Upload nominee documents and supporting declarations where required.</p>
                  </div>
                </div>

                <div className="reg-upload-grid">
                  {nomineeDocumentFields
                    .filter(([name]) =>
                      name !== "guardianFile" || data.nomineeIsMinor === "Yes"
                    )
                    .map(([name, label]) => (
                      <UploadField
                        key={name}
                        name={name}
                        label={label}
                        file={files[name]}
                        onChange={updateFile}
                        required={name === "nomineeIdentityFile" || (name === "guardianFile" && data.nomineeIsMinor === "Yes")}
                      />
                    ))}
                </div>
                <p className="reg-note">
                  Collect nominee consent and identity documents only where
                  required for the applicable legal process.
                </p>
              </section>
            )}

            {step === 5 && (
              <section className="reg-section">
                <div className="reg-section-title">
                  <span>06</span>
                  <div>
                    <h2>Review Your Application</h2>
                    <p>Check your information before final submission.</p>
                  </div>
                </div>

                <div className="reg-review">
                  <h3>Applicant Details</h3>
                  <p><b>Legal Name:</b> {fullName}</p>
                  <p><b>Date of Birth:</b> {data.dob}</p>
                  <p><b>Mobile:</b> {data.mobile}</p>
                  <p><b>Email:</b> {data.email}</p>
                  <p><b>Address:</b> {[data.address, data.locality, data.city, data.district, data.state, data.pincode].filter(Boolean).join(", ")}</p>
                  <p><b>Referral Code:</b> {data.referralCode}</p>

                  <h3>Nominee Details</h3>
                  <p><b>Name:</b> {data.nomineeName}</p>
                  <p><b>Relationship:</b> {data.nomineeRelation}</p>
                  <p><b>Mobile:</b> {data.nomineeMobile}</p>
                  <p><b>Minor:</b> {data.nomineeIsMinor}</p>

                  <h3>Bank Details</h3>
                  <p><b>Account Holder:</b> {data.accountHolder}</p>
                  <p><b>Bank:</b> {data.bankName}</p>
                  <p><b>Account Number:</b> ••••{data.accountNumber.slice(-4)}</p>
                  <p><b>IFSC:</b> {data.ifsc}</p>

                  <h3>Uploaded Documents</h3>
                  {[...documentFields, ...nomineeDocumentFields]
                    .filter(([name]) => files[name])
                    .map(([name, label]) => (
                      <p key={name}><b>{label}:</b> {files[name].name}</p>
                    ))}
                </div>

                <label className="reg-consent">
                  <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                  />
                  <span>
                    I confirm that the information provided is accurate.
                    I agree to the applicable Terms & Conditions and Privacy Policy.
                    I understand that my application is subject to verification.
                  </span>
                </label>
              </section>
            )}

            {error && <div className="reg-error">{error}</div>}

            <div className="reg-actions">
              {step > 0 && (
                <button type="button" className="reg-back" onClick={previousStep}>
                  ← Back
                </button>
              )}
              <div className="reg-actions-spacer" />
              {step < 5 ? (
                <button type="button" className="reg-next" onClick={nextStep}>
                  Save & Continue →
                </button>
              ) : (
                <button type="submit" className="reg-next">
                  Submit Application →
                </button>
              )}
            </div>
          </form>
        </section>

        <footer className="reg-footer">
          © {new Date().getFullYear()} SHIV AURA INFINITY. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
