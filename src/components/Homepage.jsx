// import { IoIosArrowRoundDown } from "react-icons/io";
// import logo from "../assets/logo.svg";
// import laptop from "../assets/laptop.webp";
// import laptop2 from "../assets/laptop2.webp";
// import laptop3 from "../assets/laptop3.webp";
// import laptop4 from "../assets/laptop4.webp";
// import test1 from "../assets/test1.webp";
// import test2 from "../assets/test2.webp";
// const Homepage = () => {
//   return (
//     <>
//       <div className="w-full h-200 flex justify-between relative top-20 left-20">
//         <div className="">
//           <p className="font-bold tracking-wider">
//             FREELANCE DESIGN & DEVELOPMENT
//           </p>
//           <h1 className="text-[90px] leading-none">
//             Turning your <br /> www into <br />
//             wow
//           </h1>
//         </div>
//         <div className="relative left-150 top-40  w-250 h-250 ">
//           <button className="border-2 border-black rounded-full p-8">
//             <span className="w-250 h-250">
//               <IoIosArrowRoundDown className="w-30 h-30" />
//             </span>
//           </button>
//         </div>
//       </div>
//       <div className="absolute w-full h-200 p-9 top-160">
//         <img src={logo} alt="Logo" className="w-800 " />
//       </div>
//       <div className="flex justify-between content-center w-full relative top-80 ">
//         <div className="p-15">
//           <h1 className="text-6xl">
//             The world wide web is a <br />
//             crowded place and in order to <br />
//             stand out, you need a proper <br />
//             website.
//           </h1>
//         </div>
//         <div className="p-15">
//           <p className="text-2xl">
//             That's where i, Mario of Moris Design Co., <br />
//             come in. As an experienced UI/UX <br />
//             designer and WebFlow developer i'm your <br />
//             one-stop-shop for you awesome, <br /> scalable and user friendly
//             home on the <br /> web.
//           </p>
//           <p className="text-2xl mt-4">
//             <strong>Check out my services</strong>
//           </p>
//         </div>
//       </div>

//       {/* work */}

//       <section className="relative top-100">
//         <h3 className="tracking-wide font-semibold text-xl relative left-20">
//           RECENT WORK
//         </h3>
//         <div className="flex w-full gap-10 flex-wrap justify-center items-center mt-10">
//           <div>
//             <img src={laptop} alt="" className="relative w-150 h-150" />
//             <div className="absolute text-white top-35 left-45">
//               <h1 className="text-3xl font-bold">Bosgroep Limburg</h1>
//               <p className="mt-3 text-xl">
//                 Design and development <br />
//                 of campaign website
//               </p>
//             </div>
//             <div className="flex gap-5 absolute top-150">
//               <button className="text-white text-[16px] relative left-10 font-semibold text-xl w-25 h-10 border-2 rounded-full border-white">
//                 DESIGN
//               </button>
//               <button className="text-white text-[16px] relative font-semibold left-8 w-42 h-10 border-2 rounded-full border-white p-1">
//                 DEVELOPMENT
//               </button>
//             </div>
//           </div>
//           <div>
//             <img src={laptop2} alt="" className="relative w-150 h-150" />
//             <div className="absolute text-white top-35 left-200">
//               <h1 className="text-3xl font-bold">Anatomy London</h1>
//               <p className="mt-3 text-xl">
//                 Development of agency <br />
//                 website
//               </p>
//             </div>
//             <div className="flex gap-5 absolute top-150">
//               <button className="text-white text-xl relative font-semibold left-8 w-42 h-10 border-2 rounded-full border-white p-1">
//                 DEVELOPMENT
//               </button>
//             </div>
//           </div>
//           <div className="">
//             <img src={laptop3} alt="" className="relative w-150 h-150" />
//             <div className="absolute text-white top-190 left-45">
//               <h1 className="text-3xl font-bold">Anti Agency Group</h1>
//               <p className="mt-3 text-xl">
//                 Development of agency <br />
//                 website
//               </p>
//             </div>
//             <div className="flex gap-5 absolute top-305">
//               <button className="text-white bg-black text-[16px] relative font-semibold left-8 w-42 h-10 border-2 rounded-full border-white p-1">
//                 DEVELOPMENT
//               </button>
//             </div>
//           </div>
//           <div className="">
//             <img src={laptop4} alt="" className="relative w-150 h-150" />
//             <div className="absolute text-white top-190 left-205">
//               <h1 className="text-3xl font-bold">TenTen Group</h1>
//               <p className="mt-3 text-xl">
//                 Development of agency <br />
//                 website
//               </p>
//             </div>
//             <div className="flex gap-5 absolute top-305">
//               <button className="text-white text-[16px] relative font-semibold left-8 w-42 h-10 border-2 rounded-full border-white p-1">
//                 DEVELOPMENT
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="relative top-120 p-20">
//         <h2 className="text-xl font-semibold tracking-wide">SERVICES</h2>
//         <div className="flex justify-between content-center gap-5 mt-5 ml-5">
//           <div className="flex flex-col">
//             <h1 className="text-4xl mb-5">Design</h1>
//             <p className="text-2xl">
//               UI/UX design, web design, app design, <br />
//               interface design, you can call it what you <br />
//               want. I love desiging digital solutions to <br />
//               keep your clients engaged with your <br /> product.
//             </p>
//             <p className="mt-5">
//               But if you ever need some good ol'fashioned branding, <br />
//               don't be shy, come say hi!
//             </p>
//           </div>
//           <div className="flex flex-col relative right-80">
//             <h1 className="text-4xl mb-5">Development</h1>
//             <p className="text-xl">
//               Sure designing is fun, but seeing people <br />
//               use the end product is where the magic <br />
//               happens. How i create that magic you <br /> ask? Webflow. It allow
//               me turn those <br />
//               perfect pixel into awesome online <br />
//               experience.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* aboutme */}

