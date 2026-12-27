export default function EmptySidebar() {
    return (
      <div className="sticky lg:order-1 w-full lg:w-110 bg-gray-100 p-6 rounded-[2rem] h-fit shadow-md top-32 shrink-0">
        <h2 className="text-center text-2xl font-bold mb-6">Your Sub</h2>
  
        <div className="bg-white rounded-xl p-4 mb-4 shadow-inner">
          <p className="text-sm text-gray-400 text-center">Select a size to start</p>
        </div>
  
        <div className="flex justify-between items-center px-1 mb-4">
          <span className="font-semibold text-gray-700">Total</span>
          <span className="text-xl font-bold">--.--</span>
        </div>
  
        <button disabled className="w-full py-4 rounded-full font-bold bg-gray-200 text-gray-400">
          Select a Size
        </button>
      </div>
    );
  }