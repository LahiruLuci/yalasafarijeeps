const phoneDisplay = "+94 72 211 2222";
const whatsappNumber = phoneDisplay.replace(/\D/g, "");

export const siteConfig = {
    name: "Yala Safari Jeeps",
    siteUrl: "https://www.yalasafari.online",
    contact: {
        phoneDisplay,
        phoneHref: `tel:+${whatsappNumber}`,
        whatsappNumber,
        whatsappHref: `https://wa.me/${whatsappNumber}`,
        email: "info@yalasafari.online",
        emailHref: "mailto:info@yalasafari.online",
        address: "Kirinda Road, Tissamaharama, Southern Province, Sri Lanka 82600",
    },
    social: {
        facebook: "#",
        instagram: "#",
        tripadvisor: "#",
        youtube: "#",
    }
};
