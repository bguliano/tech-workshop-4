import Image from "next/image";
import ktp from "@/public/ktp.png";

const Page = () => {
    return (
        <div>
            <h1>Image Testing</h1>
            <Image src={ktp} alt="KTP logo" />
            <Image src="/ktp.png" alt="KTP logo" width={200} height={200}/>
            <Image src="https://images.unsplash.com/photo-1759675739458-6e5a4a60a117" alt="serene night sky" width={900} height={600} />
        </div>
    );
};

export default Page;