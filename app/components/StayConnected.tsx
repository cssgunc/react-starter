import React from "react";

const StayConnected: React.FC = () => {
    return (
        <div className="bg-[rgb(217,217,217)] w-[500px] h-[494px] rounded-[20px] pt-[148px] text-center mx-auto overflow-hidden">
            {/* "Stay Connected" */}
            <h2 className="text-[30px] w-[219px] h-[36px] font-normal font-figtree mb-5 mx-auto">
                Stay Connected
            </h2>

            {/* Description */}
            <p className="text-sm mb-5 max-w-[329px] mx-auto">
                Want to keep up with the latest events and local stories from
                the Campus and Community Coalition? Follow us on social media
                for real-time updates and highlights from our community.
            </p>

            {/* Icon placeholders */}
            <div className="flex justify-center space-x-6 mb-3.75">
                {/*Facebook icon */}
                <div className="w-7.5 h-7.5 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                    FB
                </div>
                {/* Instagram icon */}
                <div className="w-7.5 h-7.5 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                    IG
                </div>
            </div>

            {/* Sign up for our newsletter button */}
            <button className="px-10 py-2 bg-yellow-500 text-white font-semibold rounded-full shadow-lg hover:bg-yellow-600 transition duration-150">
                Sign up for our newsletter
            </button>
        </div>
    );
};

export default StayConnected;
