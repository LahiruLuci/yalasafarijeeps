const phoneDisplay = "+94 72 211 2222";
const whatsappNumber = phoneDisplay.replace(/\D/g, "");

export const siteConfig = {
    name: "Yala Safari Jeeps",
    siteUrl: "https://yalasafarijeeps.com",
    contact: {
        phoneDisplay,
        phoneHref: `tel:+${whatsappNumber}`,
        whatsappNumber,
        whatsappHref: `https://wa.me/${whatsappNumber}`,
        email: "info@yalasafarijeeps.com",
        emailHref: "mailto:info@yalasafarijeeps.com",
        address: "Kirinda Road, Tissamaharama, Southern Province, Sri Lanka 82600",
    },
    social: {
        facebook: "#",
        instagram: "#",
        tripadvisor: "#",
        youtube: "#",
    }
};
