const TeachersCardSkeleton = () => {
    return (
      <div className="w-65 h-32.5 bg-[#F8F8F8] rounded-[28px] flex items-center justify-between px-4 animate-pulse">
        <div className="flex flex-col items-end text-right">
          <div className="h-6 w-32 bg-gray-200 rounded-md"></div>
  
          <div className="h-4 w-24 bg-gray-200 rounded-md mt-3"></div>
  
          <div className="h-9 w-28 bg-gray-200 rounded-full mt-4"></div>
        </div>
  
        <div className="w-20 h-20 rounded-full bg-gray-200 shrink-0"></div>
      </div>
    );
  };
  
  export default TeachersCardSkeleton;