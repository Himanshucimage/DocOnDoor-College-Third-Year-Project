import React, { useEffect, useState } from "react";
import BackupNav from "../Nav/BackupNav";
import axios from "axios";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import styled, { createGlobalStyle, css } from "styled-components";
import { MdPerson, MdPhone, MdLocationOn, MdOutlineEventAvailable, MdMedicalServices, MdLocationCity, MdLocalHospital, MdPinDrop } from "react-icons/md";


// Global style for smooth font & background gradient
const GlobalStyle = createGlobalStyle`
  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #d4e2fc, #f9fbff);
    margin: 0;
    min-height: 100vh;
  }
`;

const Container = styled.div`
  min-height: 100vh;
  padding: 4rem 2rem;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: linear-gradient(135deg, #d4e2fc, #f9fbff);
`;

const Card = styled.div`
  background: #fff;
  border-radius: 24px;
  max-width: 700px;
  width: 100%;
  padding: 3rem 3rem 4rem;
  box-shadow: 0 15px 40px rgba(54, 78, 126, 0.12);
  position: relative;
  user-select: none;

  @media (max-width: 640px) {
    padding: 2rem 2rem 3rem;
  }
`;

const Title = styled.h1`
  font-weight: 900;
  font-size: 2.25rem;
  margin-bottom: 0.5rem;
  color: #334155;
  text-align: center;
`;

const Subtitle = styled.p`
  font-weight: 500;
  font-size: 1rem;
  margin-bottom: 2.5rem;
  color: #64748b;
  text-align: center;
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.75rem 2rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const fullWidthStyle = css`
  grid-column: 1 / -1;
`;

const FieldWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  ${({ fullWidth }) => fullWidth && fullWidthStyle}
`;

const floatingLabelStyles = css`
  position: absolute;
  left: 3.5rem;
  top: 1.2rem;
  font-size: 0.85rem;
  color: #64748b;
  pointer-events: none;
  transition: 0.25s ease all;
  user-select: none;
`;

const InputIcon = styled.div`
  position: absolute;
  top: 1.3rem;
  left: 1.2rem;
  color: #94a3b8;
  pointer-events: none;
  font-size: 1.4rem;
`;

const Input = styled.input`
  padding: 1.5rem 1rem 1.5rem 3.5rem;
  font-size: 1rem;
  border-radius: 12px;
  border: 2px solid #cbd5e1;
  background: #f9fbff;
  color: #334155;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 8px #3b82f6aa;
    outline: none;
  }

  &:focus + label,
  &:not(:placeholder-shown) + label {
    top: 0.25rem;
    left: 3.5rem;
    font-size: 0.75rem;
    color: #3b82f6;
  }
`;

const TextArea = styled.textarea`
  padding: 1.5rem 1rem 1.5rem 3.5rem;
  font-size: 1rem;
  border-radius: 12px;
  border: 2px solid #cbd5e1;
  background: #f9fbff;
  color: #334155;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  resize: none;
  min-height: 110px;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 8px #3b82f6aa;
    outline: none;
  }

  &:focus + label,
  &:not(:placeholder-shown) + label {
    top: 0.25rem;
    left: 3.5rem;
    font-size: 0.75rem;
    color: #3b82f6;
  }
`;

const Select = styled.select`
  padding: 1.5rem 1rem 1.5rem 3.5rem;
  font-size: 1rem;
  border-radius: 12px;
  border: 2px solid #cbd5e1;
  background: #f9fbff;
  color: #334155;
  appearance: none;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 8px #3b82f6aa;
    outline: none;
  }

  &:focus + label,
  &:not([value=""]) + label {
    top: 0.25rem;
    left: 3.5rem;
    font-size: 0.75rem;
    color: #3b82f6;
  }
`;

const Label = styled.label`
  ${floatingLabelStyles}
`;

const ErrorMessage = styled.span`
  color: #ef4444;
  font-size: 0.8rem;
  margin-top: 0.3rem;
  font-weight: 600;
`;

const SubmitButton = styled.button`
  grid-column: 1 / -1;
  background: linear-gradient(90deg, #2563eb, #4f46e5);
  color: white;
  padding: 1.35rem;
  font-size: 1.25rem;
  font-weight: 900;
  border-radius: 14px;
  border: none;
  cursor: pointer;
  transition: background 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 6px 15px rgb(79 70 229 / 0.6);

  &:hover,
  &:focus {
    background: linear-gradient(90deg, #1e40af, #4338ca);
    box-shadow: 0 8px 20px rgb(67 56 202 / 0.8);
    outline: none;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    box-shadow: none;
  }
`;

