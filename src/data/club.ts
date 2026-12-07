// Links and lists used on more than one page (homepage, Sponsors, Join).
// Change them here and every page updates.

// The membership sign-up page on Rubric.
export const joinLink = "https://campus.hellorubric.com/?tab=memberships&s=7852";
export const discordLink = "https://discord.gg/m75kG64EpB";
export const email = "ubcoaerospace@gmail.com";

// The sponsorship package (a PDF on Google Drive, shared as "Anyone with the link").
// To update it, replace the file in Google Drive, or paste the new file's share link here.
export const sponsorPackage = "https://drive.google.com/file/d/1wRdCmoValA3W_65WJqeZEdnktkkZuD4F/view?usp=sharing";

// Sponsors, in alphabetical order. Logos are in public/sponsor-logos/ and show on a white band.
// Add "href" to link a sponsor to its website. Without a logo, the sponsor's name shows instead.
export const sponsors: { name: string; logo?: string; href?: string }[] = [
    { name: "Amrize", logo: "/sponsor-logos/Amrize.png" },
    { name: "ANSYS", logo: "/sponsor-logos/ANSYS.png" },
    { name: "Applied Industrial Technologies", logo: "/sponsor-logos/AppliedIndustrialTechnologies.jpg" },
    { name: "avmax", logo: "/sponsor-logos/avmax.jpg" },
    { name: "Coast Ropes and Rescue", logo: "/sponsor-logos/CoastRopesAndRescue.png" },
    { name: "Command Industries", logo: "/sponsor-logos/CommandIndustries.png" },
    { name: "Contrail Rockets", logo: "/sponsor-logos/ContrailRockets.jpg" },
    { name: "CubePilot", logo: "/sponsor-logos/Cubepilot_dark.png" },
    { name: "Gen3Speed", logo: "/sponsor-logos/Gen3Speed.png" },
    { name: "KF Aerospace", logo: "/sponsor-logos/KFAerospace.png" },
    { name: "KonKast", logo: "/sponsor-logos/KonKast.png" },
    { name: "PiShop", logo: "/sponsor-logos/PiShop.png" },
    { name: "Radxa", logo: "/sponsor-logos/radxa.png" },
    { name: "RFDesign", logo: "/sponsor-logos/RFDesign.jpg" },
    { name: "Ripstop By The Roll", logo: "/sponsor-logos/RipstopByTheRoll.png" },
    { name: "RobotShop", logo: "/sponsor-logos/RobotShop.jpg", href: "https://www.robotshop.com/" },
    { name: "Rocket Propulsion Analysis", logo: "/sponsor-logos/RocketPropulsionAnalysis.png" },
    { name: "SEEBE", logo: "/sponsor-logos/SEEBE.png" },
    { name: "SKYTRAC", logo: "/sponsor-logos/SKYTRAC.png" },
    { name: "SOE", logo: "/sponsor-logos/SOE.png" },
    { name: "Stolairus", logo: "/sponsor-logos/Stolairus.jpg" },
    { name: "T-Motor", logo: "/sponsor-logos/tmotor.png" },
    { name: "UBCPAF", logo: "/sponsor-logos/UBCPAF.png" },
];
