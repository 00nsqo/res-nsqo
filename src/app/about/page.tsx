import Image from "next/image";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">About Us</h1>
      <div className="flex flex-col md:flex-row items-center mb-12">
        <div className="md:w-1/2 pr-8">
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            tincidunt, nisl eget ultricies tincidunt, nisl elit lacinia
            massa, eget lacinia nisl nunc eget nisl. Sed tincidunt, nisl
            eget ultricies tincidunt, nisl elit lacinia massa, eget
            lacinia nisl nunc eget nisl.
          </p>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            tincidunt, nisl eget ultricies tincidunt, nisl elit lacinia
            massa, eget lacinia nisl nunc eget nisl.
          </p>
        </div>
        <div className="md:w-1/2">
<Image
            src="https://picsum.photos/seed/team/500/300"
            alt="Our team"
            width={500}
            height={300}
            className="rounded-lg"
          />
        </div>
      </div>
      <div className="flex flex-col md:flex-row-reverse items-center">
        <div className="md:w-1/2 pl-8">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            tincidunt, nisl eget ultricies tincidunt, nisl elit lacinia
            massa, eget lacinia nisl nunc eget nisl. Sed tincidunt, nisl
            eget ultricies tincidunt, nisl elit lacinia massa, eget
            lacinia nisl nunc eget nisl.
          </p>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            tincidunt, nisl eget ultricies tincidunt, nisl elit lacinia
            massa, eget lacinia nisl nunc eget nisl.
          </p>
        </div>
        <div className="md:w-1/2">
<Image
            src="https://picsum.photos/seed/mission/500/300"
            alt="Our mission"
            width={500}
            height={300}
            className="rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}