//       <section className="relative top-120 p-20 w-full bg-black h-full text-white">
//         <h3 className="text-xl tracking-wide font-semibold">ABOUT ME</h3>
//         <div className="flex items-center justify-between">
//           <div className="relative left-5">
//             <h1 className="text-6xl mt-5">
//               I'm Mario Moris. Currently <br />
//               working as Senior Digital <br />
//               Designer at Brainlane and <br />
//               freelance designer and <br />
//               developer at home.
//             </h1>
//           </div>
//           <div className="relative right-50">
//             <p className="text-xl mb-15">
//               15 years of agency experience <br />
//               working in big and small teams
//             </p>
//             <h3 className="text-xl font-bold">Trivia</h3>
//             <p className="text-2xl">
//               Proud father of three <br />
//               Loving partner of Eveline <br />
//               Table top drummer extraordinaire <br />
//               Acoustic guitar strummer <br />
//               Electic bass picker
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* testimonials */}

//       <section className="relative top-150">
//         <h3 className="tracking-wide font-semibold text-lg relative left-30">
//           TESTIMONIALS
//         </h3>
//         <div className="flex justify-between content-center gap-5 mt-5 ml-5">
//           <div className="relative left-25">
//             <p className="text-2xl">
//               Mario build a project website for our <br />
//               fundraising campaign. It's modern, clean & <br /> beautiful got a
//               lot of prasie from <br />
//               colleagues and visitors. The Webflow CMS <br /> makes it very easy
//               to add new input. <br />
//               Working with Mario has been great. He <br />
//               handles things efficiently and was available <br /> for any
//               questions. Sooo, that makes him a 10 <br />
//               as a designer & developer.{" "}
//             </p>
//           </div>
//           <div className="relative right-70">
//             <p className="text-2xl">
//               Working with Mario has been an absolute <br />
//               pleasure. We were impressed with his <br />
//               attention to details, his communication skills <br />
//               and his professional approach to our <br />
//               timelines and processes. He was very <br />
//               helpful in explaining the logic adopted for the <br />
//               site and always went the extra mile for us <br />
//               when it comes to the final stages of the site. <br />
//               We highly recommmended working with him!
//             </p>
//           </div>
//         </div>
//         <div className="flex gap-90 relative top-13">
//           <div className="flex relative left-30">
//             <img
//               src={test1}
//               alt="Testimonial 1"
//               className="h-30 w-30 object-cover"
//             />
//             <div className="relative left-10 top-5">
//               <h1 className="text-lg font-bold">Pascal Vanhees</h1>
//               <p>
//                 Communication Manager <br />
//                 Bosgroep Limburg
//               </p>
//             </div>
//           </div>
//           <div className="flex relative left-30">
//             <img
//               src={test2}
//               alt="Testimonial 2"
//               className="h-30 w-30 object-cover"
//             />
//             <div className="relative left-10 top-5">
//               <h1 className="text-lg font-bold">Cecilia Righini</h1>
//               <p>
//                 Design Manager <br />
//                 lattimore and friends
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="flex justify-end">
//           <img src={logo} alt="" className="relative top-35 h-60 " />
//         </div>
//       </section>

