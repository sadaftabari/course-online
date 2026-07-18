import React from "react";

const NewsDetailsSkeleton = () => {
  return (
    <div>
      <div className="animate-pulse">
        <div className="flex gap-10 mt-10">
          <div className="flex-2/7 flex flex-col gap-5">
            <div className="bg-white rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814]">
              <div className="h-6 w-32 bg-gray-200 rounded mr-auto mb-6"></div>

              <div className="space-y-5">
                <div className="h-12 bg-gray-100 rounded-xl"></div>
                <div className="h-12 bg-gray-100 rounded-xl"></div>
                <div className="h-12 bg-gray-100 rounded-xl"></div>

                <div className="h-14 bg-gray-200 rounded-2xl mt-4"></div>
              </div>

              <div className="border-t mt-6 pt-6">
                <div className="h-5 w-28 bg-gray-200 rounded mb-5 mr-auto"></div>

                <div className="flex flex-row-reverse items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-gray-200"></div>

                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                    <div className="h-3 bg-gray-100 rounded w-24"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814]">
              <div className="flex justify-between mb-5">
                <div className="h-7 w-32 bg-gray-200 rounded"></div>
                <div className="h-5 w-20 bg-gray-100 rounded"></div>
              </div>

              <div className="border-t pt-5 space-y-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex gap-3">
                    <div className="w-20 h-20 bg-gray-200 rounded-2xl"></div>

                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded mb-3"></div>
                      <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-5/7">
            <div className="flex justify-between items-center mb-5">
              <div className="h-8 w-72 bg-gray-200 rounded"></div>

              <div className="h-6 w-12 bg-gray-100 rounded"></div>
            </div>

            <div className="h-110 bg-gray-200 rounded-3xl"></div>

            <div className="flex justify-between mt-5">
              <div className="h-8 w-48 bg-gray-100 rounded"></div>
              <div className="h-8 w-40 bg-gray-100 rounded"></div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814] mt-5">
              <div className="h-6 w-36 bg-gray-200 rounded mb-6"></div>

              <div className="space-y-3">
                <div className="h-4 bg-gray-100 rounded"></div>
                <div className="h-4 bg-gray-100 rounded"></div>
                <div className="h-4 bg-gray-100 rounded"></div>
                <div className="h-4 bg-gray-100 rounded w-4/5"></div>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-[0px_0px_40px_0px_#48076814] mt-8">
                <div className="flex justify-between mb-6">
                  <div className="h-8 w-32 bg-gray-200 rounded"></div>
                  <div className="h-10 w-28 bg-gray-100 rounded-xl"></div>
                </div>

                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="border border-gray-200 rounded-3xl p-6 mb-4"
                  >
                    <div className="flex gap-3 flex-row-reverse">
                      <div className="w-12 h-12 rounded-full bg-gray-200"></div>

                      <div className="flex-1">
                        <div className="h-4 w-32 bg-gray-200 rounded mb-3"></div>
                        <div className="h-4 bg-gray-100 rounded mb-2"></div>
                        <div className="h-4 w-2/3 bg-gray-100 rounded"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailsSkeleton;
