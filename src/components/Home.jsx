import React, { useState } from 'react'
import BlogProfileImage from "../assets/Blog Website Design.jpg"
import CSS from "../assets/css-3.png"
import HTML from "../assets/html.png"
import DB from "../assets/data-server.png"
import JS from "../assets/js.png"
import REACTICON from "../assets/physics.png"
import NODE from "../assets/node-js.png"
import P1 from "../assets/p1.jpg"
import P2 from "../assets/p2.png"
import P3 from "../assets/p3.png"
import BlogImage from "../assets/blogImage.png"
import { useNavigate } from 'react-router-dom'
import Footer from './common/Footer'
import HireMeModal from "./HireMeModal"

function Home() {
    const navigate = useNavigate()

    // ✅ useState MUST be inside component
    const [showHireModal, setShowHireModal] = useState(false)

    const openProject = (url) => {
        window.open(url, "_blank")
    }

    return (
        <div>
            {/* HERO SECTION */}
            <div className='flex items-center justify-center'>
                <div className="w-full sm:w-1/2 flex-col justify-center">
                    <h2 className='text-3xl md:text-6xl font-bold pb-2'>Hey! I Am</h2>
                    <h2 className='text-4xl md:text-7xl font-bold text-orange-400 py-2'>Gnana Sekar</h2>
                    <img src={BlogProfileImage} className='w-60 block sm:hidden' alt="Profile of Gnana Sekar" />
                    <p className='py-2'>
                        I can create stunning websites for your company. Check my works — I won't disappoint you.
                    </p>

                    <button
                        className="button-style mt-2"
                        onClick={() => setShowHireModal(true)}
                    >
                        Hire Me
                    </button>
                </div>

                <div className='justify-center hidden sm:block'>
                    <img src={BlogProfileImage} className='w-60 md:w-96' alt="Profile of Gnana Sekar" />
                </div>
            </div>

            {/* TECH STACK */}
            <div className='flex justify-evenly py-6'>
                <img src={HTML} alt="HTML logo" width={50} />
                <img src={CSS} alt="CSS logo" width={50} />
                <img src={JS} alt="JavaScript logo" width={50} />
                <img src={REACTICON} alt="React logo" width={50} />
                <img src={DB} alt="Database icon" width={50} />
                <img src={NODE} alt="Node.js logo" width={50} />
            </div>

            {/* SERVICES */}
            <div className='flex flex-col mt-10 items-center justify-around sm:flex-row'>
                <div className='mt-4 border-[6px] rounded-lg border-purple-500 p-5 border-t-0 w-60'>
                    <div className='rounded-full border-2 p-5 font-bold text-white text-center bg-gradient-to-br from-purple-200 to-purple-600'>
                        6
                    </div>
                    <p className='text-center font-medium'>Projects Completed</p>
                </div>

                <div className='ml-4 mt-4 sm:mt-0'>
                    <h2 className='text-3xl sm:text-7xl font-bold'>My Awesome</h2>
                    <h2 className='text-3xl sm:text-7xl font-bold text-orange-400'>Services</h2>
                    <p className='my-2'>I have attached my Resume here for your reference.</p>
                    <a
                        href="/Gnana_Sekar_Resume.pdf"
                        download
                        className="button-style mt-2 inline-block"
                    >
                        Download CV
                    </a>
                </div>
            </div>

            {/* PROJECTS */}
            <div>
                <h2 className='text-center text-5xl my-14 font-bold'>
                    Check Out My Live <span className='text-orange-400'>Projects</span> Here
                </h2>

                <div className='flex justify-around my-5 flex-col sm:flex-row gap-6'>
                    <img
                        src={P1}
                        alt="Bulk Mail App"
                        onClick={() => openProject("https://bulmail-fe.netlify.app/")}
                        className='w-64 border rounded-md cursor-pointer
                        shadow-lg hover:shadow-2xl
                        active:shadow-inner active:scale-95
                        transition-all duration-200'
                    />

                    <img
                        src={P2}
                        alt="Weather App"
                        onClick={() => openProject("https://693592627e978a91c21c8a73--chipper-kelpie-a6963c.netlify.app/")}
                        className='w-64 border rounded-md cursor-pointer
                        shadow-lg hover:shadow-2xl
                        active:shadow-inner active:scale-95
                        transition-all duration-200'
                    />

                    <img
                        src={P3}
                        alt="Movie App"
                        onClick={() => openProject("https://692925722a8a2e1a0ab9e334--peppy-cat-6e1149.netlify.app/")}
                        className='w-64 border rounded-md cursor-pointer
                        shadow-lg hover:shadow-2xl
                        active:shadow-inner active:scale-95
                        transition-all duration-200'
                    />
                </div>
            </div>

            {/* BLOG */}
            <div className='flex items-center justify-center my-14'>
                <div className='hidden sm:block'>
                    <img src={BlogImage} className='w-60 md:w-96' alt="Blog illustration" />
                </div>
                <div className="w-full sm:w-1/2 ml-6">
                    <h2 className='text-3xl md:text-6xl font-bold'>I like to Write</h2>
                    <h2 className='text-4xl md:text-7xl font-bold text-orange-400'>Blogs about tech</h2>
                    <p className='py-2'>You can know better about me by reading my blogs here.</p>
                    <button
                        className='button-style mt-2'
                        onClick={() => navigate("/blogs")}
                    >
                        Read My Blogs
                    </button>
                </div>
            </div>

            <Footer />

            {/* ✅ MODAL */}
            <HireMeModal
                isOpen={showHireModal}
                onClose={() => setShowHireModal(false)}
            />
        </div>
    )
}

export default Home
