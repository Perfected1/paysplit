import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ProfileVerification.css";

type VerificationStep = 1 | 2 | 3 | 4;

export default function ProfileVerification() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<VerificationStep>(1);
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [identityRegion, setIdentityRegion] = useState("Nigerian Identity");
  const [identityMethod, setIdentityMethod] = useState("BVN");
  const [identityNumber, setIdentityNumber] = useState("");
  const [document, setDocument] = useState<File | null>(null);
  const [facePhoto, setFacePhoto] = useState<File | null>(null);
  const [error, setError] = useState("");

  const videoRef = useRef<HTMLVideoElement>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState("");

  const goBack = () => {
    setError("");

    if (step === 1) {
      navigate(-1);
      return;
    }

    setStep((current) => (current - 1) as VerificationStep);
  };

  const continueFromBasics = () => {
    if (!phone.trim() || !country) {
      setError("Enter your mobile number and select your residence country.");
      return;
    }

    setError("");
    setStep(2);
  };

  const continueFromIdentity = () => {
    if (identityRegion === "Nigerian Identity") {
      if (!/^\d{11}$/.test(identityNumber)) {
        setError(`Enter a valid 11-digit ${identityMethod}.`);
        return;
      }
    } else if (!document) {
      setError("Upload your identity document to continue.");
      return;
    }

    setError("");
    setStep(3);
  };

  const handleDocumentUpload = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
      setError("Upload an image or PDF document.");
      return;
    }

    setDocument(file);
    setError("");
  };

  const openCamera = async () => {
    try {
      setCameraError("");

      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError(
          "Camera access is not supported. Use HTTPS or localhost.",
        );
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "user" },
          width: { ideal: 720 },
          height: { ideal: 960 },
        },
        audio: false,
      });

      cameraStreamRef.current = stream;
      setCameraActive(true);
    } catch (cameraFailure) {
      console.error("Camera access failed:", cameraFailure);

      setCameraError(
        "Unable to access your camera. Check browser permissions and try again.",
      );
    }
  };

  useEffect(() => {
    if (!cameraActive || !videoRef.current || !cameraStreamRef.current) {
      return;
    }

    videoRef.current.srcObject = cameraStreamRef.current;

    videoRef.current.play().catch((playFailure) => {
      console.error("Camera preview failed:", playFailure);
      setCameraError("Unable to start the camera preview. Please try again.");
    });
  }, [cameraActive]);

  const closeCamera = () => {
    cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    cameraStreamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraActive(false);
  };

  const takePhoto = () => {
    const video = videoRef.current;

    if (!video || !video.videoWidth || !video.videoHeight) {
      setCameraError("Camera is not ready yet. Please wait a moment.");
      return;
    }

    const canvas = window.document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      setCameraError("Unable to capture the photo. Please try again.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setCameraError("Unable to save the photo. Please try again.");
          return;
        }

        setFacePhoto(
          new File([blob], "face-capture.jpg", {
            type: "image/jpeg",
          }),
        );

        setError("");
        closeCamera();
      },
      "image/jpeg",
      0.9,
    );
  };

  const handleSubmitForVerification = () => {
    if (!facePhoto) {
      setError("Take a photo before continuing.");
      return;
    }

    setError(
      "Your photo has been captured successfully. Identity verification is not yet connected. Please try again once the verification service is available.",
    );
  };
  useEffect(() => {
    return () => {
      cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <div className="verification-viewport">
      <main className="verification-screen">
        <header className="verification-header">
          <button
            type="button"
            className="verification-back"
            onClick={goBack}
            aria-label="Go back"
          >
            <i className="bi bi-arrow-left" />
          </button>

          {step !== 4 && <h1>Profile Verification</h1>}
        </header>

        {step !== 4 && (
          <div
            className="verification-progress"
            aria-label={`Step ${step} of 3`}
          >
            {[1, 2, 3].map((item) => (
              <div className="verification-progress-part" key={item}>
                <span className={step >= item ? "completed" : ""}>
                  <i className="bi bi-check-lg" />
                </span>

                {item < 3 && (
                  <div
                    className={
                      step > item ? "progress-line completed" : "progress-line"
                    }
                  />
                )}
              </div>
            ))}

            <button
              type="button"
              className="verification-progress-dropdown"
              aria-label="Progress details"
            >
              <i className="bi bi-chevron-down" />
            </button>
          </div>
        )}

        {/* STEP 1: PROFILE BASICS */}

        {step === 1 && (
          <section className="verification-content">
            <div className="verification-section-intro">
              <h2>Profile Basics</h2>
              <p>
                Select your operating region and default currency for salary
                processing.
              </p>
            </div>

            <div className="verification-field">
              <label htmlFor="verification-phone">Mobile Phone Number</label>

              <div className="verification-phone-field">
                <span className="verification-country-code">+234</span>

                <input
                  id="verification-phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="803 456 7890"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </div>
            </div>

            <div className="verification-field">
              <label htmlFor="verification-country">Residence Country</label>

              <select
                id="verification-country"
                value={country}
                onChange={(event) => setCountry(event.target.value)}
              >
                <option value="">Select</option>
                <option value="Nigeria">Nigeria</option>
                <option value="Ghana">Ghana</option>
                <option value="Kenya">Kenya</option>
                <option value="South Africa">South Africa</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="United States">United States</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {error && (
              <p className="verification-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="button"
              className="verification-primary"
              onClick={continueFromBasics}
            >
              Continue
            </button>
          </section>
        )}

        {/* STEP 2: IDENTITY VERIFICATION */}

        {step === 2 && (
          <section className="verification-content">
            <div className="verification-section-intro">
              <h2>Select Verification Region</h2>
              <p>
                Provide government identification credentials corresponding to
                your country.
              </p>
            </div>

            <div className="verification-field">
              <label htmlFor="identity-region">
                Identity Verification Method
              </label>

              <select
                id="identity-region"
                value={identityRegion}
                onChange={(event) => {
                  setIdentityRegion(event.target.value);
                  setIdentityNumber("");
                  setDocument(null);
                  setError("");
                }}
              >
                <option>Nigerian Identity</option>
                <option>International Identity</option>
              </select>
            </div>

            {identityRegion === "Nigerian Identity" ? (
              <>
                <div className="verification-field">
                  <select
                    aria-label="Identity document type"
                    value={identityMethod}
                    onChange={(event) => {
                      setIdentityMethod(event.target.value);
                      setIdentityNumber("");
                      setError("");
                    }}
                  >
                    <option value="BVN">BVN</option>
                    <option value="NIN">NIN</option>
                  </select>
                </div>

                <div className="verification-field">
                  <label htmlFor="identity-number">{identityMethod}</label>

                  <input
                    id="identity-number"
                    type="text"
                    inputMode="numeric"
                    maxLength={11}
                    placeholder="e.g., 22234918239"
                    value={identityNumber}
                    onChange={(event) =>
                      setIdentityNumber(event.target.value.replace(/\D/g, ""))
                    }
                  />

                  {identityMethod === "BVN" && (
                    <small className="verification-helper">
                      Don't know your BVN? Dial *565*0#
                    </small>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="verification-field">
                  <select aria-label="International identity document">
                    <option>Drivers License</option>
                    <option>International Passport</option>
                    <option>National Identity Card</option>
                  </select>
                </div>

                <div className="verification-field">
                  <label>File Upload</label>

                  <button
                    type="button"
                    className="verification-upload"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <i className="bi bi-file-earmark-arrow-up" />
                    {document ? document.name : "Upload file"}
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    hidden
                    onChange={(event) =>
                      handleDocumentUpload(event.target.files?.[0])
                    }
                  />
                </div>
              </>
            )}

            {error && (
              <p className="verification-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="button"
              className="verification-primary"
              onClick={continueFromIdentity}
            >
              Continue
            </button>
          </section>
        )}

        {/* STEP 3: FACE CAPTURE */}

        {step === 3 && (
          <section className="verification-face">
            {cameraActive ? (
              <>
                <div className="verification-camera-frame">
                  <video ref={videoRef} autoPlay playsInline muted />
                </div>

                <h2>Position Your Face</h2>

                <p>
                  Keep your face within the frame and look directly at the
                  camera.
                </p>

                {cameraError && (
                  <p className="verification-error" role="alert">
                    {cameraError}
                  </p>
                )}

                <button
                  type="button"
                  className="verification-primary"
                  onClick={takePhoto}
                >
                  Capture Photo
                </button>

                <button
                  type="button"
                  className="verification-skip"
                  onClick={closeCamera}
                >
                  Cancel
                </button>
              </>
            ) : facePhoto ? (
              <>
                <div className="verification-face-preview">
                  <img
                    src={URL.createObjectURL(facePhoto)}
                    alt="Captured face"
                  />
                </div>

                <h2>Photo Captured</h2>

                <p>Your photo is ready for verification.</p>

                {error && (
                  <p className="verification-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="button"
                  className="verification-primary"
                  onClick={handleSubmitForVerification}
                >
                  Submit for verification
                </button>

                <button
                  type="button"
                  className="verification-skip"
                  onClick={() => setFacePhoto(null)}
                >
                  Retake Photo
                </button>
              </>
            ) : (
              <>
                <div className="verification-face-preview">
                  <div className="verification-face-placeholder">
                    <i className="bi bi-person" />
                  </div>
                </div>

                <h2>Checking your Face</h2>

                <p>
                  Keep your face within the frame and follow the instructions.
                </p>

                {cameraError && (
                  <p className="verification-error" role="alert">
                    {cameraError}
                  </p>
                )}

                <button
                  type="button"
                  className="verification-primary"
                  onClick={openCamera}
                >
                  Take Shot
                </button>
              </>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

// This screen should only be shown after the identity provider
// returns a successful verification result.

export function IdentityApproved() {
  const navigate = useNavigate();
  const location = useLocation();

  const verified = location.state?.verified === true;

  if (!verified) {
    return (
      <div className="verification-viewport">
        <main className="verification-screen verification-blocked">
          <h2>Verification not completed</h2>

          <p>Your identity provider has not confirmed approval yet.</p>

          <button
            type="button"
            className="verification-primary"
            onClick={() => navigate("/profile-verification")}
          >
            Return to verification
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="verification-viewport">
      <main className="verification-screen verification-approved">
        <div className="approved-check">
          <i className="bi bi-check-lg" />
        </div>

        <h1>Identity Approved</h1>

        <p>
          Your BVN and liveness check have been authenticated by the provider.
        </p>

        <div className="approved-steps">
          <div className="approved-step">
            <span>
              <i className="bi bi-star-fill" /> Step 1
            </span>

            <strong>Profile &amp; Identity Verification</strong>
            <small>Biometric liveness</small>
          </div>

          <div className="approved-connector" />

          <div className="approved-step">
            <span>
              <i className="bi bi-star-fill" /> Step 2
            </span>

            <strong>Setup Checklist</strong>
            <small>Income, vaults &amp; rules</small>
          </div>
        </div>

        <button
          type="button"
          className="verification-skip"
          onClick={() => navigate("/dashboard")}
        >
          Skip
        </button>

        <button
          type="button"
          className="verification-primary"
          onClick={() => navigate("/dashboard")}
        >
          Continue to Setup Checklist
        </button>
      </main>
    </div>
  );
}
