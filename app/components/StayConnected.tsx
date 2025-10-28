import React from "react";

const StayConnected: React.FC = () => {
    return (
        <div className="bg-[rgb(217,217,217)] w-[31.25rem] h-[30.875rem] rounded-[1.25rem] pt-[9.25rem] text-center overflow-hidden">
            {/* "Stay Connected" */}
            <h2 className="text-3xl w-[13.6875rem] h-[2.25rem] font-normal font-figtree mb-5 mx-auto">
                Stay Connected
            </h2>

            {/* Description */}
            <p className="text-sm mb-5 max-w-[20.5625rem] mx-auto">
                Want to keep up with the latest events and local stories from
                the Campus and Community Coalition? Follow us on social media
                for real-time updates and highlights from our community.
            </p>

            {/* Icon placeholders */}
            <div className="flex justify-center space-x-3.5 mb-[.9375rem]">
                {/*Facebook icon */}
                <div className="w-[1.875rem] h-[1.875rem] bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                    FB
                </div>
                {/* Instagram icon */}
                <div className="w-[1.875rem] h-[1.875rem] bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                    IG
                </div>
            </div>

            {/* Newsletter button */}
            <a
                href="/newsletter"
                className="inline-block px-10 py-2 bg-yellow-500 text-white font-semibold rounded-full shadow-lg hover:bg-yellow-600 transition duration-150"
            >
                Sign up for our newsletter
            </a>
        </div>
    );
};

export default StayConnected;
