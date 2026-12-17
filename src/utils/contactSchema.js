import * as Yup from "yup";

export const contactValidationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .required("Full name is required"),
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  subject: Yup.string()
    .min(4, "Subject must be at least 4 characters")
    .required("Subject is required"),
  message: Yup.string()
    .min(15, "Message must be at least 15 characters")
    .required("Message is required"),
});