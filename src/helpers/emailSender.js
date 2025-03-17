const nodemailer = require("nodemailer");

const sendEmail = async (email, template) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "sahedrahmanshakil@gmail.com",
            pass: "worxapuhkregxxen",
        },
    });


    const info = await transporter.sendMail({
        from: 'The E-commerce Owner👻 "<sahedrahmanshakil@gmail.com>"',
        to: email, 
        subject: "Your account creating confirmation at E-commerce",
        html: template
    });
}


module.exports = sendEmail;