import {
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaYoutube
} from "react-icons/fa";
import ThemeImage from "../components/theme-image";
import { getLogoUrl } from "@/utils/urlHelpers";

// define the social media links and icons here
const socialMediaIcons = [
  {
    url: "https://www.linkedin.com/company/multisensory-experience-lab",
    icon: <FaLinkedin />,
  },
  { url: "https://github.com/melcph", icon: <FaGithub /> },
  { url: "https://twitter.com/melabcph?lang=da", icon: <FaTwitter /> },
  // { url: "https://www.instagram.com/your-instagram-url", icon: <FaInstagram /> },
  { url: "https://www.facebook.com/melabcph/", icon: <FaFacebook /> },
  { url: "https://www.youtube.com/channel/UCJ8u2Z3Hj9Y0Tb5qcGTKMkw", icon: <FaYoutube /> },
];

// website name for the footer copywrite
const siteName = "Multisensory Experience Lab";

// additional links, such as: to the university, research, publications, faculty, people, news, contact
const additionalLinks = [
  {
    url: "https://vbn.aau.dk/en/organisations/multisensory-experience-laboratory/publications/",
    text: "Publications",
  },
  { url: "/people", text: "People" },
  // { url: "/news", text: "News" },
  // { url: "/booking", text: "Booking" },
  { url: "/projects", text: "Projects"},
  { url: "/collaborations", text: "Collaborations"},
  { url: "/contact", text: "Contact" },
];

// function to get the appropriate social media icon color based on the url
const getSocialMediaIconColor = (url: string) => {
    if(url.includes("linkedin")) {
        return 'blue-600 dark:blue-400'
    }
    else if(url.includes("github")) {
        return 'blue-600 dark:gray-400'
    }
    else if(url.includes("twitter")) {
        return 'blue-600 dark:blue-400'
    }
    else if(url.includes("instagram")) {
        return 'pink-600 dark:blue-400'
    }
    else if(url.includes("facebook")) {
        return 'blue-600 dark:blue-400'
    }
    else if(url.includes("youtube")) {
        return 'blue-600 dark:blue-400'
    }
    
    return 'blue-600 dark:blue-400' // default color
    
}

const Footer = () => {
  return (
    <div className="flex flex-col items-center justify-between p-6 lg:p-8 ">
    <footer className="w-full md:w-1/2 p-15 border-t border-black dark:border-none">
      <div className="text-center text-sm p-6">
        {/*<div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">*/}
        <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-2 md:space-x-32">

          <ThemeImage
            alt={"Aalborg University Copenhagen Logo"}
            srcLight={getLogoUrl("aaucph.png")}
            srcDark={getLogoUrl("aaucph_white.png")}
            width={100 * 0.75}
            height={24 * 0.75}
          />

          <ul className="text-left space-y-1">
            {additionalLinks.map((additionalLink, index) => (
              <a
                key={index}
                href={additionalLink.url}
                className="text-sm hover:text-blue-600 dark:hover:text-blue-400 transition duration-300 block"
                >
                {additionalLink.text}
              </a>
            ))}
            <li>
              <a
                href="https://forms.gle/9zjpFwey6KKjqC7S9"
                target="_blank"
                className="text-sm hover:text-blue-600 dark:hover:text-blue-400 transition duration-300 block"
              >
                Booking
              </a>
            </li>
          </ul>
        </div>
            <p className=" mt-10 p-3 text-xs">We are a research group based at Aalborg University Copenhagen, <br></br> Department of Architecture, Design and Media Technology.</p>
      </div>

      <div className="flex justify-center p-4 pt-4 space-x-4">
        {socialMediaIcons.map((socialMediaIcon, index) => (
          <a
            key={index}
            href={socialMediaIcon.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-2xl hover:text-{} hover:text-${getSocialMediaIconColor(socialMediaIcon.url)} hover:transform hover:-translate-y-1 transition duration-300`}
          >
            {socialMediaIcon.icon}
          </a>
        ))}
      </div>

      <div className="text-center mt-4 text-sm">
        <p>
          &copy; {new Date().getFullYear()} {siteName}
        </p>
      </div>
    </footer>
    </div>
  );
};



export default Footer;
