import React from "react";

interface SkeletonLoaderProps {
  count?: number;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ count = 4 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="border border-borderGray rounded-2xl p-4 bg-white animate-pulse-slow flex flex-col justify-between"
        >
          <div className="bg-gray-200 h-28 md:h-36 w-full rounded-lg mb-4" />
          <div className="flex-grow space-y-3">
            <div className="bg-gray-200 h-4 w-3/4 rounded" />
            <div className="bg-gray-200 h-3 w-1/2 rounded" />
            <div className="flex items-center justify-between pt-4">
              <div className="bg-gray-200 h-5 w-1/4 rounded" />
              <div className="bg-gray-200 h-9 w-9 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};