// Options arrays
const services = [
  "Blood Test",
  "X-Ray",
  "ECG (Electrocardiogram)",
  "Ultrasound",
  "Routine Checkup",
  "Vaccination",
  "Health Screening",
  "Cancer Screening",
  "Diabetes Check",
  "Cholesterol Check",
  "Blood Pressure Test",
];

const cities = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Kolkata",
  "Chennai",
  "Hyderabad",
  "Ahmedabad",
  "Pune",
  "Surat",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Thane",
  "Bhopal",
  "Visakhapatnam",
  "Vadodara",
  "Ludhiana",
  "Agra",
  "Patna",
];

const doctor = [
  "Dr. Raja",
  "Dr. Rakesh Sah",
  "Dr. Priya Sharma",
  "Dr. Ankit Mehra",
  "Dr. Kavita Sinha",
  "Dr. Ayesha Khan",
  "Dr. Suresh Iyer",
  "Dr. Neha Bansal",
  "Dr. Rahul Deshmukh",
  "Dr. Meenakshi Verma",
];



export default function How1() {


const user = useSelector((state) => state.user)
const [doctors, setDoctors] = useState([]);
useEffect(() => {
  const fetchDoctors = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_ENDPOINT}/activeDoctor`);
      setDoctors(response.data);
      console.log(response.data)
    } catch (err) {
      console.error("Failed to fetch doctors", err);
      toast.error("Could not load doctors list.");
    }
  };

  fetchDoctors();
}, []);



  const [location, setLocation] = useState(null);
  const handleLocationSelect = (data) => {
    console.log("📍 From child:", data);
    setLocation(data);
  };
  const navigate = useNavigate();
  const userEmail = useSelector((state) => state.user.email);
  const userid = useSelector((state) => state.user.id);
  console.log("User ID:", userid);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm({
    mode: "onBlur",
  });

  // Pre-fill auth email on load
  useEffect(() => {
    if (userEmail) {
      setValue("authemail", userEmail);
    }
  }, [userEmail, setValue]);

  // Submit handler
 const onSubmit = async (data) => {
    try {
      const { data: orderData } = await axios.post(
        `${import.meta.env.VITE_BACKEND_ENDPOINT}/create-order`,
        { service: data.service }
      );

      if (!orderData.success) {
        toast.error("Order creation failed!");
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "DocOnDoor Pvt Ltd",
        description: "Premium Health Checkup Booking",
        order_id: orderData.order.id,

        handler: async function (response) {
          try {
            const verifyRes = await axios.post(
              `${import.meta.env.VITE_BACKEND_ENDPOINT}/verify-payment`,
              {
                order_id: response.razorpay_order_id,
                payment_id: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                ...data,
                iscompleted: "Pending", 
              }
            );

            if (verifyRes.data.success) {
              toast.success("✅ Payment Verified Successfully!");
              navigate("/dashbord"); // Redirect after success
            } else {
              toast.error("❌ Payment Verification Failed!");
            }
          } catch (err) {
            console.error("Verification error:", err);
            toast.error("Verification failed!");
          }
        },
        prefill: {
          name: data.name,
          email: user?.email || "",
          contact: "9999999999",
        },
        theme: { color: "#3399cc" },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("Payment initialization failed!");
    }
  };

  return (
    <>
      <GlobalStyle />
      <BackupNav />
      <Container>
        <Card aria-label="Book Appointment Form">
          <Title>Book Your Premium Medical Checkup</Title>
          <Subtitle>
            Experience top-notch healthcare with personalized service.
          </Subtitle>

          <Form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FieldWrapper>
              <InputIcon>
                <MdPerson />
              </InputIcon>
              <Input
                id="name"
                type="text"
                placeholder=" "
                aria-invalid={errors.name ? "true" : "false"}
                {...register("name", {
                  required: "Full name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                })}
              />
              <Label htmlFor="name">Full Name</Label>
              {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
            </FieldWrapper>

            <FieldWrapper>
              <InputIcon>
                <MdPhone />
              </InputIcon>
              <Input
                id="phoneNo"
                type="tel"
                placeholder=" "
                maxLength={10}
                inputMode="numeric"
                aria-invalid={errors.phoneNo ? "true" : "false"}
                {...register("phoneNo", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Enter a valid 10-digit phone number",
                  },
                })}
              />
              <Label htmlFor="phoneNo">Phone Number</Label>
              {errors.phoneNo && (
                <ErrorMessage>{errors.phoneNo.message}</ErrorMessage>
              )}
            </FieldWrapper>

            <FieldWrapper>
              <InputIcon>
                <MdOutlineEventAvailable />
              </InputIcon>
              <Input
                id="createdAt"
                type="datetime-local"
                placeholder=" "
                aria-invalid={errors.createdAt ? "true" : "false"}
                {...register("createdAt", {
                  required: "Appointment date & time is required",
                })}
              />
              <Label htmlFor="createdAt">Appointment Date & Time</Label>
              {errors.createdAt && (
                <ErrorMessage>{errors.createdAt.message}</ErrorMessage>
              )}
            </FieldWrapper>

            <FieldWrapper>
              <InputIcon>
                <MdMedicalServices />
              </InputIcon>
              <Select
                id="service"
                aria-invalid={errors.service ? "true" : "false"}
                defaultValue=""
                {...register("service", {
                  required: "Please select a service",
                })}
              >
                <option value="" disabled hidden>
                  Select Service
                </option>
                {services.map((s, i) => (
                  <option key={i} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
              <Label htmlFor="service">Service</Label>
              {errors.service && (
                <ErrorMessage>{errors.service.message}</ErrorMessage>
              )}
            </FieldWrapper>

            <FieldWrapper>
              <InputIcon>
                <MdLocationCity />
              </InputIcon>
              <Select
                id="city"
                aria-invalid={errors.city ? "true" : "false"}
                defaultValue=""
                {...register("city", {
                  required: "Please select a city",
                })}
              >
                <option value="" disabled hidden>
                  Select City
                </option>
                {cities.map((c, i) => (
                  <option key={i} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
              <Label htmlFor="city">City</Label>
              {errors.city && <ErrorMessage>{errors.city.message}</ErrorMessage>}
            </FieldWrapper>

            <FieldWrapper>
              <InputIcon>
                <MdLocalHospital />
              </InputIcon>
              <Select
                id="doctor"
                aria-invalid={errors.doctor ? "true" : "false"}
                defaultValue=""
                {...register("doctor", {
                  required: "Please select a doctor",
                })}
              >
                <option value="" disabled hidden>
                  Select Doctor
                </option>
                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor.Name}>
                    {doctor.Name}
                  </option>
                ))}
              </Select>

              <Label htmlFor="doctor">Doctor</Label>
              {errors.doctor && (
                <ErrorMessage>{errors.doctor.message}</ErrorMessage>
              )}
            </FieldWrapper>

            <FieldWrapper>
              <InputIcon>
                <MdLocationOn />
              </InputIcon>
              <Input
                id="landmark"
                type="text"
                placeholder=" "
                aria-invalid={errors.landmark ? "true" : "false"}
                {...register("landmark", {
                  required: "Nearby landmark is required",
                })}
              />
              <Label htmlFor="landmark">Nearby Landmark</Label>
              {errors.landmark && (
                <ErrorMessage>{errors.landmark.message}</ErrorMessage>
              )}
            </FieldWrapper>

            <FieldWrapper fullWidth>
              <InputIcon>
                <MdLocationOn />
              </InputIcon>
              <TextArea
                id="address"
                placeholder=" "
                aria-invalid={errors.address ? "true" : "false"}
                {...register("address", {
                  required: "Full address is required",
                  minLength: {
                    value: 10,
                    message: "Address must be at least 10 characters",
                  },
                })}
              />
              <Label htmlFor="address">Full Address</Label>
              {errors.address && (
                <ErrorMessage>{errors.address.message}</ErrorMessage>
              )}
            </FieldWrapper>

            <FieldWrapper>
              <InputIcon>
                <MdPinDrop />
              </InputIcon>
              <Input
                id="pincode"
                type="text"
                placeholder=" "
                maxLength={6}
                inputMode="numeric"
                aria-invalid={errors.pincode ? "true" : "false"}
                {...register("pincode", {
                  required: "Pincode is required",
                  pattern: {
                    value: /^\d{6}$/,
                    message: "Pincode must be 6 digits",
                  },
                })}
              />
              <Label htmlFor="pincode">Pincode</Label>
              {errors.pincode && (
                <ErrorMessage>{errors.pincode.message}</ErrorMessage>
              )}
            </FieldWrapper>

            {/* Hidden auth email */}
            <input type="hidden" {...register("authemail")} />
            <br />
            {/* <div className="flex flex-col w-full ">
              <h2 htmlFor="address">Give us a Pin-Point address</h2>

              <h1 style={{ padding: "1rem" }}>🩺 DocOnDoor – Book Your Location</h1>
              <MapPicker onLocationSelect={handleLocationSelect} />
            </div> */}

            <SubmitButton type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
              {isSubmitting ? "Booking..." : "Book Appointment"}
            </SubmitButton>
          </Form>
        </Card>
      </Container>
    </>
  );
}