//       {/* footer */}
//       <section className="absolute top-1230 bg-black w-full h-100 text-white">
//         <div className="relative top-30 left-30">
//           <h1 className="text-6xl">
//             Got a project in mind? <br />
//             Hit me up.
//           </h1>
//           <h3 className="mt-5 text-2xl">mario@morsidesignco.com</h3>
//         </div>
//       </section>
//     </>
//   );
// };
// export default Homepage;

import { IoIosArrowRoundDown } from "react-icons/io";
import logo from "../assets/logo.svg";
import laptop from "../assets/laptop.webp";
import laptop2 from "../assets/laptop2.webp";
import laptop3 from "../assets/laptop3.webp";
import laptop4 from "../assets/laptop4.webp";
import test1 from "../assets/test1.webp";
import test2 from "../assets/test2.webp";

const Homepage = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <div className="w-full min-h-screen flex flex-col md:flex-row justify-between items-start px-6 md:px-16 pt-24 pb-12 gap-8">
        <div>
          <p className="font-bold tracking-wider text-sm md:text-base">
            FREELANCE DESIGN & DEVELOPMENT
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none mt-4">
            Turning your <br /> www into <br /> wow
          </h1>
        </div>
        <div className="mt-8 md:mt-auto md:self-end pb-8">
          <button className="border-2 border-black rounded-full p-6 md:p-8">
            <IoIosArrowRoundDown className="w-10 h-10 md:w-12 md:h-12" />
          </button>
        </div>
      </div>

      {/* Logo Banner */}
      <div className="w-full px-6 md:px-16 py-8 overflow-hidden">
        <img src={logo} alt="Logo" className="w-full max-w-3xl" />
      </div>

      {/* Intro */}
      <div className="flex flex-col md:flex-row justify-between gap-10 w-full px-6 md:px-16 py-16">
        <div className="flex-1">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
            The world wide web is a crowded place and in order to stand out, you
            need a proper website.
          </h1>
        </div>
        <div className="flex-1">
          <p className="text-xl md:text-2xl">
            That's where i, Mario of Moris Design Co., come in. As an
            experienced UI/UX designer and WebFlow developer i'm your
            one-stop-shop for you awesome, scalable and user friendly home on
            the web.
          </p>
          <p className="text-xl md:text-2xl mt-4">
            <strong>Check out my services</strong>
          </p>
        </div>
      </div>

      {/* Recent Work */}
      <section className="w-full px-6 md:px-16 py-16">
        <h3 className="tracking-wide font-semibold text-xl mb-10">
          RECENT WORK
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[
            {
              img: laptop,
              title: "Bosgroep Limburg",
              desc: "Design and development of campaign website",
              tags: ["DESIGN", "DEVELOPMENT"],
            },
            {
              img: laptop2,
              title: "Anatomy London",
              desc: "Development of agency website",
              tags: ["DEVELOPMENT"],
            },
            {
              img: laptop3,
              title: "Anti Agency Group",
              desc: "Development of agency website",
              tags: ["DEVELOPMENT"],
            },
            {
              img: laptop4,
              title: "TenTen Group",
              desc: "Development of agency website",
              tags: ["DEVELOPMENT"],
            },
          ].map(({ img, title, desc, tags }) => (
            <div
              key={title}
              className="relative group overflow-hidden rounded-xl"
            >
              <img
                src={img}
                alt={title}
                className="w-full h-64 sm:h-72 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6">
                <h2 className="text-white text-2xl font-bold">{title}</h2>
                <p className="text-white text-base mt-1">{desc}</p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-white text-xs font-semibold border border-white rounded-full px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="w-full px-6 md:px-16 py-16">
        <h2 className="text-xl font-semibold tracking-wide mb-10">SERVICES</h2>
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl mb-5">Design</h1>
            <p className="text-xl md:text-2xl">
              UI/UX design, web design, app design, interface design, you can
              call it what you want. I love designing digital solutions to keep
              your clients engaged with your product.
            </p>
            <p className="mt-5 text-base md:text-lg">
              But if you ever need some good ol'fashioned branding, don't be
              shy, come say hi!
            </p>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl mb-5">Development</h1>
            <p className="text-xl md:text-2xl">
              Sure designing is fun, but seeing people use the end product is
              where the magic happens. How i create that magic you ask? Webflow.
              It allows me to turn those perfect pixels into awesome online
              experiences.
            </p>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section className="w-full bg-black text-white px-6 md:px-16 py-16">
        <h3 className="text-xl tracking-wide font-semibold mb-8">ABOUT ME</h3>
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
              I'm Mario Moris. Currently working as Senior Digital Designer at
              Brainlane and freelance designer and developer at home.
            </h1>
          </div>
          <div className="flex-1 md:flex-none md:w-72">
            <p className="text-xl mb-8">
              15 years of agency experience working in big and small teams
            </p>
            <h3 className="text-xl font-bold mb-3">Trivia</h3>
            <p className="text-xl leading-relaxed">
              Proud father of three <br />
              Loving partner of Eveline <br />
              Table top drummer extraordinaire <br />
              Acoustic guitar strummer <br />
              Electric bass picker
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full px-6 md:px-16 py-16">
        <h3 className="tracking-wide font-semibold text-lg mb-10">
          TESTIMONIALS
        </h3>
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="flex-1">
            <p className="text-xl md:text-2xl leading-relaxed">
              Mario build a project website for our fundraising campaign. It's
              modern, clean & beautiful got a lot of praise from colleagues and
              visitors. The Webflow CMS makes it very easy to add new input.
              Working with Mario has been great. He handles things efficiently
              and was available for any questions. Sooo, that makes him a 10 as
              a designer & developer.
            </p>
            <div className="flex items-center mt-8 gap-4">
              <img
                src={test1}
                alt="Pascal Vanhees"
                className="h-16 w-16 rounded-full object-cover"
              />
              <div>
                <h2 className="text-base font-bold">Pascal Vanhees</h2>
                <p className="text-sm">
                  Communication Manager <br />
                  Bosgroep Limburg
                </p>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-xl md:text-2xl leading-relaxed">
              Working with Mario has been an absolute pleasure. We were
              impressed with his attention to details, his communication skills
              and his professional approach to our timelines and processes. He
              was very helpful in explaining the logic adopted for the site and
              always went the extra mile for us when it comes to the final
              stages of the site. We highly recommended working with him!
            </p>
            <div className="flex items-center mt-8 gap-4">
              <img
                src={test2}
                alt="Cecilia Righini"
                className="h-16 w-16 rounded-full object-cover"
              />
              <div>
                <h2 className="text-base font-bold">Cecilia Righini</h2>
                <p className="text-sm">
                  Design Manager <br />
                  lattimore and friends
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-16">
          <img src={logo} alt="Logo" className="h-16 md:h-24" />
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-black text-white px-6 md:px-16 py-16">
        <h1 className="text-4xl sm:text-5xl md:text-6xl leading-tight">
          Got a project in mind? <br />
          Hit me up.
        </h1>
        <h3 className="mt-6 text-xl md:text-2xl">mario@morsidesignco.com</h3>
      </footer>
    </div>
  );
};

export default Homepage;
