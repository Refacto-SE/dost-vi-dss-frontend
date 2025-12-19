import DOSTlogo from "../../../../assets/images/dost.png";
import Image from "next/image";

export default function LoginHeader() {
  return (
    <div className="text-center mb-8">
      <div className="flex justify-center items-center gap-4 mb-6">
        <div className="w-20 h-20 bg-white rounded-2xl p-2 flex items-center justify-center shadow-xl">
          <Image
            src={DOSTlogo}
            alt="DOSTlogo"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
      <h1 className="text-2xl font-bold text-white mb-2">DOST Region VI</h1>
      <p className="text-white/90">Decision Support System</p>
      <p className="text-sm text-white/80 mt-1">
        SETUP Program Evaluation Platform
      </p>
    </div>
  );
}
