import React from "react";
import Navigation from "../components/nav";
import Footer from "../footer/footer";

const Contact = () => {
  return (
    <>
      <Navigation />
      <div className="min-h-screen">
        <div className=" bg-sky-200 bg-opacity-30 dark:bg-opacity-20 dark:bg-black">
          <div className="max-w-7xl mx-auto">
            <div className="pt-32 p-4 pb-12 prose mt-16 lg:prose-lg dark:text-white dark:prose-headings:text-white dark:prose-a:text-white ">
              <h1>Get in touch:</h1>
              <p>Do you have questions? Please contact:</p>
              <a href="https://vbn.aau.dk/da/persons/107881" target="_blank">
                Stefania Serafin
              </a>
              <p>Full Professor and Lab co-director</p>
              <a href="mailto:sts@create.aau.dk">sts (@) create.aau.dk</a>
              <p>Aalborg University Copenhagen</p>
              <p>A.C. Meyers Vænge 15, 2450 Copenhagen, DK</p>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Contact;
