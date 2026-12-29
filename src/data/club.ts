// Links and lists used on more than one page (homepage, Sponsors, Join).
// Change them here and every page updates.

// The membership sign-up page on Rubric.
export const joinLink = "https://campus.hellorubric.com/?tab=memberships&s=7852";
export const discordLink = "https://discord.gg/m75kG64EpB";
export const email = "ubcoaerospace@gmail.com";

// The sponsorship package (a PDF on Google Drive, shared as "Anyone with the link").
// To update it, replace the file in Google Drive, or paste the new file's share link here.
export const sponsorPackage = "https://drive.google.com/file/d/1wRdCmoValA3W_65WJqeZEdnktkkZuD4F/view?usp=sharing";

// Sponsors. Platinum sponsors show first and largest; the rest follow, slightly smaller, in the
// order gold, silver, bronze, no tier. Within a tier the page sorts them by name.
// The tier is never written on the site. Logos are in public/sponsor-logos/ and show on a white band.
// Add "href" to link a sponsor to its website. A sponsor without a logo stays hidden until you add one.
export type SponsorTier = "platinum" | "gold" | "silver" | "bronze";
export const sponsors: { name: string; tier?: SponsorTier; logo?: string; href?: string }[] = [
    // Platinum: first and largest
    { name: "Avmax", tier: "platinum", logo: "/sponsor-logos/avmax.jpg" },
    { name: "Canada Rocket Company", tier: "platinum", logo: "/sponsor-logos/CanadaRocketCompany.png" },
    { name: "Engineering Society", tier: "platinum", logo: "/sponsor-logos/EngineeringSociety.png" },
    { name: "Microsoft", tier: "platinum" },
    { name: "Porter Airlines", tier: "platinum", logo: "/sponsor-logos/PorterAirlines.png" },
    { name: "UBC Professional Activities Fund", tier: "platinum", logo: "/sponsor-logos/UBCPAF.png" },
    // Gold
    { name: "Cribbit", tier: "gold", logo: "/sponsor-logos/Cribbit.png" },
    { name: "GlentWorks Canada", tier: "gold", logo: "/sponsor-logos/GlentWorks.png" },
    { name: "Stolairus", tier: "gold", logo: "/sponsor-logos/Stolairus.jpg" },
    // Silver
    { name: "Coast Ropes and Rescue", tier: "silver", logo: "/sponsor-logos/CoastRopesAndRescue.png" },
    { name: "Rocky Mountain Motion Control", tier: "silver", logo: "/sponsor-logos/RockyMountainMotionControl.png" },
    // Bronze
    { name: "Fiber-Tek", tier: "bronze", logo: "/sponsor-logos/FiberTek.png" },
    { name: "Fruity Chutes", tier: "bronze", logo: "/sponsor-logos/FruityChutes.png" },
    { name: "Soller Composites", tier: "bronze", logo: "/sponsor-logos/SollerComposites.png" },
    { name: "Wicks Aircraft", tier: "bronze", logo: "/sponsor-logos/WicksAircraft.png" },
    // Tier not set yet
    { name: "Pelican", logo: "/sponsor-logos/Pelican.png" },
    // Earlier sponsors that are not on the 2027 list (no tier: shown last)
    { name: "Amrize", logo: "/sponsor-logos/Amrize.png" },
    { name: "ANSYS", logo: "/sponsor-logos/ANSYS.png" },
    { name: "Applied Industrial Technologies", logo: "/sponsor-logos/AppliedIndustrialTechnologies.jpg" },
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
    { name: "T-Motor", logo: "/sponsor-logos/tmotor.png" },
];
