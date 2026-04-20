import dostLogo from "@/assets/images/dost.png";
import Image from "next/image";

export default function LoginHeader() {
  return (
    <div className="text-center mb-8">
      <div className="flex justify-center items-center gap-4 mb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/95 p-2 shadow-lg ring-1 ring-white/70 backdrop-blur-sm">
          <Image
            src={dostLogo}
            alt="DOSTlogo"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
      <h1 className="mb-2 text-2xl font-semibold tracking-tight text-white">
        DOST Region VI
      </h1>
      <p className="text-white/90">Decision Support System</p>
      <p className="text-sm text-white/80 mt-1">
        SETUP Program Evaluation Platform
      </p>
    </div>
  );
}
