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
        facebook: "https://www.facebook.com/yalasafarijeeps",
        instagram: "https://www.instagram.com/yalasafarijeeps",
        tripadvisor: "https://www.tripadvisor.com/Attraction_Review-g304144-d8438183-Reviews-Yala_Safari_Jeeps-Tissamaharama_Southern_Province.html",
        youtube: "#",
    }
};
