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
                Stefania Serafin
          
              <p>Professor and Lab co-director</p>
              <a href="mailto:stefasera@icloud.com">stefasera@icloud.com</a>
              </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Contact;
