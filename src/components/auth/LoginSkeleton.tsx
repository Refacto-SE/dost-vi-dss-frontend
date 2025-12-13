
export default function LoginSkeleton(){
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0033A0] via-[#0033A0] to-[#CE1126]/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-gray-300/60 rounded-2xl p-2 flex animate-pulse items-center justify-center shadow-xl"></div>
          </div>
          <div className="text-sm mx-auto rounded-md mb-3 bg-gray-300/60 animate-pulse h-11 w-70"/>
          <div className="text-sm mx-auto rounded-md mb-3 bg-gray-300/60 animate-pulse h-8 w-65"/>
          <div className="text-sm mx-auto rounded-md mb-3 bg-gray-300/60 animate-pulse h-8 w-85"/>
        </div>

        {/* Login div */}
        <div className="shadow-2xl border-0 rounded-xl p-6 animate-pulse space-y-6 bg-white">
          <div className="space-y-2">
            <div className="mx-auto rounded-md animate-pulse bg-gray-300 h-9 w-50"></div>
            <div className="mx-auto rounded-sm animate-pulse bg-gray-300 h-5 w-80"></div>
          </div>
          <div>
              <div>
                <div className="rounded-sm mb-2 animate-pulse bg-gray-300 h-5 w-16"></div>
                <div className="rounded-md mb-4 animate-pulse bg-gray-300 h-11 w-full"></div>
              </div>
            
              <div>
                <div className="rounded-sm mb-2 animate-pulse bg-gray-300 h-5 w-22"></div>
                <div className="rounded-md mb-4 animate-pulse bg-gray-300 h-11 w-full"></div>
              </div>

              <div className="rounded-md mb-7 animate-pulse bg-gray-300 h-11 w-full"></div>
              <div className="rounded-md mb-2 mx-auto animate-pulse bg-gray-300 h-5 w-40"></div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8">
          <div className="mx-auto rounded-md bg-gray-300/60 animate-pulse h-5 w-100"/>
        </div>
      </div>
    </div>
  );
    
}