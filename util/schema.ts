import *  as yup from "yup";

const loginSchema = yup.object({
    email: yup.string().email("Invalid email format").required("Email is required"),
    password: yup.string().required("Password is required"),
})

const signUpSchema = yup.object({
    name: yup.string().required("Name is required"),
    email: yup.string().email("Invalid email format").required("Email is required"),
    password: yup.string().min(6, "Minimum of 6 character").required("Password required"),
    confirmPassword:yup.string().oneOf([yup.ref("password"), ""], "Password not match").required("This field is required")
})

const passwordSchema = yup.object({
    password: yup.string().required("Password reuired").min(6, "Minimum of 6 character"),
    confirmPassword:yup.string().oneOf([yup.ref("password"), ""], "Password not match").required("This field is required")
})

export { loginSchema, signUpSchema, passwordSchema };