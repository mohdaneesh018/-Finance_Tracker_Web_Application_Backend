import nodemailer from "nodemailer";

const sendOtp = async (email, otp) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Your OTP Code",
            text: `Your OTP is ${otp}`,
        };

        await transporter.sendMail(mailOptions);

        console.log("OTP sent successfully");
    } catch (error) {
        console.log("Email error:", error.message);
    }
};

export default sendOtp;